/* ============================================================
 * 第六章 · 误会与冷战(虐点章;选项决定误会解开的快慢,影响结局走向)
 * 误会设定: 她撞见他与长发女生说笑(实为表妹+替顾野挑生日礼物);
 *           选项分"当场对质/默默憋住/自我脑补",误会深度 flag 传给第8章结局判定。
 * 选择点 8 个(CP1 走廊止步 / CP2 撞见误会 / CP3 手机聊天 / CP4 独自回家 /
 *  CP5 限时·雨中 / CP6 顾野解释 / CP7 闺蜜安慰 / CP8 和好道歉)
 * 限时选择 1 个: CP5 雨中(12秒,超时走"冲进雨里"分支 ch6_timed_miss)
 * 用图: 28走廊擦肩 / 71误会撞见 / 29手机聊天发呆 / 30独自回家 / 72雨中哭泣 /
 *       73男主朋友解释 / 31闺蜜安慰 / 74和好道歉 / 88章末人物卡(男主微笑表情)
 * ============================================================ */
window.addNodes({

  /* 28-走廊擦肩(CP1) */
  c6_n01: {
    id: 'c6_n01', chapterId: 'ch06', bg: 'assets/img/round4/01-误会撞见-横.webp',
    lines: [
      { who: 'narrator', text: '文化节结束的第二天，走廊里的人流比往常松快。阮栀抱着作业本往办公室走。' },
      { who: 'narrator', text: '拐角处，她看见了裴洲——和一个长发女生并肩站着，两人头挨得很近，在笑。' },
      { who: 'narrator', text: '女生手里拿着一个包装精致的小礼盒。他点了点头，说了句什么，女生笑得更弯了眼睛。' },
      { who: 'heroine', text: '……那是谁？他们、在聊什么？那个盒子是要送给谁的？' }
    ],
    choices: [
      { text: '站住，扬声打招呼：“裴洲？”）（作业本抱得死紧）', target: 'c6_n02', effects: [{ stat: 'courage', delta: 4 }, { flag: 'confronted_early', value: true }] },
      { text: '低头假装看作业本，从他们旁边溜过去', target: 'c6_n02', effects: [{ stat: 'courage', delta: -2 }, { flag: 'mis_understood_deep', value: true }] },
      { text: '钉在原地，听清他们说的每一个字', target: 'c6_n02', effects: [{ stat: 'affection', delta: 2 }, { flag: 'mis_listened', value: true }] }
    ]
  },

  /* 71-误会撞见(CP2) */
  c6_n02: {
    id: 'c6_n02', chapterId: 'ch06', bg: 'assets/img/round4/02-转身逃开-横.webp',
    lines: [
      { who: 'narrator', text: '擦肩的那几秒，她听见了半句——' },
      { who: 'classmate', text: '“……周六别迟到啊。挑这么久，她肯定喜欢。”' },
      { who: 'narrator', text: '女生抱着礼盒走了。裴洲站在原地，朝她这个方向看了一眼——' },
      { who: 'narrator', text: '却没有走过来。作业本上，她刚才攥出的褶皱，深得像刀口。' },
      { who: 'heroine', text: '周六。别迟到。——好一个“她肯定喜欢”。' }
    ],
    choices: [
      { text: '不说话，回座位，把作业本重重放下', target: 'c6_n03', effects: [{ stat: 'courage', delta: -1 }, { flag: 'mis_silent', value: true }] },
      { text: '鼻子有点酸。抬头笑了一下，装作没事', target: 'c6_n03', effects: [{ stat: 'affection', delta: 1 }, { flag: 'mis_smile', value: true }] },
      { text: '追上去问：“她是谁？盒子里是什么？”', target: 'c6_n03', effects: [{ stat: 'courage', delta: 6 }, { stat: 'affection', delta: 2 }, { flag: 'confronted_early', value: true }] }
    ]
  },

  /* 29-手机聊天发呆(CP3) */
  c6_n03: {
    id: 'c6_n03', chapterId: 'ch06', bg: 'assets/img/round4/05-手机聊天发呆-横.webp',
    amb: 'classroom',
    lines: [
      { who: 'narrator', text: '晚自习。屏幕亮着，聊天界面停在和他的对话上——最后一条，还是文化节那晚的“谢谢奶茶”。' },
      { who: 'narrator', text: '他从来没有主动发过消息。一次都没有。' },
      { who: 'heroine', text: '也许……本来就该是我多想。谁让他主动找过我呢。' }
    ],
    choices: [
      { text: '翻到他三个月前借笔记那天的聊天记录，看了很久', target: 'c6_n04', effects: [{ stat: 'affection', delta: 3 }] },
      { text: '打字：“周六你有事吗？”（删掉）（又打上）（又删掉）', target: 'c6_n04', effects: [{ stat: 'courage', delta: 3 }, { flag: 'typed_but_not_sent', value: true }] },
      { text: '锁屏，把脸埋进臂弯——等他来找自己', target: 'c6_n04', effects: [{ stat: 'courage', delta: -2 }, { flag: 'mis_wait_him', value: true }] }
    ]
  },

  /* 30-独自回家(CP4) */
  c6_n04: {
    id: 'c6_n04', chapterId: 'ch06', bg: 'assets/img/round4/06-独自回家-横.webp',
    amb: 'rain',
    lines: [
      { who: 'narrator', text: '放学，下雨。不是大雨，是那种阴魂不散的细雨，把街上的伞都撑成一块块灰蘑菇。' },
      { who: 'narrator', text: '阮栀没带伞。她站在屋檐下，看着雨幕发呆——上次这样，是有个人把伞往她这边侧了侧。' },
      { who: 'heroine', text: '这次，要自己走回去了。' }
    ],
    choices: [
      { text: '把书包顶在头上，冲进雨里', target: 'c6_n05', effects: [{ stat: 'courage', delta: 4 }] },
      { text: '给苏糖打电话：“今晚去你家挤一挤——你带伞了吗？”', target: 'c6_n05', effects: [{ stat: 'bestie', delta: 4 }] },
      { text: '继续等雨停——反正，也不是第一次了', target: 'c6_n05', effects: [{ stat: 'courage', delta: -1 }, { flag: 'mis_waiting_rain', value: true }] }
    ]
  },

  /* 72-雨中哭泣(CP5 限时12秒) */
  c6_n05: {
    id: 'c6_n05', chapterId: 'ch06', bg: 'assets/img/round4/07-雨中哭泣-横.webp',
    amb: 'rain', heart: true,
    lines: [
      { who: 'narrator', text: '雨越下越密。公交车窗口流着水，街灯一盏一盏被泡烂在积水里。' },
      { who: 'narrator', text: '到站了。阮栀没有撑伞，雨水顺着下巴往下淌——她分不清是雨，还是别的。' },
      { who: 'narrator', text: '身后传来脚步声。熟悉的、跑得很急的脚步声。' },
      { who: 'hero', text: '“……阮栀。”' },
      { who: 'heroine', text: '他追出来了。可是——可是我现在，好难看。' }
    ],
    choices: [
      { text: '别过脸：“没有淋到。……你也有事？”', target: 'c6_n06', effects: [{ stat: 'courage', delta: 1 }, { flag: 'mis_denied', value: true }] },
      { text: '抹一把脸，强笑：“我没事呀，长大就淋点雨，没事的。”', target: 'c6_n06', effects: [{ stat: 'affection', delta: 2 }, { flag: 'mis_smile_rain', value: true }] },
      { text: '转过身，让雨水和眼泪一起：“我就是难过。”', target: 'c6_n06',
        effects: [{ stat: 'courage', delta: 8 }, { stat: 'affection', delta: 5 }, { flag: 'open_cried', value: true }],
         }
    ]
  },

  /* 73-男主朋友解释(CP6 真相) */
  c6_n06: {
    id: 'c6_n06', chapterId: 'ch06', bg: 'assets/img/round4/09-男主朋友解释-横.webp',
    lines: [
      { who: 'narrator', text: '第二天中午，小卖部门口。顾野叼着冰棍堵住她，一脸“我就知道”。' },
      { who: 'sidechar', text: '“还在为周六的事别扭？告诉你吧——那个女生，裴洲的表妹。盒子是给我挑生日礼物的。”' },
      { who: 'sidechar', text: '“\'周六别迟到\'是他催表妹陪他去文化街补买材料。而他想约的人——”顾野用冰棍指了指她，“从头到尾，就是你。”）' },
      { who: 'sidechar', text: '“他怂了三个月了，你又不是不知道。这小子，嘴比错题本还硬。”' }
    ],
    choices: [
      { text: '“表妹？……真的只是表妹？”（还想再确认）', target: 'c6_n07', effects: [{ stat: 'affection', delta: 2 }, { stat: 'sidechar', delta: 3 }, { flag: 'truth_learned', value: true }] },
      { text: '“……那他自己怎么不说！”（又气又酸）', target: 'c6_n07', effects: [{ stat: 'courage', delta: 4 }, { stat: 'affection', delta: 3 }, { flag: 'truth_learned', value: true }] },
      { text: '安静地听完，小声道：“……谢谢你，顾野。”', target: 'c6_n07', effects: [{ stat: 'sidechar', delta: 5 }, { flag: 'truth_learned', value: true }] },
      { text: '“我知道了。你替他解释也没用。”（把气话留给顾野）', target: 'c6_n06_induced', effects: [{ stat: 'sidechar', delta: -2 }, { stat: 'courage', delta: -1 }], decoy: true }
    ]
  },

  /* 31-闺蜜安慰(CP7) */
  c6_n07: {
    id: 'c6_n07', chapterId: 'ch06', bg: 'assets/img/round4/08-闺蜜安慰-横.webp',
    lines: [
      { who: 'narrator', text: '晚上，苏糖拎着奶茶坐在她床边，听完全部经过，长叹一口气。' },
      { who: 'bestie', text: '“傻不傻你。一个不敢开口，一个不敢问，俩别扭精凑一块，虐的是自己。”' },
      { who: 'bestie', text: '“说吧，打算怎么办？姐姐给你出主意。”' }
    ],
    choices: [
      { text: '“我想听他的。误会这种事，得当面说开。”', target: 'c6_n08a', effects: [{ stat: 'courage', delta: 5 }, { stat: 'bestie', delta: 3 }] },
      { text: '“那……你教教我，怎么迈出第一步？”（破涕为笑）', target: 'c6_n08a', effects: [{ stat: 'bestie', delta: 5 }, { stat: 'courage', delta: 3 }, { flag: 'bestie_coach', value: true }] },
      { text: '抱住膝盖：“再等等吧，万一是我自作多情……”', target: 'c6_n08a', effects: [{ stat: 'bestie', delta: 2 }, { flag: 'still_hesitant', value: true }] }
    ]
  },

  /* 74-和好道歉(CP8;选项快慢受误会深度flag影响) */
  /* 和好场景拆分: n08a他来解释(voice-ch6-2) / n08b她开口(voice-ch6-1)+选择 */
  c6_n08a: {
    id: 'c6_n08a', chapterId: 'ch06', bg: 'assets/img/round4/11-阮栀别躲着我-横.webp',
    amb: 'classroom', voiceOnLine: [{ line: 1, file: 'voice-ch6-2' }],
    lines: [
      { who: 'narrator', text: '第二天放学，教室只剩两个人。夕阳把课桌切成两半，他站在她桌前，手里捏着那张对折的纸条。' },
      { who: 'hero', text: '阮栀，别躲着我。有什么误会，我们当面说清楚，好吗？' },
      { who: 'narrator', text: '他说着，把一张对折的纸条推过来——展开着，「周六，文化街」几个字用力得几乎划破纸背。' }
    ],
    next: 'c6_n08b'
  },
  c6_n08b: {
    id: 'c6_n08b', chapterId: 'ch06', bg: 'assets/img/round4/12-和好道歉-横.webp',
    amb: 'classroom', voiceOnLine: [{ line: 0, file: 'voice-ch6-1' }],
    lines: [
      { who: 'heroine', text: '对不起……我不是故意不理你的。我只是，不知道该怎么开口。' },
      { who: 'narrator', text: '纸条角上画着半朵火烧云。和草稿纸上那半朵，是同一支笔描的。' }
    ],
    choices: [
      {
        text: '“所以——你怂了三个月？那这半朵云，赔我。”（早对质过的俏皮账）',
        target: 'c6_n09',
        requireFlag: { confronted_early: true },
        unavailableText: '需要走廊撞见时当场对质过（误会埋得太深，此刻还俏皮不起来）',
        effects: [{ stat: 'courage', delta: 7 }, { stat: 'affection', delta: 6 }, { flag: 'reconciled_fast', value: true }, { flag: 'playful_reconcile', value: true }]
      },
      { text: '“……嗯。周六。”（声音还很轻，但没有躲他的眼睛）', target: 'c6_n09', effects: [{ stat: 'affection', delta: 3 }, { flag: 'reconciled_slow', value: true }] },
      { text: '（“对不起。我不该不问就自己憋着。”（先道歉）', timer: { sec: 12, timeoutTarget: 'c6_n08bt', effects: [{ stat: 'courage', delta: -2 }] }, target: 'c6_n09', effects: [{ stat: 'courage', delta: 6 }, { stat: 'affection', delta: 4 }, { flag: 'reconciled_fast', value: true }] }
    ]
  },

  /* 章末钩子(88-人物-男主微笑表情 人物卡) */
  c6_n09: {
    id: 'c6_n09', chapterId: 'ch06', lineBg: { 2: 'assets/img/round4/14-章末钩子告白季-横.webp' }, bg: 'assets/img/round4/13-和好并肩回家-横.webp', type: 'chapterEnd',
    lines: [
      { who: 'narrator', text: '周六，文化街。表妹、顾野、还有他——四个人挤在一堆材料中间，笑得像一家人。' },
      { who: 'narrator', text: '回程的地铁上，他递给她一枚新的环扣：同款火烧云，配好的新环。' },
      { who: 'hero', text: '“旧的环裂了这么久。”他说，“——下周，好像就是告白季了。”' }
    ],
    hookText: '写告白信、镜子前的练习、星空下的天台——第七章《告白季前夜》',
    next: 'c7_n01',
    nextLabel: '进入第七章 · 告白季前夜'
  },

  /* R4 诱导选项反应:c6_n06 */
  c6_n06_induced: {
    id: 'c6_n06_induced', chapterId: 'ch06', bg: 'assets/img/round4/09-男主朋友解释-横.webp',
    lines: [
      { who: 'sidechar', text: '顾野把冰棍放低：“行，那你至少当面问他一次。”' }
    ],
    next: 'c6_n07'
  }
,
  /* 冷战开口·超时犹豫节点(最终整合包倒计时提案) */
  c6_n08bt: {
    id: 'c6_n08bt', chapterId: 'ch06', bg: 'assets/img/round4/12-和好道歉-横.webp', amb: 'classroom',
    lines: [
      { who: 'narrator', text: '她想把误会说清楚，可那些话在喉咙口绕了一圈，还是没能马上出口。' },
      { who: 'heroine', text: '“对不起……我不知道该怎么开口。能不能让我再想一会儿？”' },
      { who: 'hero', text: '“好。我等你把话说完。”' }
    ],
    next: 'c6_n09'
  }});