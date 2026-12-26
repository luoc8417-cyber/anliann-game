/* ============================================================
 * 第一章 · 火烧云与挂坠(初遇)
 * 选择点 8 个(CP1 修挂坠 / CP2 找挂坠 / CP3 限时·接过挂坠的瞬间 /
 *  CP4 答谢方式 / CP5 校门口对话 / CP6 公交站 / CP7 夜里看挂坠 / CP8 座位表)
 * 限时选择 1 个: CP3(15秒,超时走"错过"分支 missed_chase)
 * 用图(江月第三轮F/Codex实测画面内容后重排,一段一图):
 *  00 序章·闪回(两人在晚霞下递还挂坠,明确标注) / 57 卧室书桌端详挂坠·链子松 /
 *  01 放学路独自翻找(远处少年骑车而来) / 56 他停在她身旁·她蹲翻书包 /
 *  52 递还挂坠特写 / 09 校门口黄昏·报名字 / 11 公交站台 / 10 卧室床上看挂坠 /
 *  50 校门口清晨空景(座位表, n12+n13同段)
 * ============================================================ */
window.addNodes({

  /* 00-画风样板-火烧云挂坠:序章闪回(画面=两人在晚霞下递还挂坠;按4.1规则明确标注) */
  c1_n01: {
    id: 'c1_n01', chapterId: 'ch01', bg: 'assets/img/round4/06-递还挂坠特写-横.webp',
    lines: [
      { who: 'narrator', text: '（序章 · 闪回——那个被晚霞烧红的傍晚）' },
      { who: 'narrator', text: '晚霞底下，一个男生举着一枚小小的挂坠，女生低着头看它。放学的流程和自行车流从旁边过去，世界忽然变得很安静。' },
      { who: 'narrator', text: '从高中第一天起，阮栀就只敢远远看他的背影。她从没想过，弄丢最重要东西的那天，会离他这么近。' },
      { who: 'heroine', text: '（那一晚的火烧云……就像妈妈送我的挂坠的颜色。）' }
    ],
    next: 'c1_n02'
  },

  /* 57-卧室书桌端详挂坠:链子松了(CP1) */
  c1_n02: {
    id: 'c1_n02', chapterId: 'ch01', voiceOnLine: [{ line: 2, file: 'r4-c1_n02-L2', trialOnly: true }], bg: 'assets/img/57.webp',
    lines: [
      { who: 'narrator', text: '当晚回到家，阮栀把挂坠从书包里拿出来，坐在书桌前，借着台灯端详。' },
      { who: 'narrator', text: '指尖碰到硬物的瞬间，心却沉了半拍。' },
      { who: 'heroine', text: '挂坠的链子……松了。环扣裂了一道口子，随时会断的样子。' },
      { who: 'heroine', text: '（要不要今晚就修？可这环扣裂得厉害，我手笨……）' }
    ],
    choices: [
      { text: '先收起来，明天再让妈妈帮忙修', target: 'c1_n04', effects: [{ stat: 'courage', delta: 2 }, { flag: 'fixed_later', value: true }] },
      { text: '现在就动手，把链子重新穿好', target: 'c1_n04', effects: [{ stat: 'courage', delta: 6 }] }
    ]
  },

  /* 01-放学路独自翻找(画面:女主前景翻找,右侧少年骑车而来)(CP2) */
  c1_n04: {
    id: 'c1_n04', chapterId: 'ch01', bg: 'assets/img/round4/04-翻书包发现挂坠不见-横.webp',
    lines: [
      { who: 'narrator', text: '第二天放学，阮栀沿着放学路一段一段地找。挂坠不在书包内袋里——明明昨天还在的。' },
      { who: 'heroine', text: '难道掉在路上了？！' },
      { who: 'narrator', text: '路的尽头，一个穿蓝白校服的少年骑着自行车朝她过来。她低下头，不想被认出来。' }
    ],
    choices: [
      { text: '先去校门口的失物箱翻一遍', target: 'c1_n06', effects: [{ stat: 'bestie', delta: 2 }] },
      { text: '把书包每个夹层再翻一遍', target: 'c1_n06', effects: [{ stat: 'courage', delta: 2 }, { flag: 'careful', value: true }] },
      { text: '继续找，不到天黑不放弃', target: 'c1_n06', effects: [{ stat: 'courage', delta: 4 }] }
    ]
  },

  /* 56-他停在她身旁·她蹲翻书包(画面吻合)(CP3 限时15秒) */
  c1_n06: {
    id: 'c1_n06', chapterId: 'ch01', lineBg: { 2: 'assets/img/round4/06-递还挂坠特写-横.webp' }, bg: 'assets/img/round4/05-蹲下慌张寻找-横.webp',
    heart: true,
    lines: [
      { who: 'narrator', text: '她沿放学路找了个遍，掀开过失物箱，也翻过书包夹层——那枚小小的火烧云挂坠，杳无音讯。' },
      { who: 'narrator', text: '她蹲下来，把书包底朝天地抖着做最后的努力。自行车停在了她旁边。' },
      { who: 'narrator', text: '一只手伸到她面前——指间，那枚小小的火烧云挂坠映着晚霞。环扣，裂着。' },
      { who: 'heroine', text: '那是……我的挂坠！火烧云的挂坠！' }
    ],
    choices: [
      {
        text: '……（大脑一片空白，脚像钉在了原地）',
        target: 'c1_n07c',
        effects: [{ stat: 'courage', delta: -5 }, { flag: 'missed_chase', value: true }],
        timer: {
          sec: 20,
          timeoutTarget: 'c1_n07c',
          effects: [{ stat: 'courage', delta: -5 }, { flag: 'missed_chase', value: true }]
        }
      },
      { text: '伸手去接，连声说“谢谢”', target: 'c1_n07a', effects: [{ stat: 'courage', delta: 10 }, { stat: 'affection', delta: 4 }, { flag: 'chased', value: true }] },
      { text: '僵在原地，声音卡在喉咙里', target: 'c1_n07b', effects: [{ stat: 'courage', delta: 4 }, { stat: 'affection', delta: 2 }] }
    ]
  },
  c1_n07a: {
    id: 'c1_n07a', chapterId: 'ch01', bg: 'assets/img/round4/08-害羞道谢纠结-横.webp',
    lines: [
      { who: 'narrator', text: '“谢谢——”她伸手去接，慌乱间指尖擦过他的掌心，两个人都顿了一下。' },
      { who: 'hero', text: '“我正要找失主。你在路边翻了快二十分钟了吧。”' },
      { who: 'narrator', text: '他把挂坠放回她掌心，反而皱起眉，检查起那道裂开的环扣。' }
    ],
    next: 'c1_n08'
  },
  c1_n07b: {
    id: 'c1_n07b', chapterId: 'ch01', bg: 'assets/img/round4/08-害羞道谢纠结-横.webp',
    lines: [
      { who: 'narrator', text: '她张了张嘴，只挤出极轻的一句“谢、谢谢”。' },
      { who: 'hero', text: '“环扣裂了。”少年看了她两秒，把挂坠递到她眼前，“这样拿着，还会再掉的。”' }
    ],
    next: 'c1_n08'
  },
  c1_n07c: {
    id: 'c1_n07c', chapterId: 'ch01', bg: 'assets/img/round4/08-害羞道谢纠结-横.webp',
    lines: [
      { who: 'narrator', text: '她的大脑一片空白，脚像钉在了原地。少年叹了口气，把挂坠轻轻放进她的掌心。' },
      { who: 'hero', text: '“很重要的样子。拿好。”' },
      { who: 'heroine', text: '（完了……好不容易遇见他，自己只会点头。）' }
    ],
    next: 'c1_n08'
  },

  /* 52-递还挂坠特写(CP4 答谢方式;语音行级绑定) */
  c1_n08: {
    id: 'c1_n08', chapterId: 'ch01', bg: 'assets/img/round4/07-同学你找的是这个-横.webp',
    voiceOnLine: [{ line: 1, file: 'voice-ch1-2' }, { line: 3, file: 'voice-ch1-1' }],
    lines: [
      { who: 'narrator', text: '少年捏着那枚挂坠，就着晚霞检查裂开的环扣，眉头微微皱着。' },
      { who: 'hero', text: '同学，你找的是这个？环扣裂了，拿好，别再弄丢了。' },
      { who: 'narrator', text: '挂坠带着一点他手心的温度，落回她掌心里。晚风一阵一阵地吹，她的心跳却比风还吵。' },
      { who: 'heroine', text: '那个……我、我……谢、谢谢你……把挂坠，还、还给我……它对我……很重要……真、真的谢谢你……' }
    ],
    choices: [
      { text: '“为了答谢——请你喝奶茶吧！”', target: 'c1_n09', effects: [{ stat: 'affection', delta: 6 }] },
      { text: '“请问你是哪个班的？我想还你这个人情。”', target: 'c1_n09', effects: [{ stat: 'affection', delta: 3 }, { stat: 'courage', delta: 4 }] },
      { text: '鞠一躬，落荒而逃', target: 'c1_n09', effects: [{ stat: 'courage', delta: 2 }, { flag: 'shy_run', value: true }] }
    ]
  },

  /* 09-校门口黄昏(CP5 对话;画面:她回头看,他扶车,人流) */
  c1_n09: {
    id: 'c1_n09', chapterId: 'ch01', bg: 'assets/img/round4/09-追自行车道谢-横.webp',
    lines: [
      { who: 'narrator', text: '校门口的人潮一波一波。少年跨上自行车，却并没有立刻骑走。' },
      { who: 'hero', text: '“裴洲。非衣裴，五洲的洲。——你还没说你叫什么。”' },
      { who: 'hero', text: '“这种东西，丢了就难找了。妥善保管。”' }
    ],
    choices: [
      { text: '攥紧掌心里的挂坠，深吸一口气', target: 'c1_n09a', effects: [{ stat: 'courage', delta: 2 }, { stat: 'affection', delta: 1 }] },
      {
        text: '“那——交换个联系方式？下次还你人情。”',
        target: 'c1_n09a',
        requirements: [{ stat: 'courage', op: '>=', value: 20 }],
        unavailableText: '需要 勇气值 ≥ 20（当前不够，日常选择可以攒勇气）',
        effects: [{ stat: 'affection', delta: 5 }, { stat: 'courage', delta: 3 }, { flag: 'contact_exchanged', value: true }]
      },
      { text: '鼓起勇气，准备开口', target: 'c1_n09a', effects: [{ stat: 'courage', delta: 3 }] },
      { text: '“不用麻烦你了，我自己想办法找你。”（把联系方式的机会轻轻放过）', target: 'c1_n09_induced', effects: [{ stat: 'affection', delta: -1 }, { stat: 'courage', delta: 2 }], decoy: true }
    ]
  },

  /* 报姓名对话节点(江月第三轮4.7: 她报姓名=实际对白行;同段变体共用09图) */
  c1_n09a: {
    id: 'c1_n09a', chapterId: 'ch01', bg: 'assets/img/round4/09-追自行车道谢-横.webp',
    lines: [
      { who: 'heroine', text: '“……阮栀。栀子的栀。”' },
      { who: 'narrator', text: '“阮栀。”他把这两个字又念了一遍，很轻，却像在把它记下来，“裴洲。——记住了。”' },
      { who: 'narrator', text: '路灯一盏一盏亮起来。他跨上自行车，回头冲她挥了挥手。' },
      { who: 'heroine', text: '（他们的名字，就这样交换完了。比归还一枚挂坠简单得多——可她的心跳，比还挂坠那会儿还要乱。）' }
    ],
    next: 'c1_n10'
  },

  /* 11-公交站台(CP6 日常;画面:她抱书包坐着,裴洲站在后方) */
  c1_n10: {
    id: 'c1_n10', chapterId: 'ch01', bg: 'assets/img/round4/10-公交站台握挂坠-横.webp',
    lines: [
      { who: 'narrator', text: '公交车站。阮栀攥着挂坠等车，脑海里全是晚霞下那个捏着挂坠检查环扣的少年。' },
      { who: 'narrator', text: '身后不远处，那个骑车的少年也推着车，在等同一班车站牌。' },
      { who: 'narrator', text: '末班车快来了。站牌上的到站数字，跳了一下。' }
    ],
    choices: [
      { text: '给妈妈发消息：今天晚一点回家', target: 'c1_n11', effects: [{ stat: 'courage', delta: 1 }, { stat: 'bestie', delta: 1 }] },
      { text: '深吸一口气，整理好校服，体面上车', target: 'c1_n11', effects: [{ stat: 'courage', delta: 2 }] },
      { text: '发呆错过了这一班——却鬼使神差地多看了一会儿晚霞', target: 'c1_n11', effects: [{ stat: 'affection', delta: 2 }, { flag: 'missed_bus', value: true }] }
    ]
  },

  /* 10-卧室夜晚看挂坠(CP7 刻字线索;画面:坐在床上捧着挂坠) */
  c1_n11: {
    id: 'c1_n11', chapterId: 'ch01', bg: 'assets/img/round4/11-卧室夜晚看挂坠-横.webp',
    lines: [
      { who: 'narrator', text: '末班车把她送回了家。阮栀坐回书桌前，拧亮小台灯。她把挂坠轻轻放在摊开的练习册旁——链子上那道裂口在灯下清清楚楚。' },
      { who: 'heroine', text: '妈妈……我今天把它弄丢了一次。还好，遇到了一个好人。' },
      { who: 'narrator', text: '她用指尖拨转挂坠，忽然愣住了——背面刻着极小的字，被岁月磨得只剩浅浅的痕迹。' }
    ],
    choices: [
      { text: '把它收进抽屉最里层，睡觉', target: 'c1_n12', effects: [{ stat: 'courage', delta: 0 }] },
      { text: '凑近台灯，小心翼翼地辨认刻字', target: 'c1_n11a', effects: [{ stat: 'courage', delta: 2 }, { flag: 'pendant_secret_seen', value: true }] },
      { text: '拍照发给妈妈，问她还记得这枚挂坠吗', target: 'c1_n12', effects: [{ flag: 'asked_mom', value: true }] }
    ]
  },

  /* 刻字辨认结果(江月第三轮4.4: 给半句信息;同段变体共用10图) */
  c1_n11a: {
    id: 'c1_n11a', chapterId: 'ch01', bg: 'assets/img/round4/11-卧室夜晚看挂坠-横.webp',
    lines: [
      { who: 'narrator', text: '刻字很浅，台灯下只辨得出半个字：「栀」。剩下的，被岁月磨平了。' },
      { who: 'heroine', text: '（栀……那是我的名字。妈妈送挂坠的时候，为什么刻了它？）' },
      { who: 'narrator', text: '她的心没来由地跳了一下。这个念头，后来纠缠了她很久。' }
    ],
    next: 'c1_n12'
  },

  /* 50-校门口清晨空景(CP8 座位表;与n13同段共用50图) */
  c1_n12: {
    id: 'c1_n12', chapterId: 'ch01', bg: 'assets/img/round6/r6-ch01-gate-phone-landscape.webp',
    lines: [
      { who: 'narrator', text: '第二天清晨，校门口很安静。手机震了震——开学第一天，班主任把分班座位表发进了班群，有人截了图，圈出了名字。' },
      { who: 'narrator', text: '裴洲——高一（3）班，前排。' },
      { who: 'heroine', text: '而她自己的名字下面，跟着的是：高一（2）班，靠窗第三排。裴洲……？！' }
    ],
    choices: [
      { text: '盯着那个（3）班看了很久', target: 'c1_n13', effects: [{ stat: 'courage', delta: 1 }] },
      { text: '把座位表存下来，又反复确认了一遍', target: 'c1_n13', effects: [{ stat: 'courage', delta: 4 }] }
    ]
  },

  /* 章末钩子(与n12同段:座位表;画面50空景=她在安静校门口看手机) */
  c1_n13: {
    id: 'c1_n13', chapterId: 'ch01', bg: 'assets/img/round6/r6-ch01-gate-phone-landscape.webp', type: 'chapterEnd',
    lines: [
      { who: 'narrator', text: '座位表上，两个名字隔着一个班的距离——' },
      { who: 'narrator', text: '「裴洲 —— 高一（3）班 · 前排」' },
      { who: 'narrator', text: '「阮栀 —— 高一（2）班 · 靠窗第三排」' },
      { who: 'heroine', text: '他在三班。前座后座……要等分班调整的那一天了。' }
    ],
    hookText: '分班调整那天，她的新座位就在他的正后方。',
    next: 'c2_n01',
    nextLabel: '进入第二章 · 同班同学'
  },

  /* R4 诱导选项反应:c1_n09 */
  c1_n09_induced: {
    id: 'c1_n09_induced', chapterId: 'ch01', bg: 'assets/img/round4/09-追自行车道谢-横.webp',
    lines: [
      { who: 'heroine', text: '我只是……不想显得太主动。可他骑车走远以后，掌心里的挂坠忽然变得好轻。' }
    ],
    next: 'c1_n09a'
  }
});
