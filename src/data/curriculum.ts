import type {
  GospelQAItem,
  MinistryDomain,
  MinistryPhrase,
  QACategory,
  RoleLevel,
  SimulationScenario,
} from "../types";

export const DOMAIN_META: Record<
  MinistryDomain,
  { labelKo: string; labelEn: string; descriptionKo: string }
> = {
  conversation: {
    labelKo: "기본 회화",
    labelEn: "Conversation",
    descriptionKo: "현지인과의 첫인사, 호스트 가정 교제, 사역 소개와 따뜻한 일상 대화",
  },
  evangelism: {
    labelKo: "전도·복음",
    labelEn: "Evangelism",
    descriptionKo: "자연스러운 간증 나눔, 복음의 핵심 전달, 진심 어린 신앙 대화 초대",
  },
  prayer: {
    labelKo: "기도",
    labelEn: "Prayer",
    descriptionKo: "현장 중보기도, 식사·모임 대표기도, 위로와 축복, 영접기도 인도",
  },
  bible_study: {
    labelKo: "성경공부",
    labelEn: "Bible Study",
    descriptionKo: "소그룹 본문 관찰·해석·적용 질문과 성경 개념의 쉬운 영어 설명",
  },
  preaching: {
    labelKo: "설교",
    labelEn: "Preaching",
    descriptionKo: "설교 도입과 공감, 본문 선포, 메시지 전환, 결단 초청과 축도",
  },
};

export const LEVEL_META: Record<RoleLevel, { labelKo: string; audienceKo: string }> = {
  short_term: { labelKo: "초급 · 단기선교", audienceKo: "단기선교 성도·첫 방문자" },
  youth: { labelKo: "중급 · 청년·리더", audienceKo: "청년·소그룹 인도자" },
  pastor: { labelKo: "심화 · 목회자·선교사", audienceKo: "목회자·장기 선교사" },
};

export const QA_CATEGORY_META: Record<QACategory, { labelKo: string }> = {
  hard_questions: { labelKo: "신앙의 난제·변증" },
  gospel_core: { labelKo: "복음의 핵심" },
  invitation: { labelKo: "간증과 초대" },
  prayer_care: { labelKo: "기도와 위로" },
  bible_study: { labelKo: "성경공부 질문" },
};

export const EDITORIAL_IMAGES = {
  campusCoffee: "/src/assets/images/scene_campus_coffee_1796286345797.jpg",
  bibleStudy: "/src/assets/images/scene_bible_study_1796286346535.jpg",
  sermonSanctuary: "/src/assets/images/scene_sermon_sanctuary_1796286346376.jpg",
};

