const STORAGE_KEY = "study-paper-generator-v1";
const SUBJECTS = ["数学", "语文", "英语", "物理", "化学", "生物"];
const DEFAULT_SUBJECT = "数学";
const QUESTION_BANK = {
  数学: {
    choice: [
      { prompt: "集合 A={1,2,3}，B={2,3,4}，则 A∩B=", choices: ["{1,4}", "{2,3}", "{1,2,3,4}", "∅"] },
      { prompt: "函数 f(x)=x² 的导数为", choices: ["x", "2x", "x²", "2"] },
      { prompt: "sin 30° 的值为", choices: ["0", "1/2", "√2/2", "1"] },
      { prompt: "等差数列 aₙ=3n+2 的公差为", choices: ["2", "3", "5", "n"] },
      { prompt: "直线 y=2x+1 的斜率为", choices: ["1", "2", "-1", "1/2"] },
      { prompt: "log₂8 的值为", choices: ["2", "3", "4", "8"] },
      { prompt: "抛物线 y=x² 在 x=1 处的切线斜率为", choices: ["1", "2", "3", "4"] },
      { prompt: "连续抛掷一枚均匀硬币一次，正面朝上的概率为", choices: ["1/4", "1/3", "1/2", "1"] },
      { prompt: "不等式 x²<4 的解集为", choices: ["(-∞,-2)∪(2,+∞)", "(-2,2)", "(-2,2]", "[-2,2]"] },
      { prompt: "从 5 个不同元素中任选 2 个，不同选法的种数为", choices: ["5", "10", "20", "25"] },
      { prompt: "向量 a=(1,2)，b=(2,-1)，则 a·b=", choices: ["-4", "0", "2", "4"] },
      { prompt: "函数 y=2ˣ 的图像经过点", choices: ["(0,0)", "(0,1)", "(1,1)", "(-1,2)"] },
      { prompt: "若复数 z=1+i，则 |z|=", choices: ["1", "√2", "2", "2√2"] },
      { prompt: "半径为 3 的圆的面积为", choices: ["3π", "6π", "9π", "12π"] }
    ],
    fill: [
      { prompt: "展开式 (x-1)² 中 x 的系数为" },
      { prompt: "等差数列首项为 2、公差为 3，则第 5 项为" },
      { prompt: "圆 x²+y²=9 的半径为" },
      { prompt: "方程 2ˣ=16 的解为 x=" },
      { prompt: "函数 f(x)=x³ 的导数为" },
      { prompt: "二项式 (1+x)³ 中 x² 项的系数为" },
      { prompt: "若向量 a=(3,4)，则 |a|=" }
    ],
    short: [
      { prompt: "解不等式：2x-3>5。", lines: 3 },
      { prompt: "已知等差数列 {aₙ} 的首项 a₁=2，公差 d=3，求前 10 项和 S₁₀。", lines: 4 },
      { prompt: "求函数 f(x)=x²-4x+3 的最小值，并写出取得最小值时 x 的值。", lines: 4 },
      { prompt: "某班 5 名学生的数学成绩为 70、80、80、90、100，求这组数据的平均数和中位数。", lines: 4 }
    ]
  },
  物理: {
    choice: [
      { prompt: "国际单位制中，力的单位是", choices: ["焦耳", "牛顿", "瓦特", "帕斯卡"] },
      { prompt: "物体做匀速直线运动时，其合力", choices: ["一定为零", "一定增大", "方向与速度相同", "大小等于重力"] },
      { prompt: "物体在水平面上受到 10 N 拉力，沿拉力方向移动 3 m，拉力做功为", choices: ["3 J", "10 J", "30 J", "300 J"] },
      { prompt: "某物体质量为 2 kg，加速度为 3 m/s²，合力大小为", choices: ["1.5 N", "5 N", "6 N", "9 N"] },
      { prompt: "闭合电路中，电流方向规定为", choices: ["电子定向移动方向", "正电荷定向移动方向", "负电荷运动方向", "磁场方向"] },
      { prompt: "电阻 R 两端电压为 U，通过电流为 I，则欧姆定律可写为", choices: ["U=IR", "I=UR", "R=UI", "U=I/R"] },
      { prompt: "物体从高处自由下落，忽略空气阻力，其机械能", choices: ["逐渐增大", "逐渐减小", "保持不变", "先增大后减小"] },
      { prompt: "下列现象中，属于光的折射的是", choices: ["水中筷子看起来弯折", "镜中成像", "影子的形成", "小孔成像"] },
      { prompt: "波长、频率和波速的关系正确的是", choices: ["v=λf", "v=λ/f", "v=f/λ", "v=λ+f"] },
      { prompt: "带电粒子在匀强磁场中运动时，洛伦兹力的方向与速度方向", choices: ["相同", "相反", "垂直", "无固定关系且总做正功"] },
      { prompt: "一个周期内完成 20 次全振动，周期为 0.5 s，则频率为", choices: ["0.5 Hz", "1 Hz", "2 Hz", "10 Hz"] },
      { prompt: "火箭向后喷出燃气而向前运动，主要利用了", choices: ["动量守恒", "能量不守恒", "万有引力定律", "库仑定律"] },
      { prompt: "理想变压器原线圈匝数多于副线圈匝数时，副线圈电压", choices: ["高于原线圈", "低于原线圈", "必为零", "与匝数无关"] }
    ],
    fill: [
      { prompt: "速度等于位移与发生这段位移所用时间的" },
      { prompt: "质量为 3 kg 的物体受到 12 N 合力，其加速度为" },
      { prompt: "电功率等于电压与电流的" },
      { prompt: "物体所受重力的方向总是" },
      { prompt: "真空中的光速约为 3.0×10⁸" },
      { prompt: "弹簧弹力的大小与弹簧的形变量成" }
    ],
    short: [
      { prompt: "一辆汽车以 10 m/s 的速度做匀速直线运动，行驶 20 s。求汽车通过的路程。", lines: 3 },
      { prompt: "用弹簧测力计水平拉动木块，使其在水平桌面上做匀速直线运动。说明木块所受拉力与摩擦力的大小关系及依据。", lines: 4 },
      { prompt: "一个电阻为 6 Ω 的用电器接在 12 V 电源两端，求通过它的电流和工作 10 s 消耗的电能。", lines: 4 },
      { prompt: "简述探究“物体动能与速度关系”时，如何控制变量并比较动能大小。", lines: 4 }
    ]
  },
  化学: {
    choice: [
      { prompt: "元素周期表中，元素种类由原子的哪一种数目决定？", choices: ["中子数", "质子数", "电子层数", "最外层电子数"] },
      { prompt: "下列物质中，属于纯净物的是", choices: ["空气", "海水", "液氧", "石油"] },
      { prompt: "水的化学式是", choices: ["HO", "H₂O", "H₂O₂", "OH"] },
      { prompt: "下列变化属于化学变化的是", choices: ["冰雪融化", "酒精挥发", "铁钉生锈", "蔗糖溶解"] },
      { prompt: "在化学反应前后，一定不变的是", choices: ["分子种类", "原子种类和数目", "物质总质量以外的所有量", "元素化合价"] },
      { prompt: "常温下 pH=2 的溶液呈", choices: ["酸性", "中性", "碱性", "无法判断"] },
      { prompt: "实验室制取氧气时，可用作催化剂的是", choices: ["二氧化锰", "氯化钠", "铁粉", "水"] },
      { prompt: "氯化钠溶液中，含量最多的溶质粒子是", choices: ["Na⁺", "Cl⁻", "NaCl 分子", "H⁺"] },
      { prompt: "下列物质中，能使澄清石灰水变浑浊的是", choices: ["氧气", "氮气", "二氧化碳", "氢气"] },
      { prompt: "金属活动性顺序中，位于氢前面的金属通常", choices: ["不能与酸反应", "能与稀酸反应生成氢气", "只与水反应", "一定不发生置换反应"] },
      { prompt: "乙醇的化学式为", choices: ["CH₄", "C₂H₅OH", "CH₃COOH", "C₆H₁₂O₆"] },
      { prompt: "在化学方程式 2H₂+O₂→2H₂O 中，反应物与生成物的粒子个数比为", choices: ["1:1:1", "2:1:2", "2:2:1", "1:2:2"] },
      { prompt: "下列物质中，属于电解质的是", choices: ["蔗糖", "氯化钠", "乙醇", "铜"] }
    ],
    fill: [
      { prompt: "一个水分子由两个氢原子和一个" },
      { prompt: "原子核中带正电的粒子是" },
      { prompt: "氧化钙与水反应生成氢氧化钙，该反应属于" },
      { prompt: "质量守恒定律说明化学反应前后原子的种类和" },
      { prompt: "实验室过滤操作中，玻璃棒的作用是" },
      { prompt: "金刚石和石墨是由同种元素组成的不同" }
    ],
    short: [
      { prompt: "实验室用锌粒与稀硫酸制取氢气。写出反应的文字表达式，并说明收集氢气可用的一种方法。", lines: 4 },
      { prompt: "现有氯化钠和泥沙的混合物，简述用水提取氯化钠晶体的主要实验步骤。", lines: 4 },
      { prompt: "解释为什么用灯帽盖灭酒精灯，而不能用嘴吹灭。", lines: 3 },
      { prompt: "请从微观角度解释：水通电分解生成氢气和氧气，说明分子与原子的区别。", lines: 4 }
    ]
  },
  语文: {
    choice: [
      { prompt: "下列加点字的读音完全正确的一项是", choices: ["迂回（yū）　炽热（chì）", "粗犷（kuàng）　龟裂（guī）", "着落（zháo）　徘徊（huí）", "惬意（xiá）　倔强（juè）"] },
      { prompt: "下列词语中没有错别字的一项是", choices: ["再接再厉", "迫不急待", "穿流不息", "谈笑风声"] },
      { prompt: "下列句子中成语使用恰当的一项是", choices: ["他做事总是举重若轻，大家很放心", "这部作品情节跌宕，令人叹为观止", "他在比赛中首当其冲获得冠军", "面对难题，他总是不耻下问自己"] },
      { prompt: "下列句子没有语病的一项是", choices: ["通过这次活动，使我增长了见识", "能否坚持阅读，是提高语文素养的关键", "同学们认真讨论并听取了校长的报告", "学校开展了丰富多彩的课外活动"] },
      { prompt: "“海内存知己，天涯若比邻”表达的情感是", choices: ["离别时的豁达与慰勉", "对田园生活的向往", "对战争的厌恶", "对故乡的思念"] },
      { prompt: "《论语》中“学而不思则罔，思而不学则殆”强调的是", choices: ["学习与思考相结合", "学习必须依靠记忆", "思考比学习更重要", "学习应当远离实践"] },
      { prompt: "下列句子使用修辞手法与其他三项不同的一项是", choices: ["风儿轻唱着歌", "时间像流水一样逝去", "山朗润起来了", "太阳羞红了脸"] },
      { prompt: "《岳阳楼记》中表达作者远大政治抱负的句子是", choices: ["先天下之忧而忧，后天下之乐而乐", "醉翁之意不在酒", "会当凌绝顶，一览众山小", "采菊东篱下，悠然见南山"] },
      { prompt: "“大漠孤烟直，长河落日圆”主要描绘了", choices: ["边塞壮阔苍凉的景象", "江南春日的秀丽风光", "山林幽静的夜色", "水乡丰收的热闹场景"] },
      { prompt: "下列作品与作者对应正确的一项是", choices: ["《背影》——朱自清", "《骆驼祥子》——鲁迅", "《朝花夕拾》——老舍", "《呐喊》——冰心"] },
      { prompt: "对“会当凌绝顶，一览众山小”理解正确的是", choices: ["表达登高望远、志向高远的胸怀", "表达对山间隐居的向往", "描写登山时的疲惫", "表达对友人的惜别之情"] },
      { prompt: "下列关于标点符号使用正确的一项是", choices: ["他问：“你今天什么时候出发？”", "他说：“这件事——我已经知道了。”", "“快走，”她喊道，“火车要开了！”", "到底去不去？大家都在等你。"] }
    ],
    fill: [
      { prompt: "《静夜思》中“举头望明月”的下一句是" },
      { prompt: "《出师表》的作者是三国时期的" },
      { prompt: "《己亥杂诗》中“落红不是无情物”的下一句是" },
      { prompt: "“山重水复疑无路，__________”出自陆游《游山西村》" },
      { prompt: "《桃花源记》中描写桃花林草美花繁的句子是“芳草鲜美，__________”" },
      { prompt: "《论语》中“温故而知新”的下一句是“__________”" }
    ],
    short: [
      { prompt: "阅读“春风又绿江南岸，明月何时照我还”，简要分析“绿”字的表达效果。", lines: 4 },
      { prompt: "请结合具体情节，简述你读过的一部名著中最令你印象深刻的人物形象。", lines: 5 },
      { prompt: "阅读一篇写景文章时，可以从哪些角度赏析景物描写？请简要写出两点。", lines: 4 },
      { prompt: "以“校园里的四季”为主题写一段不少于 80 字的文字，注意运用一种修辞手法。", lines: 5 }
    ]
  },
  英语: {
    choice: [
      { prompt: "If it ______ tomorrow, we will stay at home.", choices: ["rain", "rains", "will rain", "rained"] },
      { prompt: "She has lived in Nanjing ______ 2020.", choices: ["for", "since", "during", "at"] },
      { prompt: "The book ______ by millions of students every year.", choices: ["reads", "is read", "read", "is reading"] },
      { prompt: "Neither Tom nor his friends ______ available this afternoon.", choices: ["is", "was", "are", "be"] },
      { prompt: "You ______ wear a seat belt when driving. It is the law.", choices: ["may", "must", "could", "would"] },
      { prompt: "The teacher asked us ______ the passage carefully.", choices: ["read", "reading", "to read", "reads"] },
      { prompt: "I have never seen ______ useful advice.", choices: ["so", "such", "such a", "so a"] },
      { prompt: "The boy ______ won the competition is my classmate.", choices: ["which", "whose", "who", "whom"] },
      { prompt: "By the time we arrived, the film ______.", choices: ["starts", "has started", "had started", "will start"] },
      { prompt: "—Would you mind opening the window? —______.", choices: ["Not at all", "Yes, I would", "That's all right", "Never mind"] },
      { prompt: "The phrase “look after” is closest in meaning to", choices: ["take care of", "look for", "look forward to", "take part in"] },
      { prompt: "The weather was ______ cold that we decided to stay indoors.", choices: ["such", "so", "too much", "enough"] }
    ],
    fill: [
      { prompt: "Please speak more ______ (slow) so everyone can understand." },
      { prompt: "It is important for us ______ (protect) the environment." },
      { prompt: "The children enjoyed ______ (they) at the school festival." },
      { prompt: "There ______ (be) a library and two labs in our school." },
      { prompt: "She is one of the ______ (careful) students in our class." },
      { prompt: "We have already ______ (finish) our science project." }
    ],
    short: [
      { prompt: "Write an email of about 80 words to a friend about a school activity you enjoyed. Include what it was and why you liked it.", lines: 6 },
      { prompt: "Your school is holding a “Green Campus” week. Write a short notice suggesting two actions students can take.", lines: 5 },
      { prompt: "Describe a person who has helped you learn something important. Give one example.", lines: 5 },
      { prompt: "Write a short paragraph about one habit that helps students study effectively.", lines: 5 }
    ]
  }
};

