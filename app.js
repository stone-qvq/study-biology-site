const QUESTION_BANK = [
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
    id: "q16", kind: "written", topic: "光合作用", points: 14,
    title: "某同学研究光照强度对植物叶片光合作用的影响。光合作用包含光反应和碳反应两个阶段。",
    context: "叶绿体类囊体薄膜上的色素吸收光能，水参与光反应；碳反应利用 CO₂ 合成有机物。请根据所学完成填空。",
    parts: [
      { id: "q16a", label: "光反应中，释放的氧气直接来自哪种物质？", points: 4, accepted: ["水", "H2O"], answer: "水（H₂O）", explanation: "光反应中水在光照下分解，释放氧气并产生还原氢。" },
      { id: "q16b", label: "碳反应中，CO₂ 与哪种五碳化合物结合？", points: 5, accepted: ["核酮糖二磷酸", "RuBP", "五碳化合物"], answer: "核酮糖二磷酸（RuBP）", explanation: "CO₂ 与核酮糖二磷酸（RuBP）结合，形成两个三碳化合物。" },
      { id: "q16c", label: "在其他条件不变、光照突然减弱后，短时间内叶绿体中 C₃ 含量如何变化？", points: 5, accepted: ["增加", "升高", "增多"], answer: "增加", explanation: "光反应减弱使 ATP 和 NADPH 供应减少，C₃ 还原受阻，而 CO₂ 固定短时间内仍可进行，因此 C₃ 增加。" }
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
    id: "q20", kind: "written", topic: "实验探究", points: 14,
    title: "为探究不同光照强度对某植物幼苗净光合速率的影响，研究小组设计了水培实验。",
    context: "可调节光源强度并测量单位时间内培养液中溶解氧的变化。请写出实验设计中的关键要素。",
    parts: [
      { id: "q20a", label: "本实验的自变量是什么？", points: 4, accepted: ["光照强度", "光强"], answer: "光照强度", explanation: "实验中人为改变的因素是光照强度，即自变量。" },
      { id: "q20b", label: "若以溶解氧变化表征净光合速率，应将哪个测量量作为因变量？", points: 4, accepted: ["溶解氧变化量", "单位时间溶解氧变化量", "氧气释放量", "净光合速率"], answer: "单位时间溶解氧变化量", explanation: "因变量是随光照强度改变而测量的指标，可用单位时间溶解氧变化量表征净光合速率。" },
      { id: "q20c", label: "除光照强度外，温度、CO₂ 浓度等条件应如何设置？", points: 3, accepted: ["保持相同", "相同", "保持一致", "一致"], answer: "保持相同", explanation: "控制无关变量，除自变量外的其他条件应保持相同，确保实验结果可比较。" },
      { id: "q20d", label: "每种光照条件下应设置多少次及以上重复实验，以减小偶然误差？", points: 3, accepted: ["3", "三", "3次", "三次", "3次及以上", "三次及以上", "至少3次", "至少三次", "3次重复", "三次重复"], answer: "3 次及以上", explanation: "每个处理组设置多次重复，通常至少 3 次，有助于减小偶然误差并提高结果可靠性。" }
    ]
  },
  {
    id: "q21", kind: "choice", topic: "光合作用", points: 2,
    title: "叶绿体中，吸收光能的色素主要分布在",
    choices: ["叶绿体外膜", "类囊体薄膜", "叶绿体基质", "核膜"],
    answer: 1,
    explanation: "叶绿素和类胡萝卜素分布在类囊体薄膜上，吸收光能并参与光反应。"
  },
  {
    id: "q22", kind: "choice", topic: "物质运输", points: 2,
    title: "下列跨膜运输方式中，需要载体蛋白并消耗 ATP 的是",
    choices: ["氧气扩散进入细胞", "水分子通过通道蛋白", "Na⁺/K⁺ 泵运输离子", "葡萄糖顺浓度梯度进入细胞"],
    answer: 2,
    explanation: "Na⁺/K⁺ 泵逆浓度梯度运输离子，属于主动运输，需要载体蛋白并消耗 ATP。"
  },
  {
    id: "q23", kind: "choice", topic: "酶与代谢", points: 2,
    title: "酶能够提高化学反应速率，主要是因为酶可以",
    choices: ["降低化学反应的活化能", "增加反应物的总能量", "改变反应的平衡点", "使所有反应都不需要能量"],
    answer: 0,
    explanation: "酶通过降低反应所需的活化能提高反应速率，但不改变反应的平衡点。"
  },
  {
    id: "q24", kind: "choice", topic: "光合作用", points: 2,
    title: "光合作用光反应产生的 O₂ 主要来自",
    choices: ["CO₂ 的分解", "H₂O 的光解", "葡萄糖的氧化", "叶绿素的分解"],
    answer: 1,
    explanation: "光反应中水在光照下分解，释放氧气并形成 NADPH。"
  },
  {
    id: "q25", kind: "choice", topic: "细胞呼吸", points: 2,
    title: "有氧呼吸和无氧呼吸的第一阶段共同发生在",
    choices: ["线粒体基质", "线粒体内膜", "细胞质基质", "叶绿体基质"],
    answer: 2,
    explanation: "有氧呼吸和无氧呼吸的第一阶段都是糖酵解，发生在细胞质基质中。"
  },
  {
    id: "q26", kind: "choice", topic: "细胞分裂", points: 2,
    title: "某体细胞含有 8 条染色体，在有丝分裂中期该细胞的染色体数目是",
    choices: ["8 条", "16 条", "4 条", "32 条"],
    answer: 0,
    explanation: "有丝分裂中期着丝粒尚未分裂，染色体数目仍为 8 条，每条染色体含两条姐妹染色单体。"
  },
  {
    id: "q27", kind: "choice", topic: "减数分裂", points: 2,
    title: "减数分裂过程中，同源染色体分离并分别进入子细胞发生在",
    choices: ["减数第一次分裂前期", "减数第一次分裂中期", "减数第二次分裂后期", "减数第一次分裂后期"],
    answer: 3,
    explanation: "减数第一次分裂后期，同源染色体分离并移向细胞两极，非同源染色体自由组合。"
  },
  {
    id: "q28", kind: "choice", topic: "遗传信息", points: 2,
    title: "真核细胞中，翻译过程的主要场所是",
    choices: ["细胞核", "核糖体", "高尔基体", "溶酶体"],
    answer: 1,
    explanation: "核糖体是翻译的场所，mRNA 上的密码子指导氨基酸依次连接形成多肽。"
  },
  {
    id: "q29", kind: "choice", topic: "遗传信息", points: 2,
    title: "在真核细胞中，DNA 上的遗传信息转录形成 RNA 时需要的主要酶是",
    choices: ["DNA 连接酶", "限制性核酸内切酶", "逆转录酶", "RNA 聚合酶"],
    answer: 3,
    explanation: "RNA 聚合酶以 DNA 的一条链为模板，催化 RNA 的合成。"
  },
  {
    id: "q30", kind: "choice", topic: "遗传规律", points: 2,
    title: "基因型为 Aa 的个体产生 A 和 a 两种配子的比例通常为",
    choices: ["1∶1", "3∶1", "1∶2∶1", "2∶1"],
    answer: 0,
    explanation: "减数分裂形成配子时，等位基因随同源染色体分离，A 和 a 配子比例为 1∶1。"
  },
  {
    id: "q31", kind: "choice", topic: "遗传规律", points: 2,
    title: "基因型为 Aa 的个体与 aa 个体杂交，后代显性性状与隐性性状的比例为",
    choices: ["3∶1", "1∶1", "1∶2∶1", "全为显性"],
    answer: 1,
    explanation: "Aa 产生 A 和 a 两种比例相等的配子，aa 只产生 a 配子，后代性状比为 1∶1。"
  },
  {
    id: "q32", kind: "choice", topic: "伴性遗传", points: 2,
    title: "红绿色盲为伴 X 染色体隐性遗传。色盲男性与基因型正常的纯合女性婚配，后代中",
    choices: ["所有儿子均色盲", "所有女儿均色盲", "所有儿子和女儿均正常", "女儿均为携带者，儿子均正常"],
    answer: 3,
    explanation: "父亲将 Y 染色体传给儿子、携带色盲基因的 X 染色体传给女儿；母亲提供正常 X，因此儿子正常、女儿为携带者。"
  },
  {
    id: "q33", kind: "choice", topic: "生物进化", points: 2,
    title: "现代生物进化理论中，自然选择直接作用于",
    choices: ["种群的基因频率", "个体的表现型", "生物的全部基因", "物种形成的结果"],
    answer: 1,
    explanation: "自然选择直接作用于个体的表现型，进而导致种群基因频率定向改变。"
  },
  {
    id: "q34", kind: "choice", topic: "生态系统", points: 2,
    title: "豆科植物根瘤中的根瘤菌能够将大气中的 N₂ 转化为含氮化合物，这一过程称为",
    choices: ["生物固氮", "硝化作用", "反硝化作用", "氨化作用"],
    answer: 0,
    explanation: "根瘤菌等固氮微生物将大气中的氮转化为生物可以利用的含氮化合物，称为生物固氮。"
  },
  {
    id: "q35", kind: "choice", topic: "生态系统", points: 2,
    title: "在一个相对稳定的生态系统中，碳元素从无机环境进入生物群落主要依靠",
    choices: ["分解作用", "呼吸作用", "光合作用", "蒸腾作用"],
    answer: 2,
    explanation: "生产者通过光合作用固定 CO₂，使碳元素从无机环境进入生物群落。"
  },
  {
    id: "q36", kind: "choice", topic: "稳态调节", points: 2,
    title: "健康人体血糖浓度升高时，机体通常会",
    choices: ["减少胰岛素分泌", "增加胰岛素分泌以促进血糖降低", "增加胰高血糖素分泌", "停止细胞摄取葡萄糖"],
    answer: 1,
    explanation: "血糖升高可刺激胰岛 B 细胞分泌胰岛素，促进组织细胞摄取和利用葡萄糖，使血糖下降。"
  },
  {
    id: "q37", kind: "choice", topic: "植物激素", points: 2,
    title: "植物根对生长素较敏感。较高浓度生长素对根生长的作用通常是",
    choices: ["促进作用更强", "抑制作用", "没有任何作用", "只促进细胞分裂"],
    answer: 1,
    explanation: "生长素的作用具有两重性，较高浓度通常抑制根的生长，较低浓度可促进生长。"
  },
  {
    id: "q38", kind: "choice", topic: "植物生命活动调节", points: 2,
    title: "植物感受昼夜长短变化并调节开花的现象称为",
    choices: ["向光性", "顶端优势", "光周期现象", "根的向地性"],
    answer: 2,
    explanation: "植物通过感受昼夜长短变化调节开花，称为光周期现象。"
  },
  {
    id: "q39", kind: "choice", topic: "免疫调节", points: 2,
    title: "接种疫苗后，机体能够在再次接触相同抗原时更快产生免疫应答，主要与哪类细胞有关？",
    choices: ["吞噬细胞", "记忆细胞", "红细胞", "浆细胞本身长期存活"],
    answer: 1,
    explanation: "初次免疫后形成的记忆细胞可长期存在，再次遇到相同抗原时能迅速增殖分化。"
  },
  {
    id: "q40", kind: "choice", topic: "生物技术", points: 2,
    title: "PCR 扩增 DNA 时，使双链 DNA 解开成单链的关键步骤是",
    choices: ["延伸", "退火", "连接", "变性"],
    answer: 3,
    explanation: "PCR 的变性步骤通过高温使 DNA 双链解开，退火时引物与模板结合，延伸时 DNA 聚合酶合成新链。"
  },
  {
    id: "q41", kind: "written", topic: "酶与代谢", points: 14,
    title: "研究人员测定某种蛋白酶在不同温度下的催化效果，结果显示 37℃ 时反应速率最高。",
    context: "实验过程中，除温度外，酶浓度、底物浓度和反应时间均保持一致。",
    parts: [
      { id: "q41a", label: "本实验研究的自变量是什么？", points: 4, accepted: ["温度"], answer: "温度", explanation: "实验中被主动改变的因素是温度。" },
      { id: "q41b", label: "该酶在实验条件下的最适温度约为多少？", points: 4, accepted: ["37", "37℃", "37摄氏度"], answer: "37℃", explanation: "题干中 37℃ 时反应速率最高，因此该组实验范围内的最适温度约为 37℃。" },
      { id: "q41c", label: "若温度过高导致反应速率下降，通常是酶的什么性质发生了变化？", points: 6, accepted: ["空间结构被破坏", "空间结构改变", "酶变性", "酶的空间结构被破坏"], answer: "酶的空间结构被破坏", explanation: "高温可破坏酶的空间结构，使活性部位改变，酶活性降低甚至丧失。" }
    ]
  },
  {
    id: "q42", kind: "written", topic: "细胞呼吸", points: 14,
    title: "细胞呼吸为生命活动提供能量，不同条件下有氧呼吸和无氧呼吸的产物有所不同。",
    context: "酵母菌既可以进行有氧呼吸，也可以在缺氧条件下进行无氧呼吸。",
    parts: [
      { id: "q42a", label: "有氧呼吸和无氧呼吸的第一阶段都发生在细胞的哪个部位？", points: 4, accepted: ["细胞质基质", "细胞质"], answer: "细胞质基质", explanation: "两种呼吸方式的第一阶段都是糖酵解，发生在细胞质基质中。" },
      { id: "q42b", label: "有氧呼吸过程中，最终接受电子并形成水的物质是什么？", points: 4, accepted: ["氧气", "O2"], answer: "氧气（O₂）", explanation: "氧气是有氧呼吸电子传递链中的最终电子受体，与电子和 H⁺ 结合形成水。" },
      { id: "q42c", label: "酵母菌缺氧时进行无氧呼吸，产生的两种主要产物是什么？", points: 6, accepted: ["酒精和二氧化碳", "乙醇和二氧化碳"], answer: "酒精和二氧化碳", explanation: "酵母菌无氧呼吸产生酒精和二氧化碳，同时释放少量能量。" }
    ]
  },
  {
    id: "q43", kind: "written", topic: "减数分裂", points: 14,
    title: "减数分裂使生殖细胞中的染色体数目减半，并通过基因分离形成不同类型的配子。",
    context: "某生物体细胞的基因型为 Aa，且 A、a 位于一对同源染色体上。",
    parts: [
      { id: "q43a", label: "A 和 a 这对等位基因位于哪类染色体上？", points: 4, accepted: ["同源染色体", "一对同源染色体"], answer: "一对同源染色体", explanation: "等位基因位于一对同源染色体的相同位置上。" },
      { id: "q43b", label: "减数分裂过程中，细胞连续分裂几次？", points: 4, accepted: ["2", "两次", "二次"], answer: "两次", explanation: "减数分裂包含减数第一次分裂和减数第二次分裂，细胞连续分裂两次。" },
      { id: "q43c", label: "该个体形成的 A 型配子与 a 型配子的比例是多少？", points: 6, accepted: ["1:1", "1比1", "1/1"], answer: "1∶1", explanation: "减数分裂时等位基因随同源染色体分离，A 型和 a 型配子通常各占一半。" }
    ]
  },
  {
    id: "q44", kind: "written", topic: "遗传信息", points: 14,
    title: "基因表达包括转录和翻译两个主要过程，遗传信息由 DNA 传递到蛋白质。",
    context: "真核细胞中，DNA 主要位于细胞核，蛋白质合成需要 mRNA、tRNA 和核糖体参与。",
    parts: [
      { id: "q44a", label: "以 DNA 为模板合成 RNA 的过程称为什么？", points: 4, accepted: ["转录"], answer: "转录", explanation: "以 DNA 的一条链为模板合成 RNA 的过程称为转录。" },
      { id: "q44b", label: "以 mRNA 为模板合成多肽的过程称为什么？", points: 4, accepted: ["翻译"], answer: "翻译", explanation: "核糖体读取 mRNA 上的密码子并连接氨基酸，该过程称为翻译。" },
      { id: "q44c", label: "tRNA 在翻译过程中主要承担什么作用？", points: 6, accepted: ["转运氨基酸", "运输氨基酸", "携带氨基酸"], answer: "识别密码子并转运氨基酸", explanation: "tRNA 上的反密码子可与 mRNA 密码子配对，并将相应氨基酸运送到核糖体。" }
    ]
  },
  {
    id: "q45", kind: "written", topic: "生态系统", points: 14,
    title: "某森林生态系统中，绿色植物、昆虫、鸟类和土壤微生物共同构成复杂的食物网。",
    context: "生态系统通过能量流动、物质循环和信息传递维持相对稳定。",
    parts: [
      { id: "q45a", label: "生态系统中的绿色植物属于哪种成分？", points: 4, accepted: ["生产者"], answer: "生产者", explanation: "绿色植物能够通过光合作用制造有机物，是生态系统中的生产者。" },
      { id: "q45b", label: "食物链中能量流动的方向通常是单向还是循环？", points: 4, accepted: ["单向", "单向流动"], answer: "单向流动", explanation: "能量沿食物链单向流动，不能循环利用。" },
      { id: "q45c", label: "土壤微生物分解枯枝落叶，对生态系统的物质循环有什么作用？", points: 6, accepted: ["将有机物分解为无机物", "把有机物分解为无机物", "促进物质循环"], answer: "将有机物分解为无机物，促进物质循环", explanation: "分解者将有机物转化为无机物，使物质能够再次被生产者利用。" }
    ]
  },
  {
    id: "q46", kind: "written", topic: "稳态调节", points: 14,
    title: "人体通过神经—体液调节维持内环境相对稳定，血糖调节是其中的典型例子。",
    context: "进食后血糖升高，胰岛素分泌增加；运动或饥饿时，胰高血糖素分泌增加。",
    parts: [
      { id: "q46a", label: "血糖升高时，主要由胰岛哪类细胞分泌胰岛素？", points: 4, accepted: ["胰岛B细胞", "B细胞", "胰岛β细胞"], answer: "胰岛 B 细胞", explanation: "胰岛 B 细胞能够感受血糖变化并分泌胰岛素。" },
      { id: "q46b", label: "胰岛素对血糖浓度的总体作用是升高还是降低？", points: 4, accepted: ["降低", "使血糖降低"], answer: "降低", explanation: "胰岛素促进组织细胞摄取和利用葡萄糖，并促进合成糖原，使血糖降低。" },
      { id: "q46c", label: "血糖调节中的负反馈有助于将血糖维持在什么状态？", points: 6, accepted: ["相对稳定", "正常范围", "相对稳定状态"], answer: "相对稳定", explanation: "负反馈调节可减弱偏离，帮助血糖浓度维持在相对稳定的范围内。" }
    ]
  },
  {
    id: "q47", kind: "written", topic: "免疫调节", points: 14,
    title: "接种疫苗可使机体在初次接触抗原后形成免疫记忆，提高再次感染时的防御能力。",
    context: "疫苗通常包含经过处理的病原体成分或相关抗原，能够诱导特异性免疫应答。",
    parts: [
      { id: "q47a", label: "疫苗中的抗原可诱导机体产生哪一类特异性免疫应答？", points: 4, accepted: ["特异性免疫", "特异性免疫应答"], answer: "特异性免疫应答", explanation: "疫苗抗原可被免疫系统识别，诱导针对该抗原的特异性免疫应答。" },
      { id: "q47b", label: "初次免疫后，能够长期保留并识别相同抗原的细胞统称为什么？", points: 4, accepted: ["记忆细胞", "记忆B细胞和记忆T细胞", "记忆B细胞"], answer: "记忆细胞", explanation: "记忆 B 细胞和记忆 T 细胞能够在体内长期存在。" },
      { id: "q47c", label: "再次接触相同抗原时，记忆细胞使免疫应答在速度和强度上发生什么变化？", points: 6, accepted: ["更快更强", "更快、更强", "速度更快强度更大", "更迅速更强烈"], answer: "更快、更强", explanation: "记忆细胞可迅速增殖分化，产生更快、更强的二次免疫应答。" }
    ]
  },
  {
    id: "q48", kind: "written", topic: "植物激素", points: 14,
    title: "植物激素通过调节细胞分裂、伸长和分化等过程，影响植物生长发育。",
    context: "生长素、赤霉素和乙烯等激素在不同器官和发育阶段具有不同作用。",
    parts: [
      { id: "q48a", label: "植物茎在单侧光照射下，生长素较多的一侧通常是向光侧还是背光侧？", points: 4, accepted: ["背光侧"], answer: "背光侧", explanation: "单侧光会引起生长素向背光侧运输和分布。" },
      { id: "q48b", label: "能够促进果实成熟的植物激素是哪一种？", points: 4, accepted: ["乙烯"], answer: "乙烯", explanation: "乙烯可促进果实成熟，也参与植物衰老等过程。" },
      { id: "q48c", label: "赤霉素对植物生长发育的两种典型促进作用是什么？", points: 6, accepted: ["促进茎伸长和种子萌发", "促进茎秆伸长和种子萌发", "促进细胞伸长和种子萌发"], answer: "促进茎伸长和种子萌发", explanation: "赤霉素可促进茎秆伸长，也能促进种子萌发和果实发育。" }
    ]
  },
  {
    id: "q49", kind: "written", topic: "生物技术", points: 14,
    title: "基因工程可将目的基因导入受体细胞，使其表达并获得所需性状或产物。",
    context: "常见基因工程操作涉及目的基因获取、载体构建、导入受体细胞和筛选表达。",
    parts: [
      { id: "q49a", label: "能够识别特定 DNA 序列并切割 DNA 的工具酶是什么？", points: 4, accepted: ["限制性核酸内切酶", "限制酶", "限制性内切核酸酶"], answer: "限制性核酸内切酶", explanation: "限制性核酸内切酶可识别特定核苷酸序列并切割 DNA。" },
      { id: "q49b", label: "基因工程中常用的环状 DNA 运载工具是什么？", points: 4, accepted: ["质粒"], answer: "质粒", explanation: "质粒是常用的载体，能够携带目的基因进入受体细胞。" },
      { id: "q49c", label: "将胰岛素基因导入大肠杆菌后，可利用大肠杆菌完成哪项生产任务？", points: 6, accepted: ["生产胰岛素", "表达并生产胰岛素", "合成胰岛素"], answer: "表达并生产胰岛素", explanation: "目的基因在受体细胞中表达后，可利用微生物规模化生产相应蛋白质。" }
    ]
  },
  {
    id: "q50", kind: "written", topic: "实验探究", points: 14,
    title: "某小组探究不同 pH 对过氧化氢酶活性的影响，以单位时间产生的氧气量作为观测指标。",
    context: "实验组设置多个 pH 梯度，并使用相同浓度的酶液和过氧化氢溶液。",
    parts: [
      { id: "q50a", label: "本实验的自变量是什么？", points: 4, accepted: ["pH", "酸碱度"], answer: "pH", explanation: "实验中改变的因素是溶液的 pH，即自变量。" },
      { id: "q50b", label: "本实验用于比较酶活性的因变量是什么？", points: 4, accepted: ["单位时间产生的氧气量", "氧气产生速率", "氧气产生量"], answer: "单位时间产生的氧气量", explanation: "因变量是随 pH 改变而测量的指标，可用单位时间产生的氧气量表示。" },
      { id: "q50c", label: "每个 pH 条件设置多组重复后，应如何汇总数据以减小偶然误差？", points: 6, accepted: ["计算平均值", "求平均值", "重复实验并计算平均值", "重复实验取平均值"], answer: "重复实验并计算平均值", explanation: "多次重复并计算平均值可减小偶然误差，提高实验结果的可靠性。" }
    ]
  }
];

