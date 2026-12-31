const QUESTIONS = [
  {
    id: "q01", kind: "choice", topic: "细胞结构", points: 2,
    title: "在真核细胞中，下列细胞器与其主要功能对应正确的是",
    choices: ["核糖体——合成脂质", "线粒体——有氧呼吸的主要场所", "溶酶体——合成水解酶", "高尔基体——合成 DNA"],
    answer: 1,
    explanation: "线粒体是有氧呼吸的主要场所；核糖体合成蛋白质，溶酶体含有多种水解酶，高尔基体参与蛋白质加工和运输。"
  },
  {
    id: "q02", kind: "choice", topic: "分子与细胞", points: 2,
    title: "水分子具有较强的极性，这一性质有利于水作为细胞内良好溶剂，主要原因是",
    choices: ["水分子之间形成稳定的共价键", "水分子能与许多带电或极性分子相互作用", "水分子不参与细胞代谢", "水分子在常温下不发生运动"],
    answer: 1,
    explanation: "水分子是极性分子，能与离子及多种极性分子相互作用，从而促进物质溶解和运输。"
  },
  {
    id: "q03", kind: "choice", topic: "物质运输", points: 2,
    title: "将成熟植物细胞置于高浓度蔗糖溶液中，观察到细胞发生质壁分离。该现象直接说明",
    choices: ["细胞壁具有选择透过性", "原生质层相当于半透膜", "蔗糖可以自由进入细胞", "细胞液浓度高于外界溶液"],
    answer: 1,
    explanation: "原生质层具有选择透过性，细胞液中的水经原生质层向外渗出，导致原生质层与细胞壁分离。"
  },
  {
    id: "q04", kind: "choice", topic: "细胞代谢", points: 2,
    title: "ATP 分子中，直接为细胞生命活动提供能量的是",
    choices: ["腺嘌呤", "核糖", "磷酸基团", "远离腺苷的高能磷酸键水解释放的能量"],
    answer: 3,
    explanation: "ATP 水解时远离腺苷的高能磷酸键断裂，释放的能量可被细胞生命活动利用。"
  },
  {
    id: "q05", kind: "choice", topic: "细胞膜", points: 2,
    title: "流动镶嵌模型认为，细胞膜的基本支架是",
    choices: ["蛋白质双层", "磷脂双分子层", "纤维素和果胶", "胆固醇单分子层"],
    answer: 1,
    explanation: "磷脂双分子层构成细胞膜的基本支架，蛋白质分子以不同方式镶嵌、贯穿或附着其上。"
  },
  {
    id: "q06", kind: "choice", topic: "细胞呼吸", points: 2,
    title: "酵母菌在有氧条件下进行有氧呼吸，最终有机物被分解为",
    choices: ["乳酸和少量 ATP", "酒精和二氧化碳", "二氧化碳和水", "丙酮酸和水"],
    answer: 2,
    explanation: "有氧呼吸以氧气为最终电子受体，葡萄糖彻底氧化分解为二氧化碳和水，并释放大量能量。"
  },
  {
    id: "q07", kind: "choice", topic: "遗传信息", points: 2,
    title: "DNA 分子中，能够与腺嘌呤互补配对的含氮碱基是",
    choices: ["胞嘧啶", "鸟嘌呤", "胸腺嘧啶", "尿嘧啶"],
    answer: 2,
    explanation: "DNA 中 A 与 T 配对、G 与 C 配对；RNA 中以 U 代替 T。"
  },
  {
    id: "q08", kind: "choice", topic: "细胞分裂", points: 2,
    title: "有丝分裂过程中，染色体数目暂时加倍发生在",
    choices: ["间期", "前期", "中期", "后期"],
    answer: 3,
    explanation: "有丝分裂后期，着丝粒分裂，姐妹染色单体分开并成为子染色体，细胞内染色体数目暂时加倍。"
  },
  {
    id: "q09", kind: "choice", topic: "遗传规律", points: 2,
    title: "基因型为 Aa 的个体自交，后代中显性性状个体所占比例为",
    choices: ["1/4", "1/2", "3/4", "1"],
    answer: 2,
    explanation: "Aa 自交后代基因型比例为 AA∶Aa∶aa = 1∶2∶1，显性性状占 3/4。"
  },
  {
    id: "q10", kind: "choice", topic: "生态系统", points: 2,
    title: "生态系统中能量流动的特点是",
    choices: ["循环流动、逐级递增", "单向流动、逐级递减", "单向流动、逐级递增", "循环流动、逐级递减"],
    answer: 1,
    explanation: "能量沿食物链单向流动，在相邻营养级间传递时会有大量散失，因此逐级递减。"
  },
  {
    id: "q11", kind: "choice", topic: "稳态调节", points: 2,
    title: "人体血糖浓度降低时，胰岛中相应增加分泌的激素是",
    choices: ["胰岛素", "胰高血糖素", "甲状腺激素", "抗利尿激素"],
    answer: 1,
    explanation: "血糖浓度降低时，胰岛 A 细胞分泌胰高血糖素增加，促进肝糖原分解和非糖物质转化为葡萄糖。"
  },
  {
    id: "q12", kind: "choice", topic: "免疫调节", points: 2,
    title: "体液免疫过程中，浆细胞的主要功能是",
    choices: ["识别并吞噬抗原", "增殖分化形成记忆细胞", "分泌抗体", "直接裂解靶细胞"],
    answer: 2,
    explanation: "浆细胞由 B 细胞或记忆 B 细胞分化而来，能够合成并分泌抗体。"
  },
  {
    id: "q13", kind: "choice", topic: "植物激素", points: 2,
    title: "植物向光性产生的主要原因是",
    choices: ["向光侧生长素浓度高，细胞伸长快", "背光侧生长素浓度高，细胞伸长快", "向光侧细胞分裂停止", "背光侧生长素全部被分解"],
    answer: 1,
    explanation: "单侧光使生长素向背光侧运输，背光侧细胞伸长较快，导致茎向光弯曲生长。"
  },
  {
    id: "q14", kind: "choice", topic: "生物进化", points: 2,
    title: "现代生物进化理论认为，生物进化的基本单位是",
    choices: ["个体", "种群", "群落", "生态系统"],
    answer: 1,
    explanation: "种群是生物进化的基本单位，进化的实质是种群基因频率发生定向改变。"
  },
  {
    id: "q15", kind: "choice", topic: "实验探究", points: 2,
    title: "探究温度对酶活性的影响时，实验中应重点控制并保持相同的是",
    choices: ["酶的种类、底物浓度和 pH", "温度和反应时间", "酶的种类和温度", "底物浓度和温度"],
    answer: 0,
    explanation: "探究温度的影响时，温度是自变量；酶的种类、底物浓度、pH 和反应时间等应保持一致。"
  },
  {
    id: "q16", kind: "written", topic: "光合作用", points: 12,
    title: "某同学研究光照强度对植物叶片光合作用的影响。光合作用包含光反应和碳反应两个阶段。",
    context: "叶绿体类囊体薄膜上的色素吸收光能，水参与光反应；碳反应利用 CO₂ 合成有机物。请根据所学完成填空。",
    parts: [
      { id: "q16a", label: "光反应中，释放的氧气直接来自哪种物质？", points: 4, accepted: ["水", "H2O"], answer: "水（H₂O）", explanation: "光反应中水在光照下分解，释放氧气并产生还原氢。" },
      { id: "q16b", label: "碳反应中，CO₂ 与哪种五碳化合物结合？", points: 4, accepted: ["核酮糖二磷酸", "RuBP", "五碳化合物"], answer: "核酮糖二磷酸（RuBP）", explanation: "CO₂ 与核酮糖二磷酸（RuBP）结合，形成两个三碳化合物。" },
      { id: "q16c", label: "在其他条件不变、光照突然减弱后，短时间内叶绿体中 C₃ 含量如何变化？", points: 4, accepted: ["增加", "升高", "增多"], answer: "增加", explanation: "光反应减弱使 ATP 和 NADPH 供应减少，C₃ 还原受阻，而 CO₂ 固定短时间内仍可进行，因此 C₃ 增加。" }
    ]
  },
  {
    id: "q17", kind: "written", topic: "遗传规律", points: 14,
    title: "豌豆的高茎（D）对矮茎（d）为显性，圆粒（R）对皱粒（r）为显性，两对基因独立遗传。",
    context: "研究人员需要判断一株高茎植株的基因型，并预测不同杂交组合的后代性状比例。",
    parts: [
      { id: "q17a", label: "若要判断该高茎植株是 DD 还是 Dd，应让它与何种基因型的植株杂交？", points: 6, accepted: ["dd", "矮茎", "矮茎植株", "隐性纯合子", "隐性纯合个体", "dd植株"], answer: "dd（矮茎）", explanation: "与隐性纯合子测交，可根据后代是否出现隐性性状判断待测个体基因型。" },
      { id: "q17b", label: "DdRr 自交，后代中双显性性状个体所占比例是多少？（用分数表示）", points: 4, accepted: ["9/16", "9:16"], answer: "9/16", explanation: "两对基因独立遗传，双显性个体比例为 3/4 × 3/4 = 9/16。" },
      { id: "q17c", label: "Dd 与 Dd 杂交，后代矮茎植株所占比例是多少？（用分数表示）", points: 4, accepted: ["1/4", "1:4"], answer: "1/4", explanation: "Dd × Dd 的基因型比例为 1DD∶2Dd∶1dd，矮茎 dd 占 1/4。" }
    ]
  },
  {
    id: "q18", kind: "written", topic: "生态系统", points: 14,
    title: "某湿地生态系统中，植物、植食性昆虫、蛙和蛇构成一条食物链，土壤中还生活着多种细菌和真菌。",
    context: "生态调查显示，该湿地受到季节性水位变化影响。研究人员希望评估生态系统的物质循环与能量流动。",
    parts: [
      { id: "q18a", label: "生态系统的能量流动通常从哪一类生物固定太阳能开始？", points: 4, accepted: ["生产者", "绿色植物"], answer: "生产者", explanation: "生产者通过光合作用固定太阳能，是生态系统能量流动的起点。" },
      { id: "q18b", label: "细菌和真菌在生态系统中主要属于哪种成分？", points: 4, accepted: ["分解者"], answer: "分解者", explanation: "分解者将动植物遗体和排遗物中的有机物分解为无机物，促进物质循环。" },
      { id: "q18c", label: "若植食性昆虫同化能量为 1 000 kJ，按相邻营养级约 10% 的传递效率估算，蛙最多获得多少 kJ？", points: 6, accepted: ["100", "100kJ", "100千焦"], answer: "约 100 kJ", explanation: "昆虫到蛙为相邻营养级传递，按约 10% 估算：1 000 × 10% = 100 kJ。" }
    ]
  },
  {
    id: "q19", kind: "written", topic: "遗传信息", points: 14,
    title: "DNA 携带的遗传信息可经转录和翻译指导蛋白质合成。",
    context: "真核细胞中，遗传信息的表达受到细胞结构和酶的共同调控。请根据分子生物学知识完成各小题。",
    parts: [
      { id: "q19a", label: "DNA 复制具有怎样的特点，即每个子代 DNA 分子保留一条亲代链？", points: 4, accepted: ["半保留复制", "半保留", "半保留方式复制"], answer: "半保留复制", explanation: "DNA 复制以亲代 DNA 两条链为模板，子代 DNA 各含一条旧链和一条新链，称为半保留复制。" },
      { id: "q19b", label: "真核细胞中，转录主要发生在细胞的哪个结构中？", points: 5, accepted: ["细胞核", "核内"], answer: "细胞核", explanation: "真核细胞的 DNA 主要位于细胞核，转录主要在细胞核内进行。" },
      { id: "q19c", label: "一个密码子通常由 mRNA 上连续的几个核苷酸组成？", points: 5, accepted: ["3", "三个", "三"], answer: "3 个", explanation: "一个密码子由 mRNA 上连续的 3 个核苷酸组成，对应一种氨基酸或翻译终止信号。" }
    ]
  },
  {
    id: "q20", kind: "written", topic: "实验探究", points: 16,
    title: "为探究不同光照强度对某植物幼苗净光合速率的影响，研究小组设计了水培实验。",
    context: "可调节光源强度并测量单位时间内培养液中溶解氧的变化。请写出实验设计中的关键要素。",
    parts: [
      { id: "q20a", label: "本实验的自变量是什么？", points: 4, accepted: ["光照强度", "光强"], answer: "光照强度", explanation: "实验中人为改变的因素是光照强度，即自变量。" },
      { id: "q20b", label: "若以溶解氧变化表征净光合速率，应将哪个测量量作为因变量？", points: 4, accepted: ["溶解氧变化量", "单位时间溶解氧变化量", "氧气释放量", "净光合速率"], answer: "单位时间溶解氧变化量", explanation: "因变量是随光照强度改变而测量的指标，可用单位时间溶解氧变化量表征净光合速率。" },
      { id: "q20c", label: "除光照强度外，温度、CO₂ 浓度等条件应如何设置？", points: 4, accepted: ["保持相同", "相同", "保持一致", "一致"], answer: "保持相同", explanation: "控制无关变量，除自变量外的其他条件应保持相同，确保实验结果可比较。" },
      { id: "q20d", label: "每种光照条件下应设置多少次及以上重复实验，以减小偶然误差？", points: 4, accepted: ["3", "三", "3次", "三次", "3次及以上", "三次及以上", "至少3次", "至少三次", "3次重复", "三次重复"], answer: "3 次及以上", explanation: "每个处理组设置多次重复，通常至少 3 次，有助于减小偶然误差并提高结果可靠性。" }
    ]
  }
];