export const SIMULATION_SCENARIOS: SimulationScenario[] = [
  {
    id: "sim-campus-suffering",
    title: "캠퍼스 카페: 고통과 선하신 하나님",
    subtitleKo: "세상의 아픔을 보며 하나님을 의심하는 대학생과의 진솔한 대화",
    domain: "evangelism",
    level: "youth",
    levelLabelKo: "중급 · 청년·리더",
    locationKo: "대학 캠퍼스 커피숍",
    personaName: "Ethan",
    personaRole: "심리학과 대학생 (22세)",
    personaBackground:
      "Friendly and thoughtful university student who grew up non-religious. He recently went through his grandmother's illness and genuinely struggles with how a good God could allow innocent people to suffer. He dislikes cliché answers but responds warmly to honesty and empathy.",
    voiceName: "Puck",
    voiceStyle: "Thoughtful, candid young American university student, warm but genuinely questioning",
    missionGoal:
      "상투적인 변명 대신 에단의 아픔에 먼저 깊이 공감하고, 고통 한가운데 직접 찾아오신 예수님의 십자가 사랑을 따뜻하게 나누세요.",
    openingEn:
      "Honestly, I respect that faith means a lot to you, and I'm glad it gives you peace. But when I look at all the pain in the world—even what my own family went through this year—I just can't see how a loving God could let that happen.",
    openingKo:
      "솔직히 신앙이 당신에게 큰 의미가 있고 평안을 준다는 건 존중해요. 하지만 세상의 수많은 고통들, 심지어 올해 우리 가족이 겪은 일만 봐도 사랑이 많다는 하나님이 어떻게 그걸 그냥 두실 수 있는지 이해가 안 돼요.",
    initialMoodKo: "솔직하게 고민을 털어놓음",
    initialHints: [
      {
        strategyKo: "먼저 깊이 공감하기",
        english:
          "Thank you for being so honest with me, Ethan. I'm really sorry your family had to go through that—that's one of the hardest questions in life, even for Christians.",
        korean: "솔직하게 나눠줘서 고마워요, 에단. 가족분들이 그런 일을 겪으셨다니 정말 마음이 아프네요. 그건 크리스천에게도 삶에서 가장 어려운 질문 중 하나예요.",
      },
      {
        strategyKo: "함께 아파하시는 예수님 나누기",
        english:
          "What drew me to Jesus isn't easy answers, but that God didn't stay distant from our pain—He stepped right into our suffering on the cross.",
        korean: "제가 예수님께 이끌린 이유는 쉬운 해답 때문이 아니라, 하나님이 우리 고통에서 멀리 떨어져 계시지 않고 십자가에서 직접 그 아픔 속으로 들어오셨기 때문이에요.",
      },
    ],
    imageUrl: EDITORIAL_IMAGES.campusCoffee,
  },
  {
    id: "sim-spiritual-not-religious",
    title: "이웃과의 대화: '영적이지만 종교는 싫어요'",
    subtitleKo: "제도적 종교에 피로감을 느끼는 현지 이웃에게 복음의 관계적 본질 전하기",
    domain: "evangelism",
    level: "short_term",
    levelLabelKo: "초급 · 단기선교",
    locationKo: "동네 공원 벤치 / 카페",
    personaName: "Maya",
    personaRole: "그래픽 디자이너 (29세)",
    personaBackground:
      "Warm, open-minded young professional who believes there might be something bigger out there, but associates organized religion with rules, judgment, and hypocrisy. She appreciates authentic friendship and simple, non-pushy conversation.",
    voiceName: "Kore",
    voiceStyle: "Relaxed, friendly, articulate young woman speaking naturally over coffee",
    missionGoal:
      "종교적 규칙과 예수님과의 인격적 관계의 차이를 부담스럽지 않은 일상 영어로 설명하고, 마야의 이야기에 귀 기울여 보세요.",
    openingEn:
      "Oh, you're visiting with a church team from Korea? That's cool, everyone on your team has been super kind. For me though, I guess I'm more spiritual than religious—church always felt like a long list of rules and judgment.",
    openingKo:
      "아, 한국 교회 팀으로 오신 거예요? 멋지네요, 팀원분들이 다 너무 친절하시던데요. 다만 저는 종교적이라기보다 영적인 편에 가까워요. 교회는 늘 지켜야 할 규칙과 판단이 많은 곳처럼 느껴졌거든요.",
    initialMoodKo: "우호적이지만 경계심이 조금 있음",
    initialHints: [
      {
        strategyKo: "고정관념에 공감하며 긴장 풀기",
        english:
          "I totally get why you feel that way. Honestly, if Christianity were just about rules and judging people, I wouldn't want it either.",
        korean: "왜 그렇게 느끼시는지 충분히 이해해요. 솔직히 기독교가 그저 규칙과 판단에 관한 거라면 저도 원치 않았을 거예요.",
      },
      {
        strategyKo: "규칙이 아닌 '관계'로서의 복음 소개",
        english:
          "For me, following Jesus isn't about checking off religious boxes—it's about experiencing grace and a real relationship with God.",
        korean: "저에게 예수님을 따르는 건 종교적 항목을 채우는 게 아니라, 은혜와 하나님과의 실제적인 관계를 경험하는 거예요.",
      },
    ],
    imageUrl: EDITORIAL_IMAGES.campusCoffee,
  },
  {
    id: "sim-short-term-prayer",
    title: "단기선교 현장: 지친 현지인에게 기도 제안하기",
    subtitleKo: "일상 대화 중 어려움을 나누는 현지 상인에게 자연스럽게 축복기도 제안하고 기도하기",
    domain: "prayer",
    level: "short_term",
    levelLabelKo: "초급 · 단기선교",
    locationKo: "지역 커뮤니티 거리 상점",
    personaName: "David",
    personaRole: "동네 베이커리 운영자 (45세)",
    personaBackground:
      "Hardworking local bakery owner who is exhausted because business has been slow and his teenage son has been struggling at school. He is polite and touched when someone genuinely cares without rushing.",
    voiceName: "Charon",
    voiceStyle: "Warm, slightly weary middle-aged man with a gentle, down-to-earth tone",
    missionGoal:
      "데이비드의 노고를 따뜻하게 격려하고, 부담을 주지 않으면서 '지금 잠깐 기도해 드려도 될까요?'라고 물은 뒤 짧고 진심 어린 영어 기도를 올려드리세요.",
    openingEn:
      "Thanks for stopping by again, you guys really brighten up the street. To be honest, it's been a pretty heavy week—sales are down and my son's been having a rough time at school, so I'm just running on empty.",
    openingKo:
      "또 들러줘서 고마워요, 여러분 덕분에 거리가 정말 밝아지네요. 솔직히 이번 주는 꽤 무거운 한 주였어요. 매출도 줄고 아들도 학교에서 힘든 시간을 보내고 있어서 기운이 다 빠졌네요.",
    initialMoodKo: "지쳐 있지만 대화를 반가워함",
    initialHints: [
      {
        strategyKo: "위로하며 기도 허락 구하기",
        english:
          "I'm so sorry to hear you're carrying so much right now, David. Would it be okay if I said a quick prayer for you and your son right here?",
        korean: "지금 그렇게 무거운 짐을 지고 계시다니 정말 마음이 쓰이네요, 데이비드. 괜찮으시다면 지금 여기서 데이비드와 아드님을 위해 짧게 기도해 드려도 될까요?",
      },
      {
        strategyKo: "짧고 따뜻한 현장 축복기도",
        english:
          "Lord, thank You for David's kind heart. Please bring fresh strength to him today, bless his shop, and surround his son with peace and good friends. In Jesus' name, amen.",
        korean: "주님, 데이비드의 따뜻한 마음에 감사드립니다. 오늘 그에게 새 힘을 주시고, 가게를 축복하시며, 아드님에게 평안과 좋은 친구들을 보내주소서. 예수님의 이름으로 기도합니다. 아멘.",
      },
    ],
    imageUrl: EDITORIAL_IMAGES.campusCoffee,
  },
  {
    id: "sim-exclusivity",
    title: "직장·캠퍼스: '왜 예수님만 유일한 길인가요?'",
    subtitleKo: "다원주의적 가치관을 가진 동료에게 존중하는 태도로 예수님의 유일성 설명하기",
    domain: "evangelism",
    level: "pastor",
    levelLabelKo: "심화 · 목회자·선교사",
    locationKo: "소그룹 모임 후 티타임",
    personaName: "Hannah",
    personaRole: "교육학 대학원생 (31세)",
    personaBackground:
      "Intelligent, respectful graduate student who values diversity and inclusion. She finds the Christian claim that Jesus is the only way to God uncomfortable and asks honestly how Christians reconcile that with loving people of other backgrounds.",
    voiceName: "Zephyr",
    voiceStyle: "Clear, intelligent, respectful woman asking an honest philosophical question",
    missionGoal:
      "배타적 우월감이 아닌 '누구에게나 열린 하나님의 초대'라는 관점에서 예수님의 유일성을 겸손하고 명확한 영어로 설명해 보세요.",
    openingEn:
      "I really enjoy talking with you, and I can tell your faith makes you genuinely care about people. The one part I stumble over is when Christians say Jesus is the only way—doesn't that feel a bit exclusive toward sincere people in other religions?",
    openingKo:
      "당신과 대화하는 게 정말 즐겁고, 신앙이 사람들을 진심으로 아끼게 만든다는 게 느껴져요. 다만 한 가지 걸리는 건 기독교인들이 예수님만이 유일한 길이라고 말하는 부분이에요. 다른 종교의 진실한 사람들에게 너무 배타적으로 느껴지지 않나요?",
    initialMoodKo: "존중하면서도 핵심 질문을 던짐",
    initialHints: [
      {
        strategyKo: "질문의 타당성 인정하기",
        english:
          "That's a really fair question, Hannah. In our diverse world, any truth claim can sound exclusive at first glance.",
        korean: "정말 타당한 질문이에요, 해나. 이렇게 다양한 세상에서 어떤 진리 주장이든 처음엔 배타적으로 들릴 수 있죠.",
      },
      {
        strategyKo: "유일한 길이지만 모두에게 열린 초대",
        english:
          "What helps me is seeing that Jesus isn't a closed club for 'good people'—He's an open door for everyone, regardless of background, because He paid the price we couldn't pay.",
        korean: "저에게 도움이 되는 건, 예수님은 '선한 사람들'만의 닫힌 클럽이 아니라 우리가 치를 수 없는 값을 대신 치르심으로써 배경과 상관없이 모두에게 열어두신 문이라는 점이에요.",
      },
    ],
    imageUrl: EDITORIAL_IMAGES.bibleStudy,
  },
  {
    id: "sim-bible-study-grace",
    title: "소그룹 성경공부: 선행과 은혜의 차이",
    subtitleKo: "성경공부 첫 참석자가 '착하게 살면 충분하지 않나요?'라고 물을 때 인도하기",
    domain: "bible_study",
    level: "youth",
    levelLabelKo: "중급 · 청년·리더",
    locationKo: "가정 소그룹 성경공부",
    personaName: "Noah",
    personaRole: "소프트웨어 엔지니어 (26세)",
    personaBackground:
      "Curious first-time visitor to a neighborhood Bible study. He just read Ephesians 2:8-9 and wonders why being a decent, moral person isn't enough for God, and whether 'grace' means our actions don't matter.",
    voiceName: "Fenrir",
    voiceStyle: "Curious, analytical, friendly young man participating in a casual living-room study",
    missionGoal:
      "에베소서 2장 8-9절의 맥락에서 '구원은 선물(은혜)'이며 선행은 구원의 조건이 아니라 사랑에 대한 기쁜 반응임을 자연스럽게 이끌어 보세요.",
    openingEn:
      "So looking at this passage in Ephesians, it says we're saved by grace, not by works. I guess I'm wondering—if I try to be a good person and treat others kindly, why isn't that enough? And if it's all grace, do our actions even matter?",
    openingKo:
      "방금 읽은 에베소서 본문을 보면 행위가 아니라 은혜로 구원받는다고 하잖아요. 궁금한 게, 제가 선한 사람이 되려고 노력하고 남에게 친절하게 대하면 왜 그걸로 충분하지 않은 걸까요? 또 전부 은혜라면 우리 행동은 아예 중요하지 않은 건가요?",
    initialMoodKo: "본문에 진지한 호기심을 보임",
    initialHints: [
      {
        strategyKo: "좋은 질문을 칭찬하며 핵심 짚기",
        english:
          "Noah, that's such a great observation—you actually went straight to the heart of the gospel.",
        korean: "노아, 정말 훌륭한 관찰이에요. 방금 복음의 가장 핵심을 정확히 짚으셨어요.",
      },
      {
        strategyKo: "구원의 조건 vs 구원의 열매 설명",
        english:
          "Our good works do matter deeply, just not as a payment to earn God's love—they're our grateful response once we realize we're already loved.",
        korean: "우리의 선행은 정말 중요해요. 다만 하나님의 사랑을 얻기 위한 대가가 아니라, 우리가 이미 사랑받고 있다는 걸 깨달은 뒤에 나오는 감사한 반응인 거죠.",
      },
    ],
    imageUrl: EDITORIAL_IMAGES.bibleStudy,
  },
  {
    id: "sim-pastoral-comfort",
    title: "목회 심방: 상실감 속의 성도 위로와 말씀 나눔",
    subtitleKo: "하나님이 멀게 느껴진다는 현지 성도의 아픔을 경청하고 말씀과 기도로 세워주기",
    domain: "preaching",
    level: "pastor",
    levelLabelKo: "심화 · 목회자·선교사",
    locationKo: "현지 교회 상담실 / 예배당",
    personaName: "Claire",
    personaRole: "현지 교회 성도 (38세)",
    personaBackground:
      "Faithful church member going through a season of grief and spiritual dryness after losing her father. She feels guilty that she can't pray well lately and fears God is disappointed in her.",
    voiceName: "Kore",
    voiceStyle: "Soft-spoken, sincere, emotionally vulnerable woman speaking gently",
    missionGoal:
      "죄책감을 덜어주고 시편의 탄식처럼 솔직한 마음을 하나님께 가져가도 괜찮다는 목회적 위로와 성경 말씀을 전하세요.",
    openingEn:
      "Pastor, thank you for making time to talk. Ever since my dad passed away, I've felt so numb when I try to pray. I know I'm supposed to trust God, so I feel guilty that He feels so far away right now.",
    openingKo:
      "목사님, 시간 내주셔서 감사해요. 아버지가 돌아가신 뒤로 기도하려고 해도 마음이 너무 무감각해요. 하나님을 신뢰해야 한다는 걸 아는데, 지금 하나님이 너무 멀게 느껴져서 죄책감이 들어요.",
    initialMoodKo: "마음이 무겁고 위로를 구함",
    initialHints: [
      {
        strategyKo: "죄책감 덜어주는 목회적 위로",
        english:
          "Claire, please hear this first: God is not disappointed in your tears or your numbness. Grief is not a lack of faith.",
        korean: "클레어, 먼저 이 말씀을 꼭 들으셨으면 해요. 하나님은 당신의 눈물이나 무감각함에 실망하지 않으세요. 슬픔은 믿음이 없는 게 아닙니다.",
      },
      {
        strategyKo: "시편 34:18 말씀으로 소망 전하기",
        english:
          "Psalm 34 reminds us that the Lord is close to the brokenhearted—even when our feelings haven't caught up yet, His presence hasn't left you.",
        korean: "시편 34편은 주님께서 마음이 상한 자에게 가까이 계신다고 상기시켜 줍니다. 우리 감정이 아직 따라오지 못할 때도 주님의 임재는 당신을 떠나지 않으셨어요.",
      },
    ],
    imageUrl: EDITORIAL_IMAGES.sermonSanctuary,
  },
];

