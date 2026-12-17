import {
  GOSPEL_QA_LIBRARY,
  MINISTRY_PHRASES,
  SIMULATION_SCENARIOS,
} from "./curriculum";
import type {
  GospelQAItem,
  MinistryPhrase,
  SimulationScenario,
  StudyLanguage,
} from "../types";

export interface LanguageOptionMeta {
  code: StudyLanguage;
  labelKo: string;
  nativeLabel: string;
  shortCode: string;
  pronunciationLabelKo: string;
  sampleSentence: string;
  samplePronunciation?: string;
}

export const LANGUAGE_OPTIONS: LanguageOptionMeta[] = [
  {
    code: "en",
    labelKo: "영어",
    nativeLabel: "English",
    shortCode: "EN",
    pronunciationLabelKo: "발음 표기",
    sampleSentence:
      "Peace be with you. It's truly a joy to share hope and encouragement with you today.",
  },
  {
    code: "zh",
    labelKo: "중국어",
    nativeLabel: "中文",
    shortCode: "ZH",
    pronunciationLabelKo: "병음 (성조)",
    sampleSentence: "愿平安常与你同在，很高兴今天能和你分享这份真实的盼望。",
    samplePronunciation:
      "Yuàn píng'ān cháng yǔ nǐ tóngzài, hěn gāoxìng jīntiān néng hé nǐ fēnxiǎng zhè fèn zhēnshí de pànwàng.",
  },
  {
    code: "th",
    labelKo: "태국어",
    nativeLabel: "ไทย",
    shortCode: "TH",
    pronunciationLabelKo: "발음 표기",
    sampleSentence: "ขอสันติสุขจงมีแด่คุณ ยินดีมากครับที่ได้แบ่งปันความหวังใจในวันนี้",
    samplePronunciation:
      "Khǎw sǎn-tì-sùk jong mii dàe khun, yin-dii mâak khráp thîi dâi bàeng-pan khwaam-wǎng-jai nai wan-níi.",
  },
  {
    code: "ja",
    labelKo: "일본어",
    nativeLabel: "日本語",
    shortCode: "JA",
    pronunciationLabelKo: "후리가나",
    sampleSentence: "あなたに平安がありますように。今日こうして希望を分かち合えて嬉しいです。",
    samplePronunciation:
      "あなたに平安[へいあん]がありますように。今日[きょう]こうして希望[きぼう]を分[わ]かち合[あ]えて嬉[うれ]しいです。",
  },
];

export function getLanguageMeta(code: StudyLanguage): LanguageOptionMeta {
  return (
    LANGUAGE_OPTIONS.find((item) => item.code === code) || LANGUAGE_OPTIONS[0]
  );
}

// ---------------------------------------------------------------------------
// 1. MULTILINGUAL SIMULATION SCENARIOS (ZH, TH, JA)
// ---------------------------------------------------------------------------

const ZH_SCENARIOS: SimulationScenario[] = [
  {
    id: "zh-campus-coffee",
    language: "zh",
    title: "상하이 대학가 카페에서 나눈 삶의 의미와 신앙 대화",
    subtitleKo: "바쁜 대학원 생활 속 내면의 공허함을 털어놓는 현지 친구 린웨이(林伟)와의 따뜻한 대화",
    domain: "evangelism",
    level: "youth",
    levelLabelKo: "청년·대학생",
    locationKo: "상하이 대학가 카페",
    personaName: "Lin Wei (林伟)",
    personaRole: "공학 전공 대학원생, 성실하지만 내면의 지침을 느낌",
    personaBackground:
      "Respectful, thoughtful Chinese graduate student who has rarely met Christians closely. Curious why the learner has calm peace despite stress, but cautious about overly formal religious preaching.",
    voiceName: "Puck",
    voiceStyle: "Thoughtful, warm, conversational Mandarin male student.",
    missionGoal:
      "먼저 친구의 수고에 공감하고, 강요 없이 하나님이 주시는 내면의 평안을 자연스러운 중국어로 나누기",
    openingEn: "说实话，我每天都很努力学习，可有时候还是觉得心里空空的。你为什么总是看起来这么平静呢？",
    openingPronunciation:
      "Shuō shíhuà, wǒ měitiān dōu hěn nǔlì xuéxí, kě yǒu shíhou háishì juéde xīnlǐ kōngkōng de. Nǐ wèishénme zǒngshì kàn qǐlái zhème píngjìng ne?",
    openingKo: "솔직히 매일 정말 열심히 공부하는데, 가끔 마음이 텅 빈 것 같아요. 당신은 왜 항상 이렇게 평안해 보이나요?",
    initialMoodKo: "마음을 열고 솔직히 질문함",
    imageUrl: "/src/assets/images/scene_campus_coffee_1796286345797.jpg",
    initialHints: [
      {
        english: "谢谢你愿意跟我分享这些，其实我以前也常常有同样的感受。",
        pronunciation:
          "Xièxie nǐ yuànyì gēn wǒ fēnxiǎng zhèxiē, qíshí wǒ yǐqián yě chángcháng yǒu tóngyàng de gǎnshòu.",
        korean: "이런 이야기를 나눠 줘서 고마워요. 사실 저도 예전에 똑같은 감정을 자주 느꼈어요.",
        strategyKo: "공감하며 마음 열기",
      },
      {
        english: "对我来说，信仰不是一堆规定，而是知道有一位爱我的上帝陪在我身边。",
        pronunciation:
          "Duì wǒ lái shuō, xìnyǎng búshì yì duī guīdìng, érshì zhīdào yǒu yí wèi ài wǒ de Shàngdì péi zài wǒ shēnbiān.",
        korean: "저에게 신앙은 여러 규칙이 아니라, 저를 사랑하시는 하나님이 곁에 계시다는 걸 아는 거예요.",
        strategyKo: "관계 중심의 복음 소개",
      },
      {
        english: "如果你不介意的话，今天我可以为你简单祷告一下吗？",
        pronunciation:
          "Rúguǒ nǐ bú jièyì de huà, jīntiān wǒ kěyǐ wèi nǐ jiǎndān dǎogào yíxià ma?",
        korean: "괜찮으시다면 오늘 당신을 위해 짧게 기도해 드려도 될까요?",
        strategyKo: "부드럽게 기도 제안",
      },
    ],
  },
  {
    id: "zh-small-group-bible",
    language: "zh",
    title: "화교 가정 모임에서 나누는 성경 말씀과 은혜",
    subtitleKo: "처음 성경을 읽기 시작한 현지 직장인 메이링(美玲)과 은혜의 의미를 나누는 소그룹",
    domain: "bible_study",
    level: "short_term",
    levelLabelKo: "단기선교·성도",
    locationKo: "타이베이 가정 소그룹",
    personaName: "Mei Ling (美玲)",
    personaRole: "디자이너, 교회에 처음 방문한 구도자",
    personaBackground:
      "Kind, polite Mandarin-speaking designer visiting a home fellowship for the second time. Wonders if Christianity is mainly about trying harder to be a good person.",
    voiceName: "Kore",
    voiceStyle: "Gentle, sincere, inquisitive Mandarin female speaker.",
    missionGoal:
      "선행과 은혜의 차이를 쉬운 중국어 비유로 설명하고 다음 성경 공부로 따뜻하게 초대하기",
    openingEn: "我觉得圣经里的故事很温暖，但信耶稣是不是意味着我必须做一个完全没有缺点的人呢？",
    openingPronunciation:
      "Wǒ juéde Shèngjīng lǐ de gùshi hěn wēnnuǎn, dàn xìn Yēsū shìbushì yìwèizhe wǒ bìxū zuò yígè wánquán méiyǒu quēdiǎn de rén ne?",
    openingKo: "성경 이야기가 참 따뜻한데, 예수님을 믿는다는 건 제가 결점이 하나도 없는 완벽한 사람이 되어야 한다는 뜻인가요?",
    initialMoodKo: "호기심과 약간의 부담을 느낌",
    imageUrl: "/src/assets/images/scene_bible_study_1796286346535.jpg",
    initialHints: [
      {
        english: "完全不是这样的，耶稣正是来接纳像我们这样不完美的人。",
        pronunciation:
          "Wánquán búshì zhèyàng de, Yēsū zhèng shì lái jiēnà xiàng wǒmen zhèyàng bù wánměi de rén.",
        korean: "전혀 그렇지 않아요. 예수님은 바로 우리처럼 불완전한 사람을 있는 그대로 받아주시려 오셨어요.",
        strategyKo: "오해 풀어주기",
      },
      {
        english: "恩典的意思就是，上帝的爱是一份白白赐给我们的礼物，不需要靠表现去换取。",
        pronunciation:
          "Ēndiǎn de yìsi jiùshì, Shàngdì de ài shì yí fèn báibái cìgěi wǒmen de lǐwù, bù xūyào kào biǎoxiàn qù huànqǔ.",
        korean: "은혜란 하나님의 사랑이 값없이 주시는 선물이며, 우리의 행실로 얻어내는 게 아니라는 뜻이에요.",
        strategyKo: "은혜의 핵심 설명",
      },
    ],
  },
];

const TH_SCENARIOS: SimulationScenario[] = [
  {
    id: "th-chiangmai-cafe",
    language: "th",
    title: "치앙마이 카페에서 현지 대학생과 나누는 신앙 이야기",
    subtitleKo: "불교 문화권에서 자란 현지 대학생 남(Nam)이 기독교의 사랑과 평안에 대해 묻는 상황",
    domain: "evangelism",
    level: "short_term",
    levelLabelKo: "단기선교·성도",
    locationKo: "치앙마이 님만해민 카페",
    personaName: "Nam (น้ำ)",
    personaRole: "태국 현지 대학생, 예의 바르고 따뜻한 성격",
    personaBackground:
      "Polite, warm Thai university student raised in Thai Buddhist culture. Respectful of other faiths, curious why Christians pray to a personal God rather than just making merit (ทำบุญ).",
    voiceName: "Zephyr",
    voiceStyle: "Polite, warm, smiling Central Thai female speaker.",
    missionGoal:
      "태국 문화를 존중하며 공덕(탐분)이 아닌 조건 없는 하나님의 사랑을 공손한 태국어로 전하기",
    openingEn: "สวัสดีค่ะ ฉันเห็นเพื่อนคริสเตียนดูมีความสุขและใจเย็นมากเลยค่ะ อยากรู้ว่าทำไมคุณถึงเชื่อในพระเจ้าคะ",
    openingPronunciation:
      "Sà-wàt-dii khâ, chǎn hěn phûean khrít-tian duu mii khwaam-sùk láe jai-yen mâak loei khâ. Yàak rúu wâa tham-mai khun thǔeng chûea nai Phrá-châo khá?",
    openingKo: "안녕하세요, 기독교인 친구들이 참 행복하고 마음이 평온해 보여요. 왜 하나님을 믿으시는지 궁금해요.",
    initialMoodKo: "예의 바르고 진심으로 궁금해함",
    imageUrl: "/src/assets/images/scene_campus_coffee_1796286345797.jpg",
    initialHints: [
      {
        english: "ขอบคุณที่ถามอย่างเปิดใจนะครับ สำหรับผม พระเจ้าทรงรักและดูแลเราเหมือนพ่อที่แสนดีครับ",
        pronunciation:
          "Khàwp-khun thîi thǎam yàang pòet-jai ná khráp. Sǎm-ràp phǒm, Phrá-châo song rák láe duu-lae rao mǔean phâw thîi sǎen-dii khráp.",
        korean: "열린 마음으로 물어봐 주셔서 감사해요. 저에게 하나님은 아주 좋은 아버지처럼 우리를 사랑하고 돌보시는 분이에요.",
        strategyKo: "공손한 감사와 관계 표현",
      },
      {
        english: "ความรักของพระเจ้าเป็นของขวัญที่ให้ฟรี ไม่ต้องทำดีเพื่อแลกมาก่อนครับ",
        pronunciation:
          "Khwaam-rák khǎwng Phrá-châo pen khǎwng-khwǎn thîi hâi frii, mâi tâwng tham dii phûea lâek maa gàwn khráp.",
        korean: "하나님의 사랑은 먼저 선행을 쌓아 바꾸는 것이 아니라 값없이 주시는 선물이에요.",
        strategyKo: "선물 같은 은혜 나누기",
      },
    ],
  },
  {
    id: "th-hospital-care",
    language: "th",
    title: "방콕 이웃의 어려움을 위로하며 함께 드리는 중보기도",
    subtitleKo: "가족의 건강 문제로 걱정하는 현지 이웃 솜차이(Somchai)를 따뜻하게 위로하는 대화",
    domain: "prayer",
    level: "pastor",
    levelLabelKo: "목회자·선교사",
    locationKo: "방콕 지역 커뮤니티",
    personaName: "Somchai (สมชาย)",
    personaRole: "지역 상점 운영자, 어머니 건강 때문에 마음이 무거움",
    personaBackground:
      "Hardworking Thai neighborhood shop owner worried about his elderly mother's recovery. Appreciates genuine kindness and calm pastoral care.",
    voiceName: "Charon",
    voiceStyle: "Respectful, slightly weary, sincere Central Thai male speaker.",
    missionGoal:
      "깊은 공감을 전하고, 정중히 동의를 구한 뒤 축복과 평안을 비는 태국어 기도를 나누기",
    openingEn: "ช่วงนี้ผมเป็นห่วงคุณแม่มากเลยครับ ท่านเพิ่งออกจากโรงพยาบาล ผมไม่รู้จะทำยังไงให้ใจสงบลงได้",
    openingPronunciation:
      "Chûang-níi phǒm pen-hùang khun-mâe mâak loei khráp. Thân phôeng àwk jàak roong-phá-yaa-baan, phǒm mâi rúu jà tham yang-ngai hâi jai sà-ngòp long dâi.",
    openingKo: "요즘 어머니가 너무 걱정돼요. 방금 병원에서 퇴원하셨는데 어떻게 해야 마음이 좀 진정될지 모르겠어요.",
    initialMoodKo: "걱정이 많고 위로를 필요로 함",
    imageUrl: "/src/assets/images/scene_sermon_sanctuary_1796286346376.jpg",
    initialHints: [
      {
        english: "ผมเสียใจที่ได้ยินแบบนั้นนะครับ คุณต้องเหนื่อยมากแน่ๆ เลย",
        pronunciation:
          "Phǒm sǐa-jai thîi dâi yin bàep nán ná khráp. Khun tâwng nùeai mâak nâe-nâe loei.",
        korean: "그 말씀을 들으니 마음이 참 아프네요. 그동안 정말 많이 힘드셨겠어요.",
        strategyKo: "진심 어린 공감",
      },
      {
        english: "ถ้าคุณอนุญาต ผมขออธิษฐานเผื่อคุณแม่และขอสันติสุขให้ครอบครัวคุณได้ไหมครับ",
        pronunciation:
          "Thâa khun à-nú-yâat, phǒm khǎw à-thít-thǎan phùea khun-mâe láe khǎw sǎn-tì-sùk hâi khrâwp-khrua khun dâi mǎi khráp?",
        korean: "허락해 주신다면 어머니와 가족의 평안을 위해 잠깐 기도해 드려도 될까요?",
        strategyKo: "정중한 중보기도 제안",
      },
    ],
  },
];