const STORAGE_KEY = "bio-study-state-v1";
const EXAM_SECONDS = 75 * 60;
const LETTERS = ["A", "B", "C", "D"];
const TRAIL_COLORS = ["#c7ef8a", "#83e2bd", "#f0a18b", "#b7a8ee"];
const TOTAL_POINTS = QUESTIONS.reduce((sum, question) => sum + question.points, 0);
const CHOICE_QUESTIONS = QUESTIONS.filter((question) => question.kind === "choice");
const WRITTEN_QUESTIONS = QUESTIONS.filter((question) => question.kind === "written");
let cursorCanvas = null;
let cursorContext = null;
let cursorParticles = [];
let cursorFrame = 0;
let previousPointer = null;

function assertExamConfiguration() {
  const writtenPoints = WRITTEN_QUESTIONS.reduce((sum, question) => sum + question.parts.reduce((partSum, part) => partSum + part.points, 0), 0);
  const choicePoints = CHOICE_QUESTIONS.reduce((sum, question) => sum + question.points, 0);
  if (TOTAL_POINTS !== 100 || CHOICE_QUESTIONS.length !== 15 || choicePoints !== 30 || WRITTEN_QUESTIONS.length !== 5 || writtenPoints !== 70) {
    throw new Error("试卷配置异常：应为 15 道单选题 30 分、5 道综合题 70 分，总分 100 分。");
  }
}