const STORAGE_KEY = "bio-study-state-v1";
const EXAM_SECONDS = 75 * 60;
const LETTERS = ["A", "B", "C", "D"];
const TRAIL_COLORS = ["#88a9f2", "#f19c82", "#c08add", "#91c875"];
const TOTAL_POINTS = 100;
const DEFAULT_EXAM_IDS = Array.from({ length: 20 }, (_, index) => `q${String(index + 1).padStart(2, "0")}`);
let QUESTIONS = [];
let CHOICE_QUESTIONS = [];
let WRITTEN_QUESTIONS = [];
let cursorCanvas = null;
let cursorContext = null;
let cursorPoints = [];
let cursorFrame = 0;

function assertExamConfiguration() {
  const writtenPoints = WRITTEN_QUESTIONS.reduce((sum, question) => sum + question.parts.reduce((partSum, part) => partSum + part.points, 0), 0);
  const choicePoints = CHOICE_QUESTIONS.reduce((sum, question) => sum + question.points, 0);
  const uniqueIds = new Set(QUESTIONS.map((question) => question.id));
  const availableChoices = QUESTION_BANK.filter((question) => question.kind === "choice").length;
  const availableWritten = QUESTION_BANK.filter((question) => question.kind === "written").length;
  if (TOTAL_POINTS !== 100 || uniqueIds.size !== 20 || CHOICE_QUESTIONS.length !== 15 || choicePoints !== 30 || WRITTEN_QUESTIONS.length !== 5 || writtenPoints !== 70 || availableChoices < 15 || availableWritten < 5) {
    throw new Error("试卷配置异常：应为 15 道单选题 30 分、5 道综合题 70 分，总分 100 分。");
  }
}

