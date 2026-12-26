/* ============================================================
 * 第八章 · 告白与毕业(结局判定章:按数值与关键选择进入 6+1 结局)
 * 选择点 8 个/每路线(CP1 最后一天 / CP2 合影站位 / CP3 抛帽 / CP4 苏糖告别 /
 *  CP5 顾野告别·配角线收束 / CP6 毕业日的路 / CP7 樱花树下 / CP8 终局判定)
 * 限时选择: 本章 0 个(终局交给玩家决断)
 * 结局判定(CP8,门槛按框架):
 *   隐藏·挂坠的秘密: flag pendant_origin(第1章刻字+第3章线索+第7章来历全齐)
 *   甜蜜告白:   好感>=70 且 勇气>=60 → 78拥抱场景 → 尾声选择 → 结局80
 *   他先告白:   好感>=70 → 结局81
 *   闺蜜线结局: 闺蜜线>=60 → 结局84
 *   各自成长:   无门槛 → 结局83
 *   朋友以上:   无门槛 → 结局85
 *   错过:       无门槛(沉默转身) → 结局82
 * 用图: 36毕业合影(两段变体) / 89毕业抛帽 / 79牵手背影 / 35樱花树下告白(两段) /
 *       78告白成功拥抱(甜蜜线尾声) / 80-86结局图 / 人物卡立绘39、42
 * ============================================================ */
