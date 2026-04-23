const localeOrder = [
  "zh-CN",
  "zh-TW",
  "en",
  "ja",
  "ko",
  "fr",
  "de",
  "es",
  "ru",
];

const fixedIntroTitle = "REVERSE1999 MBTI";

const locales = {
  "zh-CN": {
    nativeLabel: "简体中文",
    latinLabel: "Chinese (Simplified)",
    introEyebrow: "INITIALIZATION",
    introDescription: "在暴雨降临之前，每一个灵魂都有其固定的频率。请选择语言，开启这场关于“自我”的深潜。",
    selectPrompt: "语言选择 / Language Selection",
    introCaption: "初始化完成后，档案将自动转入询问阶段。",
    eraLabel: "圣洛夫基金会 / 初始化档案",
    footerNote: "SBTI / Specialized Biological & Talented Individual",
    quizEyebrow: "THE INQUIRY",
    quizTitle: "询问阶段",
    questionLabel: "校准问题",
    questionHint: "请选择更接近你的倾向。",
    optionA: "A 档",
    optionB: "B 档",
    optionC: "C 档",
    loadingText: "正在校准时代参数...",
    loadingSubtext: "Calibrating Era Parameters...",
    resultEyebrow: "CONFIDENTIAL DOSSIER",
    resultTitle: "MBTI 档案已生成",
    restart: "重塑现实 / Restart",
    personaLabel: "映射对象",
    classificationLabel: "MBTI 代号",
    analysisLabel: "倾向解析",
    dimensionLabels: { EI: "能量来源", SN: "感知模式", TF: "决策方式", JP: "行动节律" },
    traitNumbers: "倾向强度",
  },
  "zh-TW": {
    nativeLabel: "繁體中文",
    latinLabel: "Chinese (Traditional)",
    introEyebrow: "INITIALIZATION",
    introDescription: "在暴雨降臨之前，每一個靈魂都有其固定的頻率。請選擇語言，開啟這場關於「自我」的深潛。",
    selectPrompt: "語言選擇 / Language Selection",
    introCaption: "初始化完成後，檔案將自動轉入詢問階段。",
    eraLabel: "聖洛夫基金會 / 初始化檔案",
    footerNote: "SBTI / Specialized Biological & Talented Individual",
    quizEyebrow: "THE INQUIRY",
    quizTitle: "詢問階段",
    questionLabel: "校準問題",
    questionHint: "請選擇更接近你的傾向。",
    optionA: "A 檔",
    optionB: "B 檔",
    optionC: "C 檔",
    loadingText: "正在校準時代參數...",
    loadingSubtext: "Calibrating Era Parameters...",
    resultEyebrow: "CONFIDENTIAL DOSSIER",
    resultTitle: "MBTI 檔案已生成",
    restart: "重塑現實 / Restart",
    personaLabel: "映射對象",
    classificationLabel: "MBTI 代號",
    analysisLabel: "傾向解析",
    dimensionLabels: { EI: "能量來源", SN: "感知模式", TF: "決策方式", JP: "行動節律" },
    traitNumbers: "傾向強度",
  },
  en: {
    nativeLabel: "ENGLISH",
    latinLabel: "English",
    introEyebrow: "INITIALIZATION",
    introDescription: "Before the Storm arrives, every soul hums at a fixed frequency. Choose a language and begin this descent into the self.",
    selectPrompt: "Language Selection",
    introCaption: "After initialization, the dossier will enter the inquiry stage.",
    eraLabel: "St. Pavlov Foundation / Initialization File",
    footerNote: "SBTI / Specialized Biological & Talented Individual",
    quizEyebrow: "THE INQUIRY",
    quizTitle: "Inquiry Stage",
    questionLabel: "Calibration Prompt",
    questionHint: "Choose the option that feels closer to your instinct.",
    optionA: "File A",
    optionB: "File B",
    optionC: "File C",
    loadingText: "Calibrating Era Parameters...",
    loadingSubtext: "Temporal Index Synchronizing...",
    resultEyebrow: "CONFIDENTIAL DOSSIER",
    resultTitle: "MBTI Dossier Generated",
    restart: "Restart Reality",
    personaLabel: "Mapped Arcanist",
    classificationLabel: "MBTI Code",
    analysisLabel: "Disposition Analysis",
    dimensionLabels: { EI: "Source of Energy", SN: "Perception Mode", TF: "Decision Method", JP: "Action Rhythm" },
    traitNumbers: "Inclination strength",
  },
  ja: {
    nativeLabel: "日本語",
    latinLabel: "Japanese",
    introEyebrow: "INITIALIZATION",
    introDescription: "嵐が降る前、すべての魂には固有の周波数があります。言語を選び、「自己」への潜航を始めてください。",
    selectPrompt: "言語選択 / Language Selection",
    introCaption: "初期化が完了すると、記録は照会段階へ移行します。",
    eraLabel: "聖パブロフ財団 / 初期化記録",
    footerNote: "SBTI / Specialized Biological & Talented Individual",
    quizEyebrow: "THE INQUIRY",
    quizTitle: "照会段階",
    questionLabel: "較正質問",
    questionHint: "自分の傾向に近い選択肢を選んでください。",
    optionA: "記録 A",
    optionB: "記録 B",
    optionC: "記録 C",
    loadingText: "時代パラメータを較正中...",
    loadingSubtext: "Calibrating Era Parameters...",
    resultEyebrow: "CONFIDENTIAL DOSSIER",
    resultTitle: "MBTI 記録生成完了",
    restart: "現実を再構成 / Restart",
    personaLabel: "対応人物",
    classificationLabel: "MBTI コード",
    analysisLabel: "傾向解析",
    dimensionLabels: { EI: "エネルギー源", SN: "知覚様式", TF: "判断方式", JP: "行動リズム" },
    traitNumbers: "傾向の強さ",
  },
  ko: {
    nativeLabel: "한국어",
    latinLabel: "Korean",
    introEyebrow: "INITIALIZATION",
    introDescription: "폭우가 내리기 전, 모든 영혼은 고유한 주파수를 지닙니다. 언어를 선택하고 ‘자기’로 향하는 잠수를 시작하십시오.",
    selectPrompt: "언어 선택 / Language Selection",
    introCaption: "초기화가 완료되면 문서는 탐문 단계로 이동합니다.",
    eraLabel: "세인트 파블로프 재단 / 초기화 문서",
    footerNote: "SBTI / Specialized Biological & Talented Individual",
    quizEyebrow: "THE INQUIRY",
    quizTitle: "탐문 단계",
    questionLabel: "보정 질문",
    questionHint: "자신의 성향에 더 가까운 선택지를 고르세요.",
    optionA: "문서 A",
    optionB: "문서 B",
    optionC: "문서 C",
    loadingText: "시대 파라미터를 보정하는 중...",
    loadingSubtext: "Calibrating Era Parameters...",
    resultEyebrow: "CONFIDENTIAL DOSSIER",
    resultTitle: "MBTI 문서 생성 완료",
    restart: "현실 재구성 / Restart",
    personaLabel: "대응 인물",
    classificationLabel: "MBTI 코드",
    analysisLabel: "성향 해석",
    dimensionLabels: { EI: "에너지 원천", SN: "인식 방식", TF: "판단 방식", JP: "행동 리듬" },
    traitNumbers: "성향 강도",
  },
  fr: {
    nativeLabel: "FRANÇAIS",
    latinLabel: "French",
    introEyebrow: "INITIALIZATION",
    introDescription: "Avant l'arrivée de la Tempête, chaque âme possède sa fréquence. Choisissez une langue et commencez cette plongée vers vous-même.",
    selectPrompt: "Sélection de la langue / Language Selection",
    introCaption: "Après l'initialisation, le dossier passera à l'enquête.",
    eraLabel: "Fondation Saint-Pavlov / Fichier d'initialisation",
    footerNote: "SBTI / Specialized Biological & Talented Individual",
    quizEyebrow: "THE INQUIRY",
    quizTitle: "Phase d'enquête",
    questionLabel: "Question d'étalonnage",
    questionHint: "Choisissez l'option la plus proche de votre instinct.",
    optionA: "Dossier A",
    optionB: "Dossier B",
    optionC: "Dossier C",
    loadingText: "Étalonnage des paramètres d'époque...",
    loadingSubtext: "Calibrating Era Parameters...",
    resultEyebrow: "CONFIDENTIAL DOSSIER",
    resultTitle: "Dossier MBTI généré",
    restart: "Refaçonner la réalité / Restart",
    personaLabel: "Arcaniste associé",
    classificationLabel: "Code MBTI",
    analysisLabel: "Analyse des tendances",
    dimensionLabels: { EI: "Source d'énergie", SN: "Mode de perception", TF: "Méthode de décision", JP: "Rythme d'action" },
    traitNumbers: "Intensité de la tendance",
  },
  de: {
    nativeLabel: "DEUTSCH",
    latinLabel: "German",
    introEyebrow: "INITIALIZATION",
    introDescription: "Bevor der Sturm fällt, besitzt jede Seele ihre eigene Frequenz. Wähle eine Sprache und beginne den Abstieg in dein Selbst.",
    selectPrompt: "Sprachauswahl / Language Selection",
    introCaption: "Nach der Initialisierung wechselt die Akte in die Befragungsphase.",
    eraLabel: "St.-Pavlov-Stiftung / Initialisierungsakte",
    footerNote: "SBTI / Specialized Biological & Talented Individual",
    quizEyebrow: "THE INQUIRY",
    quizTitle: "Befragungsphase",
    questionLabel: "Kalibrierungsfrage",
    questionHint: "Wähle die Option, die deinem Instinkt näherkommt.",
    optionA: "Akte A",
    optionB: "Akte B",
    optionC: "Akte C",
    loadingText: "Epochenparameter werden kalibriert...",
    loadingSubtext: "Calibrating Era Parameters...",
    resultEyebrow: "CONFIDENTIAL DOSSIER",
    resultTitle: "MBTI-Akte erstellt",
    restart: "Realität neu formen / Restart",
    personaLabel: "Zugeordneter Arkanist",
    classificationLabel: "MBTI-Code",
    analysisLabel: "Neigungsanalyse",
    dimensionLabels: { EI: "Energiequelle", SN: "Wahrnehmungsmodus", TF: "Entscheidungsweise", JP: "Handlungsrhythmus" },
    traitNumbers: "Stärke der Neigung",
  },
  es: {
    nativeLabel: "ESPAÑOL",
    latinLabel: "Spanish",
    introEyebrow: "INITIALIZATION",
    introDescription: "Antes de que llegue la Tormenta, cada alma vibra con una frecuencia propia. Elige un idioma y comienza este descenso hacia el yo.",
    selectPrompt: "Selección de idioma / Language Selection",
    introCaption: "Tras la inicialización, el expediente pasará a la fase de consulta.",
    eraLabel: "Fundación San Pavlov / Archivo de inicialización",
    footerNote: "SBTI / Specialized Biological & Talented Individual",
    quizEyebrow: "THE INQUIRY",
    quizTitle: "Fase de consulta",
    questionLabel: "Pregunta de calibración",
    questionHint: "Elige la opción más cercana a tu instinto.",
    optionA: "Archivo A",
    optionB: "Archivo B",
    optionC: "Archivo C",
    loadingText: "Calibrando parámetros de la era...",
    loadingSubtext: "Calibrating Era Parameters...",
    resultEyebrow: "CONFIDENTIAL DOSSIER",
    resultTitle: "Expediente MBTI generado",
    restart: "Rehacer la realidad / Restart",
    personaLabel: "Arcanista asociado",
    classificationLabel: "Código MBTI",
    analysisLabel: "Análisis de tendencias",
    dimensionLabels: { EI: "Fuente de energía", SN: "Modo de percepción", TF: "Método de decisión", JP: "Ritmo de acción" },
    traitNumbers: "Fuerza de la inclinación",
  },
  ru: {
    nativeLabel: "РУССКИЙ",
    latinLabel: "Russian",
    introEyebrow: "INITIALIZATION",
    introDescription: "До прихода Бури у каждой души есть своя частота. Выберите язык и начните погружение в собственное «я».",
    selectPrompt: "Выбор языка / Language Selection",
    introCaption: "После инициализации досье перейдет к этапу опроса.",
    eraLabel: "Фонд Святого Павлова / Файл инициализации",
    footerNote: "SBTI / Specialized Biological & Talented Individual",
    quizEyebrow: "THE INQUIRY",
    quizTitle: "Этап опроса",
    questionLabel: "Калибровочный вопрос",
    questionHint: "Выберите вариант, который ближе вашему инстинкту.",
    optionA: "Досье A",
    optionB: "Досье B",
    optionC: "Досье C",
    loadingText: "Калибровка параметров эпохи...",
    loadingSubtext: "Calibrating Era Parameters...",
    resultEyebrow: "CONFIDENTIAL DOSSIER",
    resultTitle: "Досье MBTI создано",
    restart: "Пересобрать реальность / Restart",
    personaLabel: "Соответствующий арканист",
    classificationLabel: "Код MBTI",
    analysisLabel: "Анализ склонностей",
    dimensionLabels: { EI: "Источник энергии", SN: "Способ восприятия", TF: "Метод решения", JP: "Ритм действий" },
    traitNumbers: "Сила склонности",
  },
};