QUESTION_BANK.物理 = {
  ...QUESTION_BANK.物理,
  choice: [...QUESTION_BANK.物理.choice, { prompt: "根据牛顿第三定律，一对作用力与反作用力", choices: ["作用在同一物体上", "大小相等、方向相反", "一定互相平衡", "可以同时消失"] }],
  fill: [...QUESTION_BANK.物理.fill, { prompt: "物体做匀速圆周运动时，向心力的方向始终指向" }]
};
QUESTION_BANK.化学 = {
  ...QUESTION_BANK.化学,
  choice: [...QUESTION_BANK.化学.choice, { prompt: "下列气体中，最适宜用排水法收集的是", choices: ["氨气", "二氧化硫", "氧气", "氯化氢"] }],
  fill: [...QUESTION_BANK.化学.fill, { prompt: "由两种元素组成且其中一种是氧元素的化合物称为" }]
};

const BIOLOGY_BANK = {
  choice: [
    { prompt: "线粒体是细胞进行有氧呼吸的主要场所，其内膜向内折叠形成", choices: ["基粒", "嵴", "类囊体", "中心体"] },
    { prompt: "细胞膜的基本支架是", choices: ["蛋白质双层", "磷脂双分子层", "纤维素层", "糖类分子层"] },
    { prompt: "酶提高化学反应速率的主要原因是", choices: ["提供反应所需能量", "降低反应活化能", "改变反应平衡点", "增加生成物种类"] },
    { prompt: "有丝分裂后期，染色体数目暂时加倍的原因是", choices: ["DNA 复制", "着丝粒分裂", "核膜消失", "细胞质分裂"] },
    { prompt: "基因型 Aa 的个体自交，后代显性性状个体的比例通常是", choices: ["1/4", "1/2", "3/4", "1"] },
    { prompt: "生态系统能量流动的特点是", choices: ["循环流动、逐级递增", "单向流动、逐级递减", "单向流动、逐级递增", "循环流动、逐级递减"] },
    { prompt: "植物向光性产生的主要原因是", choices: ["向光侧生长素多且伸长快", "背光侧生长素较多且伸长快", "两侧细胞分裂均停止", "背光侧生长素全部分解"] },
    { prompt: "体液免疫过程中，能够分泌抗体的细胞是", choices: ["吞噬细胞", "T 细胞", "浆细胞", "记忆细胞"] },
    { prompt: "DNA 复制遵循的碱基互补配对原则中，A 与 T 配对、G 与", choices: ["A", "T", "C", "U"] },
    { prompt: "光合作用光反应释放的氧气主要来自", choices: ["二氧化碳", "水", "葡萄糖", "叶绿素"] },
    { prompt: "生态系统中的分解者主要将有机物分解为", choices: ["氧气和葡萄糖", "无机物", "蛋白质", "光能"] },
    { prompt: "血糖浓度升高时，通常增加分泌以降低血糖的激素是", choices: ["胰岛素", "胰高血糖素", "肾上腺素", "甲状腺激素"] },
    { prompt: "种群是生物进化的基本单位，进化的实质是种群中", choices: ["个体数量改变", "基因频率改变", "性状种类改变", "出生率改变"] },
    { prompt: "探究温度对酶活性的影响时，应保持相同的实验条件是", choices: ["温度和反应时间", "酶种类、底物浓度和 pH", "温度和酶种类", "底物浓度和温度"] }
  ],
  fill: [
    { prompt: "光合作用光反应中，水分解产生的气体是" },
    { prompt: "有氧呼吸第一阶段的场所是细胞质" },
    { prompt: "DNA 分子中，与腺嘌呤互补配对的碱基是" },
    { prompt: "植物细胞发生质壁分离时，原生质层相当于" },
    { prompt: "食物链中能量流动的起点是生产者通过光合作用固定的" },
    { prompt: "基因型为 Aa 的个体能产生两种配子，其比例通常为" },
    { prompt: "抗体的化学本质通常是" }
  ],
  short: [
    { prompt: "简述有氧呼吸与无氧呼吸的第一阶段在场所和过程上的共同点。", lines: 4 },
    { prompt: "某植物在光照突然减弱后，短时间内叶绿体中 ATP 供应减少。分析这对 C₃ 还原和 C₃ 含量的影响。", lines: 5 },
    { prompt: "简述探究光照强度对植物光合速率影响时，应控制的两个无关变量，并说明设置重复实验的作用。", lines: 5 },
    { prompt: "某生态系统中，植食性昆虫同化能量为 1 000 kJ，按 10% 传递效率估算其上一级消费者最多获得多少能量？写出计算过程。", lines: 4 }
  ]
};

