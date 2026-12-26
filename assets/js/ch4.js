/* ============================================================
 * 第四章 · 期中与补习(成绩分支影响勇气值;雨天共伞名场面)
 * 选择点 11 个(CP1 错题本 / CP2 考前鼓励 / CP3 考场心态 / CP4 成绩单分支 /
 *  CP5 图书馆 / CP6 要不要接受补习 / CP7 补习桌灯 / CP8 屋檐躲雨 /
 *  CP9 限时·共伞 / CP10 补习后夜路 / CP11 雨后彩虹)
 * 限时选择 1 个: CP9 雨天共伞(10秒,超时走"隔一个肩膀的距离"分支)
 * 用图: 64错题本 / 65考试前鼓励 / 20期中考场 / 22成绩单 / 47纯场景图书馆 /
 *       06图书馆借笔记 / 21补习桌灯 / 55屋檐躲雨 / 07雨天共伞 / 66补习后夜路 /
 *       23雨后彩虹 / 38章末人物卡(立绘-女主日常)
 * ============================================================ */
window.addNodes({

  /* 64-错题本(CP1) */
  c4_n01: {
    id: 'c4_n01', chapterId: 'ch04', bg: 'assets/img/round4/06-错题本递来-横.webp',
    amb: 'classroom',
    lines: [
      { who: 'narrator', text: '期中考前最后一个自习课。阮栀对着一整本错题发呆——化学、数学，红叉叉爬满了页脚。' },
      { who: 'narrator', text: '前座忽然把一本工整的笔记本推了过来。封面上写着三个字：错题本。' },
      { who: 'hero', text: '“借你。我高一上学期的，同款红笔同款错题，应该……有共通之处。”' },
      { who: 'heroine', text: '他怎么知道我需要这个？！' }
    ],
    choices: [
      { text: '“谢谢……！”双手接过来，认真道谢', target: 'c4_n02', effects: [{ stat: 'affection', delta: 3 }] },
      { text: '翻开第一页——发现自己错的题，他全错过一遍', target: 'c4_n02', effects: [{ stat: 'affection', delta: 4 }, { stat: 'courage', delta: 2 }] },
      { text: '小声问：“你……也化学很差吗？”', target: 'c4_n02', effects: [{ stat: 'courage', delta: 3 }, { flag: 'admitted_weak', value: true }] }
    ]
  },

  /* 65-考试前鼓励(CP2) */
  c4_n02: {
    id: 'c4_n02', chapterId: 'ch04', bg: 'assets/img/round4/01-考场前深呼吸-横.webp',
    lines: [
      { who: 'narrator', text: '期中考当天早晨，考场外的走廊人声嗡嗡。阮栀站在教室门口，手指把笔袋的拉链捏得发紧。' },
      { who: 'bestie', text: '“深呼吸！阮栀！你可以的！”苏糖在她身后比了个加油的手势，又扭头冲班级方向喊，“裴洲——也加油啊！”' },
      { who: 'narrator', text: '喊完，苏糖坏笑着眨眨眼，把加油的手势又举高了些。阮栀被她逗得耳根发热。' }
    ],
    choices: [
      { text: '深吸一口气，昂首走进考场', target: 'c4_n03', effects: [{ stat: 'courage', delta: 5 }] },
      { text: '小声说：“……谢谢。”对苏糖，也对前座', target: 'c4_n03', effects: [{ stat: 'courage', delta: 3 }, { stat: 'affection', delta: 2 }] },
      { text: '回瞪苏糖一眼，耳朵更红了', target: 'c4_n03', effects: [{ stat: 'bestie', delta: 3 }, { stat: 'affection', delta: 2 }] }
    ]
  },

  /* 20-期中考场(CP3) */
  c4_n03: {
    id: 'c4_n03', chapterId: 'ch04', bg: 'assets/img/round4/03-考场卡题-横.webp',
    amb: 'classroom',
    lines: [
      { who: 'narrator', text: '考场里只剩笔尖划过试卷的声音。阮栀做到化学大题，思路卡住了。' },
      { who: 'narrator', text: '草稿纸上的公式写了一半，橡皮擦出的碎屑堆成一撮。交卷铃还有二十分钟。' }
    ],
    choices: [
      { text: '偷瞄前座翻卷子的节奏，稳住自己的速度', target: 'c4_n04', effects: [{ stat: 'affection', delta: 3 }] },
      { text: '跳过，先把会做的题全部检查一遍', target: 'c4_n04', effects: [{ stat: 'courage', delta: 3 }, { flag: 'exam_smart', value: true }] },
      { text: '死磕那道大题，不到终点不罢休', target: 'c4_n04', effects: [{ stat: 'courage', delta: 5 }, { flag: 'exam_stubborn', value: true }] }
    ]
  },

  /* 22-成绩单(CP4 成绩分支→影响勇气) */
  c4_n04: {
    id: 'c4_n04', chapterId: 'ch04', bg: 'assets/img/round4/04-成绩公布失落-横.webp',
    lines: [
      { who: 'narrator', text: '一周后，成绩单下发。阮栀的名字排在中间——总分进步了，但化学，离及格线只差一分。' },
      { who: 'narrator', text: '更气人的是年级榜最顶端：“裴洲 总分 年级第一”。' },
      { who: 'heroine', text: '一分……就差一分。要是暑假肯花在他身上多请教几次……' }
    ],
    choices: [
      { text: '盯着“化学59”发呆，越看越懊恼', target: 'c4_n04a', effects: [{ stat: 'courage', delta: -2 }, { flag: 'grade_panic', value: true }] },
      { text: '冷静下来：列一份错题攻坚计划', target: 'c4_n04b', effects: [{ stat: 'courage', delta: 6 }, { flag: 'grade_plan', value: true }] },
      { text: '把他的总分抄在计划本第一页：目标不是追上，是靠近', target: 'c4_n04c', effects: [{ stat: 'affection', delta: 4 }, { stat: 'courage', delta: 3 }, { flag: 'grade_inspired', value: true }] }
    ]
  },
  /* 成绩分支结果节点(同段变体,22成绩单) */
  c4_n04a: {
    id: 'c4_n04a', chapterId: 'ch04', bg: 'assets/img/round4/05-成绩单前忍泪-横.webp',
    lines: [
      { who: 'narrator', text: '那张成绩单被她看出了两个洞。懊恼像潮水，一阵一阵地涌。' },
      { who: 'heroine', text: '为什么偏偏是化学……为什么就差一分……' },
      { who: 'narrator', text: '不知道过了多久，前桌轻轻敲了敲她的桌角：“哎，发什么呆，饭要凉了。”她回过神来，把成绩单折好，塞进了口袋最深处。' }
    ],
    next: 'c4_n05'
  },
  c4_n04b: {
    id: 'c4_n04b', chapterId: 'ch04', bg: 'assets/img/round4/04-成绩公布失落-横.webp',
    lines: [
      { who: 'narrator', text: '深吸一口气，她翻到草稿纸背面，一笔一划列起了计划：每天半小时化学，错题本红改蓝，周末找老师答疑。' },
      { who: 'heroine', text: '差一分，就是一层窗户纸。捅破它就行。' },
      { who: 'narrator', text: '列完计划，心里那块石头忽然轻了一半。原来怕的从来不是分数，是“不知道怎么办”。' }
    ],
    next: 'c4_n05'
  },
  c4_n04c: {
    id: 'c4_n04c', chapterId: 'ch04', bg: 'assets/img/round4/04-成绩公布失落-横.webp',
    lines: [
      { who: 'narrator', text: '她在计划本第一页写下“裴洲 总分 年级第一”，又在下面写了一行小字：目标不是追上他，是靠近他——包括他的分数。' },
      { who: 'heroine', text: '他初中化学也考过59……他也这样一页一页赶上来过的。' },
      { who: 'narrator', text: '笔尖停在纸上，心跳稳稳地落回了鼓点。' }
    ],
    next: 'c4_n05'
  },

  /* 47-纯场景-图书馆(过场) */
  c4_n05: {
    id: 'c4_n05', chapterId: 'ch04', bg: 'assets/img/47.webp',
    lines: [
      { who: 'narrator', text: '放学后，图书馆。夕阳从百叶窗栅格进来，把书桌切成一条一条的光。' },
      { who: 'narrator', text: '阮栀正对着错题本发愁，一道影子罩住了桌面。' },
      { who: 'hero', text: '“化学59？巧了，我高一也考过59。那时候我想办法——”' }
    ],
    next: 'c4_n06'
  },

  /* 06-图书馆借笔记(CP6 要不要接受补习) */
  c4_n06: {
    id: 'c4_n06', chapterId: 'ch04', bg: 'assets/img/round4/07-放学别走补习-横.webp',
    lines: [
      { who: 'hero', text: '“——后来我找了个错题互助小组。每天半小时，专攻最弱的那一科。”' },
      { who: 'hero', text: '“你我有共同目标。要不要……也算一个？就我们两个，每天半小时。”' },
      { who: 'heroine', text: '每天、半小时、和他。这三个词排列在一起，心跳有点超速。' }
    ],
    choices: [
      { text: '（“……嗯。谢谢你。”声音小得像蚊子）', target: 'c4_n07', effects: [{ stat: 'affection', delta: 3 }, { flag: 'tutor_agreed', value: true }] },
      { text: '犹豫：“我、我成绩这么差，会不会拖你后腿？”', target: 'c4_n07', effects: [{ stat: 'affection', delta: 2 }, { stat: 'courage', delta: 1 }, { flag: 'tutor_agreed', value: true }, { flag: 'self_doubt', value: true }] },
      { text: '“好！约法三章，迟到的人请奶茶！”', target: 'c4_n07', effects: [{ stat: 'courage', delta: 6 }, { stat: 'affection', delta: 4 }, { flag: 'tutor_agreed', value: true }] }
    ]
  },

  /* 21-补习桌灯(CP7) */
  c4_n07: {
    id: 'c4_n07', chapterId: 'ch04', bg: 'assets/img/round4/08-补习桌灯-横.webp',
    voiceOnLine: [{ line: 1, file: 'voice-ch4-1' }],
    lines: [
      { who: 'narrator', text: '补习第三天。台灯的光圈里，两本错题本摊在一起，红笔偶尔碰响桌面。' },
      { who: 'hero', text: '这道题不难，慢慢来。阮栀，你其实很聪明。' }
    ],
    choices: [
      { text: '默默把同类型题又刷了十道', target: 'c4_n08', effects: [{ stat: 'courage', delta: 3 }, { flag: 'grind_hard', value: true }] },
      { text: '“嗯。所以这次，我不想再摔同一个坑了。”', target: 'c4_n08', effects: [{ stat: 'courage', delta: 4 }] },
      { text: '撒娇式反击：“嫌我笨就直说！”', target: 'c4_n08', effects: [{ stat: 'affection', delta: 4 }, { stat: 'courage', delta: 2 }] }
    ]
  },

  /* 55-屋檐躲雨(CP8) */
  c4_n08: {
    id: 'c4_n08', chapterId: 'ch04', bg: 'assets/img/round4/12-屋檐躲雨-横.webp',
    amb: 'rain',
    lines: [
      { who: 'narrator', text: '补习结束，雨下得正急。阮栀被困在校外小店的屋檐下，抱着书包不知所措。' },
      { who: 'narrator', text: '身旁，裴洲把湿发往后拨了拨，黑伞收靠在墙边。他看着她，像是早就猜到了——“你没带伞。”' },
      { who: 'hero', text: '“……我就知道。”他伸手拿起靠在墙边的伞，“顺路，一起走？”' }
    ],
    choices: [
      { text: '“被你猜中了。……怎么办呀？”', target: 'c4_n09', effects: [{ stat: 'affection', delta: 3 }, { stat: 'courage', delta: 2 }] },
      { text: '假装翻书包，其实偷偷查天气预报', target: 'c4_n09', effects: [{ stat: 'courage', delta: 1 }] },
      { text: '“要不——你先回？我家近，跑两步就到。”', target: 'c4_n09', effects: [{ stat: 'courage', delta: 3 }, { flag: 'offered_to_run', value: true }] },
      { text: '“我等雨小一点再走，你先回吧。”（把今天同行的话头轻轻揭过）', target: 'c4_n08_induced', effects: [{ stat: 'affection', delta: -2 }, { stat: 'courage', delta: 1 }], decoy: true }
    ]
  },

  /* 07-雨天共伞(CP9 限时10秒·名场面) */
  c4_n09: {
    id: 'c4_n09', chapterId: 'ch04', voiceOnLine: [{ line: 1, file: 'r4-c4_n09-L1', trialOnly: true }], bg: 'assets/img/round4/11-雨天共伞-横.webp',
    amb: 'rain', heart: true,
    lines: [
      { who: 'narrator', text: '伞“啪”地撑开，两人身后是哗啦啦的雨。他往她这边侧了侧伞，又不动了。' },
      { who: 'hero', text: '“伞不大。往我这边靠靠，或者——”他顿了顿，“扶住伞柄，重心稳。”' },
      { who: 'heroine', text: '扶伞柄、靠过去、或者……什么都别说。三秒钟，选！' }
    ],
    choices: [
      { text: '什么也不做，规规矩矩走直', target: 'c4_n10', effects: [{ stat: 'affection', delta: 1 }] },
      { text: '把伞往他那边推：“你呢？半边肩膀都湿了。”', target: 'c4_n10', effects: [{ stat: 'affection', delta: 5 }, { stat: 'courage', delta: 3 }, { flag: 'umbrella_push', value: true }] },
      { text: '小声：“那……我扶伞柄，你扶我。”', target: 'c4_n10',
        effects: [{ stat: 'affection', delta: 6 }, { stat: 'courage', delta: 5 }, { flag: 'umbrella_close', value: true }],
         }, { text: '（张了张嘴，什么也没说出来）', target: 'c4_n09t', effects: [{ stat: 'courage', delta: -2 }] }
    ]
  },
  c4_n09t: {
    id: 'c4_n09t', chapterId: 'ch04', bg: 'assets/img/07.webp',
    amb: 'rain',
    lines: [
      { who: 'narrator', text: '她张了张嘴，什么都没说出来。雨声太大，大得她觉得自己像个哑巴。' },
      { who: 'narrator', text: '裴洲看了她一眼，轻轻叹了口气，把伞往两人中间挪了挪——伞是共了，肩膀却隔着一整个沉默。' },
      { who: 'hero', text: '“……淋点也行。感冒了，补习就要延期。”' },
      { who: 'heroine', text: '他是在关心我，还是在讲课业安排啊。完了，心跳得好吵。' }
    ],
    next: 'c4_n10'
  },

  /* 66-补习后夜路(CP10) */
  c4_n10: {
    id: 'c4_n10', chapterId: 'ch04', bg: 'assets/img/round4/14-补习后夜路-横.webp',
    lines: [
      { who: 'narrator', text: '雨停了。夜路两边的水洼映着路灯，一踩一个碎月亮。' },
      { who: 'narrator', text: '明天又是补习日。这条路，以后每天都要走。' },
      { who: 'heroine', text: '要说点什么吗？“明天见”好像太普通了……' }
    ],
    choices: [
      { text: '默默走完夜路，在岔路口挥手', target: 'c4_n11', effects: [{ stat: 'affection', delta: 1 }] },
      { text: '“明天见，裴洲。”郑重其事地道别', target: 'c4_n11', effects: [{ stat: 'affection', delta: 3 }, { stat: 'courage', delta: 2 }] },
      { text: '把口袋里的糖塞给他：“谢礼。奶茶太贵，这个刚好。”', target: 'c4_n11', effects: [{ stat: 'affection', delta: 4 }, { flag: 'gave_candy', value: true }] }
    ]
  },

  /* 23-雨后彩虹(CP11) */
  c4_n11: {
    id: 'c4_n11', chapterId: 'ch04', bg: 'assets/img/round4/13-雨后彩虹-横.webp',
    lines: [
      { who: 'narrator', text: '第二天傍晚，雨过天晴。操场边的篮球场上空挂起一道彩虹，几个同学仰头笑着起哄。' },
      { who: 'narrator', text: '阮栀的化学错题本，红叉已经一页一页地变成了蓝勾。刚发下来的小测，她及格了。' },
      { who: 'bestie', text: '“哇——彩虹！阮栀快拍下来！”苏糖举手指向天边，凑近时却忽然压低声音，“……你们俩，补习补出默契了呀。”' }
    ],
    choices: [
      { text: '“什么默契！就是、就是错题本而已！”（急否认）', target: 'c4_n12', effects: [{ stat: 'bestie', delta: 2 }, { stat: 'courage', delta: -1 }] },
      { text: '笑笑，没否认——耳朵红了', target: 'c4_n12', effects: [{ stat: 'bestie', delta: 4 }, { stat: 'affection', delta: 2 }] },
      { text: '“是呀。”大大方方承认', target: 'c4_n12', effects: [{ stat: 'courage', delta: 5 }, { stat: 'bestie', delta: 3 }, { flag: 'open_about_it', value: true }] }
    ]
  },

  /* 章末钩子(38-立绘-女主日常 人物卡) */
  c4_n12: {
    id: 'c4_n12', chapterId: 'ch04', bg: 'assets/img/round4/15-错题本里报名表钩子-横.webp', type: 'chapterEnd',
    lines: [
      { who: 'narrator', text: '夜里，阮栀在台灯下翻开错题本。一张彩色的社团招新传单从书页里滑了出来——文化节的宣传，不知什么时候被她夹了进去。' },
      { who: 'narrator', text: '文化节，也要来了。' },
      { who: 'heroine', text: '文化节……舞台？摊位？还是，站在人群里鼓掌的我。' }
    ],
    hookText: '社团招新、文化节排练、还有后台的聚光灯——第五章《社团与文化节》',
    next: 'c5_n01',
    nextLabel: '进入第五章 · 社团与文化节'
  },

  /* R4 诱导选项反应:c4_n08 */
  c4_n08_induced: {
    id: 'c4_n08_induced', chapterId: 'ch04', bg: 'assets/img/round4/12-屋檐躲雨-横.webp', amb: 'rain',
    lines: [
      { who: 'hero', text: '“那我也等。补习搭档淋病了，明天又要补课。”' }
    ],
    next: 'c4_n09'
  }
});
