/* ============================================================
 * 第一章 · 火烧云与挂坠(初遇)
 * 选择点 8 个(CP1 修挂坠 / CP2 找挂坠·三支汇入同段 / CP3 限时·追不追上去 /
 *  CP4 答谢方式 / CP5 校门口对话 / CP6 公交站 / CP7 夜里看挂坠 / CP8 座位表)
 * 限时选择 1 个: CP3 追不追上去道谢(12秒,超时走"错过"分支 missed_chase)
 * 用图: 00开场火烧云 / 57发现链子松 / 01放学找挂坠 / 56发现他拾到挂坠·追自行车 /
 *       52递还挂坠特写 / 09校门口黄昏 / 11公交站台 / 10卧室夜晚看挂坠 /
 *       50校门口清晨(座位表) / 87章末卡(女主害羞表情)
 * ============================================================ */
window.addNodes({

  /* 00-画风样板-火烧云挂坠:开场 */
  c1_n01: {
    id: 'c1_n01', chapterId: 'ch01', bg: 'assets/img/00.webp',
    lines: [
      { who: 'narrator', text: '放学后的天空烧成一片橙红，把整条放学路都染成了暖色。' },
      { who: 'narrator', text: '阮栀站在教室窗边，捏着书包带子发呆。人越多，她越想把自己缩进壳里。' },
      { who: 'heroine', text: '今天的火烧云……像奶奶留下的那枚挂坠的颜色。' },
      { who: 'narrator', text: '那枚火烧云挂坠是奶奶留给她的唯一念想。高中生活已经乱糟糟的了，她只想把重要的东西牢牢抓在手里。' }
    ],
    next: 'c1_n02'
  },

  /* 57-挂坠在书包里发现:链子松了(CP1) */
  c1_n02: {
    id: 'c1_n02', chapterId: 'ch01', bg: 'assets/img/57.webp',
    lines: [
      { who: 'narrator', text: '她拉开书包拉链想再看一眼挂坠——指尖碰到硬物的瞬间，心却沉了半拍。' },
      { who: 'heroine', text: '挂坠的链子……松了。环扣裂了一道口子，随时会断的样子。' },
      { who: 'heroine', text: '要不要现在就修？可放学路上人好多……' }
    ],
    choices: [
      { text: '现在就动手，把链子重新穿好', target: 'c1_n04', effects: [{ stat: 'courage', delta: 6 }] },
      { text: '先收起来，回家再让奶奶帮忙修', target: 'c1_n04', effects: [{ stat: 'courage', delta: 2 }, { flag: 'fixed_later', value: true }] }
    ]
  },



  /* 01-放学找挂坠(CP2 三种找法) */
  c1_n04: {
    id: 'c1_n04', chapterId: 'ch01', bg: 'assets/img/01.webp',
    lines: [
      { who: 'narrator', text: '第二天放学，阮栀走在放学路上，翻开书包想再看一眼挂坠——不在内袋里。' },
      { who: 'heroine', text: '明明昨天还在的……难道掉在路上了？！' },
      { who: 'narrator', text: '她把书包倒了个底朝天。课本、水杯、半包饼干……而侧袋的拉链，似乎并没有完全拉上。' }
    ],
    choices: [
      { text: '自己沿着放学路慢慢找一遍', target: 'c1_n06', effects: [{ stat: 'courage', delta: 4 }] },
      { text: '请值日生帮忙一起查失物箱', target: 'c1_n06', effects: [{ stat: 'bestie', delta: 2 }] },
      { text: '再翻一遍书包夹层，不肯放弃', target: 'c1_n06', effects: [{ stat: 'courage', delta: 2 }, { flag: 'careful', value: true }] }
    ]
  },




  /* 56-发现拾到挂坠的人·追不追上去(CP3 限时12秒) */
  c1_n06: {
    id: 'c1_n06', chapterId: 'ch01', bg: 'assets/img/56.webp',
    heart: true,
    lines: [
      { who: 'narrator', text: '她沿放学路找了个遍，掀开过失物箱，也翻过书包夹层——那枚小小的火烧云挂坠，杳无音讯。' },
      { who: 'narrator', text: '拐过校门口的小路，她猛地停住——' },
      { who: 'narrator', text: '路灯下，一个穿蓝白校服的少年停在自行车旁，修长的手指捏着一样东西，正对着灯光看。' },
      { who: 'heroine', text: '那是……我的挂坠！火烧云的挂坠！' },
      { who: 'narrator', text: '少年似乎察觉有人看他，回过头来。暮色里，他的眼睛很亮。' }
    ],
    choices: [
      { text: '拔腿追上去，大喊“等等！”', target: 'c1_n07a', effects: [{ stat: 'courage', delta: 10 }, { stat: 'affection', delta: 4 }, { flag: 'chased', value: true }] },
      { text: '站在原地，扬声喊住他', target: 'c1_n07b', effects: [{ stat: 'courage', delta: 4 }, { stat: 'affection', delta: 2 }] },
      {
        text: '……（大脑一片空白，脚像钉在了原地）',
        target: 'c1_n07c',
        effects: [{ stat: 'courage', delta: -5 }, { flag: 'missed_chase', value: true }],
        timer: {
          sec: 15,
          timeoutTarget: 'c1_n07c',
          effects: [{ stat: 'courage', delta: -5 }, { flag: 'missed_chase', value: true }]
        }
      }
    ]
  },
  c1_n07a: {
    id: 'c1_n07a', chapterId: 'ch01', bg: 'assets/img/56.webp',
    lines: [
      { who: 'narrator', text: '“等等！——那个挂坠、挂坠是我的！”' },
      { who: 'narrator', text: '她的声音劈了叉，自己也吓了一跳。少年回过头，却没有不耐烦，反而把自行车蹬向她这边。' },
      { who: 'hero', text: '“我正要找失主。你在路边翻了快二十分钟了吧。”' }
    ],
    next: 'c1_n08'
  },
  c1_n07b: {
    id: 'c1_n07b', chapterId: 'ch01', bg: 'assets/img/56.webp',
    lines: [
      { who: 'narrator', text: '“等、等一下——！”她扬声喊住，声音在路口散开。' },
      { who: 'narrator', text: '少年停下车，回头看见一个涨红了脸的女生，愣了一下，然后慢慢骑了回来。' },
      { who: 'hero', text: '“你的？我正要找失主。它在地上躺着，环扣都裂了。”' }
    ],
    next: 'c1_n08'
  },
  c1_n07c: {
    id: 'c1_n07c', chapterId: 'ch01', bg: 'assets/img/56.webp',
    lines: [
      { who: 'narrator', text: '她张了张嘴。少年的车已经启动了，车尾汇进晚高峰的车流，眨眼就没了影子。' },
      { who: 'heroine', text: '完了……挂坠、挂坠还在他手上……' },
      { who: 'narrator', text: '她站在原地，鼻子发酸。那是奶奶留给她的东西啊。' }
    ],
    next: 'c1_n08'
  },

  /* 52-递还挂坠特写(CP4 答谢方式) */
  c1_n08: {
    id: 'c1_n08', chapterId: 'ch01', bg: 'assets/img/52.webp',
    voice: 'voice-ch1-1',
    lines: [
      { who: 'narrator', text: '少年捏着那枚挂坠，就着灯光检查裂开的环扣，眉头微微皱着。' },
      { who: 'hero', text: '“环扣裂了，还会再掉的。——喏，拿好。”' },
      { who: 'narrator', text: '挂坠带着一点他的手心的温度，落回她掌心里。路灯嗡嗡地响，她的心跳却比路灯还吵。' },
      { who: 'heroine', text: '“谢、谢谢……！”' }
    ],
    choices: [
      { text: '“为了答谢——请你喝奶茶吧！”', target: 'c1_n09', effects: [{ stat: 'affection', delta: 6 }] },
      { text: '“请问你是哪个班的？我想还你这个人情。”', target: 'c1_n09', effects: [{ stat: 'affection', delta: 3 }, { stat: 'courage', delta: 4 }] },
      { text: '鞠一躬，落荒而逃', target: 'c1_n09', effects: [{ stat: 'courage', delta: 2 }, { flag: 'shy_run', value: true }] }
    ]
  },

  /* 09-校门口黄昏(CP5 对话) */
  c1_n09: {
    id: 'c1_n09', chapterId: 'ch01', bg: 'assets/img/09.webp',
    voice: 'voice-ch1-2',
    lines: [
      { who: 'narrator', text: '校门口的人潮一波一波。少年跨上自行车，却并没有立刻骑走。' },
      { who: 'hero', text: '“裴洲。非衣裴，五洲的洲。——你还没说你叫什么。”' },
      { who: 'hero', text: '“这种东西，丢了就难找了。妥善保管。”' },
      { who: 'narrator', text: '火烧云的最后一点光塌下去，他的白衬衫在校门口很显眼。' }
    ],
    choices: [
      { text: '“……阮栀。栀子的栀。阮嘛，左耳旁一个元。”', target: 'c1_n10', effects: [{ stat: 'affection', delta: 3 }] },
      { text: '点点头，没敢多说话', target: 'c1_n10', effects: [{ stat: 'courage', delta: 2 }] },
      {
        text: '“那……交换个联系方式？下次还你人情。”',
        target: 'c1_n10',
        requirements: [{ stat: 'courage', op: '>=', value: 20 }],
        unavailableText: '需要 勇气值 ≥ 20（当前不够，日常选择可以攒勇气）',
        effects: [{ stat: 'affection', delta: 5 }, { stat: 'courage', delta: 3 }, { flag: 'contact_exchanged', value: true }]
      }
    ]
  },

  /* 11-公交站台(CP6 日常) */
  c1_n10: {
    id: 'c1_n10', chapterId: 'ch01', bg: 'assets/img/11.webp',
    lines: [
      { who: 'narrator', text: '公交车站。阮栀攥着挂坠等车，脑海里全是路灯下那个捏着挂坠检查环扣的少年。' },
      { who: 'narrator', text: '末班车快来了。站牌上的到站数字，跳了一下。' }
    ],
    choices: [
      { text: '深吸一口气，整理好校服，体面上车', target: 'c1_n11', effects: [{ stat: 'courage', delta: 2 }] },
      { text: '发呆错过了这一班——却鬼使神差地多看了一会儿晚霞', target: 'c1_n11', effects: [{ stat: 'affection', delta: 2 }, { flag: 'missed_bus', value: true }] },
      { text: '给妈妈发消息：今天晚一点回家', target: 'c1_n11', effects: [{ stat: 'courage', delta: 1 }, { stat: 'bestie', delta: 1 }] }
    ]
  },

  /* 10-卧室夜晚看挂坠(CP7 刻字线索) */
  c1_n11: {
    id: 'c1_n11', chapterId: 'ch01', bg: 'assets/img/10.webp',
    lines: [
      { who: 'narrator', text: '夜里，台灯的光圈把书桌罩得很暖。阮栀把挂坠放在掌心，链子上那道裂口在灯下清清楚楚。' },
      { who: 'heroine', text: '奶奶……我今天把它弄丢了一次。还好，遇到了一个好人。' },
      { who: 'narrator', text: '翻转挂坠的一瞬间，她愣住了——背面刻着极小的字，被岁月磨得只剩浅浅的痕迹。' }
    ],
    choices: [
      { text: '凑到台灯下，小心翼翼地辨认刻字', target: 'c1_n12', effects: [{ stat: 'courage', delta: 2 }, { flag: 'pendant_secret_seen', value: true }] },
      { text: '把它收进抽屉最里层，睡觉', target: 'c1_n12', effects: [{ stat: 'courage', delta: 0 }] },
      { text: '拍照发给妈妈，问这是什么时候的事', target: 'c1_n12', effects: [{ flag: 'asked_mom', value: true }] }
    ]
  },

  /* 50-校门口清晨(CP8 座位表) */
  c1_n12: {
    id: 'c1_n12', chapterId: 'ch01', bg: 'assets/img/50.webp',
    lines: [
      { who: 'narrator', text: '第二天清晨，校门口很安静。手机震了震——班群里，班主任发来了分班座位表。' },
      { who: 'narrator', text: '有人抢先发了截图，圈出两个挨在一起的名字——' },
      { who: 'heroine', text: '裴洲……？！' }
    ],
    choices: [
      { text: '放大截图，一行一行地找', target: 'c1_n13', effects: [{ stat: 'courage', delta: 4 }] },
      { text: '深吸一口气，再点开大图', target: 'c1_n13', effects: [{ stat: 'courage', delta: 1 }] }
    ]
  },

  /* 章末钩子(87-人物-女主害羞表情 作为人物卡立绘;Codex审#5) */
  c1_n13: {
    id: 'c1_n13', chapterId: 'ch01', bg: '', type: 'chapterEnd',
    sprites: [{ who: 'heroine', img: 'assets/img/87.webp', pos: 'center' }],
    lines: [
      { who: 'narrator', text: '座位表上，两行字挨得很近——' },
      { who: 'narrator', text: '「裴洲 —— 高一（2）班 · 前排」' },
      { who: 'narrator', text: '「阮栀 —— 高一（2）班 · 裴洲后座」' },
      { who: 'heroine', text: '后、后座？！这不就是……每天都要面对的位置吗。' }
    ],
    hookText: '这一次，不再是路边的偶遇——他的后座，她的日常。',
    next: 'c2_n01',
    nextLabel: '进入第二章 · 同班同学'
  }
});