const legacyQuestionSets = {
  "zh-CN": [
    { dimension: "EI", prompt: "在圣洛夫基金会的舞会上，第一小时你会怎么度过？", a: "举着酒杯穿过人群，和每位神秘学家交换线索与名片。", b: "待在箱子里的荒原边缘，研究那棵永不枯萎的树。" },
    { dimension: "SN", prompt: "面对一封来历不明的预告函，你首先相信什么？", a: "报纸头条、时钟刻度和口袋里沉甸甸的金币。", b: "梦中的预言、星象的偏移和空气里不安的震动。" },
    { dimension: "TF", prompt: "暴雨逼近撤离点时，你更可能先做什么？", a: "计算撤离效率，即便要放弃部分珍贵手稿。", b: "握住同伴的手，即便这会拖慢所有人的步调。" },
    { dimension: "JP", prompt: "接受新委托时，你通常怎样开始？", a: "拆成编号档案、时间节点和可核验的行动顺序。", b: "带着几个大胆猜想上路，让线索在行动中碰撞。" },
    { dimension: "EI", prompt: "简报结束后，夜晚还很长，你更愿意？", a: "继续谈判、调侃、试探，直到每张脸都不再陌生。", b: "退回留声机与笔记本旁，把细节压进自己的思路。" },
    { dimension: "SN", prompt: "勘察异常现场时，最先抓住你注意力的是？", a: "靴底的泥、桌角的划痕、错开的日程表。", b: "反复出现的耳语、未说完的名字、偏位的星点。" },
    { dimension: "TF", prompt: "任务失败后的复盘会上，你更看重什么？", a: "把错误切开、归类、命名，让代价不再重复。", b: "先确认每个人还能站稳，再谈责任与下一次出发。" },
    { dimension: "JP", prompt: "时代穿梭前，你的箱子通常是什么状态？", a: "标签、夹层、备用方案全部就位，像待抽检的样本。", b: "最后一刻还会塞进几样灵感物件，混乱但有用。" },
  ],
  "zh-TW": [
    { dimension: "EI", prompt: "在聖洛夫基金會的舞會上，第一小時你會怎麼度過？", a: "舉著酒杯穿過人群，和每位神秘學家交換線索與名片。", b: "待在箱子裡的荒原邊緣，研究那棵永不枯萎的樹。" },
    { dimension: "SN", prompt: "面對一封來歷不明的預告函，你首先相信什麼？", a: "報紙頭條、時鐘刻度和口袋裡沉甸甸的金幣。", b: "夢中的預言、星象的偏移和空氣裡不安的震動。" },
    { dimension: "TF", prompt: "暴雨逼近撤離點時，你更可能先做什麼？", a: "計算撤離效率，即便要放棄部分珍貴手稿。", b: "握住同伴的手，即便這會拖慢所有人的步調。" },
    { dimension: "JP", prompt: "接受新委託時，你通常怎樣開始？", a: "拆成編號檔案、時間節點和可核驗的行動順序。", b: "帶著幾個大膽猜想上路，讓線索在行動中碰撞。" },
    { dimension: "EI", prompt: "簡報結束後，夜晚還很長，你更願意？", a: "繼續談判、調侃、試探，直到每張臉都不再陌生。", b: "退回留聲機與筆記本旁，把細節壓進自己的思路。" },
    { dimension: "SN", prompt: "勘察異常現場時，最先抓住你注意力的是？", a: "靴底的泥、桌角的劃痕、錯開的日程表。", b: "反覆出現的耳語、未說完的名字、偏位的星點。" },
    { dimension: "TF", prompt: "任務失敗後的復盤會上，你更看重什麼？", a: "把錯誤切開、歸類、命名，讓代價不再重複。", b: "先確認每個人還能站穩，再談責任與下一次出發。" },
    { dimension: "JP", prompt: "時代穿梭前，你的箱子通常是什麼狀態？", a: "標籤、夾層、備用方案全部就位，像待抽檢的樣本。", b: "最後一刻還會塞進幾樣靈感物件，混亂但有用。" },
  ],
  en: [
    { dimension: "EI", prompt: "At a St. Pavlov Foundation gala, how do you spend the first hour?", a: "You move through the crowd, trading clues and cards with every arcanist.", b: "You stay near the Wilderness in the suitcase, studying the tree that never withers." },
    { dimension: "SN", prompt: "When an unsigned warning letter arrives, what do you trust first?", a: "Headlines, clockwork timing, and the heavy certainty of coins.", b: "Dream prophecies, tilted constellations, and the tremor in the air." },
    { dimension: "TF", prompt: "As the Storm closes in on the evacuation point, what comes first?", a: "You calculate extraction efficiency, even if rare manuscripts must be abandoned.", b: "You hold a companion's hand, even if it slows the whole group." },
    { dimension: "JP", prompt: "When a new commission arrives, how do you begin?", a: "You divide it into numbered dossiers, checkpoints, and verified order.", b: "You depart with daring hypotheses and let clues collide in motion." },
    { dimension: "EI", prompt: "The briefing is over and the night is long. What do you prefer?", a: "More negotiation, jokes, and tests until no face feels unfamiliar.", b: "A gramophone, a notebook, and time to press details into private thought." },
    { dimension: "SN", prompt: "At an anomalous scene, what catches your attention first?", a: "Mud on boots, scratches on the desk, and a schedule out of place.", b: "Recurring whispers, an unfinished name, and a star in the wrong position." },
    { dimension: "TF", prompt: "In a review after mission failure, what matters more?", a: "Dissect, classify, and name the error so the cost is not repeated.", b: "Make sure everyone can stand again before discussing blame and departure." },
    { dimension: "JP", prompt: "Before a time-jump, what does your suitcase look like?", a: "Labels, compartments, and backups are ready, like an inspected specimen.", b: "A few last-minute inspired objects are thrown in, chaotic but useful." },
  ],
  ja: [
    { dimension: "EI", prompt: "聖パブロフ財団の舞踏会で、最初の一時間をどう過ごしますか？", a: "人混みを歩き、神秘学家たちと手掛かりや名刺を交わす。", b: "箱の荒原に残り、枯れない木を静かに調べる。" },
    { dimension: "SN", prompt: "差出人不明の予告状を受け取った時、まず何を信じますか？", a: "新聞の見出し、時計の刻み、手の中の硬貨の重さ。", b: "夢の予言、星のずれ、空気に走る不穏な震え。" },
    { dimension: "TF", prompt: "嵐が撤退地点に迫る時、先に何をしますか？", a: "貴重な原稿を諦めても、撤退効率を計算する。", b: "全員の足が遅くなっても、仲間の手を握る。" },
    { dimension: "JP", prompt: "新しい依頼を受けた時、どう始めますか？", a: "番号付き資料、時刻表、確認可能な順序に分解する。", b: "大胆な仮説を持って出発し、行動の中で手掛かりをぶつける。" },
    { dimension: "EI", prompt: "ブリーフィング後、夜はまだ長い。何を選びますか？", a: "交渉、冗談、探り合いを続け、全員の顔を覚える。", b: "蓄音機とノートのそばに戻り、細部を自分の思考に沈める。" },
    { dimension: "SN", prompt: "異常現場で最初に目に入るものは？", a: "靴底の泥、机の傷、ずれた予定表。", b: "繰り返す囁き、言いかけの名前、位置のずれた星。" },
    { dimension: "TF", prompt: "任務失敗後の検討会で、より大切なのは？", a: "誤りを切り分け、分類し、名付けて同じ代償を防ぐ。", b: "責任を語る前に、皆が立ち直れるか確かめる。" },
    { dimension: "JP", prompt: "時代移動の前、あなたの箱はどんな状態ですか？", a: "ラベル、仕切り、予備案が揃った検査前の標本。", b: "最後に直感で選んだ物を詰め込む。混沌としても役に立つ。" },
  ],
  ko: [
    { dimension: "EI", prompt: "세인트 파블로프 재단의 무도회에서 첫 한 시간을 어떻게 보내나요?", a: "사람들 사이를 지나며 모든 아르카니스트와 단서와 명함을 나눈다.", b: "가방 속 황야에 머물러 시들지 않는 나무를 조사한다." },
    { dimension: "SN", prompt: "발신자 없는 예고장이 도착하면 무엇을 먼저 믿나요?", a: "신문 제목, 시계의 눈금, 주머니 속 묵직한 동전.", b: "꿈의 예언, 별자리의 어긋남, 공기 속 불안한 떨림." },
    { dimension: "TF", prompt: "폭우가 대피 지점에 다가올 때 먼저 무엇을 하나요?", a: "귀중한 원고를 포기하더라도 대피 효율을 계산한다.", b: "모두가 늦어지더라도 동료의 손을 잡는다." },
    { dimension: "JP", prompt: "새 의뢰를 받으면 어떻게 시작하나요?", a: "번호 붙은 문서, 시간표, 검증 가능한 순서로 나눈다.", b: "대담한 가설을 들고 출발해 단서가 움직이며 부딪치게 둔다." },
    { dimension: "EI", prompt: "브리핑이 끝나고 밤은 깁니다. 무엇을 더 원하나요?", a: "협상과 농담, 탐색을 이어가며 낯선 얼굴을 없앤다.", b: "축음기와 노트 옆으로 돌아가 세부를 혼자 정리한다." },
    { dimension: "SN", prompt: "이상 현장에서 가장 먼저 눈에 들어오는 것은?", a: "부츠의 진흙, 책상의 긁힌 자국, 어긋난 일정표.", b: "반복되는 속삭임, 끝나지 않은 이름, 잘못 놓인 별." },
    { dimension: "TF", prompt: "실패한 임무의 회의에서 더 중요한 것은?", a: "오류를 해부하고 분류하고 이름 붙여 같은 대가를 막는다.", b: "책임을 말하기 전에 모두가 다시 설 수 있는지 확인한다." },
    { dimension: "JP", prompt: "시간 도약 전, 당신의 가방은 어떤 모습인가요?", a: "라벨, 칸막이, 예비안이 모두 준비된 검사 표본 같다.", b: "마지막 순간 떠오른 물건을 넣는다. 혼란스럽지만 쓸모 있다." },
  ],
  fr: [
    { dimension: "EI", prompt: "Au bal de la Fondation Saint-Pavlov, comment passez-vous la première heure ?", a: "Vous traversez la foule en échangeant indices et cartes avec chaque arcaniste.", b: "Vous restez près du Désert dans la valise, à étudier l'arbre qui ne fane jamais." },
    { dimension: "SN", prompt: "Face à une lettre d'avertissement anonyme, que croyez-vous d'abord ?", a: "Les gros titres, les aiguilles de l'horloge et le poids des pièces.", b: "Les prophéties rêvées, les constellations décalées et le frisson de l'air." },
    { dimension: "TF", prompt: "Quand la Tempête approche du point d'évacuation, que faites-vous d'abord ?", a: "Vous calculez l'efficacité, même s'il faut abandonner des manuscrits rares.", b: "Vous serrez la main d'un compagnon, même si tout le groupe ralentit." },
    { dimension: "JP", prompt: "Quand une nouvelle mission arrive, comment commencez-vous ?", a: "Vous la divisez en dossiers numérotés, jalons et ordre vérifiable.", b: "Vous partez avec des hypothèses audacieuses et laissez les indices se heurter." },
    { dimension: "EI", prompt: "La réunion est finie et la nuit reste longue. Que préférez-vous ?", a: "Continuer négociations, plaisanteries et essais jusqu'à connaître chaque visage.", b: "Retrouver le gramophone et le carnet pour déposer les détails en vous." },
    { dimension: "SN", prompt: "Sur une scène anormale, qu'est-ce qui attire d'abord votre attention ?", a: "La boue des bottes, une rayure sur le bureau, un horaire déplacé.", b: "Des murmures répétés, un nom inachevé, une étoile mal placée." },
    { dimension: "TF", prompt: "Après l'échec d'une mission, qu'est-ce qui compte le plus ?", a: "Disséquer, classer et nommer l'erreur pour éviter le même coût.", b: "Vérifier que chacun tient debout avant de parler de faute et de départ." },
    { dimension: "JP", prompt: "Avant un saut temporel, à quoi ressemble votre valise ?", a: "Étiquettes, compartiments et plans de secours prêts comme un spécimen inspecté.", b: "Quelques objets inspirés y entrent à la dernière minute, chaotiques mais utiles." },
  ],
  de: [
    { dimension: "EI", prompt: "Wie verbringst du die erste Stunde beim Ball der St.-Pavlov-Stiftung?", a: "Du gehst durch die Menge und tauschst Hinweise und Karten mit jedem Arkanisten.", b: "Du bleibst in der Wildnis des Koffers und untersuchst den Baum, der nie verwelkt." },
    { dimension: "SN", prompt: "Ein anonymer Warnbrief trifft ein. Wem vertraust du zuerst?", a: "Schlagzeilen, Uhrzeiger und dem schweren Gewicht echter Münzen.", b: "Traumprophezeiungen, verschobenen Sternbildern und dem Zittern in der Luft." },
    { dimension: "TF", prompt: "Der Sturm erreicht fast den Evakuierungspunkt. Was kommt zuerst?", a: "Du berechnest Effizienz, selbst wenn seltene Manuskripte zurückbleiben.", b: "Du hältst die Hand eines Gefährten, selbst wenn alle langsamer werden." },
    { dimension: "JP", prompt: "Wie beginnst du eine neue Mission?", a: "Du teilst sie in nummerierte Akten, Zeitpunkte und prüfbare Reihenfolge.", b: "Du brichst mit kühnen Hypothesen auf und lässt Hinweise unterwegs kollidieren." },
    { dimension: "EI", prompt: "Die Besprechung ist vorbei, die Nacht bleibt lang. Was bevorzugst du?", a: "Weiter verhandeln, scherzen und testen, bis kein Gesicht mehr fremd ist.", b: "Zum Grammophon und Notizbuch zurückkehren und Details in Ruhe ordnen." },
    { dimension: "SN", prompt: "Was fällt dir an einem anomalen Ort zuerst auf?", a: "Schlamm an Stiefeln, Kratzer am Tisch, ein verschobener Zeitplan.", b: "Wiederholte Flüstern, ein unfertiger Name, ein Stern am falschen Ort." },
    { dimension: "TF", prompt: "Was zählt nach einer gescheiterten Mission mehr?", a: "Den Fehler zerlegen, ordnen und benennen, damit sich der Preis nicht wiederholt.", b: "Erst prüfen, ob alle wieder stehen können, dann über Schuld und Aufbruch reden." },
    { dimension: "JP", prompt: "Wie sieht dein Koffer vor einem Zeitsprung aus?", a: "Etiketten, Fächer und Ersatzpläne liegen bereit wie ein geprüftes Exemplar.", b: "Im letzten Moment kommen inspirierte Dinge hinein: chaotisch, aber nützlich." },
  ],
  es: [
    { dimension: "EI", prompt: "En el baile de la Fundación San Pavlov, ¿cómo pasas la primera hora?", a: "Cruzas la multitud intercambiando pistas y tarjetas con cada arcanista.", b: "Te quedas en el Páramo dentro de la maleta, estudiando el árbol que no se marchita." },
    { dimension: "SN", prompt: "Llega una advertencia anónima. ¿Qué crees primero?", a: "Los titulares, el reloj y el peso real de las monedas.", b: "Profecías soñadas, constelaciones torcidas y el temblor del aire." },
    { dimension: "TF", prompt: "La Tormenta se acerca al punto de evacuación. ¿Qué haces primero?", a: "Calculas la eficiencia aunque haya que abandonar manuscritos valiosos.", b: "Tomas la mano de un compañero aunque eso ralentice al grupo." },
    { dimension: "JP", prompt: "Cuando llega una nueva misión, ¿cómo empiezas?", a: "La divides en expedientes numerados, horarios y un orden verificable.", b: "Sales con hipótesis audaces y dejas que las pistas choquen en movimiento." },
    { dimension: "EI", prompt: "La reunión termina y la noche sigue larga. ¿Qué prefieres?", a: "Seguir negociando, bromeando y tanteando hasta que nadie sea extraño.", b: "Volver al gramófono y al cuaderno para ordenar los detalles a solas." },
    { dimension: "SN", prompt: "En una escena anómala, ¿qué notas primero?", a: "El barro en las botas, una marca en la mesa, un horario fuera de lugar.", b: "Susurros repetidos, un nombre inconcluso, una estrella mal ubicada." },
    { dimension: "TF", prompt: "Tras fracasar una misión, ¿qué importa más?", a: "Diseccionar, clasificar y nombrar el error para no repetir el coste.", b: "Confirmar que todos siguen en pie antes de hablar de culpa y partida." },
    { dimension: "JP", prompt: "Antes de un salto temporal, ¿cómo está tu maleta?", a: "Etiquetas, compartimentos y planes de reserva listos como muestra revisada.", b: "En el último segundo entran objetos inspirados: caóticos, pero útiles." },
  ],
  ru: [
    { dimension: "EI", prompt: "На балу Фонда Святого Павлова как вы проводите первый час?", a: "Идете сквозь толпу, меняя подсказки и визитки с каждым арканистом.", b: "Остаетесь в Пустоши внутри чемодана и изучаете дерево, что не увядает." },
    { dimension: "SN", prompt: "Приходит анонимное предупреждение. Чему вы верите сначала?", a: "Газетным заголовкам, ходу часов и тяжести настоящих монет.", b: "Пророчествам во сне, смещенным звездам и дрожи в воздухе." },
    { dimension: "TF", prompt: "Буря подходит к точке эвакуации. Что вы делаете первым?", a: "Считаете эффективность, даже если придется оставить редкие рукописи.", b: "Держите спутника за руку, даже если вся группа замедлится." },
    { dimension: "JP", prompt: "Получив новую миссию, как вы начинаете?", a: "Делите ее на нумерованные досье, сроки и проверяемый порядок.", b: "Выходите с дерзкими гипотезами и позволяете уликам сталкиваться в пути." },
    { dimension: "EI", prompt: "Брифинг окончен, ночь еще длинна. Что вам ближе?", a: "Продолжать переговоры, шутки и проверки, пока лица не станут знакомыми.", b: "Вернуться к граммофону и блокноту, чтобы спокойно собрать детали." },
    { dimension: "SN", prompt: "На аномальной сцене что первым цепляет внимание?", a: "Грязь на сапогах, царапина на столе, сдвинутый график.", b: "Повторяющийся шепот, недосказанное имя, звезда не на своем месте." },
    { dimension: "TF", prompt: "После провала миссии что важнее?", a: "Разобрать, классифицировать и назвать ошибку, чтобы цена не повторилась.", b: "Сначала убедиться, что все держатся, затем говорить о вине и новом выходе." },
    { dimension: "JP", prompt: "Перед прыжком во времени как выглядит ваш чемодан?", a: "Ярлыки, отделения и запасные планы готовы, словно образец к проверке.", b: "В последний миг туда попадают вдохновенные вещи: хаос, но полезный." },
  ],
};