export const GOSPEL_QA_LIBRARY: GospelQAItem[] = [
  {
    id: "qa-suffering",
    category: "hard_questions",
    categoryLabelKo: "신앙의 난제·변증",
    level: "youth",
    levelLabelKo: "중급 · 청년·리더",
    questionEn: "If God is truly loving and powerful, why is there so much suffering in the world?",
    questionKo: "하나님이 정말 사랑이 많고 전능하시다면, 왜 세상에 이렇게 고통이 많은가요?",
    situationKo: "캠퍼스나 일상에서 가장 자주 마주치는 변증 질문. 논리적 반박보다 '공감 → 십자가 → 소망' 순서가 중요합니다.",
    steps: {
      empathize: {
        labelKo: "1단계 · 공감하기",
        english:
          "That is honestly the deepest and hardest question any of us can ask, and I don't think there's a shallow, easy answer to real pain.",
        korean: "그건 우리 누구에게나 가장 깊고 어려운 질문이에요. 실제 고통 앞에 가볍고 쉬운 답은 없다고 생각해요.",
      },
      shareTruth: {
        labelKo: "2단계 · 복음 나누기",
        english:
          "What gives me hope is that in Jesus, God didn't stay above our suffering—He entered into it, wept with us, and suffered on the cross to ultimately defeat evil and restore all things.",
        korean: "저에게 소망을 주는 건, 예수님 안에서 하나님이 고통 위에 멀찍이 계시지 않고 직접 그 안으로 들어오셔서 우리와 함께 우시고, 마침내 악을 이기고 모든 것을 회복하기 위해 십자가를 지셨다는 사실이에요.",
      },
      inviteQuestion: {
        labelKo: "3단계 · 대화 이어가기",
        english:
          "Has something happened recently that made this question feel especially personal for you?",
        korean: "혹시 최근에 이 질문이 특히 개인적으로 다가왔던 일이 있으셨나요?",
      },
    },
    fullNaturalResponseEn:
      "That is honestly the deepest and hardest question any of us can ask, and I don't think there's a shallow answer to real pain. What gives me hope is that in Jesus, God didn't stay distant from our suffering—He stepped right into it and suffered on the cross so He could one day make everything right. Has something happened recently that made this question feel especially close to home?",
    avoidLiteralNoteKo:
      "'Everything happens for a reason(모든 일엔 뜻이 있어요)'이나 'Because of human sin(인간의 죄 때문이에요)'처럼 단정적으로 바로 답하면 영어권 청자에게는 차갑고 공감 없는 태도로 들릴 수 있습니다. 먼저 고통의 무게를 인정하는 표현을 쓰세요.",
    scriptureRef: "요한복음 11:35 · 요한계시록 21:4",
    keyExpressions: [
      { phrase: "no shallow answer to real pain", meaningKo: "실제 고통 앞에 가벼운 답은 없다" },
      { phrase: "stepped right into our suffering", meaningKo: "우리의 고통 한가운데로 직접 들어오셨다" },
      { phrase: "close to home", meaningKo: "개인적으로 깊게 와닿는" },
    ],
  },
  {
    id: "qa-spiritual-not-religious",
    category: "gospel_core",
    categoryLabelKo: "복음의 핵심",
    level: "short_term",
    levelLabelKo: "초급 · 단기선교",
    questionEn: "I consider myself spiritual, not really religious.",
    questionKo: "저는 종교적이라기보다 영적인 사람이라고 생각해요.",
    situationKo: "북미·유럽·호주 청년들에게 가장 흔한 반응입니다. '종교(행위)'와 '복음(은혜와 관계)'의 차이를 부드럽게 구분해 주세요.",
    steps: {
      empathize: {
        labelKo: "1단계 · 공감하기",
        english:
          "I hear that a lot, and I completely understand why 'religion' can sound rigid or exhausting.",
        korean: "그런 말씀을 정말 자주 들어요. '종교'라는 말이 왜 딱딱하고 피곤하게 들리는지 완전히 이해해요.",
      },
      shareTruth: {
        labelKo: "2단계 · 복음 나누기",
        english:
          "In fact, Jesus Himself often pushed back against empty religious rules. At its core, the gospel isn't about earning God's approval through rituals—it's about knowing God personally through His grace.",
        korean: "사실 예수님께서도 껍데기뿐인 종교적 규칙에 자주 맞서셨어요. 복음의 핵심은 의식을 통해 하나님의 인정을 따내는 게 아니라, 그분의 은혜로 하나님을 인격적으로 아는 거예요.",
      },
      inviteQuestion: {
        labelKo: "3단계 · 대화 이어가기",
        english:
          "When you say you're spiritual, what does that look like in your everyday life?",
        korean: "영적인 편이라고 하셨는데, 일상에서는 어떤 모습으로 느끼시나요?",
      },
    },
    fullNaturalResponseEn:
      "I hear that a lot, and I completely understand why 'religion' can sound rigid or exhausting. Actually, Jesus Himself often challenged empty religious rules. At its heart, the gospel isn't about earning God's approval—it's about experiencing a real, grace-filled relationship with Him. When you say you're spiritual, what does that look like for you?",
    avoidLiteralNoteKo:
      "한국어 '종교가 아니라 복음입니다'를 'Christianity is not a religion'이라고만 단언하면 상대방은 말장난처럼 느낄 수 있습니다. 'empty rules vs. real relationship'처럼 구체적 대비를 써 주세요.",
    scriptureRef: "마태복음 11:28-30",
    keyExpressions: [
      { phrase: "pushed back against empty rules", meaningKo: "공허한 규칙에 맞서셨다" },
      { phrase: "earning God's approval", meaningKo: "하나님의 인정을 노력으로 따내는 것" },
      { phrase: "what does that look like for you?", meaningKo: "당신에게는 그게 어떤 모습인가요?" },
    ],
  },
  {
    id: "qa-only-way",
    category: "hard_questions",
    categoryLabelKo: "신앙의 난제·변증",
    level: "pastor",
    levelLabelKo: "심화 · 목회자·선교사",
    questionEn: "Isn't it narrow-minded to claim that Jesus is the only way to God?",
    questionKo: "예수님만이 하나님께 가는 유일한 길이라고 주장하는 건 너무 편협하지 않나요?",
    situationKo: "다문화·다원주의 영어권 사회에서 복음의 유일성을 겸손하게 변증해야 할 때.",
    steps: {
      empathize: {
        labelKo: "1단계 · 공감하기",
        english:
          "I really appreciate how much you value respecting people from all backgrounds—and honestly, Christians should be the first people to love and respect everyone.",
        korean: "모든 배경의 사람들을 존중하려는 마음이 정말 귀하게 느껴져요. 솔직히 크리스천이야말로 모든 사람을 가장 먼저 사랑하고 존중해야 한다고 믿어요.",
      },
      shareTruth: {
        labelKo: "2단계 · 복음 나누기",
        english:
          "When Jesus said He is 'the way,' it wasn't a statement of superiority—it was an act of rescue. Every person, regardless of culture or past, is invited through the same wide-open door of His grace.",
        korean: "예수님이 자신을 '길'이라고 하신 건 우월감의 표현이 아니라 구원의 행동이었어요. 문화나 과거에 상관없이 모든 사람이 그분의 은혜라는 활짝 열린 문으로 초대받고 있습니다.",
      },
      inviteQuestion: {
        labelKo: "3단계 · 대화 이어가기",
        english:
          "Have you ever had a chance to read what Jesus actually said about Himself in the Gospels?",
        korean: "혹시 복음서에서 예수님이 자신에 대해 실제로 어떻게 말씀하셨는지 읽어보신 적이 있나요?",
      },
    },
    fullNaturalResponseEn:
      "I really appreciate how much you value respecting everyone, and I believe Christians should lead the way in doing that. When Jesus said He is the way, it wasn't about exclusion or superiority—it was an act of rescue. He opened one wide door of grace that welcomes people from every nation and background. Have you ever had a chance to read His words in the Gospels yourself?",
    avoidLiteralNoteKo:
      "'Other religions are wrong(다른 종교는 틀렸어요)'처럼 공격적으로 시작하면 대화가 닫힙니다. 예수님의 '구원하심(rescue)'과 '모든 민족을 향한 열린 초대(open invitation)'에 초점을 맞추세요.",
    scriptureRef: "요한복음 14:6 · 사도행전 4:12",
    keyExpressions: [
      { phrase: "not a statement of superiority", meaningKo: "우월감의 선언이 아니다" },
      { phrase: "an act of rescue", meaningKo: "구원의 행동" },
      { phrase: "wide-open door of grace", meaningKo: "활짝 열린 은혜의 문" },
    ],
  },
  {
    id: "qa-good-person",
    category: "gospel_core",
    categoryLabelKo: "복음의 핵심",
    level: "short_term",
    levelLabelKo: "초급 · 단기선교",
    questionEn: "I try to be a good person and not hurt anyone. Isn't that enough?",
    questionKo: "남에게 해 끼치지 않고 착하게 살려고 노력하는데, 그걸로 충분하지 않나요?",
    situationKo: "전도 대화나 성경공부에서 '선행 구원관'을 가진 분에게 은혜의 복음을 쉽게 설명할 때.",
    steps: {
      empathize: {
        labelKo: "1단계 · 공감하기",
        english:
          "Trying to live kindly and care about others really matters—the world definitely needs more people like that.",
        korean: "친절하게 살고 남을 배려하려 노력하는 건 정말 중요하죠. 세상엔 그런 분들이 꼭 더 필요해요.",
      },
      shareTruth: {
        labelKo: "2단계 · 복음 나누기",
        english:
          "The surprise of the Bible is that God isn't grading us on a curve to see if we score high enough. Because none of us can erase our own flaws, Jesus came to offer forgiveness as a free gift, not a paycheck we have to earn.",
        korean: "성경의 놀라운 점은 하나님이 우리에게 점수를 매겨 합격 여부를 보시는 분이 아니라는 거예요. 우리 중 누구도 스스로의 흠을 지울 수 없기에, 예수님은 벌어야 하는 월급이 아니라 거저 주시는 선물로 용서를 주러 오셨어요.",
      },
      inviteQuestion: {
        labelKo: "3단계 · 대화 이어가기",
        english:
          "How would it feel to know your worth wasn't measured by how well you performed?",
        korean: "자신의 가치가 얼마나 잘 해냈느냐로 평가받지 않는다는 걸 안다면 어떤 기분이 들 것 같으세요?",
      },
    },
    fullNaturalResponseEn:
      "Trying to live kindly really matters, and the world needs more of that. What surprised me about the Bible is that God isn't grading us on a test to see if we're good enough. Instead, Jesus offers forgiveness and a fresh start as a free gift—not a paycheck we have to earn. How would it feel if your worth didn't depend on performing perfectly?",
    avoidLiteralNoteKo:
      "'You are a sinner and will go to hell' 같은 직설적 정죄 대신 'not a paycheck we earn, but a gift we receive(벌어야 하는 대가가 아니라 받는 선물)' 비유가 영어권 청자에게 훨씬 깊이 와닿습니다.",
    scriptureRef: "에베소서 2:8-9 · 로마서 6:23",
    keyExpressions: [
      { phrase: "grading us on a curve", meaningKo: "상대평가로 점수를 매기다" },
      { phrase: "a free gift, not a paycheck", meaningKo: "벌어야 하는 월급이 아닌 거저 주시는 선물" },
      { phrase: "a fresh start", meaningKo: "새로운 시작" },
    ],
  },
  {
    id: "qa-bible-reliable",
    category: "bible_study",
    categoryLabelKo: "성경공부 질문",
    level: "youth",
    levelLabelKo: "중급 · 청년·리더",
    questionEn: "How can we trust the Bible if it was written thousands of years ago by humans?",
    questionKo: "성경은 수천 년 전에 사람들이 쓴 책인데 어떻게 신뢰할 수 있나요?",
    situationKo: "성경공부 초반이나 캠퍼스 대화에서 성경의 역사성과 영감을 질문받았을 때.",
    steps: {
      empathize: {
        labelKo: "1단계 · 공감하기",
        english:
          "It's completely healthy to ask that—we shouldn't check our brains at the door when it comes to faith.",
        korean: "그런 질문을 하는 건 정말 건강한 일이에요. 신앙을 가질 때 이성을 내려놓아야 하는 건 아니니까요.",
      },
      shareTruth: {
        labelKo: "2단계 · 복음 나누기",
        english:
          "Actually, the Gospels are among the best-preserved ancient eyewitness accounts in history. Even more striking is that 40 different authors across 1,500 years tell one unified story pointing to Jesus.",
        korean: "실제로 복음서는 역사상 가장 잘 보존된 고대 목격자 기록 중 하나예요. 더 놀라운 건 1,500년에 걸쳐 40명의 서로 다른 저자가 예수님을 가리키는 하나의 일관된 이야기를 전한다는 점입니다.",
      },
      inviteQuestion: {
        labelKo: "3단계 · 대화 이어가기",
        english:
          "If you're open to it, would you want to look at one short chapter of Mark together and see what you think?",
        korean: "괜찮으시다면 마가복음 짧은 한 장을 같이 읽어보고 직접 어떤 느낌이 드는지 나눠볼까요?",
      },
    },
    fullNaturalResponseEn:
      "It's really healthy to ask that—faith doesn't mean turning off your mind. Historically, the Gospels are remarkably well-preserved eyewitness accounts, and across 1,500 years, dozens of authors tell one unified story pointing to Jesus. If you're curious, would you ever want to read one short chapter of Mark together and share your honest thoughts?",
    avoidLiteralNoteKo:
      "'Because the Bible says it is true' 같은 순환 논법 대신, 'eyewitness accounts(목격자 기록)'와 '직접 읽어보자(read one chapter together)'는 열린 제안이 신뢰를 줍니다.",
    scriptureRef: "누가복음 1:1-4 · 디모데후서 3:16",
    keyExpressions: [
      { phrase: "check our brains at the door", meaningKo: "이성을 문밖에 두고 들어가다" },
      { phrase: "eyewitness accounts", meaningKo: "목격자들의 기록" },
      { phrase: "one unified story", meaningKo: "하나의 일관된 이야기" },
    ],
  },
  {
    id: "qa-why-mission",
    category: "invitation",
    categoryLabelKo: "간증과 초대",
    level: "short_term",
    levelLabelKo: "초급 · 단기선교",
    questionEn: "Why did your team travel all the way from Korea to be here?",
    questionKo: "왜 한국에서 여기까지 먼 길을 와서 이런 활동을 하시는 거예요?",
    situationKo: "단기선교 현장에서 현지인들이 가장 많이 묻는 질문. 사역의 동기를 사랑과 섬김으로 자연스럽게 전하세요.",
    steps: {
      empathize: {
        labelKo: "1단계 · 공감하기",
        english:
          "Haha, it definitely was a long flight! We're honestly just so glad to be here and meet people in your community.",
        korean: "하하, 정말 긴 비행이었어요! 여기 와서 이 지역 분들을 만나 뵙게 되어 진심으로 기뻐요.",
      },
      shareTruth: {
        labelKo: "2단계 · 복음 나누기",
        english:
          "We came simply because God's love has changed our lives, and we wanted to share that same love in practical ways—by serving, listening, and encouraging our neighbors here.",
        korean: "하나님의 사랑이 우리 삶을 바꿨기 때문에, 그 똑같은 사랑을 이곳 이웃들을 섬기고 경청하고 격려하는 실제적인 방식으로 나누고 싶어서 왔어요.",
      },
      inviteQuestion: {
        labelKo: "3단계 · 대화 이어가기",
        english:
          "Have you lived in this neighborhood for a long time? We'd love to hear what you love most about this city.",
        korean: "이 동네에 오래 사셨나요? 이 도시에서 가장 좋아하시는 점이 뭔지 듣고 싶어요.",
      },
    },
    fullNaturalResponseEn:
      "It was definitely a long flight, but we're so glad to be here! Simply put, God's love has made a real difference in our lives, and we came because we wanted to serve, listen, and share that kindness with people here. Have you lived in this neighborhood long?",
    avoidLiteralNoteKo:
      "'We came to do evangelism / mission work'라고 하면 상업적 홍보나 일방적 포교처럼 들릴 수 있습니다. 'serve, listen, and share God's love'가 훨씬 자연스럽고 따뜻합니다.",
    scriptureRef: "고린도후서 5:14",
    keyExpressions: [
      { phrase: "made a real difference in our lives", meaningKo: "우리 삶에 실제적인 변화를 가져왔다" },
      { phrase: "in practical ways", meaningKo: "실제적인 방식으로" },
      { phrase: "encourage our neighbors", meaningKo: "이웃을 격려하다" },
    ],
  },
  {
    id: "qa-too-many-mistakes",
    category: "prayer_care",
    categoryLabelKo: "기도와 위로",
    level: "youth",
    levelLabelKo: "중급 · 청년·리더",
    questionEn: "I feel like I've made too many mistakes for God to ever want me.",
    questionKo: "저는 실수를 너무 많이 해서 하나님이 저를 받아주실 것 같지 않아요.",
    situationKo: "과거의 상처나 죄책감으로 복음 앞에서 주저하는 현지인을 위로할 때.",
    steps: {
      empathize: {
        labelKo: "1단계 · 공감하기",
        english:
          "Thank you for trusting me enough to share that. Carrying regret like that is exhausting, and you don't have to pretend everything is fine.",
        korean: "저를 믿고 그런 이야기를 나눠주셔서 고마워요. 그런 후회를 안고 사는 건 정말 지치는 일이고, 괜찮은 척하지 않으셔도 돼요.",
      },
      shareTruth: {
        labelKo: "2단계 · 복음 나누기",
        english:
          "Here's the best news in the entire Bible: Jesus didn't come for people who have it all together. He came specifically for people who feel broken or far away—His grace is always bigger than our past.",
        korean: "성경 전체에서 가장 기쁜 소식은, 예수님이 완벽한 사람들을 위해 오신 게 아니라는 거예요. 상처받고 멀어졌다고 느끼는 바로 그런 사람들을 위해 오셨고, 그분의 은혜는 언제나 우리의 과거보다 큽니다.",
      },
      inviteQuestion: {
        labelKo: "3단계 · 대화 이어가기",
        english:
          "Would you like me to pray a simple prayer with you right now, asking God to let you feel His forgiveness and peace?",
        korean: "지금 잠깐 함께 기도하며 하나님의 용서와 평안을 느끼실 수 있도록 구해볼까요?",
      },
    },
    fullNaturalResponseEn:
      "Thank you for trusting me enough to say that. Carrying regret is exhausting. Here's the best news of the gospel: Jesus didn't come for people who have it all together—He came for people who feel broken or far away. His grace is always bigger than our past. Could I pray a simple prayer for peace with you right now?",
    avoidLiteralNoteKo:
      "'Don't worry, God forgives everything'처럼 너무 가볍게 넘기지 말고, 'have it all together(완벽히 해내는 사람들)'와 대비시켜 복음의 깊이를 전하세요.",
    scriptureRef: "마가복음 2:17 · 로마서 8:1",
    keyExpressions: [
      { phrase: "have it all together", meaningKo: "모든 걸 완벽하게 갖추고 있다" },
      { phrase: "His grace is bigger than our past", meaningKo: "그분의 은혜는 우리의 과거보다 크다" },
      { phrase: "carrying regret is exhausting", meaningKo: "후회를 안고 사는 건 지치는 일이다" },
    ],
  },
  {
    id: "qa-pray-for-you",
    category: "prayer_care",
    categoryLabelKo: "기도와 위로",
    level: "short_term",
    levelLabelKo: "초급 · 단기선교",
    questionEn: "Sure, I'd actually appreciate a prayer—my mom is having surgery tomorrow.",
    questionKo: "네, 기도해 주시면 감사하죠. 내일 어머니가 수술을 받으시거든요.",
    situationKo: "현지인이 기도 요청을 나눴을 때, 어색하지 않고 진심 어리게 현장에서 바로 영어 기도를 드리는 모범 흐름.",
    steps: {
      empathize: {
        labelKo: "1단계 · 이름 묻고 공감하기",
        english:
          "I'm so glad you told me. What is your mom's name? Let's lift her up to God right now.",
        korean: "말씀해 주셔서 정말 잘하셨어요. 어머님 성함이 어떻게 되시나요? 지금 바로 하나님께 어머님을 올려드리며 기도할게요.",
      },
      shareTruth: {
        labelKo: "2단계 · 짧고 따뜻한 기도",
        english:
          "Heavenly Father, we lift up [Name] to You before her surgery tomorrow. Please guide the doctors' hands, bring complete healing to her body, and fill the whole family with Your calm peace. In Jesus' name, amen.",
        korean: "하늘 아버지, 내일 수술을 앞둔 [성함]님을 주님께 올려드립니다. 의료진의 손길을 인도해 주시고 몸을 온전히 치유하시며, 온 가족에게 주님의 잔잔한 평안을 채워주소서. 예수님의 이름으로 기도합니다. 아멘.",
      },
      inviteQuestion: {
        labelKo: "3단계 · 따뜻한 마무리",
        english:
          "I'll keep praying for her tomorrow too. Please let me know how the surgery goes if we run into each other again!",
        korean: "내일도 계속 어머님을 위해 기도할게요. 다시 뵙게 되면 수술이 잘 되셨는지 꼭 알려주세요!",
      },
    },
    fullNaturalResponseEn:
      "I'm so glad you told me—what's your mom's name? Heavenly Father, we lift her up to You before her surgery tomorrow. Please guide the doctors' hands, bring full healing, and surround this whole family with Your peace. In Jesus' name, amen.",
    avoidLiteralNoteKo:
      "현장 기도는 길고 어려운 신학 용어보다 30초 내외의 구체적이고 따뜻한 문장이 가장 큰 울림을 줍니다. 'lift [name] up to You(주님께 올려드리다)'는 영어권에서 매우 자연스러운 중보기도 표현입니다.",
    scriptureRef: "빌립보서 4:6-7",
    keyExpressions: [
      { phrase: "lift her up to You", meaningKo: "그분을 주님께 올려드리다(중보하다)" },
      { phrase: "guide the doctors' hands", meaningKo: "의료진의 손길을 인도해 주소서" },
      { phrase: "surround with Your peace", meaningKo: "주님의 평안으로 감싸주소서" },
    ],
  },
  {
    id: "qa-invite-church",
    category: "invitation",
    categoryLabelKo: "간증과 초대",
    level: "short_term",
    levelLabelKo: "초급 · 단기선교",
    questionEn: "What is your church or Bible study actually like? I haven't been in years.",
    questionKo: "교회나 성경공부 모임은 실제로 어떤 분위기인가요? 안 가본 지 몇 년 됐거든요.",
    situationKo: "부담 없이 편안하게 예배나 소그룹에 초대하고 안내할 때.",
    steps: {
      empathize: {
        labelKo: "1단계 · 부담 내려놓기",
        english:
          "No pressure at all—walking into a new group after a long time can feel a little intimidating, and we totally get that.",
        korean: "전혀 부담 갖지 마세요. 오랜만에 새로운 모임에 가는 게 조금 망설여질 수 있다는 걸 저희도 잘 알아요.",
      },
      shareTruth: {
        labelKo: "2단계 · 분위기 솔직하게 소개",
        english:
          "It's very relaxed and welcoming. We grab coffee, read a short passage together, and anyone can ask honest questions or just sit back and listen—nobody is ever put on the spot.",
        korean: "아주 편안하고 따뜻한 분위기예요. 커피를 마시며 짧은 본문을 함께 읽고, 누구든 솔직한 질문을 하거나 그냥 편히 듣기만 해도 돼요. 누구도 난처하게 시키지 않아요.",
      },
      inviteQuestion: {
        labelKo: "3단계 · 동행 제안",
        english:
          "If you ever feel like checking it out this Sunday, I'd be happy to meet you outside and sit with you.",
        korean: "혹시 이번 주일에 한번 와보고 싶으시면, 제가 밖에서 기다렸다가 옆에 같이 앉아드릴게요.",
      },
    },
    fullNaturalResponseEn:
      "No pressure at all—walking into a new group can feel intimidating! It's actually super relaxed and welcoming. We grab coffee, talk through a short passage, and you're completely free to just listen—nobody is ever put on the spot. If you'd like to check it out sometime, I'd love to meet you outside and sit with you.",
    avoidLiteralNoteKo:
      "'You must come to our church(꼭 오세요)'는 강요처럼 들립니다. 'No pressure at all(부담 갖지 마세요)'과 'nobody is put on the spot(난처하게 시키지 않아요)'을 꼭 함께 말해 주세요.",
    scriptureRef: "요한복음 1:39",
    keyExpressions: [
      { phrase: "no pressure at all", meaningKo: "전혀 부담 갖지 마세요" },
      { phrase: "put on the spot", meaningKo: "난처하게 지목당하다" },
      { phrase: "meet you outside and sit with you", meaningKo: "밖에서 만나 같이 앉아드리다" },
    ],
  },
  {
    id: "qa-born-again",
    category: "bible_study",
    categoryLabelKo: "성경공부 질문",
    level: "pastor",
    levelLabelKo: "심화 · 목회자·선교사",
    questionEn: "I keep hearing Christians say 'born again' or 'grace.' What do those actually mean?",
    questionKo: "기독교인들이 '거듭남'이나 '은혜'라는 말을 자주 쓰는데, 실제로 무슨 뜻인가요?",
    situationKo: "교회 안에서는 익숙하지만 비신자에게는 낯선 기독교 전문 용어(Christianese)를 일상 영어로 풀어줄 때.",
    steps: {
      empathize: {
        labelKo: "1단계 · 공감하기",
        english:
          "Haha, Christians definitely have our own insider vocabulary! I'm really glad you asked me to put it in plain English.",
        korean: "하하, 크리스천들만의 용어가 확실히 많죠! 쉬운 일상 영어로 풀어달라고 물어봐 주셔서 정말 좋아요.",
      },
      shareTruth: {
        labelKo: "2단계 · 쉬운 언어로 설명",
        english:
          "'Grace' simply means receiving love and forgiveness we didn't earn. And being 'born again' isn't about just turning over a new leaf on our own—it's letting God's Spirit give us a brand-new heart and fresh life from the inside out.",
        korean: "'은혜'는 쉽게 말해 우리가 공로로 얻지 않은 사랑과 용서를 거저 받는 거예요. 그리고 '거듭남'은 내 힘으로 새 출발하려고 애쓰는 게 아니라, 하나님의 영께서 우리 내면부터 완전히 새로운 마음과 생명을 주시도록 맡기는 거예요.",
      },
      inviteQuestion: {
        labelKo: "3단계 · 적용 질문",
        english:
          "Does that way of describing it make more sense than what you'd heard before?",
        korean: "이렇게 설명해 드리니까 예전에 들으셨던 것보다 조금 더 와닿으시나요?",
      },
    },
    fullNaturalResponseEn:
      "Christians definitely have a lot of insider vocabulary, so I'm glad you asked! Simply put, 'grace' means receiving love and forgiveness we could never earn. And being 'born again' means letting God give us a brand-new heart and fresh life from the inside out, rather than just trying harder on our own. Does that make more sense?",
    avoidLiteralNoteKo:
      "영어권 비신자들은 'Christianese(교회 내부 은어)'에 거리감을 느낍니다. 'plain English(쉬운 일상 영어)'와 'from the inside out(내면으로부터의 변화)' 표현을 활용하면 설교와 성경공부가 훨씬 명료해집니다.",
    scriptureRef: "요한복음 3:3 · 고린도후서 5:17",
    keyExpressions: [
      { phrase: "insider vocabulary", meaningKo: "내부 사람들만 쓰는 전문 용어" },
      { phrase: "put it in plain English", meaningKo: "쉬운 일상 영어로 풀어 설명하다" },
      { phrase: "from the inside out", meaningKo: "내면에서부터 바깥으로" },
    ],
  },
];

