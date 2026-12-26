/* ============================================================
 * 第二章 · 同班同学(座位、值日、借笔记;闺蜜线开启)
 * 选择点 12 个(CP1 入座 / CP2 教室对话 / CP3 晨读对视 / CP4 走廊相撞 /
 *  CP5 传纸条 / CP6 限时·闺蜜逼问 / CP7 值日分工 / CP8 体育课分组 /
 *  CP9 分组讨论 / CP10 借笔记 / CP11 食堂 / CP12 放学一起走)
 * 限时选择 1 个: CP6 闺蜜逼问"你是不是喜欢他"(15秒,超时走"不说也是承认")
 * 用图: 44教室清晨 / 02教室初见(立绘39男主) / 58晨读对视 / 45走廊傍晚 /
 *       03走廊撞作业本 / 53前后座传纸条 / 51奶茶店夜晚(立绘41闺蜜) /
 *       05闺蜜奶茶店 / 12值日扫地 / 15体育课 / 59分组讨论 / 13借笔记特写 /
 *       48食堂 / 14食堂排队 / 60放学一起走 / 88章末卡(男主微笑表情)
 * ============================================================ */
window.addNodes({

  /* 44-纯场景-教室清晨:换座位,她成了他后座(CP1) */
  c2_n01: {
    id: 'c2_n01', chapterId: 'ch02', bg: 'assets/img/round4/01-入座前桌背影-横.webp',
    amb: 'classroom',
    lines: [
      { who: 'narrator', text: '分班调整那天，阮栀被调进了高一（3）班。她抱着书包站在新位置——第三排中间。' },
      { who: 'narrator', text: '前座那个背影，白得晃眼的校服，她化成灰都认得。' },
      { who: 'heroine', text: '裴洲……昨天的“路边好人”，今天成了我的前桌。' },
      { who: 'heroine', text: '完了，以后上课抬头低头，全是他。' }
    ],
    choices: [
      { text: '安安静静坐下，祈祷座位表是幻觉', target: 'c2_n02', effects: [{ stat: 'courage', delta: 1 }] },
      { text: '小声但对他说：“……请多指教。”', target: 'c2_n02', effects: [{ stat: 'courage', delta: 6 }, { stat: 'affection', delta: 2 }] }
    ]
  },

  /* 02-教室初见(正式作为同学打招呼;立绘39男主校服) */
  c2_n02: {
    id: 'c2_n02', chapterId: 'ch02', bg: 'assets/img/round4/02-后座这么巧-横.webp',
    view: { normal: { scale: 1.16, x: 0, y: -9 }, choices: { scale: 1.24, x: 0, y: -20, portrait: { scale: 1.14, y: -12 } } },
    amb: 'classroom', voiceOnLine: [{ line: 2, file: 'voice-ch2-1' }],
    lines: [
      { who: 'narrator', text: '前座转过身来，果然正是他。晨光落在课桌上，他手里还转着笔。' },
      { who: 'hero', text: '“后座。这么巧。”' },
      { who: 'heroine', text: '原来……我们是同班同学呀。以后，请多指教。' },
      { who: 'hero', text: '“挂坠还戴着？环扣裂着，先别戴。”他顿了顿，忽然说，“分班表发下来那天，我翻来覆去看了好几遍——想看看，你在哪个班。”' },
      { who: 'heroine', text: '他、他连我的名字都……？' }
    ],
    choices: [
      { text: '别开话题，聊座位和值日安排', target: 'c2_n03', effects: [{ stat: 'courage', delta: 2 }] },
      { text: '“昨天的事，还没好好谢你。”', target: 'c2_n03', effects: [{ stat: 'affection', delta: 3 }] }
    ]
  },

  /* 58-晨读对视(CP3) */
  c2_n03: {
    id: 'c2_n03', chapterId: 'ch02', voiceOnLine: [{ line: 2, file: 'r4-c2_n03-L2', trialOnly: true }], bg: 'assets/img/round4/03-晨读对视-横.webp',
    amb: 'classroom', heart: true, bell: true,
    lines: [
      { who: 'narrator', text: '晨读铃响，教室里一片读书声。阮栀背课文背到一半，余光忽然僵住——' },
      { who: 'narrator', text: '前座的裴洲回过头来，两人的视线在晨光里撞个正着。' },
      { who: 'heroine', text: '看、看别处！看课文！背书！不是看人……' }
    ],
    choices: [
      { text: '猛地低头，耳朵发烫', target: 'c2_n04', effects: [{ stat: 'affection', delta: 2 }] },
      {
        text: '……就这样看着他，数到三',
        target: 'c2_n04',
        requirements: [{ stat: 'courage', op: '>=', value: 25 }],
        unavailableText: '需要 勇气值 ≥ 25（多攒些勇气再来硬气）',
        effects: [{ stat: 'courage', delta: 4 }, { stat: 'affection', delta: 4 }, { flag: 'stared_back', value: true }]
      },
      { text: '不服输地瞪回去三秒', target: 'c2_n04', effects: [{ stat: 'courage', delta: 3 }, { stat: 'affection', delta: 2 }] }
    ]
  },

  /* 45-走廊傍晚(相撞段·过场) */
  c2_n04: {
    id: 'c2_n04', chapterId: 'ch02', bg: 'assets/img/round4/04-走廊傍晚相遇-横.webp',
    lines: [
      { who: 'narrator', text: '傍晚，阮栀在走廊值日。夕阳把走廊染成蜂蜜色。' },
      { who: 'narrator', text: '尽头传来脚步声——裴洲抱着一摞作业本，走得又快又急。' },
      { who: 'heroine', text: '让开让开……来不及了！' }
    ],
    next: 'c2_n05'
  },

  /* 03-走廊撞作业本(CP4) */
  c2_n05: {
    id: 'c2_n05', chapterId: 'ch02', bg: 'assets/img/round4/05-撞散作业本-横.webp',
    view: { choices: { scale: 1.25, x: 0, y: -26, portrait: { scale: 1.06, y: -4 } } },
    lines: [
      { who: 'narrator', text: '“哗啦——”作业本像受惊的鸟一样散了一地，她也被撞得一个踉跄。' },
      { who: 'narrator', text: '裴洲蹲下去帮她捡，手臂和她的一同伸出去，又同时缩回来。' },
      { who: 'hero', text: '“……没事吧？你值日怎么不躲远点。”' },
      { who: 'hero', text: '“——不是怪你。这摞最上面是化学卷子，我怕闷着别人。”' }
    ],
    choices: [
      { text: '笑一下：“没事，我帮你一起捡。”', target: 'c2_n06', effects: [{ stat: 'affection', delta: 3 }, { stat: 'courage', delta: 2 }] },
      { text: '连声道歉，蹲在地上手忙脚乱', target: 'c2_n06', effects: [{ stat: 'affection', delta: 1 }, { stat: 'courage', delta: 1 }] },
      {
        text: '开玩笑：“你该不会是想赖上我，让我帮你搬一个学期吧？”',
        target: 'c2_n06',
        requirements: [{ stat: 'courage', op: '>=', value: 25 }],
        unavailableText: '需要 勇气值 ≥ 25（现在说出口会直接社死）',
        effects: [{ stat: 'courage', delta: 5 }, { stat: 'affection', delta: 4 }, { flag: 'joked_hallway', value: true }]
      }
    ]
  },

  /* 53-前后座传纸条(CP5) */
  c2_n06: {
    id: 'c2_n06', chapterId: 'ch02', bg: 'assets/img/round4/06-前后座传纸条-横.webp',
    view: { choices: { scale: 1.14, x: 0, y: -8 } },
    amb: 'classroom',
    lines: [
      { who: 'narrator', text: '从那天起，班里兴起了一阵歪风——前座后座之间传纸条。' },
      { who: 'narrator', text: '内容从“借一下橡皮”升级到“第三题选什么”，再后来，没什么正事也传。' },
      { who: 'narrator', text: '今天下午的化学课，前座轻轻敲了两下她的桌角。一张对折的纸条递过来。' }
    ],
    choices: [
      { text: '回礼：把新买的笔借他一支', target: 'c2_n07', effects: [{ stat: 'affection', delta: 3 }] },
      {
        text: '在纸条角落，画一朵小小的火烧云',
        target: 'c2_n07',
        requirements: [{ stat: 'courage', op: '>=', value: 30 }],
        unavailableText: '需要 勇气值 ≥ 30（画之前的手抖得不听使唤）',
        effects: [{ stat: 'courage', delta: 4 }, { stat: 'affection', delta: 4 }, { flag: 'note_drawn', value: true }]
      },
      { text: '回借他笔记：“上次你说借我抄的。”', target: 'c2_n07', effects: [{ stat: 'affection', delta: 2 }] }
    ]
  },

  /* 51-奶茶店夜晚(过场;立绘41闺蜜) */
  c2_n07: {
    id: 'c2_n07', chapterId: 'ch02', bg: 'assets/img/round4/07-奶茶店逼问开场-横.webp',
    amb: 'milkytea',
    lines: [
      { who: 'narrator', text: '晚上，奶茶店暖黄的灯。阮栀约了苏糖——认识她十年、唯一能看穿她的人。' },
      { who: 'bestie', text: '“说！今天放学你一路哼歌。阮栀，你暗恋谁了吧？”' },
      { who: 'heroine', text: '哼歌？有、有吗……' }
    ],
    next: 'c2_n08'
  },

  /* 05-闺蜜奶茶店(CP6 限时15秒:你是不是喜欢他) */
  c2_n08: {
    id: 'c2_n08', chapterId: 'ch02', bg: 'assets/img/round4/08-是不是喜欢前桌-横.webp',
    amb: 'milkytea', heart: true,
    lines: [
      { who: 'bestie', text: '“草莓味、奶油顶、双份珍珠——你的老三样。”苏糖把奶茶推过来，忽然压低声音，' },
      { who: 'bestie', text: '“说吧。是不是喜欢那个……坐你前桌的？”' },
      { who: 'narrator', text: '奶茶店的音乐忽然变得很吵，震得她耳朵嗡嗡响。' }
    ],
    choices: [
      { text: '假装喝奶茶，把问题含混过去', target: 'c2_n08t', effects: [{ stat: 'bestie', delta: 3 }] },
      { text: '（深吸一口气）“……嗯。”', target: 'c2_n09',
        effects: [{ stat: 'courage', delta: 8 }, { stat: 'bestie', delta: 6 }, { flag: 'admitted', value: true }],
         },
      { text: '“没有啊！就是前桌……关系好。”', target: 'c2_n09',
        effects: [{ stat: 'bestie', delta: 2 }, { stat: 'courage', delta: -2 }, { flag: 'denied', value: true }] }
    ]
  },
  c2_n08t: {
    id: 'c2_n08t', chapterId: 'ch02', bg: 'assets/img/round4/09-不说也是承认-横.webp',
    amb: 'milkytea',
    lines: [
      { who: 'narrator', text: '她盯着杯底的珍珠数了三遍，也没把那个字说出口。' },
      { who: 'bestie', text: '“……行，不说也是承认。”苏糖笑得像偷到糖的猫，' },
      { who: 'bestie', text: '“十年了，你眨眼频率一变我就知道。阮栀，你就是喜欢他。”' },
      { who: 'heroine', text: '被、被看穿了……' }
    ],
    next: 'c2_n09'
  },

  /* 12-值日扫地(CP7) */
  c2_n09: {
    id: 'c2_n09', chapterId: 'ch02', bg: 'assets/img/round4/10-大扫除撑袋-横.webp',
    lines: [
      { who: 'narrator', text: '第二天大扫除。王老师说：“裴洲、阮栀，你俩负责走廊和走廊尽头的工具间。”' },
      { who: 'narrator', text: '全班齐刷刷回头。阮栀恨不得缩进课桌洞里。' },
      { who: 'hero', text: '“走吧。”裴洲拎起簸箕，很自然地递给她一个垃圾袋，“你撑袋，我扫。”' }
    ],
    choices: [
      { text: '老老实实撑袋扫地', target: 'c2_n10', effects: [{ stat: 'affection', delta: 2 }] },
      { text: '抢过高处： “黑板上面我来擦，你够不着。”', target: 'c2_n10',
        effects: [{ stat: 'courage', delta: 5 }, { stat: 'affection', delta: 4 }, { flag: 'cleaned_high', value: true }] }
    ]
  },

  /* 15-体育课(CP8 分组) */
  c2_n10: {
    id: 'c2_n10', chapterId: 'ch02', bg: 'assets/img/round4/11-体育课分组-横.webp',
    lines: [
      { who: 'narrator', text: '体育课。老师宣布自由活动，但打篮球的要凑队，让大家自由分组。' },
      { who: 'narrator', text: '裴洲那边已经站了四个人，差一个。他朝阮栀扬了扬下巴：“来不来？凑角。”' },
      { who: 'bestie', text: '“喂喂，我这边也缺人——”苏糖在另一边招手。' }
    ],
    choices: [
      { text: '跟苏糖一队，姐妹要紧', target: 'c2_n11', effects: [{ stat: 'bestie', delta: 4 }] },
      { text: '站中间不动，被随机分进了混合队', target: 'c2_n11', effects: [{ stat: 'courage', delta: 2 }, { flag: 'random_group', value: true }] },
      { text: '走进裴洲的队（哪怕只是凑角）', target: 'c2_n11', effects: [{ stat: 'affection', delta: 3 }, { stat: 'courage', delta: 3 }] }
    ]
  },

  /* 59-分组讨论(CP9;为第三章运动会报名埋伏笔) */
  c2_n11: {
    id: 'c2_n11', chapterId: 'ch02', bg: 'assets/img/round4/12-班会分组讨论-横.webp',
    amb: 'classroom',
    lines: [
      { who: 'narrator', text: '班会课，小组讨论：下个月运动会，每个组上来认领项目。' },
      { who: 'narrator', text: '阮栀这一组讨论得热火朝天。组长看向她：“阮栀，你平时文静，你来说个项目？”' },
      { who: 'heroine', text: '看我干嘛！我、我文静不代表我哑巴啊……' }
    ],
    choices: [
      { text: '低头装写字，祈祷别点到自己', target: 'c2_n12', effects: [{ stat: 'courage', delta: -1 }] },
      { text: '硬着头皮发言：“接力怎么样？人多，人人都能上。”', target: 'c2_n12', effects: [{ stat: 'courage', delta: 4 }, { stat: 'affection', delta: 2 }, { flag: 'proposed_relay', value: true }] },
      { text: '把发言权推给苏糖，自己在下面点头', target: 'c2_n12', effects: [{ stat: 'bestie', delta: 3 }] }
    ]
  },

  /* 13-借笔记特写(CP10) */
  c2_n12: {
    id: 'c2_n12', chapterId: 'ch02', bg: 'assets/img/round4/13-借笔记特写-横.webp',
    lines: [
      { who: 'narrator', text: '阮栀上周化学笔记没记全，正对着没补完的本子发愁时，一本写满重点的笔记本被推到了她手边——裴洲的字，工整得像印刷体，颜色也标得清清楚楚。' },
      { who: 'hero', text: '“借你。看完还我，别折角。”' },
      { who: 'narrator', text: '页脚有一小块被涂改过的痕迹，像是随手画过什么，又擦掉了。' }
    ],
    choices: [
      { text: '“谢、谢谢！我明天就还。”', target: 'c2_n13', effects: [{ stat: 'affection', delta: 2 }] },
      { text: '忍不住多瞄一眼那块涂改痕迹', target: 'c2_n13', effects: [{ stat: 'affection', delta: 3 }, { flag: 'saw_doodle', value: true }] },
      {
        text: '“行啊——那下次请我喝奶茶，一并两清。”',
        target: 'c2_n13',
        requirements: [{ stat: 'courage', op: '>=', value: 30 }],
        unavailableText: '需要 勇气值 ≥ 30（这句话现在的她还说不出口）',
        effects: [{ stat: 'courage', delta: 5 }, { stat: 'affection', delta: 5 }, { flag: 'milktea_deal', value: true }]
      }
    ]
  },

  /* 48-食堂(过场) */
  c2_n13: {
    id: 'c2_n13', chapterId: 'ch02', bg: 'assets/img/round4/14-食堂糖醋排骨-横.webp',
    lines: [
      { who: 'narrator', text: '中午的食堂人山人海。苏糖端着餐盘挤过来：“糖醋排骨！给你抢了一份。”' },
      { who: 'narrator', text: '阮栀道着谢，目光却不受控制地往窗口那边飘——' }
    ],
    next: 'c2_n14'
  },

  /* 14-食堂排队(CP11) */
  c2_n14: {
    id: 'c2_n14', chapterId: 'ch02', bg: 'assets/img/round4/15-食堂排队-横.webp',
    lines: [
      { who: 'narrator', text: '打饭的队伍排到窗外。裴洲就在前面第三个，蓝白校服混在一堆黑白灰里，好认得很。' },
      { who: 'bestie', text: '“看什么呢看什么呢。”苏糖顺着她的视线回头，了然地“哦——”了一声。' }
    ],
    choices: [
      { text: '和苏糖远远等着，让他自己排', target: 'c2_n15', effects: [{ stat: 'bestie', delta: 2 }] },
      { text: '多打了一份，假装不经意塞给他', target: 'c2_n15', effects: [{ stat: 'affection', delta: 3 }, { stat: 'courage', delta: 2 }, { flag: 'extra_tray', value: true }] },
      { text: '排到他身后，小声说：“要、要一份糖醋排骨吗？我帮你打。”', target: 'c2_n15', effects: [{ stat: 'affection', delta: 4 }, { stat: 'courage', delta: 3 }] },
      { text: '把自己那份糖醋排骨夹给他：“我不太饿。”（其实肚子叫了一声）', target: 'c2_n14_induced', effects: [{ stat: 'affection', delta: -2 }, { stat: 'bestie', delta: 1 }], decoy: true }
    ]
  },

  /* 60-放学一起走(CP12) */
  c2_n15: {
    id: 'c2_n15', chapterId: 'ch02', bg: 'assets/img/round4/16-放学一起走-横.webp',
    lines: [
      { who: 'narrator', text: '放学。校门口的人流里，两个校服肩并肩走在一起，莫名毫无违和感。' },
      { who: 'hero', text: '“笔记看完了？——化学那章，我借你抄的时候就在想，你上课到底在干嘛。”' },
      { who: 'heroine', text: '他、他主动搭话了！接住，阮栀，接住啊！' }
    ],
    choices: [
      { text: '和他边走边聊笔记，走到岔路才道别', target: 'c2_n16', effects: [{ stat: 'affection', delta: 4 }, { stat: 'courage', delta: 2 }] },
      {
        text: '鼓起勇气：“下周那家新奶茶店……一起去？我请客。”',
        target: 'c2_n16',
        requirements: [{ stat: 'bestie', op: '>=', value: 20 }],
        unavailableText: '需要 与苏糖的默契 ≥ 20（她给你攒的底气）',
        effects: [{ stat: 'affection', delta: 5 }, { stat: 'bestie', delta: 4 }, { stat: 'courage', delta: 4 }, { flag: 'invited_ta', value: true }]
      },
      { text: '在岔路口乖乖道别，目送他走', target: 'c2_n16', effects: [{ stat: 'affection', delta: 1 }] }
    ]
  },

  /* 章末钩子(88-人物-男主微笑表情 作为人物卡立绘;Codex审#5) */
  c2_n16: {
    id: 'c2_n16', chapterId: 'ch02', bg: 'assets/img/round4/17-草稿纸火烧云-横.webp', type: 'chapterEnd',
    lines: [
      { who: 'narrator', text: '晚上，阮栀打开书包整理明天要交的作业，一张不属于她的草稿纸忽然滑了出来——上面画着半朵火烧云，旁边还有两个很小的字：阮栀。' },
      { who: 'narrator', text: '她一下捂住嘴，愣愣地看着那半朵笔触生疏的云。' },
      { who: 'narrator', text: '云像是照着什么东西描的。旁边那两个字很小，却一笔一画写得极认真。' },
      { who: 'heroine', text: '他什么时候……把我写进了草稿纸的角上。' }
    ],
    hookText: '半朵火烧云，两个很小的字。而下周就是运动会——听说，裴洲一口气报了三项。',
    next: 'c3_n01',
    nextLabel: '进入第三章 · 运动会'
  },

  /* R4 诱导选项反应:c2_n14 */
  c2_n14_induced: {
    id: 'c2_n14_induced', chapterId: 'ch02', bg: 'assets/img/round4/15-食堂排队-横.webp',
    lines: [
      { who: 'hero', text: '“你先吃。排队这么久打来的，别拿来哄我。”' }
    ],
    next: 'c2_n15'
  }
});