const questionScoreProfiles = [
  { a: { E: 3 }, b: { I: 2, J: 1 }, c: { I: 3, T: 1 } },
  { a: { S: 3, T: 1 }, b: { N: 3, J: 1 }, c: { N: 1, F: 2 } },
  { a: { T: 3, J: 1 }, b: { F: 3, I: 1 }, c: { F: 2, E: 1 } },
  { a: { J: 3, S: 1 }, b: { P: 2, F: 1 }, c: { P: 3, N: 1 } },
  { a: { E: 3, F: 1 }, b: { I: 3, T: 1 }, c: { I: 1, F: 2 } },
  { a: { S: 2, T: 2 }, b: { N: 3 }, c: { N: 1, F: 2 } },
  { a: { T: 3, S: 1 }, b: { F: 3 }, c: { N: 2, P: 1 } },
  { a: { J: 2, T: 1, S: 1 }, b: { F: 2, N: 1 }, c: { P: 2, T: 1, F: 1 } },
  { a: { J: 3, S: 2 }, b: { N: 2, F: 1 }, c: { P: 3, N: 1 } },
  { a: { T: 3, J: 1 }, b: { F: 3 }, c: { I: 1, F: 1, J: 1 } },
];

const questionSets = {
  "zh-CN": [
    { prompt: "当基金会准备召开一场跨时代会议时，你通常会：", a: "主动走进人群，和不同的人交换情报与看法", b: "找一个安静的位置，先观察每个人的状态再决定是否开口", c: "坐在角落翻资料，等别人来问你时再回答" },
    { prompt: "面对一段来源不明的“历史碎片”，你最先在意的是：", a: "它表面的细节、年代痕迹和能确认的客观信息", b: "它背后可能隐藏的象征意义和更大的命运暗示", c: "它会不会和某个人、某段记忆产生特殊联系" },
    { prompt: "如果同伴在任务中因为情绪波动影响了原计划，你会：", a: "先把局面拉回正轨，避免任务继续失控", b: "先理解他为什么会这样，再决定怎么处理", c: "先稳住大家的气氛，别让事情进一步恶化" },
    { prompt: "距离“暴雨”降临只剩最后几个小时，你的手提箱会是：", a: "早已整理完毕，物品分类清楚，随时可以出发", b: "装了很多临时决定带走的东西，有点乱但都舍不得放下", c: "还没完全收好，因为你总觉得还有什么重要的没想起来" },
    { prompt: "当你需要决定下一个行动时代的坐标时，你更倾向于：", a: "召集所有相关成员讨论，尽量整合更多意见", b: "自己独立分析地图、资料和线索后再做决定", c: "先听一个你最信任的人的判断，再补充自己的想法" },
    { prompt: "你如何看待“预言”这种东西？", a: "预言不如证据，只有能验证的东西才值得信任", b: "预言是命运留下的痕迹，不能轻易忽视", c: "不必全信，但它往往能反映人心真正恐惧的方向" },
    { prompt: "在评价一位神秘学家的价值时，你更看重：", a: "他的能力、判断力与完成任务的稳定性", b: "他的信念、情感和是否仍保有温柔的部分", c: "他的独特性——是否拥有别人无法替代的气质与才能" },
    { prompt: "面对一个明显不合理的基金会指令，你会：", a: "先执行，再在事后提出问题与优化建议", b: "如果它违背你的原则，你会直接拒绝或质疑", c: "表面接受，但会在执行过程中尽量修正到更合理的方向" },
    { prompt: "在荒原中布置建筑时，你更偏向：", a: "功能优先，布局整齐，方便管理和资源运转", b: "氛围优先，只要整体意境对了就值得", c: "想到什么摆什么，最后形成一种意外和谐的感觉" },
    { prompt: "当“真相”与“安慰”只能选一个时，你更可能：", a: "说出真相，即使它残酷，也比虚假更有价值", b: "选择安慰，因为有时候人比真相更需要被保护", c: "暂时保留答案，等对方准备好再让他知道全部事实" },
  ],
  "zh-TW": [
    { prompt: "當基金會準備召開一場跨時代會議時，你通常會：", a: "主動走進人群，和不同的人交換情報與看法", b: "找一個安靜的位置，先觀察每個人的狀態再決定是否開口", c: "坐在角落翻資料，等別人來問你時再回答" },
    { prompt: "面對一段來源不明的「歷史碎片」，你最先在意的是：", a: "它表面的細節、年代痕跡和能確認的客觀資訊", b: "它背後可能隱藏的象徵意義和更大的命運暗示", c: "它會不會和某個人、某段記憶產生特殊聯繫" },
    { prompt: "如果同伴在任務中因為情緒波動影響了原計畫，你會：", a: "先把局面拉回正軌，避免任務繼續失控", b: "先理解他為什麼會這樣，再決定怎麼處理", c: "先穩住大家的氣氛，別讓事情進一步惡化" },
    { prompt: "距離「暴雨」降臨只剩最後幾個小時，你的手提箱會是：", a: "早已整理完畢，物品分類清楚，隨時可以出發", b: "裝了很多臨時決定帶走的東西，有點亂但都捨不得放下", c: "還沒完全收好，因為你總覺得還有什麼重要的沒想起來" },
    { prompt: "當你需要決定下一個行動時代的座標時，你更傾向於：", a: "召集所有相關成員討論，盡量整合更多意見", b: "自己獨立分析地圖、資料和線索後再做決定", c: "先聽一個你最信任的人的判斷，再補充自己的想法" },
    { prompt: "你如何看待「預言」這種東西？", a: "預言不如證據，只有能驗證的東西才值得信任", b: "預言是命運留下的痕跡，不能輕易忽視", c: "不必全信，但它往往能反映人心真正恐懼的方向" },
    { prompt: "在評價一位神秘學家的價值時，你更看重：", a: "他的能力、判斷力與完成任務的穩定性", b: "他的信念、情感和是否仍保有溫柔的部分", c: "他的獨特性——是否擁有別人無法替代的氣質與才能" },
    { prompt: "面對一個明顯不合理的基金會指令，你會：", a: "先執行，再在事後提出問題與優化建議", b: "如果它違背你的原則，你會直接拒絕或質疑", c: "表面接受，但會在執行過程中盡量修正到更合理的方向" },
    { prompt: "在荒原中布置建築時，你更偏向：", a: "功能優先，布局整齊，方便管理和資源運轉", b: "氛圍優先，只要整體意境對了就值得", c: "想到什麼擺什麼，最後形成一種意外和諧的感覺" },
    { prompt: "當「真相」與「安慰」只能選一個時，你更可能：", a: "說出真相，即使它殘酷，也比虛假更有價值", b: "選擇安慰，因為有時候人比真相更需要被保護", c: "暫時保留答案，等對方準備好再讓他知道全部事實" },
  ],
  en: [
    { prompt: "When the Foundation prepares a cross-era conference, you usually:", a: "Step into the crowd and exchange intelligence and views with different people", b: "Find a quiet spot, observe everyone's state, then decide whether to speak", c: "Sit in a corner reading files, answering only when someone asks" },
    { prompt: "Facing an unidentified “historical fragment,” what do you notice first?", a: "Its surface details, age marks, and confirmable objective information", b: "The symbolic meaning and larger hints of fate hidden behind it", c: "Whether it has a special link to a person or memory" },
    { prompt: "If a companion's emotions disrupt the original plan during a mission, you will:", a: "Pull the situation back on track before the mission loses control", b: "First understand why they reacted that way, then decide what to do", c: "Stabilize the group's mood so things do not worsen" },
    { prompt: "With only a few hours before the Storm, your suitcase is:", a: "Already packed, clearly sorted, and ready to leave at any moment", b: "Full of last-minute things you cannot bear to leave, a little messy", c: "Still not fully packed because you feel something important is missing" },
    { prompt: "When choosing the coordinates for the next era of action, you prefer to:", a: "Gather all relevant members and integrate as many opinions as possible", b: "Analyze maps, files, and clues independently before deciding", c: "Hear the judgment of someone you trust most, then add your own view" },
    { prompt: "How do you view prophecy?", a: "Prophecy is inferior to evidence; only verifiable things deserve trust", b: "Prophecy is a trace left by fate and should not be ignored lightly", c: "It need not be fully believed, but it often reflects what people truly fear" },
    { prompt: "When judging an arcanist's value, you care more about:", a: "Their ability, judgment, and stability in completing missions", b: "Their beliefs, emotions, and whether they still keep a gentle part", c: "Their uniqueness: whether they have an irreplaceable talent and temperament" },
    { prompt: "Facing an obviously unreasonable Foundation order, you will:", a: "Execute first, then raise questions and suggestions afterward", b: "Reject or question it directly if it violates your principles", c: "Accept on the surface, but adjust it toward reason while carrying it out" },
    { prompt: "When arranging buildings in the Wilderness, you prefer:", a: "Function first: tidy layout, easy management, and smooth resources", b: "Atmosphere first: if the mood is right, it is worth it", c: "Place things as they come to mind, forming accidental harmony" },
    { prompt: "When “truth” and “comfort” cannot coexist, you are more likely to:", a: "Tell the truth; even cruel truth is more valuable than falsehood", b: "Choose comfort, because sometimes people need protection more than truth", c: "Hold the answer for now and reveal the whole truth when they are ready" },
  ],
  ja: [
    { prompt: "財団が時代をまたぐ会議を開く時、あなたは普段：", a: "自分から人混みに入り、さまざまな人と情報や見解を交わす", b: "静かな場所を見つけ、全員の状態を観察してから話すか決める", c: "隅で資料を読み、誰かに聞かれた時だけ答える" },
    { prompt: "出所不明の「歴史の断片」を前に、最初に気にするのは：", a: "表面の細部、年代の痕跡、確認できる客観情報", b: "背後に隠れた象徴や大きな運命の暗示", c: "誰かやある記憶と特別につながるかどうか" },
    { prompt: "任務中、仲間の感情が計画に影響したら、あなたは：", a: "まず状況を軌道に戻し、任務の暴走を防ぐ", b: "なぜそうなったか理解してから対応を決める", c: "場の空気を落ち着かせ、悪化を防ぐ" },
    { prompt: "「嵐」まで残り数時間、あなたのスーツケースは：", a: "すでに整理済みで分類も明確、いつでも出発できる", b: "急に持っていくと決めた物が多く、少し乱雑だが捨てられない", c: "まだ完全に片付いていない。大事な何かを忘れている気がする" },
    { prompt: "次に行動する時代の座標を決める時、あなたは：", a: "関係者全員を集め、できるだけ多くの意見を統合する", b: "地図、資料、手掛かりを一人で分析してから決める", c: "最も信頼する人の判断を聞き、自分の考えを補う" },
    { prompt: "「予言」をどう見ていますか？", a: "予言より証拠。検証できるものだけが信頼に値する", b: "予言は運命の痕跡であり、軽視できない", c: "全て信じる必要はないが、人の本当の恐れを映すことがある" },
    { prompt: "神秘学家の価値を評価する時、より重視するのは：", a: "能力、判断力、任務を安定して完了する力", b: "信念、感情、そしてまだ優しさを保っているか", c: "独自性。代替できない気質と才能を持つかどうか" },
    { prompt: "明らかに不合理な財団命令を前に、あなたは：", a: "まず実行し、後で問題点と改善案を出す", b: "原則に反するなら直接拒否または疑問を呈する", c: "表向きは受け入れ、実行中にできるだけ合理的に修正する" },
    { prompt: "荒原に建築を配置する時、あなたは：", a: "機能優先。整った配置で管理と資源運用をしやすくする", b: "雰囲気優先。全体の情緒が合えば価値がある", c: "思いついたものを置き、最後に偶然の調和を作る" },
    { prompt: "「真実」と「慰め」のどちらかしか選べない時、あなたは：", a: "残酷でも真実を告げる。偽りより価値がある", b: "慰めを選ぶ。人は時に真実より保護を必要とする", c: "答えを一時保留し、相手が準備できてから全てを伝える" },
  ],
  ko: [
    { prompt: "재단이 시대를 넘는 회의를 준비할 때, 당신은 보통:", a: "먼저 사람들 사이로 들어가 여러 사람과 정보와 견해를 나눈다", b: "조용한 자리를 찾아 모두의 상태를 본 뒤 말할지 결정한다", c: "구석에서 자료를 읽다가 누가 물어보면 대답한다" },
    { prompt: "출처 불명의 “역사 조각”을 마주하면 가장 먼저 신경 쓰는 것은:", a: "표면의 세부, 시대의 흔적, 확인 가능한 객관 정보", b: "그 뒤에 숨은 상징과 더 큰 운명의 암시", c: "누군가나 어떤 기억과 특별히 이어지는지" },
    { prompt: "임무 중 동료의 감정이 원래 계획에 영향을 주면, 당신은:", a: "먼저 상황을 정상 궤도로 돌려 임무가 더 흔들리지 않게 한다", b: "왜 그렇게 되었는지 이해한 뒤 처리 방법을 정한다", c: "분위기를 안정시켜 일이 더 악화되지 않게 한다" },
    { prompt: "“폭우”까지 몇 시간밖에 남지 않았다면, 당신의 가방은:", a: "이미 정리되어 있고 물건도 분류되어 언제든 출발 가능하다", b: "급히 가져가기로 한 물건이 많아 어수선하지만 놓고 갈 수 없다", c: "아직 다 챙기지 못했다. 중요한 뭔가가 떠오르지 않은 것 같다" },
    { prompt: "다음 행동 시대의 좌표를 정해야 할 때, 당신은:", a: "관련된 모두를 불러 최대한 많은 의견을 모은다", b: "지도, 자료, 단서를 혼자 분석한 뒤 결정한다", c: "가장 신뢰하는 사람의 판단을 먼저 듣고 내 생각을 보탠다" },
    { prompt: "“예언”을 어떻게 보나요?", a: "예언보다 증거다. 검증 가능한 것만 신뢰할 가치가 있다", b: "예언은 운명이 남긴 흔적이므로 쉽게 무시할 수 없다", c: "전부 믿을 필요는 없지만, 사람의 진짜 두려움을 비출 때가 많다" },
    { prompt: "아르카니스트의 가치를 평가할 때 더 중요하게 보는 것은:", a: "능력, 판단력, 임무를 안정적으로 완수하는 힘", b: "신념, 감정, 아직 부드러운 부분을 지녔는지", c: "독특함. 누구도 대신할 수 없는 기질과 재능이 있는지" },
    { prompt: "명백히 불합리한 재단 명령을 마주하면, 당신은:", a: "먼저 실행하고 사후에 문제와 개선안을 제시한다", b: "원칙에 어긋나면 직접 거절하거나 의문을 제기한다", c: "겉으로는 받아들이되 실행 중 더 합리적인 방향으로 고친다" },
    { prompt: "황야에 건물을 배치할 때, 당신은:", a: "기능 우선. 정돈된 배치로 관리와 자원 운용을 쉽게 한다", b: "분위기 우선. 전체 의도가 맞으면 그걸로 충분하다", c: "떠오르는 대로 놓고 마지막에 뜻밖의 조화를 만든다" },
    { prompt: "“진실”과 “위로” 중 하나만 고를 수 있다면, 당신은:", a: "진실을 말한다. 잔혹해도 거짓보다 가치 있다", b: "위로를 택한다. 때로 사람은 진실보다 보호가 필요하다", c: "잠시 답을 보류하고 상대가 준비되면 모든 사실을 알린다" },
  ],
  fr: [
    { prompt: "Quand la Fondation prépare une conférence trans-époques, vous avez tendance à :", a: "Entrer dans la foule et échanger renseignements et avis avec différentes personnes", b: "Trouver un endroit calme, observer l'état de chacun puis décider de parler", c: "Lire des dossiers dans un coin et répondre seulement si l'on vous interroge" },
    { prompt: "Face à un « fragment historique » d'origine inconnue, vous remarquez d'abord :", a: "Ses détails visibles, ses traces d'époque et les informations objectives vérifiables", b: "Le sens symbolique et les signes d'un destin plus vaste cachés derrière lui", c: "Son lien possible avec une personne ou un souvenir particulier" },
    { prompt: "Si l'émotion d'un compagnon perturbe le plan pendant une mission, vous :", a: "Ramenez d'abord la situation sur les rails pour éviter la perte de contrôle", b: "Cherchez d'abord à comprendre pourquoi il réagit ainsi, puis décidez", c: "Stabilisez l'ambiance du groupe pour éviter que cela empire" },
    { prompt: "À quelques heures de la Tempête, votre valise est :", a: "Déjà prête, bien classée et disponible pour partir à tout moment", b: "Pleine d'objets décidés au dernier moment, un peu désordonnée mais précieuse", c: "Pas totalement prête, car vous sentez avoir oublié quelque chose d'important" },
    { prompt: "Pour décider les coordonnées de la prochaine époque d'action, vous préférez :", a: "Réunir toutes les personnes concernées et intégrer plus d'avis", b: "Analyser seul cartes, dossiers et indices avant de décider", c: "Écouter d'abord la personne de confiance, puis compléter avec votre idée" },
    { prompt: "Comment considérez-vous la prophétie ?", a: "Elle vaut moins que les preuves; seul le vérifiable mérite confiance", b: "Elle est une trace du destin et ne doit pas être ignorée", c: "Il ne faut pas tout croire, mais elle montre souvent la vraie peur des gens" },
    { prompt: "Pour juger la valeur d'un arcaniste, vous privilégiez :", a: "Sa capacité, son jugement et sa stabilité dans les missions", b: "Ses croyances, ses émotions et la part de douceur qu'il conserve", c: "Son unicité: un tempérament et un talent irremplaçables" },
    { prompt: "Face à un ordre manifestement déraisonnable de la Fondation, vous :", a: "Exécutez d'abord, puis proposez questions et améliorations ensuite", b: "Le refusez ou le questionnez directement s'il viole vos principes", c: "L'acceptez en surface, tout en le corrigeant pendant l'exécution" },
    { prompt: "En aménageant les bâtiments du Désert, vous préférez :", a: "La fonction: ordre, gestion facile et ressources fluides", b: "L'atmosphère: si l'impression générale est juste, cela vaut la peine", c: "Placer selon l'inspiration jusqu'à former une harmonie inattendue" },
    { prompt: "Si « vérité » et « réconfort » ne peuvent coexister, vous :", a: "Dites la vérité; même cruelle, elle vaut mieux que le faux", b: "Choisissez le réconfort, car parfois il faut protéger les gens", c: "Gardez la réponse jusqu'à ce que l'autre soit prêt à tout entendre" },
  ],
  de: [
    { prompt: "Wenn die Stiftung eine epochenübergreifende Konferenz vorbereitet, wirst du meist:", a: "Aktiv in die Menge gehen und Informationen sowie Ansichten austauschen", b: "Einen ruhigen Platz suchen, alle beobachten und dann entscheiden, ob du sprichst", c: "In einer Ecke Akten lesen und erst antworten, wenn man dich fragt" },
    { prompt: "Bei einem unbekannten „Geschichtsfragment“ achtest du zuerst auf:", a: "Oberflächendetails, Altersspuren und überprüfbare objektive Informationen", b: "Mögliche Symbolik und größere Schicksalshinweise dahinter", c: "Ob es mit einer Person oder Erinnerung besonders verbunden ist" },
    { prompt: "Wenn die Emotionen eines Gefährten den Missionsplan stören, wirst du:", a: "Die Lage zuerst stabilisieren, damit die Mission nicht entgleist", b: "Zuerst verstehen, warum es passiert, und dann handeln", c: "Die Stimmung der Gruppe beruhigen, damit es nicht schlimmer wird" },
    { prompt: "Wenige Stunden vor dem Sturm ist dein Koffer:", a: "Längst gepackt, klar sortiert und jederzeit bereit", b: "Voll mit kurzfristig gewählten Dingen, etwas chaotisch, aber unverzichtbar", c: "Noch nicht ganz gepackt, weil du etwas Wichtiges zu vergessen glaubst" },
    { prompt: "Wenn du die Koordinaten der nächsten Handlungsepoche wählst, bevorzugst du:", a: "Alle relevanten Mitglieder versammeln und möglichst viele Meinungen verbinden", b: "Karten, Akten und Hinweise allein analysieren und dann entscheiden", c: "Erst auf die vertrauteste Person hören und deine Gedanken ergänzen" },
    { prompt: "Wie siehst du Prophezeiungen?", a: "Beweise zählen mehr; nur Überprüfbares verdient Vertrauen", b: "Prophezeiung ist eine Spur des Schicksals und darf nicht ignoriert werden", c: "Man muss nicht alles glauben, doch sie zeigt oft die wahre Angst der Menschen" },
    { prompt: "Beim Bewerten eines Arkanisten zählt für dich mehr:", a: "Fähigkeit, Urteilskraft und stabile Missionsleistung", b: "Glaube, Gefühl und ob noch eine sanfte Seite vorhanden ist", c: "Einzigartigkeit: unersetzliche Art und Begabung" },
    { prompt: "Bei einem offensichtlich unvernünftigen Stiftungsbefehl wirst du:", a: "Zuerst ausführen und später Fragen sowie Verbesserungen einbringen", b: "Direkt ablehnen oder hinterfragen, wenn er deinen Prinzipien widerspricht", c: "Äußerlich akzeptieren, aber bei der Ausführung vernünftiger korrigieren" },
    { prompt: "Beim Bauen in der Wildnis bevorzugst du:", a: "Funktion zuerst: ordentliche Struktur, einfache Verwaltung, gute Ressourcenwege", b: "Atmosphäre zuerst: wenn die Gesamtstimmung stimmt, lohnt es sich", c: "Alles nach Einfall platzieren, bis zufällige Harmonie entsteht" },
    { prompt: "Wenn „Wahrheit“ und „Trost“ nicht zusammengehen, wirst du eher:", a: "Die Wahrheit sagen; selbst grausam ist sie wertvoller als Lüge", b: "Trost wählen, denn Menschen brauchen manchmal mehr Schutz als Wahrheit", c: "Die Antwort vorerst behalten und alles sagen, wenn die Person bereit ist" },
  ],
  es: [
    { prompt: "Cuando la Fundación prepara una conferencia entre eras, normalmente:", a: "Entras en la multitud e intercambias información y opiniones", b: "Buscas un lugar tranquilo, observas a todos y luego decides si hablar", c: "Lees documentos en una esquina y respondes cuando te preguntan" },
    { prompt: "Ante un “fragmento histórico” de origen desconocido, primero te importa:", a: "Sus detalles visibles, marcas de época e información objetiva confirmable", b: "El simbolismo oculto y las señales de un destino mayor", c: "Si conecta de forma especial con alguien o con un recuerdo" },
    { prompt: "Si las emociones de un compañero alteran el plan durante una misión, tú:", a: "Devuelves la situación al camino correcto para evitar más caos", b: "Primero entiendes por qué ocurrió y luego decides qué hacer", c: "Estabilizas el ánimo del grupo para que no empeore" },
    { prompt: "A pocas horas de la Tormenta, tu maleta está:", a: "Ya ordenada, clasificada y lista para partir", b: "Llena de cosas decididas a última hora, algo caótica pero irrenunciable", c: "Aún incompleta porque sientes que falta algo importante" },
    { prompt: "Al decidir las coordenadas de la próxima era de acción, prefieres:", a: "Reunir a todos los implicados e integrar más opiniones", b: "Analizar mapas, archivos y pistas por tu cuenta antes de decidir", c: "Escuchar primero a quien más confías y luego añadir tu idea" },
    { prompt: "¿Cómo ves las profecías?", a: "Valen menos que la evidencia; solo lo verificable merece confianza", b: "Son huellas del destino y no deben ignorarse", c: "No hay que creerlas del todo, pero suelen mostrar el miedo real de la gente" },
    { prompt: "Al valorar a un arcanista, te importa más:", a: "Su capacidad, juicio y estabilidad para completar misiones", b: "Sus creencias, emociones y si conserva una parte amable", c: "Su singularidad: talento y temperamento irreemplazables" },
    { prompt: "Ante una orden claramente irrazonable de la Fundación, tú:", a: "La ejecutas primero y luego planteas problemas y mejoras", b: "La rechazas o cuestionas si viola tus principios", c: "La aceptas en apariencia, pero la corriges durante la ejecución" },
    { prompt: "Al colocar edificios en el Páramo, prefieres:", a: "Función primero: orden, gestión fácil y recursos fluidos", b: "Atmósfera primero: si la intención general funciona, vale la pena", c: "Colocar lo que se te ocurra hasta formar una armonía inesperada" },
    { prompt: "Si “verdad” y “consuelo” no pueden coexistir, probablemente:", a: "Dirás la verdad; aunque cruel, vale más que lo falso", b: "Elegirás consolar, porque a veces la gente necesita protección", c: "Guardarás la respuesta hasta que la persona esté lista para saber todo" },
  ],
  ru: [
    { prompt: "Когда Фонд готовит межэпохальную конференцию, вы обычно:", a: "Идете в толпу и обмениваетесь сведениями и мнениями с разными людьми", b: "Находите тихое место, наблюдаете за всеми и решаете, говорить ли", c: "Сидите в углу с досье и отвечаете, когда вас спрашивают" },
    { prompt: "Перед неизвестным «историческим фрагментом» вы сначала замечаете:", a: "Поверхностные детали, следы эпохи и проверяемые факты", b: "Скрытые символы и намеки на более крупную судьбу", c: "Связь с каким-то человеком или особой памятью" },
    { prompt: "Если эмоции спутника нарушили план миссии, вы:", a: "Сначала вернете ситуацию в русло, чтобы миссия не вышла из-под контроля", b: "Сначала поймете причину реакции, затем решите, что делать", c: "Стабилизируете атмосферу, чтобы все не стало хуже" },
    { prompt: "За несколько часов до Бури ваш чемодан:", a: "Давно собран, вещи четко разложены, можно уходить в любой момент", b: "Полон вещей, взятых в последний миг; беспорядочно, но жалко оставить", c: "Еще не собран полностью: кажется, вы забыли что-то важное" },
    { prompt: "Выбирая координаты следующей эпохи действия, вы скорее:", a: "Соберете всех причастных и объедините как можно больше мнений", b: "Самостоятельно изучите карты, досье и улики, а потом решите", c: "Сначала выслушаете самого доверенного человека, затем добавите свое" },
    { prompt: "Как вы относитесь к пророчествам?", a: "Пророчество хуже доказательств; доверять стоит только проверяемому", b: "Пророчество — след судьбы, его нельзя легко игнорировать", c: "Верить всему не нужно, но оно часто показывает истинный страх людей" },
    { prompt: "Оценивая ценность арканиста, вы больше смотрите на:", a: "Способности, рассудительность и стабильность выполнения миссий", b: "Убеждения, чувства и сохраненную мягкость", c: "Уникальность: незаменимые характер и талант" },
    { prompt: "Перед явно неразумным приказом Фонда вы:", a: "Сначала выполните, затем поднимете вопросы и предложения", b: "Откажетесь или прямо усомнитесь, если он против принципов", c: "Внешне примете, но по ходу исполнения исправите разумнее" },
    { prompt: "Размещая здания в Пустоши, вы предпочитаете:", a: "Функцию: порядок, управление и движение ресурсов", b: "Атмосферу: если общий образ верен, это стоит того", c: "Ставить по вдохновению, пока не возникнет случайная гармония" },
    { prompt: "Если «истина» и «утешение» несовместимы, вы скорее:", a: "Скажете истину; даже жестокая, она ценнее лжи", b: "Выберете утешение, ведь людям иногда нужна защита", c: "Временно удержите ответ и скажете все, когда человек будет готов" },
  ],
};