export const MINISTRY_PHRASES: MinistryPhrase[] = [
  // 1. 기본 회화 (Conversation)
  {
    id: "conv-1",
    domain: "conversation",
    level: "short_term",
    titleKo: "따뜻한 첫인사와 팀 소개",
    english: "Hi! It's so wonderful to meet you. We're visiting from Korea to serve with the local church here this week.",
    korean: "안녕하세요! 만나 뵙게 되어 정말 반갑습니다. 저희는 이번 주 이곳 지역 교회를 섬기기 위해 한국에서 왔습니다.",
    blankWord: "serve",
    fieldContextKo: "단기선교 첫날 현지 교인이나 지역 주민과 처음 인사할 때",
    phoneticStressTipKo: "'WON-der-ful'과 'LO-cal church'에 자연스러운 강세를 두고 미소와 함께 여유 있게 말하세요.",
  },
  {
    id: "conv-2",
    domain: "conversation",
    level: "short_term",
    titleKo: "호스트 가정의 환대에 감사 표현하기",
    english: "Thank you so much for opening your home to us. Your hospitality has already made us feel like family.",
    korean: "저희를 집으로 따뜻하게 맞아주셔서 정말 감사합니다. 정성껏 환대해 주셔서 벌써 가족처럼 느껴집니다.",
    blankWord: "hospitality",
    fieldContextKo: "홈스테이 가정이나 식사에 초대해 준 현지 성도에게 감사할 때",
    phoneticStressTipKo: "'hos-pi-TA-li-ty'는 세 번째 음절(TA)에 강세가 옵니다. 'made us'는 부드럽게 이어 발음하세요.",
  },
  {
    id: "conv-3",
    domain: "conversation",
    level: "youth",
    titleKo: "상대방의 이야기에 진심으로 관심 보이기",
    english: "I'd love to hear more about your story—how did you end up moving to this neighborhood?",
    korean: "당신의 이야기를 더 듣고 싶어요. 이 동네에는 어떻게 정착하게 되셨나요?",
    blankWord: "story",
    fieldContextKo: "일상 대화에서 자연스럽게 마음을 열고 관계를 깊이 맺어갈 때",
    phoneticStressTipKo: "'I'd love to'를 '아이드 러브 투'보다 부드럽게 '아이드 러브 터'로 연음하면 훨씬 자연스럽습니다.",
  },
  {
    id: "conv-4",
    domain: "conversation",
    level: "youth",
    titleKo: "현지 사역자와의 협력 조율",
    english: "How can our team best support what you're already doing here? We want to come alongside you, not get in the way.",
    korean: "이미 여기서 하고 계신 사역을 저희 팀이 어떻게 가장 잘 도울 수 있을까요? 방해가 되지 않고 곁에서 함께 섬기고 싶습니다.",
    blankWord: "alongside",
    fieldContextKo: "현지 목회자나 선교사님과 사역 일정을 의논할 때",
    phoneticStressTipKo: "'come a-LONG-side you'는 선교 현장에서 동역의 겸손한 태도를 전하는 최고의 표현입니다.",
  },
  {
    id: "conv-5",
    domain: "conversation",
    level: "pastor",
    titleKo: "현지 교회와의 지속적인 동역 인사",
    english: "It is a deep privilege to partner with your congregation in the gospel. Thank you for walking faithfully with us.",
    korean: "복음 안에서 여러분의 교회와 동역하게 되어 깊은 영광입니다. 저희와 신실하게 동행해 주셔서 감사합니다.",
    blankWord: "partner",
    fieldContextKo: "현지 교회 리더십 미팅이나 파송·방문 공식 인사 자리",
    phoneticStressTipKo: "'PRI-vi-lege'와 'con-gre-GA-tion'을 또박또박 끊어 발음해 정중함을 살리세요.",
  },

  // 2. 전도·복음 (Evangelism)
  {
    id: "evan-1",
    domain: "evangelism",
    level: "short_term",
    titleKo: "일상에서 자연스럽게 신앙 대화 열기",
    english: "If you don't mind me asking, do you have a spiritual background, or is faith something you've ever explored?",
    korean: "실례가 안 된다면 여쭤봐도 될까요? 평소 종교적 배경이 있으신가요, 아니면 신앙에 대해 생각해 보신 적이 있으신가요?",
    blankWord: "explored",
    fieldContextKo: "충분한 일상 대화를 나눈 뒤 부담 없이 신앙 주제로 넘어갈 때",
    phoneticStressTipKo: "'If you don't mind me AS-king'은 상대에게 선택권을 주는 정중한 오프닝입니다.",
  },
  {
    id: "evan-2",
    domain: "evangelism",
    level: "short_term",
    titleKo: "짧고 진솔한 개인 간증 나누기",
    english: "Before I really knew Jesus, I was constantly anxious about proving my worth. Experiencing His grace gave me a peace I couldn't manufacture on my own.",
    korean: "예수님을 진정으로 알기 전에는 제 가치를 증명하려고 늘 불안했어요. 그분의 은혜를 경험하면서 제 힘으로는 만들 수 없는 평안을 얻게 되었습니다.",
    blankWord: "peace",
    fieldContextKo: "30초~1분 짧은 간증을 카페나 소그룹에서 나눌 때",
    phoneticStressTipKo: "'con-stant-ly ANX-ious'와 'manu-FAC-ture'에서 호흡을 한 번 정리하면 전달력이 높아집니다.",
  },
  {
    id: "evan-3",
    domain: "evangelism",
    level: "youth",
    titleKo: "십자가 복음을 한 문장으로 핵심 정리하기",
    english: "At the heart of the gospel is this: we couldn't climb our way up to God, so in love, God came all the way down to us in Jesus.",
    korean: "복음의 핵심은 바로 이것입니다. 우리가 스스로 하나님께 올라갈 수 없기에, 하나님께서 사랑으로 예수님 안에서 우리에게 친히 내려오셨다는 것입니다.",
    blankWord: "down",
    fieldContextKo: "복음의 핵심을 명확하고 기억에 남게 요약해 줄 때",
    phoneticStressTipKo: "'climb our way UP'과 'came all the way DOWN'의 대조에 억양 변화를 주세요.",
    scriptureRef: "요한복음 3:16",
  },
  {
    id: "evan-4",
    domain: "evangelism",
    level: "youth",
    titleKo: "예수님을 믿기로 결단할 때 돕는 초청",
    english: "You don't have to have every question figured out to take a first step toward Jesus. Would you like to talk to God together right now?",
    korean: "예수님께 첫걸음을 내딛기 위해 모든 질문의 답을 다 알아야 하는 건 아니에요. 지금 저와 함께 하나님께 마음을 열어 기도해 보실래요?",
    blankWord: "step",
    fieldContextKo: "복음을 듣고 마음이 열린 상대에게 자연스럽게 결단을 초청할 때",
    phoneticStressTipKo: "'FI-gured out'을 자연스럽게 연음하고, 마지막 질문은 부드럽게 끝을 올려 주세요.",
  },
  {
    id: "evan-5",
    domain: "evangelism",
    level: "pastor",
    titleKo: "부활의 소망과 새 생명 선포",
    english: "The resurrection isn't just a historical footnote—it is God's promise that brokenness, shame, and even death do not get the final word.",
    korean: "부활은 단순한 역사적 각주가 아닙니다. 깨어짐과 수치, 심지어 죽음조차 마지막 승자가 될 수 없다는 하나님의 약속입니다.",
    blankWord: "final",
    fieldContextKo: "복음 집회, 전도 설교, 혹은 깊이 있는 변증 대화에서",
    phoneticStressTipKo: "'brokenness, shame, and even death' 세 단어를 리듬감 있게 나열한 뒤 'FINAL word'에 힘을 실으세요.",
    scriptureRef: "고린도전서 15:54-57",
  },

  // 3. 기도 (Prayer)
  {
    id: "pray-1",
    domain: "prayer",
    level: "short_term",
    titleKo: "식사 및 교제 자리의 따뜻한 감사 기도",
    english: "Heavenly Father, thank You for this meal, for the hands that prepared it, and for the gift of friendship around this table. Bless our time together. In Jesus' name, amen.",
    korean: "하늘 아버지, 이 음식과 이를 준비한 손길, 그리고 이 식탁에 둘러앉은 귀한 우정의 선물에 감사드립니다. 함께하는 시간을 축복해 주소서. 예수님의 이름으로 기도합니다. 아멘.",
    blankWord: "prepared",
    fieldContextKo: "현지 가정 식사 초대나 팀 교제 식사 전 기도 요청을 받았을 때",
    phoneticStressTipKo: "'thank You for this meal' 뒤에서 잠깐 멈추며 차분한 리듬으로 기도하세요.",
  },
  {
    id: "pray-2",
    domain: "prayer",
    level: "short_term",
    titleKo: "지친 이웃을 위한 짧은 축복 기도",
    english: "Lord Jesus, please wrap Your arms of comfort around my friend today. Give them fresh strength for tomorrow and remind them how deeply they are loved. Amen.",
    korean: "주 예수님, 오늘 이 친구를 주님의 위로의 팔로 감싸주소서. 내일을 살아갈 새 힘을 주시고, 얼마나 깊이 사랑받고 있는지 기억하게 해 주소서. 아멘.",
    blankWord: "comfort",
    fieldContextKo: "길거리 전도나 카페 대화 후 상대의 동의를 얻어 바로 기도해 줄 때",
    phoneticStressTipKo: "'wrap Your arms of COM-fort'를 서두르지 않고 진심을 담아 천천히 발음하세요.",
  },
  {
    id: "pray-3",
    domain: "prayer",
    level: "youth",
    titleKo: "소그룹 성경공부 시작 기도",
    english: "Holy Spirit, quiet our busy minds right now. Open our eyes to see the beauty of Your Word and give us humble hearts to live it out this week. Amen.",
    korean: "성령님, 지금 우리의 분주한 마음을 잠잠케 하소서. 우리의 눈을 열어 주님 말씀의 아름다움을 보게 하시고, 이번 한 주 그대로 살아낼 겸손한 마음을 주소서. 아멘.",
    blankWord: "humble",
    fieldContextKo: "청년 모임이나 가정 성경공부를 시작하며 인도할 때",
    phoneticStressTipKo: "'QUI-et our busy minds'와 'live it OUT'에 부드러운 강조를 두세요.",
  },
  {
    id: "pray-4",
    domain: "prayer",
    level: "youth",
    titleKo: "복음 영접 기도 인도하기",
    english: "Jesus, thank You for loving me and dying for my sins. I turn from trying to run my own life, and I invite You in as my Savior and Lord. Make me new. Amen.",
    korean: "예수님, 저를 사랑하시고 제 죄를 위해 죽으심에 감사드립니다. 제 마음대로 살려던 삶에서 돌이켜 주님을 제 구주와 주님으로 모셔 들입니다. 저를 새롭게 해 주소서. 아멘.",
    blankWord: "Savior",
    fieldContextKo: "예수님을 영접하기 원하는 분이 한 구절씩 따라 기도할 수 있도록 인도할 때",
    phoneticStressTipKo: "따라 기도하기 쉽도록 쉼표(,)마다 1~2초 간격을 두고 천천히 끊어 읽어 주세요.",
    scriptureRef: "로마서 10:9",
  },
  {
    id: "pray-5",
    domain: "prayer",
    level: "pastor",
    titleKo: "예배 중 회중과 지역사회를 위한 목회 기도",
    english: "Gracious God, we lift up this city to You. Heal the divisions among us, strengthen the weary, and let Your church be a refuge of mercy and truth in this community. Amen.",
    korean: "은혜로우신 하나님, 이 도시를 주님께 올려드립니다. 우리 안의 분열을 치유하시고 지친 이들에게 힘을 주시며, 주님의 교회가 이 지역사회에 긍휼과 진리의 피난처가 되게 하소서. 아멘.",
    blankWord: "refuge",
    fieldContextKo: "현지 교회 주일예배 대표기도나 선교 집회 중보기도 시간",
    phoneticStressTipKo: "'RE-fuge of MER-cy and TRUTH'를 울림 있게 천천히 선포하듯 기도하세요.",
  },

  // 4. 성경공부 (Bible Study)
  {
    id: "bs-1",
    domain: "bible_study",
    level: "short_term",
    titleKo: "본문 관찰을 여는 부드러운 첫 질문",
    english: "As we read this passage together, was there a particular word or phrase that stood out to you?",
    korean: "이 본문을 함께 읽으면서 특별히 마음에 와닿거나 눈에 띈 단어나 구절이 있었나요?",
    blankWord: "stood",
    fieldContextKo: "성경공부에서 참석자들이 부담 없이 첫 발언을 시작하도록 이끌 때",
    phoneticStressTipKo: "'stood OUT to you'는 영어권 소그룹에서 가장 널리 쓰이는 자연스러운 관찰 질문입니다.",
  },
  {
    id: "bs-2",
    domain: "bible_study",
    level: "youth",
    titleKo: "본문 속 하나님의 성품 발견하기",
    english: "What does this story reveal about the heart and character of Jesus toward people on the margins?",
    korean: "이 이야기는 소외된 사람들을 향한 예수님의 마음과 성품에 대해 무엇을 보여주고 있나요?",
    blankWord: "character",
    fieldContextKo: "복음서 본문 해석 단계에서 인물 중심이 아닌 하나님 중심으로 시선을 모을 때",
    phoneticStressTipKo: "'on the MAR-gins(주변부/소외된 자리에 있는)' 표현을 명확히 발음해 주세요.",
  },
  {
    id: "bs-3",
    domain: "bible_study",
    level: "youth",
    titleKo: "삶의 구체적 적용을 돕는 질문",
    english: "If we truly believed this promise this week, what is one practical thing that might change in how we respond to stress or people?",
    korean: "이번 한 주 우리가 이 약속을 진심으로 믿는다면, 스트레스나 사람들을 대하는 방식에서 실제로 달라질 한 가지는 무엇일까요?",
    blankWord: "practical",
    fieldContextKo: "성경공부 마무리 단계에서 추상적 다짐을 구체적 삶으로 연결할 때",
    phoneticStressTipKo: "'one PRAC-ti-cal thing'에 강세를 두어 구체적인 나눔을 유도하세요.",
  },
  {
    id: "bs-4",
    domain: "bible_study",
    level: "pastor",
    titleKo: "본문의 역사적·문맥적 배경 설명하기",
    english: "To really grasp the shock of this parable, we have to remember how first-century listeners viewed tax collectors and Pharisees.",
    korean: "이 비유의 충격을 제대로 이해하려면, 1세기 청중들이 세리와 바리새인을 어떻게 바라보았는지 기억해야 합니다.",
    blankWord: "parable",
    fieldContextKo: "누가복음 비유 등을 깊이 있게 해설하며 청중의 이해를 도울 때",
    phoneticStressTipKo: "'PA-ra-ble(비유)'과 'PHA-ri-sees(바리새인)'의 첫 음절 강세에 유의하세요.",
  },
  {
    id: "bs-5",
    domain: "bible_study",
    level: "pastor",
    titleKo: "어려운 질문에 겸손하고 지혜롭게 응답하기",
    english: "That's a thoughtful question, and I don't want to rush past it. Let's look back at verse twelve together to see how Paul frames this.",
    korean: "정말 깊이 있는 질문이네요, 그냥 지나치고 싶지 않습니다. 바울이 이 문제를 어떻게 풀어가는지 12절을 다시 함께 살펴봅시다.",
    blankWord: "frames",
    fieldContextKo: "소그룹에서 까다로운 신학적 질문이 나왔을 때 성경 본문으로 시선을 모으며",
    phoneticStressTipKo: "'rush PAST it'과 'how Paul FRAMES this'를 차분하고 안정된 어조로 말하세요.",
  },

  // 5. 설교 (Preaching)
  {
    id: "preach-1",
    domain: "preaching",
    level: "short_term",
    titleKo: "간증·메시지 도입: 회중과 공감대 형성",
    english: "Good morning, church. Have you ever had a season in life where you prayed hard, yet felt like heaven was completely silent?",
    korean: "안녕하세요, 성도 여러분. 간절히 기도했는데도 하늘이 완전히 침묵하는 것처럼 느껴졌던 시기를 겪어보신 적이 있나요?",
    blankWord: "silent",
    fieldContextKo: "주일 간증이나 짧은 묵상 설교를 시작하며 청중의 마음을 열 때",
    phoneticStressTipKo: "'Good morning, church.' 후 1초간 시선을 맞추고, 마지막 'silent?'는 낮고 진지하게 여운을 남기세요.",
  },
  {
    id: "preach-2",
    domain: "preaching",
    level: "youth",
    titleKo: "성경 본문 봉독 전 집중 이끌기",
    english: "If you have your Bibles with you, please turn with me to John chapter fifteen. Let's listen closely to what Jesus speaks over His disciples.",
    korean: "성경을 가지고 계신 분들은 요한복음 15장을 함께 펴주시기 바랍니다. 예수님이 제자들에게 들려주시는 말씀에 귀 기울여 봅시다.",
    blankWord: "turn",
    fieldContextKo: "청년 예배나 수련회 말씀 선포 직전 성경 본문을 안내할 때",
    phoneticStressTipKo: "'turn with me to'는 영어권 강단에서 가장 표준적이고 자연스러운 본문 안내 표현입니다.",
    scriptureRef: "요한복음 15:1-5",
  },
  {
    id: "preach-3",
    domain: "preaching",
    level: "pastor",
    titleKo: "설교의 핵심 대지(Main Point) 전환하기",
    english: "Notice what this text does—and does not—say. God is not asking you to clean yourself up before coming to Him; He is inviting you to bring your exhaustion to His grace.",
    korean: "이 본문이 무엇을 말하고, 또 무엇을 말하지 않는지 주목해 보십시오. 하나님은 스스로를 다 고쳐놓고 오라고 요구하지 않으십니다. 여러분의 지친 모습을 그분의 은혜 앞으로 가져오라고 초대하십니다.",
    blankWord: "exhaustion",
    fieldContextKo: "설교의 중심 메시지를 힘 있고 선명하게 전환할 때",
    phoneticStressTipKo: "'does — and does NOT — say' 사이에 짧은 쉼을 주면 청중의 집중력이 확 살아납니다.",
  },
  {
    id: "preach-4",
    domain: "preaching",
    level: "pastor",
    titleKo: "설교 결론 및 삶의 결단 초청",
    english: "As we leave this sanctuary today, let's not leave this truth behind on the page. Ask the Lord for one person you can love with the patience of Christ this week.",
    korean: "오늘 이 예배당을 나설 때, 이 진리를 성경 페이지 위에만 남겨두지 맙시다. 이번 한 주 그리스도의 인내로 사랑할 한 사람을 보여달라고 주님께 구해 보십시오.",
    blankWord: "patience",
    fieldContextKo: "설교를 마무리하며 회중에게 구체적인 한 주간의 순종을 도전할 때",
    phoneticStressTipKo: "'leave this SANCTUARY'와 'leave this TRUTH behind'의 운율을 살려 따뜻하게 호소하세요.",
  },
  {
    id: "preach-5",
    domain: "preaching",
    level: "pastor",
    titleKo: "은혜로운 영어 축도 및 파송 인사",
    english: "May the Lord bless you and keep you; may He make His face shine upon you and be gracious to you; and may He send you out in His peace to love and serve this world. Amen.",
    korean: "여호와는 네게 복을 주시고 너를 지키시기를 원하며, 그의 얼굴을 네게 비추사 은혜 베푸시기를 원하며, 이 세상을 사랑하고 섬기도록 평강 가운데 파송하시기를 축복합니다. 아멘.",
    blankWord: "gracious",
    fieldContextKo: "예배와 집회를 마치는 공식 축도 및 파송 축복 시간",
    phoneticStressTipKo: "민수기 6장 아론의 축복을 바탕으로 세미콜론(;)마다 깊게 호흡하며 장중하고 따뜻하게 선포하세요.",
    scriptureRef: "민수기 6:24-26",
  },
];