const JA_SCENARIOS: SimulationScenario[] = [
  {
    id: "ja-tokyo-coffee",
    language: "ja",
    title: "도쿄 카페에서 직장 동료와 나누는 소망과 신앙",
    subtitleKo: "일본 특유의 신중한 문화 속에서 조심스레 신앙에 대해 물어보는 동료 유이(由衣)와의 대화",
    domain: "evangelism",
    level: "youth",
    levelLabelKo: "청년·대학생",
    locationKo: "도쿄 시부야 카페",
    personaName: "Yui (由衣)",
    personaRole: "도쿄 IT 기업 직장인, 예의 바르고 신중한 성격",
    personaBackground:
      "Thoughtful, polite Japanese office worker who respects personal boundaries. Notices the learner's steady peace during a stressful project and asks gently about church and faith.",
    voiceName: "Kore",
    voiceStyle: "Gentle, polite Tokyo Japanese female speaker.",
    missionGoal:
      "상대의 경계를 존중하는 정중한 일본어(丁寧語)로 부담 없이 내면의 평안과 복음을 나누기",
    openingEn: "お仕事が大変な時でも、いつも穏やかですよね。教会に通われていると聞きましたが、信仰ってどんな支えになっていますか？",
    openingPronunciation:
      "お 仕事[しごと]が 大変[たいへん]な 時[とき]でも、いつも 穏[おだ]やかですよね。 教会[きょうかい]に 通[かよ]われていると 聞[き]きましたが、 信仰[しんこう]ってどんな 支[ささ]えになっていますか？",
    openingKo: "일이 힘들 때도 항상 평온해 보이세요. 교회에 다니신다고 들었는데, 신앙이 어떤 힘이 되어 주나요?",
    initialMoodKo: "신중하지만 따뜻한 관심을 보임",
    imageUrl: "/src/assets/images/scene_campus_coffee_1796286345797.jpg",
    initialHints: [
      {
        english: "そう言っていただけて嬉しいです。私にとって信仰は、一人で抱え込まなくていいと思える心の支えです。",
        pronunciation:
          "そう 言[い]っていただけて 嬉[うれ]しいです。 私[わたし]にとって 信仰[しんこう]は、 一人[ひとり]で 抱[かか]え 込[こ]まなくていいと 思[おも]える 心[こころ]の 支[ささ]えです。",
        korean: "그렇게 말씀해 주셔서 감사해요. 저에게 신앙은 혼자 짊어지지 않아도 된다고 느끼게 해주는 마음의 버팀목이에요.",
        strategyKo: "겸손하고 따뜻한 간증",
      },
      {
        english: "神さまは私たちが完璧でなくても、そのままを愛してくださると信じています。",
        pronunciation:
          "神[かみ]さまは 私[わたし]たちが 完璧[かんぺき]でなくても、そのままを 愛[あい]してくださると 信[しん]じています。",
        korean: "하나님은 우리가 완벽하지 않아도 있는 모습 그대로 사랑해 주신다고 믿고 있어요.",
        strategyKo: "은혜의 복음 나누기",
      },
    ],
  },
  {
    id: "ja-church-welcome",
    language: "ja",
    title: "주일 예배 후 처음 방문한 이웃을 환대하는 대화",
    subtitleKo: "크리스마스·특별 예배에 처음 찾아온 현지 이웃 켄타(健太)를 편안히 맞이하는 상황",
    domain: "conversation",
    level: "pastor",
    levelLabelKo: "목회자·선교사",
    locationKo: "오사카 지역 교회 로비",
    personaName: "Kenta (健太)",
    personaRole: "동네 이웃, 처음 교회에 들어와 조금 긴장한 상태",
    personaBackground:
      "Polite Japanese neighbor visiting a church service for the first time. Slightly nervous about church etiquette and worried he might not understand religious terms.",
    voiceName: "Fenrir",
    voiceStyle: "Polite, slightly shy, respectful Japanese male speaker.",
    missionGoal:
      "긴장을 풀어주고 편하게 환영하며, 성경 말씀을 쉽고 친근한 일본어로 안내하기",
    openingEn: "あの、教会に来るのは今日が初めてなんです。礼拝のマナーとかよく分からなくて、少し緊張しています。",
    openingPronunciation:
      "あの、 教会[きょうかい]に 来[く]るのは 今日[きょう]が 初[はじ]めてなんです。 礼拝[れいはい]のマナーとかよく 分[わ]からなくて、 少[すこ]し 緊張[きんちょう]しています。",
    openingKo: "저, 교회에 온 건 오늘이 처음이에요. 예배 예절 같은 걸 잘 몰라서 조금 긴장되네요.",
    initialMoodKo: "조금 긴장했지만 열린 마음",
    imageUrl: "/src/assets/images/scene_sermon_sanctuary_1796286346376.jpg",
    initialHints: [
      {
        english: "ようこそいらっしゃいました。初めての方が来てくださって本当に嬉しいです。どうぞリラックスしてくださいね。",
        pronunciation:
          "ようこそいらっしゃいました。 初[はじ]めての 方[かた]が 来[き]てくださって 本当[ほんとう]に 嬉[うれ]しいです。どうぞリラックスしてくださいね。",
        korean: "정말 잘 오셨어요. 처음 오신 분이 찾아와 주셔서 진심으로 기쁩니다. 편하게 계세요.",
        strategyKo: "따뜻한 첫인사와 환대",
      },
      {
        english: "難しい決まりはありませんので、分からないことがあればいつでも私に聞いてくださいね。",
        pronunciation:
          "難[むずか]しい 決[き]まりはありませんので、 分[わ]からないことがあればいつでも 私[わたし]に 聞[き]いてくださいね。",
        korean: "어려운 규칙은 전혀 없으니 모르는 것이 있으면 언제든 저에게 편히 물어보세요.",
        strategyKo: "긴장 완화 및 동행",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// 2. MULTILINGUAL GOSPEL Q&A LIBRARY (ZH, TH, JA)
// ---------------------------------------------------------------------------

const ZH_QA: GospelQAItem[] = [
  {
    id: "zh-qa-1",
    language: "zh",
    category: "gospel_core",
    categoryLabelKo: "복음 핵심",
    level: "short_term",
    levelLabelKo: "단기선교·성도",
    questionEn: "基督教和其他宗教最大的不同是什么？",
    questionPronunciation: "Jīdūjiào hé qítā zōngjiào zuìdà de bùtóng shì shénme?",
    questionKo: "기독교와 다른 종교의 가장 큰 차이점은 무엇인가요?",
    situationKo: "현지 친구가 기독교의 핵심을 간단명료하게 물어볼 때",
    steps: {
      empathize: {
        labelKo: "1단계 · 공감하기",
        english: "这是一个非常好的问题，很多人一开始都会这样想。",
        pronunciation: "Zhè shì yígè fēicháng hǎo de wèntí, hěn duō rén yì kāishǐ dōu huì zhèyàng xiǎng.",
        korean: "정말 좋은 질문이에요. 많은 분들이 처음에 그렇게 생각하시죠.",
      },
      shareTruth: {
        labelKo: "2단계 · 복음 핵심 나누기",
        english: "简单来说，不是靠我们努力去够到神，而是上帝先主动带着爱来寻找我们。",
        pronunciation:
          "Jiǎndān lái shuō, búshì kào wǒmen nǔlì qù gòudào Shén, érshì Shàngdì xiān zhǔdòng dàizhe ài lái xúnzhǎo wǒmen.",
        korean: "간단히 말해 우리가 노력해서 신께 닿는 게 아니라, 하나님이 먼저 사랑으로 우리를 찾아오신 거예요.",
      },
      inviteQuestion: {
        labelKo: "3단계 · 대화 이어가기",
        english: "听到“被无条件地爱”，你心里有什么感受呢？",
        pronunciation: "Tīngdào “bèi wútiáojiàn de ài”, nǐ xīnlǐ yǒu shénme gǎnshòu ne?",
        korean: "‘조건 없이 사랑받는다’는 말을 들으면 마음에 어떤 느낌이 드시나요?",
      },
    },
    fullNaturalResponseEn:
      "这是一个非常好的问题。简单来说，信仰不是靠我们努力去够到神，而是上帝通过耶稣先主动带着爱来寻找我们。听到被无条件地爱，你心里有什么感受呢？",
    fullNaturalResponsePronunciation:
      "Zhè shì yígè fēicháng hǎo de wèntí. Jiǎndān lái shuō, xìnyǎng búshì kào wǒmen nǔlì qù gòudào Shén, érshì Shàngdì tōngguò Yēsū xiān zhǔdòng dàizhe ài lái xúnzhǎo wǒmen. Tīngdào bèi wútiáojiàn de ài, nǐ xīnlǐ yǒu shénme gǎnshòu ne?",
    avoidLiteralNoteKo:
      "다른 종교를 직접 비판하기보다 '主动带着爱来寻找我们(먼저 사랑으로 찾아오심)'처럼 은혜의 주도권을 따뜻하게 표현하세요.",
    scriptureRef: "요한일서 4:10 / 约翰一书 4:10",
    keyExpressions: [
      { phrase: "主动来寻找我们", pronunciation: "zhǔdòng lái xúnzhǎo wǒmen", meaningKo: "먼저 우리를 찾아오시다" },
      { phrase: "无条件的爱", pronunciation: "wútiáojiàn de ài", meaningKo: "조건 없는 사랑" },
    ],
  },
  {
    id: "zh-qa-2",
    language: "zh",
    category: "hard_questions",
    categoryLabelKo: "난해 질문",
    level: "youth",
    levelLabelKo: "청년·대학생",
    questionEn: "如果上帝真的充满爱，为什么世界上还有这么多痛苦？",
    questionPronunciation: "Rúguǒ Shàngdì zhēn de chōngmǎn ài, wèishénme shìjiè shàng háiyǒu zhème duō tòngkǔ?",
    questionKo: "하나님이 정말 사랑이시라면, 왜 세상에 이렇게 고통이 많은가요?",
    situationKo: "고난과 악의 문제로 신앙에 의문을 갖는 대학생·직장인과 대화할 때",
    steps: {
      empathize: {
        labelKo: "1단계 · 공감하기",
        english: "面对痛苦的时候，有这样的疑问其实非常真实，也很正常。",
        pronunciation: "Miànduì tòngkǔ de shíhou, yǒu zhèyàng de yíwèn qíshí fēicháng zhēnshí, yě hěn zhèngcháng.",
        korean: "고통 앞에서 이런 의문이 드는 건 정말 진솔하고 자연스러운 일이에요.",
      },
      shareTruth: {
        labelKo: "2단계 · 복음 핵심 나누기",
        english: "上帝并没有站在远处旁观，耶稣亲自走进了人类的痛苦中，与流泪的人同在。",
        pronunciation:
          "Shàngdì bìng méiyǒu zhàn zài yuǎnchù pángguān, Yēsū qīnzì zǒujìnle rénlèi de tòngkǔ zhōng, yǔ liúlèi de rén tóngzài.",
        korean: "하나님은 멀리서 지켜보기만 하지 않으셨고, 예수님이 친히 인간의 고통 속으로 들어와 우는 자와 함께하셨어요.",
      },
      inviteQuestion: {
        labelKo: "3단계 · 대화 이어가기",
        english: "你最近是不是也在经历什么让你感到沉重的事情呢？",
        pronunciation: "Nǐ zuìjìn shìbushì yě zài jīnglì shénme ràng nǐ gǎndào chénzhòng de shìqing ne?",
        korean: "혹시 요즘 마음을 무겁게 하는 일을 겪고 계신가요?",
      },
    },
    fullNaturalResponseEn:
      "面对痛苦的时候，有这样的疑问非常真实。虽然我们无法解释每一件事，但耶稣并没有在远处旁观，而是亲自走进了人类的痛苦里，陪伴每一个流泪的人。你最近是不是也有觉得很沉重的事呢？",
    fullNaturalResponsePronunciation:
      "Miànduì tòngkǔ de shíhou, yǒu zhèyàng de yíwèn fēicháng zhēnshí. Suīrán wǒmen wúfǎ jiěshì měi yí jiàn shì, dàn Yēsū bìng méiyǒu zài yuǎnchù pángguān, érshì qīnzì zǒujìnle rénlèi de tòngkǔ lǐ, péibàn měi yígè liúlèi de rén. Nǐ zuìjìn shìbushì yě yǒu juéde hěn chénzhòng de shì ne?",
    avoidLiteralNoteKo:
      "논리적 반박 대신 '亲自走进痛苦(친히 고통 속으로 들어오심)'처럼 함께 아파하시는 예수님을 먼저 전하는 것이 좋습니다.",
    scriptureRef: "시편 34:18 / 诗篇 34:18",
    keyExpressions: [
      { phrase: "亲自走进痛苦", pronunciation: "qīnzì zǒujìn tòngkǔ", meaningKo: "친히 고통 속으로 들어오시다" },
      { phrase: "与流泪的人同在", pronunciation: "yǔ liúlèi de rén tóngzài", meaningKo: "눈물 흘리는 이와 함께하시다" },
    ],
  },
  {
    id: "zh-qa-3",
    language: "zh",
    category: "invitation",
    categoryLabelKo: "교회·모임 초대",
    level: "short_term",
    levelLabelKo: "단기선교·성도",
    questionEn: "我从来没去过教会，去的话会不会很尴尬？",
    questionPronunciation: "Wǒ cónglái méi qùguò jiàohuì, qù de huà huìbuhuì hěn gāngà?",
    questionKo: "교회에 한 번도 가 본 적이 없는데 가면 어색하지 않을까요?",
    situationKo: "주일 예배나 소그룹에 초대했을 때 상대가 부담을 표현할 때",
    steps: {
      empathize: {
        labelKo: "1단계 · 공감하기",
        english: "第一次去陌生的地方，感到紧张是很自然的。",
        pronunciation: "Dì yī cì qù mòshēng de dìfang, gǎndào jǐnzhāng shì hěn zìrán de.",
        korean: "낯선 곳에 처음 가면 긴장되는 게 너무 당연해요.",
      },
      shareTruth: {
        labelKo: "2단계 · 안심시키기",
        english: "你完全不用有任何压力，我会一直坐在你旁边，就像朋友一起喝茶聊天一样轻松。",
        pronunciation:
          "Nǐ wánquán búyòng yǒu rènhé yālì, wǒ huì yìzhí zuò zài nǐ pángbiān, jiù xiàng péngyou yìqǐ hēchá liáotiān yíyàng qīngsōng.",
        korean: "전혀 부담 갖지 않으셔도 돼요. 제가 계속 옆에 앉아 있을 거고 친구와 차 마시듯 편안한 분위기예요.",
      },
      inviteQuestion: {
        labelKo: "3단계 · 부드럽게 제안",
        english: "这周日结束后，我们可以顺便一起吃个午饭，你觉得怎么样？",
        pronunciation: "Zhè Zhōurì jiéshù hòu, wǒmen kěyǐ shùnbiàn yìqǐ chī ge wǔfàn, nǐ juéde zěnmeyàng?",
        korean: "이번 주일 끝나고 같이 점심도 먹으면 어떨까요?",
      },
    },
    fullNaturalResponseEn:
      "第一次去陌生的地方紧张是很自然的。你完全不用有压力，我会一直在你旁边陪着你，气氛很温暖轻松。这周日结束后我们顺便一起吃午饭吧，你觉得怎么样？",
    fullNaturalResponsePronunciation:
      "Dì yī cì qù mòshēng de dìfang jǐnzhāng shì hěn zìrán de. Nǐ wánquán búyòng yǒu yālì, wǒ huì yìzhí zài nǐ pángbiān péizhe nǐ, qìfēn hěn wēnnuǎn qīngsōng. Zhè Zhōurì jiéshù hòu wǒmen shùnbiàn yìqǐ chī wǔfàn ba, nǐ juéde zěnmeyàng?",
    avoidLiteralNoteKo:
      "'一定要来(꼭 오세요)'처럼 강권하기보다 '不用有压力(부담 갖지 마세요)'로 심리적 장벽을 낮춰 주세요.",
    scriptureRef: "요한복음 1:39 / 约翰福音 1:39",
    keyExpressions: [
      { phrase: "完全不用有压力", pronunciation: "wánquán búyòng yǒu yālì", meaningKo: "전혀 부담 갖지 않으셔도 돼요" },
      { phrase: "气氛很温暖轻松", pronunciation: "qìfēn hěn wēnnuǎn qīngsōng", meaningKo: "분위기가 따뜻하고 편안해요" },
    ],
  },
  {
    id: "zh-qa-4",
    language: "zh",
    category: "prayer_care",
    categoryLabelKo: "기도·돌봄",
    level: "pastor",
    levelLabelKo: "목회자·선교사",
    questionEn: "我不太会祷告，不知道该对上帝说什么。",
    questionPronunciation: "Wǒ bú tài huì dǎogào, bù zhīdào gāi duì Shàngdì shuō shénme.",
    questionKo: "기도를 잘 못해요. 하나님께 무슨 말을 해야 할지 모르겠어요.",
    situationKo: "기도를 어렵고 형식적인 의식으로 여기는 새신자를 도울 때",
    steps: {
      empathize: {
        labelKo: "1단계 · 공감하기",
        english: "很多人一开始都会觉得祷告需要说很华丽的词，其实完全不需要。",
        pronunciation: "Hěn duō rén yì kāishǐ dōu huì juéde dǎogào xūyào shuō hěn huálì de cí, qíshí wánquán bù xūyào.",
        korean: "많은 분들이 처음엔 기도에 멋진 말이 필요하다고 생각하지만 전혀 그렇지 않아요.",
      },
      shareTruth: {
        labelKo: "2단계 · 기도의 본질",
        english: "祷告就像跟最亲近的朋友或父亲说话一样，把心里的真实想法告诉祂就够了。",
        pronunciation:
          "Dǎogào jiù xiàng gēn zuì qīnjìn de péngyou huò fùqīn shuōhuà yíyàng, bǎ xīnlǐ de zhēnshí xiǎngfǎ gàosu Tā jiù gòu le.",
        korean: "기도는 가장 가까운 친구나 아버지께 대화하듯 마음속 솔직한 생각을 말씀드리면 충분해요.",
      },
      inviteQuestion: {
        labelKo: "3단계 · 함께 시작하기",
        english: "如果愿意的话，现在我们可以用简单的一两句话一起祷告，好吗？",
        pronunciation: "Rúguǒ yuànyì de huà, xiànzài wǒmen kěyǐ yòng jiǎndān de yì liǎng jù huà yìqǐ dǎogào, hǎo ma?",
        korean: "원하신다면 지금 간단히 한두 문장으로 함께 기도해 볼까요?",
      },
    },
    fullNaturalResponseEn:
      "其实祷告不需要华丽的词藻，就像跟最亲近的父亲说话一样，把心里真实的感谢和烦恼告诉上帝就够了。如果愿意的话，现在我们可以用简单的一两句话一起祷告，好吗？",
    fullNaturalResponsePronunciation:
      "Qíshí dǎogào bù xūyào huálì de cízǎo, jiù xiàng gēn zuì qīnjìn de fùqīn shuōhuà yíyàng, bǎ xīnlǐ zhēnshí de gǎnxiè hé fánnǎo gàosu Shàngdì jiù gòu le. Rúguǒ yuànyì de huà, xiànzài wǒmen kěyǐ yòng jiǎndān de yì liǎng jù huà yìqǐ dǎogào, hǎo ma?",
    avoidLiteralNoteKo:
      "중국어 기독교 문어체보다 '说话一样(대화하듯이)'라는 일상 표현을 쓰면 초신자가 훨씬 편안하게 느낍니다.",
    scriptureRef: "빌립보서 4:6 / 腓立比书 4:6",
    keyExpressions: [
      { phrase: "不需要华丽的词藻", pronunciation: "bù xūyào huálì de cízǎo", meaningKo: "화려한 미사여구가 필요 없어요" },
      { phrase: "把心里的真实想法告诉祂", pronunciation: "bǎ xīnlǐ de zhēnshí xiǎngfǎ gàosu Tā", meaningKo: "마음속 진솔한 생각을 그분께 아뢰다" },
    ],
  },
  {
    id: "zh-qa-5",
    language: "zh",
    category: "bible_study",
    categoryLabelKo: "성경공부",
    level: "youth",
    levelLabelKo: "청년·대학생",
    questionEn: "圣经这么厚，我应该从哪里开始读比较好？",
    questionPronunciation: "Shèngjīng zhème hòu, wǒ yīnggāi cóng nǎlǐ kāishǐ dú bǐjiào hǎo?",
    questionKo: "성경이 이렇게 두꺼운데 어디서부터 읽기 시작하면 좋을까요?",
    situationKo: "성경에 관심을 보인 친구에게 첫 읽기 계획을 안내할 때",
    steps: {
      empathize: {
        labelKo: "1단계 · 공감하기",
        english: "第一次翻开圣经确实很容易不知道从哪一页开始。",
        pronunciation: "Dì yī cì fānkāi Shèngjīng quèshí hěn róngyì bù zhīdào cóng nǎ yí yè kāishǐ.",
        korean: "처음 성경을 펼치면 어디서부터 읽어야 할지 막막한 게 당연해요.",
      },
      shareTruth: {
        labelKo: "2단계 · 추천 본문 안내",
        english: "我特别推荐从《约翰福音》开始，它很清晰地记录了耶稣怎样爱人和赐下盼望。",
        pronunciation:
          "Wǒ tèbié tuījiàn cóng “Yuēhàn Fúyīn” kāishǐ, tā hěn qīngxī de jìlùle Yēsū zěnyàng ài rén hé cìxià pànwàng.",
        korean: "저는 ‘요한복음’부터 시작하시길 추천해요. 예수님이 사람들을 어떻게 사랑하고 소망을 주시는지 잘 담겨 있어요.",
      },
      inviteQuestion: {
        labelKo: "3단계 · 동행 제안",
        english: "下周我们一边喝咖啡，一边一起读第一章好不好？",
        pronunciation: "Xià zhōu wǒmen yìbiān hē kāfēi, yìbiān yìqǐ dú dì yī zhāng hǎobuhǎo?",
        korean: "다음 주에 커피 한잔하면서 1장을 같이 읽어 볼까요?",
      },
    },
    fullNaturalResponseEn:
      "第一次读圣经确实容易觉得厚重。我特别推荐从《约翰福音》开始，它很温暖地讲述了耶稣是谁、祂怎样爱我们。下周我们一边喝咖啡，一边一起读第一章好不好？",
    fullNaturalResponsePronunciation:
      "Dì yī cì dú Shèngjīng quèshí róngyì juéde hòuzhòng. Wǒ tèbié tuījiàn cóng “Yuēhàn Fúyīn” kāishǐ, tā hěn wēnnuǎn de jiǎngshùle Yēsū shì shéi, Tā zěnyàng ài wǒmen. Xià zhōu wǒmen yìbiān hē kāfēi, yìbiān yìqǐ dú dì yī zhāng hǎobuhǎo?",
    avoidLiteralNoteKo:
      "혼자 읽으라고 숙제처럼 주기보다 '一边喝咖啡，一边一起读(커피 마시며 같이 읽자)'처럼 동행을 제안하세요.",
    scriptureRef: "요한복음 20:31 / 约翰福音 20:31",
    keyExpressions: [
      { phrase: "特别推荐从……开始", pronunciation: "tèbié tuījiàn cóng ... kāishǐ", meaningKo: "~부터 시작하길 특히 추천해요" },
      { phrase: "一起读第一章", pronunciation: "yìqǐ dú dì yī zhāng", meaningKo: "1장을 함께 읽다" },
    ],
  },
];

const TH_QA: GospelQAItem[] = [
  {
    id: "th-qa-1",
    language: "th",
    category: "gospel_core",
    categoryLabelKo: "복음 핵심",
    level: "short_term",
    levelLabelKo: "단기선교·성도",
    questionEn: "ทำไมคริสเตียนถึงบอกว่าความรอดเป็นของขวัญ ไม่ใช่จากการทำบุญคะ",
    questionPronunciation:
      "Tham-mai khrít-tian thǔeng bàwk wâa khwaam-râwt pen khǎwng-khwǎn, mâi châi jàak gaan tham-bun khá?",
    questionKo: "기독교에서는 왜 구원이 공덕(선행)이 아니라 선물이라고 말하나요?",
    situationKo: "태국 불교 문화권 친구가 공덕(ทำบุญ)과 은혜의 차이를 물어볼 때",
    steps: {
      empathize: {
        labelKo: "1단계 · 공감하기",
        english: "การทำความดีเป็นเรื่องที่ดีมากครับ และเราทุกคนก็อยากเป็นคนดีครับ",
        pronunciation:
          "Gaan tham khwaam-dii pen rûeang thîi dii mâak khráp, láe rao thúk-khon gâw yàak pen khon-dii khráp.",
        korean: "선을 행하는 건 정말 귀한 일이고 우리 모두 좋은 사람이 되고 싶어 하죠.",
      },
      shareTruth: {
        labelKo: "2단계 · 복음 핵심 나누기",
        english: "แต่เพราะมนุษย์เราไม่สมบูรณ์ พระเจ้าจึงทรงมอบความรักและการให้อภัยให้เราฟรีๆ ผ่านทางพระเยซูครับ",
        pronunciation:
          "Tàe phráw má-nút rao mâi sǒm-buun, Phrá-châo jueng song mâwp khwaam-rák láe gaan hâi à-phai hâi rao frii-frii phàan thaang Phrá Yeesuu khráp.",
        korean: "하지만 우리는 완벽할 수 없기에 하나님이 예수님을 통해 사랑과 용서를 값없이 선물로 주셨어요.",
      },
      inviteQuestion: {
        labelKo: "3단계 · 대화 이어가기",
        english: "คุณรู้สึกอย่างไรบ้างครับถ้าได้รู้ว่ามีผู้ที่รักคุณโดยไม่มีเงื่อนไข",
        pronunciation:
          "Khun rúu-sùek yàang-rai bâang khráp thâa dâi rúu wâa mii phûu thîi rák khun dooi mâi mii ngûean-khǎi?",
        korean: "조건 없이 당신을 사랑하시는 분이 계시다는 걸 아시면 어떤 기분이 드실까요?",
      },
    },
    fullNaturalResponseEn:
      "การทำความดีเป็นเรื่องที่ดีมากครับ แต่เพราะมนุษย์เราไม่สมบูรณ์ พระเจ้าจึงทรงมอบความรักและการให้อภัยเป็นของขวัญฟรีผ่านทางพระเยซูครับ คุณรู้สึกอย่างไรบ้างครับถ้ามีผู้ที่รักคุณโดยไม่มีเงื่อนไข",
    fullNaturalResponsePronunciation:
      "Gaan tham khwaam-dii pen rûeang thîi dii mâak khráp. Tàe phráw má-nút rao mâi sǒm-buun, Phrá-châo jueng song mâwp khwaam-rák láe gaan hâi à-phai pen khǎwng-khwǎn frii phàan thaang Phrá Yeesuu khráp. Khun rúu-sùek yàang-rai bâang khráp thâa mii phûu thîi rák khun dooi mâi mii ngûean-khǎi?",
    avoidLiteralNoteKo:
      "태국에서는 공덕(ทำบุญ) 문화를 부정하기보다 선행의 가치를 인정한 뒤, 'ของขวัญฟรี(값없는 선물)'로 은혜를 부드럽게 대조하세요.",
    scriptureRef: "에베소서 2:8-9 / เอเฟซัส 2:8-9",
    keyExpressions: [
      { phrase: "ของขวัญที่ให้ฟรี", pronunciation: "khǎwng-khwǎn thîi hâi frii", meaningKo: "값없이 주시는 선물" },
      { phrase: "รักโดยไม่มีเงื่อนไข", pronunciation: "rák dooi mâi mii ngûean-khǎi", meaningKo: "조건 없이 사랑하다" },
    ],
  },
  {
    id: "th-qa-2",
    language: "th",
    category: "hard_questions",
    categoryLabelKo: "난해 질문",
    level: "youth",
    levelLabelKo: "청년·대학생",
    questionEn: "ถ้าฉันเชื่อพระเจ้า ฉันจะต้องทิ้งครอบครัวหรือวัฒนธรรมไทยไหมคะ",
    questionPronunciation:
      "Thâa chǎn chûea Phrá-châo, chǎn jà tâwng thíng khrâwp-khrua rǔe wát-thá-ná-tham Thai mǎi khá?",
    questionKo: "하나님을 믿으면 가족이나 태국 문화를 버려야 하나요?",
    situationKo: "가족과 효(ความกตัญญู)를 중시하는 태국인이 기독교에 대해 염려할 때",
    steps: {
      empathize: {
        labelKo: "1단계 · 공감하기",
        english: "ความรักและความกตัญญูต่อครอบครัวเป็นสิ่งที่งดงามมากครับ",
        pronunciation:
          "Khwaam-rák láe khwaam gà-tan-yuu tàw khrâwp-khrua pen sìng thîi ngót-ngaam mâak khráp.",
        korean: "가족을 사랑하고 효도하는 마음은 정말 아름다운 가치예요.",
      },
      shareTruth: {
        labelKo: "2단계 · 복음 핵심 나누기",
        english: "พระเจ้าทรงสอนให้เรารักและให้เกียรติพ่อแม่มากยิ่งขึ้นด้วยซ้ำครับ การเชื่อพระเจ้าไม่ได้ทำให้เราทิ้งครอบครัวเลยครับ",
        pronunciation:
          "Phrá-châo song sǎwn hâi rao rák láe hâi gìat phâw-mâe mâak yîng khûen dûai-sám khráp. Gaan chûea Phrá-châo mâi dâi tham hâi rao thíng khrâwp-khrua loei khráp.",
        korean: "하나님은 오히려 부모님을 더 깊이 사랑하고 공경하라고 가르치세요. 신앙은 가족을 버리는 게 전혀 아니에요.",
      },
      inviteQuestion: {
        labelKo: "3단계 · 대화 이어가기",
        english: "ที่บ้านคุณมีเรื่องอะไรที่คุณเป็นห่วงมากที่สุดตอนนี้ไหมครับ",
        pronunciation:
          "Thîi bâan khun mii rûeang à-rai thîi khun pen-hùang mâak thîi-sùt tawn-níi mǎi khráp?",
        korean: "지금 가족분들과 관련해 가장 마음에 쓰이는 부분이 있으신가요?",
      },
    },
    fullNaturalResponseEn:
      "ความรักและความกตัญญูต่อครอบครัวเป็นสิ่งที่งดงามมากครับ พระเจ้าทรงสอนให้เรารักและให้เกียรติพ่อแม่มากยิ่งขึ้น การเชื่อพระเจ้าไม่ได้ทำให้เราทิ้งครอบครัวเลยครับ",
    fullNaturalResponsePronunciation:
      "Khwaam-rák láe khwaam gà-tan-yuu tàw khrâwp-khrua pen sìng thîi ngót-ngaam mâak khráp. Phrá-châo song sǎwn hâi rao rák láe hâi gìat phâw-mâe mâak yîng khûen. Gaan chûea Phrá-châo mâi dâi tham hâi rao thíng khrâwp-khrua loei khráp.",
    avoidLiteralNoteKo:
      "태국 사회에서 효(กตัญญู)는 핵심 덕목입니다. 성경이 부모 공경을 깊이 가르친다는 점을 먼저 분명히 안심시켜 주세요.",
    scriptureRef: "출애굽기 20:12 / อพยพ 20:12",
    keyExpressions: [
      { phrase: "ความกตัญญู", pronunciation: "khwaam gà-tan-yuu", meaningKo: "효도, 은혜를 갚는 마음" },
      { phrase: "ให้เกียรติพ่อแม่", pronunciation: "hâi gìat phâw-mâe", meaningKo: "부모님을 공경하다" },
    ],
  },
  {
    id: "th-qa-3",
    language: "th",
    category: "invitation",
    categoryLabelKo: "교회·모임 초대",
    level: "short_term",
    levelLabelKo: "단기선교·성도",
    questionEn: "วันอาทิตย์นี้มีกิจกรรมอะไรที่โบสถ์บ้างครับ",
    questionPronunciation: "Wan aa-thít níi mii gìt-jà-gam à-rai thîi bòot bâang khráp?",
    questionKo: "이번 주일에는 교회에서 어떤 모임이 있나요?",
    situationKo: "관심을 보인 현지 친구를 주일 예배와 교제에 따뜻하게 초대할 때",
    steps: {
      empathize: {
        labelKo: "1단계 · 반갑게 맞이하기",
        english: "ดีใจมากเลยครับที่สนใจถามถึงโบสถ์ของเรา",
        pronunciation: "Dii-jai mâak loei khráp thîi sǒn-jai thǎam thǔeng bòot khǎwng rao.",
        korean: "저희 교회에 관심을 가지고 물어봐 주셔서 정말 기뻐요.",
      },
      shareTruth: {
        labelKo: "2단계 · 편안한 분위기 안내",
        english: "เรามีร้องเพลงนมัสการ ฟังข้อคิดดีๆ จากพระคัมภีร์ แล้วก็ทานอาหารกลางวันด้วยกันแบบอบอุ่นครับ",
        pronunciation:
          "Rao mii ráwng phleeng ná-mát-sà-gaan, fang khâw-khít dii-dii jàak Phrá-kham-phii, láew gâw thaan aa-hǎan glaang-wan dûai-gan bàep òp-ùn khráp.",
        korean: "함께 찬양하고 성경에서 따뜻한 메시지를 들은 뒤 다 같이 편안하게 점심을 나눠요.",
      },
      inviteQuestion: {
        labelKo: "3단계 · 초대하기",
        english: "ถ้าสะดวก มาด้วยกันวันอาทิตย์นี้ไหมครับ เดี๋ยวผมไปรับหรือรอหน้าโบสถ์นะครับ",
        pronunciation:
          "Thâa sà-dùak, maa dûai-gan wan aa-thít níi mǎi khráp? Dǐao phǒm pai ráp rǔe raw nâa bòot ná khráp.",
        korean: "시간 괜찮으시면 이번 주일에 같이 가실래요? 제가 모시러 가거나 교회 앞에서 기다릴게요.",
      },
    },
    fullNaturalResponseEn:
      "ดีใจมากเลยครับที่สนใจ เรามีร้องเพลง ฟังข้อคิดดีๆ จากพระคัมภีร์ แล้วก็ทานข้าวด้วยกันอย่างอบอุ่นครับ ถ้าสะดวกมาด้วยกันวันอาทิตย์นี้ไหมครับ เดี๋ยวผมรอหน้าโบสถ์นะครับ",
    fullNaturalResponsePronunciation:
      "Dii-jai mâak loei khráp thîi sǒn-jai. Rao mii ráwng phleeng, fang khâw-khít dii-dii jàak Phrá-kham-phii, láew gâw thaan khâao dûai-gan yàang òp-ùn khráp. Thâa sà-dùak maa dûai-gan wan aa-thít níi mǎi khráp? Dǐao phǒm raw nâa bòot ná khráp.",
    avoidLiteralNoteKo:
      "태국에서는 'ทานข้าวด้วยกัน(함께 식사하기)'과 'อบอุ่น(따뜻한 분위기)'을 언급하면 초대가 훨씬 친근하게 들립니다.",
    scriptureRef: "사도행전 2:46 / กิจการ 2:46",
    keyExpressions: [
      { phrase: "แบบอบอุ่น", pronunciation: "bàep òp-ùn", meaningKo: "따뜻하고 포근한 분위기로" },
      { phrase: "ถ้าสะดวก", pronunciation: "thâa sà-dùak", meaningKo: "편하실 때, 시간 되시면" },
    ],
  },
  {
    id: "th-qa-4",
    language: "th",
    category: "prayer_care",
    categoryLabelKo: "기도·돌봄",
    level: "pastor",
    levelLabelKo: "목회자·선교사",
    questionEn: "ตอนนี้ใจฉันเครียดมาก ช่วยอธิษฐานเผื่อฉันหน่อยได้ไหมคะ",
    questionPronunciation:
      "Tawn-níi jai chǎn khrîat mâak, chûai à-thít-thǎan phùea chǎn nàwy dâi mǎi khá?",
    questionKo: "지금 마음이 너무 힘들고 스트레스가 커요. 저를 위해 기도해 주실 수 있나요?",
    situationKo: "현지 이웃이나 성도가 직접 중보기도를 부탁할 때",
    steps: {
      empathize: {
        labelKo: "1단계 · 공감과 수용",
        english: "ได้เลยครับ ขอบคุณที่ไว้ใจและแบ่งปันเรื่องนี้นะครับ",
        pronunciation: "Dâi loei khráp, khàwp-khun thîi wái-jai láe bàeng-pan rûeang níi ná khráp.",
        korean: "물론이죠. 믿고 이 이야기를 나눠 주셔서 감사해요.",
      },
      shareTruth: {
        labelKo: "2단계 · 짧은 축복 기도",
        english: "ข้าแต่พระเจ้า ขอทรงประทานสันติสุขและกำลังใจใหม่ให้กับเพื่อนของลูกในวันนี้ด้วยเถิด อาเมน",
        pronunciation:
          "Khâa-tàe Phrá-châo, khǎw song prà-thaan sǎn-tì-sùk láe gam-lang-jai mài hâi gàp phûean khǎwng lûuk nai wan-níi dûai thòet. Aa-men.",
        korean: "하나님 아버지, 오늘 이 친구에게 하늘의 평안과 새 힘을 부어 주옵소서. 아멘.",
      },
      inviteQuestion: {
        labelKo: "3단계 · 지속적 돌봄",
        english: "ถ้ามีเรื่องอะไรอยากคุยเพิ่ม ส่งข้อความหาผมได้เสมอนะครับ",
        pronunciation: "Thâa mii rûeang à-rai yàak khui phôem, sòng khâw-khwaam hǎa phǒm dâi sà-mǒe ná khráp.",
        korean: "더 나누고 싶은 이야기가 있으면 언제든 편히 연락 주세요.",
      },
    },
    fullNaturalResponseEn:
      "ได้เลยครับ ขอบคุณที่ไว้ใจนะครับ ขอให้เราอธิษฐานด้วยกันนะครับ ข้าแต่พระเจ้า ขอทรงประทานสันติสุขและกำลังใจใหม่ให้กับเพื่อนของลูกในวันนี้ด้วยเถิด อาเมน",
    fullNaturalResponsePronunciation:
      "Dâi loei khráp, khàwp-khun thîi wái-jai ná khráp. Khǎw hâi rao à-thít-thǎan dûai-gan ná khráp. Khâa-tàe Phrá-châo, khǎw song prà-thaan sǎn-tì-sùk láe gam-lang-jai mài hâi gàp phûean khǎwng lûuk nai wan-níi dûai thòet. Aa-men.",
    avoidLiteralNoteKo:
      "태국어 기도에서는 하나님께 높임말 접두어 'ทรง(송)'과 'ข้าแต่พระเจ้า(하나님 아버지)'를 사용하면 정중하고 깊은 기도가 됩니다.",
    scriptureRef: "마태복음 11:28 / มัทธิว 11:28",
    keyExpressions: [
      { phrase: "สันติสุข", pronunciation: "sǎn-tì-sùk", meaningKo: "평안, 샬롬" },
      { phrase: "กำลังใจ", pronunciation: "gam-lang-jai", meaningKo: "용기, 마음의 힘" },
    ],
  },
  {
    id: "th-qa-5",
    language: "th",
    category: "bible_study",
    categoryLabelKo: "성경공부",
    level: "youth",
    levelLabelKo: "청년·대학생",
    questionEn: "ในพระคัมภีร์มีข้อไหนที่ช่วยปลอบใจเวลาท้อแท้ไหมครับ",
    questionPronunciation:
      "Nai Phrá-kham-phii mii khâw nǎi thîi chûai plàwp-jai wee-laa tháw-tháe mǎi khráp?",
    questionKo: "성경에 낙심될 때 마음을 위로해 주는 구절이 있나요?",
    situationKo: "삶에 지친 친구가 성경의 위로 말씀을 물어볼 때",
    steps: {
      empathize: {
        labelKo: "1단계 · 공감하기",
        english: "เวลาเราเหนื่อยใจ คำหนุนใจสักหนึ่งข้อก็มีค่ามากเลยครับ",
        pronunciation: "Wee-laa rao nùeai-jai, kham nǔn-jai sàk nùeng khâw gâw mii khâa mâak loei khráp.",
        korean: "마음이 지칠 때 따뜻한 위로의 말씀 한 구절이 참 큰 힘이 되죠.",
      },
      shareTruth: {
        labelKo: "2단계 · 성경 말씀 나누기",
        english: "พระเยซูตรัสว่า บรรดาผู้ที่เหน็ดเหนื่อยและแบกภาระหนัก จงมาหาเรา และเราจะให้ท่านหายเหนื่อยครับ",
        pronunciation:
          "Phrá Yeesuu tràt wâa, ban-daa phûu thîi nèt-nùeai láe bàek phaa-rá nàk, jong maa hǎa rao, láe rao jà hâi thân hǎai nùeai khráp.",
        korean: "예수님은 ‘수고하고 무거운 짐 진 자들아 다 내게로 오라 내가 너희를 쉬게 하리라’고 말씀하셨어요.",
      },
      inviteQuestion: {
        labelKo: "3단계 · 나눔 질문",
        english: "ในประโยคนี้ คำไหนที่แตะใจคุณมากที่สุดครับ",
        pronunciation: "Nai prà-yòok níi, kham nǎi thîi tàe-jai khun mâak thîi-sùt khráp?",
        korean: "이 문장에서 어떤 단어가 가장 마음에 와닿으시나요?",
      },
    },
    fullNaturalResponseEn:
      "ผมชอบข้อนี้ในพระคัมภีร์มากครับ พระเยซูตรัสว่า บรรดาผู้ที่เหน็ดเหนื่อยและแบกภาระหนัก จงมาหาเรา และเราจะให้ท่านหายเหนื่อย ในประโยคนี้ คำไหนที่แตะใจคุณมากที่สุดครับ",
    fullNaturalResponsePronunciation:
      "Phǒm châwp khâw níi nai Phrá-kham-phii mâak khráp. Phrá Yeesuu tràt wâa, ban-daa phûu thîi nèt-nùeai láe bàek phaa-rá nàk, jong maa hǎa rao, láe rao jà hâi thân hǎai nùeai. Nai prà-yòok níi, kham nǎi thîi tàe-jai khun mâak thîi-sùt khráp?",
    avoidLiteralNoteKo:
      "'แตะใจ(마음에 와닿다)'는 태국어 소그룹 성경공부에서 가장 자연스럽게 쓰이는 나눔 표현입니다.",
    scriptureRef: "마태복음 11:28 / มัทธิว 11:28",
    keyExpressions: [
      { phrase: "ให้ท่านหายเหนื่อย", pronunciation: "hâi thân hǎai nùeai", meaningKo: "너희를 쉬게 하리라" },
      { phrase: "แตะใจ", pronunciation: "tàe-jai", meaningKo: "마음에 와닿다" },
    ],
  },
];

const JA_QA: GospelQAItem[] = [
  {
    id: "ja-qa-1",
    language: "ja",
    category: "gospel_core",
    categoryLabelKo: "복음 핵심",
    level: "short_term",
    levelLabelKo: "단기선교·성도",
    questionEn: "キリスト教の「福音」って、分かりやすく言うとどんな意味ですか？",
    questionPronunciation:
      "キリスト 教[きょう]の「 福音[ふくいん]」って、 分[わ]かりやすく 言[い]うとどんな 意味[いみ]ですか？",
    questionKo: "기독교의 ‘복음’은 쉽게 말하면 어떤 뜻인가요?",
    situationKo: "일본인 친구가 기독교 용어인 복음(福音)의 의미를 궁금해할 때",
    steps: {
      empathize: {
        labelKo: "1단계 · 공감하기",
        english: "いい質問ですね。少し難しく聞こえる言葉ですが、実はとても温かい意味なんです。",
        pronunciation:
          "いい 質問[しつもん]ですね。 少[すこ]し 難[むずか]しく 聞[き]こえる 言葉[ことば]ですが、 実[じつ]はとても 温[あたた]かい 意味[いみ]なんです。",
        korean: "좋은 질문이에요. 조금 어렵게 들리는 말이지만 사실 아주 따뜻한 뜻이랍니다.",
      },
      shareTruth: {
        labelKo: "2단계 · 복음 핵심 나누기",
        english: "福音は「良い知らせ」という意味で、神さまがイエスさまを通して私たちをそのまま愛し、赦してくださるという約束です。",
        pronunciation:
          "福音[ふくいん]は「 良[よ]い 知[し]らせ」という 意味[いみ]で、 神[かみ]さまがイエスさまを 通[とお]して 私[わたし]たちをそのまま 愛[あい]し、 赦[ゆる]してくださるという 約束[やくそく]です。",
        korean: "복음은 ‘기쁜 소식’이라는 뜻으로, 하나님이 예수님을 통해 우리를 있는 그대로 사랑하고 용서해 주신다는 약속이에요.",
      },
      inviteQuestion: {
        labelKo: "3단계 · 대화 이어가기",
        english: "こういう「そのまま受け入れられる安心感」について、どう感じられますか？",
        pronunciation:
          "こういう「そのまま 受[う]け 入[い]れられる 安心感[あんしんかん]」について、どう 感[かん]じられますか？",
        korean: "이렇게 ‘있는 그대로 받아들여지는 안심감’에 대해 어떻게 느끼시나요?",
      },
    },
    fullNaturalResponseEn:
      "いい質問ですね。福音は「良い知らせ」という意味で、私たちが立派だからではなく、神さまがイエスさまを通してそのままを愛し、赦してくださるという約束なんです。",
    fullNaturalResponsePronunciation:
      "いい 質問[しつもん]ですね。 福音[ふくいん]は「 良[よ]い 知[し]らせ」という 意味[いみ]で、 私[わたし]たちが 立派[りっぱ]だからではなく、 神[かみ]さまがイエスさまを 通[とお]してそのままを 愛[あい]し、 赦[ゆる]してくださるという 約束[やくそく]なんです。",
    avoidLiteralNoteKo:
      "일본어에서는 딱딱한 한자어(救済, 罪人)를 바로 쓰기보다 '良い知らせ(기쁜 소식)', 'そのまま受け入れる(있는 그대로 받아들임)'처럼 부드럽게 풀어 주세요.",
    scriptureRef: "요한복음 3:16 / ヨハネの福音書 3:16",
    keyExpressions: [
      { phrase: "良い知らせ", pronunciation: "良[よ]い 知[し]らせ", meaningKo: "기쁜 소식 (복음)" },
      { phrase: "そのまま受け入れる", pronunciation: "そのまま 受[う]け 入[い]れる", meaningKo: "있는 그대로 받아들이다" },
    ],
  },
  {
    id: "ja-qa-2",
    language: "ja",
    category: "hard_questions",
    categoryLabelKo: "난해 질문",
    level: "youth",
    levelLabelKo: "청년·대학생",
    questionEn: "日本人は無宗教の人が多いですが、なぜ神さまが必要なのですか？",
    questionPronunciation:
      "日本人[にほんじん]は 無宗教[むしゅうきょう]の 人[ひと]が 多[おお]いですが、なぜ 神[かみ]さまが 必要[ひつよう]なのですか？",
    questionKo: "일본인은 무종교인 사람이 많은데, 왜 하나님이 필요한가요?",
    situationKo: "종교에 거리감을 느끼는 일본 청년·직장인과 솔직한 대화를 나눌 때",
    steps: {
      empathize: {
        labelKo: "1단계 · 공감하기",
        english: "そうですよね、普段の生活で宗教を意識することはあまりないかもしれません。",
        pronunciation:
          "そうですよね、 普段[ふだん]の 生活[せいかつ]で 宗教[しゅうきょう]を 意識[いしき]することはあまりないかもしれません。",
        korean: "맞아요, 평소 생활에서 종교를 의식할 일은 별로 없을 수 있죠.",
      },
      shareTruth: {
        labelKo: "2단계 · 복음 핵심 나누기",
        english: "でも、誰にも言えない不安や孤独を感じた時、いつも変わらず味方でいてくださる存在がいると、心が本当に軽くなるんです。",
        pronunciation:
          "でも、 誰[だれ]にも 言[い]えない 不安[ふあん]や 孤独[こどく]を 感[かん]じた 時[とき]、いつも 変[か]わらず 味方[みかた]でいてくださる 存在[そんざい]がいると、 心[こころ]が 本当[ほんとう]に 軽[かる]くなるんです。",
        korean: "하지만 누구에게도 말 못 할 불안이나 외로움을 느낄 때, 변함없이 내 편이 되어 주시는 분이 계시면 마음이 정말 가벼워지더라고요.",
      },
      inviteQuestion: {
        labelKo: "3단계 · 대화 이어가기",
        english: "気持ちが疲れた時、普段はどんなふうに心を休めていますか？",
        pronunciation:
          "気持[きも]ちが 疲[つか]れた 時[とき]、 普段[ふだん]はどんなふうに 心[こころ]を 休[やす]めていますか？",
        korean: "마음이 지칠 때는 평소 어떻게 마음을 쉬게 하시나요?",
      },
    },
    fullNaturalResponseEn:
      "そうですよね、普段あまり宗教を意識しないのは自然だと思います。ただ、誰にも言えない不安や孤独を感じた時、いつも変わらず味方でいてくださる神さまの存在を知ってから、心が本当に軽くなりました。",
    fullNaturalResponsePronunciation:
      "そうですよね、 普段[ふだん]あまり 宗教[しゅうきょう]を 意識[いしき]しないのは 自然[しぜん]だと 思[おも]います。ただ、 誰[だれ]にも 言[い]えない 不安[ふあん]や 孤独[こどく]を 感[かん]じた 時[とき]、いつも 変[か]わらず 味方[みかた]でいてくださる 神[かみ]さまの 存在[そんざい]を 知[し]ってから、 心[こころ]が 本当[ほんとう]に 軽[かる]くなりました。",
    avoidLiteralNoteKo:
      "일본에서는 '당신에게 하나님이 필요하다'고 단정하기보다 '私にとって(저에게는)'라는 1인칭 간증 화법이 훨씬 자연스럽고 겸손하게 들립니다.",
    scriptureRef: "시편 23:1 / 詩篇 23:1",
    keyExpressions: [
      { phrase: "変わらず味方でいてくださる", pronunciation: "変[か]わらず 味方[みかた]でいてくださる", meaningKo: "변함없이 내 편이 되어 주시다" },
      { phrase: "心が軽くなる", pronunciation: "心[こころ]が 軽[かる]くなる", meaningKo: "마음이 가벼워지다" },
    ],
  },
  {
    id: "ja-qa-3",
    language: "ja",
    category: "invitation",
    categoryLabelKo: "교회·모임 초대",
    level: "short_term",
    levelLabelKo: "단기선교·성도",
    questionEn: "教会に行ったら、何か勧誘されたりしませんか？",
    questionPronunciation:
      "教会[きょうかい]に 行[い]ったら、 何[なに]か 勧誘[かんゆう]されたりしませんか？",
    questionKo: "교회에 가면 무언가 강요하거나 권유하지 않나요?",
    situationKo: "일본 사회에서 종교 권유에 대한 경계심을 솔직히 표현할 때",
    steps: {
      empathize: {
        labelKo: "1단계 · 공감하기",
        english: "そう心配されるお気持ち、よく分かります。無理に誘われるのは嫌ですよね。",
        pronunciation:
          "そう 心配[しんぱい]されるお 気持[きも]ち、よく 分[わ]かります。 無理[むり]に 誘[さそ]われるのは 嫌[いや]ですよね。",
        korean: "그렇게 걱정하시는 마음 충분히 이해해요. 억지로 권유받는 건 누구나 싫으니까요.",
      },
      shareTruth: {
        labelKo: "2단계 · 안심시키기",
        english: "ご安心ください。私たちの教会では無理にお勧めすることは一切ありませんし、見学だけでも大歓迎です。",
        pronunciation:
          "ご 安心[あんしん]ください。 私[わたし]たちの 教会[きょうかい]では 無理[むり]にお 勧[すす]めすることは 一切[いっさい]ありませんし、 見学[けんがく]だけでも 大歓迎[だいかんげい]です。",
        korean: "안심하세요. 저희 교회에서는 무리하게 권하는 일이 전혀 없고, 구경만 하셔도 정말 환영합니다.",
      },
      inviteQuestion: {
        labelKo: "3단계 · 가벼운 제안",
        english: "まずは今度のゴスペルコンサートだけ、気軽に聴きに来られませんか？",
        pronunciation:
          "まずは 今度[こんど]のゴスペルコンサートだけ、 気軽[きがる]に 聴[き]きに 来[こ]られませんか？",
        korean: "먼저 이번 가스펠 콘서트만 부담 없이 들으러 와 보실래요?",
      },
    },
    fullNaturalResponseEn:
      "そう心配されるお気持ち、よく分かります。ご安心ください。無理にお勧めすることは一切ありませんし、見学だけでも大歓迎です。まずは気軽にお茶を飲みに来るような感覚で大丈夫ですよ。",
    fullNaturalResponsePronunciation:
      "そう 心配[しんぱい]されるお 気持[きも]ち、よく 分[わ]かります。ご 安心[あんしん]ください。 無理[むり]にお 勧[すす]めすることは 一切[いっさい]ありませんし、 見学[けんがく]だけでも 大歓迎[だいかんげい]です。まずは 気軽[きがる]にお 茶[ちゃ]を 飲[の]みに 来[く]るような 感覚[かんかく]で 大丈夫[だいじょうぶ]ですよ。",
    avoidLiteralNoteKo:
      "일본에서는 안전감과 자유를 명확히 보장하는 '無理にお勧めすることは一切ありません(무리하게 권하지 않습니다)' 표현이 신뢰를 줍니다.",
    scriptureRef: "베드로전서 3:15 / ペテロの手紙第一 3:15",
    keyExpressions: [
      { phrase: "無理にお勧めすることはありません", pronunciation: "無理[むり]にお 勧[すす]めすることはありません", meaningKo: "무리하게 권유하는 일은 없습니다" },
      { phrase: "見学だけでも大歓迎です", pronunciation: "見学[けんがく]だけでも 大歓迎[だいかんげい]です", meaningKo: "구경만 하셔도 대환영입니다" },
    ],
  },
  {
    id: "ja-qa-4",
    language: "ja",
    category: "prayer_care",
    categoryLabelKo: "기도·돌봄",
    level: "pastor",
    levelLabelKo: "목회자·선교사",
    questionEn: "家族のことで少し悩んでいます。",
    questionPronunciation: "家族[かぞく]のことで 少[すこ]し 悩[なや]んでいます。",
    questionKo: "가족 일로 조금 고민이 있어요.",
    situationKo: "조심스럽게 고민을 꺼낸 일본인 이웃에게 위로와 기도를 건넬 때",
    steps: {
      empathize: {
        labelKo: "1단계 · 공감하기",
        english: "大切なことをお話しくださってありがとうございます。一人でとても頑張っておられたのですね。",
        pronunciation:
          "大切[たいせつ]なことをお 話[はな]しくださってありがとうございます。 一人[ひとり]でとても 頑張[がんば]っておられたのですね。",
        korean: "소중한 이야기를 나눠 주셔서 감사해요. 혼자서 정말 많이 애쓰고 계셨군요.",
      },
      shareTruth: {
        labelKo: "2단계 · 기도 의사 묻기",
        english: "もし差し支えなければ、ご家族の上に平安があるようにお祈りしてもよろしいでしょうか。",
        pronunciation:
          "もし 差[さ]し 支[つか]えなければ、ご 家族[かぞく]の 上[うえ]に 平安[へいあん]があるようにお 祈[いの]りしてもよろしいでしょうか。",
        korean: "혹시 괜찮으시다면 가족분들 위에 평안이 있기를 기도해 드려도 될까요?",
      },
      inviteQuestion: {
        labelKo: "3단계 · 따뜻한 마무리",
        english: "いつでもお話を伺いますので、どうか無理なさらないでくださいね。",
        pronunciation:
          "いつでもお 話[はな]しを 伺[うかが]いますので、どうか 無理[むり]なさらないでくださいね。",
        korean: "언제든 이야기 들을 준비가 되어 있으니 부디 너무 무리하지 마세요.",
      },
    },
    fullNaturalResponseEn:
      "大切なことをお話しくださってありがとうございます。もし差し支えなければ、ご家族の上に神さまの平安があるようにお祈りしてもよろしいでしょうか。どうか無理なさらないでくださいね。",
    fullNaturalResponsePronunciation:
      "大切[たいせつ]なことをお 話[はな]しくださってありがとうございます。もし 差[さ]し 支[つか]えなければ、ご 家族[かぞく]の 上[うえ]に 神[かみ]さまの 平安[へいあん]があるようにお 祈[いの]りしてもよろしいでしょうか。どうか 無理[むり]なさらないでくださいね。",
    avoidLiteralNoteKo:
      "'差し支えなければ(괜찮으시다면)'는 일본어에서 정중히 기도를 제안할 때 상대에게 부담을 주지 않는 최고의 쿠션 표현입니다.",
    scriptureRef: "갈라디아서 6:2 / ガラテヤ人への手紙 6:2",
    keyExpressions: [
      { phrase: "差し支えなければ", pronunciation: "差[さ]し 支[つか]えなければ", meaningKo: "괜찮으시다면, 실례가 안 된다면" },
      { phrase: "平安があるように", pronunciation: "平安[へいあん]があるように", meaningKo: "평안이 있기를" },
    ],
  },
  {
    id: "ja-qa-5",
    language: "ja",
    category: "bible_study",
    categoryLabelKo: "성경공부",
    level: "youth",
    levelLabelKo: "청년·대학생",
    questionEn: "聖書を読んでみたいのですが、難しい言葉が多くて挫折しそうです。",
    questionPronunciation:
      "聖書[せいしょ]を 読[よ]んでみたいのですが、 難[むずか]しい 言葉[ことば]が 多[おお]くて 挫折[ざせつ]しそうです。",
    questionKo: "성경을 읽어 보고 싶은데 어려운 말이 많아서 포기하게 될 것 같아요.",
    situationKo: "성경 읽기를 망설이는 초신자·구도자에게 쉬운 시작법을 권할 때",
    steps: {
      empathize: {
        labelKo: "1단계 · 공감하기",
        english: "分かります、最初から全部一人で読むのは本当に大変ですよね。",
        pronunciation:
          "分[わ]かります、 最初[さいしょ]から 全部[ぜんぶ] 一人[ひとり]で 読[よ]むのは 本当[ほんとう]に 大変[たいへん]ですよね。",
        korean: "이해해요. 처음부터 혼자 다 읽으려고 하면 정말 힘들죠.",
      },
      shareTruth: {
        labelKo: "2단계 · 쉬운 읽기 제안",
        english: "現代語訳の聖書で、まずはマルコの福音書を一日少しだけ読んでみるのがおすすめです。",
        pronunciation:
          "現代語訳[げんだいごやく]の 聖書[せいしょ]で、まずはマルコの 福音書[ふくいんしょ]を 一日[いちにち] 少[すこ]しだけ 読[よ]んでみるのがおすすめです。",
        korean: "현대어 번역 성경으로 먼저 마가복음을 하루에 조금씩만 읽어 보시는 걸 추천해요.",
      },
      inviteQuestion: {
        labelKo: "3단계 · 함께 읽기 초대",
        english: "よかったら週に一度、カフェで一緒に少しずつ読んでみませんか？",
        pronunciation:
          "よかったら 週[しゅう]に 一度[いちど]、カフェで 一緒[いっしょ]に 少[すこ]しずつ 読[よ]んでみませんか？",
        korean: "괜찮으시다면 일주일에 한 번 카페에서 같이 조금씩 읽어 보실래요?",
      },
    },
    fullNaturalResponseEn:
      "最初から全部一人で読むのは大変ですよね。現代語訳の聖書で、まずはマルコの福音書を少しずつ読むのがおすすめです。よかったら週に一度、カフェで一緒に読んでみませんか？",
    fullNaturalResponsePronunciation:
      "最初[さいしょ]から 全部[ぜんぶ] 一人[ひとり]で 読[よ]むのは 大変[たいへん]ですよね。 現代語訳[げんだいごやく]の 聖書[せいしょ]で、まずはマルコの 福音書[ふくいんしょ]を 少[すこ]しずつ 読[よ]むのがおすすめです。よかったら 週[しゅう]に 一度[いちど]、カフェで 一緒[いっしょ]に 読[よ]んでみませんか？",
    avoidLiteralNoteKo:
      "일본어 성경(新改訳·聖書協会共同訳)은 초신자에게 어렵게 느껴질 수 있으므로 현대어 번역(リビングバイブル 등)과 함께 읽기를 권하면 좋습니다.",
    scriptureRef: "시편 119:105 / 詩篇 119:105",
    keyExpressions: [
      { phrase: "少しずつ読んでみる", pronunciation: "少[すこ]しずつ 読[よ]んでみる", meaningKo: "조금씩 읽어 보다" },
      { phrase: "現代語訳の聖書", pronunciation: "現代語訳[げんだいごやく]の 聖書[せいしょ]", meaningKo: "현대어 번역 성경" },
    ],
  },
];

// ---------------------------------------------------------------------------
// 3. MULTILINGUAL 5-DOMAIN MINISTRY PHRASES (ZH, TH, JA)
// ---------------------------------------------------------------------------

const ZH_PHRASES: MinistryPhrase[] = [
  {
    id: "zh-conv-1",
    language: "zh",
    domain: "conversation",
    level: "short_term",
    titleKo: "따뜻한 안부와 환대 인사",
    english: "很高兴认识你，最近生活过得怎么样？",
    pronunciation: "Hěn gāoxìng rènshi nǐ, zuìjìn shēnghuó guòde zěnmeyàng?",
    korean: "만나서 정말 반가워요, 요즘 생활은 어떠세요?",
    blankWord: "生活",
    fieldContextKo: "현지 이웃·유학생과 처음 자연스럽게 관계를 열 때",
    phoneticStressTipKo: "‘认识(rènshi)’의 둘째 음절은 가볍게 경성으로 발음하고, 끝의 ‘怎么样(zěnmeyàng)’을 부드럽게 올려 보세요.",
  },
  {
    id: "zh-conv-2",
    language: "zh",
    domain: "conversation",
    level: "youth",
    titleKo: "진심 어린 감사와 격려",
    english: "谢谢你一直以来的帮助，愿你每天都充满喜乐。",
    pronunciation: "Xièxie nǐ yìzhí yǐlái de bāngzhù, yuàn nǐ měitiān dōu chōngmǎn xǐlè.",
    korean: "늘 도와주셔서 감사해요, 매일 기쁨이 가득하시길 바라요.",
    blankWord: "喜乐",
    fieldContextKo: "선교지 동역자나 현지 친구에게 따뜻한 축복 인사를 건넬 때",
    phoneticStressTipKo: "‘喜乐(xǐlè)’는 3성-4성 조합이므로 앞을 낮게 깔고 뒤를 선명히 떨어뜨리세요.",
  },
  {
    id: "zh-evang-1",
    language: "zh",
    domain: "evangelism",
    level: "short_term",
    titleKo: "조건 없는 하나님의 사랑",
    english: "上帝深爱着你，祂愿意赐给你真正的平安。",
    pronunciation: "Shàngdì shēn àizhe nǐ, Tā yuànyì cìgěi nǐ zhēnzhèng de píng'ān.",
    korean: "하나님은 당신을 깊이 사랑하시며 참된 평안을 주시길 원하세요.",
    blankWord: "平安",
    fieldContextKo: "복음의 핵심을 가장 짧고 따뜻하게 전할 때",
    phoneticStressTipKo: "‘深爱(shēn ài)’는 1성에서 4성으로 분명하게 이어 주고, ‘平安(píng'ān)’은 2성-1성으로 부드럽게 마무리하세요.",
    scriptureRef: "요한복음 14:27",
  },
  {
    id: "zh-evang-2",
    language: "zh",
    domain: "evangelism",
    level: "youth",
    titleKo: "은혜로 주시는 구원",
    english: "耶稣来到世上，是为了把爱和新的生命带给我们。",
    pronunciation: "Yēsū láidào shìshàng, shì wèile bǎ ài hé xīn de shēngmìng dàigěi wǒmen.",
    korean: "예수님이 세상에 오신 것은 사랑과 새 생명을 우리에게 주시기 위해서예요.",
    blankWord: "生命",
    fieldContextKo: "예수님이 누구신지 자연스럽게 소개할 때",
    phoneticStressTipKo: "‘耶稣(Yēsū)’는 둘 다 1성으로 또렷하게 높이를 유지하세요.",
    scriptureRef: "요한복음 10:10",
  },
  {
    id: "zh-pray-1",
    language: "zh",
    domain: "prayer",
    level: "short_term",
    titleKo: "이웃을 위한 축복 기도",
    english: "亲爱的天父，求你保护我的朋友，赐给他平安和力量。",
    pronunciation: "Qīn'ài de Tiānfù, qiú Nǐ bǎohù wǒ de péngyou, cìgěi tā píng'ān hé lìliang.",
    korean: "사랑하는 하늘 아버지, 제 친구를 지켜 주시고 평안과 힘을 주세요.",
    blankWord: "力量",
    fieldContextKo: "현지 친구의 손을 잡고 짧게 축복 기도해 줄 때",
    phoneticStressTipKo: "‘天父(Tiānfù)’는 1성-4성으로 정중히 부르고, ‘力量(lìliang)’의 뒤 음절은 가볍게 발음하세요.",
  },
  {
    id: "zh-pray-2",
    language: "zh",
    domain: "prayer",
    level: "pastor",
    titleKo: "감사하며 하루를 맡기는 기도",
    english: "主啊，感谢你今天的恩典，求你带领我们前面的道路。",
    pronunciation: "Zhǔ a, gǎnxiè Nǐ jīntiān de ēndiǎn, qiú Nǐ dàilǐng wǒmen qiánmiàn de dàolù.",
    korean: "주님, 오늘 베푸신 은혜에 감사드리며 우리의 앞길을 인도해 주소서.",
    blankWord: "恩典",
    fieldContextKo: "소그룹·사역 시작 전 함께 드리는 대표 기도",
    phoneticStressTipKo: "‘恩典(ēndiǎn)’은 1성-3성으로 또박또박 끊어 읽으면 따뜻하게 들립니다.",
  },
  {
    id: "zh-bible-1",
    language: "zh",
    domain: "bible_study",
    level: "youth",
    titleKo: "소그룹 말씀 나눔 질문",
    english: "在今天的经文里，哪一句话最触动你的心？",
    pronunciation: "Zài jīntiān de jīngwén lǐ, nǎ yí jù huà zuì chùdòng nǐ de xīn?",
    korean: "오늘 본문에서 어떤 구절이 가장 마음에 와닿으셨나요?",
    blankWord: "触动",
    fieldContextKo: "성경공부 모임에서 참여자들의 나눔을 부드럽게 이끌 때",
    phoneticStressTipKo: "‘触动(chùdòng)’은 둘 다 4성이므로 살짝 힘을 주어 강조하세요.",
  },
  {
    id: "zh-bible-2",
    language: "zh",
    domain: "bible_study",
    level: "pastor",
    titleKo: "삶의 적용 나누기",
    english: "这周我们可以怎样在生活中实践这个教导呢？",
    pronunciation: "Zhè zhōu wǒmen kěyǐ zěnyàng zài shēnghuó zhōng shíjiàn zhège jiàodǎo ne?",
    korean: "이번 주에 이 가르침을 삶 속에서 어떻게 실천해 볼 수 있을까요?",
    blankWord: "实践",
    fieldContextKo: "말씀 공부를 마치고 구체적 적용을 함께 나눌 때",
    phoneticStressTipKo: "‘实践(shíjiàn)’은 2성에서 4성으로 또렷하게 연결하세요.",
  },
  {
    id: "zh-preach-1",
    language: "zh",
    domain: "preaching",
    level: "pastor",
    titleKo: "설교 도입 — 하나님의 동행 선포",
    english: "无论我们走在怎样的低谷里，上帝的慈爱永远不会离开我们。",
    pronunciation: "Wúlùn wǒmen zǒu zài zěnyàng de dīgǔ lǐ, Shàngdì de cí'ài yǒngyuǎn búhuì líkāi wǒmen.",
    korean: "우리가 어떤 골짜기를 지나고 있더라도 하나님의 인자하심은 결코 우리를 떠나지 않습니다.",
    blankWord: "慈爱",
    fieldContextKo: "주일 설교나 집회 메시지에서 위로와 확신을 선포할 때",
    phoneticStressTipKo: "‘低谷(dīgǔ)’ 뒤에 짧게 호흡을 쉬어 주면 ‘永远不会离开’가 훨씬 힘 있게 전달됩니다.",
    scriptureRef: "로마서 8:38-39",
  },
  {
    id: "zh-preach-2",
    language: "zh",
    domain: "preaching",
    level: "pastor",
    titleKo: "설교 결단 및 축복 초청",
    english: "今天，让我们把所有的重担交托给主，重新得力。",
    pronunciation: "Jīntiān, ràng wǒmen bǎ suǒyǒu de zhòngdàn jiāotuō gěi Zhǔ, chóngxīn délì.",
    korean: "오늘 우리의 모든 무거운 짐을 주님께 맡겨 드리고 새 힘을 얻읍시다.",
    blankWord: "交托",
    fieldContextKo: "설교 마지막 결단 기도로 회중을 초대할 때",
    phoneticStressTipKo: "‘交托(jiāotuō)’는 둘 다 1성으로 차분하고 힘 있게 발음하세요.",
    scriptureRef: "이사야 40:31",
  },
];

const TH_PHRASES: MinistryPhrase[] = [
  {
    id: "th-conv-1",
    language: "th",
    domain: "conversation",
    level: "short_term",
    titleKo: "따뜻한 첫인사와 안부",
    english: "ยินดีที่ได้รู้จักครับ ช่วงนี้สบายดีไหมครับ",
    pronunciation: "Yin-dii thîi dâi rúu-jàk khráp. Chûang-níi sà-baai-dii mǎi khráp?",
    korean: "만나서 반갑습니다. 요즘 잘 지내고 계신가요?",
    blankWord: "สบายดี",
    fieldContextKo: "태국 현지인과의 첫 만남에서 공손하게 대화를 열 때",
    phoneticStressTipKo: "여성 화자는 문장 끝의 ‘ครับ(khráp)’을 ‘ค่ะ(khâ)’ / 질문 시 ‘คะ(khá)’로 부드럽게 바꾸어 말하세요.",
  },
  {
    id: "th-conv-2",
    language: "th",
    domain: "conversation",
    level: "youth",
    titleKo: "따뜻한 감사와 축복 인사",
    english: "ขอบคุณมากนะครับ ขอให้วันนี้เป็นวันที่ดีของคุณครับ",
    pronunciation: "Khàwp-khun mâak ná khráp. Khǎw hâi wan-níi pen wan thîi dii khǎwng khun khráp.",
    korean: "정말 감사합니다. 오늘 하루가 당신께 좋은 날이 되길 바라요.",
    blankWord: "ขอบคุณ",
    fieldContextKo: "현지 봉사나 교제 후 감사 인사를 전할 때",
    phoneticStressTipKo: "‘นะครับ(ná khráp)’을 붙이면 훨씬 부드럽고 친절한 태국어 어감이 살아납니다.",
  },
  {
    id: "th-evang-1",
    language: "th",
    domain: "evangelism",
    level: "short_term",
    titleKo: "하나님의 사랑 전하기",
    english: "พระเจ้าทรงรักคุณมาก และทรงห่วงใยชีวิตของคุณเสมอครับ",
    pronunciation: "Phrá-châo song rák khun mâak, láe song hùang-yai chii-wít khǎwng khun sà-mǒe khráp.",
    korean: "하나님은 당신을 깊이 사랑하시고 언제나 당신의 삶을 돌보신답니다.",
    blankWord: "ทรงรัก",
    fieldContextKo: "전도지나 대화 속에서 복음의 핵심을 따뜻하게 전할 때",
    phoneticStressTipKo: "‘พระเจ้า(Phrá-châo)’는 앞을 높게, 뒤를 떨어지는 성조(Falling tone)로 또렷이 발음하세요.",
    scriptureRef: "요한복음 3:16",
  },
  {
    id: "th-evang-2",
    language: "th",
    domain: "evangelism",
    level: "youth",
    titleKo: "예수님 안의 참된 평안",
    english: "ในพระเยซู เรามีสันติสุขและความหวังใหม่ได้ทุกวันครับ",
    pronunciation: "Nai Phrá Yeesuu, rao mii sǎn-tì-sùk láe khwaam-wǎng mài dâi thúk wan khráp.",
    korean: "예수님 안에서 우리는 매일 참된 평안과 새 소망을 누릴 수 있어요.",
    blankWord: "สันติสุข",
    fieldContextKo: "복음이 주는 일상의 변화를 간증할 때",
    phoneticStressTipKo: "‘สันติสุข(sǎn-tì-sùk)’은 3음절을 차분히 또박또박 발음하면 정갈하게 들립니다.",
  },
  {
    id: "th-pray-1",
    language: "th",
    domain: "prayer",
    level: "short_term",
    titleKo: "이웃을 축복하는 짧은 기도",
    english: "ข้าแต่พระเจ้า ขอทรงอวยพรและคุ้มครองครอบครัวนี้ด้วยเถิด อาเมน",
    pronunciation: "Khâa-tàe Phrá-châo, khǎw song uai-phawn láe khúm-khrawng khrâwp-khrua níi dûai thòet. Aa-men.",
    korean: "하나님 아버지, 이 가정을 축복하시고 안전히 지켜 주옵소서. 아멘.",
    blankWord: "อวยพร",
    fieldContextKo: "가정 심방이나 단기선교 축복 기도 시",
    phoneticStressTipKo: "‘อวยพร(uai-phawn, 축복하다)’은 부드럽고 길게 발음하면 경건한 기도가 됩니다.",
  },
  {
    id: "th-pray-2",
    language: "th",
    domain: "prayer",
    level: "pastor",
    titleKo: "치유와 회복을 구하는 기도",
    english: "ขอพระองค์ทรงรักษาและเติมเต็มหัวใจด้วยสันติสุขครับ",
    pronunciation: "Khǎw Phrá-ong song rák-sǎa láe toem-tem hǔa-jai dûai sǎn-tì-sùk khráp.",
    korean: "주님께서 치유해 주시고 마음을 평안으로 가득 채워 주옵소서.",
    blankWord: "รักษา",
    fieldContextKo: "아픈 이웃이나 지친 성도를 위해 중보기도할 때",
    phoneticStressTipKo: "‘หัวใจ(hǔa-jai, 마음)’의 첫 음절은 올라가는 성조(Rising tone)로 또렷이 발음하세요.",
  },
  {
    id: "th-bible-1",
    language: "th",
    domain: "bible_study",
    level: "youth",
    titleKo: "성경 말씀 나눔 질문",
    english: "จากพระคัมภีร์ตอนนี้ คุณได้ข้อคิดอะไรบ้างครับ",
    pronunciation: "Jàak Phrá-kham-phii tawn níi, khun dâi khâw-khít à-rai bâang khráp?",
    korean: "오늘 성경 본문에서 어떤 깨달음을 얻으셨나요?",
    blankWord: "ข้อคิด",
    fieldContextKo: "태국어 소그룹 성경공부에서 나눔을 진행할 때",
    phoneticStressTipKo: "‘ข้อคิด(khâw-khít)’은 ‘깨달음, 좋은 생각’이라는 부드러운 표현입니다.",
  },
  {
    id: "th-bible-2",
    language: "th",
    domain: "bible_study",
    level: "pastor",
    titleKo: "삶의 적용 함께 나누기",
    english: "สัปดาห์นี้เราจะนำความรักของพระเจ้าไปแบ่งปันให้ใครได้บ้างครับ",
    pronunciation:
      "Sàp-daa níi rao jà nam khwaam-rák khǎwng Phrá-châo pai bàeng-pan hâi khrai dâi bâang khráp?",
    korean: "이번 주에 하나님의 사랑을 누구에게 나누어 줄 수 있을까요?",
    blankWord: "แบ่งปัน",
    fieldContextKo: "소그룹 마무리 적용 질문",
    phoneticStressTipKo: "‘แบ่งปัน(bàeng-pan, 나누다)’은 선교 현장에서 자주 쓰이는 따뜻한 동사입니다.",
  },
  {
    id: "th-preach-1",
    language: "th",
    domain: "preaching",
    level: "pastor",
    titleKo: "설교 핵심 선포 — 변함없는 신실하심",
    english: "แม้ในวันที่ยากลำบาก พระเจ้าทรงสัตย์ซื่อและทรงอยู่เคียงข้างเราเสมอครับ",
    pronunciation:
      "Máe nai wan thîi yâak lam-bàak, Phrá-châo song sàt-sûe láe song yùu khiang-khâang rao sà-mǒe khráp.",
    korean: "힘들고 어려운 날에도 하나님은 신실하시며 언제나 우리 곁에 함께하십니다.",
    blankWord: "สัตย์ซื่อ",
    fieldContextKo: "태국어 설교 중 하나님의 신실하심을 선포할 때",
    phoneticStressTipKo: "‘อยู่เคียงข้าง(yùu khiang-khâang, 곁에 계시다)’을 천천히 강조하면 깊은 울림이 전달됩니다.",
    scriptureRef: "신명기 31:8",
  },
  {
    id: "th-preach-2",
    language: "th",
    domain: "preaching",
    level: "pastor",
    titleKo: "설교 마무리 축복",
    english: "ขอให้ความรักของพระเจ้าเป็นกำลังใจให้พี่น้องทุกคนในสัปดาห์นี้นะครับ",
    pronunciation:
      "Khǎw hâi khwaam-rák khǎwng Phrá-châo pen gam-lang-jai hâi phîi-náwng thúk-khon nai sàp-daa níi ná khráp.",
    korean: "하나님의 사랑이 이번 한 주 동안 모든 성도님들의 큰 힘이 되기를 축복합니다.",
    blankWord: "พี่น้อง",
    fieldContextKo: "태국 교회 예배 설교 마무리 인사",
    phoneticStressTipKo: "태국 교회에서 성도들을 ‘พี่น้อง(phîi-náwng, 형제자매님)’으로 부르면 친밀하고 따뜻합니다.",
  },
];

const JA_PHRASES: MinistryPhrase[] = [
  {
    id: "ja-conv-1",
    language: "ja",
    domain: "conversation",
    level: "short_term",
    titleKo: "정중한 첫인사와 환대",
    english: "お会いできて本当に嬉しいです。今日は来てくださってありがとうございます。",
    pronunciation:
      "お 会[あ]いできて 本当[ほんとう]に 嬉[うれ]しいです。 今日[きょう]は 来[き]てくださってありがとうございます。",
    korean: "만나 뵙게 되어 정말 기쁩니다. 오늘 와 주셔서 감사합니다.",
    blankWord: "嬉しい",
    fieldContextKo: "일본 현지 교회 방문객이나 이웃을 정중히 맞이할 때",
    phoneticStressTipKo: "‘来てくださって(키테 쿠다삿테)’는 상대의 방문을 높여 감사하는 자연스러운 경어 표현입니다.",
  },
  {
    id: "ja-conv-2",
    language: "ja",
    domain: "conversation",
    level: "youth",
    titleKo: "따뜻한 안부와 배려",
    english: "最近お忙しいですか？どうかお体を大切になさってくださいね。",
    pronunciation:
      "最近[さいきん]お 忙[いそが]しいですか？どうかお 体[からだ]を 大切[たいせつ]になさってくださいね。",
    korean: "요즘 많이 바쁘신가요? 부디 건강 잘 챙기세요.",
    blankWord: "大切",
    fieldContextKo: "일본인 친구나 성도에게 세심한 배려를 전할 때",
    phoneticStressTipKo: "문장 끝 ‘くださいね’를 부드럽게 내려 주면 따뜻한 배려가 잘 느껴집니다.",
  },
  {
    id: "ja-evang-1",
    language: "ja",
    domain: "evangelism",
    level: "short_term",
    titleKo: "있는 모습 그대로의 사랑",
    english: "神さまはあなたのことをかけがえのない大切な存在として愛しておられます。",
    pronunciation:
      "神[かみ]さまはあなたのことをかけがえのない 大切[たいせつ]な 存在[そんざい]として 愛[あい]しておられます。",
    korean: "하나님은 당신을 무엇과도 바꿀 수 없는 소중한 존재로 사랑하고 계십니다.",
    blankWord: "大切な存在",
    fieldContextKo: "일본어 복음 나눔에서 개인의 존귀함과 사랑을 전할 때",
    phoneticStressTipKo: "‘かけがえのない(무엇과도 바꿀 수 없는)’를 천천히 또렷하게 발음하면 진심이 잘 전해집니다.",
    scriptureRef: "이사야 43:4",
  },
  {
    id: "ja-evang-2",
    language: "ja",
    domain: "evangelism",
    level: "youth",
    titleKo: "예수님이 주시는 참된 쉼",
    english: "イエスさまは、疲れた心を優しく休ませてくださるお方です。",
    pronunciation:
      "イエスさまは、 疲[つか]れた 心[こころ]を 優[やさ]しく 休[やす]ませてくださるお 方[かた]です。",
    korean: "예수님은 지친 마음을 따뜻하게 쉬게 해 주시는 분이세요.",
    blankWord: "休ませて",
    fieldContextKo: "일상에 지친 일본인 친구에게 예수님을 소개할 때",
    phoneticStressTipKo: "‘お方(오카타)’는 예수님을 경건하고 따뜻하게 지칭할 때 일본 교회에서 자주 쓰는 표현입니다.",
    scriptureRef: "마태복음 11:28",
  },
  {
    id: "ja-pray-1",
    language: "ja",
    domain: "prayer",
    level: "short_term",
    titleKo: "이웃을 위한 축복 기도",
    english: "愛する天のお父さま、この方の毎日を平安と喜びで満たしてください。アーメン。",
    pronunciation:
      "愛[あい]する 天[てん]のお 父[とう]さま、この 方[かた]の 毎日[まいにち]を 平安[へいあん]と 喜[よろこ]びで 満[み]たしてください。アーメン。",
    korean: "사랑하는 하늘 아버지, 이분의 매일을 평안과 기쁨으로 채워 주소서. 아멘.",
    blankWord: "平安",
    fieldContextKo: "일본인 이웃이나 성도를 위해 짧게 중보기도할 때",
    phoneticStressTipKo: "일본어 기도에서는 ‘天のお父さま(하늘 아버지)’로 부드럽게 시작하면 친근하고 경건합니다.",
  },
  {
    id: "ja-pray-2",
    language: "ja",
    domain: "prayer",
    level: "pastor",
    titleKo: "인도하심을 구하는 기도",
    english: "主よ、今日も私たちがあなたの愛を静かに証しできるようにお導きください。",
    pronunciation:
      "主[しゅ]よ、 今日[きょう]も 私[わたし]たちがあなたの 愛[あい]を 静[しず]かに 証[あか]しできるようにお 導[みちび]きください。",
    korean: "주님, 오늘도 우리가 주님의 사랑을 조용히 증언할 수 있도록 인도해 주소서.",
    blankWord: "導き",
    fieldContextKo: "선교팀 아침 기도회나 예배 시작 기도",
    phoneticStressTipKo: "‘証し(아카시, 간증/증언)’와 ‘お導き(오미치비키, 인도하심)’를 차분히 이어서 발음하세요.",
  },
  {
    id: "ja-bible-1",
    language: "ja",
    domain: "bible_study",
    level: "youth",
    titleKo: "성경공부 나눔 질문",
    english: "今日読んだ箇所の中で、特に心に残った言葉はありますか？",
    pronunciation:
      "今日[きょう] 読[よ]んだ 箇所[かしょ]の 中[なか]で、 特[とく]に 心[こころ]に 残[のこ]った 言葉[ことば]はありますか？",
    korean: "오늘 읽은 본문 중에서 특히 마음에 남은 말씀이 있으신가요?",
    blankWord: "心に残った",
    fieldContextKo: "일본어 소그룹 성경공부에서 편안한 나눔을 이끌 때",
    phoneticStressTipKo: "‘心に残った(마음에 남은)’은 부담 없이 소감을 물을 때 가장 자연스러운 표현입니다.",
  },
  {
    id: "ja-bible-2",
    language: "ja",
    domain: "bible_study",
    level: "pastor",
    titleKo: "삶의 적용 나누기",
    english: "この一週間、この御言葉をどのように生活の中で生かしていきたいですか？",
    pronunciation:
      "この 一週間[いっしゅうかん]、この 御言葉[みことば]をどのように 生活[せいかつ]の 中[なか]で 生[い]かしていきたいですか？",
    korean: "이번 한 주 동안 이 말씀을 삶 속에서 어떻게 살아 내고 싶으신가요?",
    blankWord: "御言葉",
    fieldContextKo: "성경공부 적용 시간",
    phoneticStressTipKo: "‘御言葉(미코토바)’는 성경 말씀을 높여 부르는 일본 기독교 핵심 어휘입니다.",
  },
  {
    id: "ja-preach-1",
    language: "ja",
    domain: "preaching",
    level: "pastor",
    titleKo: "설교 핵심 선포 — 어둠 속의 빛",
    english: "どんなに暗い時であっても、キリストの光は決して消えることはありません。",
    pronunciation:
      "どんなに 暗[くら]い 時[とき]であっても、キリストの 光[ひかり]は 決[けっ]して 消[き]えることはありません。",
    korean: "아무리 어두운 때라 할지라도 그리스도의 빛은 결코 꺼지지 않습니다.",
    blankWord: "光",
    fieldContextKo: "주일 예배 설교에서 소망의 메시지를 선포할 때",
    phoneticStressTipKo: "‘決して(켓시테, 결코)’에서 살짝 호흡을 멈춘 뒤 힘 있게 이어 말하면 설교의 울림이 커집니다.",
    scriptureRef: "요한복음 1:5",
  },
  {
    id: "ja-preach-2",
    language: "ja",
    domain: "preaching",
    level: "pastor",
    titleKo: "설교 마무리 축복",
    english: "新しい一週間も、主の豊かな恵みと平安が皆さまの上にありますように。",
    pronunciation:
      "新[あたら]しい 一週間[いっしゅうかん]も、 主[しゅ]の 豊[ゆた]かな 恵[めぐ]みと 平安[へいあん]が 皆[みな]さまの 上[うえ]にありますように。",
    korean: "새로운 한 주에도 주님의 풍성한 은혜와 평안이 여러분 모두 위에 함께하시길 축복합니다.",
    blankWord: "恵み",
    fieldContextKo: "일본어 예배 설교를 은혜롭게 마무리할 때",
    phoneticStressTipKo: "‘恵みと平安(은혜와 평안)’을 부드럽고 또렷하게 발음하며 마무리하세요.",
  },
];

// ---------------------------------------------------------------------------
// 4. UNIFIED LANGUAGE-AWARE GETTERS
// ---------------------------------------------------------------------------

export function getScenariosByLanguage(
  language: StudyLanguage
): SimulationScenario[] {
  if (language === "zh") return ZH_SCENARIOS;
  if (language === "th") return TH_SCENARIOS;
  if (language === "ja") return JA_SCENARIOS;
  return SIMULATION_SCENARIOS;
}

export function getQAByLanguage(language: StudyLanguage): GospelQAItem[] {
  if (language === "zh") return ZH_QA;
  if (language === "th") return TH_QA;
  if (language === "ja") return JA_QA;
  return GOSPEL_QA_LIBRARY;
}

export function getPhrasesByLanguage(
  language: StudyLanguage
): MinistryPhrase[] {
  if (language === "zh") return ZH_PHRASES;
  if (language === "th") return TH_PHRASES;
  if (language === "ja") return JA_PHRASES;
  return MINISTRY_PHRASES;
}

export function getAllQAAllLanguages(): GospelQAItem[] {
  return [...GOSPEL_QA_LIBRARY, ...ZH_QA, ...TH_QA, ...JA_QA];
}

export function getAllPhrasesAllLanguages(): MinistryPhrase[] {
  return [...MINISTRY_PHRASES, ...ZH_PHRASES, ...TH_PHRASES, ...JA_PHRASES];
}