const resultMeta = {
  INTJ: { group: "NT", badge: "VT", character: "Vertin" },
  INTP: { group: "NT", badge: "37", character: "37" },
  ENTJ: { group: "NT", badge: "CN", character: "Constantine" },
  ENTP: { group: "NT", badge: "ML", character: "Melania" },
  INFJ: { group: "NF", badge: "DV", character: "Druvis III" },
  INFP: { group: "NF", badge: "SC", character: "Schneider" },
  ENFJ: { group: "NF", badge: "SN", character: "Sonetto" },
  ENFP: { group: "NF", badge: "RG", character: "Regulus" },
  ISTJ: { group: "SJ", badge: "MZ", character: "Madam Z" },
  ISFJ: { group: "SJ", badge: "AA", character: "An-an Lee" },
  ESTJ: { group: "SJ", badge: "MT", character: "Matilda" },
  ESFJ: { group: "SJ", badge: "TF", character: "Tooth Fairy" },
  ISTP: { group: "SP", badge: "KB", character: "Kaalaa Baunaa" },
  ISFP: { group: "SP", badge: "VG", character: "Voyager" },
  ESTP: { group: "SP", badge: "PV", character: "Pavane" },
  ESFP: { group: "SP", badge: "DG", character: "Digger" },
};

const characterNames = {
  "zh-CN": {
    INTJ: "维尔汀",
    INTP: "37",
    ENTJ: "康斯坦丁",
    ENTP: "梅兰妮",
    INFJ: "槲寄生",
    INFP: "斯奈德",
    ENFJ: "索内托",
    ENFP: "星锑",
    ISTJ: "Z女士",
    ISFJ: "安安李",
    ESTJ: "玛蒂尔达",
    ESFJ: "牙仙",
    ISTP: "卡拉邦",
    ISFP: "远旅",
    ESTP: "帕瓦妮",
    ESFP: "泥鯭的士",
  },
  "zh-TW": {
    INTJ: "維爾汀",
    INTP: "37",
    ENTJ: "康斯坦丁",
    ENTP: "梅蘭妮",
    INFJ: "槲寄生",
    INFP: "斯奈德",
    ENFJ: "索內托",
    ENFP: "星銻",
    ISTJ: "Z女士",
    ISFJ: "安安李",
    ESTJ: "瑪蒂爾達",
    ESFJ: "牙仙",
    ISTP: "卡拉邦",
    ISFP: "遠旅",
    ESTP: "帕瓦妮",
    ESFP: "泥鯭的士",
  },
};