const RANDOM_SUBJECT = "随机学科";

function shuffle(items) {
  const result = items.slice();
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function pick(items, count) {
  if (!Array.isArray(items) || items.length < count) throw new Error(`题库不足：至少需要 ${count} 道题。`);
  return shuffle(items).slice(0, count);
}

function generatePaper(subjectChoice) {
  const subject = subjectChoice === RANDOM_SUBJECT
    ? SUBJECTS[Math.floor(Math.random() * SUBJECTS.length)]
    : subjectChoice;
  const bank = subject === "生物" ? BIOLOGY_BANK : QUESTION_BANK[subject];
  if (!bank) throw new Error("请选择有效的学科。");

  return {
    subject,
    createdAt: Date.now(),
    questions: {
      choice: pick(bank.choice, 10),
      fill: pick(bank.fill, 4),
      short: pick(bank.short, 2)
    }
  };
}

function safeLoadState() {
  const fallback = { subjectChoice: DEFAULT_SUBJECT, generatedCount: 0, paper: null };
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!stored || typeof stored !== "object") return fallback;
    const isValidSubject = stored.subjectChoice === RANDOM_SUBJECT || SUBJECTS.includes(stored.subjectChoice);
    const isValidPaper = stored.paper && SUBJECTS.includes(stored.paper.subject)
      && stored.paper.questions && stored.paper.questions.choice.length === 10
      && stored.paper.questions.fill.length === 4 && stored.paper.questions.short.length === 2;
    if (!isValidSubject) return fallback;
    return {
      subjectChoice: stored.subjectChoice,
      generatedCount: Number.isInteger(stored.generatedCount) && stored.generatedCount >= 0 ? stored.generatedCount : 0,
      paper: isValidPaper ? stored.paper : null
    };
  } catch {
    return fallback;
  }
}