function createInitialState() {
  return {
    version: 1,
    exam: null,
    wrongIds: [],
    mistakes: {},
    stats: { examCount: 0, practiceCount: 0, scoreHistory: [], answeredItems: 0 },
    practice: null
  };
}

let storageIssue = "";

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const saved = JSON.parse(raw);
    if (!saved || saved.version !== 1 || !Array.isArray(saved.wrongIds) || typeof saved.stats !== "object") {
      throw new Error("保存的学习记录格式无效。");
    }
    const initial = createInitialState();
    return {
      ...initial,
      ...saved,
      stats: { ...initial.stats, ...saved.stats },
      mistakes: saved.mistakes && typeof saved.mistakes === "object" ? saved.mistakes : {},
      wrongIds: saved.wrongIds.filter((id) => QUESTIONS.some((question) => question.id === id))
    };
  } catch (error) {
    storageIssue = `读取本地学习记录失败：${error.message}`;
    return createInitialState();
  }
}

let state = loadState();
let currentView = "home";
let toastTimer = 0;

function persist() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    storageIssue = "";
    updateSaveIndicator();
  } catch (error) {
    storageIssue = `保存失败：${error.message}`;
    updateSaveIndicator();
    showToast(storageIssue, true);
  }
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  }[character]));
}

function normalized(value) {
  return String(value ?? "").normalize("NFKC").toLowerCase().replace(/[\s，,。；;：:、.!！？?（）()"'“”‘’]/g, "");
}

function getQuestion(id) {
  return QUESTIONS.find((question) => question.id === id);
}

function getQuestionAnswer(answerMap, question) {
  return answerMap && answerMap[question.id] ? answerMap[question.id] : {};
}

function isPartCorrect(value, part) {
  const candidate = normalized(value);
  return candidate.length > 0 && part.accepted.some((answer) => normalized(answer) === candidate);
}

function gradeQuestion(question, answerMap) {
  const answer = getQuestionAnswer(answerMap, question);
  if (question.kind === "choice") {
    const correct = String(answer) === String(question.answer);
    return {
      earned: correct ? question.points : 0,
      maximum: question.points,
      correct,
      items: [{ correct, earned: correct ? question.points : 0, maximum: question.points, answer: question.choices[question.answer], explanation: question.explanation }]
    };
  }
  const items = question.parts.map((part) => {
    const correct = isPartCorrect(answer[part.id], part);
    return { correct, earned: correct ? part.points : 0, maximum: part.points, answer: part.answer, explanation: part.explanation };
  });
  const earned = items.reduce((sum, item) => sum + item.earned, 0);
  return { earned, maximum: question.points, correct: earned === question.points, items };
}

function gradeExam(answerMap) {
  const byQuestion = {};
  let score = 0;
  let correctItems = 0;
  let totalItems = 0;
  const wrongIds = [];
  QUESTIONS.forEach((question) => {
    const result = gradeQuestion(question, answerMap);
    byQuestion[question.id] = result;
    score += result.earned;
    totalItems += result.items.length;
    correctItems += result.items.filter((item) => item.correct).length;
    if (!result.correct) wrongIds.push(question.id);
  });
  return { score, maximum: TOTAL_POINTS, byQuestion, wrongIds, correctItems, totalItems };
}

function startExam() {
  if (state.exam && !state.exam.submitted) {
    currentView = "exam";
    render();
    return;
  }
  state.exam = { answers: {}, flags: [], startedAt: Date.now(), submitted: false, result: null };
  state.practice = null;
  persist();
  currentView = "exam";
  render();
}

function submitExam(force) {
  if (!state.exam || state.exam.submitted) return;
  if (!force && !window.confirm("确认交卷并查看成绩与解析吗？未填写的小题将按 0 分计。")) return;
  const result = gradeExam(state.exam.answers);
  const timestamp = Date.now();
  state.exam.submitted = true;
  state.exam.finishedAt = timestamp;
  state.exam.result = result;
  state.exam.elapsedSeconds = Math.min(EXAM_SECONDS, Math.max(0, Math.floor((timestamp - state.exam.startedAt) / 1000)));
  state.stats.examCount += 1;
  state.stats.answeredItems += result.correctItems;
  state.stats.scoreHistory = [...state.stats.scoreHistory, { score: result.score, at: timestamp }];
  result.wrongIds.forEach((id) => {
    const previous = state.mistakes[id];
    state.mistakes[id] = { count: (previous ? previous.count : 0) + 1, lastWrongAt: timestamp };
    if (!state.wrongIds.includes(id)) state.wrongIds.push(id);
  });
  persist();
  currentView = "exam";
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function questionAnswerComplete(question, answers) {
  if (question.kind === "choice") {
    const answer = answers ? answers[question.id] : undefined;
    return answer !== undefined && answer !== null && answer !== "";
  }
  const answer = getQuestionAnswer(answers, question);
  return question.parts.every((part) => String(answer[part.id] ?? "").trim().length > 0);
}

function examProgress() {
  if (!state.exam) return { done: 0, percent: 0 };
  const done = QUESTIONS.filter((question) => questionAnswerComplete(question, state.exam.answers)).length;
  return { done, percent: Math.round((done / QUESTIONS.length) * 100) };
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}

function remainingSeconds() {
  if (!state.exam || state.exam.submitted) return 0;
  const elapsed = Math.floor((Date.now() - state.exam.startedAt) / 1000);
  return Math.max(0, EXAM_SECONDS - elapsed);
}

function beginWrongPractice(startId) {
  if (!state.wrongIds.length) {
    currentView = "wrongbook";
    render();
    return;
  }
  const ids = state.wrongIds.slice();
  const index = Math.max(0, ids.indexOf(startId));
  state.practice = { ids, index, answer: {}, checked: null, mastered: [] };
  persist();
  currentView = "practice";
  render();
}

function currentPracticeQuestion() {
  if (!state.practice) return null;
  return getQuestion(state.practice.ids[state.practice.index]);
}

function checkPractice() {
  const question = currentPracticeQuestion();
  if (!question || !state.practice) return;
  const result = gradeQuestion(question, { [question.id]: state.practice.answer || {} });
  state.practice.checked = result;
  state.stats.practiceCount += 1;
  if (result.correct) {
    state.wrongIds = state.wrongIds.filter((id) => id !== question.id);
    if (!state.practice.mastered.includes(question.id)) state.practice.mastered.push(question.id);
  }
  persist();
  render();
}

function nextPractice() {
  if (!state.practice) return;
  const current = currentPracticeQuestion();
  const pending = state.practice.ids.filter((id) => state.wrongIds.includes(id));
  if (!pending.length) {
    state.practice = null;
    persist();
    currentView = "wrongbook";
    render();
    return;
  }
  const currentIndexInIds = current ? state.practice.ids.indexOf(current.id) : -1;
  const afterCurrent = pending.filter((id) => state.practice.ids.indexOf(id) > currentIndexInIds);
  const otherPending = pending.filter((id) => !current || id !== current.id);
  const nextId = afterCurrent[0] || otherPending[0] || current.id;
  state.practice.index = state.practice.ids.indexOf(nextId);
  state.practice.answer = {};
  state.practice.checked = null;
  persist();
  render();
}

function renderHeader() {
  const saveText = storageIssue ? "本地保存异常" : "进度已保存";
  return `
    <header class="topbar">
      <div class="topbar-inner">
        <a class="brand" href="#" data-view="home" aria-label="生物研习社首页">
          <span class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="M12 3.5c2.2 2 3.3 4.1 3.3 6.3 0 2.5-1.2 4.5-3.3 6.2-2.1-1.7-3.3-3.7-3.3-6.2 0-2.2 1.1-4.3 3.3-6.3Z" stroke="currentColor" stroke-width="1.5"/><path d="M12 16v4M9.2 20h5.6M6.2 10.5c2.1.1 3.8.8 5.1 2.1m6.5-2.1c-2.1.1-3.8.8-5.1 2.1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="6.2" cy="10.5" r="1.1" fill="currentColor"/><circle cx="17.8" cy="10.5" r="1.1" fill="currentColor"/></svg>
          </span>
          <span><span class="brand-name">生物研习社</span><span class="brand-subtitle">BIOLOGY STUDY CLUB</span></span>
        </a>
        <nav class="main-nav" aria-label="主导航">
          <button class="nav-link ${currentView === "home" ? "active" : ""}" data-view="home">学习总览</button>
          <button class="nav-link ${currentView === "exam" ? "active" : ""}" data-view="exam">模拟试卷</button>
          <button class="nav-link ${currentView === "wrongbook" || currentView === "practice" ? "active" : ""}" data-view="wrongbook">我的错题</button>
        </nav>
        <span class="save-indicator ${storageIssue ? "error" : ""}" title="${escapeHtml(storageIssue || "使用浏览器本地存储保存学习记录")}"><i class="save-dot"></i>${saveText}</span>
      </div>
    </header>`;
}

function icon(name) {
  const paths = {
    score: '<path d="M12 3v18M17 7.5c0-1.4-2.2-2.5-5-2.5S7 6.1 7 7.5 9.2 10 12 10s5 1.1 5 2.5-2.2 2.5-5 2.5-5-1.1-5-2.5"/><path d="M5 3h14v18H5z"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z"/><path d="M4 17a2.5 2.5 0 0 1 2.5-2.5H20"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
  };
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.book}</svg>`;
}

function renderHome() {
  const examCount = state.stats.examCount;
  const best = state.stats.scoreHistory.reduce((max, entry) => Math.max(max, entry.score), 0);
  const average = examCount ? Math.round(state.stats.scoreHistory.reduce((sum, entry) => sum + entry.score, 0) / state.stats.scoreHistory.length) : 0;
  const historyCount = state.stats.scoreHistory.length;
  const accuracy = historyCount ? Math.round((state.stats.scoreHistory.reduce((sum, entry) => sum + entry.score, 0) / (historyCount * TOTAL_POINTS)) * 100) : 0;
  const continuation = state.exam && !state.exam.submitted;
  return `
    <main class="page-width">
      <section class="hero">
        <div class="hero-copy">
          <div class="eyebrow">江苏 · 生物学选择性考试</div>
          <h1 class="hero-title">把生命的规律，<br><span>练成你的本能。</span></h1>
          <p class="hero-description">从细胞到生态，从概念理解到实验探究。用一张张完整的模拟卷，找到薄弱点，把每次练习变成进步。</p>
          <div class="hero-actions">
            <button class="button button-primary" data-action="start-exam">${continuation ? "继续上次答题" : "开始 100 分模拟"}<span aria-hidden="true">→</span></button>
            <span class="hero-note">75 分钟 · 20 道题 · 自动整理错题</span>
          </div>
        </div>
        <div class="hero-art" aria-hidden="true">
          <div class="orbit"></div>
          <svg class="cell-art" viewBox="0 0 300 300" fill="none">
            <defs><linearGradient id="cellFill" x1="48" y1="45" x2="254" y2="257" gradientUnits="userSpaceOnUse"><stop stop-color="#F9FFE8"/><stop offset=".5" stop-color="#B8D9A7"/><stop offset="1" stop-color="#6EAC87"/></linearGradient><linearGradient id="nucleusFill" x1="104" y1="106" x2="185" y2="195" gradientUnits="userSpaceOnUse"><stop stop-color="#B6D79B"/><stop offset="1" stop-color="#589477"/></linearGradient></defs>
            <path d="M150 25c48 0 88 21 111 63 24 43 16 98-15 139-31 41-84 57-132 42-48-15-83-59-86-109-4-51 24-99 69-121 17-9 35-14 53-14Z" fill="url(#cellFill)" fill-opacity=".72" stroke="#477F68" stroke-width="2.5"/>
            <path d="M151 42c40 0 75 18 94 53 21 37 14 84-13 120-27 35-72 49-113 36-41-12-71-50-75-93-3-43 21-85 60-104 15-8 30-12 47-12Z" stroke="#F7FFE9" stroke-width="2" stroke-dasharray="3 7"/>
            <circle cx="153" cy="148" r="45" fill="url(#nucleusFill)" stroke="#3E795F" stroke-width="2"/>
            <circle cx="165" cy="143" r="13" fill="#E9F3C8" fill-opacity=".83"/>
            <ellipse cx="91" cy="111" rx="22" ry="10" transform="rotate(-35 91 111)" fill="#E0B977" stroke="#9B8756" stroke-width="2"/>
            <path d="M77 117c8-8 17-13 27-15M79 121c9-8 18-12 27-14" stroke="#F7E8BE" stroke-width="2" stroke-linecap="round"/>
            <ellipse cx="206" cy="103" rx="24" ry="10" transform="rotate(27 206 103)" fill="#D4E698" stroke="#688A5E" stroke-width="2"/>
            <path d="M187 94c11 5 24 11 37 18M188 100c10 4 20 9 30 15" stroke="#F7FFE3" stroke-width="2" stroke-linecap="round"/>
            <ellipse cx="100" cy="190" rx="23" ry="10" transform="rotate(23 100 190)" fill="#D4E698" stroke="#688A5E" stroke-width="2"/>
            <path d="M82 181c12 5 24 10 36 17M82 187c10 4 20 9 30 15" stroke="#F7FFE3" stroke-width="2" stroke-linecap="round"/>
            <ellipse cx="205" cy="194" rx="22" ry="10" transform="rotate(-32 205 194)" fill="#E0B977" stroke="#9B8756" stroke-width="2"/>
            <path d="M190 207c9-8 18-13 28-16" stroke="#F7E8BE" stroke-width="2" stroke-linecap="round"/>
            <circle cx="136" cy="78" r="4" fill="#F6F8CE"/><circle cx="226" cy="148" r="4" fill="#F6F8CE"/><circle cx="137" cy="223" r="4" fill="#F6F8CE"/><circle cx="60" cy="149" r="3" fill="#4C8C6A"/>
          </svg>
          <span class="art-chip one">细胞 · 代谢 <strong>01</strong></span>
          <span class="art-chip two">遗传 · 进化 <strong>02</strong></span>
          <span class="art-chip three">生命在细节里</span>
        </div>
      </section>

      <section class="metrics-grid" aria-label="学习统计">
        <article class="metric-card"><div class="metric-top"><span>最佳成绩</span><span class="metric-icon">${icon("score")}</span></div><div class="metric-value">${examCount ? best : "--"}<small style="font-size:12px;color:var(--muted);font-weight:600"> ${examCount ? "/ 100" : ""}</small></div><div class="metric-caption">${examCount ? "继续挑战更高分" : "完成第一张试卷后解锁"}</div></article>
        <article class="metric-card"><div class="metric-top"><span>平均得分</span><span class="metric-icon">${icon("check")}</span></div><div class="metric-value">${examCount ? average : "--"}<small style="font-size:12px;color:var(--muted);font-weight:600"> ${examCount ? "分" : ""}</small></div><div class="metric-caption">${examCount ? `已完成 ${examCount} 次模拟` : "你的进步会记录在这里"}</div></article>
        <article class="metric-card"><div class="metric-top"><span>待复习错题</span><span class="metric-icon">${icon("book")}</span></div><div class="metric-value">${state.wrongIds.length}<small style="font-size:12px;color:var(--muted);font-weight:600"> 题</small></div><div class="metric-caption">${state.wrongIds.length ? "练会一道，就少一道" : "错题会在交卷后自动收集"}</div></article>
        <article class="metric-card"><div class="metric-top"><span>练习正确率</span><span class="metric-icon">${icon("clock")}</span></div><div class="metric-value">${examCount ? accuracy : "--"}<small style="font-size:12px;color:var(--muted);font-weight:600"> ${examCount ? "%" : ""}</small></div><div class="metric-caption">基于已完成的模拟试卷</div></article>
      </section>

      <section class="dashboard-columns">
        <article class="panel">
          <div class="section-heading"><div><h2>知识地图</h2><p>沿着生命科学的脉络，稳步建立理解</p></div><span class="eyebrow">STUDY PATH</span></div>
          <div class="topic-list">
            <div class="topic-card"><span class="topic-symbol">◉</span><div><div class="topic-name">分子与细胞</div><div class="topic-detail">结构 · 代谢 · 分裂</div></div></div>
            <div class="topic-card"><span class="topic-symbol">⌘</span><div><div class="topic-name">遗传与进化</div><div class="topic-detail">遗传规律 · 分子基础</div></div></div>
            <div class="topic-card"><span class="topic-symbol">❋</span><div><div class="topic-name">稳态与调节</div><div class="topic-detail">神经 · 体液 · 免疫</div></div></div>
            <div class="topic-card"><span class="topic-symbol">⌁</span><div><div class="topic-name">生物与环境</div><div class="topic-detail">种群 · 生态系统</div></div></div>
          </div>
        </article>
        <article class="panel practice-banner">
          <div><div class="eyebrow">LEARN FROM EVERY MISTAKE</div><h3>错题不是终点，<br>是下一次进步的起点。</h3><p>${state.wrongIds.length ? `你的错题本里有 ${state.wrongIds.length} 道待复习题，花几分钟重新挑战。` : "完成模拟试卷后，系统会自动整理错题并附上解析。"}</p><button class="button" data-view="wrongbook">打开我的错题 <span aria-hidden="true">→</span></button></div>
          <span class="banner-sprig" aria-hidden="true">✳</span>
        </article>
      </section>
      <div class="footer-note">专注理解，稳步前行 · 学习记录仅保存在当前浏览器</div>
    </main>`;
}

function renderFeedback(question, result) {
  if (!result) return "";
  const allCorrect = result.correct;
  const summary = allCorrect ? "回答正确" : `本题得分 ${result.earned} / ${result.maximum}`;
  const explanation = question.kind === "choice"
    ? result.items[0].explanation
    : result.items.map((item, index) => `${index + 1}. ${item.correct ? "正确" : `参考答案：${escapeHtml(item.answer)}`} — ${escapeHtml(item.explanation)}`).join("<br>");
  return `<div class="feedback ${allCorrect ? "correct" : "incorrect"}"><span class="feedback-icon">${allCorrect ? "✓" : "!"}</span><div><strong>${summary}</strong><p>${explanation}</p></div><span class="result-points">${result.earned}/${result.maximum}</span></div>`;
}

function renderQuestion(question, config) {
  const mode = config.mode || "exam";
  const answers = config.answers || {};
  const answer = getQuestionAnswer(answers, question);
  const frozen = Boolean(config.frozen);
  const result = config.result || null;
  const flagged = config.flagged || false;
  const shortQuestionNumber = question.id.slice(1);
  const qTitle = question.context
    ? `<p class="question-title">${escapeHtml(question.title)}</p><p class="question-context">${escapeHtml(question.context)}</p>`
    : `<p class="question-title">${escapeHtml(question.title)}</p>`;
  let responseFields = "";
  if (question.kind === "choice") {
    responseFields = `<div class="options">${question.choices.map((choice, index) => {
      const checked = String(answer) === String(index);
      const inputId = `${mode}-${question.id}-${index}`;
      return `<label class="option ${checked ? "selected" : ""}" for="${inputId}"><input id="${inputId}" type="radio" name="${mode}-${question.id}" value="${index}" data-${mode}-question="${question.id}" ${checked ? "checked" : ""} ${frozen ? "disabled" : ""}><span class="option-letter">${LETTERS[index]}</span><span>${escapeHtml(choice)}</span></label>`;
    }).join("")}</div>`;
  } else {
    responseFields = `<div class="subparts">${question.parts.map((part, index) => {
      const inputId = `${mode}-${part.id}`;
      const value = answer[part.id] || "";
      return `<div class="subpart"><span class="subpart-index">${String.fromCharCode(97 + index)}</span><div class="subpart-main"><label class="subpart-label" for="${inputId}">${escapeHtml(part.label)} <span class="question-points">(${part.points} 分)</span></label><input class="answer-input" id="${inputId}" type="text" maxlength="80" placeholder="输入你的答案" value="${escapeHtml(value)}" data-${mode}-question="${question.id}" data-${mode}-part="${part.id}" ${frozen ? "disabled" : ""}></div></div>`;
    }).join("")}</div>`;
  }
  const flagButton = mode === "exam" && !config.submitted
    ? `<button class="flag-button ${flagged ? "active" : ""}" data-action="toggle-flag" data-id="${question.id}" aria-pressed="${flagged}">${flagged ? "⚑ 已标记" : "⚐ 标记"}</button>`
    : "";
  const scoreLabel = config.submitted && result ? `${result.earned} / ${result.maximum} 分` : `${question.points} 分`;
  const cardClass = result ? (result.correct ? "is-correct" : "is-incorrect") : "";
  return `<article class="question-card ${flagged ? "flagged" : ""} ${cardClass}" id="question-${question.id}" data-question-card="${question.id}">
    <div class="question-top"><div class="question-number"><span class="number-badge">${escapeHtml(shortQuestionNumber)}</span><span class="question-category">${escapeHtml(question.topic)} · ${question.kind === "choice" ? "单项选择" : "综合填答"}</span></div><span class="question-points">${scoreLabel}</span>${flagButton}</div>
    ${qTitle}
    ${responseFields}
    ${renderFeedback(question, result)}
  </article>`;
}

function renderExam() {
  if (!state.exam) {
    return `<main class="page-width"><div class="empty-state"><div><div class="empty-icon">✦</div><h3>开始一场模拟练习</h3><p>完成一套江苏风格的 100 分生物模拟卷，系统会为你自动批阅并收集错题。</p><button class="button button-primary" data-action="start-exam">开始模拟答题</button></div></div></main>`;
  }
  const { done, percent } = examProgress();
  const submitted = state.exam.submitted;
  const result = state.exam.result;
  const remaining = remainingSeconds();
  const choices = CHOICE_QUESTIONS.map((question) => renderQuestion(question, {
    mode: "exam", answers: state.exam.answers, frozen: submitted, submitted,
    result: submitted && result ? result.byQuestion[question.id] : null,
    flagged: state.exam.flags.includes(question.id)
  })).join("");
  const written = WRITTEN_QUESTIONS.map((question) => renderQuestion(question, {
    mode: "exam", answers: state.exam.answers, frozen: submitted, submitted,
    result: submitted && result ? result.byQuestion[question.id] : null,
    flagged: state.exam.flags.includes(question.id)
  })).join("");
  return `<main class="page-width">
    <div class="page-head-row"><div><div class="eyebrow">JIANGSU MOCK EXAM · 100 POINTS</div><h1 class="page-heading">${submitted ? "本次模拟成绩" : "江苏生物 · 综合模拟卷"}</h1><p class="page-intro">${submitted ? "查看每题解析，错题已自动加入复习清单。" : "共 20 题 · 单选题 30 分 · 综合题 70 分 · 建议用时 75 分钟"}</p></div><button class="button button-secondary" data-view="home">返回总览</button></div>
    ${submitted ? `<div class="submitted-banner"><div><div class="submitted-score">${result.score}<small style="font-size:13px"> / 100 分</small></div><div class="submitted-copy">答对 ${result.correctItems} / ${result.totalItems} 个评分点 · 本次用时 ${formatTime(state.exam.elapsedSeconds || 0)}</div></div><button class="button button-primary" data-action="start-exam">再做一套</button></div>` : ""}
    <div class="exam-layout">
      <div class="exam-content">
        <section class="exam-section"><div class="exam-section-heading"><h2>一、单项选择题</h2><span>共 15 题，每题 2 分 · 共 30 分</span></div>${choices}</section>
        <section class="exam-section"><div class="exam-section-heading"><h2>二、综合题</h2><span>共 5 题 · 共 70 分</span></div>${written}</section>
      </div>
      <aside class="exam-sidebar" aria-label="答题进度">
        <section class="side-card">
          <div class="timer-label">${submitted ? "本次成绩" : "剩余时间"}</div><div id="timer" class="timer-value ${!submitted && remaining < 300 ? "urgent" : ""}">${submitted ? `${result.score} 分` : formatTime(remaining)}</div>
          ${submitted ? "" : `<div class="progress-head"><span>答题进度</span><strong id="progress-label">${done} / ${QUESTIONS.length}</strong></div><div class="progress-track"><div id="progress-bar" class="progress-bar" style="width:${percent}%"></div></div>`}
          ${submitted ? `<div class="progress-head"><span>答对评分点</span><strong>${result.correctItems} / ${result.totalItems}</strong></div>` : ""}
        </section>
        <section class="side-card map-card"><div class="progress-head"><strong>题号导航</strong><span>橙色为已标记</span></div><div class="question-map">${QUESTIONS.map((question, index) => {
          const answered = questionAnswerComplete(question, state.exam.answers);
          const flagged = state.exam.flags.includes(question.id);
          const status = submitted && result.byQuestion[question.id] ? (result.byQuestion[question.id].correct ? " ✓" : " !") : "";
          return `<button class="map-button ${flagged ? "flagged" : answered ? "answered" : ""}" data-jump="${question.id}" aria-label="跳转到第 ${index + 1} 题">${index + 1}${status}</button>`;
        }).join("")}</div><p class="exam-help">绿色为已作答；点击题号可快速定位。综合题需填写全部小题才计入进度。</p></section>
        ${submitted ? `<section class="side-card"><div class="progress-head"><strong>错题收集</strong><span>${result.wrongIds.length} 题新增</span></div><button class="button button-secondary button-full" style="margin-top:13px" data-view="wrongbook">查看错题本 →</button></section>` : `<section class="side-card"><div class="score-preview"><span>本卷满分</span><strong>100 分</strong></div><button class="button button-primary button-full" data-action="submit-exam">交卷并查看成绩</button><p class="exam-help">未填写答案按 0 分计。交卷后可查看每题解析。</p></section>`}
      </aside>
    </div>
    <div class="footer-note">江苏风格模拟练习 · 单选题答案自动评分，综合题按关键答案匹配得分</div>
  </main>`;
}

function renderWrongbook() {
  const ids = state.wrongIds;
  if (!ids.length) {
    return `<main class="page-width"><div class="page-head-row"><div><div class="eyebrow">REVIEW & GROW</div><h1 class="page-heading">我的错题本</h1><p class="page-intro">每一次订正，都是把知识变成自己的过程。</p></div></div><div class="empty-state"><div><div class="empty-icon">✧</div><h3>错题本暂时空空的</h3><p>先完成一套模拟试卷，答错或漏答的题目会自动收录在这里。</p><button class="button button-primary" data-action="start-exam">${state.exam && !state.exam.submitted ? "继续答题" : "开始模拟练习"}</button></div></div></main>`;
  }
  const rows = ids.map((id) => {
    const question = getQuestion(id);
    const mistake = state.mistakes[id] || { count: 1 };
    const summary = question.kind === "choice" ? question.title : question.title;
    return `<article class="wrong-row"><div class="wrong-row-main"><div class="wrong-row-meta"><span class="wrong-tag">${escapeHtml(question.topic)}</span><span>错 ${mistake.count} 次</span></div><div class="wrong-row-title">${escapeHtml(summary)}</div></div><button class="button button-quiet" data-action="practice-one" data-id="${question.id}">回看并重练 →</button></article>`;
  }).join("");
  return `<main class="page-width"><div class="page-head-row"><div><div class="eyebrow">REVIEW & GROW</div><h1 class="page-heading">我的错题本</h1><p class="page-intro">针对薄弱知识点，逐题回看答案与解析；答对后会自动从待复习列表移除。</p></div><button class="button button-primary" data-action="practice-all">开始错题练习 <span aria-hidden="true">→</span></button></div>
    <section class="wrong-summary"><div><h2>把错题练会，进步看得见。</h2><p>错题来自模拟试卷，按知识主题整理。完成重练并答对后，该题会从待复习清单中移除。</p></div><div class="wrong-count"><strong>${ids.length}</strong><span>待复习</span></div></section>
    <section class="wrong-list" aria-label="待复习错题">${rows}</section>
    <div class="footer-note">错题与练习记录保存在当前浏览器中</div>
  </main>`;
}

function renderPractice() {
  const question = currentPracticeQuestion();
  if (!question) {
    currentView = "wrongbook";
    return renderWrongbook();
  }
  const practice = state.practice;
  const checked = practice.checked;
  const pendingCount = state.wrongIds.length;
  const result = checked || null;
  return `<main class="page-width"><div class="practice-layout">
    <div class="page-head-row"><div><div class="eyebrow">WRONG ANSWER REVIEW</div><h1 class="page-heading">错题再练</h1><p class="page-intro">先独立回忆，再对照解析，理解为什么错。</p></div><button class="button button-secondary" data-view="wrongbook">退出练习</button></div>
    <div class="practice-progress"><span>第 ${practice.index + 1} 题 · ${escapeHtml(question.topic)}</span><span>${pendingCount} 道待掌握</span></div>
    <div class="progress-track"><div class="progress-bar" style="width:${Math.round((practice.mastered.length / Math.max(1, practice.ids.length)) * 100)}%"></div></div>
    <section class="practice-card">${renderQuestion(question, { mode: "practice", answers: { [question.id]: practice.answer || {} }, frozen: Boolean(checked), result })}</section>
    <div class="practice-actions"><button class="button button-secondary" data-view="wrongbook">返回错题本</button>${checked
      ? `<button class="button ${checked.correct ? "button-primary" : "button-secondary"}" data-action="next-practice">${state.wrongIds.length ? (checked.correct ? "继续下一题 →" : "继续其他错题 →") : "完成复习 ✓"}</button>`
      : `<button class="button button-primary" data-action="check-practice">检查答案</button>`}</div>
    <div class="footer-note">输入答案后检查；综合题逐小题按关键答案匹配</div>
  </div></main>`;
}

function render() {
  const page = currentView === "exam" ? renderExam() : currentView === "wrongbook" ? renderWrongbook() : currentView === "practice" ? renderPractice() : renderHome();
  document.getElementById("app").innerHTML = `${renderHeader()}${page}`;
  updateSaveIndicator();
  setupTimer();
}

function updateSaveIndicator() {
  const indicator = document.querySelector(".save-indicator");
  if (!indicator) return;
  indicator.classList.toggle("error", Boolean(storageIssue));
  indicator.title = storageIssue || "使用浏览器本地存储保存学习记录";
  indicator.lastChild.textContent = storageIssue ? "本地保存异常" : "进度已保存";
}

function showToast(message, isError) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.toggle("error", Boolean(isError));
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 3200);
}

function setupTimer() {
  if (window.bioTimer) window.clearInterval(window.bioTimer);
  if (currentView !== "exam" || !state.exam || state.exam.submitted) return;
  window.bioTimer = window.setInterval(() => {
    const timer = document.getElementById("timer");
    if (!timer) return;
    const seconds = remainingSeconds();
    timer.textContent = formatTime(seconds);
    timer.classList.toggle("urgent", seconds < 300);
    if (seconds <= 0) {
      window.clearInterval(window.bioTimer);
      submitExam(true);
      showToast("考试时间结束，系统已自动交卷。");
    }
  }, 1000);
}

function setExamAnswer(target) {
  const questionId = target.dataset.examQuestion;
  if (!questionId || !state.exam || state.exam.submitted) return;
  if (target.dataset.examPart) {
    const questionAnswers = { ...(state.exam.answers[questionId] || {}) };
    questionAnswers[target.dataset.examPart] = target.value;
    state.exam.answers[questionId] = questionAnswers;
  } else {
    state.exam.answers[questionId] = target.value;
  }
  persist();
  const card = target.closest(".question-card");
  if (card && target.type === "radio") {
    card.querySelectorAll(".option").forEach((option) => option.classList.toggle("selected", option.contains(target) || option.querySelector("input")?.checked));
  }
  updateExamProgress();
}

function setPracticeAnswer(target) {
  const questionId = target.dataset.practiceQuestion;
  if (!questionId || !state.practice || state.practice.checked) return;
  if (target.dataset.practicePart) {
    state.practice.answer = { ...(state.practice.answer || {}), [target.dataset.practicePart]: target.value };
  } else {
    state.practice.answer = target.value;
  }
  persist();
}

function updateExamProgress() {
  const label = document.getElementById("progress-label");
  const bar = document.getElementById("progress-bar");
  if (!label || !bar) return;
  const progress = examProgress();
  label.textContent = `${progress.done} / ${QUESTIONS.length}`;
  bar.style.width = `${progress.percent}%`;
  QUESTIONS.forEach((question, index) => {
    const button = document.querySelector(`[data-jump="${question.id}"]`);
    if (button) button.classList.toggle("answered", questionAnswerComplete(question, state.exam.answers) && !state.exam.flags.includes(question.id));
  });
}

function handleClick(event) {
  const viewButton = event.target.closest("[data-view]");
  if (viewButton) {
    event.preventDefault();
    const destination = viewButton.dataset.view;
    if (destination === "exam" && !state.exam) {
      startExam();
      return;
    }
    currentView = destination;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const jumpButton = event.target.closest("[data-jump]");
  if (jumpButton) {
    document.getElementById(`question-${jumpButton.dataset.jump}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;
  switch (actionButton.dataset.action) {
    case "start-exam":
      startExam();
      break;
    case "submit-exam":
      submitExam(false);
      break;
    case "toggle-flag": {
      const id = actionButton.dataset.id;
      state.exam.flags = state.exam.flags.includes(id) ? state.exam.flags.filter((flag) => flag !== id) : [...state.exam.flags, id];
      persist();
      render();
      break;
    }
    case "practice-all":
      beginWrongPractice();
      break;
    case "practice-one":
      beginWrongPractice(actionButton.dataset.id);
      break;
    case "check-practice":
      checkPractice();
      break;
    case "next-practice":
      nextPractice();
      break;
    default:
      break;
  }
}

function handleAnswerEvent(event) {
  const target = event.target;
  if (target.matches("[data-exam-question]")) setExamAnswer(target);
  if (target.matches("[data-practice-question]")) setPracticeAnswer(target);
}

function resizeCursorCanvas() {
  if (!cursorCanvas || !cursorContext) return;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  cursorCanvas.width = Math.round(window.innerWidth * scale);
  cursorCanvas.height = Math.round(window.innerHeight * scale);
  cursorContext.setTransform(scale, 0, 0, scale, 0, 0);
}

function drawCursorTrail() {
  cursorFrame = 0;
  if (!cursorCanvas || !cursorContext) return;
  const context = cursorContext;
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  context.globalCompositeOperation = "lighter";

  cursorParticles = cursorParticles.filter((particle) => particle.age < particle.life);
  cursorParticles.forEach((particle) => {
    particle.age += 1;
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vx *= 0.985;
    particle.vy *= 0.985;
    const opacity = 1 - particle.age / particle.life;
    const radius = particle.size * opacity;

    context.globalAlpha = opacity;
    context.fillStyle = particle.color;
    context.shadowColor = particle.color;
    context.shadowBlur = 13 * opacity;
    context.beginPath();
    context.arc(particle.x, particle.y, Math.max(0.35, radius), 0, Math.PI * 2);
    context.fill();

    context.globalAlpha = opacity * 0.72;
    context.lineWidth = 0.7;
    context.beginPath();
    context.moveTo(particle.x - radius * 2.5, particle.y);
    context.lineTo(particle.x + radius * 2.5, particle.y);
    context.moveTo(particle.x, particle.y - radius * 2.5);
    context.lineTo(particle.x, particle.y + radius * 2.5);
    context.strokeStyle = particle.color;
    context.stroke();
  });

  context.globalAlpha = 1;
  context.shadowBlur = 0;
  context.globalCompositeOperation = "source-over";
  if (cursorParticles.length) cursorFrame = window.requestAnimationFrame(drawCursorTrail);
}

function addCursorTrail(event) {
  if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(pointer: coarse)").matches) return;
  const point = { x: event.clientX, y: event.clientY };
  const start = previousPointer || point;
  const distance = Math.hypot(point.x - start.x, point.y - start.y);
  const count = Math.max(1, Math.min(4, Math.ceil(distance / 12)));

  for (let index = 0; index < count; index += 1) {
    const progress = (index + 1) / count;
    cursorParticles.push({
      x: start.x + (point.x - start.x) * progress + (Math.random() - 0.5) * 5,
      y: start.y + (point.y - start.y) * progress + (Math.random() - 0.5) * 5,
      vx: (Math.random() - 0.5) * 0.8,
      vy: -0.25 - Math.random() * 0.75,
      size: 1.4 + Math.random() * 2.1,
      age: 0,
      life: 30 + Math.random() * 24,
      color: TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)]
    });
  }

  if (cursorParticles.length > 110) cursorParticles.splice(0, cursorParticles.length - 110);
  previousPointer = point;
  if (!cursorFrame) cursorFrame = window.requestAnimationFrame(drawCursorTrail);
}

function initCursorTrail() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(pointer: coarse)").matches) return;
  cursorCanvas = document.getElementById("cursor-trail");
  cursorContext = cursorCanvas ? cursorCanvas.getContext("2d") : null;
  if (!cursorCanvas || !cursorContext) return;
  resizeCursorCanvas();
  window.addEventListener("resize", resizeCursorCanvas, { passive: true });
  window.addEventListener("pointermove", addCursorTrail, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { previousPointer = null; });
  window.addEventListener("blur", () => {
    previousPointer = null;
    cursorParticles = [];
    if (cursorFrame) window.cancelAnimationFrame(cursorFrame);
    cursorFrame = 0;
    cursorContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
  });
}

function init() {
  try {
    assertExamConfiguration();
  } catch (error) {
    document.getElementById("app").innerHTML = `<main class="page-width"><div class="empty-state"><div><h1>试卷配置错误</h1><p>${escapeHtml(error.message)}</p></div></div></main>`;
    return;
  }
  const app = document.getElementById("app");
  app.addEventListener("click", handleClick);
  app.addEventListener("input", handleAnswerEvent);
  app.addEventListener("change", handleAnswerEvent);
  initCursorTrail();
  render();
  if (storageIssue) showToast(storageIssue, true);
}

init();