const typeAliases = {
  "zh-CN": { INTJ: "建筑师", INTP: "逻辑学家", ENTJ: "指挥官", ENTP: "辩论家", INFJ: "提倡者", INFP: "调解者", ENFJ: "主人公", ENFP: "竞选者", ISTJ: "物流师", ISFJ: "守卫者", ESTJ: "总经理", ESFJ: "执政官", ISTP: "鉴赏家", ISFP: "冒险家", ESTP: "企业家", ESFP: "表演者" },
  "zh-TW": { INTJ: "建築師", INTP: "邏輯學家", ENTJ: "指揮官", ENTP: "辯論家", INFJ: "提倡者", INFP: "調停者", ENFJ: "主人公", ENFP: "競選者", ISTJ: "物流師", ISFJ: "守衛者", ESTJ: "總經理", ESFJ: "執政官", ISTP: "鑑賞家", ISFP: "冒險家", ESTP: "企業家", ESFP: "表演者" },
  en: { INTJ: "Architect", INTP: "Logician", ENTJ: "Commander", ENTP: "Debater", INFJ: "Advocate", INFP: "Mediator", ENFJ: "Protagonist", ENFP: "Campaigner", ISTJ: "Logistician", ISFJ: "Defender", ESTJ: "Executive", ESFJ: "Consul", ISTP: "Virtuoso", ISFP: "Adventurer", ESTP: "Entrepreneur", ESFP: "Entertainer" },
  ja: { INTJ: "建築家", INTP: "論理学者", ENTJ: "指揮官", ENTP: "討論者", INFJ: "提唱者", INFP: "仲介者", ENFJ: "主人公", ENFP: "広報運動家", ISTJ: "管理者", ISFJ: "擁護者", ESTJ: "幹部", ESFJ: "領事", ISTP: "巨匠", ISFP: "冒険家", ESTP: "起業家", ESFP: "エンターテイナー" },
  ko: { INTJ: "전략가", INTP: "논리술사", ENTJ: "지휘관", ENTP: "토론가", INFJ: "옹호자", INFP: "중재자", ENFJ: "주인공", ENFP: "활동가", ISTJ: "현실주의자", ISFJ: "수호자", ESTJ: "경영자", ESFJ: "집정관", ISTP: "장인", ISFP: "모험가", ESTP: "사업가", ESFP: "연예인" },
  fr: { INTJ: "Architecte", INTP: "Logicien", ENTJ: "Commandant", ENTP: "Débatteur", INFJ: "Avocat", INFP: "Médiateur", ENFJ: "Protagoniste", ENFP: "Inspirateur", ISTJ: "Logisticien", ISFJ: "Défenseur", ESTJ: "Directeur", ESFJ: "Consul", ISTP: "Virtuose", ISFP: "Aventurier", ESTP: "Entrepreneur", ESFP: "Artiste" },
  de: { INTJ: "Architekt", INTP: "Logiker", ENTJ: "Kommandeur", ENTP: "Debattierer", INFJ: "Advokat", INFP: "Mediator", ENFJ: "Protagonist", ENFP: "Aktivist", ISTJ: "Logistiker", ISFJ: "Verteidiger", ESTJ: "Exekutive", ESFJ: "Konsul", ISTP: "Virtuose", ISFP: "Abenteurer", ESTP: "Unternehmer", ESFP: "Entertainer" },
  es: { INTJ: "Arquitecto", INTP: "Lógico", ENTJ: "Comandante", ENTP: "Debatidor", INFJ: "Abogado", INFP: "Mediador", ENFJ: "Protagonista", ENFP: "Activista", ISTJ: "Logista", ISFJ: "Defensor", ESTJ: "Ejecutivo", ESFJ: "Cónsul", ISTP: "Virtuoso", ISFP: "Aventurero", ESTP: "Emprendedor", ESFP: "Animador" },
  ru: { INTJ: "Архитектор", INTP: "Логик", ENTJ: "Командир", ENTP: "Полемист", INFJ: "Советник", INFP: "Посредник", ENFJ: "Протагонист", ENFP: "Борец", ISTJ: "Логист", ISFJ: "Защитник", ESTJ: "Администратор", ESFJ: "Консул", ISTP: "Виртуоз", ISFP: "Авантюрист", ESTP: "Предприниматель", ESFP: "Артист" },
};