let state = safeLoadState();
let statusMessage = "";
let currentDocxUrl = "";
let currentDocxName = "";
let cursorCanvas = null;
let cursorContext = null;
let cursorPoints = [];
let cursorFrame = 0;

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    statusMessage = "已自动保存本次试卷";
  } catch {
    statusMessage = "浏览器存储不可用；刷新后本次试卷可能无法恢复";
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[character]);
}

function selectedLabel(subject) {
  return subject === RANDOM_SUBJECT ? "每次随机选择一门高中学科" : `固定生成${subject}试卷`;
}

function renderQuestion(question, number, type) {
  const points = type === "choice" ? 4 : type === "fill" ? 5 : 20;
  const body = type === "choice"
    ? `<div class="paper-options">${question.choices.map((option, index) => `<span>${"ABCD"[index]}. ${escapeHtml(option)}</span>`).join("")}</div>`
    : type === "fill"
      ? `<div class="fill-line"></div>`
      : `<div class="answer-lines">${Array.from({ length: question.lines || 5 }, () => "<i></i>").join("")}</div>`;
  return `<article class="paper-question ${type === "short" ? "paper-question-long" : ""}">
    <div class="question-title"><span class="question-index">${number}.</span><span>${escapeHtml(question.prompt).replace(/\n/g, "<br>")}</span><b>（${points}分）</b></div>
    ${body}
  </article>`;
}