function configureExamQuestions(questionIds) {
  const selected = questionIds.map((id) => QUESTION_BANK.find((question) => question.id === id));
  if (selected.length !== 20 || selected.some((question) => !question)) throw new Error("试卷题目记录无效。");
  QUESTIONS = selected;
  CHOICE_QUESTIONS = QUESTIONS.filter((question) => question.kind === "choice");
  WRITTEN_QUESTIONS = QUESTIONS.filter((question) => question.kind === "written");
  assertExamConfiguration();
}

function shuffle(items) {
  const shuffled = items.slice();
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function selectRandomQuestionIds() {
  const choices = shuffle(QUESTION_BANK.filter((question) => question.kind === "choice")).slice(0, 15);
  const written = shuffle(QUESTION_BANK.filter((question) => question.kind === "written")).slice(0, 5);
  return [...choices, ...written].map((question) => question.id);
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
    if (saved.exam && Array.isArray(saved.exam.questionIds) && (saved.exam.questionIds.length !== 20 || new Set(saved.exam.questionIds).size !== 20 || saved.exam.questionIds.some((id) => !QUESTION_BANK.some((question) => question.id === id)))) {
      throw new Error("保存的试卷题目记录无效。");
    }
    const initial = createInitialState();
    return {
      ...initial,
      ...saved,
      stats: { ...initial.stats, ...saved.stats },
      mistakes: saved.mistakes && typeof saved.mistakes === "object" ? saved.mistakes : {},
      wrongIds: saved.wrongIds.filter((id) => QUESTION_BANK.some((question) => question.id === id))
    };
  } catch (error) {
    storageIssue = `读取本地学习记录失败：${error.message}`;
    return createInitialState();
  }
}

