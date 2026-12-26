/* ============================================================
 * 《宝宝，看见你的暗恋了》 剧情数据 · 全局设定
 * 各章节点在 ch1.js / ch2.js / ch3.js ... 中通过 addNodes() 合入。
 * 用图规则: 严格对照《图片对照表.md》,一段一图;
 *          同一情节段的平行分支变体共用该段场景图(同景不同果)。
 * 图片已统一为 ASCII 名 NN.webp(NN=对照表编号),见 ASSET-MANIFEST.md。
 * 人物(原创改名): 阮栀(女主/社恐内向长发) 裴洲(男主/蓝白校服天之骄子)
 *                 苏糖(闺蜜) 顾野(男主朋友)
 * 数值: affection 好感 / courage 勇气 / bestie 闺蜜线 / sidechar 配角线
 * ============================================================ */
window.STORY = {
  meta: { title: '宝宝，看见你的暗恋了', version: '1.5.0', chaptersPlayable: 8 },
  speakers: {
    narrator: { name: '' },
    heroine: { name: '阮栀' },
    hero: { name: '裴洲' },
    bestie: { name: '苏糖' },
    sidechar: { name: '顾野' },
    teacher: { name: '王老师' },
    classmate: { name: '同学' }
  },
  chapters: [
    { id: 'ch01', title: '第一章 · 火烧云与挂坠' },
    { id: 'ch02', title: '第二章 · 同班同学' },
    { id: 'ch03', title: '第三章 · 运动会' },
    { id: 'ch04', title: '第四章 · 期中与补习' },
    { id: 'ch05', title: '第五章 · 社团与文化节' },
    { id: 'ch06', title: '第六章 · 误会与冷战' },
    { id: 'ch07', title: '第七章 · 告白季前夜' },
    { id: 'ch08', title: '第八章 · 告白与毕业' }
  ],
  endings: {
    sweet:      { title: '甜蜜告白',   img: 'assets/img/round4/13-结局1甜蜜告白-横.webp', tag: '结局',   desc: '好感与勇气双高——毕业季的那句“我也喜欢你”，终于由你先说出了口。' },
    himfirst:   { title: '他先告白',   img: 'assets/img/round4/14-结局2他先告白-横.webp', tag: '结局',   desc: '好感极高、勇气不足——在你鼓起勇气之前，他先一步把话说完了。' },
    missed:     { title: '错过',       img: 'assets/img/round4/15-结局3错过车站-横.webp', tag: '结局',   desc: '关键限时选择的迟疑，把两个人推向了不同的人潮。有些站台，错过了就是永远。' },
    growth:     { title: '各自成长',   img: 'assets/img/round4/16-结局4各自成长大学-横.webp', tag: '结局',   desc: '学业线优先——把暗恋折成纸飞机，飞向不同的大学。各自成长，后会有期。' },
    bestieEnd:  { title: '闺蜜线结局', img: 'assets/img/round4/17-结局5闺蜜线-横.webp', tag: '结局',   desc: '闺蜜线满——友情以上，恋人未满，却是最长情的陪伴。' },
    friendzone: { title: '朋友以上',   img: 'assets/img/round4/18-结局6朋友以上-横.webp', tag: '结局',   desc: '中规中矩——朋友以上，恋人未满。青春里总有一份感情，以另一种方式留存。' },
    secret:     { title: '挂坠的秘密', img: 'assets/img/round4/19-结局7隐藏挂坠秘密-横.webp', tag: '隐藏结局', desc: '集齐挂坠碎片，打开三年前藏进裂开环扣的纸条。裴洲故意弄裂环扣，只为制造一个认识阮栀的机会。纸条上写着：“我喜欢你”。' }
  },
  startNode: 'c1_n01',
  nodes: {}
};

/* 各章剧情文件调用: 把节点合入全局 STORY */
window.addNodes = function (obj) {
  Object.keys(obj).forEach(function (k) { window.STORY.nodes[k] = obj[k]; });
};