const groupLabels = {
  "zh-CN": { NT: "守序 / 分析组", NF: "理想 / 共情组", SJ: "守护 / 务实组", SP: "艺术 / 探险组" },
  "zh-TW": { NT: "守序 / 分析組", NF: "理想 / 共情組", SJ: "守護 / 務實組", SP: "藝術 / 探險組" },
  en: { NT: "Order / Analysis", NF: "Ideal / Empathy", SJ: "Guard / Pragmatic", SP: "Art / Expedition" },
  ja: { NT: "秩序 / 分析組", NF: "理想 / 共感組", SJ: "守護 / 実務組", SP: "芸術 / 探検組" },
  ko: { NT: "질서 / 분석조", NF: "이상 / 공감조", SJ: "수호 / 실무조", SP: "예술 / 탐험조" },
  fr: { NT: "Ordre / Analyse", NF: "Idéal / Empathie", SJ: "Garde / Pragmatisme", SP: "Art / Expédition" },
  de: { NT: "Ordnung / Analyse", NF: "Ideal / Empathie", SJ: "Schutz / Praxis", SP: "Kunst / Expedition" },
  es: { NT: "Orden / Análisis", NF: "Ideal / Empatía", SJ: "Guardia / Pragmatismo", SP: "Arte / Expedición" },
  ru: { NT: "Порядок / Анализ", NF: "Идеал / Эмпатия", SJ: "Защита / Практика", SP: "Искусство / Экспедиция" },
};

const typeMotifs = {
  "zh-CN": { INTJ: "你是时间的见证者，孤独的司辰。世界在你眼中是一盘复杂的棋局。", INTP: "数字是宇宙的唯一真理，你只存在于公理与证明的纯粹世界里。", ENTJ: "秩序必须被建立，无论付出何种代价。你是棋手，而非棋子。", ENTP: "规矩就是用来被打破的，尤其是在一场华丽的完美犯罪之中。", INFJ: "森林听从你的低语。你深居于此，为了守护那些破碎的旧梦。", INFP: "橘子花、硝烟与爱。你的内心是一个潮湿且充满诗意的南方港口。", ENFJ: "你是最坚定的守护者。手中的笔不仅为了记录，更为了书写公义。", ENFP: "摇滚万岁！自由万岁！在这即将沉没的世界，让我们开大音量！", ISTJ: "严格的程序，精准的时间。在混乱的时代，你是基金会最稳定的锚点。", ISFJ: "你用日常照料补上别人忽略的裂缝，并固执地守住能让人安心的秩序。", ESTJ: "一百分！必须是一百分！每一根羽毛都必须摆放在它应有的位置。", ESFJ: "收集那些带血的乳牙，是为了治愈更深层的恐惧。你是理性的慈悲。", ISTP: "比起言语，你更相信工具的重量与星空的广袤。", ISFP: "星尘在你指尖流转。你用未知的乐章，填补宇宙的空白。", ESTP: "舞步、赌注与当下的心跳，你总能在危险开始的地方活过来。", ESFP: "整个世界都是一场行为艺术，而我，就是那场最高调的抗议。" },
  "zh-TW": { INTJ: "你是時間的見證者，孤獨的司辰。世界在你眼中是一盤複雜的棋局。", INTP: "數字是宇宙的唯一真理，你只存在於公理與證明的純粹世界裡。", ENTJ: "秩序必須被建立，無論付出何種代價。你是棋手，而非棋子。", ENTP: "規矩就是用來被打破的，尤其是在一場華麗的完美犯罪之中。", INFJ: "森林聽從你的低語。你深居於此，為了守護那些破碎的舊夢。", INFP: "橘子花、硝煙與愛。你的內心是一個潮濕且充滿詩意的南方港口。", ENFJ: "你是最堅定的守護者。手中的筆不僅為了記錄，更為了書寫公義。", ENFP: "搖滾萬歲！自由萬歲！在這即將沉沒的世界，讓我們開大音量！", ISTJ: "嚴格的程序，精準的時間。在混亂的時代，你是基金會最穩定的錨點。", ISFJ: "你用日常照料補上別人忽略的裂縫，並固執地守住能讓人安心的秩序。", ESTJ: "一百分！必須是一百分！每一根羽毛都必須擺放在它應有的位置。", ESFJ: "收集那些帶血的乳牙，是為了治癒更深層的恐懼。你是理性的慈悲。", ISTP: "比起言語，你更相信工具的重量與星空的廣袤。", ISFP: "星塵在你指尖流轉。你用未知的樂章，填補宇宙的空白。", ESTP: "舞步、賭注與當下的心跳，你總能在危險開始的地方活過來。", ESFP: "整個世界都是一場行為藝術，而我，就是那場最高調的抗議。" },
  en: { INTJ: "You read time like a chessboard and keep silent for the longer answer.", INTP: "You trust numbers and proof, turning mysteries into clean models.", ENTJ: "You build order and seize direction when chaos hesitates.", ENTP: "You break rules beautifully and turn dead ends into plans.", INFJ: "You hear the forest's echo and guard old dreams others cannot see.", INFP: "You keep tenderness, romance, and stubborn loyalty in a rainlit harbor.", ENFJ: "You gather people through conviction and give justice a language.", ENFP: "You turn the final minute before the end into high-volume rock.", ISTJ: "You make procedure, time, and duty an anchor in disorder.", ISFJ: "You mend overlooked fractures with practical, daily care.", ESTJ: "You pursue one hundred points and return every detail to its place.", ESFJ: "You care for the group through order, steadiness, and rational mercy.", ISTP: "You trust tools, touch, and answers tested by your own hands.", ISFP: "You fill the universe's silence with stardust, music, and instinct.", ESTP: "You wake the moment danger begins and take initiative fast.", ESFP: "You turn the world into performance art and refuse a quiet exit." },
  ja: { INTJ: "時間を盤面のように読み、遠い答えのため沈黙を保ちます。", INTP: "数字と証明を信じ、謎を澄んだ模型へ変えます。", ENTJ: "混沌の中で秩序を築き、進む方向を握ります。", ENTP: "規則を美しく破り、行き止まりを計画に変えます。", INFJ: "森の反響を聞き、見えない古い夢を守ります。", INFP: "優しさ、浪漫、頑固な忠誠を雨の港に隠します。", ENFJ: "信念で人を集め、正義に進む言葉を与えます。", ENFP: "終末前の一分さえ大音量のロックに変えます。", ISTJ: "手順、時間、責任を混乱の錨にします。", ISFJ: "日々の世話で見落とされた亀裂を埋めます。", ESTJ: "百点を求め、すべての細部を正しい場所へ戻します。", ESFJ: "秩序と安定、理性的な慈悲で集団を支えます。", ISTP: "道具の重さ、手触り、自分で確かめた答えを信じます。", ISFP: "星屑、旋律、直感で宇宙の沈黙を満たします。", ESTP: "危険の始まりと同時に目覚め、主導権を取ります。", ESFP: "世界を行為芸術に変え、静かな退場を拒みます。" },
  ko: { INTJ: "시간을 체스판처럼 읽고 더 먼 답을 위해 침묵합니다.", INTP: "숫자와 증명을 믿고 수수께끼를 선명한 모델로 바꿉니다.", ENTJ: "혼란 속에서 질서를 세우고 방향을 장악합니다.", ENTP: "규칙을 아름답게 깨고 막다른 길을 계획으로 바꿉니다.", INFJ: "숲의 메아리를 듣고 보이지 않는 옛 꿈을 지킵니다.", INFP: "부드러움, 낭만, 고집스러운 충성을 비 오는 항구에 간직합니다.", ENFJ: "신념으로 사람을 모으고 정의에 나아갈 언어를 줍니다.", ENFP: "종말 전 마지막 1분도 큰 볼륨의 록으로 바꿉니다.", ISTJ: "절차, 시간, 책임을 혼란한 시대의 닻으로 만듭니다.", ISFJ: "실질적인 돌봄으로 놓친 균열을 메웁니다.", ESTJ: "백 점을 추구하고 모든 세부를 제자리로 돌립니다.", ESFJ: "질서와 안정, 이성적인 자비로 집단을 돌봅니다.", ISTP: "도구의 무게와 손끝, 직접 검증한 답을 믿습니다.", ISFP: "별먼지, 선율, 직감으로 우주의 침묵을 채웁니다.", ESTP: "위험이 시작되는 순간 깨어나 주도권을 잡습니다.", ESFP: "세계를 행위예술로 만들고 조용한 퇴장을 거부합니다." },
  fr: { INTJ: "Vous lisez le temps comme un échiquier et gardez le silence pour la réponse lointaine.", INTP: "Vous fiez aux nombres et aux preuves, transformant le mystère en modèle clair.", ENTJ: "Vous bâtissez l'ordre et prenez la direction quand le chaos hésite.", ENTP: "Vous brisez les règles avec panache et changez l'impasse en plan.", INFJ: "Vous entendez l'écho de la forêt et gardez les vieux rêves invisibles.", INFP: "Vous portez douceur, romantisme et loyauté têtue dans un port sous la pluie.", ENFJ: "Vous rassemblez par conviction et donnez une langue à la justice.", ENFP: "Vous changez la dernière minute avant la fin en rock à plein volume.", ISTJ: "Vous faites des procédures, du temps et du devoir une ancre dans le désordre.", ISFJ: "Vous réparez les failles oubliées par des soins concrets.", ESTJ: "Vous visez cent points et remettez chaque détail à sa place.", ESFJ: "Vous veillez sur le groupe par l'ordre, la stabilité et une compassion rationnelle.", ISTP: "Vous croyez aux outils, au toucher et aux réponses vérifiées par vos mains.", ISFP: "Vous remplissez le silence cosmique de poussière d'étoiles, de musique et d'instinct.", ESTP: "Vous vous éveillez dès que le danger commence et prenez l'initiative.", ESFP: "Vous transformez le monde en performance et refusez une sortie discrète." },
  de: { INTJ: "Du liest Zeit wie ein Schachbrett und schweigst für die fernere Antwort.", INTP: "Du vertraust Zahlen und Beweisen und machst Rätsel zu klaren Modellen.", ENTJ: "Du errichtest Ordnung und übernimmst die Richtung, wenn Chaos zögert.", ENTP: "Du brichst Regeln elegant und machst Sackgassen zu Plänen.", INFJ: "Du hörst das Echo des Waldes und schützt alte Träume, die andere nicht sehen.", INFP: "Du trägst Zärtlichkeit, Romantik und eigensinnige Treue in einem regennassen Hafen.", ENFJ: "Du sammelst Menschen durch Überzeugung und gibst Gerechtigkeit eine Sprache.", ENFP: "Du machst die letzte Minute vor dem Ende zu Rockmusik in voller Lautstärke.", ISTJ: "Du machst Verfahren, Zeit und Pflicht zum Anker im Durcheinander.", ISFJ: "Du flickst übersehene Risse mit praktischer Fürsorge.", ESTJ: "Du strebst nach hundert Punkten und bringst jedes Detail an seinen Platz.", ESFJ: "Du sorgst mit Ordnung, Stabilität und vernünftiger Güte für die Gruppe.", ISTP: "Du vertraust Werkzeugen, Griffgefühl und selbst geprüften Antworten.", ISFP: "Du füllst kosmische Stille mit Sternstaub, Musik und Instinkt.", ESTP: "Du erwachst im Moment der Gefahr und ergreifst sofort die Initiative.", ESFP: "Du machst die Welt zur Performance und verweigerst einen leisen Abgang." },
  es: { INTJ: "Lees el tiempo como un tablero y guardas silencio por la respuesta lejana.", INTP: "Confías en números y pruebas, convirtiendo misterios en modelos claros.", ENTJ: "Construyes orden y tomas el rumbo cuando el caos duda.", ENTP: "Rompes reglas con elegancia y conviertes callejones sin salida en planes.", INFJ: "Escuchas el eco del bosque y proteges sueños antiguos invisibles.", INFP: "Guardas ternura, romance y lealtad obstinada en un puerto lluvioso.", ENFJ: "Reúnes a otros con convicción y das lenguaje a la justicia.", ENFP: "Conviertes el último minuto antes del fin en rock a todo volumen.", ISTJ: "Haces de procedimiento, tiempo y deber un ancla en el desorden.", ISFJ: "Reparas grietas olvidadas con cuidado práctico.", ESTJ: "Buscas cien puntos y devuelves cada detalle a su sitio.", ESFJ: "Cuidas al grupo con orden, estabilidad y misericordia racional.", ISTP: "Confías en herramientas, tacto y respuestas probadas por tus manos.", ISFP: "Llenas el silencio cósmico con polvo de estrellas, música e instinto.", ESTP: "Despiertas cuando empieza el peligro y tomas la iniciativa.", ESFP: "Conviertes el mundo en performance y rechazas una salida discreta." },
  ru: { INTJ: "Вы читаете время как шахматную доску и молчите ради дальнего ответа.", INTP: "Вы доверяете числам и доказательствам, превращая тайны в ясные модели.", ENTJ: "Вы строите порядок и берете направление, когда хаос медлит.", ENTP: "Вы красиво ломаете правила и превращаете тупики в планы.", INFJ: "Вы слышите эхо леса и храните старые сны, невидимые другим.", INFP: "Вы несете нежность, романтику и упрямую верность в дождливой гавани.", ENFJ: "Вы собираете людей убеждением и даете справедливости язык.", ENFP: "Вы превращаете последнюю минуту перед концом в рок на полной громкости.", ISTJ: "Вы делаете порядок, время и долг якорем среди хаоса.", ISFJ: "Вы чините незамеченные трещины практической заботой.", ESTJ: "Вы стремитесь к ста баллам и возвращаете детали на место.", ESFJ: "Вы заботитесь о группе через порядок, устойчивость и разумное милосердие.", ISTP: "Вы доверяете инструментам, ощущению в руках и проверенным ответам.", ISFP: "Вы наполняете космическую тишину звездной пылью, музыкой и инстинктом.", ESTP: "Вы просыпаетесь в миг опасности и быстро берете инициативу.", ESFP: "Вы превращаете мир в перформанс и не принимаете тихий уход." },
};

