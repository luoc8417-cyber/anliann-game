/* ============================================================
 * 第七章 · 告白季前夜(勇气值结算;隐藏支线"挂坠的来历"解锁条件判定)
 * 时间线: 开头一句跳过高二,进入高三告白季。
 * 选择点 8 个(CP1 闺蜜军师会 / CP2 选告白礼物 / CP3 礼物包装·附信犹豫 /
 *  CP4 写告白信 / CP5 镜子前练习 / CP6 限时·天台勇气结算 /
 *  CP7 挂坠来历(隐藏判定) / CP8 星空天台夜谈)
 * 限时选择 1 个: CP6 上不上天台(10秒,超时走"临阵退缩"分支)
 * 用图: 76闺蜜打气 / 75选告白礼物 / 32写告白信 / 33镜子前练习告白 /
 *       08天台晚霞 / 77挂坠来历揭晓 / 34星空天台 / 39章末人物卡(男主校服立绘)
 * 隐藏条件: flag pendant_secret_seen(第1章CP7辨认刻字)
 *         + flag pendant_clue(第3章颁奖顾野线索) → 解锁"挂坠的来历"
 * ============================================================ */
window.addNodes({

  /* 76-闺蜜打气(CP1) */
  c7_n01: {
    id: 'c7_n01', chapterId: 'ch07', bg: 'assets/img/round4/01-明天不想再错过-横.webp',
    amb: 'milkytea',
    lines: [
      { who: 'narrator', text: '高二，就这样悄悄过去了。高三——在没人察觉的时候，开了场。告白季，一年里最让人期待、又最让人发怵的时节。' },
      { who: 'narrator', text: '夜里，阮栀站在窗前，手机在掌心亮了起来。是苏糖打来的语音。' },
      { who: 'bestie', text: '“听好了，阮栀军师：第一，礼物；第二，信；第三，时机。三样齐了，再去天台——”' },
      { who: 'bestie', text: '“你去年欠我的那顿奶茶，就用好消息抵吧。”' }
    ],
    choices: [
      { text: '“军师费心。事成之后，奶茶管够。”（笑）', target: 'c7_n02', effects: [{ stat: 'bestie', delta: 5 }, { stat: 'courage', delta: 3 }] },
      { text: '“万一……我说万一，临阵退缩了呢？”（声音低下去）', target: 'c7_n02', effects: [{ stat: 'bestie', delta: 3 }, { flag: 'doubt_self', value: true }] },
      { text: '把错题本推过去：“先帮我看看，这句怎么措辞。”', target: 'c7_n02', effects: [{ stat: 'bestie', delta: 4 }, { stat: 'courage', delta: 2 }] }
    ]
  },

  /* 75-选告白礼物(CP2) */
  c7_n02: {
    id: 'c7_n02', chapterId: 'ch07', lineBg: { 2: 'assets/img/round4/07-选定礼物礼盒-横.webp' }, bg: 'assets/img/round4/06-选告白礼物犹豫-横.webp',
    lines: [
      { who: 'narrator', text: '周末，文具店的礼盒区。苏糖拿着一堆商品来回晃。' },
      { who: 'bestie', text: '“钢笔？俗。围巾？太早。——哎，你看那个，手工diy的云的套件，诶这不巧了嘛。”' },
      { who: 'heroine', text: '火烧云……挂坠上那朵云的形状，和这个套件，几乎一模一样。' }
    ],
    choices: [
      { text: '买一支和他同款的新环扣——“旧的配好了，新的接上”', target: 'c7_n03', effects: [{ stat: 'affection', delta: 4 }, { flag: 'gift_clasp', value: true }] },
      { text: '把预算全押在包装和信纸上，礼物本身从简', target: 'c7_n03', effects: [{ stat: 'courage', delta: 2 }, { flag: 'gift_paper', value: true }] },
      { text: '买那套“火烧云”手作套件，亲手做给他', target: 'c7_n03', effects: [{ stat: 'courage', delta: 6 }, { stat: 'affection', delta: 3 }, { flag: 'gift_cloud', value: true }] }
    ]
  },

  /* 75-变体:包装与信(CP3) */
  c7_n03: {
    id: 'c7_n03', chapterId: 'ch07', bg: 'assets/img/round4/02-写告白信停笔-横.webp',
    lines: [
      { who: 'narrator', text: '台灯下，包装纸的边角料堆了一小堆，信纸却在桌上摊了许久。苏糖发来的消息一条接一条地追过来。' },
      { who: 'bestie', text: '“信呢？信呢？光有礼物没信，那是行贿，不是告白。”' },
      { who: 'heroine', text: '写什么好呢。“见字如面”太老派，“在吗”又太没出息……' }
    ],
    choices: [
      { text: '“信……到时候当面说，行不行？”（挠头）', target: 'c7_n04', effects: [{ stat: 'bestie', delta: 2 }, { flag: 'letter_skip', value: true }] },
      { text: '写。把两年多没敢说的话，都放进信封', target: 'c7_n04', effects: [{ stat: 'courage', delta: 5 }, { flag: 'letter_written', value: true }] },
      { text: '先写个草稿，改三遍再誊清', target: 'c7_n04', effects: [{ stat: 'courage', delta: 3 }, { flag: 'letter_draft', value: true }] }
    ]
  },

  /* 32-写告白信(CP4) */
  c7_n04: {
    id: 'c7_n04', chapterId: 'ch07', bg: 'assets/img/round4/03-涂改重写-横.webp',
    lines: [
      { who: 'narrator', text: '笔尖落在纸上的那一刻，心跳比笔尖还快。' },
      { who: 'narrator', text: '“裴洲：见字如面。其实这封信，我写了整整一个学期——从借出去的错题本那一页开始。”' },
      { who: 'narrator', text: '她把刚写下的句子拍给苏糖。过了一会儿，手机猛地震起来，一连串感叹号几乎要跳出屏幕。' }
    ],
    choices: [
      { text: '继续写，写到他看懂为止', target: 'c7_n05', effects: [{ stat: 'courage', delta: 6 }, { stat: 'affection', delta: 3 }, { flag: 'letter_deep', value: true }] },
      { text: '在信的末尾画一朵小小的火烧云', target: 'c7_n05', effects: [{ stat: 'affection', delta: 5 }, { flag: 'letter_cloud', value: true }] },
      { text: '写到这里就卡住，求助军师', target: 'c7_n05', effects: [{ stat: 'bestie', delta: 4 }] }
    ]
  },

  /* 33-镜子前练习告白(CP5;87立绘表情) */
  c7_n05: {
    id: 'c7_n05', chapterId: 'ch07', bg: 'assets/img/round4/05-镜子前练习-横.webp',
    voiceOnLine: [{ line: 3, file: 'voice-ch7-1' }],
    lines: [
      { who: 'narrator', text: '晚上，对着镜子练习。第一遍，声音小得像蚊子哼。第二遍，念到自己的名字就笑场。' },
      { who: 'narrator', text: '镜子里的人耳尖通红，眼神却一次比一次亮。' },
      { who: 'heroine', text: '“裴洲。我喜欢你。从挂坠捡到的那天起。”——第七遍，终于完整。' },
      { who: 'heroine', text: '明天就是告白季了……这一次，我不想再错过了。' }
    ],
    choices: [
      { text: '对着镜子敬了个歪歪扭扭的礼：“阮栀，明天见。”', target: 'c7_n06', effects: [{ stat: 'courage', delta: 4 }, { stat: 'bestie', delta: 2 }] },
      { text: '还是没底，给苏糖发消息：“万一他……不喜欢我呢？”', target: 'c7_n06', effects: [{ stat: 'bestie', delta: 4 }, { flag: 'doubt_self', value: true }] },
      { text: '把这句录下来，设成明天早上的闹钟', target: 'c7_n06', effects: [{ stat: 'courage', delta: 6 }, { flag: 'alarm_confession', value: true }] }
    ]
  },

  /* 08-天台晚霞(CP6 限时10秒·勇气值结算) */
  c7_n06: {
    id: 'c7_n06', chapterId: 'ch07', bg: 'assets/img/round4/10-星空天台许愿-横.webp',
    heart: true,
    lines: [
      { who: 'narrator', text: '告白季的第一个夜晚，天台。深蓝的夜空里，星星和远处的灯火连成一片。' },
      { who: 'narrator', text: '他坐在她身旁，望着远处的灯海，声音比平时轻：“有样东西想给你。”' },
      { who: 'heroine', text: '他也在紧张。可是——可是我现在，要听吗？万一、万一我还没准备好……' }
    ],
    choices: [
      { text: '把呼吸放轻，数到三，轻轻“嗯”了一声', target: 'c7_n07', effects: [{ stat: 'courage', delta: 5 }, { flag: 'went_rooftop', value: true }] },
      { text: '抬起头，直直看向他的眼睛', target: 'c7_n07',
        effects: [{ stat: 'courage', delta: 8 }, { stat: 'affection', delta: 4 }, { flag: 'went_rooftop', value: true }],
         },
      { text: '先说：“等一下，让我把想说的话理清。”', target: 'c7_n07', effects: [{ stat: 'courage', delta: 4 }, { flag: 'went_rooftop', value: true }] },
      { text: '低下头，把已经到嘴边的话又咽了回去', target: 'c7_n06t', effects: [{ stat: 'courage', delta: -2 }] }
    ]
  },
  c7_n06t: {
    id: 'c7_n06t', chapterId: 'ch07', bg: 'assets/img/round4/10-星空天台许愿-横.webp',
    lines: [
      { who: 'narrator', text: '她张了张嘴，最后只小声说：“……等一下，我还没准备好。”' },
      { who: 'narrator', text: '他没有催，只把目光移回远处的灯火。夜风很轻，两人的心跳却一下比一下响。' },
      { who: 'heroine', text: '有些话，总要有人先开口。' }
    ],
    next: 'c7_n07'
  },

  /* 77-挂坠来历揭晓(CP7 隐藏判定) */
  c7_n07: {
    id: 'c7_n07', chapterId: 'ch07', lineBg: { 2: 'assets/img/round4/12-挂坠来历揭晓-横.webp' }, bg: 'assets/img/round4/10-星空天台许愿-横.webp',
    lines: [
      { who: 'narrator', text: '夜色里，天台上的晚风微凉。他坐在她身旁，手里捏着一个小盒子。' },
      { who: 'hero', text: '“环扣。上次说给你配的。”盒子递过来，他忽然又开口，“——其实，看见你这枚挂坠的时候，我就想起来一件事。”' },
      { who: 'narrator', text: '裴洲把她的挂坠举起来，指尖停在环扣那道裂痕旁。' },
      { who: 'hero', text: '“这个环扣的裂……三年前，是我弄裂的。”' },
      { who: 'hero', text: '“我那时想找个机会跟你说话，想让你记住我。可我没敢把真正的理由告诉你。”' },
      { who: 'heroine', text: '“你是说……那道裂痕，是为了让我遇见你？”' },
      { who: 'hero', text: '“嗯。我把一张纸条塞在里面了。只是一直没敢让你打开。”' }
    ],
    choices: [
      {
        text: '“……那道裂痕，是给我的？”（把书包里那枚背面的刻字讲给他听）',
        target: 'c7_n08',
        requireFlag: { pendant_secret_seen: true, pendant_clue: true },
        unavailableText: '需要更早的线索（你们之间还差一次真正的坦白）',
        effects: [{ stat: 'affection', delta: 8 }, { stat: 'courage', delta: 5 }, { flag: 'pendant_origin', value: true }]
      },
      { text: '“真的？——难怪他说，丢了就难找了。”（打岔）', target: 'c7_n08', effects: [{ stat: 'affection', delta: 3 }] },
      { text: '接过盒子，小声道谢，没敢接这句话', target: 'c7_n08', effects: [{ stat: 'affection', delta: 2 }, { stat: 'courage', delta: 1 }] }
    ]
  },

  /* 34-星空天台(CP8 夜谈) */
  c7_n08: {
    id: 'c7_n08', chapterId: 'ch07', voiceOnLine: [{ line: 2, file: 'r4-c7_n08-L2', trialOnly: true }], bg: 'assets/img/34.webp',
    heart: true,
    lines: [
      { who: 'narrator', text: '夜色落下来，星星一颗一颗爬满天幕。天台上安静得能听见彼此的呼吸。' },
      { who: 'narrator', text: '告白季才刚刚开始。有些话已经在喉咙口排着队，可今晚，谁都没有先说。' },
      { who: 'hero', text: '“那个——毕业礼之前，我有件事想办。”他望着天，“……你陪陪我，行吗？”' }
    ],
    choices: [
      { text: '“什么事？现在能说吗？”（故作镇定）', target: 'c7_n11', effects: [{ stat: 'courage', delta: 3 }] },
      { text: '星星掉进眼睛里，她“嗯”了一声，耳尖发烫', target: 'c7_n11', effects: [{ stat: 'affection', delta: 4 }] },
      { text: '“好啊。你的事，我都陪。”（眼睛亮亮地答应）', target: 'c7_n11', effects: [{ stat: 'affection', delta: 5 }, { stat: 'courage', delta: 3 }] },
      { text: '“毕业礼以后再说吧。”（把今晚的约定推到以后）', target: 'c7_n08_induced', effects: [{ stat: 'affection', delta: -2 }, { stat: 'courage', delta: 1 }], decoy: true }
    ]
  },

  /* 章末钩子(39-立绘-男主校服 人物卡) */
  c7_n09: {
    id: 'c7_n09', chapterId: 'ch07', bg: 'assets/img/round4/11-藏信身后-横.webp', type: 'chapterEnd',
    lines: [
      { who: 'narrator', text: '下天台的时候，他把那枚新环扣塞回她手心，很轻地说：' },
      { who: 'hero', text: '“毕业礼那天。我把挂坠的事，还有——我的答案，都带来。”' },
      { who: 'heroine', text: '答案？什么答案。他的心跳，怎么比我的还乱。' }
    ],
    hookText: '樱花树下、毕业合影、抛向天空的学士帽——第八章《告白与毕业》',
    next: 'c8_n00',
    nextLabel: '进入第八章 · 告白与毕业'
  },

  /* R4 诱导选项反应:c7_n08 */
  c7_n08_induced: {
    id: 'c7_n08_induced', chapterId: 'ch07', bg: 'assets/img/34.webp',
    lines: [
      { who: 'narrator', text: '他点点头，把那句没说完的话留在夜风里。' }
    ],
    next: 'c7_n11'
  }
,
  /* 藏信身后(最终整合包倒计时提案新增;第七章对照表 11) */
  c7_n11: {
    id: 'c7_n11', chapterId: 'ch07', bg: 'assets/img/round4/14-清晨校门钩子-横.webp',
    lines: [
      { who: 'narrator', text: '第二天清晨，阮栀抱着告白信和礼物走向校门。裴洲已经等在樱花树下，目光落在她怀里的信封上。' },
      { who: 'hero', text: '“你昨天……是不是有话要说？”他问得很轻。' },
      { who: 'heroine', text: '“没、没有！”她下意识把信往怀里收了收。' },
      { who: 'hero', text: '“好。那我也把想说的话，留到明天。”' },
      { who: 'heroine', text: '（完了。他肯定看见信了……）' }
    ],
    choices: [
      { text: '把信递出来：“好吧，我是有话想说。”', target: 'c7_n09', effects: [{ stat: 'courage', delta: 4 }] },
      { text: '把信往怀里收紧：“明天再说！”', target: 'c7_n09', effects: [{ stat: 'affection', delta: 2 }] },
      { text: '低下头，没能回答', target: 'c7_n11t', effects: [{ stat: 'courage', delta: -2 }], timer: { sec: 20, timeoutTarget: 'c7_n11t', effects: [{ stat: 'courage', delta: -2 }] } }
    ],
    next: 'c7_n09'
  },
  /* 藏信身后·超时犹豫节点 */
  c7_n11t: {
    id: 'c7_n11t', chapterId: 'ch07', bg: 'assets/img/round4/14-清晨校门钩子-横.webp',
    lines: [
      { who: 'narrator', text: '她攥紧信封，最后只摇了摇头。那句话，还是留到了明天。' },
      { who: 'hero', text: '“没关系。明天我会等你。”' }
    ],
    next: 'c7_n09'
  }});
