/* ============================================================
 * 第五章 · 社团与文化节(社团选择决定后续场景池;配角线-顾野推进)
 * 结构: c5_n01(CP1 报社团,双路大岔路) → c5_x1(CP2 顾野) → c5_x2(CP3 苏糖)
 *       → c5_n02(CP4 面试) → 社团线(c5_a1..a5: CP5-CP9)/筹备委线(c5_b1..b3: CP5-CP7)
 *       → c5_z1(CP8 文化节烟火夜) → c5_z2 章末人物卡
 * 单路线选择点: 社团线 10 / 筹备委线 8(合规 8-12)
 * 限时选择: 本章 0 个(关键时刻留给第6章)
 * 用图: 24社团招新 / 42立绘顾野(人物卡) / 41立绘苏糖(人物卡) / 67社团面试 /
 *       25舞台排练 / 68文化节试服装(+43立绘女主文化节服装) / 69后台紧张 /
 *       70舞台表演 / 26文化节摊位 / 27文化节烟火 / 87章末人物卡(女主害羞表情)
 * ============================================================ */
window.addNodes({

  /* 24-社团招新(CP1 双路大岔路) */
  c5_n01: {
    id: 'c5_n01', chapterId: 'ch05', bg: 'assets/img/round4/01-社团招新长街-横.webp',
    lines: [
      { who: 'narrator', text: '社团招新日。公告栏前挤满了人，各路社团的摊桌一字排开，吆喝声此起彼伏。' },
      { who: 'narrator', text: '戏剧社的摊位前贴着海报：“年度大戏《火烧云》，招新中。”——海报上那朵云，让她想起书包里那枚挂坠。' },
      { who: 'bestie', text: '“喂，阮栀。”苏糖凑过来，“文化节还要一个月，你要不要跟我报文化节筹备委？管摊位，热闹！”' }
    ],
    choices: [
      { text: '报【戏剧社】——《火烧云》，冲那朵云去的', target: 'c5_x1', effects: [{ stat: 'courage', delta: 6 }, { stat: 'affection', delta: 2 }, { flag: 'club_drama', value: true }] },
      { text: '报【文化节筹备委】——跟苏糖一起管摊位', target: 'c5_x1', effects: [{ stat: 'bestie', delta: 5 }, { flag: 'club_committee', value: true }] }
    ]
  },

  /* 42-立绘-男主朋友(人物卡:顾野)(CP2 配角线推进) */
  c5_x1: {
    id: 'c5_x1', chapterId: 'ch05', bg: 'assets/img/round6/r6-ch05-guye-booth-landscape.webp',
    lines: [
      { who: 'narrator', text: '刚填完报名表，一个吊儿郎当的声音从摊桌旁插进来。' },
      { who: 'sidechar', text: '“哟，挂坠女孩。”顾野不知什么时候站到了摊桌旁，胸前的文化节筹备委工牌轻轻晃着，手里还举着一张表，“我是筹备委的顾野。新来的，有没有兴趣被我也收进筹备委？”' },
      { who: 'sidechar', text: '“放心，工资没有，奶茶管够。——对了，裴洲让我们盯着点新生，别让人把文化节搞砸了。”' }
    ],
    choices: [
      { text: '红着脸把报名表收回来：“我、我已经报了别的……”', target: 'c5_x2', effects: [{ stat: 'sidechar', delta: 2 }] },
      { text: '反将一军：“盯他？那你可得先盯住你自己。”', target: 'c5_x2', effects: [{ stat: 'sidechar', delta: 4 }, { stat: 'courage', delta: 3 }] },
      { text: '“被你收进筹备委的，都是什么人才啊？”', target: 'c5_x2', effects: [{ stat: 'sidechar', delta: 5 }, { stat: 'courage', delta: 2 }] }
    ]
  },

  /* 41-立绘-闺蜜(人物卡:苏糖)(CP3) */
  c5_x2: {
    id: 'c5_x2', chapterId: 'ch05', bg: 'assets/img/round6/r6-ch05-sutang-booth-landscape.webp',
    lines: [
      { who: 'narrator', text: '顾野吹了声口哨走远了。苏糖从旁边冒出来，一把挽住她的胳膊，笑眯眯地凑近。' },
      { who: 'bestie', text: '“挂坠女孩？他叫我这么叫你的。十年了，没人这么叫过你。”' },
      { who: 'bestie', text: '“说说呗，你跟裴洲，到底怎么回事。从奶茶店那次开始，你丫头，耳朵就没白过。”' }
    ],
    choices: [
      { text: '坦白局：“我要是说出来，你嫌我没出息怎么办。”', target: 'c5_n02', effects: [{ stat: 'bestie', delta: 6 }, { flag: 'told_bestie_all', value: true }] },
      { text: '“就……借个笔记、补个习。真的。”（眼神乱飘）', target: 'c5_n02', effects: [{ stat: 'bestie', delta: 3 }] },
      { text: '“……文化节结束前，别问。”（害羞式反击）', target: 'c5_n02', effects: [{ stat: 'bestie', delta: 4 }, { stat: 'courage', delta: 2 }] }
    ]
  },

  /* 67-社团面试(CP4) */
  c5_n02: {
    id: 'c5_n02', chapterId: 'ch05', bg: 'assets/img/round4/03-社团面试-横.webp',
    amb: 'classroom',
    lines: [
      { who: 'narrator', text: '面试轮到自己。教室里坐着两位学长学姐，阮栀捏着报名表，指节发白。' },
      { who: 'narrator', text: '“下一位，阮栀。”——念到自己名字的那一秒，教室门后探出一个熟悉的脑袋。裴洲压低声音：“深呼吸。你错题本都焊得死，还怕这个？”' }
    ],
    choices: [
      { text: '照他说的，深呼吸，推门进去', target: 'c5_route', effects: [{ stat: 'courage', delta: 6 }, { stat: 'affection', delta: 3 }] },
      { text: '小声回他：“场外教练能否离场？”（然后还是进去了）', target: 'c5_route', effects: [{ stat: 'courage', delta: 4 }, { stat: 'affection', delta: 3 }] },
      { text: '把错题本拍在桌上：“紧张的时候，我靠这个镇定。”', target: 'c5_route', effects: [{ stat: 'courage', delta: 5 }, { flag: 'notebook_charm', value: true }] }
    ]
  },

  /* 分流节点:按社团 flag 走不同路线(引擎 router:按顺序匹配 requireFlag) */
  c5_route: {
    id: 'c5_route', chapterId: 'ch05', bg: 'assets/img/round4/homepage-无按钮-横.webp', type: 'router',
    lines: [],
    routes: [
      { requireFlag: { club_drama: true }, next: 'c5_a1' },
      { requireFlag: { club_committee: true }, next: 'c5_b1' }
    ],
    next: 'c5_a1'
  },

  /* ---- 戏剧社线 ---- */
  /* 25-舞台排练(CP5) */
  c5_a1: {
    id: 'c5_a1', chapterId: 'ch05', bg: 'assets/img/round4/05-排练忘词-横.webp',
    lines: [
      { who: 'narrator', text: '戏剧社第一次排练。《火烧云》讲的是一个弄丢挂坠的女孩，和一朵烧了整整一个夏天的云。' },
      { who: 'narrator', text: '阮栀分到女三号——台词七句，最多站在主角身后举一盏灯。' },
      { who: 'narrator', text: '可排到第三幕，导演忽然炸了：“演裴洲的学长，病假？！谁谁来顶一下！”' }
    ],
    choices: [
      { text: '举手：“男主我顶不了——但我推荐一个人，就坐某班后排。”（全班回头）', target: 'c5_a2', effects: [{ stat: 'courage', delta: 7 }, { stat: 'affection', delta: 4 }, { flag: 'drama_him', value: true }] },
      { text: '默默把手放下——让命运安排', target: 'c5_a2', effects: [{ stat: 'courage', delta: 2 }] }
    ]
  },

  /* 25-舞台排练变体(CP6) */
  c5_a2: {
    id: 'c5_a2', chapterId: 'ch05', bg: 'assets/img/round4/06-排练递水-横.webp',
    lines: [
      { who: 'narrator', text: '第二周排练。对戏环节，导演拍板：“男主定了裴洲！男女主对手戏，阮栀、裴洲，你们俩来。”' },
      { who: 'narrator', text: '第三幕有一场“递还挂坠”的戏——和真实生活里，一模一样的走位。' },
      { who: 'hero', text: '“别紧张。”他压着嗓子入戏前，忽然小声说，“这次换我把台词先忘给你看。”' }
    ],
    choices: [
      { text: '认真排：一个走位一个走位抠到导演点头', target: 'c5_a3', effects: [{ stat: 'courage', delta: 5 }, { flag: 'drama_diligent', value: true }] },
      { text: '入戏：把挂坠（道具）递过去，指尖“不小心”碰到', target: 'c5_a3', effects: [{ stat: 'affection', delta: 5 }, { stat: 'courage', delta: 3 }] },
      { text: '出戏：小声说“你刚才加词了”，耳尖发红', target: 'c5_a3', effects: [{ stat: 'affection', delta: 4 }] }
    ]
  },

  /* 68-文化节试服装(CP7;43立绘女主文化节服装) */
  c5_a3: {
    id: 'c5_a3', chapterId: 'ch05', voiceOnLine: [{ line: 4, file: 'voice-ch5-1' }], bg: 'assets/img/round4/07-试服装镜前-横.webp',
    lines: [
      { who: 'narrator', text: '试服装日。阮栀换上剧组的戏服——月白色的裙裾，袖口绣着一小片火烧云。' },
      { who: 'narrator', text: '试衣帘拉开的那一刻，连导演都愣了一下：“……就这套。不用换了。”' },
      { who: 'narrator', text: '休息室门外，有人在轻轻拍手。裴洲，穿着他的男款戏服，蓝白配黑，站得笔直。' },
      { who: 'hero', text: '“嗯。”他看了她两秒，移开视线，“云穿在身上了。”' },
      { who: 'heroine', text: '文化节那天……你会来看我表演吗？我……我等你。' }
    ],
    choices: [
      { text: '“什么云。……像吗？”转了个圈', target: 'c5_a4', effects: [{ stat: 'affection', delta: 5 }, { stat: 'courage', delta: 3 }] },
      { text: '低头捏着袖口的云：“还是校服用着踏实。”', target: 'c5_a4', effects: [{ stat: 'affection', delta: 3 }, { stat: 'courage', delta: 1 }] },
      { text: '“那——剧里那朵云，归我了。”（抬头直视）', target: 'c5_a4', effects: [{ stat: 'courage', delta: 6 }, { stat: 'affection', delta: 4 }, { flag: 'cloud_mine', value: true }] }
    ]
  },

  /* 69-后台紧张(CP8) */
  c5_a4: {
    id: 'c5_a4', chapterId: 'ch05', bg: 'assets/img/round4/10-后台紧张-横.webp',
    lines: [
      { who: 'narrator', text: '正式演出前二十分钟，后台。幕布外掌声雷动，幕布内阮栀的心跳盖过了掌声。' },
      { who: 'narrator', text: '第七句台词，她背了四十遍。可手还是抖的。' },
      { who: 'bestie', text: '“阮栀！”（苏糖在侧幕比了个口型：你可以的。）' }
    ],
    choices: [
      { text: '拉着裴洲的袖子：“陪我走一遍开场。”', target: 'c5_a5', effects: [{ stat: 'affection', delta: 5 }, { stat: 'courage', delta: 4 }] },
      { text: '闭眼，在心里把火烧云的颜色数了一遍', target: 'c5_a5', effects: [{ stat: 'courage', delta: 5 }] },
      { text: '摸出书包里的挂坠，捏住，深呼吸上台', target: 'c5_a5', effects: [{ stat: 'courage', delta: 8 }, { flag: 'pendant_talisman', value: true }] }
    ]
  },

  /* 70-舞台表演(CP9) */
  c5_a5: {
    id: 'c5_a5', chapterId: 'ch05', voiceOnLine: [{ line: 3, file: 'r4-c5_a5-L3', trialOnly: true }], bg: 'assets/img/round4/11-舞台表演-横.webp',
    cheer: true,
    lines: [
      { who: 'narrator', text: '幕布拉开。灯光落下来的一瞬间，世界只剩舞台和她。' },
      { who: 'narrator', text: '第七句台词，她一字不差。谢幕的时候，掌声淹过了幕布外的所有人。' },
      { who: 'narrator', text: '下台的通道里，裴洲等她走完最后一格台阶，把一瓶水塞进她手里。' },
      { who: 'hero', text: '“举灯举得挺称职。”他顿了顿，“——女三号，说出的台词比主角还亮。”' }
    ],
    choices: [
      { text: '鞠躬，喘着气笑：“谢幕词还没背呢，帮我补一句？”', target: 'c5_z1', effects: [{ stat: 'courage', delta: 4 }, { stat: 'affection', delta: 3 }] },
      { text: '“因为那七句，我背了一百遍。”（眼睛发亮）', target: 'c5_z1', effects: [{ stat: 'affection', delta: 4 }, { stat: 'courage', delta: 3 }] },
      { text: '“你递挂坠那下，比我排练的十次都自然。”（回敬他）', target: 'c5_z1', effects: [{ stat: 'affection', delta: 5 }] }
    ]
  },

  /* ---- 筹备委线 ---- */
  /* 26-文化节摊位(CP5) */
  c5_b1: {
    id: 'c5_b1', chapterId: 'ch05', bg: 'assets/img/26.webp',
    lines: [
      { who: 'narrator', text: '筹备委第一次例会。顾野把摊位图拍在桌上：“文化街，三号位，奶茶铺隔壁。阮栀，你负责——”' }
    ],
    choices: [
      { text: '埋头记笔记，把摊位图折好收进书包', target: 'c5_b2', effects: [{ stat: 'bestie', delta: 2 }, { flag: 'committee_diligent', value: true }] },
      { text: '“负责什么？”（抢答）', target: 'c5_b2', effects: [{ stat: 'courage', delta: 4 }, { stat: 'sidechar', delta: 3 }] }
    ]
  },

  /* 26-文化节摊位变体(CP6) */
  c5_b2: {
    id: 'c5_b2', chapterId: 'ch05', bg: 'assets/img/round4/13-文化节摊位-横.webp',
    lines: [
      { who: 'narrator', text: '文化节当天。三号位的摊位挂上了“火烧云手作”的布幡——设计和文案，都是阮栀熬了两个晚上做的。' },
      { who: 'narrator', text: '开街铃一响，人流涌过来。苏糖的嗓子喊哑了，阮栀的手作挂坠供不应求。' },
      { who: 'narrator', text: '忙到傍晚，摊位的账忽然对不上了——少了五十块。' }
    ],
    choices: [
      { text: '找顾野帮忙： “筹备委的账房，靠你了。”', target: 'c5_b3', effects: [{ stat: 'sidechar', delta: 5 }, { flag: 'ledger_guye', value: true }] },
      { text: '急得打转，苏糖拍拍她：“先吃饭，吃完再说。”', target: 'c5_b3', effects: [{ stat: 'bestie', delta: 4 }] },
      { text: '硬着头皮自查账目，逐笔核对', target: 'c5_b3', effects: [{ stat: 'courage', delta: 5 }, { flag: 'ledger_fix', value: true }] }
    ]
  },

  /* 42-立绘-男主朋友(人物卡:顾野·深夜)(CP7 配角线推进) */
  c5_b3: {
    id: 'c5_b3', chapterId: 'ch05', bg: 'assets/img/42.webp', type: 'card',
    lines: [
      { who: 'narrator', text: '文化节收尾的夜晚，筹备委清场。顾野拎着一袋关东煮路过，扔给她两串。' },
      { who: 'sidechar', text: '“账对上了？行啊你。”他靠在栏杆上，“说起来，裴洲初中故意弄裂挂坠环扣那事，只有我知道全貌。他那时也——算了，不剧透。”' },
      { who: 'sidechar', text: '“等你集齐了线索再问他本人吧。少年嘛，嘴硬心软，跟你一样。”' }
    ],
    choices: [
      { text: '认真道谢： “关东煮，还有线索。”（记下了“集齐线索”四个字）', target: 'c5_z1', effects: [{ stat: 'sidechar', delta: 3 }, { flag: 'clue_collector', value: true }] },
      { text: '“全貌？什么全貌？现在就讲！”', target: 'c5_z1', effects: [{ stat: 'sidechar', delta: 5 }, { flag: 'guye_hint', value: true }] },
      { text: '“……他嘴硬心软？我看是你嘴硬。”（笑）', target: 'c5_z1', effects: [{ stat: 'sidechar', delta: 4 }, { stat: 'courage', delta: 2 }] }
    ]
  },

  /* 27-文化节烟火(CP8 文化节之夜·双线汇合) */
  c5_z1: {
    id: 'c5_z1', chapterId: 'ch05', bg: 'assets/img/round4/14-烟火并肩-横.webp',
    lines: [
      { who: 'narrator', text: '文化节最后一夜，烟火。文化街的人潮里，苏糖拉着她挤到观景的位置，又笑着转身去追买小吃的摊位。' },
      { who: 'narrator', text: '第一发烟火升空的时候，身旁的裴洲忽然开口。他手里攥着两杯奶茶，递了一杯过来。' },
      { who: 'hero', text: '“三号位的账，顾野跟我说了。”他把奶茶递过来，“手作挂坠的钱，该找我补——欠我的那杯，用这个抵。”' }
    ],
    choices: [
      { text: '“……那，以后欠我的，都这么抵？”（接住奶茶）', target: 'c5_z2', effects: [{ stat: 'affection', delta: 5 }, { stat: 'courage', delta: 3 }] },
      { text: '一起看烟火，没说话——但两个人的影子挨得很近', target: 'c5_z2', effects: [{ stat: 'affection', delta: 4 }] },
      { text: '“烟火大会，缺一颗冉冉升起的新星吗？”（身后传来苏糖的起哄声）', target: 'c5_z2', effects: [{ stat: 'bestie', delta: 3 }, { stat: 'affection', delta: 3 }] },
      { text: '把奶茶推回去：“这杯算公账，我不收。”（把他的心意也当成账目）', target: 'c5_z1_induced', effects: [{ stat: 'affection', delta: -2 }, { stat: 'courage', delta: 1 }], decoy: true }
    ]
  },

  /* 章末钩子(87-人物-女主害羞表情 人物卡) */
  c5_z2: {
    id: 'c5_z2', chapterId: 'ch05', bg: 'assets/img/round4/15-章末钩子-横.webp', type: 'chapterEnd',
    lines: [
      { who: 'narrator', text: '烟火渐渐落了，人潮沿着亮着灯的校道往外走。阮栀的手机震了一下——是苏糖发来的消息，只有一个字：“看。”' },
      { who: 'narrator', text: '她顺着苏糖招手的方向抬起头。几步外的灯影里，裴洲也正有些出神地看着这边。' },
      { who: 'heroine', text: '看什么？是叫我看烟火，还是看……他？' }
    ],
    hookText: '走廊擦肩、没回的消息、独自回家的路——第六章《误会与冷战》',
    next: 'c6_n01',
    nextLabel: '进入第六章 · 误会与冷战'
  },

  /* R4 诱导选项反应:c5_z1 */
  c5_z1_induced: {
    id: 'c5_z1_induced', chapterId: 'ch05', bg: 'assets/img/round4/14-烟火并肩-横.webp',
    lines: [
      { who: 'hero', text: '“账目我已经对过了。这杯，是我自己想请你的。”' }
    ],
    next: 'c5_z2'
  }
});