let state = loadState();
let currentView = "home";
let toastTimer = 0;
let stateMigrationRequired = false;

if (state.exam) {
  if (!Array.isArray(state.exam.questionIds)) {
    state.exam.questionIds = DEFAULT_EXAM_IDS;
    stateMigrationRequired = true;
  }
  configureExamQuestions(state.exam.questionIds);
} else {
  configureExamQuestions(DEFAULT_EXAM_IDS);
}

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
  return QUESTION_BANK.find((question) => question.id === id);
}

function getQuestionAnswer(answerMap, question) {
  if (!answerMap || !Object.prototype.hasOwnProperty.call(answerMap, question.id)) return {};
  return answerMap[question.id];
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
    configureExamQuestions(state.exam.questionIds);
    currentView = "exam";
    render();
    return;
  }
  const questionIds = selectRandomQuestionIds();
  configureExamQuestions(questionIds);
  state.exam = { questionIds, answers: {}, flags: [], startedAt: Date.now(), submitted: false, result: null };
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
            <span class="hero-note">${QUESTION_BANK.length} 道题库随机组题 · 75 分钟 · 自动整理错题</span>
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
    <div class="page-head-row"><div><div class="eyebrow">JIANGSU MOCK EXAM · 100 POINTS</div><h1 class="page-heading">${submitted ? "本次模拟成绩" : "江苏生物 · 综合模拟卷"}</h1><p class="page-intro">${submitted ? "查看每题解析，错题已自动加入复习清单。" : `从 ${QUESTION_BANK.length} 道题库随机抽取 20 题 · 单选题 30 分 · 综合题 70 分 · 建议用时 75 分钟`}</p></div><button class="button button-secondary" data-view="home">返回总览</button></div>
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
  const now = performance.now();
  cursorContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
  cursorPoints = cursorPoints.filter((point) => now - point.time < 560);

  for (let index = 1; index < cursorPoints.length; index += 1) {
    const point = cursorPoints[index];
    const opacity = (1 - (now - point.time) / 560) * 0.72;
    cursorContext.globalAlpha = opacity;
    cursorContext.strokeStyle = point.color;
    cursorContext.lineWidth = 4 * opacity + 0.6;
    cursorContext.lineCap = "round";
    cursorContext.lineJoin = "round";
    cursorContext.shadowColor = point.color;
    cursorContext.shadowBlur = 12 * opacity;
    cursorContext.beginPath();
    cursorContext.moveTo(cursorPoints[index - 1].x, cursorPoints[index - 1].y);
    cursorContext.lineTo(point.x, point.y);
    cursorContext.stroke();
  }

  cursorContext.globalAlpha = 1;
  cursorContext.shadowBlur = 0;
  if (cursorPoints.length > 1) cursorFrame = window.requestAnimationFrame(drawCursorTrail);
}