window.addNodes({

  /* 人物卡(39-立绘-男主校服)(CP1) */
  c8_n00: {
    id: 'c8_n00', chapterId: 'ch08', bg: 'assets/img/round4/01-毕业清晨攥告白信-横.webp', type: 'card',
    lines: [
      { who: 'narrator', text: '毕业礼当天。天空蓝得晃眼，校服的白衬衫在风里鼓成小小的帆。' },
      { who: 'narrator', text: '三年，就这样到了要说再见的一天。' },
      { who: 'heroine', text: '最后一天。先做什么呢——' }
    ],
    choices: [
      { text: '把教室的黑板画上纪念涂鸦（和苏糖、顾野一起）', target: 'c8_n01', effects: [{ stat: 'bestie', delta: 3 }, { stat: 'sidechar', delta: 2 }] },
      { text: '把借过的笔记、还回来的环扣，一件件整理好', target: 'c8_n01', effects: [{ stat: 'courage', delta: 3 }] },
      { text: '跑到操场，最后再看一眼那片跑道', target: 'c8_n01', effects: [{ stat: 'affection', delta: 2 }, { stat: 'courage', delta: 2 }] }
    ]
  },

  /* 36-毕业合影(CP2) */
  c8_n01: {
    id: 'c8_n01', chapterId: 'ch08', bg: 'assets/img/round4/10-毕业合影-横.webp',
    lines: [
      { who: 'narrator', text: '班级合影。摄影师喊“往中间挤一挤”，人潮里，几个熟悉的位置空着。' },
      { who: 'narrator', text: '苏糖朝她招手：“栀栀！这边！——哎，你旁边那个空位，是谁来着？”' }
    ],
    choices: [
      { text: '鼓足勇气，站到……他旁边（后排空位）', target: 'c8_n02', effects: [{ stat: 'courage', delta: 6 }, { stat: 'affection', delta: 4 }, { flag: 'photo_beside_him', value: true }] },
      { text: '抢中间！ “班级C位，非我莫属！”（破罐破摔式外向）', target: 'c8_n02', effects: [{ stat: 'courage', delta: 5 }, { stat: 'bestie', delta: 2 }] },
      { text: '站到苏糖身边，把那个“空位”留给付假的同学', target: 'c8_n02', effects: [{ stat: 'bestie', delta: 4 }] }
    ]
  },

  /* 89-毕业抛帽(CP3) */
  c8_n02: {
    id: 'c8_n02', chapterId: 'ch08', bg: 'assets/img/round4/11-毕业抛帽-横.webp',
    lines: [
      { who: 'narrator', text: '抛帽的瞬间，所有人的帽子一起升空，像一群终于出笼的鸟。' },
      { who: 'narrator', text: '有人喊“前程似锦”，有人喊“毕业快乐”，有人哭着抱住了同桌。' },
      { who: 'heroine', text: '帽子飞出去之前，我好像听见有人在喊我的名字……' }
    ],
    choices: [
      { text: '接住帽子，转头帮苏糖捡她飞出去的学士穗', target: 'c8_n03', effects: [{ stat: 'bestie', delta: 4 }] },
      { text: '朝那个声音的方向挥手', target: 'c8_n03', effects: [{ stat: 'affection', delta: 4 }, { stat: 'courage', delta: 3 }] },
      { text: '把帽子抛得比谁都高，喊：“高三——再见！”', target: 'c8_n03', effects: [{ stat: 'courage', delta: 5 }] }
    ]
  },

  /* 36-变体:合影之后(CP4 苏糖告别) */
  c8_n03: {
    id: 'c8_n03', chapterId: 'ch08', bg: 'assets/img/89.webp',
    lines: [
      { who: 'narrator', text: '抛帽的喧腾还没落下去，苏糖就在操场边上等着她了，手里攥着两瓶汽水。' },
      { who: 'bestie', text: '“十年应交，毕业快乐。”她把一瓶塞过来，“——认识你，是我这辈子最赚的买卖。”' }
    ],
    choices: [
      { text: '“彼此彼此。以后谁欺负你，报我的名字。”（碰瓶）', target: 'c8_n04', effects: [{ stat: 'bestie', delta: 6 }] },
      { text: '抱住她，狠狠拍背：“大学别把我忘了！”', target: 'c8_n04', effects: [{ stat: 'bestie', delta: 5 }, { stat: 'courage', delta: 2 }] },
      { text: '“……苏糖。谢谢你，一直在。”（认真到发光的眼神）', target: 'c8_n04', effects: [{ stat: 'bestie', delta: 6 }, { flag: 'thank_bestie', value: true }] }
    ]
  },

  /* 人物卡(42-立绘-男主朋友·顾野)(CP5 配角线收束) */
  c8_n04: {
    id: 'c8_n04', chapterId: 'ch08', bg: 'assets/img/42.webp', type: 'card',
    lines: [
      { who: 'narrator', text: '校门口，顾野靠在自行车上等她，手里晃着一串钥匙扣。' },
      { who: 'sidechar', text: '“挂坠女孩。毕业快乐。”他把钥匙扣扔过来，“筹备委的编外人员，转正礼。”' },
      { who: 'sidechar', text: '“替我谢谢那朵云。”他跨上车，骑出去两步，又回头喊，“——裴洲在校门口等你！他攥了半小时的东西了！”' }
    ],
    choices: [
      { text: '郑重鞠躬：“这三个月，多谢关照。”（然后狂奔）', target: 'c8_n05', effects: [{ stat: 'sidechar', delta: 5 }, { stat: 'courage', delta: 3 }] },
      { text: '回头喊：“顾野——下次奶茶，你请！”', target: 'c8_n05', effects: [{ stat: 'sidechar', delta: 4 }, { stat: 'bestie', delta: 1 }] },
      { text: '“知情者先生，回见！”挥手，朝校门口跑', target: 'c8_n05', effects: [{ stat: 'sidechar', delta: 6 }, { stat: 'courage', delta: 4 }] }
    ]
  },

  /* 79-牵手背影(CP6 毕业日的路) */
  c8_n05: {
    id: 'c8_n05', chapterId: 'ch08', bg: 'assets/img/round4/08-小指试探牵手-横.webp',
    lines: [
      { who: 'narrator', text: '校门口，夕阳把两个人的影子拉得很长。他手里捏着一个明显包好的东西，站得笔直。' },
      { who: 'narrator', text: '谁都没先说话。走了半条街，他的手忽然伸过来，袖口蹭着袖口——像三年前那把伞下，隔着一个肩膀的距离。' },
      { who: 'heroine', text: '这次，还要再让它“刚好擦过”吗。' }
    ],
    choices: [
      { text: '装作没感觉到，但耳朵已经红透了', target: 'c8_n06', effects: [{ stat: 'affection', delta: 3 }] },
      { text: '反手，把那只手握住。', target: 'c8_n06', effects: [{ stat: 'courage', delta: 8 }, { stat: 'affection', delta: 5 }, { flag: 'held_hand', value: true }] },
      { text: '把手背到身后，故意快走两步', target: 'c8_n06', effects: [{ stat: 'courage', delta: 1 }, { flag: 'hid_hand', value: true }] },
      { text: '把手缩进袖口：“等拆完信再说。”（把牵手的时机推迟）', target: 'c8_n05_induced', effects: [{ stat: 'affection', delta: -2 }, { stat: 'courage', delta: 1 }], decoy: true }
    ]
  },

  /* 35-樱花树下告白(CP7 走到树下) */
  c8_n06: {
    id: 'c8_n06', chapterId: 'ch08', bg: 'assets/img/round4/03-他赶到樱花树-横.webp',
    heart: true,
    lines: [
      { who: 'narrator', text: '他带她来的地方，是校园里那棵老樱花树。花瓣落得像粉色的雪。' },
      { who: 'narrator', text: '他把攥了半小时的东西递过来——是一封信。信封上写着：「给阮栀，以及她的挂坠」。' },
      { who: 'hero', text: '“毕业礼那天，我要把挂坠的事，还有——”他深吸一口气，“——我的答案，都带来。”' }
    ],
    choices: [
      { text: '接过信，也把自己准备了整个告白季的东西递过去', target: 'c8_n07', effects: [{ stat: 'courage', delta: 6 }, { stat: 'affection', delta: 4 }] },
      { text: '“先、先拆你的！我紧张得手抖。”（笑着后退半步）', target: 'c8_n07', effects: [{ stat: 'affection', delta: 3 }, { stat: 'courage', delta: 2 }] },
      { text: '安静地站好，看着他的眼睛', target: 'c8_n07', effects: [{ stat: 'affection', delta: 3 }] }
    ]
  },

  /* 35-变体(CP8 终局判定:6+1结局) */
  c8_n07: {
    id: 'c8_n07', chapterId: 'ch08', bg: 'assets/img/round4/04-她递出告白信-横.webp',
    heart: true,
    lines: [
      { who: 'narrator', text: '风把花瓣卷成小小的漩涡。两封信都在彼此手里，谁都没有先拆。' },
      { who: 'narrator', text: '“阮栀。”他叫她的名字，声音轻得会被风刮走，“——毕业快乐。”' },
      { who: 'heroine', text: '就是现在。把三个月、三年、从那枚挂坠开始的每一天——说出口。' }
    ],
    choices: [
      {
        text: '把挂坠和新环扣一起放进他手心：“两家的云，本来就是一朵。”（隐藏线）',
        target: 'c8_e_secret',
        requireFlag: { pendant_secret_seen: true, pendant_clue: true },
        unavailableText: '需要集齐挂坠碎片：第1章夜里辨认过刻字 + 第3章从顾野处得到过线索',
        effects: [{ stat: 'affection', delta: 5 }]
      },
      {
        text: '我喜欢你。从火烧云那天起，就一直喜欢你。',
        target: 'c8_e_sweet1',
        requirements: [{ stat: 'affection', op: '>=', value: 70 }, { stat: 'courage', op: '>=', value: 60 }],
        unavailableText: '需要 好感度 ≥ 70 且 勇气值 ≥ 60（这句话需要攒够了底气）',
        effects: [{ stat: 'affection', delta: 5 }, { stat: 'courage', delta: 5 }]
      },
      {
        text: '什么都不说，只是把信抱紧，安静地等他把话说完',
        target: 'c8_e_him',
        requirements: [{ stat: 'affection', op: '>=', value: 70 }, { stat: 'courage', op: '<', value: 60 }],
        unavailableText: '需要 好感度 ≥ 70 且 勇气值 < 60（底气还不够时，故事会往“他先开口”的方向走）',
        effects: [{ stat: 'affection', delta: 3 }]
      },
      {
        text: '转头看向人群另一头——苏糖正隔着半个操场朝她挥手',
        target: 'c8_e_bestie',
        requirements: [{ stat: 'bestie', op: '>=', value: 75 }],
        unavailableText: '需要 闺蜜线 ≥ 75（十年闺蜜线，差一点都配不上这句回头）',
        effects: [{ stat: 'bestie', delta: 5 }]
      },
      {
        text: '“毕业快乐。——大学了，也要好好努力。”（把话头交给未来）',
        target: 'c8_e_growth',
        requireFlagAny: { grade_plan: true, exam_smart: true, grind_hard: true, ledger_fix: true, committee_diligent: true },
        unavailableText: '需要学业线痕迹：复习计划/考场策略/错题攻坚/账目自查/筹备委认真干事，任一即可',
        effects: [{ stat: 'courage', delta: 2 }]
      },
      { text: '“嗯！朋友一辈子！”伸出手，要跟他击掌', timer: { sec: 15, timeoutTarget: 'c8_n07t', effects: [{ stat: 'courage', delta: -2 }] }, target: 'c8_e_friend', effects: [{ stat: 'affection', delta: 1 }] },
      {
        text: '……低下头，从原地绕开了他',
        target: 'c8_e_miss',
        requireFlag: { missed_chase: true, held_hand: false },
        unavailableText: '需要 第1章限时“追不追上去”错过 且 毕业日的路上没有牵他的手（错过且未补救）',
        effects: [{ stat: 'courage', delta: -3 }]
      }
    ]
  },

  /* ---- 甜蜜告白线:78拥抱场景 + 尾声(CP8.5) ---- */
  c8_e_sweet1: {
    id: 'c8_e_sweet1', chapterId: 'ch08', bg: 'assets/img/round4/06-告白成功第一声宝宝-横.webp',
    voiceOnLine: [{ line: 1, file: 'voice-ch8-1' }, { line: 2, file: 'voice-ch8-2' }],
    lines: [
      { who: 'narrator', text: '他愣了两秒，然后，那个攒了三个学期的答案，终于有了着落——' },
      { who: 'heroine', text: '我喜欢你。从火烧云那天起，就一直喜欢你。' },
      { who: 'hero', text: '宝宝，你的暗恋，我早就看见了。这次，换我先说——我喜欢你！' },
      { who: 'narrator', text: '他说完，把信塞回她手里，声音在抖，手臂却收得很紧。樱花落在两个人肩上，毕业礼的欢呼声从很远的地方涌过来。' }
    ],
    choices: [
      { text: '（“毕业快乐，裴洲。”（认认真真，像交出人生大事）', target: 'c8_e_sweet', effects: [{ stat: 'courage', delta: 3 }, { stat: 'affection', delta: 2 }] },
      { text: '“那——志愿表，我们要填同一座城市的。”（破涕为笑）', target: 'c8_e_sweet', effects: [{ stat: 'affection', delta: 3 }, { stat: 'courage', delta: 3 }, { flag: 'sweet_future', value: true }] },
      { text: '把脸埋进他肩窝里，闷闷地说：“……抱紧点。”', target: 'c8_e_sweet', effects: [{ stat: 'affection', delta: 3 }] }
    ]
  },

  /* ---- 结局节点(6+1) ---- */
  c8_e_sweet:  { id: 'c8_e_sweet',  chapterId: 'ch08', voiceOnLine: [{ line: 0, file: 'voice-ending-1' }], bg: '', type: 'ending', endingId: 'sweet', lines: [{ who: 'heroine', text: '原来，暗恋也会有回音。谢谢你，走向了我。' }] },
  c8_e_him:    { id: 'c8_e_him',    chapterId: 'ch08', voiceOnLine: [{ line: 0, file: 'voice-ending-2' }], bg: '', type: 'ending', endingId: 'himfirst', lines: [{ who: 'hero', text: '我先告白了，所以这一次，你不许再躲了。宝宝，做我女朋友吧！' }] },
  c8_e_miss:   { id: 'c8_e_miss',   chapterId: 'ch08', voiceOnLine: [{ line: 0, file: 'voice-ending-3' }], bg: '', type: 'ending', endingId: 'missed', lines: [{ who: 'heroine', text: '如果那天我勇敢一点……是不是，就不会错过你了。' }] },
  c8_e_growth: { id: 'c8_e_growth', chapterId: 'ch08', voiceOnLine: [{ line: 0, file: 'voice-ending-4' }], bg: '', type: 'ending', endingId: 'growth', lines: [{ who: 'heroine', text: '我们都要成为更好的人。等那一天，再相遇吧。' }] },
  c8_e_bestie: { id: 'c8_e_bestie', chapterId: 'ch08', voiceOnLine: [{ line: 0, file: 'voice-ending-5' }], bg: '', type: 'ending', endingId: 'bestieEnd', lines: [{ who: 'bestie', text: '喂！哭什么呀，有我陪你呢！走，请你喝奶茶，管够！' }] },
  c8_e_friend: { id: 'c8_e_friend', chapterId: 'ch08', voiceOnLine: [{ line: 0, file: 'voice-ending-6', trialOnly: true }], bg: '', type: 'ending', endingId: 'friendzone', lines: [{ who: 'hero', text: '朋友以上，恋人未满。我们慢慢来，不着急。' }] },
  c8_e_secret: { id: 'c8_e_secret', chapterId: 'ch08', bg: '', type: 'ending', endingId: 'secret', lines: [
    { who: 'narrator', text: '阮栀小心地打开环扣，抽出一张折了三年的纸条。纸条上的字迹已经有些发淡。' },
    { who: 'heroine', text: '“原来它里面……藏着‘我喜欢你’。”' },
    { who: 'hero', text: '“三年前我故意弄裂了环扣，把纸条塞进去。我想找个机会认识你……对不起，让你等了这么久。”' },
    { who: 'heroine', text: '“你绕了这么远，原来也是为了走到我面前。”' },
    { who: 'hero', text: '“嗯。阮栀，我喜欢你。”' }
  ] },

  /* R4 诱导选项反应:c8_n05 */
  c8_n05_induced: {
    id: 'c8_n05_induced', chapterId: 'ch08', bg: 'assets/img/round4/09-牵手背影樱花道-横.webp',
    lines: [
      { who: 'narrator', text: '他没有追问，只把步子放慢，和她并肩走到樱花树下。' }
    ],
    next: 'c8_n06'
  }
,
  /* 告白·超时犹豫节点(最终整合包倒计时提案;无条件落点 → 朋友以上) */
  c8_n07t: {
    id: 'c8_n07t', chapterId: 'ch08', bg: 'assets/img/round4/04-她递出告白信-横.webp',
    lines: [
      { who: 'narrator', text: '她张了张嘴，却没能把那句喜欢说出来。裴洲没有催她，只把手轻轻放在她身边。' },
      { who: 'hero', text: '“没关系。你想说的时候，我会听。”' },
      { who: 'narrator', text: '毕业礼的钟声响起。她把信收好，和他一起走向人群。' }
    ],
    next: 'c8_e_friend'
  }});