function renderPaper(paper) {
  if (!paper) return "";
  return `<article class="paper-sheet">
    <header class="paper-heading">
      <div class="paper-mark">RANDOM EXAM · ${escapeHtml(paper.subject)}</div>
      <h2>高中${escapeHtml(paper.subject)}随机练习卷</h2>
      <div class="paper-meta"><span>考试时间：90 分钟</span><span>试卷满分：100 分</span></div>
      <div class="candidate-meta">学校：________________　班级：________　姓名：________　考号：____________</div>
      <div class="paper-instructions">注意事项：请将答案写在答题区域内；本试卷仅含试题，不含答案与解析。</div>
    </header>
    <section class="paper-section">
      <h3>一、单项选择题 <small>本大题共 10 小题，每小题 4 分，共 40 分</small></h3>
      ${paper.questions.choice.map((question, index) => renderQuestion(question, index + 1, "choice")).join("")}
    </section>
    <section class="paper-section">
      <h3>二、填空题 <small>本大题共 4 小题，每小题 5 分，共 20 分</small></h3>
      ${paper.questions.fill.map((question, index) => renderQuestion(question, index + 11, "fill")).join("")}
    </section>
    <section class="paper-section">
      <h3>三、解答题 <small>本大题共 2 小题，每小题 20 分，共 40 分</small></h3>
      ${paper.questions.short.map((question, index) => renderQuestion(question, index + 15, "short")).join("")}
    </section>
    <footer class="paper-end">请认真检查，祝你学习进步。</footer>
  </article>`;
}

