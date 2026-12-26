/* ============================================================
 * 《宝宝，看见你的暗恋了》 引擎 v1.1
 * 纯静态 / vanilla JS / file:// 可直接打开
 * v1.1(江月第一轮修改意见):
 *  - 音频系统: BGM按章/结局交叉淡入淡出(1.5s), 环境音按场景节点, 音效按动作,
 *    语音首进节点自动播一次(BGM降到0.12, 播完0.5s内恢复), 三开关存localStorage,
 *    首次点击后才出声(浏览器自动播放限制)
 *  - 对话框压矮; 出选项时隐藏空对话框与"点击继续"
 *  - 选择后数值变化飘字 + 音效; 进度条加满值刻度(CSS)
 *  - 人物卡节点: 立绘模糊延展铺满(去黑边), 按钮沉底避开脸, 立绘上移缩小
 *  - 场景切换淡入淡出; 心动节点光晕
 *  - 首页: 主视觉铺满 + 花瓣/光点动效 + 半透明描边按钮 + 右上角音乐/音效开关
 *  - 限时: 第1章放宽到15s; 倒计时最后3秒播倒计时音效, 选中/超时立即停止
 * v1.4(江月第四轮·差异清单 docs/round4-codex/差异清单-第四轮.md):
 *  - 画面全屏铺满: 取消比例舞台与模糊填充; 横竖同图装图接口(-横/-竖, 见下方"装图接口")
 *  - 去立绘(剧情数据不再有 sprites); 语音只按台词行触发(含结局); 回溯/读档不重播
 *  - 音频版本开关: 江月版(默认)/试版, 只换素材路径, 四层音量与淡入淡出不变
 * ============================================================ */
