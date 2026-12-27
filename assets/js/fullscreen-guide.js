/* ============================================================
 * 第十一轮 · 网页版手机浏览器温和全屏引导(仅网页版, 不改引擎)
 * - 手机浏览器 + 横屏 + 未全屏 + 标题屏激活 时显示 #fs-guide 按钮;
 * - 点击后在用户手势内直接调用浏览器全屏 API;
 * - 电脑端 / 原生App外壳 / PWA已安装 / 已全屏 / 竖屏 / 非标题屏 一律隐藏;
 * - 不持久化"忽略"状态: 退出全屏回到标题且仍为移动未全屏时可重新出现。
 * 纯 ES5 IIFE, 无依赖; 引擎切屏只切 class, 用 MutationObserver 跟随。
 * ============================================================ */
(function () {
  'use strict';

  var btn = document.getElementById('fs-guide');
  if (!btn) { return; }

  /* ---------- 能力检测: 任一标准/前缀全屏 API 存在 ---------- */
  var root = document.documentElement;
  var fsSupported = !!(root.requestFullscreen || root.webkitRequestFullscreen ||
    root.mozRequestFullScreen || root.msRequestFullscreen);
  if (!fsSupported) { return; } /* 不支持则永远 hidden, 保持默认 */

  function currentFullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement ||
      document.mozFullScreenElement || document.msFullscreenElement || null;
  }

  /* ---------- 识别"真正的手机浏览器"(不靠窄窗/桌面浏览器伪装) ---------- */
  var ua = (navigator.userAgent || '') + ' ' + (navigator.vendor || '');
  var uaMobile = /Android|iPhone|iPod|Mobile|HarmonyOS|Windows Phone/i.test(ua);
  var uaDataMobile = !!(navigator.userAgentData && navigator.userAgentData.mobile === true);
  var hasTouch = (navigator.maxTouchPoints > 0) || ('ontouchstart' in window);

  function isMobileBrowser() {
    if (!hasTouch) { return false; }                 /* 纯桌面键鼠环境不提示 */
    if (uaDataMobile) { return true; }               /* UA-CH 明确标记 mobile */
    return uaMobile;                                  /* 手机 UA 兜底(桌面触摸笔记本 UA 无 Mobile => false) */
  }

  /* ---------- 排除原生 App 外壳与已安装 PWA ---------- */
  function isNativeAppShell() {
    var cap = window.Capacitor;
    if (cap && typeof cap.isNativePlatform === 'function' && cap.isNativePlatform() === true) { return true; }
    if (window.androidBridge) { return true; }
    return false;
  }
  function isStandalone() {
    if (navigator.standalone === true) { return true; }
    try {
      if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) { return true; }
    } catch (e) { /* 忽略 */ }
    return false;
  }

  /* ---------- 显隐条件 ---------- */
  function appVisible() {
    var app = document.getElementById('app');
    if (!app || !window.getComputedStyle) { return false; }
    var d = window.getComputedStyle(app).display;
    return d && d !== 'none';
  }
  function titleActive() {
    var t = document.getElementById('screen-title');
    return !!(t && t.classList && t.classList.contains('active'));
  }
  function landscape() {
    return window.innerWidth > window.innerHeight;
  }

  function update() {
    var show = isMobileBrowser() && !isNativeAppShell() && !isStandalone() &&
      !currentFullscreenElement() && landscape() && titleActive() && appVisible();
    if (show) {
      btn.classList.remove('hidden');
      btn.setAttribute('aria-hidden', 'false');
    } else {
      btn.classList.add('hidden');
      btn.setAttribute('aria-hidden', 'true');
    }
  }

  /* ---------- 点击: 必须在真实用户手势内直接调用, 不做延时 ---------- */
  btn.addEventListener('click', function () {
    if (currentFullscreenElement()) { update(); return; }
    try {
      if (root.requestFullscreen) {
        var p = root.requestFullscreen({ navigationUI: 'hide' });
        if (p && typeof p['catch'] === 'function') { p['catch'](function () { update(); }); }
        update();
      } else if (root.webkitRequestFullscreen) {
        root.webkitRequestFullscreen();
        update();
      } else if (root.mozRequestFullScreen) {
        root.mozRequestFullScreen();
        update();
      } else if (root.msRequestFullscreen) {
        root.msRequestFullscreen();
        update();
      }
    } catch (e) {
      update(); /* 失败不弹系统错误框, 保留引导按钮 */
    }
  });

  /* ---------- 事件绑定: 全屏/尺寸/方向/可见性变化全部重算 ---------- */
  var events = ['fullscreenchange', 'webkitfullscreenchange', 'mozfullscreenchange', 'MSFullscreenChange',
    'resize', 'orientationchange', 'pageshow', 'visibilitychange'];
  for (var i = 0; i < events.length; i++) {
    document.addEventListener(events[i], update, false);
    window.addEventListener(events[i], update, false);
  }
  try {
    if (window.screen && screen.orientation && typeof screen.orientation.addEventListener === 'function') {
      screen.orientation.addEventListener('change', update);
    }
  } catch (e2) { /* 忽略 */ }

  /* ---------- 引擎切屏只切 class 无事件: 观察 #screen-title 的 class 变化 ---------- */
  try {
    var titleEl = document.getElementById('screen-title');
    if (titleEl && window.MutationObserver) {
      var mo = new window.MutationObserver(update);
      mo.observe(titleEl, { attributes: true, attributeFilter: ['class'] });
    }
  } catch (e3) { /* 忽略 */ }

  /* ---------- 初次与兜底 ---------- */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', update, false);
  }
  update();
})();