function renderApp() {
  const app = document.getElementById("app");
  const paper = state.paper;
  app.innerHTML = `<div class="site-shell">
    <header class="topbar">
      <a class="brand" href="#" aria-label="试卷工坊首页"><span class="brand-icon">卷</span><span><strong>随机试卷工坊</strong><small>SMART PAPER STUDIO</small></span></a>
      <span class="save-state"><i></i>${escapeHtml(statusMessage || (paper ? "试卷已准备好" : "等待生成"))}</span>
    </header>
    <main class="main-wrap">
      <section class="intro-row">
        <div><div class="eyebrow">AUTO-GENERATED · WPS READY</div><h1>一键生成<br><em>可编辑的试卷</em></h1><p>随机学科、随机抽题，自动排成试卷格式，下载后可用 WPS 继续编辑。</p></div>
        <div class="intro-stamp"><span>100</span><small>POINTS</small></div>
      </section>
      <section class="control-panel">
        <div class="control-copy"><span class="step-number">01 / SETUP</span><h2>选择生成方式</h2><p>${escapeHtml(selectedLabel(state.subjectChoice))}</p></div>
        <label class="subject-select-wrap">试卷学科
          <select id="subject-select">${[RANDOM_SUBJECT, ...SUBJECTS].map((subject) => `<option value="${escapeHtml(subject)}" ${subject === state.subjectChoice ? "selected" : ""}>${escapeHtml(subject)}</option>`).join("")}</select>
        </label>
        <div class="control-actions">
          <button class="button button-quiet" id="regenerate">只换试卷预览</button>
          <button class="button button-primary" id="generate-docx">生成并下载试卷 <span>.docx</span></button>
        </div>
        <p class="download-hint">网页里的生成按钮只会下载可编辑的 .docx，浏览器不能自动启动本机 WPS。要自动打开 WPS 并显示彩色箭头流线，请下载并解压启动包，双击“运行WPS试卷.bat”（支持数学、生物）。WPS 自动切到前台后，在 WPS 窗口内移动鼠标即可看到拖尾；按 Ctrl+Shift+F12 关闭效果。</p>
        <a class="script-download" href="wps-flow-generator-v2.zip" download>下载 WPS 启动包（.zip）↗</a>
        ${currentDocxUrl ? `<a class="download-again" href="${escapeHtml(currentDocxUrl)}" download="${escapeHtml(currentDocxName)}">重新下载刚生成的 ${escapeHtml(currentDocxName)} ↗</a>` : ""}
      </section>
      <section class="preview-head"><div><div class="eyebrow">02 / PREVIEW</div><h2>自动生成的试卷</h2></div><div class="preview-badges"><span>${paper ? escapeHtml(paper.subject) : "待生成"}</span><span>${state.generatedCount} 次生成</span></div></section>
      <div id="paper-preview" class="paper-preview">${paper ? renderPaper(paper) : `<div class="loading-paper"><span class="loading-orbit"></span><p>正在自动生成试卷…</p></div>`}</div>
      <footer class="site-footer"><span>题目随机抽取 · 试卷自动排版 · 不包含答案和成绩</span><span>鼠标流线光效已启用</span></footer>
    </main>
  </div>`;

  document.getElementById("subject-select").addEventListener("change", (event) => {
    state.subjectChoice = event.target.value;
    saveState();
    renderApp();
  });
  document.getElementById("regenerate").addEventListener("click", regeneratePaper);
  document.getElementById("generate-docx").addEventListener("click", generateAndDownload);
}

function regeneratePaper() {
  let generated = false;
  try {
    state.paper = generatePaper(state.subjectChoice);
    state.generatedCount += 1;
    if (currentDocxUrl) URL.revokeObjectURL(currentDocxUrl);
    currentDocxUrl = "";
    currentDocxName = "";
    saveState();
    generated = true;
  } catch (error) {
    statusMessage = error.message;
  }
  renderApp();
  return generated;
}

function xmlEscape(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&apos;"
  })[character]);
}

function wordParagraph(text, options) {
  const settings = options || {};
  const alignment = settings.align ? `<w:jc w:val="${settings.align}"/>` : "";
  const spacing = `<w:spacing w:after="${settings.after === undefined ? 100 : settings.after}"/>`;
  const bold = settings.bold ? "<w:b/>" : "";
  const fontSize = settings.size || 24;
  const runProperties = `<w:rPr><w:rFonts w:ascii="宋体" w:hAnsi="宋体" w:eastAsia="宋体"/><w:sz w:val="${fontSize}"/>${bold}</w:rPr>`;
  const textRuns = String(text).split("\n").map((line, index) => `${index ? "<w:r><w:br/></w:r>" : ""}<w:r>${runProperties}<w:t xml:space="preserve">${xmlEscape(line)}</w:t></w:r>`).join("");
  return `<w:p><w:pPr>${alignment}${spacing}</w:pPr>${textRuns}</w:p>`;
}