(function () {
  'use strict';

  var SCHEMA_VERSION = 1;
  var GAME_VERSION = '1.5.1';
  var SAVE_PREFIX = 'bnjyyl.slot.';
  var GALLERY_KEY = 'bnjyyl.gallery';
  var AUTOSAVE_KEY = 'bnjyyl.autosave';
  var AUDIO_KEY = 'bnjyyl.audio';
  var SLOT_COUNT = 10;
  var BACKLOG_KEY = 'bnjyyl.backlog';
  var BACKLOG_MAX = 1000;
  var STEP_MAX = 120;
  var STAT_KEYS = ['affection', 'courage', 'bestie', 'sidechar'];
  var STAT_NAMES = { affection: '好感度', courage: '勇气值', bestie: '闺蜜线', sidechar: '配角线' };
  var STAT_MAX = 100;
  var TYPE_SPEED = 26; // ms/字

  /* ---------------- 音频常量(江月音频对照表·固定数值) ---------------- */
  var AUDIO = 'audio/';
  var VOL_BGM = 0.35, VOL_AMB = 0.15, VOL_SFX = 0.6, VOL_VOICE = 1.0, VOL_DUCK = 0.12;
  var CHAPTER_BGM = {
    ch01: 'bgm-ch1-sunset', ch02: 'bgm-ch2-daily', ch03: 'bgm-ch3-sports',
    ch04: 'bgm-ch4-study', ch05: 'bgm-ch5-festival', ch06: 'bgm-ch6-low',
    ch07: 'bgm-ch7-eve', ch08: 'bgm-ch8-sweet'
  };
  /* 第六轮十一组新原画由江月另行供图; 未到货时诚实显示待素材, 绝不拿旧图冒充。 */
  var PENDING_ART = {
    'r6-ch01-gate-phone': '待素材 · 第一章「清晨校门看手机」横竖原画',
    'r6-ch03-playground-prep': '待素材 · 第三章「赛前操场布置」横竖原画',
    'r6-ch03-relay-ruanzhi': '待素材 · 第三章「阮栀接棒起跑」横竖原画',
    'r6-ch05-guye-booth': '待素材 · 第五章「顾野在招新摊位」横竖原画',
    'r6-ch05-sutang-booth': '待素材 · 第五章「苏糖在招新摊位」横竖原画',
    'r6-ch06-overhear': '待素材 · 第六章「撞见但未落泪」横竖原画',
    'r6-ch06-rain-alone': '待素材 · 第六章「雨天独自没伞」横竖原画',
    'r6-ch08-sutang-soda': '待素材 · 第八章「苏糖递汽水」横竖原画',
    'r6-ch08-guye-gate': '待素材 · 第八章「顾野靠单车递陶瓷兔挂坠、不牵手」横竖原画',
    'r6-ch08-hands-before-touch': '待素材 · 第八章「手将接未接」横竖原画',
    'r6-ch08-two-letters': '待素材 · 第八章「两人各持一封信」横竖原画'
  };
  var ENDING_BGM = {
    sweet: 'bgm-ending-sweet', himfirst: 'bgm-ending-sweet', secret: 'bgm-ending-sweet',
    missed: 'bgm-ending-regret', growth: 'bgm-ending-regret',
    bestieEnd: 'bgm-ending-daily', friendzone: 'bgm-ending-daily'
  };
  var AMBIENCE = { classroom: 'amb-classroom', milkytea: 'amb-milktea', rain: 'amb-rain', playground: 'amb-playground' };

  /* 音频版本(江月第四轮一.7 / Codex data/audio-plan.json): jiangyue=江月原版(默认), trial=试版(只用于对比)。
   * 试版只换素材路径: BGM/音效=audio/trial/ 下的 codex-*.wav, 语音=audio/voice-trial/;
   * 四层音量、开关、首次点击出声、淡入淡出全部沿用江月版规则。环境音只有江月版。 */
  var VARIANT_KEY = 'bnjyyl.audio.variant';
  var VARIANTS = ['jiangyue', 'trial'];
  var TRIAL_SFX = {
    'sfx-click': 'codex-sfx-select', 'sfx-value-up': 'codex-sfx-value-up', 'sfx-value-down': 'codex-sfx-value-down',
    'sfx-page': 'codex-sfx-page', 'sfx-countdown': 'codex-sfx-countdown', 'sfx-save': 'codex-sfx-save',
    'sfx-ending-unlock': 'codex-sfx-ending-unlock', 'sfx-heartbeat': 'codex-sfx-heart', 'sfx-bell': 'codex-sfx-bell',
    'sfx-cheer': 'codex-sfx-cheer'
  };

  /* ---------------- 运行时状态 ---------------- */
  var S = null;
  var phase = 'title';
  var curScreen = 'title';
  var typeTimer = null;
  var timerState = null;
  var missingImages = [];
  var el = {};
  var bgSeq = 0;
  var bgActive = null;
  var backlog = [];
  var backlogKeys = {};
  var stepStack = [];
  var suppressStepPush = false;

  /* ---------------- 画面方向(自动/横版/竖版) ---------------- */
  var ORIENT_KEY = 'bnjyyl.orient';
  var ORIENT_MODES = ['auto', 'landscape', 'portrait'];
  var ORIENT_LABEL = { auto: '自动', landscape: '横版', portrait: '竖版' };
  var orientMode = 'auto';
  var orientApplyTimer = null;

  function loadOrient() {
    var m = null;
    try { m = localStorage.getItem(ORIENT_KEY); } catch (e) {}
    if (m) m = String(m).replace(/^["']|["']$/g, '').trim(); // 容错: 带引号的旧格式
    orientMode = (ORIENT_MODES.indexOf(m) >= 0) ? m : 'auto';
  }
  function saveOrient() {
    try { localStorage.setItem(ORIENT_KEY, orientMode); } catch (e) {}
  }
  function physicalLandscape() {
    // 视口宽高比优先(用户实际看到的形状); 正方形视口时才退回屏幕方向角
    if (window.innerWidth && window.innerHeight && window.innerWidth !== window.innerHeight) {
      return window.innerWidth > window.innerHeight;
    }
    try {
      if (window.screen && screen.orientation && typeof screen.orientation.angle === 'number') {
        var a = ((screen.orientation.angle % 360) + 360) % 360;
        if (a === 90 || a === 270) return true;
      }
    } catch (e) {}
    return false; // Codex审: 无有效角度时的中性默认(竖版舞台)
  }
  function lockOrientation(landscape) {
    // Codex审: 仅手动选择时尝试锁定物理方向(Android/Chrome生效;iOS静默失败)
    try {
      if (window.screen && screen.orientation && typeof screen.orientation.lock === 'function') {
        var pr = screen.orientation.lock(landscape ? 'landscape' : 'portrait');
        if (pr && pr.then) pr.then(null, function () {});
      }
    } catch (e) {}
  }
  /* 当前有效方向: 手动横版/竖版优先, 自动模式跟随视口宽高(江月第四轮三.1) */
  function isLandscape() {
    if (orientMode === 'landscape') return true;
    if (orientMode === 'portrait') return false;
    return physicalLandscape();
  }
  function applyOrient() {
    var landscape = isLandscape();
    document.body.classList.toggle('stage-landscape', landscape);
    document.body.classList.toggle('stage-portrait', !landscape);
    updateOrientUI();
    refreshOrientArt(); // 转屏/手动切换横竖后, 按新方向换整图
  }
  function scheduleOrient() {
    clearTimeout(orientApplyTimer);
    orientApplyTimer = setTimeout(applyOrient, 120); // 防抖
  }
  function setOrientMode(m) {
    if (ORIENT_MODES.indexOf(m) < 0) return;
    orientMode = m;
    saveOrient();
    applyOrient();
    if (m !== 'auto') lockOrientation(m === 'landscape');
    toast('画面方向:' + ORIENT_LABEL[m] + (m === 'auto' ? '(跟随设备/陀螺仪)' : ''));
  }
  function updateOrientUI() {
    if (el.tglOrient) {
      el.tglOrient.title = '画面方向:' + ORIENT_LABEL[orientMode];
      var mini = el.tglOrient.querySelector('.mini');
      if (!mini) { mini = document.createElement('span'); mini.className = 'mini'; el.tglOrient.appendChild(mini); }
      mini.textContent = orientMode === 'auto' ? '自' : (orientMode === 'landscape' ? '横' : '竖');
    }
    if (el.setOrient) {
      el.setOrient.querySelectorAll('button').forEach(function (b) {
        b.classList.toggle('on', b.getAttribute('data-orient') === orientMode);
      });
    }
  }

  var AU = {
    unlocked: false,
    variant: 'jiangyue',
    music: true, sfx: true, voice: true,
    bgmA: null, bgmB: null, activeB: null, standbyB: null, amb: null, voiceEl: null,
    bgmFile: null, bgmTarget: null,
    ambFile: null, ambTarget: null,
    ducking: false
  };

  function $(id) { return document.getElementById(id); }
  function clamp(v) { return Math.max(0, Math.min(STAT_MAX, v)); }
  function nowStr() {
    var d = new Date();
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }
  /* 第五轮: 存档时间显示——旧存档没有 savedAtText 时用 savedAt 兜底, 并附相对时间 */
  function fmtTime(ms) {
    var d = new Date(ms);
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }
  function relTime(ms) {
    var s = Math.max(0, Math.round((Date.now() - ms) / 1000));
    if (s < 60) return '刚刚';
    if (s < 3600) return Math.floor(s / 60) + ' 分钟前';
    if (s < 86400) return Math.floor(s / 3600) + ' 小时前';
    return Math.floor(s / 86400) + ' 天前';
  }

  /* ---------------- 剧情数据访问 ---------------- */
  function story() { return window.STORY; }
  function node(id) { return story().nodes[id]; }
  function chapterTitle(id) {
    var cs = story().chapters || [];
    for (var i = 0; i < cs.length; i++) if (cs[i].id === id) return cs[i].title;
    return id || '';
  }
  function speakerName(who) {
    if (!who || who === 'narrator') return '';
    var sp = (story().speakers || {})[who];
    return sp ? sp.name : who;
  }

  /* ---------------- 数据校验 ---------------- */
  function validateStory() {
    var st = story(), errs = [], ids = Object.keys(st.nodes || {});
    function checkTarget(t, where) {
      if (t == null) return;
      if (!st.nodes[t]) errs.push(where + ' -> 目标节点不存在: ' + t);
    }
    ids.forEach(function (id) {
      var n = st.nodes[id];
      if (!n) return;
      checkTarget(n.next, id + '.next');
      (n.choices || []).forEach(function (c, i) {
        checkTarget(c.target, id + '.choices[' + i + ']');
        if (c.timer) checkTarget(c.timer.timeoutTarget, id + '.choices[' + i + '].timer');
        (c.effects || []).forEach(function (e) {
          if (e.stat && STAT_KEYS.indexOf(e.stat) < 0) errs.push(id + '.choices[' + i + '] 非法数值键: ' + e.stat);
          if (e.delta == null && e.value == null) errs.push(id + '.choices[' + i + '] effect 缺 delta/value');
        });
        (c.requirements || []).forEach(function (r) {
          if (STAT_KEYS.indexOf(r.stat) < 0) errs.push(id + '.choices[' + i + '] 非法门槛键: ' + r.stat);
        });
      });
      (n.routes || []).forEach(function (r, i) { checkTarget(r.next, id + '.routes[' + i + ']'); });
      (n.enterEffects || []).forEach(function (e) {
        if (e.stat && STAT_KEYS.indexOf(e.stat) < 0) errs.push(id + '.enterEffects 非法数值键: ' + e.stat);
      });
      if (n.type === 'ending') {
        if (!n.endingId || !(st.endings || {})[n.endingId]) errs.push(id + ' 结局节点引用无效 endingId: ' + n.endingId);
      }
      var hasVisual = n.bg || (n.sprites && n.sprites.length) || n.type === 'ending' || n.type === 'router';
      if (!hasVisual) errs.push(id + ' 缺少场景图 bg(且无立绘)');
      (n.sprites || []).forEach(function (sp, i) { if (!sp.img) errs.push(id + '.sprites[' + i + '] 缺 img'); });
      if (n.amb && !AMBIENCE[n.amb]) errs.push(id + ' 非法环境音键: ' + n.amb);
    });
    var seen = {}, queue = [st.startNode];
    while (queue.length) {
      var cur = queue.shift();
      if (!cur || seen[cur] || !st.nodes[cur]) continue;
      seen[cur] = 1;
      var nn = st.nodes[cur];
      if (nn.next) queue.push(nn.next);
      (nn.routes || []).forEach(function (r) { if (r.next) queue.push(r.next); });
      (nn.choices || []).forEach(function (c) { if (c.target) queue.push(c.target); if (c.timer) queue.push(c.timer.timeoutTarget); });
    }
    ids.forEach(function (id) { if (!seen[id]) errs.push('节点不可达(从起点无法到达): ' + id); });
    probeImages();
    if (errs.length) {
      console.error('[STORY 校验] ' + errs.length + ' 个问题:\n' + errs.join('\n'));
      toast('剧情数据有 ' + errs.length + ' 个问题(详见控制台 F12)', 4000);
    }
    return errs;
  }

  function collectImageRefs() {
    var st = story(), refs = {};
    Object.keys(st.nodes || {}).forEach(function (id) {
      var n = st.nodes[id];
      if (n.bg) refs[n.bg] = 1;
      (n.sprites || []).forEach(function (sp) { if (sp.img) refs[sp.img] = 1; });
    });
    Object.keys(st.endings || {}).forEach(function (e) { if (st.endings[e].img) refs[st.endings[e].img] = 1; });
    return Object.keys(refs);
  }

  function probeImages() {
    var refs = collectImageRefs();
    refs.forEach(function (src) {
      var im = new Image();
      im.onload = function () { im._ok = true; };
      im.onerror = function () {
        if (/\/round6\/r6-/.test(src) && Object.keys(PENDING_ART).some(function (k) { return src.indexOf('/' + k + '-') >= 0; })) return; // 第六轮待素材由画面诚实标注, 不弹旧版"缺图兜底"toast
        if (missingImages.indexOf(src) < 0) { missingImages.push(src); console.warn('[资源缺失] ' + src); }
      };
      im.src = src;
    });
    setTimeout(function () {
      if (missingImages.length) toast('有 ' + missingImages.length + ' 张图片缺失(详见控制台),已用占位色块兜底', 4000);
    }, 1500);
  }

  /* ================= 音频系统(江月音频对照表) ================= */
  function auLoadSettings() {
    try {
      var s = JSON.parse(localStorage.getItem(AUDIO_KEY) || '{}');
      if (typeof s.music === 'boolean') AU.music = s.music;
      if (typeof s.sfx === 'boolean') AU.sfx = s.sfx;
      if (typeof s.voice === 'boolean') AU.voice = s.voice;
    } catch (e) {}
    try {
      var v = String(localStorage.getItem(VARIANT_KEY) || '').replace(/^["']|["']$/g, '');
      if (VARIANTS.indexOf(v) >= 0) AU.variant = v;
    } catch (e) {}
  }
  function auSaveSettings() {
    try { localStorage.setItem(AUDIO_KEY, JSON.stringify({ music: AU.music, sfx: AU.sfx, voice: AU.voice })); } catch (e) {}
  }
  function isTrial() { return AU.variant === 'trial'; }
  /* 设置页"音频版本"一键切换(切回江月原版的唯一入口): 立即换当前BGM, 之后的音效/语音按新版本播 */
  function setAudioVariant(v) {
    if (VARIANTS.indexOf(v) < 0) return;
    AU.variant = v;
    try { localStorage.setItem(VARIANT_KEY, v); } catch (e) {}
    updateVariantUI();
    if (AU.unlocked && AU.bgmTarget) { AU.bgmFile = null; auBGM(AU.bgmTarget); } // 同一曲名换素材文件: 走1.5s交叉淡入淡出
    toast('音频版本:' + (isTrial() ? '试版(对比用)' : '江月版'));
  }
  function updateVariantUI() {
    if (el.setVariant) {
      el.setVariant.querySelectorAll('button').forEach(function (b) {
        b.classList.toggle('on', b.getAttribute('data-variant') === AU.variant);
      });
    }
  }
  function auEnsure() {
    if (AU.bgmA) return;
    // 双缓冲BGM: 交叉淡入需要两个元素并行(旧曲淡出与新曲淡入各1.5s)
    AU.bgmA = new Audio(); AU.bgmA.loop = true; AU.bgmA.preload = 'auto';
    AU.bgmB = new Audio(); AU.bgmB.loop = true; AU.bgmB.preload = 'auto';
    AU.amb = new Audio(); AU.amb.loop = true; AU.amb.preload = 'auto';
    document.body.appendChild(AU.bgmA);
    document.body.appendChild(AU.bgmB);
    document.body.appendChild(AU.amb);
    AU.activeB = AU.bgmA;
    AU.standbyB = AU.bgmB;
  }
  function fadeVol(node, to, ms, done) {
    if (!node) { if (done) done(); return; }
    var from = node.volume;
    var steps = Math.max(1, Math.round(ms / 100));
    var i = 0;
    node._fadeTo = to; // 可变目标: 语音duck/恢复可中途重定向
    if (node._fade) clearInterval(node._fade);
    node._fade = setInterval(function () {
      i++;
      var target = (node._fadeTo != null) ? node._fadeTo : to;
      node.volume = Math.max(0, Math.min(1, from + (target - from) * (i / steps)));
      if (i >= steps) { clearInterval(node._fade); node._fade = null; node.volume = target; if (done) done(); }
    }, Math.max(30, ms / steps));
  }
  function auBgmVol() { return (AU.music ? (AU.ducking ? VOL_DUCK : VOL_BGM) : 0); }

  function auBGM(name) {
    AU.bgmTarget = name || null;
    if (!AU.unlocked) return; // 首次点击后才出声
    auEnsure();
    var active = AU.activeB;
    if (!name) {
      if (active && !active.paused) fadeVol(active, 0, 1500, function () { try { active.pause(); } catch (e) {} });
      AU.bgmFile = null;
      return;
    }
    if (name === AU.bgmFile && active && !active.paused) return;
    // 交叉淡入: 备用元素起新曲淡入1.5s, 同时候用元素淡出旧曲1.5s(并行,非顺序)
    var newEl = AU.standbyB, oldEl = active;
    AU.activeB = newEl; AU.standbyB = oldEl;
    AU.bgmFile = name;
    try {
      newEl.src = isTrial() ? AUDIO + 'trial/bgm/codex-' + name + '.wav' : AUDIO + 'bgm/' + name + '.mp3';
      newEl.loop = true;
      newEl.volume = 0;
      var pr = newEl.play();
      if (pr && pr.catch) pr.catch(function () {});
      if (AU.music) fadeVol(newEl, auBgmVol(), 1500); // 淡入目标跟随duck状态(语音期间不误升回0.35)
      if (oldEl && !oldEl.paused) fadeVol(oldEl, 0, 1500, function () { try { oldEl.pause(); } catch (e) {} });
    } catch (e) {}
  }

  function auAmb(key) {
    AU.ambTarget = key || null;
    if (!AU.unlocked) return;
    if (!key) {
      if (AU.amb && !AU.amb.paused) fadeVol(AU.amb, 0, 800, function () { try { AU.amb.pause(); } catch (e) {} });
      AU.ambFile = null;
      return;
    }
    var name = AMBIENCE[key];
    if (!name) return;
    if (name === AU.ambFile && AU.amb && !AU.amb.paused) return;
    var startNew = function () {
      AU.ambFile = name;
      try {
        AU.amb.src = AUDIO + 'ambience/' + name + '.mp3';
        AU.amb.loop = true;
        AU.amb.volume = AU.music ? 0 : 0;
        var pr = AU.amb.play();
        if (pr && pr.catch) pr.catch(function () {});
        if (AU.music) fadeVol(AU.amb, VOL_AMB, 800);
      } catch (e) {}
    };
    if (AU.amb && AU.ambFile && !AU.amb.paused) fadeVol(AU.amb, 0, 800, startNew);
    else startNew();
  }

  function auVoice(name) {
    if (!AU.unlocked || !AU.voice) return;
    if (window.__game) window.__game.trace.voice.push(name + '@' + (S ? S.nodeId : 'ui'));
    if (AU.voiceEl) { try { AU.voiceEl.pause(); } catch (e) {} AU.voiceEl = null; } // 同一时刻只播一条
    var act = AU.activeB;
    if (act && !act.paused) { AU.ducking = true; act.volume = VOL_DUCK; act._fadeTo = VOL_DUCK; }
    try {
      AU.voiceEl = new Audio(isTrial() ? AUDIO + 'voice-trial/' + name + '.mp3' : AUDIO + 'voice/' + name + '.mp3');
      AU.voiceEl.volume = VOL_VOICE;
      var pr = AU.voiceEl.play();
      if (pr && pr.catch) pr.catch(function () {});
      AU.voiceEl.onended = function () {
        setTimeout(function () {
          AU.ducking = false;
          var a = AU.activeB;
          if (a && AU.music && !a.paused) { a.volume = VOL_BGM; a._fadeTo = VOL_BGM; } // 0.5s内恢复
        }, 500);
      };
    } catch (e) {}
  }

  function auSfx(name) {
    if (!AU.unlocked || !AU.sfx) return null;
    if (window.__game) window.__game.trace.sfx.push(name + '@' + (S ? S.nodeId : 'ui'));
    try {
      var trial = isTrial() && TRIAL_SFX[name]; // 试版音效按事件映射; 没有试版对应文件的音效仍播江月版
      var a = new Audio(trial ? AUDIO + 'trial/sfx/' + TRIAL_SFX[name] + '.wav' : AUDIO + 'sfx/' + name + '.mp3');
      a.volume = VOL_SFX;
      var pr = a.play();
      if (pr && pr.catch) pr.catch(function () {});
      return a;
    } catch (e) { return null; }
  }

  function applyAudioSettings() {
    // 开关UI同步
    if (el.setMusic) el.setMusic.setAttribute('data-on', AU.music ? '1' : '0');
    if (el.setSfx) el.setSfx.setAttribute('data-on', AU.sfx ? '1' : '0');
    if (el.setVoice) el.setVoice.setAttribute('data-on', AU.voice ? '1' : '0');
    updateVariantUI();
    if (el.tglMusic) el.tglMusic.classList.toggle('off', !AU.music);
    if (el.tglSfx) el.tglSfx.classList.toggle('off', !AU.sfx);
    // 音乐开关: 停/启 BGM+环境音
    if (AU.unlocked) {
      if (!AU.music) {
        [AU.bgmA, AU.bgmB, AU.amb].forEach(function (a) { if (a && !a.paused) { try { a.pause(); } catch (e) {} } });
      } else {
        if (AU.bgmFile && AU.activeB) { try { AU.activeB.volume = auBgmVol(); var p1 = AU.activeB.play(); if (p1 && p1.catch) p1.catch(function () {}); } catch (e) {} }
        if (AU.ambFile && AU.amb) { try { AU.amb.volume = VOL_AMB; var p2 = AU.amb.play(); if (p2 && p2.catch) p2.catch(function () {}); } catch (e) {} }
      }
      if (!AU.voice && AU.voiceEl) { try { AU.voiceEl.pause(); } catch (e) {} AU.voiceEl = null; AU.ducking = false; }
    }
    auSaveSettings();
  }

  function auFirstGesture() {
    var handler = function () {
      document.removeEventListener('pointerdown', handler, true);
      AU.unlocked = true;
      auEnsure();
      // iOS 需要用户手势申请方向/陀螺仪权限; Codex审: 处理授权结果,
      // 被拒/失败时自动模式仍靠视口 resize/orientationchange 跟随(陀螺仪只是辅助)
      try {
        if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === 'function') {
          var pr = DeviceOrientationEvent.requestPermission();
          var onDenied = function () { toast('陀螺仪未授权——方向将跟随屏幕旋转,自动模式不受影响', 3000); };
          if (pr && pr.then) pr.then(function (res) { if (res !== 'granted') onDenied(); }, onDenied);
        }
      } catch (e) {}
      if (curScreen === 'title') auBGM('bgm-homepage');
      else if (curScreen === 'game' && S) {
        auBGM(CHAPTER_BGM[S.chapterId] || null);
        auAmb(AU.ambTarget || null);
      } else if (curScreen === 'ending') auBGM(AU.bgmTarget);
    };
    document.addEventListener('pointerdown', handler, true);
  }

  /* ---------------- 存档 ---------------- */
  function serialize() {
    return {
      schemaVersion: SCHEMA_VERSION,
      gameVersion: GAME_VERSION,
      savedAt: Date.now(),
      savedAtText: nowStr(),
      state: JSON.parse(JSON.stringify(S))
    };
  }
  function deserialize(env) {
    if (!env || typeof env !== 'object') return null;
    if (env.schemaVersion !== SCHEMA_VERSION) { console.warn('存档版本不匹配,尝试安全回退', env.schemaVersion); return null; }
    var st = env.state;
    if (!st || !st.nodeId || !story().nodes[st.nodeId]) return null;
    if (!st.stats || typeof st.stats !== 'object') st.stats = {};
    STAT_KEYS.forEach(function (k) {
      if (typeof st.stats[k] !== 'number' || !isFinite(st.stats[k])) st.stats[k] = 0;
      else st.stats[k] = clamp(st.stats[k]);
    });
    if (!st.flags || typeof st.flags !== 'object') st.flags = {};
    // 第六轮旧档迁移: 已选"反手"的旧档若正停在 c8_n06, 接到新的已牵手分支节点。
    if (st.nodeId === 'c8_n06' && st.flags.held_hand === true) st.nodeId = 'c8_n06_held';
    if (!Array.isArray(st.history)) st.history = [];
    st.history = st.history.filter(function (s) {
      if (!s || typeof s.nodeId !== 'string' || !story().nodes[s.nodeId]) return false;
      if (!s.stats || typeof s.stats !== 'object' || !s.flags || typeof s.flags !== 'object') return false;
      STAT_KEYS.forEach(function (k) {
        if (typeof s.stats[k] !== 'number' || !isFinite(s.stats[k])) s.stats[k] = 0;
        else s.stats[k] = clamp(s.stats[k]);
      });
      return true;
    });
    if (typeof st.lineIndex !== 'number' || st.lineIndex < 0 || !isFinite(st.lineIndex)) st.lineIndex = 0;
    // 已播语音表(江月第四轮 D-06): 旧档缺项=空数组; 只留字符串并去重, 读档后同一行不重播
    if (!Array.isArray(st.voicePlayed)) st.voicePlayed = [];
    st.voicePlayed = st.voicePlayed.filter(function (f, i, a) { return typeof f === 'string' && a.indexOf(f) === i; });
    return st;
  }
  function lsGet(key) {
    try { var raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : null; }
    catch (e) { return null; }
  }
  function lsSet(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); return true; }
    catch (e) {
      if (e && (e.name === 'QuotaExceededError' || e.code === 22)) toast('存档空间不足,请在读档里删除旧存档', 3500);
      else toast('存档写入失败', 3000);
      return false;
    }
  }
  function lsDel(key) { try { localStorage.removeItem(key); } catch (e) {} }

  function autosave() { if (S) lsSet(AUTOSAVE_KEY, serialize()); }
  function getUnlockedEndings() { return lsGet(GALLERY_KEY) || []; }
  function unlockEnding(id) {
    var u = getUnlockedEndings();
    if (u.indexOf(id) < 0) { u.push(id); lsSet(GALLERY_KEY, u); }
  }

  /* ---------------- 屏幕切换 ---------------- */
  function showScreen(name) {
    curScreen = name;
    ['screen-title', 'screen-game', 'screen-ending'].forEach(function (id) {
      $(id).classList.toggle('active', id === 'screen-' + name);
    });
    if (name === 'title') {
      auBGM('bgm-homepage'); auAmb(null);
      refreshOrientArt(); // 首页主视觉也走横竖装图接口(回标题时按当前方向取图)
    }
  }
  function openOverlay(id) { $(id).classList.remove('hidden'); }
  function closeOverlay(id) { $(id).classList.add('hidden'); }
  function closeAllOverlays() {
    ['menu-overlay', 'slots-overlay', 'gallery-overlay', 'settings-overlay', 'confirm-overlay', 'log-overlay'].forEach(closeOverlay);
  }

  /* 自绘确认框(江月第三轮#七: 不再依赖 window.confirm) */
  var confirmCb = null;
  function askConfirm(msg, cb) {
    el.confirmMsg.textContent = msg;
    confirmCb = cb;
    openOverlay('confirm-overlay');
  }

  var toastTimer = null;
  function toast(msg, ms) {
    el.toast.textContent = msg;
    el.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.classList.add('hidden'); }, ms || 2200);
  }

  /* ---------------- 数值面板 + 飘字 ---------------- */
  function updateStatsPanel() {
    STAT_KEYS.forEach(function (k) {
      var row = el.statsPanel.querySelector('.stat-row[data-stat="' + k + '"]');
      if (!row || !S) return;
      var v = S.stats[k] || 0;
      row.querySelector('.bar-fill').style.width = (v / STAT_MAX * 100) + '%';
      row.querySelector('.stat-val').textContent = v;
    });
  }
  function spawnChip(text, down, idx) {
    var chip = document.createElement('div');
    chip.className = 'fx-chip' + (down ? ' down' : '');
    chip.textContent = text;
    chip.style.top = (34 + idx * 12) + '%';
    el.fxLayer.appendChild(chip);
    setTimeout(function () { if (chip.parentNode) chip.parentNode.removeChild(chip); }, 1850);
  }

  /* ---------------- 节点进入 ---------------- */
  /* 第六轮: 只读对话回顾。独立于存档快照, 回溯/换支不会删掉已经读过的内容。 */
  function loadBacklog() {
    backlog = []; backlogKeys = {};
    try {
      var a = JSON.parse(localStorage.getItem(BACKLOG_KEY) || '[]');
      if (!Array.isArray(a)) return;
      a.forEach(function (e) {
        if (!e || typeof e.key !== 'string' || typeof e.text !== 'string' || backlogKeys[e.key]) return;
        backlogKeys[e.key] = 1; backlog.push(e);
      });
      if (backlog.length > BACKLOG_MAX) {
        backlog = backlog.slice(-BACKLOG_MAX);
        backlogKeys = {}; backlog.forEach(function (e) { backlogKeys[e.key] = 1; });
      }
    } catch (e) { backlog = []; backlogKeys = {}; }
  }
  function saveBacklog() {
    try { localStorage.setItem(BACKLOG_KEY, JSON.stringify(backlog)); } catch (e) {}
  }
  function recordBacklog(e) {
    if (!e || !e.key || backlogKeys[e.key]) return;
    backlog.push(e); backlogKeys[e.key] = 1;
    while (backlog.length > BACKLOG_MAX) { var old = backlog.shift(); if (old) delete backlogKeys[old.key]; }
    saveBacklog();
  }
  function renderBacklog() {
    if (!el.logList) return;
    el.logList.innerHTML = '';
    if (el.logCount) el.logCount.textContent = '(' + backlog.length + ')';
    if (!backlog.length) {
      var empty = document.createElement('div'); empty.className = 'log-empty'; empty.textContent = '还没有读过的对白。';
      el.logList.appendChild(empty); return;
    }
    backlog.forEach(function (e) {
      var row = document.createElement('div'); row.className = 'log-entry ' + (e.kind === 'choice' ? 'choice' : e.kind || 'line');
      var meta = document.createElement('div'); meta.className = 'log-meta';
      var chapter = story().chapters.filter(function (c) { return c.id === e.chapterId; })[0];
      meta.textContent = (chapter ? chapter.title : e.chapterId || '') + (e.kind === 'choice' ? ' · 选择' : '');
      var who = document.createElement('span'); who.className = 'log-who';
      who.textContent = e.kind === 'choice' ? '你的选择' : (speakerName(e.who) || '旁白');
      var body = document.createElement('div'); body.className = 'log-text'; body.textContent = e.kind === 'choice' ? '▶ ' + e.text : e.text;
      row.appendChild(meta); row.appendChild(who); row.appendChild(body); el.logList.appendChild(row);
    });
    el.logList.scrollTop = el.logList.scrollHeight;
  }

  /* 第六轮: 本次运行内逐句回退; 数值/flag回到该句显示时点, 不重新结算。 */
  function recordStep() {
    if (suppressStepPush || !S) return;
    var top = stepStack[stepStack.length - 1];
    if (top && top.nodeId === S.nodeId && top.lineIndex === S.lineIndex) return;
    stepStack.push({ nodeId: S.nodeId, lineIndex: S.lineIndex, stats: JSON.parse(JSON.stringify(S.stats)), flags: JSON.parse(JSON.stringify(S.flags)), chapterId: S.chapterId });
    if (stepStack.length > STEP_MAX) stepStack.shift();
  }
  function goBackOneLine() {
    if (!S || (phase !== 'typing' && phase !== 'lineComplete') || timerState) { toast('当前状态不能逐句回退', 2000); return; }
    if (stepStack.length < 2) { toast('已经是本次阅读的第一句了', 2000); return; }
    stepStack.pop();
    var prev = stepStack[stepStack.length - 1];
    var played = (S.voicePlayed || []).slice();
    S.stats = JSON.parse(JSON.stringify(prev.stats));
    S.flags = JSON.parse(JSON.stringify(prev.flags));
    S.chapterId = prev.chapterId;
    S.voicePlayed = played; // 已播语音不因后退而重播
    el.chapterLabel.textContent = chapterTitle(prev.chapterId);
    updateStatsPanel();
    suppressStepPush = true;
    enterNode(prev.nodeId, { skipEnterEffects: true, noPushHistory: true, lineIndex: prev.lineIndex });
    suppressStepPush = false;
    toast('已回到上一句', 1500);
  }
  function pushHistorySnapshot() {
    var top = S.history[S.history.length - 1];
    if (top && top.nodeId === S.nodeId) return;
    S.history.push({
      nodeId: S.nodeId,
      stats: JSON.parse(JSON.stringify(S.stats)),
      flags: JSON.parse(JSON.stringify(S.flags)),
      chapterId: S.chapterId,
      voicePlayed: (S.voicePlayed || []).slice() // 江月第四轮 D-06: 快照带已播语音副本, 回溯恢复用
    });
    if (S.history.length > 60) S.history.shift();
  }

  function applyEffects(list, float) {
    var chips = [], up = 0, down = 0;
    (list || []).forEach(function (e) {
      if (e.stat) {
        var d = e.delta || 0;
        S.stats[e.stat] = clamp((S.stats[e.stat] || 0) + d);
        if (float && d !== 0) { chips.push({ name: STAT_NAMES[e.stat] || e.stat, d: d }); if (d > 0) up++; else down++; }
      } else if (e.flag) { S.flags[e.flag] = (e.value === undefined ? true : e.value); }
    });
    updateStatsPanel();
    if (float) {
      if (up) auSfx('sfx-value-up');
      if (down) auSfx('sfx-value-down');
      chips.forEach(function (c, i) {
        setTimeout(function () { spawnChip(c.name + (c.d > 0 ? ' +' : ' ') + c.d, c.d < 0, i); }, i * 240);
      });
    }
  }

  function enterNode(id, opts) {
    opts = opts || {};
    var n = node(id);
    if (!n) { console.error('节点不存在:', id); toast('剧情节点缺失: ' + id); return; }
    S.nodeId = id;
    S.lineIndex = opts.lineIndex || 0;
    stopTimer();
    hideChoices();
    phase = 'idle';

    if (n.chapterId && n.chapterId !== S.chapterId) {
      S.chapterId = n.chapterId;
      el.chapterLabel.textContent = chapterTitle(n.chapterId);
      auBGM(CHAPTER_BGM[n.chapterId] || null); // 每章专属BGM,交叉淡入淡出
    }
    if (!opts.skipEnterEffects) applyEffects(n.enterEffects, false);

    // 含选择点的节点: 进入即压回溯快照(回溯恢复时不重压,保证能连按回退更早岔路)
    if ((n.choices || []).length && !opts.noPushHistory) pushHistorySnapshot();

    /* ---- 音频/画面标签(江月音频对照表) ---- */
    auAmb(n.amb || null);
    if (n.heart) { auSfx('sfx-heartbeat'); el.vignette.classList.add('glow'); }
    else el.vignette.classList.remove('glow');
    if (n.bell) auSfx('sfx-bell');
    if (n.cheer) auSfx('sfx-cheer');
    if (n.voice && n.type !== 'ending' && S.voicePlayed.indexOf(n.voice) < 0) {
      S.voicePlayed.push(n.voice);
      auVoice(n.voice);
    }

    // ending 自带整屏图: 不把游戏背景淡成空, 否则切结局前会露深色底。
    if (n.type !== 'ending') renderScene(n);
    autosave();

    if (n.type === 'ending') {
      // 结局BGM分组 + 先解锁音效,0.8秒后语音(音频对照表)
      auBGM(ENDING_BGM[n.endingId] || 'bgm-ending-daily');
      auAmb(null);
      auSfx('sfx-ending-unlock');
      // 江月第四轮 D-06: 结局语音绑在该节点 lines[0](voiceOnLine), 不再用节点级 voice; 解锁音效后0.8秒播一次
      var ev = (n.voiceOnLine || [])[0];
      if (ev && takeLineVoice(ev)) setTimeout(function () { auVoice(ev.file); }, 800);
      showEnding(n);
      return;
    }
    var lines = n.lines || [];
    if (S.lineIndex >= lines.length) {
      if ((n.choices || []).length) { phase = 'choices'; showChoices(n); }
      else if (n.type === 'chapterEnd') { showChapterEnd(n); }
      else {
        var tgt = (n.routes && n.routes.length) ? resolveRouterTarget(n) : n.next;
        if (tgt) enterNode(tgt, opts);
        else toast('剧情在此中断(节点缺少 next/choices)', 3000);
      }
      return;
    }
    phase = 'typing';
    startTyping();
  }

  /* 路由节点: 按顺序匹配 routes[].requireFlag/requirements, 兜底 n.next */
  function resolveRouterTarget(n) {
    var routes = n.routes || [];
    for (var i = 0; i < routes.length; i++) {
      var r = routes[i], ok = true;
      if (r.requireFlag) { for (var f in r.requireFlag) { if (!S.flags[f]) ok = false; } }
      if (r.requirements) {
        for (var j = 0; j < r.requirements.length; j++) {
          var q = r.requirements[j], v = S.stats[q.stat] || 0;
          if (q.op === '>=' && !(v >= q.value)) ok = false;
          else if (q.op === '<=' && !(v <= q.value)) ok = false;
          else if (q.op === '>' && !(v > q.value)) ok = false;
          else if (q.op === '<' && !(v < q.value)) ok = false;
          else if (q.op === '==' && !(v === q.value)) ok = false;
        }
      }
      if (ok && r.next) return r.next;
    }
    return n.next;
  }

  /* 最终整合包: 行级换图 —— lineBg 把台词行号映射到图片路径,走到该行时优先于节点 bg */
  function bgFor(n, i) {
    var lb = n && n.lineBg;
    var best = '';
    if (lb) {
      Object.keys(lb).map(Number).filter(function (k) { return isFinite(k) && k <= i && lb[k]; })
        .sort(function (a, b) { return a - b; })
        .forEach(function (k) { best = lb[k]; });
    }
    return best || (n && n.bg) || '';
  }

  /* 第六轮: 背景取景只改变画面本身的轻量平移/缩放, 永不改对话框/选项/横竖布局。 */
  function viewFor(n, statePhase) {
    if (!n || !n.view) return null;
    var v = statePhase === 'choices' && n.view.choices ? n.view.choices : n.view.normal;
    if (!v) return null;
    var perOrient = v[isLandscape() ? 'landscape' : 'portrait'];
    if (perOrient) v = { scale: perOrient.scale || v.scale || 1, x: perOrient.x != null ? perOrient.x : (v.x || 0), y: perOrient.y != null ? perOrient.y : (v.y || 0) };
    return { scale: v.scale || 1, x: v.x || 0, y: v.y || 0 };
  }
  function paintFrame(layer, view) {
    if (!layer) return;
    layer._view = view || null;
    if (view) {
      layer.style.transformOrigin = '50% 50%';
      layer.style.transform = 'translate(' + view.x + '%, ' + view.y + '%) scale(' + view.scale + ')';
    } else {
      layer.style.transform = '';
      layer.style.transformOrigin = '';
    }
  }
  function syncView(n, statePhase) {
    if (bgActive) paintFrame(bgActive, viewFor(n, statePhase));
  }

  function renderScene(n) {
    // 江月第四轮二.1/三.3: 去立绘,人物用江月整图;背景经横竖装图接口铺满全屏(不再做立绘模糊延展)
    if (n.type === 'router') return; // 路由节点无画面, 立即由 enterNode 解析目标, 不闪首页图
    var view = viewFor(n, phase);
    setBg(bgFor(n, (S && S.lineIndex) || 0), view);
    var cardMode = n.type === 'card' || n.type === 'chapterEnd' || n.type === 'router';
    el.spriteLayer.innerHTML = '';
    (n.sprites || []).forEach(function (sp) {
      var img = document.createElement('img');
      img.className = 'sprite ' + (sp.pos || 'center') + (sp.dim ? ' dim' : '') + (cardMode ? ' on-card' : '');
      img.src = sp.img;
      img.alt = speakerName(sp.who) || 'sprite';
      el.spriteLayer.appendChild(img);
      preloadImg(sp.img);
    });
    el.choices.classList.toggle('card-mode', cardMode && phase !== 'choices');
  }

  /* ================= 装图接口(江月第四轮三.1;定义见 docs/round4-codex/data/image-interface.json) =================
   * 江月的横竖同图放 assets/img/round4/,命名 <编号>-横.<ext> / <编号>-竖.<ext>
   * (编号=旧图文件名:场景 00~88、首页 homepage、结局 80~86)。清单 assets/js/img-bundle.js 由
   * tools/build-img-manifest.js 扫描生成;装入新图后运行一次即可,不用改剧情数据。
   * 选图: 手动横版/竖版优先,自动模式按视口;目标方向缺图 → 回退同编号另一方向图 → 再回退旧版原图。
   * 过渡期(竖图未到): 旧版 16:9 图横屏 cover 铺满,竖屏按 100% 100% 铺满(会变形,竖图到位即替换);
   * 不做模糊填充、不留边、不加纯色边。 */
  var BUNDLE = (window.IMG_BUNDLE && window.IMG_BUNDLE.files) || {};
  var artCache = {};
  var artNotes = [];
  var TITLE_ART = 'assets/img/round4/homepage-无按钮-横.webp';

  function bundleKey(rel) {
    var m = /([^\/]+?)(?:\.[A-Za-z0-9]+)?$/.exec(rel || '');
    if (!m) return null;
    /* 最终整合包: 节点 bg 直接指向 round4 的"<编号-名称>-横.webp";清单键=去掉方向后缀(与 tools/build-img-manifest.js 一致) */
    var s = m[1].replace(/-(横|竖|h|v|landscape|portrait)$/, '');
    return /^homepage/.test(s) ? 'homepage' : s;
  }
  function artNote(msg) {
    if (artNotes.indexOf(msg) < 0) { artNotes.push(msg); console.warn('[装图接口] ' + msg); }
  }
  /* 解析一张图在当前方向该用哪个文件、怎么铺 */
  function resolveArt(rel) {
    var key = bundleKey(rel), o = isLandscape() ? '横' : '竖', other = o === '横' ? '竖' : '横';
    var b = BUNDLE[key];
    if (b && b[o]) return { url: b[o], fit: 'cover', key: key, orient: o };
    if (b && b[other]) {
      artNote('缺 ' + key + '-' + o + ' 图, 回退 ' + key + '-' + other);
      return { url: b[other], fit: '100% 100%', key: key, orient: other };
    }
    return { url: rel, fit: o === '横' ? 'cover' : '100% 100%', key: key, orient: '横' }; // 旧版原图=横版 16:9
  }
  /* 预加载: 加载完成(或确认失败)后才回调,避免空帧;同一文件只请求一次 */
  function loadArt(url, cb) {
    var im = artCache[url];
    if (!im) {
      im = artCache[url] = new Image();
      im._cbs = [];
      im.onload = function () { im._ok = true; artFlush(im); };
      im.onerror = function () { im._bad = true; artFlush(im); };
      im.src = url;
    }
    if (im._ok || im._bad) { cb(); return; }
    im._cbs.push(cb);
  }
  function artFlush(im) { var cbs = im._cbs; im._cbs = []; cbs.forEach(function (f) { f(); }); }
  /* 清单里的图实际缺失: 撤掉该清单项, 让下一次解析回退 */
  function artMissing(art, rel) {
    var im = artCache[art.url];
    if (!im || !im._bad || art.url === rel) return false;
    artNote('图片加载失败, 回退原图: ' + art.url);
    if (BUNDLE[art.key]) delete BUNDLE[art.key][art.orient];
    return true;
  }
  function resolveAndLoad(rel, onReady) {
    var art = resolveArt(rel);
    loadArt(art.url, function () {
      if (artMissing(art, rel)) resolveAndLoad(rel, onReady);
      else onReady(art);
    });
  }
  function paintArt(elm, art) {
    if (art && art.pending) {
      elm.style.backgroundImage = 'none';
      elm.style.backgroundSize = 'cover';
      elm.setAttribute('data-pending', art.pending);
      elm.classList.add('pending');
      return;
    }
    elm.classList.remove('pending');
    elm.removeAttribute('data-pending');
    elm.style.backgroundImage = 'url("' + art.url + '")';
    elm.style.backgroundSize = art.fit;
  }
  function pendingFor(rel, art) {
    var im = art && artCache[art.url];
    var key = '';
    Object.keys(PENDING_ART).forEach(function (k) { if (rel && rel.indexOf('/' + k + '-') >= 0) key = k; });
    if (key && im && im._bad) return PENDING_ART[key];
    return '';
  }
  /* 预热同编号的另一方向图,转屏时立即能换 */
  function warmOther(art) {
    var b = BUNDLE[art.key], o2 = art.orient === '横' ? '竖' : '横';
    if (b && b[o2]) loadArt(b[o2], function () {});
  }
  function setTitleBg() { setArt(el.titleBg, TITLE_ART); }
  function setEndingArt(rel) {
    el.endingArt._curSrc = rel;
    setArt(el.endingArt, rel);
  }
  /* 给背景元素按当前方向装图;序号防止转屏/连续切换时旧图后到覆盖新图 */
  function setArt(elm, rel) {
    var tok = elm._artTok = (elm._artTok || 0) + 1;
    resolveAndLoad(rel, function (art) { if (tok === elm._artTok) paintArt(elm, art); });
  }
  /* 转屏/手动切换横竖后,给当前屏的背景按新方向重新取图 */
  function refreshOrientArt() {
    if (curScreen === 'title') setTitleBg();
    else if (curScreen === 'game') { if (el.bgLayer && el.bgLayer._curSrc) setBg(el.bgLayer._curSrc, viewFor(S && node(S.nodeId), phase)); }
    else if (curScreen === 'ending' && el.endingArt && el.endingArt._curSrc) setEndingArt(el.endingArt._curSrc);
  }

  /* 第六轮: 双层交叉淡化。旧图留在下层一直可见, 新图预载完成后在上层淡入;
   * 不再先把唯一背景淡到透明, 因此加载/换场中间不会露深色底。 */
  function ensureBgLayers() {
    if (el.bgUnder) return;
    var under = document.createElement('div');
    under.id = 'bg-layer-under'; under.className = 'bg-layer'; under.setAttribute('aria-hidden', 'true');
    under.style.opacity = '0'; under.style.zIndex = '1';
    el.bgLayer.parentNode.insertBefore(under, el.bgLayer);
    el.bgUnder = under;
  }
  function paintBgLayer(layer, art, view) {
    layer._art = art;
    paintArt(layer, art);
    paintFrame(layer, view);
  }
  function setBg(rel, view) {
    ensureBgLayers();
    el.bgLayer._curSrc = rel || null; // 对外状态仍是"当前应显示的剧情图"; 方向切换据此重取
    var tok = ++bgSeq;
    if (!rel) return; // 无图节点(结局)保留下层旧画面, 结局自有整屏图覆盖
    var same = !!(bgActive && bgActive._curSrc === rel);
    resolveAndLoad(rel, function (art) {
      if (tok !== bgSeq) return; // 连续切图只接受最后一次
      var pending = pendingFor(rel, art);
      if (pending) art = { url: art.url, fit: 'cover', key: art.key, orient: art.orient, pending: pending };
      warmOther(art);
      if (same) { // 同一路径仅方向重解析: 原地瞬时更新, 不闪
        paintBgLayer(bgActive, art, view);
        bgActive._curSrc = rel;
        bgActive.style.opacity = '1'; bgActive.style.zIndex = '2';
        return;
      }
      var old = bgActive;
      var next = old === el.bgLayer ? el.bgUnder : el.bgLayer;
      next._curSrc = rel;
      paintBgLayer(next, art, view);
      if (!old) { // 首次进入: 没有旧图可保留
        next.style.zIndex = '2'; next.style.opacity = '1'; bgActive = next; return;
      }
      // 先确保候选层透明并置于旧图之上, 再触发已有的 .34s opacity 过渡。
      next.style.opacity = '0'; next.style.zIndex = '3';
      void next.offsetWidth;
      next.style.opacity = '1';
      bgActive = next;
      setTimeout(function () {
        if (tok !== bgSeq || next !== bgActive) return;
        old.style.opacity = '0'; old.style.zIndex = '1'; // 此时新图已完全不透明
        next.style.zIndex = '2';
      }, 360);
    });
  }

  /* 预载(与装图接口共用缓存): 开机 probeImages 预载过的图, 装图时不必再等加载 */
  function preloadImg(src) {
    if (!src || artCache[src]) return;
    loadArt(src, function () { if (artCache[src]._bad) console.warn('[渲染缺图]', src); });
  }

  /* ---------------- 打字机 ---------------- */
  function currentNode() { return node(S.nodeId); }
  function currentLine() {
    var n = currentNode();
    return (n.lines || [])[S.lineIndex] || { who: 'narrator', text: '' };
  }

  /* 行级语音该不该播(江月第四轮 D-06): 这一行绑了语音、本局还没播过, 才登记并返回 true。
     trialOnly 的条目只在"试版"音频版本播, 江月版直接跳过。回溯/读档靠 voicePlayed 保证同一行不重播。 */
  function takeLineVoice(v) {
    if (!v || (S.voicePlayed || []).indexOf(v.file) >= 0) return false;
    if (v.trialOnly && !isTrial()) return false;
    (S.voicePlayed = S.voicePlayed || []).push(v.file);
    return true;
  }

  function startTyping() {
    var line = currentLine();
    var vn0 = currentNode();
    syncView(vn0, 'typing');
    recordBacklog({ key: 'L|' + S.nodeId + '|' + S.lineIndex, kind: 'line', nodeId: S.nodeId, lineIndex: S.lineIndex, chapterId: S.chapterId, who: line.who || 'narrator', text: line.text || '' });
    recordStep();
    el.speaker.textContent = speakerName(line.who);
    el.text.textContent = '';
    el.advanceHint.classList.remove('show');
    el.dialogue.classList.remove('hidden'); // 出选项时隐藏,回到对白时恢复
    // 江月第三轮补充: 语音只绑对应台词行,走到该行才播一次(回溯/重进不重复)
    var vn = currentNode();
    (vn.voiceOnLine || []).forEach(function (v) {
      if (v.line === S.lineIndex && takeLineVoice(v)) auVoice(v.file);
    });
    phase = 'typing';
    clearInterval(typeTimer);
    var i = 0, full = line.text || '';
    typeTimer = setInterval(function () {
      i++;
      el.text.textContent = full.slice(0, i);
      if (i >= full.length) finishTyping();
    }, TYPE_SPEED);
    el._fullText = full;
  }

  function finishTyping() {
    clearInterval(typeTimer);
    typeTimer = null;
    el.text.textContent = el._fullText || '';
    phase = 'lineComplete';
    el.advanceHint.classList.add('show');
  }

  /* ---------------- 推进 ---------------- */
  function advance() {
    if (phase === 'typing') { finishTyping(); return; }
    if (phase !== 'lineComplete') return;
    var n = currentNode();
    S.lineIndex++;
    if (S.lineIndex < (n.lines || []).length) { auSfx('sfx-page'); setBg(bgFor(n, S.lineIndex)); startTyping(); return; }
    el.advanceHint.classList.remove('show');
    auSfx('sfx-page');
    if ((n.choices || []).length) { showChoices(n); return; }
    if (n.type === 'chapterEnd') { showChapterEnd(n); return; }
    if (n.next) { enterNode(n.next); return; }
    toast('剧情在此中断(节点缺少 next/choices)', 3000);
  }

  function showChapterEnd(n) {
    phase = 'choices';
    el.dialogue.classList.add('hidden'); // 选项阶段: 空对话框不留
    el.choices.classList.add('card-mode');
    el.choices.innerHTML = '';
    var btn = document.createElement('button');
    btn.className = 'choice';
    var hook = (n.hookText || '');
    btn.textContent = n.next ? ('▶ ' + (n.nextLabel || '进入下一章')) : '— 本章完 · 返回标题 —';
    if (hook) {
      var hint = document.createElement('span');
      hint.className = 'req-hint';
      hint.textContent = hook;
      btn.appendChild(hint);
    }
    btn.onclick = function () {
      auSfx('sfx-click');
      if (n.next) enterNode(n.next);
      else { showScreen('title'); phase = 'title'; refreshContinueBtn(); }
    };
    el.choices.appendChild(btn);
    el.choices.classList.remove('hidden');
  }

  /* ---------------- 选项 / 门槛 / 限时 ---------------- */
  function isAvailable(c) {
    var reqs = c.requirements || [];
    for (var i = 0; i < reqs.length; i++) {
      var r = reqs[i], v = S.stats[r.stat] || 0;
      switch (r.op) {
        case '>=': if (!(v >= r.value)) return false; break;
        case '<=': if (!(v <= r.value)) return false; break;
        case '>':  if (!(v > r.value)) return false; break;
        case '<':  if (!(v < r.value)) return false; break;
        case '==': if (!(v === r.value)) return false; break;
        default: return false;
      }
    }
    if (c.requireFlag) {
      for (var f in c.requireFlag) {
        var have = !!S.flags[f];
        if (c.requireFlag[f] === false) { if (have) return false; }
        else if (!have) return false;
      }
    }
    if (c.requireFlagAny) {
      var any = false;
      for (var f2 in c.requireFlagAny) {
        var w = c.requireFlagAny[f2];
        if (w === false ? !S.flags[f2] : !!S.flags[f2]) { any = true; break; }
      }
      if (!any) return false;
    }
    return true;
  }
  function getUnavailableReason(c) {
    if (c.unavailableText) return c.unavailableText;
    var parts = [];
    (c.requirements || []).forEach(function (r) {
      parts.push('需要 ' + (STAT_NAMES[r.stat] || r.stat) + ' ' + r.op + ' ' + r.value + '(当前 ' + (S.stats[r.stat] || 0) + ')');
    });
    if (c.requireFlag) parts.push('缺少前置剧情');
    if (c.requireFlagAny) parts.push('缺少任一前置支线');
    return parts.join(';');
  }

  function showChoices(n) {
    phase = 'choices';
    syncView(n, 'choices');
    el.dialogue.classList.add('hidden'); // 江月#5: 选项出现时隐藏空对话框和"点击继续"
    el.choices.classList.add('card-mode');
    el.choices.innerHTML = '';
    var anyAvailable = false;
    (n.choices || []).forEach(function (c, idx) {
      var ok = isAvailable(c);
      if (ok) anyAvailable = true;
      var btn = document.createElement('button');
      btn.className = 'choice' + (ok ? '' : ' locked');
      btn.textContent = (idx + 1) + '. ' + c.text;
      if (!ok) {
        var hint = document.createElement('span');
        hint.className = 'req-hint';
        hint.textContent = '🔒 ' + getUnavailableReason(c);
        btn.appendChild(hint);
      }
      btn.onclick = function () { pickChoice(n, c, btn); };
      el.choices.appendChild(btn);
    });
    el.choices.classList.remove('hidden');
    if (!anyAvailable) toast('所有选项都未达标 — 可打开菜单「回溯到上一岔路」', 3500);
    updateRewindBtn();
    var timed = (n.choices || []).filter(function (c) { return c.timer; })[0];
    if (timed) startTimer(n, timed);
  }

  function pickChoice(n, c, btn) {
    auSfx('sfx-click'); // 点下瞬间
    if (phase !== 'choices') return;
    if (!isAvailable(c)) { toast(getUnavailableReason(c), 2600); return; }
    stopCountdownSfx();
    stopTimer();
    pushHistorySnapshot(); // 选择前压快照(若进入时已压且顶部相同则去重跳过)
    recordBacklog({ key: 'C|' + n.id + '|' + n.choices.indexOf(c) + '|' + c.target, kind: 'choice', nodeId: n.id, lineIndex: S.lineIndex, chapterId: S.chapterId, who: '', text: c.text || '' });
    applyEffects(c.effects, true); // 带飘字+数值音效
    if (c.setFlags) for (var f in c.setFlags) S.flags[f] = c.setFlags[f];
    // 选项级语音(江月第三轮: 走到该台词才播,如终局告白句)
    if (c.voice && (S.voicePlayed || []).indexOf(c.voice) < 0) {
      (S.voicePlayed = S.voicePlayed || []).push(c.voice);
      auVoice(c.voice);
    }
    hideChoices();
    phase = 'idle';
    enterNode(c.target);
  }

  function hideChoices() {
    el.choices.classList.add('hidden');
    el.choices.innerHTML = '';
    el.choices.classList.remove('card-mode');
  }

  function stopCountdownSfx() {
    if (timerState && timerState.cdEl) { try { timerState.cdEl.pause(); } catch (e) {} timerState.cdEl = null; }
  }

  function startTimer(n, timedChoice) {
    var sec = timedChoice.timer.sec || 15;
    timerState = { fired: false, total: sec, cdPlayed: false, cdEl: null };
    el.timerLabel.textContent = '⏱ 限时决定:' + sec + ' 秒';
    el.timerFill.style.width = '100%';
    el.timerBar.classList.remove('hidden');
    var start = Date.now();
    timerState.interval = setInterval(function () {
      var left = timerState.total - (Date.now() - start) / 1000;
      if (left <= 0) {
        el.timerFill.style.width = '0%';
        if (!timerState.fired) {
          timerState.fired = true;
          stopCountdownSfx(); // 超时立刻停倒计时音效
          stopTimer();
          toast('超时了…', 1800);
          hideChoices();
          phase = 'idle';
          applyEffects(timedChoice.timer.effects, true);
          enterNode(timedChoice.timer.timeoutTarget);
        }
      } else {
        el.timerFill.style.width = (left / timerState.total * 100) + '%';
        el.timerLabel.textContent = '⏱ 限时决定:' + Math.ceil(left) + ' 秒';
        // 最后3秒播倒计时音效(只播一次,不叠加)
        if (left <= 3 && !timerState.cdPlayed) {
          timerState.cdPlayed = true;
          timerState.cdEl = auSfx('sfx-countdown');
        }
      }
    }, 100);
  }
  function stopTimer() {
    stopCountdownSfx();
    if (timerState) { clearInterval(timerState.interval); timerState = null; }
    el.timerBar.classList.add('hidden');
  }

  /* ---------------- 回溯 ---------------- */
  function canRewind() {
    return S && S.history.length > 0 && !timerState && phase !== 'ending' && phase !== 'title';
  }
  function doRewind() {
    if (timerState) { toast('限时决定进行中,不能回溯', 2200); return; }
    if (!S.history.length) { toast('没有可回溯的岔路了', 2200); return; }
    var snap = S.history.pop();
    S.nodeId = snap.nodeId;
    S.stats = JSON.parse(JSON.stringify(snap.stats));
    S.flags = JSON.parse(JSON.stringify(snap.flags));
    S.chapterId = snap.chapterId;
    // 江月第四轮 D-06: 恢复快照里的已播语音表,并保留回退点之后播过的(取并集)——
    // 回溯后从头重绘该节点(resume),已经播过的行不重播;没走过的新分支行照常到行才播
    var played = Array.isArray(snap.voicePlayed) ? snap.voicePlayed.slice() : [];
    (S.voicePlayed || []).forEach(function (f) { if (typeof f === 'string' && played.indexOf(f) < 0) played.push(f); });
    S.voicePlayed = played;
    stepStack = []; // 放弃的分支不得留在"上一句"里
    el.chapterLabel.textContent = chapterTitle(snap.chapterId);
    updateStatsPanel();
    enterNode(snap.nodeId, { skipEnterEffects: true, noPushHistory: true }); // 恢复入口: 不重放enterEffects、不重压栈
    toast('已回溯到上一个岔路', 1800);
  }
  function updateRewindBtn() {
    el.btnRewind.disabled = !canRewind();
    el.btnRewind.textContent = '回溯到上一岔路' + (S && S.history.length ? '(' + S.history.length + ')' : '');
    if (el.btnPrevLine) el.btnPrevLine.disabled = !(S && stepStack.length > 1 && (phase === 'typing' || phase === 'lineComplete') && !timerState);
  }

  /* ---------------- 结局 ---------------- */
  function showEnding(n) {
    phase = 'ending';
    var end = story().endings[n.endingId];
    unlockEnding(n.endingId);
    if (end && end.img) setEndingArt(end.img); // 结局图也走横竖装图接口(江月第四轮三.1)
    else { el.endingArt._curSrc = null; el.endingArt.style.backgroundImage = ''; }
    el.endingTag.textContent = end && end.tag ? end.tag : '结局';
    el.endingTitle.textContent = end ? end.title : n.endingId;
    el.endingDesc.textContent = end ? end.desc : '';
    el.endingStats.innerHTML =
      '最终数值 — 好感度 ' + S.stats.affection + ' · 勇气值 ' + S.stats.courage +
      ' · 闺蜜线 ' + S.stats.bestie + ' · 配角线 ' + S.stats.sidechar +
      '<br>已解锁结局 ' + getUnlockedEndings().length + ' / ' + Object.keys(story().endings || {}).length;
    showScreen('ending');
    // 结局屏BGM: showScreen('ending')不改BGM,这里显式切换(在enterNode已切,防重复)
    autosave();
  }

  /* ---------------- 结局图鉴 ---------------- */
  function renderGallery() {
    var ends = story().endings || {};
    var unlocked = getUnlockedEndings();
    el.galleryCount.textContent = '(' + unlocked.length + ' / ' + Object.keys(ends).length + ')';
    el.galleryGrid.innerHTML = '';
    Object.keys(ends).forEach(function (id) {
      var e = ends[id], got = unlocked.indexOf(id) >= 0;
      var card = document.createElement('div');
      card.className = 'gcard' + (got ? '' : ' locked');
      var img = document.createElement('div');
      img.className = 'gimg';
      if (got && e.img) img.style.backgroundImage = 'url("' + e.img + '")';
      var name = document.createElement('div');
      name.className = 'gname';
      name.textContent = got ? e.title : '？？？';
      card.appendChild(img); card.appendChild(name);
      if (got && e.desc) card.title = e.desc;
      el.galleryGrid.appendChild(card);
    });
  }

  /* ---------------- 存/读档 UI ---------------- */
  var slotsMode = 'save';
  function renderSlots() {
    el.slotsTitle.textContent = slotsMode === 'save' ? '存档' : '读档';
    el.slotList.innerHTML = '';
    for (let i = 1; i <= SLOT_COUNT; i++) {
      let env = lsGet(SAVE_PREFIX + i);
      var row = document.createElement('div');
      row.className = 'slot';
      var info = document.createElement('div');
      info.className = 'slot-info';
      if (env && env.state) {
        var tText = env.savedAtText || (env.savedAt ? fmtTime(env.savedAt) : '时间未知');
        if (env.savedAt) tText += '（' + relTime(env.savedAt) + '）';
        info.innerHTML = '<b>档位 ' + i + '</b> · ' + chapterTitle(env.state.chapterId) +
          '<br>' + tText + ' · 好感 ' + (env.state.stats.affection || 0) +
          ' / 勇气 ' + (env.state.stats.courage || 0);
      } else {
        info.innerHTML = '<b>档位 ' + i + '</b> <span class="slot-empty">(空)</span>';
      }
      var btns = document.createElement('div');
      btns.className = 'slot-btns';
      var act = document.createElement('button');
      act.className = 'mini-btn';
      act.textContent = slotsMode === 'save' ? '存入' : '读取';
      act.disabled = slotsMode === 'load' && !env;
      act.onclick = function () {
        if (slotsMode === 'save') {
          if (lsSet(SAVE_PREFIX + i, serialize())) {
            auSfx('sfx-save');
            renderSlots(); // 第五轮: 存入后立即刷新档位显示(原来要重开面板才显示时间)
            toast('已存入档位 ' + i);
            closeOverlay('slots-overlay'); closeOverlay('menu-overlay');
          }
        } else {
          var st = deserialize(env);
          if (st) { loadState(st); auSfx('sfx-save'); toast('读取成功'); }
          else toast('存档损坏或版本不符,无法读取', 2600);
        }
      };
      btns.appendChild(act);
      if (env) {
        var del = document.createElement('button');
        del.className = 'mini-btn del';
        del.textContent = '删除';
        del.onclick = function () { lsDel(SAVE_PREFIX + i); renderSlots(); };
        btns.appendChild(del);
      }
      row.appendChild(info); row.appendChild(btns);
      el.slotList.appendChild(row);
    }
  }

  /* ---------------- 状态装载 ---------------- */
  function loadState(st) {
    S = st;
    stepStack = [];
    suppressStepPush = false;
    if (!S.voicePlayed) S.voicePlayed = [];
    closeAllOverlays();
    showScreen('game');
    el.chapterLabel.textContent = chapterTitle(S.chapterId);
    updateStatsPanel();
    auBGM(CHAPTER_BGM[S.chapterId] || null);
    enterNode(S.nodeId, { skipEnterEffects: true, lineIndex: S.lineIndex || 0 });
  }

  function newGame() {
    var st = story();
    stepStack = [];
    suppressStepPush = false;
    S = {
      nodeId: st.startNode,
      lineIndex: 0,
      stats: { affection: 0, courage: 0, bestie: 0, sidechar: 0 },
      flags: {},
      history: [],
      voicePlayed: [],
      chapterId: (st.chapters && st.chapters[0] && st.chapters[0].id) || 'ch01'
    };
    closeAllOverlays();
    showScreen('game');
    el.chapterLabel.textContent = chapterTitle(S.chapterId);
    updateStatsPanel();
    auBGM(CHAPTER_BGM[S.chapterId] || null);
    enterNode(S.nodeId);
  }

  function refreshContinueBtn() {
    var auto = lsGet(AUTOSAVE_KEY);
    var has = !!(auto && auto.state);
    if (!has) {
      for (var i = 1; i <= SLOT_COUNT; i++) { var e = lsGet(SAVE_PREFIX + i); if (e && e.state) { has = true; break; } }
    }
    el.btnContinue.disabled = !has;
  }

  function continueGame() {
    var auto = lsGet(AUTOSAVE_KEY);
    var st = auto ? deserialize(auto) : null;
    if (st) { loadState(st); return; }
    slotsMode = 'load';
    renderSlots();
    openOverlay('slots-overlay');
  }

  /* ---------------- 菜单 ---------------- */
  function openMenu() {
    if (phase === 'title' || phase === 'ending') return;
    updateRewindBtn();
    openOverlay('menu-overlay');
  }

  /* ---------------- 首页花瓣/光点动效 ---------------- */
  function makePetals() {
    var box = el.titlePetals;
    if (!box || box.childElementCount) return;
    var i, d;
    for (i = 0; i < 12; i++) {
      d = document.createElement('div');
      d.className = 'petal';
      var s = 8 + Math.random() * 10;
      d.style.width = s + 'px';
      d.style.height = (s * 0.82) + 'px';
      d.style.left = (Math.random() * 100) + '%';
      d.style.animationDuration = (9 + Math.random() * 9) + 's';
      d.style.animationDelay = (-Math.random() * 14) + 's';
      d.style.opacity = String(0.45 + Math.random() * 0.5);
      box.appendChild(d);
    }
    for (i = 0; i < 8; i++) {
      d = document.createElement('div');
      d.className = 'mote';
      var s2 = 4 + Math.random() * 6;
      d.style.width = s2 + 'px';
      d.style.height = s2 + 'px';
      d.style.left = (Math.random() * 100) + '%';
      d.style.animationDuration = (10 + Math.random() * 10) + 's';
      d.style.animationDelay = (-Math.random() * 16) + 's';
      box.appendChild(d);
    }
  }

  /* ---------------- 事件绑定 ---------------- */
  function bindEvents() {
    el.dialogue.addEventListener('click', function () {
      if (phase === 'typing' || phase === 'lineComplete') advance();
    });
    el.screenGame.addEventListener('click', function (e) {
      if (e.target.closest('.dialogue,.choices,.topbar,.stats-panel,.timer-bar')) return;
      if (phase === 'typing' || phase === 'lineComplete') advance();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var openOv = ['menu-overlay', 'slots-overlay', 'gallery-overlay', 'settings-overlay', 'confirm-overlay', 'log-overlay'].filter(function (id) { return !$(id).classList.contains('hidden'); });
        if (openOv.length) closeAllOverlays();
        else if (phase === 'typing' || phase === 'lineComplete' || phase === 'choices') openMenu();
        return;
      }
      if (phase === 'typing' || phase === 'lineComplete') {
        if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); advance(); }
        return;
      }
      if (phase === 'choices') {
        var num = parseInt(e.key, 10);
        if (num >= 1 && num <= 9) {
          var btns = el.choices.querySelectorAll('.choice');
          if (btns[num - 1]) btns[num - 1].click();
        }
      }
    });

    // 首页按钮(含设置)
    document.querySelectorAll('#screen-title .title-menu .btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var act = b.getAttribute('data-act');
        if (act === 'new') {
          auSfx('sfx-click');
          if (lsGet(AUTOSAVE_KEY)) {
            // 江月第三轮#七: 自绘确认框(window.confirm 在部分内嵌浏览器被吞)
            askConfirm('已有存档，开始新游戏会覆盖当前进度，确定吗？', function () { newGame(); });
          } else {
            newGame();
          }
        }
        else if (act === 'continue') { auSfx('sfx-click'); continueGame(); }
        else if (act === 'load-title') { auSfx('sfx-click'); slotsMode = 'load'; renderSlots(); openOverlay('slots-overlay'); }
        else if (act === 'gallery') { auSfx('sfx-click'); renderGallery(); openOverlay('gallery-overlay'); }
        else if (act === 'settings') { auSfx('sfx-click'); applyAudioSettings(); openOverlay('settings-overlay'); }
      });
    });

    // 首页右上角快捷开关
    el.tglMusic.addEventListener('click', function () { AU.music = !AU.music; applyAudioSettings(); });
    el.tglSfx.addEventListener('click', function () { AU.sfx = !AU.sfx; applyAudioSettings(); if (AU.sfx) auSfx('sfx-click'); });
    // 画面方向: 首页快捷切换(自动→横版→竖版循环) + 设置页分段选择
    el.tglOrient.addEventListener('click', function () {
      var i = ORIENT_MODES.indexOf(orientMode);
      setOrientMode(ORIENT_MODES[(i + 1) % ORIENT_MODES.length]);
    });
    if (el.setOrient) {
      el.setOrient.querySelectorAll('button').forEach(function (b) {
        b.addEventListener('click', function () { setOrientMode(b.getAttribute('data-orient')); });
      });
    }
    // 自动模式跟随设备方向: 视口变化/屏幕旋转/陀螺仪事件
    window.addEventListener('resize', scheduleOrient);
    window.addEventListener('orientationchange', function () { setTimeout(applyOrient, 250); });
    window.addEventListener('deviceorientation', function () { if (orientMode === 'auto') scheduleOrient(); });
    // 江月第四轮 D-01: 屏幕方向对象的 change 事件也重算(部分浏览器不发 orientationchange)
    try {
      if (screen.orientation && screen.orientation.addEventListener) {
        screen.orientation.addEventListener('change', function () { setTimeout(applyOrient, 250); });
      }
    } catch (e) {}

    // 设置浮层开关
    el.setMusic.addEventListener('click', function () { AU.music = !AU.music; applyAudioSettings(); });
    el.setSfx.addEventListener('click', function () { AU.sfx = !AU.sfx; applyAudioSettings(); });
    el.setVoice.addEventListener('click', function () { AU.voice = !AU.voice; applyAudioSettings(); });
    // 音频版本: 江月版 / 试版(江月第四轮 D-10)
    if (el.setVariant) {
      el.setVariant.querySelectorAll('button').forEach(function (b) {
        b.addEventListener('click', function () { auSfx('sfx-click'); setAudioVariant(b.getAttribute('data-variant')); });
      });
    }

    // 游戏内顶栏
    el.btnStats.addEventListener('click', function () { el.statsPanel.classList.toggle('hidden'); });
    el.btnMenu.addEventListener('click', openMenu);

    // 菜单
    document.querySelectorAll('#menu-overlay .btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var act = b.getAttribute('data-act');
        if (act === 'close-menu') closeOverlay('menu-overlay');
        else if (act === 'resume') closeOverlay('menu-overlay');
        else if (act === 'save') { slotsMode = 'save'; renderSlots(); openOverlay('slots-overlay'); }
        else if (act === 'load') { slotsMode = 'load'; renderSlots(); openOverlay('slots-overlay'); }
        else if (act === 'rewind') { closeOverlay('menu-overlay'); doRewind(); }
        else if (act === 'prev-line') { closeOverlay('menu-overlay'); goBackOneLine(); }
        else if (act === 'backlog') { renderBacklog(); openOverlay('log-overlay'); }
        else if (act === 'gallery') { renderGallery(); openOverlay('gallery-overlay'); }
        else if (act === 'settings') { applyAudioSettings(); openOverlay('settings-overlay'); }
        else if (act === 'totitle') { closeAllOverlays(); showScreen('title'); phase = 'title'; refreshContinueBtn(); }
      });
    });

    // 浮层关闭按钮
    document.querySelectorAll('.overlay .btn-ghost').forEach(function (b) {
      b.addEventListener('click', function () {
        var act = b.getAttribute('data-act');
        if (act === 'close-slots') closeOverlay('slots-overlay');
        else if (act === 'close-gallery') closeOverlay('gallery-overlay');
        else if (act === 'close-settings') closeOverlay('settings-overlay');
        else if (act === 'close-log') closeOverlay('log-overlay');
      });
    });

    // 结局屏按钮
    document.querySelectorAll('#screen-ending .btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var act = b.getAttribute('data-act');
        if (act === 'end-replay') { showScreen('title'); phase = 'title'; refreshContinueBtn(); }
        else if (act === 'end-load') { auSfx('sfx-click'); slotsMode = 'load'; renderSlots(); openOverlay('slots-overlay'); }
        else if (act === 'end-gallery') { renderGallery(); openOverlay('gallery-overlay'); }
      });
    });

    // 确认框按钮(江月第三轮#七)
    $('confirm-yes').addEventListener('click', function () {
      auSfx('sfx-click');
      closeOverlay('confirm-overlay');
      var cb = confirmCb; confirmCb = null;
      if (cb) cb();
    });
    $('confirm-no').addEventListener('click', function () {
      auSfx('sfx-click');
      closeOverlay('confirm-overlay');
      confirmCb = null;
    });

    auFirstGesture();
  }

  /* ---------------- 启动 ---------------- */
  function boot() {
    el = {
      toast: $('toast'),
      screenGame: $('screen-game'),
      bgLayer: $('bg-layer'),
      spriteLayer: $('sprite-layer'),
      vignette: $('vignette'),
      dialogue: $('dialogue'),
      speaker: $('speaker'),
      text: $('text'),
      advanceHint: $('advance-hint'),
      choices: $('choices'),
      fxLayer: $('fx-layer'),
      chapterLabel: $('chapter-label'),
      statsPanel: $('stats-panel'),
      timerBar: $('timer-bar'),
      timerLabel: $('timer-label'),
      timerFill: $('timer-fill'),
      btnStats: $('btn-stats'),
      btnMenu: $('btn-menu'),
      btnRewind: $('btn-rewind'),
      btnPrevLine: $('btn-prev-line'),
      btnContinue: $('btn-continue'),
      slotList: $('slot-list'),
      slotsTitle: $('slots-title'),
      galleryCount: $('gallery-count'),
      galleryGrid: $('gallery-grid'),
      endingArt: $('ending-art'),
      endingTag: $('ending-tag'),
      endingTitle: $('ending-title'),
      endingDesc: $('ending-desc'),
      endingStats: $('ending-stats'),
      titleBg: $('title-bg'),
      titlePetals: $('title-petals'),
      tglMusic: $('tgl-music'),
      tglSfx: $('tgl-sfx'),
      tglOrient: $('tgl-orient'),
      setOrient: $('set-orient'),
      setVariant: $('set-variant'),
      confirmMsg: $('confirm-msg'),
      setMusic: $('set-music'),
      setSfx: $('set-sfx'),
      setVoice: $('set-voice'),
      logList: $('log-list'),
      logCount: $('log-count')
    };
    if (!window.STORY) { toast('剧情数据 story.js 未加载', 5000); return; }
    auLoadSettings();
    loadBacklog();
    loadOrient();
    validateStory();
    bindEvents();
    applyAudioSettings();
    applyOrient();
    makePetals();
    refreshContinueBtn();
    showScreen('title');
    phase = 'title';
    // 结局图预先解码: 进入任一结局时不会先露深色底。
    Object.keys(story().endings || {}).forEach(function (id) { var e = story().endings[id]; if (e && e.img) resolveAndLoad(e.img, function () {}); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  /* 调试/自检钩子(不影响游戏): 状态查看与跳节点 */
  window.__game = {
    get state() { return S; },
    get au() { return AU; },
    get phase() { return phase; },
    get screen() { return curScreen; },
    get landscape() { return isLandscape(); },
    get art() { return { bundleKeys: Object.keys(BUNDLE).length, notes: artNotes.slice(), bg: el.bgLayer ? el.bgLayer._curSrc : null }; },
    get backlog() { return JSON.parse(JSON.stringify(backlog)); },
    get steps() { return stepStack.slice(); },
    get bgLayers() { return { active: bgActive ? bgActive.id || 'bg-layer' : null, upper: el.bgLayer ? { opacity: getComputedStyle(el.bgLayer).opacity, src: el.bgLayer._curSrc } : null, under: el.bgUnder ? { opacity: getComputedStyle(el.bgUnder).opacity, src: el.bgUnder._curSrc } : null }; },
    goBackOneLine: goBackOneLine,
    renderBacklog: renderBacklog,
    trace: { sfx: [], voice: [] },
    goto: function (id) {
      var n = node(id);
      if (!n) return false;
      stepStack = []; suppressStepPush = false;
      S = {
        nodeId: id, lineIndex: 0,
        stats: { affection: 50, courage: 50, bestie: 50, sidechar: 30 },
        flags: {}, history: [], voicePlayed: [],
        chapterId: n.chapterId || 'ch01'
      };
      el.chapterLabel.textContent = chapterTitle(S.chapterId);
      updateStatsPanel();
      showScreen('game');
      auBGM(CHAPTER_BGM[S.chapterId] || null);
      enterNode(id);
      return true;
    }
  };
})();
