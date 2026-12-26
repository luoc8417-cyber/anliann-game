/* ============================================================
 * 第三章 · 运动会(报名项目四路分支;男主朋友顾野支线开启)
 * 选择点 8 个(CP1 赛前 / CP2 报名四路大岔路 / CP3 各路线内 /
 *  CP4 限时·创可贴瞬间 / CP5 看台顾野 / CP6 下午 / CP7 颁奖挂钩坠线索 /
 *  CP8 天台)
 * 限时选择 1 个: CP4 他蹲下来贴创可贴的瞬间(10秒,超时走"僵住"分支)
 * 用图: 46操场 / 16开幕式 / 61跳远 / 17接力 / 62啦啦队 / 54递水毛巾 /
 *       63创可贴 / 19看台(立绘42顾野) / 04运动会下午(立绘40男主运动服) /
 *       18颁奖 / 49天台黄昏 / 37章末卡(女主校服立绘)
 * ============================================================ */
window.addNodes({

  /* 46-纯场景-操场(CP1) */
  c3_n01: {
    id: 'c3_n01', chapterId: 'ch03', bg: 'assets/img/round6/r6-ch03-playground-prep-landscape.webp',
    amb: 'playground',
    lines: [
      { who: 'narrator', text: '运动会前一天，操场已经挂起彩条和彩旗，空气里全是兴奋的味道。' },
      { who: 'narrator', text: '阮栀被苏糖拉来帮忙布置。广播里循环试音，彩色的三角旗在绳上被风吹得轻轻晃。' },
      { who: 'bestie', text: '“明天你报项目了没？跳远？接力？还是来看台嗑瓜子？”' }
    ],
    choices: [
      { text: '帮忙把彩条和横幅挂整齐', target: 'c3_n02', effects: [{ stat: 'courage', delta: 3 }] },
      { text: '陪苏糖逛后勤桌，顺便打听报名规则', target: 'c3_n02', effects: [{ stat: 'bestie', delta: 4 }] }
    ]
  },

  /* 16-运动会开幕式(CP2 四路大岔路) */
  c3_n02: {
    id: 'c3_n02', chapterId: 'ch03', bg: 'assets/img/round4/05-开幕式入场-横.webp',
    amb: 'playground',
    lines: [
      { who: 'narrator', text: '开幕式。彩旗、口号、各班方阵走过主席台。阮栀站在班级队伍里，手心有点出汗。' },
      { who: 'narrator', text: '报名截止就在今天中午。广播念着项目名单：跳远、接力、啦啦队、后勤组……' },
      { who: 'heroine', text: '报什么好呢……报跳远的话，明天就要上沙坑了。' },
      { who: 'narrator', text: '人群里，裴洲被几个男生簇拥着——他明天有单项，听说是年级第一的种子。' }
    ],
    choices: [
      { text: '报【4×100接力】——和全班一起冲', target: 'c3_rr1', effects: [{ stat: 'courage', delta: 4 }, { flag: 'signed_relay', value: true }] },
      { text: '报【啦啦队】——在看台上喊到嗓子哑', target: 'c3_rc1', effects: [{ stat: 'bestie', delta: 4 }, { flag: 'signed_cheer', value: true }] },
      { text: '报【后勤组】——递水、拿毛巾、管药品箱', target: 'c3_rs1', effects: [{ stat: 'courage', delta: 2 }, { stat: 'bestie', delta: 2 }, { flag: 'signed_support', value: true }] },
      { text: '报【跳远】——靠自己跳一次', target: 'c3_rj1', effects: [{ stat: 'courage', delta: 6 }, { flag: 'signed_jump', value: true }] }
    ]
  },

  /* ---- 路线一:跳远(61) ---- */
  c3_rj1: {
    id: 'c3_rj1', chapterId: 'ch03', bg: 'assets/img/round4/04-跳远报名犹豫-横.webp',
    amb: 'playground',
    lines: [
      { who: 'narrator', text: '跳远检录处。阮栀站在起跳线后面，腿有点发软。沙坑边的加油声一浪一浪。' },
      { who: 'narrator', text: '前两跳都不理想。第三跳之前，广播念到了名字：高一（3）班，阮栀。' }
    ],
    choices: [
      { text: '稳住动作，安全完成就好', target: 'c3_rj2', effects: [{ stat: 'courage', delta: 1 }] },
      { text: '深呼吸，拼全力跳出去', target: 'c3_rj2', effects: [{ stat: 'courage', delta: 6 }, { flag: 'jumped_hard', value: true }] }
    ]
  },
  c3_rj2: {
    id: 'c3_rj2', chapterId: 'ch03', bg: 'assets/img/round4/12-跳远比赛-横.webp',
    amb: 'playground', cheer: true,
    enterEffects: [{ stat: 'affection', delta: 3 }],
    lines: [
      { who: 'narrator', text: '踏板、腾空、落地——沙坑溅起一片沙。成绩牌翻过来：第三。' },
      { who: 'narrator', text: '看台上有节奏地响起了掌声。她抬头，只看见一个人站在班级加油牌后面，朝她竖了下大拇指。' },
      { who: 'heroine', text: '他看见我了……！' }
    ],
    next: 'c3_n06'
  },

  /* ---- 路线二:接力(17) ---- */
  c3_rr1: {
    id: 'c3_rr1', chapterId: 'ch03', bg: 'assets/img/17.webp',
    amb: 'playground',
    lines: [
      { who: 'narrator', text: '接力队训练。阮栀被分到最后一棒——“你跑得稳，压轴合适。”体育委员这么说。' },
      { who: 'narrator', text: '交接棒练习反反复复，她的手心全是汗。裴洲在隔壁道次练他的单项，休息时朝这边看了一眼。' }
    ],
    choices: [
      { text: '跟隔壁道的人搭话： “你们道次风大，顺风吧？”', target: 'c3_rr2', effects: [{ stat: 'affection', delta: 3 }, { stat: 'courage', delta: 2 }] },
      { text: '加练： “再来十次，练到不掉棒为止。”', target: 'c3_rr2', effects: [{ stat: 'courage', delta: 5 }] }
    ]
  },
  c3_rr2: {
    id: 'c3_rr2', chapterId: 'ch03', choices: [
    { text: '“好，我会去终点等你。”（努力把声音放稳）', target: 'c3_rr3', effects: [{ stat: 'affection', delta: 4 }, { stat: 'courage', delta: 3 }] },
    { text: '“你先跑完再说。”（把目光移开，假装在看赛道）', target: 'c3_rr3', effects: [{ stat: 'courage', delta: 1 }] },
    { text: '（看着他跑远，话到嘴边又咽回去）', target: 'c3_rr3', effects: [{ stat: 'courage', delta: -1 }], timer: { sec: 20, timeoutTarget: 'c3_rr2t', effects: [{ stat: 'courage', delta: -2 }] } }
  ], bg: 'assets/img/round6/r6-ch03-relay-ruanzhi-landscape.webp',
    enterEffects: [{ stat: 'affection', delta: 3 }],
    amb: 'playground', cheer: true, voiceOnLine: [{ line: 2, file: 'voice-ch3-1' }],
    lines: [
      { who: 'narrator', text: '正式比赛。第三棒被超了半条道，到阮栀手里时，班级还落后两个身位。' },
      { who: 'narrator', text: '她听见看台上全班在喊她的名字，也听见另一个声音，比谁都响——' },
      { who: 'hero', text: '加油！最后一圈了！阮栀，我在终点等你！' }
    ],
    next: 'c3_rr3'
  },
  /* 冲线后节点(语音 voice-ch3-2 对应段落;同段变体共用17图) */
  c3_rr3: {
    id: 'c3_rr3', chapterId: 'ch03', bg: 'assets/img/round6/r6-ch03-relay-ruanzhi-landscape.webp',
    amb: 'playground', voiceOnLine: [{ line: 1, file: 'voice-ch3-2' }],
    lines: [
      { who: 'narrator', text: '接过这一棒，她攥紧接力棒向前冲去。班级第二——差一点点，但没有一个人停下来。' },
      { who: 'heroine', text: '我……我跑到了！你看见了吗，我真的跑到了！' }
    ],
    next: 'c3_n06'
  },

  /* ---- 路线三:啦啦队(62) ---- */
  c3_rc1: {
    id: 'c3_rc1', chapterId: 'ch03', bg: 'assets/img/round4/02-苏糖怂恿啦啦队-横.webp',
    amb: 'playground',
    lines: [
      { who: 'narrator', text: '啦啦队集合。苏糖把一个小铃铛塞给她：“摇！声音大点！气势这块就交给你了。”' },
      { who: 'narrator', text: '第一轮预赛开始，看台上加油声震天。阮栀捏着铃铛，心跳比铃铛还快。' }
    ],
    choices: [
      { text: '小声摇铃铛，给自己人加油', target: 'c3_rc2', effects: [{ stat: 'bestie', delta: 2 }] },
      { text: '放开嗓子，领喊“高一三班，一马当先！”', target: 'c3_rc2', effects: [{ stat: 'courage', delta: 5 }, { stat: 'bestie', delta: 3 }] }
    ]
  },
  c3_rc2: {
    id: 'c3_rc2', chapterId: 'ch03', bg: 'assets/img/round4/07-啦啦队加油-横.webp',
    amb: 'playground',
    enterEffects: [{ stat: 'affection', delta: 3 }],
    lines: [
      { who: 'narrator', text: '男子单项预赛。广播念到“裴洲”时，全班的尖叫差点把彩条掀翻。' },
      { who: 'narrator', text: '阮栀的加油声哑了半截——她只顾着看赛道上那个蓝白色的背影，第一，毫无悬念。' },
      { who: 'bestie', text: '“喂，你喊的不是口号，是名字。”苏糖笑得贼兮兮。' }
    ],
    next: 'c3_n06'
  },

  /* ---- 路线四:后勤组(54) ---- */
  c3_rs1: {
    id: 'c3_rs1', chapterId: 'ch03', bg: 'assets/img/round4/03-后勤名单-横.webp',
    amb: 'playground',
    lines: [
      { who: 'narrator', text: '后勤组。水桶、毛巾、药品箱，阮栀抱着一摞毛巾跟着苏糖跑上跑下。' },
      { who: 'narrator', text: '第一场比赛结束，运动员们涌向后勤桌。递水还是递毛巾，先给谁，是个大学问。' }
    ],
    choices: [
      { text: '先给累着的苏糖递毛巾', target: 'c3_rs2', effects: [{ stat: 'bestie', delta: 4 }] },
      { text: '先把水递给裴洲那桌', target: 'c3_rs2', effects: [{ stat: 'affection', delta: 4 }] }
    ]
  },
  c3_rs2: {
    id: 'c3_rs2', chapterId: 'ch03', bg: 'assets/img/round4/11-递水毛巾-横.webp',
    amb: 'playground',
    enterEffects: [{ stat: 'affection', delta: 2 }],
    lines: [
      { who: 'narrator', text: '忙碌间隙，阮栀靠在栏杆上喘气。赛道那边，裴洲做完拉伸，和队友说笑着喝水。' },
      { who: 'narrator', text: '他忽然朝后勤桌这边看了一眼，隔着半个操场，正好撞上她的目光。' },
      { who: 'heroine', text: '看、看我干嘛……我脸上有毛巾屑吗。' }
    ],
    next: 'c3_n06'
  },

  /* 63-受伤贴创可贴(CP4 限时10秒) */
  c3_n06: {
    id: 'c3_n06', chapterId: 'ch03', voiceOnLine: [{ line: 2, file: 'r4-c3_n06-L2', trialOnly: true }], bg: 'assets/img/round4/13-受伤创可贴-横.webp',
    amb: 'playground', heart: true,
    lines: [
      { who: 'narrator', text: '下午，乱哄哄的检录处。阮栀帮同学搬垫子，膝盖磕在台阶棱上，擦破了一大块皮。' },
      { who: 'narrator', text: '裴洲不知道什么时候蹲在她面前，手里拿着药品箱里的创可贴，眉头皱着，比她还疼的样子。' },
      { who: 'hero', text: '“别动。”他的声音很低，“下午还有项目？还能跑吗？”' }
    ],
    choices: [
      { text: '乖乖伸着膝盖，小声道谢', target: 'c3_n07',
        effects: [{ stat: 'affection', delta: 4 }, { stat: 'courage', delta: 2 }],
         },
      { text: '开玩笑转移疼： “轻点啊，这可是限量版的。”', target: 'c3_n07',
        effects: [{ stat: 'affection', delta: 3 }, { stat: 'courage', delta: 4 }] },
      {
        text: '“贴歪啦——重贴。这次要看着我的眼睛贴。”',
        target: 'c3_n07',
        requirements: [{ stat: 'courage', op: '>=', value: 35 }],
        unavailableText: '需要 勇气值 ≥ 35（这话太大胆，现在的她还说不圆）',
        effects: [{ stat: 'affection', delta: 6 }, { stat: 'courage', delta: 4 }, { flag: 'flirty_bandaid', value: true }]
      }, { text: '（张了张嘴，什么也没说出来）', target: 'c3_n06t', effects: [{ stat: 'courage', delta: -2 }] }
    ]
  },
  c3_n06t: {
    id: 'c3_n06t', chapterId: 'ch03', bg: 'assets/img/round4/13-受伤创可贴-横.webp',
    amb: 'playground',
    lines: [
      { who: 'narrator', text: '她张了张嘴，什么都没说出来。膝盖疼，心跳更疼。' },
      { who: 'narrator', text: '裴洲也不催，慢条斯理把创可贴贴好，才站起来：“——走了。晚上风凉。”' },
      { who: 'heroine', text: '我刚才…像在发呆吗。完了完了。' }
    ],
    next: 'c3_n07'
  },

  /* 19-看台欢呼(CP5 顾野登场;立绘42男主朋友) */
  c3_n07: {
    id: 'c3_n07', chapterId: 'ch03', bg: 'assets/img/round4/14-看台休息-横.webp',
    amb: 'playground',
    lines: [
      { who: 'narrator', text: '傍晚，看台的人潮散了一半。阮栀和同学们坐在台阶上分橘子，脚边搁着明天要还的毛巾。' },
      { who: 'narrator', text: '“哎。”坐在另一侧的顾野忽然拖长声音凑近，笑得像只狐狸，' },
      { who: 'sidechar', text: '“你就是阮栀？挂坠那个。”他歪头，“我是顾野，裴洲的国中同学、损友、以及知情者。”' },
      { who: 'sidechar', text: '“他那个人，面冷。裴洲初中那会儿，为了接近一个人，故意把一枚挂坠的环扣弄裂了。后来他一直没敢说全。所以那天看见你在路边翻……啧。”' }
    ],
    choices: [
      { text: '小声问：“他……是个什么样的人？”', target: 'c3_n08', effects: [{ stat: 'sidechar', delta: 6 }, { flag: 'asked_about_him', value: true }] },
      { text: '反将一军：“知情者？知情什么？”', target: 'c3_n08', effects: [{ stat: 'courage', delta: 4 }, { stat: 'sidechar', delta: 3 }] },
      { text: '脸涨红：“你、你们男生都这么大声说话吗……”', target: 'c3_n08', effects: [{ stat: 'affection', delta: 2 }] },
      { text: '“你替他把话说完吧。”（把顾野当成裴洲的传声筒）', target: 'c3_n07_induced', effects: [{ stat: 'sidechar', delta: -2 }, { stat: 'courage', delta: -1 }], decoy: true }
    ]
  },

  /* 04-运动会下午全景(CP6;立绘40男主运动服) */
  c3_n08: {
    id: 'c3_n08', chapterId: 'ch03', bg: 'assets/img/round4/06-看台找人-横.webp',
    amb: 'playground',
    lines: [
      { who: 'narrator', text: '运动会最后一天。检录、跑道、沙坑、看台，整个校园都在沸腾。' },
      { who: 'narrator', text: '裴洲的单项决赛安排在最后一场。他做热身的时候，远处的看台上，班级加油牌摇成一片。' }
    ],
    choices: [
      { text: '鬼使神差往跑道边走了两步，站在裁判线附近', target: 'c3_n09', effects: [{ stat: 'affection', delta: 3 }, { flag: 'wandered', value: true }] },
      { text: '留在看台，把嗓子喊哑', target: 'c3_n09', effects: [{ stat: 'courage', delta: 3 }] },
      { text: '溜去后勤桌陪苏糖，给她留半包饼干', target: 'c3_n09', effects: [{ stat: 'bestie', delta: 3 }] }
    ]
  },

  /* 18-运动会颁奖(CP7 挂坠线索) */
  c3_n09: {
    id: 'c3_n09', chapterId: 'ch03', bg: 'assets/img/round4/15-颁奖对视-横.webp',
    amb: 'playground',
    lines: [
      { who: 'narrator', text: '颁奖。班级总分第二，裴洲的单项金牌毫无悬念。领奖台上，他一手插在口袋里，胸前的金牌随着动作轻轻晃着，视线却往下扫——正好落在看台的阮栀身上。' },
      { who: 'narrator', text: '散场时顾野凑过来，忽然没头没尾地说：' },
      { who: 'sidechar', text: '“对了。那枚挂坠——你知不知道背面有刻字？裴洲盯着看了很久，跟看自己家传家宝似的。”' }
    ],
    choices: [
      { text: '追问：“什么意思？他怎么会有共鸣？”', target: 'c3_n10', effects: [{ stat: 'sidechar', delta: 4 }, { flag: 'pendant_clue', value: true }] },
      { text: '岔开话题，聊明天还毛巾的事', target: 'c3_n10', effects: [{ stat: 'courage', delta: 1 }] },
      {
        text: '“他的挂坠……长什么样？”',
        target: 'c3_n10',
        requireFlag: { asked_about_him: true },
        unavailableText: '需要先在看台和顾野聊起过“他是什么样的人”',
        effects: [{ stat: 'sidechar', delta: 5 }, { flag: 'pendant_clue2', value: true }, { flag: 'pendant_clue', value: true }]
      }
    ]
  },

  /* 49-天台黄昏(CP8) */
  c3_n10: {
    id: 'c3_n10', chapterId: 'ch03', bg: 'assets/img/round4/16-散场回头钩子-横.webp',
    lines: [
      { who: 'narrator', text: '傍晚，运动会散场。操场边的彩旗还没收，晚霞又烧起来了，和捡到挂坠那天一模一样的颜色。' },
      { who: 'heroine', text: '运动会结束了。她回头望了一眼——裴洲也正望过来。明天……明天就要恢复正常了。' },
      { who: 'narrator', text: '她摸了摸书包上的挂坠，又想起草稿纸角上那半朵生疏的云。' }
    ],
    choices: [
      { text: '对着晚霞发了一会儿呆，把想说的话都咽回去', target: 'c3_n11', effects: [{ stat: 'courage', delta: -1 }, { flag: 'swallowed_words', value: true }] },
      { text: '翻开手机，给“裴洲”发了一条：谢谢今天的金牌，还有创可贴', target: 'c3_n11', effects: [{ stat: 'affection', delta: 3 }, { stat: 'courage', delta: 3 }, { flag: 'sent_thanks', value: true }] },
      { text: '给苏糖发消息：明天奶茶店，我请', target: 'c3_n11', effects: [{ stat: 'bestie', delta: 4 }] }
    ]
  },

  /* 章末钩子(37-立绘-女主校服 作为人物卡立绘;Codex审#5) */
  c3_n11: {
    id: 'c3_n11', chapterId: 'ch03', bg: 'assets/img/round4/04-成绩公布失落-横.webp', type: 'chapterEnd',
    lines: [
      { who: 'narrator', text: '运动会散场后的第二天，期中考试成绩单下发了。' },
      { who: 'narrator', text: '阮栀盯着成绩单上自己的化学分数，离及格线，差一点点。' },
      { who: 'narrator', text: '而年级第一的那一栏，写着“裴洲”——就是那个，笔记借给她、草稿纸角上画着她名字的人。' }
    ],
    hookText: '成绩单、补习、还有雨天的屋檐——',
    next: 'c4_n01',
    nextLabel: '进入第四章 · 期中与补习'
  },

  /* R4 诱导选项反应:c3_n07 */
  c3_n07_induced: {
    id: 'c3_n07_induced', chapterId: 'ch03', bg: 'assets/img/round4/14-看台休息-横.webp', amb: 'playground',
    lines: [
      { who: 'sidechar', text: '顾野把笑收了收：“这句还是该让他自己说。”' }
    ],
    next: 'c3_n08'
  }
,
  /* 终点等他·超时犹豫节点(最终整合包倒计时提案;沿用接力线画面) */
  c3_rr2t: {
    id: 'c3_rr2t', chapterId: 'ch03', bg: 'assets/img/round6/r6-ch03-relay-ruanzhi-landscape.webp', amb: 'playground',
    lines: [
      { who: 'narrator', text: '她张了张嘴，最后只把那句“我会等你”留在了心里。' }
    ],
    next: 'c3_rr3'
  }});