Object.assign(resultMeta, {
  INTJ: { group: "NT", badge: "AR", character: "Arcana", image: "阿尔卡纳.webp" },
  INTP: { group: "NT", badge: "AP", character: "APPLe", image: "APPLe.webp" },
  ENTJ: { group: "NT", badge: "PM", character: "Pamiere", image: "帕米埃.webp" },
  ENTP: { group: "NT", badge: "X", character: "X", image: "X.webp" },
  INFJ: { group: "NF", badge: "DV", character: "Druvis III", image: "槲寄生.webp" },
  INFP: { group: "NF", badge: "SC", character: "Schneider", image: "斯奈德.webp" },
  ENFJ: { group: "NF", badge: "SN", character: "Sonetto", image: "十四行诗.webp" },
  ENFP: { group: "NF", badge: "SB", character: "Sotheby", image: "苏芙比.webp" },
  ISTJ: { group: "SJ", badge: "WT", character: "Winter", image: "冬.webp" },
  ISFJ: { group: "SJ", badge: "MT", character: "Matilda", image: "玛蒂尔达.webp" },
  ESTJ: { group: "SJ", badge: "FM", character: "Forget Me Not", image: "勿忘我.webp" },
  ESFJ: { group: "SJ", badge: "CH", character: "Charlie", image: "夏利.webp" },
  ISTP: { group: "SP", badge: "AA", character: "An-an Lee", image: "泥鯭的士.webp" },
  ISFP: { group: "SP", badge: "MR", character: "Marilyn", image: "玛丽莲.webp" },
  ESTP: { group: "SP", badge: "RG", character: "Regulus", image: "星锑.webp" },
  ESFP: { group: "SP", badge: "WF", character: "Winifred", image: "温妮弗雷德.webp" },
});

Object.assign(characterNames["zh-CN"], {
  INTJ: "阿尔卡纳",
  INTP: "APPLe",
  ENTJ: "帕米埃",
  ENTP: "X",
  INFJ: "槲寄生",
  INFP: "斯奈德",
  ENFJ: "十四行诗",
  ENFP: "苏芙比",
  ISTJ: "冬",
  ISFJ: "玛蒂尔达",
  ESTJ: "勿忘我",
  ESFJ: "夏利",
  ISTP: "泥鯭的士",
  ISFP: "玛丽莲",
  ESTP: "星锑",
  ESFP: "温妮弗雷德",
});

Object.assign(characterNames["zh-TW"], {
  INTJ: "阿爾卡納",
  INTP: "APPLe",
  ENTJ: "帕米埃",
  ENTP: "X",
  INFJ: "槲寄生",
  INFP: "斯奈德",
  ENFJ: "十四行詩",
  ENFP: "蘇芙比",
  ISTJ: "冬",
  ISFJ: "瑪蒂爾達",
  ESTJ: "勿忘我",
  ESFJ: "夏利",
  ISTP: "泥鯭的士",
  ISFP: "瑪麗蓮",
  ESTP: "星銻",
  ESFP: "溫妮弗雷德",
});

Object.assign(typeMotifs["zh-CN"], {
  INTJ: "你是迷雾中的执棋者。世界于你而言不是家园，而是一场必须赢下的漫长博弈。",
  INTP: "万物皆有其物理与神秘学的解释。比起盲目的感性，你更倾向于在真理的真空中呼吸。",
  ENTJ: "正义需要强有力的意志去贯彻。在你的审判席下，法律与秩序是不容置疑的基石。",
  ENTP: "混乱是发明者的乐园。你享受拆解规则的快感，并用奇思妙想重构一个荒诞的现实。",
  INFJ: "你是旧时代沉默的守望者。在喧嚣的荒野中，你用孤独的理想编织出最后的净土。",
  INFP: "硝烟中残留着橘子花的香气。你用最危险的方式，守护着内心那份易碎的爱与温柔。",
  ENFJ: "你是最坚定的引路人。玻璃珠般的纯粹意志，指引着笔尖书写出永恒的公义之诗。",
  ENFP: "科学（和金币）可以解决一切！在这充满暴雨的世界，你用无穷的精力挥洒着浪漫与惊喜。",
  ISTJ: "寂静是最好的记录者。你严谨地看守着时间的刻度，确保每一段记忆都能各得其所。",
  ISFJ: "骄傲源于对完美的近乎苛刻的坚守。你始终在努力证明，自己是那份无可替代的依靠。",
  ESTJ: "仪式感即是尊严。在你的世界里，每一个动作、每一句誓词都必须符合神圣的秩序。",
  ESFJ: "舞台的聚光灯下，你是所有人的避风港。哪怕身处剧场，你也在尽力维系着彼此的连接。",
  ISTP: "比起空谈逻辑，你更相信手中的桃木剑。随性、务实，在纷繁的都市怪谈中游刃有余。",
  ISFP: "感官的欢愉与自我的坚持同样重要。你在时代的缝隙中行走，寻找那一抹最真实的色彩。",
  ESTP: "摇滚、唱片与自由！规则是用来加速的坡道，你永远在暴雨降临前开足马力。",
  ESFP: "时间带不走你的狂热。生命是一场永不停歇的派对，而你永远站在浪潮的最顶端。",
});

Object.assign(typeMotifs["zh-TW"], {
  INTJ: "你是迷霧中的執棋者。世界於你而言不是家園，而是一場必須贏下的漫長博弈。",
  INTP: "萬物皆有其物理與神秘學的解釋。比起盲目的感性，你更傾向於在真理的真空中呼吸。",
  ENTJ: "正義需要強有力的意志去貫徹。在你的審判席下，法律與秩序是不容置疑的基石。",
  ENTP: "混亂是發明者的樂園。你享受拆解規則的快感，並用奇思妙想重構一個荒誕的現實。",
  INFJ: "你是舊時代沉默的守望者。在喧囂的荒野中，你用孤獨的理想編織出最後的淨土。",
  INFP: "硝煙中殘留著橘子花的香氣。你用最危險的方式，守護著內心那份易碎的愛與溫柔。",
  ENFJ: "你是最堅定的引路人。玻璃珠般的純粹意志，指引著筆尖書寫出永恆的公義之詩。",
  ENFP: "科學（和金幣）可以解決一切！在這充滿暴雨的世界，你用無窮的精力揮灑著浪漫與驚喜。",
  ISTJ: "寂靜是最好的記錄者。你嚴謹地看守著時間的刻度，確保每一段記憶都能各得其所。",
  ISFJ: "驕傲源於對完美的近乎苛刻的堅守。你始終在努力證明，自己是那份無可替代的依靠。",
  ESTJ: "儀式感即是尊嚴。在你的世界裡，每一個動作、每一句誓詞都必須符合神聖的秩序。",
  ESFJ: "舞台的聚光燈下，你是所有人的避風港。哪怕身處劇場，你也在盡力維繫著彼此的連接。",
  ISTP: "比起空談邏輯，你更相信手中的桃木劍。隨性、務實，在紛繁的都市怪談中游刃有餘。",
  ISFP: "感官的歡愉與自我的堅持同樣重要。你在時代的縫隙中行走，尋找那一抹最真實的色彩。",
  ESTP: "搖滾、唱片與自由！規則是用來加速的坡道，你永遠在暴雨降臨前開足馬力。",
  ESFP: "時間帶不走你的狂熱。生命是一場永不停歇的派對，而你永遠站在浪潮的最頂端。",
});

const resultTemplates = {
  "zh-CN": {
    characterPrefix: "对应神秘学家",
    quote: (alias, motif) => `【${alias}】${motif}`,
    summary: (type, alias, character, group) => `你的 MBTI 结果为 ${type}（${alias}）。基金会将你的倾向映射至 ${character}，归入「${group}」。`,
  },
  "zh-TW": {
    characterPrefix: "對應神秘學家",
    quote: (alias, motif) => `【${alias}】${motif}`,
    summary: (type, alias, character, group) => `你的 MBTI 結果為 ${type}（${alias}）。基金會將你的傾向映射至 ${character}，歸入「${group}」。`,
  },
  en: {
    characterPrefix: "Mapped Arcanist",
    quote: (alias, motif) => `[${alias}] ${motif}`,
    summary: (type, alias, character, group) => `Your MBTI result is ${type} (${alias}). The Foundation maps this disposition to ${character} and files it under "${group}".`,
  },
  ja: {
    characterPrefix: "対応人物",
    quote: (alias, motif) => `【${alias}】${motif}`,
    summary: (type, alias, character, group) => `あなたの MBTI 結果は ${type}（${alias}）です。財団はこの傾向を ${character} に対応させ、「${group}」に分類します。`,
  },
  ko: {
    characterPrefix: "대응 인물",
    quote: (alias, motif) => `【${alias}】${motif}`,
    summary: (type, alias, character, group) => `당신의 MBTI 결과는 ${type}(${alias})입니다. 재단은 이 성향을 ${character}에 대응시키고 「${group}」로 분류합니다.`,
  },
  fr: {
    characterPrefix: "Arcaniste associé",
    quote: (alias, motif) => `[${alias}] ${motif}`,
    summary: (type, alias, character, group) => `Votre résultat MBTI est ${type} (${alias}). La Fondation associe cette tendance à ${character} et la classe dans « ${group} ».`,
  },
  de: {
    characterPrefix: "Zugeordneter Arkanist",
    quote: (alias, motif) => `[${alias}] ${motif}`,
    summary: (type, alias, character, group) => `Dein MBTI-Ergebnis ist ${type} (${alias}). Die Stiftung ordnet diese Neigung ${character} zu und archiviert sie unter „${group}“.`,
  },
  es: {
    characterPrefix: "Arcanista asociado",
    quote: (alias, motif) => `[${alias}] ${motif}`,
    summary: (type, alias, character, group) => `Tu resultado MBTI es ${type} (${alias}). La Fundación asocia esta tendencia con ${character} y la archiva en «${group}».`,
  },
  ru: {
    characterPrefix: "Соответствующий арканист",
    quote: (alias, motif) => `[${alias}] ${motif}`,
    summary: (type, alias, character, group) => `Ваш результат MBTI: ${type} (${alias}). Фонд связывает эту склонность с ${character} и относит ее к «${group}».`,
  },
};