function paperToDocumentXml(paper) {
  const paragraphs = [];
  paragraphs.push(wordParagraph(`高中${paper.subject}随机练习卷`, { align: "center", bold: true, size: 36, after: 180 }));
  paragraphs.push(wordParagraph(`考试时间：90 分钟　　　　　　　　　试卷满分：100 分`, { align: "center", size: 22, after: 200 }));
  paragraphs.push(wordParagraph("学校：________________　班级：________　姓名：________　考号：____________", { after: 180 }));
  paragraphs.push(wordParagraph("注意事项：请将答案写在答题区域内。本试卷仅含试题，不含答案与解析。", { after: 240 }));

  const sections = [
    { key: "choice", title: "一、单项选择题（本大题共 10 小题，每小题 4 分，共 40 分）", points: 4 },
    { key: "fill", title: "二、填空题（本大题共 4 小题，每小题 5 分，共 20 分）", points: 5 },
    { key: "short", title: "三、解答题（本大题共 2 小题，每小题 20 分，共 40 分）", points: 20 }
  ];
  let number = 1;
  sections.forEach((section) => {
    paragraphs.push(wordParagraph(section.title, { bold: true, size: 26, after: 160 }));
    paper.questions[section.key].forEach((question) => {
      paragraphs.push(wordParagraph(`${number}. ${question.prompt.replace(/\n/g, "  ")}（${section.points}分）`, { after: 90 }));
      if (section.key === "choice") {
        paragraphs.push(wordParagraph(question.choices.map((option, index) => `${"ABCD"[index]}. ${option}`).join("　　 "), { after: 140 }));
      } else if (section.key === "fill") {
        paragraphs.push(wordParagraph("答：____________________________________________________________", { after: 150 }));
      } else {
        const answerLine = "________________________________________________________________";
        for (let line = 0; line < (question.lines || 5); line += 1) paragraphs.push(wordParagraph(answerLine, { after: 90 }));
      }
      number += 1;
    });
  });
  paragraphs.push(wordParagraph("本卷结束，请认真检查。", { align: "center", bold: true, after: 100 }));

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${paragraphs.join("")}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`;
}

function crc32(bytes) {
  let crc = 0xffffffff;
  for (let index = 0; index < bytes.length; index += 1) {
    crc ^= bytes[index];
    for (let bit = 0; bit < 8; bit += 1) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function joinBytes(parts) {
  const totalLength = parts.reduce((sum, part) => sum + part.length, 0);
  const output = new Uint8Array(totalLength);
  let offset = 0;
  parts.forEach((part) => {
    output.set(part, offset);
    offset += part.length;
  });
  return output;
}

function createZip(files) {
  const encoder = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let localOffset = 0;
  const now = new Date();
  const time = (now.getHours() << 11) | (now.getMinutes() << 5) | Math.floor(now.getSeconds() / 2);
  const date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();

  Object.keys(files).forEach((name) => {
    const nameBytes = encoder.encode(name);
    const contentBytes = encoder.encode(files[name]);
    const checksum = crc32(contentBytes);
    const localHeader = new Uint8Array(30 + nameBytes.length);
    const localView = new DataView(localHeader.buffer);
    localView.setUint32(0, 0x04034b50, true);
    localView.setUint16(4, 20, true);
    localView.setUint16(6, 0x0800, true);
    localView.setUint16(8, 0, true);
    localView.setUint16(10, time, true);
    localView.setUint16(12, date, true);
    localView.setUint32(14, checksum, true);
    localView.setUint32(18, contentBytes.length, true);
    localView.setUint32(22, contentBytes.length, true);
    localView.setUint16(26, nameBytes.length, true);
    localHeader.set(nameBytes, 30);
    localParts.push(localHeader, contentBytes);

    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const centralView = new DataView(centralHeader.buffer);
    centralView.setUint32(0, 0x02014b50, true);
    centralView.setUint16(4, 20, true);
    centralView.setUint16(6, 20, true);
    centralView.setUint16(8, 0x0800, true);
    centralView.setUint16(10, 0, true);
    centralView.setUint16(12, time, true);
    centralView.setUint16(14, date, true);
    centralView.setUint32(16, checksum, true);
    centralView.setUint32(20, contentBytes.length, true);
    centralView.setUint32(24, contentBytes.length, true);
    centralView.setUint16(28, nameBytes.length, true);
    centralView.setUint32(42, localOffset, true);
    centralHeader.set(nameBytes, 46);
    centralParts.push(centralHeader);
    localOffset += localHeader.length + contentBytes.length;
  });

  const centralDirectory = joinBytes(centralParts);
  const end = new Uint8Array(22);
  const endView = new DataView(end.buffer);
  endView.setUint32(0, 0x06054b50, true);
  endView.setUint16(8, Object.keys(files).length, true);
  endView.setUint16(10, Object.keys(files).length, true);
  endView.setUint32(12, centralDirectory.length, true);
  endView.setUint32(16, localOffset, true);
  return new Blob([joinBytes([...localParts, centralDirectory, end])], {
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  });
}

function buildDocx(paper) {
  const documentXml = paperToDocumentXml(paper);
  return createZip({
    "[Content_Types].xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>`,
    "_rels/.rels": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`,
    "word/document.xml": documentXml,
    "word/styles.xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="宋体" w:hAnsi="宋体" w:eastAsia="宋体"/><w:sz w:val="24"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="100" w:line="360" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults></w:styles>`,
    "word/_rels/document.xml.rels": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`
  });
}

function downloadDocx() {
  if (!state.paper) {
    regeneratePaper();
    return;
  }
  try {
    const blob = buildDocx(state.paper);
    if (currentDocxUrl) URL.revokeObjectURL(currentDocxUrl);
    currentDocxUrl = URL.createObjectURL(blob);
    currentDocxName = `高中${state.paper.subject}随机练习卷.docx`;
    const link = document.createElement("a");
    link.href = currentDocxUrl;
    link.download = currentDocxName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    statusMessage = `已生成 ${currentDocxName}，请在浏览器“下载”目录中打开`;
  } catch (error) {
    statusMessage = `文档生成失败：${error.message}`;
  }
  renderApp();
}

function generateAndDownload() {
  if (regeneratePaper()) downloadDocx();
}

function resizeCursorCanvas() {
  if (!cursorCanvas || !cursorContext) return;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  cursorCanvas.width = Math.round(window.innerWidth * scale);
  cursorCanvas.height = Math.round(window.innerHeight * scale);
  cursorContext.setTransform(scale, 0, 0, scale, 0, 0);
}

function drawCursorStream() {
  cursorFrame = 0;
  if (!cursorContext) return;
  const now = performance.now();
  cursorContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
  cursorPoints = cursorPoints.filter((point) => now - point.time < 680);
  if (cursorPoints.length > 1) {
    const first = cursorPoints[0];
    const last = cursorPoints[cursorPoints.length - 1];
    const fade = Math.min(1, (now - first.time + 90) / 180);
    const gradient = cursorContext.createLinearGradient(first.x, first.y, last.x, last.y);
    gradient.addColorStop(0, "rgba(117,155,240,0.12)");
    gradient.addColorStop(0.35, "rgba(155,131,231,0.86)");
    gradient.addColorStop(0.7, "rgba(85,191,164,0.86)");
    gradient.addColorStop(1, "rgba(239,154,120,0.06)");

    const trace = (offset) => {
      cursorContext.beginPath();
      cursorContext.moveTo(first.x, first.y + offset);
      for (let index = 1; index < cursorPoints.length - 1; index += 1) {
        const point = cursorPoints[index];
        const next = cursorPoints[index + 1];
        const midX = (point.x + next.x) / 2;
        const midY = (point.y + next.y) / 2 + offset;
        cursorContext.quadraticCurveTo(point.x, point.y + offset, midX, midY);
      }
      cursorContext.lineTo(last.x, last.y + offset);
    };

    cursorContext.globalAlpha = fade * 0.2;
    cursorContext.strokeStyle = gradient;
    cursorContext.lineWidth = 15;
    cursorContext.lineCap = "round";
    cursorContext.lineJoin = "round";
    cursorContext.shadowColor = "#9b83e7";
    cursorContext.shadowBlur = 19;
    trace(0);
    cursorContext.stroke();

    cursorContext.globalAlpha = fade * 0.75;
    cursorContext.lineWidth = 4.2;
    cursorContext.shadowBlur = 9;
    trace(0);
    cursorContext.stroke();

    cursorContext.globalAlpha = fade * 0.42;
    cursorContext.lineWidth = 1;
    cursorContext.shadowBlur = 0;
    trace(-3.5);
    cursorContext.stroke();
    trace(3.5);
    cursorContext.stroke();
  }
  cursorContext.globalAlpha = 1;
  cursorContext.shadowBlur = 0;
  if (cursorPoints.length > 1) cursorFrame = requestAnimationFrame(drawCursorStream);
}

function initCursorEffect() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || matchMedia("(pointer: coarse)").matches) return;
  const glow = document.getElementById("cursor-glow");
  cursorCanvas = document.getElementById("cursor-stream");
  cursorContext = cursorCanvas ? cursorCanvas.getContext("2d") : null;
  if (!glow || !cursorContext) return;
  resizeCursorCanvas();
  window.addEventListener("resize", resizeCursorCanvas, { passive: true });
  window.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    glow.style.setProperty("--pointer-x", `${event.clientX}px`);
    glow.style.setProperty("--pointer-y", `${event.clientY}px`);
    glow.classList.add("is-visible");
    const previous = cursorPoints[cursorPoints.length - 1];
    if (previous && Math.hypot(event.clientX - previous.x, event.clientY - previous.y) < 2) return;
    cursorPoints.push({
      x: event.clientX,
      y: event.clientY,
      time: performance.now()
    });
    if (cursorPoints.length > 70) cursorPoints.splice(0, cursorPoints.length - 70);
    if (!cursorFrame) cursorFrame = requestAnimationFrame(drawCursorStream);
  }, { passive: true });
  const clearStream = () => {
    glow.classList.remove("is-visible");
    cursorPoints = [];
    if (cursorFrame) cancelAnimationFrame(cursorFrame);
    cursorFrame = 0;
    cursorContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
  };
  document.documentElement.addEventListener("pointerleave", clearStream);
  window.addEventListener("blur", clearStream);
}

function init() {
  if (!state.paper) {
    state.paper = generatePaper(state.subjectChoice);
    state.generatedCount += 1;
    saveState();
  }
  renderApp();
  initCursorEffect();
}

init();