function initCursorGlow() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(pointer: coarse)").matches) return;
  const glow = document.getElementById("cursor-glow");
  cursorCanvas = document.getElementById("cursor-trail");
  cursorContext = cursorCanvas ? cursorCanvas.getContext("2d") : null;
  if (!glow) return;
  resizeCursorCanvas();
  window.addEventListener("resize", resizeCursorCanvas, { passive: true });
  window.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    glow.style.setProperty("--pointer-x", `${event.clientX}px`);
    glow.style.setProperty("--pointer-y", `${event.clientY}px`);
    glow.classList.add("is-visible");
    if (!cursorContext) return;
    const previous = cursorPoints[cursorPoints.length - 1];
    if (previous && Math.hypot(event.clientX - previous.x, event.clientY - previous.y) < 3) return;
    cursorPoints.push({
      x: event.clientX,
      y: event.clientY,
      time: performance.now(),
      color: TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)]
    });
    if (cursorPoints.length > 90) cursorPoints.splice(0, cursorPoints.length - 90);
    if (!cursorFrame) cursorFrame = window.requestAnimationFrame(drawCursorTrail);
  }, { passive: true });
  const clearTrail = () => {
    glow.classList.remove("is-visible");
    cursorPoints = [];
    if (cursorFrame) window.cancelAnimationFrame(cursorFrame);
    cursorFrame = 0;
    if (cursorContext) cursorContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
  };
  document.documentElement.addEventListener("pointerleave", clearTrail);
  window.addEventListener("blur", clearTrail);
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
  initCursorGlow();
  render();
  if (stateMigrationRequired) {
    stateMigrationRequired = false;
    persist();
  }
  if (storageIssue) showToast(storageIssue, true);
}

init();