const axisOrder = [
  ["E", "I", "EI"],
  ["S", "N", "SN"],
  ["T", "F", "TF"],
  ["J", "P", "JP"],
];

const state = {
  locale: "zh-CN",
  questionIndex: 0,
  scores: {},
  inputLocked: false,
  promptToken: 0,
  introToken: 0,
};

const elements = {
  introScreen: document.getElementById("introScreen"),
  quizScreen: document.getElementById("quizScreen"),
  loadingScreen: document.getElementById("loadingScreen"),
  resultScreen: document.getElementById("resultScreen"),
  languageGrid: document.getElementById("languageGrid"),
  introEyebrow: document.getElementById("introEyebrow"),
  introTitle: document.getElementById("introTitle"),
  introDescription: document.getElementById("introDescription"),
  languagePrompt: document.getElementById("languagePrompt"),
  introCaption: document.getElementById("introCaption"),
  eraLabel: document.getElementById("eraLabel"),
  footerNote: document.getElementById("footerNote"),
  quizEyebrow: document.getElementById("quizEyebrow"),
  quizTitle: document.getElementById("quizTitle"),
  questionIndexLabel: document.getElementById("questionIndexLabel"),
  questionPrompt: document.getElementById("questionPrompt"),
  questionHint: document.getElementById("questionHint"),
  progressCounter: document.getElementById("progressCounter"),
  dimensionTag: document.getElementById("dimensionTag"),
  progressFill: document.getElementById("progressFill"),
  translationNote: document.getElementById("translationNote"),
  optionALabel: document.getElementById("optionALabel"),
  optionBLabel: document.getElementById("optionBLabel"),
  optionCLabel: document.getElementById("optionCLabel"),
  optionAText: document.getElementById("optionAText"),
  optionBText: document.getElementById("optionBText"),
  optionCText: document.getElementById("optionCText"),
  choiceButtons: Array.from(document.querySelectorAll(".choice-card")),
  loadingRing: document.getElementById("loadingRing"),
  loadingValue: document.getElementById("loadingValue"),
  loadingText: document.getElementById("loadingText"),
  loadingSubtext: document.getElementById("loadingSubtext"),
  resultEyebrow: document.getElementById("resultEyebrow"),
  resultTitle: document.getElementById("resultTitle"),
  restartButton: document.getElementById("restartButton"),
  resultTranslationNote: document.getElementById("resultTranslationNote"),
  personaLabel: document.getElementById("personaLabel"),
  classificationLabel: document.getElementById("classificationLabel"),
  analysisLabel: document.getElementById("analysisLabel"),
  characterBadge: document.getElementById("characterBadge"),
  characterImage: document.getElementById("characterImage"),
  silhouette: document.getElementById("silhouette"),
  characterName: document.getElementById("characterName"),
  groupName: document.getElementById("groupName"),
  typeCode: document.getElementById("typeCode"),
  typeAlias: document.getElementById("typeAlias"),
  typeQuote: document.getElementById("typeQuote"),
  typeSummary: document.getElementById("typeSummary"),
  traitGrid: document.getElementById("traitGrid"),
};

function resetScores() {
  state.scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
}

function pack() {
  return locales[state.locale] || locales["zh-CN"];
}

function questions() {
  return questionSets[state.locale] || questionSets.en;
}

function characterNameFor(type) {
  return characterNames[state.locale]?.[type] || resultMeta[type].character;
}

function sleep(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

async function typeInto(element, text, tokenName, speed = 18) {
  const token = ++state[tokenName];
  element.textContent = "";

  for (const character of text) {
    if (token !== state[tokenName]) return;
    element.textContent += character;
    await sleep(speed);
  }
}

function buildLanguageButtons() {
  elements.languageGrid.innerHTML = "";

  for (const localeKey of localeOrder) {
    const language = locales[localeKey];
    const button = document.createElement("button");
    button.className = "language-button";
    button.type = "button";
    button.dataset.locale = localeKey;
    button.setAttribute("aria-pressed", String(state.locale === localeKey));
    if (state.locale === localeKey) button.classList.add("is-active");

    const native = document.createElement("span");
    native.className = "language-native";
    native.textContent = language.nativeLabel;

    const meta = document.createElement("span");
    meta.className = "language-meta";
    meta.textContent = language.latinLabel;

    button.append(native, meta);
    button.addEventListener("click", () => startAssessment(localeKey));
    elements.languageGrid.append(button);
  }
}

function renderIntro(playTitle = true) {
  const language = pack();
  document.documentElement.lang = state.locale;
  elements.introEyebrow.textContent = language.introEyebrow;
  elements.introDescription.textContent = language.introDescription;
  elements.languagePrompt.textContent = language.selectPrompt;
  elements.introCaption.textContent = language.introCaption;
  elements.eraLabel.textContent = language.eraLabel;
  elements.footerNote.hidden = true;
  elements.footerNote.textContent = "";
  buildLanguageButtons();

  if (playTitle) {
    typeInto(elements.introTitle, fixedIntroTitle, "introToken", 58);
  } else {
    state.introToken += 1;
    elements.introTitle.textContent = fixedIntroTitle;
  }
}

function applyChromeText() {
  const language = pack();
  elements.quizEyebrow.textContent = language.quizEyebrow;
  elements.quizTitle.textContent = language.quizTitle;
  elements.questionHint.textContent = language.questionHint;
  elements.optionALabel.textContent = language.optionA;
  elements.optionBLabel.textContent = language.optionB;
  elements.optionCLabel.textContent = language.optionC;
  elements.loadingText.textContent = language.loadingText;
  elements.loadingSubtext.textContent = language.loadingSubtext;
  elements.resultEyebrow.textContent = language.resultEyebrow;
  elements.resultTitle.textContent = language.resultTitle;
  elements.restartButton.textContent = language.restart;
  elements.personaLabel.textContent = language.personaLabel;
  elements.classificationLabel.textContent = language.classificationLabel;
  elements.analysisLabel.textContent = language.analysisLabel;
  elements.translationNote.hidden = true;
  elements.resultTranslationNote.hidden = true;
}

function showScreen(screenName) {
  const screens = {
    intro: elements.introScreen,
    quiz: elements.quizScreen,
    loading: elements.loadingScreen,
    result: elements.resultScreen,
  };

  for (const [key, section] of Object.entries(screens)) {
    section.hidden = key !== screenName;
  }
}

async function renderQuestion() {
  state.inputLocked = false;
  const language = pack();
  const list = questions();
  const question = list[state.questionIndex];
  const questionNumber = String(state.questionIndex + 1).padStart(2, "0");
  const questionTotal = String(list.length).padStart(2, "0");

  elements.questionIndexLabel.textContent = `${language.questionLabel} ${questionNumber}`;
  elements.progressCounter.textContent = `${questionNumber} / ${questionTotal}`;
  elements.dimensionTag.textContent = `MBTI / ${language.questionLabel}`;
  elements.progressFill.style.width = `${((state.questionIndex + 1) / list.length) * 100}%`;
  elements.optionAText.textContent = question.a;
  elements.optionBText.textContent = question.b;
  elements.optionCText.textContent = question.c;

  for (const button of elements.choiceButtons) {
    button.classList.remove("is-selected");
    button.disabled = false;
  }

  await typeInto(elements.questionPrompt, question.prompt, "promptToken", 16);
}

function recordChoice(choiceKey) {
  if (state.inputLocked) return;

  state.inputLocked = true;
  const effects = questionScoreProfiles[state.questionIndex]?.[choiceKey] || {};
  for (const [letter, weight] of Object.entries(effects)) {
    state.scores[letter] += weight;
  }

  const selectedButton = elements.choiceButtons.find((button) => button.dataset.choice === choiceKey);
  if (selectedButton) selectedButton.classList.add("is-selected");

  for (const button of elements.choiceButtons) button.disabled = true;

  window.setTimeout(() => {
    state.questionIndex += 1;
    if (state.questionIndex >= questions().length) {
      runCalibration();
      return;
    }
    renderQuestion();
  }, 320);
}

function computeType() {
  return axisOrder
    .map(([leftLetter, rightLetter]) => (state.scores[leftLetter] >= state.scores[rightLetter] ? leftLetter : rightLetter))
    .join("");
}

function buildTraitCard(axisKey, leftLetter, rightLetter) {
  const language = pack();
  const leftScore = state.scores[leftLetter];
  const rightScore = state.scores[rightLetter];
  const total = leftScore + rightScore || 1;
  const fill = Math.round((leftScore / total) * 100);
  const dominant = leftScore >= rightScore ? leftLetter : rightLetter;

  const card = document.createElement("div");
  card.className = "trait-card";

  const name = document.createElement("div");
  name.className = "trait-name";
  name.textContent = language.dimensionLabels[axisKey];

  const line = document.createElement("div");
  line.className = "trait-line";

  const left = document.createElement("span");
  left.className = "trait-letter";
  left.textContent = leftLetter;
  if (dominant === leftLetter) left.classList.add("is-active");

  const track = document.createElement("div");
  track.className = "trait-track";
  const fillBar = document.createElement("span");
  fillBar.style.width = `${fill}%`;
  track.append(fillBar);

  const right = document.createElement("span");
  right.className = "trait-letter";
  right.textContent = rightLetter;
  if (dominant === rightLetter) right.classList.add("is-active");

  const numbers = document.createElement("div");
  numbers.className = "trait-numbers";
  numbers.textContent = `${language.traitNumbers}: ${leftLetter} ${leftScore} : ${rightScore} ${rightLetter}`;

  line.append(left, track, right);
  card.append(name, line, numbers);
  return card;
}

function renderResult() {
  const type = computeType();
  const metadata = resultMeta[type];
  const alias = typeAliases[state.locale][type];
  const group = groupLabels[state.locale][metadata.group];
  const motif = typeMotifs[state.locale][type];
  const template = resultTemplates[state.locale];
  const characterName = characterNameFor(type);

  elements.silhouette.dataset.group = metadata.group;
  elements.characterBadge.hidden = true;
  elements.characterBadge.textContent = "";
  elements.characterImage.alt = characterName;
  elements.characterImage.hidden = false;
  elements.characterImage.src = `assets/characters/${metadata.image || `${type.toLowerCase()}.png`}`;
  elements.silhouette.classList.add("has-image");
  elements.characterName.textContent = characterName;
  elements.groupName.textContent = group;
  elements.typeCode.textContent = type;
  elements.typeAlias.textContent = `${alias} / ${characterName}`;
  elements.typeQuote.textContent = template.quote(alias, motif);
  elements.typeSummary.textContent = template.summary(type, alias, characterName, group);

  elements.traitGrid.innerHTML = "";
  for (const [leftLetter, rightLetter, axisKey] of axisOrder) {
    elements.traitGrid.append(buildTraitCard(axisKey, leftLetter, rightLetter));
  }
}

async function runCalibration() {
  showScreen("loading");
  elements.loadingRing.style.setProperty("--progress", "0%");
  elements.loadingValue.textContent = "0%";

  let progress = 0;
  while (progress < 100) {
    const step = progress < 70 ? Math.ceil(Math.random() * 12) : Math.ceil(Math.random() * 6);
    progress = Math.min(100, progress + step);
    elements.loadingRing.style.setProperty("--progress", `${progress}%`);
    elements.loadingValue.textContent = `${progress}%`;
    await sleep(70 + Math.random() * 90);
  }

  await sleep(240);
  renderResult();
  showScreen("result");
}

function startAssessment(localeKey) {
  state.locale = localeKey;
  state.questionIndex = 0;
  state.promptToken += 1;
  resetScores();
  renderIntro(false);
  applyChromeText();
  showScreen("quiz");
  renderQuestion();
}

function restartAssessment() {
  state.questionIndex = 0;
  state.promptToken += 1;
  resetScores();
  renderIntro(true);
  applyChromeText();
  showScreen("intro");
}

function bindEvents() {
  elements.characterImage.addEventListener("error", () => {
    elements.characterImage.hidden = true;
    elements.characterImage.removeAttribute("src");
    elements.silhouette.classList.remove("has-image");
  });

  elements.characterImage.addEventListener("load", () => {
    elements.characterImage.hidden = false;
    elements.silhouette.classList.add("has-image");
  });

  elements.choiceButtons.forEach((button) => {
    button.addEventListener("click", () => recordChoice(button.dataset.choice));
  });

  elements.restartButton.addEventListener("click", restartAssessment);

  window.addEventListener("keydown", (event) => {
    if (elements.quizScreen.hidden || state.inputLocked) return;

    const key = event.key.toLowerCase();
    if (key === "a" || key === "1" || key === "arrowleft") recordChoice("a");
    if (key === "b" || key === "2" || key === "arrowright") recordChoice("b");
    if (key === "c" || key === "3") recordChoice("c");
  });
}

function init() {
  resetScores();
  renderIntro(true);
  applyChromeText();
  bindEvents();
}

init();
