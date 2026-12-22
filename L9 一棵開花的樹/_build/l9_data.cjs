// L9 一棵開花的樹 核心教材與題庫資料模組（供電子書、Word 學習單與有聲考卷共用）
'use strict';

const LESSON_META = {
  lessonKey: 'L9 一棵開花的樹',
  lessonTitle: '第9課 席慕蓉〈一棵開花的樹〉',
  shortTitle: '一棵開花的樹',
  author: '席慕蓉',
  gradeLabel: '國文二上 第九課〈一棵開花的樹〉'
};

// 課文全文 3 節 ＋ 節旨 ＋ 課堂活化引導提問（Q1～Q7）
const PARAGRAPHS = [
  {
    id: 1,
    badge: '第一節 ‧ 虔誠求佛 ‧ 祈結塵緣',
    text: '如何讓你遇見我\n在我最美麗的時刻　為這\n我已在佛前　求了五百年\n求祂讓我們結一段塵緣',
    summary: '寫少女以虔敬的心情在佛前苦苦祈求五百年，只盼望在自己最美麗的時刻，能與心儀的對象相遇並結一段塵緣。',
    questions: [
      {
        num: 1,
        type: '擷取訊息',
        q: '詩中的「我」在佛前求什麼？求了多少年？',
        a: '(1) 在自己最美麗的時刻，與心儀的對象結一段塵緣。\n(2) 求了五百年。'
      },
      {
        num: 2,
        type: '寫作手法與文意推論',
        q: '「我已在佛前　求了五百年／求祂讓我們結一段塵緣」，二句以誇飾的手法凸顯了什麼？展現出少女何種的心情與期盼？',
        a: '(1) 以誇飾的手法，凸顯少女的痴情。\n(2) 以虔敬的心情，表現出對愛情的深切期盼，希望能與心儀的人相遇，且有美好的結局。'
      }
    ]
  },
  {
    id: 2,
    badge: '第二節 ‧ 化樹等待 ‧ 慎重開花',
    text: '佛於是把我化作一棵樹\n長在你必經的路旁\n陽光下慎重地開滿了花\n朵朵都是我前世的盼望',
    summary: '佛被少女的深情感動，將她化作一棵長在對方必經路旁的樹，在陽光下莊嚴慎重地開滿花朵，傾注前世累積的熱烈盼望。',
    questions: [
      {
        num: 3,
        type: '文意推論',
        q: '「佛於是把我化作一棵樹／長在你必經的路旁」，此句呈現出何種情境？',
        a: '以戲劇的情節寫出少女的深情、執著感動了佛，而助其達成相遇的願望。'
      },
      {
        num: 4,
        type: '文意推論',
        q: '「陽光下慎重地開滿了花」一句表達出少女的何種心境？',
        a: '(1) 少女情感熱烈，竭盡心思想要吸引對方的目光。\n(2) 「慎重地」三字隱含莊嚴與虔敬的態度，表達對愛情的重視與珍惜。'
      }
    ]
  },
  {
    id: 3,
    badge: '第三節 ‧ 細聽熱情 ‧ 無視落花',
    text: '當你走近　請你細聽\n那顫抖的葉是我等待的熱情\n而當你終於無視地走過\n在你身後落了一地的\n朋友啊　那不是花瓣\n是我凋零的心',
    summary: '寫心儀之人走近時，花樹以顫抖的葉片傳達既期待又怕受傷害的熱情；然而對方卻冷漠無視地走過，落了一地的花瓣，正是少女期望落空、凋零破碎的心。',
    questions: [
      {
        num: 5,
        type: '延伸思考',
        q: '「當你走近　請你細聽」，作者用「細聽」卻不用「細看」有何用意？',
        a: '(1) 達到音韻和諧的效果：「聽」、「情」二字押韻。\n(2) 渴望對方除了看到自己開滿了花的美麗外表，也能傾聽自己的心聲。'
      },
      {
        num: 6,
        type: '文意推論',
        q: '詩中提到：當心儀的人走近，花樹的葉子會顫抖，為什麼？【問題討論二】',
        a: '因熱切盼望，殷殷守候，又不知心儀的人會如何回應，既期待又怕受傷害，所以忍不住顫抖。'
      },
      {
        num: 7,
        type: '文意推論',
        q: '「在你身後落了一地的／朋友啊　那不是花瓣／是我凋零的心」，這幾句流露出少女的何種心情？',
        a: '流露落寞、感傷之情。象徵她期待破滅的心，如同凋零的花瓣。'
      }
    ]
  }
];

const SUMMARY_QUESTIONS = [
  {
    num: 8,
    type: '文意推論',
    q: '詩中以「花開、花落」表達何種涵義？請說說你的看法。',
    a: '(1) 花開：代表少女熱烈的期盼，希望展現自己最美的一面。\n(2) 花落：代表期望的落空，與無限的感傷。'
  },
  {
    num: 9,
    type: '寫作手法',
    q: '少女殷殷期盼與心儀的對象相遇，最後願望落空，從哪些詩句可以看出這種強烈的對比反差？',
    a: '(1) 殷殷期盼：「我已在佛前　求了五百年」、「陽光下慎重地開滿了花」等。\n(2) 願望落空：「你終於無視地走過」、「落了一地的……是我凋零的心」等。'
  },
  {
    num: 10,
    type: '文意推論',
    q: '本詩用「一棵開花的樹」象徵什麼？【問題討論一】',
    a: '象徵女子對情緣的熱烈期盼。'
  },
  {
    num: 11,
    type: '延伸思考',
    q: '若你是詩中那棵開花的樹，當你喜歡的人「無視地走過」時，你是否會繼續等待？請說明理由。【問題討論三】',
    a: '(1) 會。我會以真誠的心，嘗試用各種不同的方式引起對方的注意，打動對方。\n(2) 不會。天涯何處無芳草，若確定對方不喜歡我，我就不再等待。\n（答案僅供參考，請踴躍發表看法，也請老師對兩性的相處作適度引導）'
  }
];

// 詞語一（7 核心單字，完全依 詞語一 詞語二 解釋.docx）
const WORDS1_DATA = [
  {
    id: 1,
    word: '花',
    zhuyin: 'ㄏㄨㄚ',
    chars: [{ c: '花', m: 'ㄏㄨㄚ', t: '' }],
    targetChars: ['花'],
    targetZhuyins: ['ㄏㄨㄚ'],
    fullZhuyin: 'ㄏㄨㄚ',
    distractors: ['草', '樹', '葉'],
    radicalInfos: ['艸部（7畫）'],
    meaning: '植物長出來、色彩繽紛又美麗的花朵。',
    quizMeaning: '植物開出來、色彩美麗的花朵。',
    phrases: ['開花', '花朵', '紅花'],
    quote: '佛於是把我化作一棵樹，陽光下慎重地開滿了花。',
    quoteBlank: '陽光下慎重地開滿了（　　）。',
    example: '春天到了，公園裡的紅花一朵一朵開得很漂亮。',
    exampleBlank: '春天到了，公園裡的紅（　　）一朵一朵開得很漂亮。',
    displayPrompt: '「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">花</span>」',
    phoneticPrompt: '「<span style="color:#2563eb; font-weight:bold;">ㄏㄨㄚ</span>」',
    radical: '艸部（7畫）',
    structure: '上下結構（艹＋化）',
    mnemonic: '上面草字頭「艹」代表植物，下面「化」成美麗的朵朵就是「花」。',
    img: 'assets/images/詞語一/花.jpg'
  },
  {
    id: 2,
    word: '開',
    zhuyin: 'ㄎㄞ',
    chars: [{ c: '開', m: 'ㄎㄞ', t: '' }],
    targetChars: ['開'],
    targetZhuyins: ['ㄎㄞ'],
    fullZhuyin: 'ㄎㄞ',
    distractors: ['關', '門', '間'],
    radicalInfos: ['門部（12畫）'],
    meaning: '花朵綻放、把門打開，或是心情愉快。',
    quizMeaning: '花朵綻放、打開門或心情愉快。',
    phrases: ['開花', '開門', '開心'],
    quote: '陽光下慎重地開滿了花，朵朵都是我前世的盼望。',
    quoteBlank: '陽光下慎重地（　　）滿了花。',
    example: '回家時我先開門，看到陽台上的花朵全都開花，覺得好開心。',
    exampleBlank: '回家時我先（　　）門，看到花朵綻放覺得好（　　）心。',
    displayPrompt: '「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">開</span>」',
    phoneticPrompt: '「<span style="color:#2563eb; font-weight:bold;">ㄎㄞ</span>」',
    radical: '門部（12畫）',
    structure: '半包圍結構（門＋开）',
    mnemonic: '兩隻手在「門」裡面把門栓拉「开」就是「開」。',
    img: 'assets/images/詞語一/開.jpg'
  },
  {
    id: 3,
    word: '路',
    zhuyin: 'ㄌㄨˋ',
    chars: [{ c: '路', m: 'ㄌㄨ', t: 'ˋ' }],
    targetChars: ['路'],
    targetZhuyins: ['ㄌㄨˋ'],
    fullZhuyin: 'ㄌㄨˋ',
    distractors: ['足', '跑', '過'],
    radicalInfos: ['足部（13畫）'],
    meaning: '讓人行走或車輛行駛的通道。',
    quizMeaning: '人與車輛可以行走通過的道路。',
    phrases: ['馬路', '走路', '路邊'],
    quote: '佛於是把我化作一棵樹，長在你必經的路旁。',
    quoteBlank: '佛於是把我化作一棵樹，長在你必經的（　　）旁。',
    example: '每天上學走路經過大馬路時，我都會看到路邊的大樹。',
    exampleBlank: '每天上學走（　　）經過大馬（　　）時，都要注意安全。',
    displayPrompt: '「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">路</span>」',
    phoneticPrompt: '「<span style="color:#2563eb; font-weight:bold;">ㄌㄨˋ</span>」',
    radical: '足部（13畫）',
    structure: '左右結構（足＋各）',
    mnemonic: '左邊一隻腳「足」，右邊「各」自往前走的地方就是「路」。',
    img: 'assets/images/詞語一/路.jpg'
  },
  {
    id: 4,
    word: '等',
    zhuyin: 'ㄉㄥˇ',
    chars: [{ c: '等', m: 'ㄉㄥ', t: 'ˇ' }],
    targetChars: ['等'],
    targetZhuyins: ['ㄉㄥˇ'],
    fullZhuyin: 'ㄉㄥˇ',
    distractors: ['待', '竹', '寺'],
    radicalInfos: ['竹部（12畫）'],
    meaning: '停在原地盼望、等候人或事情來到。',
    quizMeaning: '停在原地盼望、等候人或事物來到。',
    phrases: ['等你', '等車', '等一下'],
    quote: '那顫抖的葉是我等待的熱情。',
    quoteBlank: '那顫抖的葉是我（　　）待的熱情。',
    example: '我在公車站牌下等車，也等一下一起放學的好朋友。',
    exampleBlank: '我在公車站牌下（　　）車，也（　　）好朋友一起回家。',
    displayPrompt: '「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">等</span>」',
    phoneticPrompt: '「<span style="color:#2563eb; font-weight:bold;">ㄉㄥˇ</span>」',
    radical: '竹部（12畫）',
    structure: '上下結構（竹＋寺）',
    mnemonic: '在「竹」林旁的「寺」廟前安靜站著等人就是「等」。',
    img: 'assets/images/詞語一/等.jpg'
  },
  {
    id: 5,
    word: '看',
    zhuyin: 'ㄎㄢˋ',
    chars: [{ c: '看', m: 'ㄎㄢ', t: 'ˋ' }],
    targetChars: ['看'],
    targetZhuyins: ['ㄎㄢˋ'],
    fullZhuyin: 'ㄎㄢˋ',
    distractors: ['目', '手', '見'],
    radicalInfos: ['目部（9畫）'],
    meaning: '用眼睛去注視、瞧見或閱讀事物。',
    quizMeaning: '用眼睛注視、瞧見或欣賞事物。',
    phrases: ['看到', '沒看', '好看'],
    quote: '而當你終於無視（沒看）地走過，在我身後落了一地。',
    quoteBlank: '你沒有停下來（　　）見我，就這樣走過去了。',
    example: '我看到窗外盛開的花朵真的很好看，他卻低頭滑手機沒看到。',
    exampleBlank: '我（　　）到窗外盛開的花朵真的很好（　　）。',
    displayPrompt: '「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">看</span>」',
    phoneticPrompt: '「<span style="color:#2563eb; font-weight:bold;">ㄎㄢˋ</span>」',
    radical: '目部（9畫）',
    structure: '上下結構（手＋目）',
    mnemonic: '把手「手」遮在眼睛「目」上方往遠處望就是「看」。',
    img: 'assets/images/詞語一/看.jpg'
  },
  {
    id: 6,
    word: '走',
    zhuyin: 'ㄗㄡˇ',
    chars: [{ c: '走', m: 'ㄗㄡ', t: 'ˇ' }],
    targetChars: ['走'],
    targetZhuyins: ['ㄗㄡˇ'],
    fullZhuyin: 'ㄗㄡˇ',
    distractors: ['足', '跑', '去'],
    radicalInfos: ['走部（7畫）'],
    meaning: '雙腳跨步移動、經過或離開某個地方。',
    quizMeaning: '雙腳跨步移動、經過或離開。',
    phrases: ['走路', '走過', '走了'],
    quote: '當你走近，請你細聽；而當你終於無視地走過。',
    quoteBlank: '而當你終於無視地（　　）過。',
    example: '他每天走路去學校，走過那棵大樹後就到了教室。',
    exampleBlank: '他每天（　　）路去學校，（　　）過那棵大樹後就進教室了。',
    displayPrompt: '「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">走</span>」',
    phoneticPrompt: '「<span style="color:#2563eb; font-weight:bold;">ㄗㄡˇ</span>」',
    radical: '走部（7畫）',
    structure: '上下結構（土＋龰）',
    mnemonic: '一個人彎著腰在「土」地上邁開雙腳往前跨步就是「走」。',
    img: 'assets/images/詞語一/走.jpg'
  },
  {
    id: 7,
    word: '心',
    zhuyin: 'ㄒㄧㄣ',
    chars: [{ c: '心', m: 'ㄒㄧㄣ', t: '' }],
    targetChars: ['心'],
    targetZhuyins: ['ㄒㄧㄣ'],
    fullZhuyin: 'ㄒㄧㄣ',
    distractors: ['想', '情', '忘'],
    radicalInfos: ['心部（4畫）'],
    meaning: '心臟，也指人的想法、感受與心情。',
    quizMeaning: '心臟，也指人的想法、感受與心情。',
    phrases: ['傷心', '開心', '心痛'],
    quote: '朋友啊！那不是花瓣，是我凋零的心。',
    quoteBlank: '朋友啊！那不是花瓣，是我凋零的（　　）。',
    example: '心愛的小狗不見時會很傷心，找回來後又覺得好開心。',
    exampleBlank: '花瓣掉了一地，讓我感到十分傷（　　）與（　　）痛。',
    displayPrompt: '「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">心</span>」',
    phoneticPrompt: '「<span style="color:#2563eb; font-weight:bold;">ㄒㄧㄣ</span>」',
    radical: '心部（4畫）',
    structure: '獨體字（中間臥鉤像心房，旁邊三點像跳動的心思）',
    mnemonic: '中間一個碗盛著三顆小水滴，撲通撲通跳動的就是「心」。',
    img: 'assets/images/詞語一/心.jpg'
  }
];

// 詞語一專屬念讀練習素材（極簡版課文 4 句 + 短語，依 詞語一 詞語二 解釋.docx）
const WORDS1_READING = {
  shortPhrases: [
    '花開了！',
    '我在路上等你。',
    '你沒看，就走了。'
  ],
  simplifiedParagraphs: [
    { id: 1, title: '第一句：盛開綻放', text: '花開了，' },
    { id: 2, title: '第二句：路旁守候', text: '我在路上等你。' },
    { id: 3, title: '第三句：無視經過', text: '你沒看，就走了。' },
    { id: 4, title: '第四句：心碎落寞', text: '我的心好痛。' }
  ]
};

// 詞語二（11 詞，100% 依 詞語一 詞語二 解釋.docx ＋ 習作 P.56 習字練功坊）
const WORDS2_DATA = [
  {
    id: 1,
    word: '塵緣',
    labelWord: '「塵」緣',
    targetChars: ['塵'],
    targetZhuyins: ['ㄔㄣˊ'],
    fullZhuyin: 'ㄔㄣˊ ㄩㄢˊ',
    chars: [{ c: '塵', m: 'ㄔㄣ', t: 'ˊ' }, { c: '緣', m: 'ㄩㄢ', t: 'ˊ' }],
    radicalInfos: ['土部（塵14畫）'],
    meaning: '世俗的緣分，本詩中指人世間的愛情。',
    displayPrompt: '「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">塵</span>」緣',
    phoneticPrompt: '（<span style="color:#2563eb; font-weight:bold;">ㄔㄣˊ</span>）緣',
    quote: '我已在佛前求了五百年，求祂讓我們結一段「塵」緣。',
    example: '能夠在人海茫茫中相遇並成為知音，是一段難得的塵緣。',
    quoteStem: '我已在佛前求了五百年，求祂讓我們結一段「塵」緣。',
    quoteCharStem: '我已在佛前求了五百年，求祂讓我們結一段（ㄔㄣˊ）緣。'
  },
  {
    id: 2,
    word: '顫抖',
    labelWord: '「顫」抖',
    targetChars: ['顫'],
    targetZhuyins: ['ㄓㄢˋ'],
    fullZhuyin: 'ㄓㄢˋ ㄉㄡˇ',
    chars: [{ c: '顫', m: 'ㄓㄢ', t: 'ˋ' }, { c: '抖', m: 'ㄉㄡ', t: 'ˇ' }],
    radicalInfos: ['頁部（顫22畫）'],
    meaning: '身體或物體因為受寒、緊張、激動而輕微發抖晃動。',
    displayPrompt: '「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">顫</span>」抖',
    phoneticPrompt: '（<span style="color:#2563eb; font-weight:bold;">ㄓㄢˋ</span>）抖',
    quote: '那「顫」抖的葉是我等待的熱情。',
    example: '第一次上臺演講時，她的聲音因為緊張而微微顫抖。',
    quoteStem: '那「顫」抖的葉是我等待的熱情。',
    quoteCharStem: '那（ㄓㄢˋ）抖的葉是我等待的熱情。'
  },
  {
    id: 3,
    word: '花瓣',
    labelWord: '花「瓣」',
    targetChars: ['瓣'],
    targetZhuyins: ['ㄅㄢˋ'],
    fullZhuyin: 'ㄏㄨㄚ ㄅㄢˋ',
    chars: [{ c: '花', m: 'ㄏㄨㄚ', t: '' }, { c: '瓣', m: 'ㄅㄢ', t: 'ˋ' }],
    radicalInfos: ['瓜部（瓣19畫）'],
    meaning: '構成花朵冠部的片狀結構，通常色彩鮮豔。',
    displayPrompt: '花「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">瓣</span>」',
    phoneticPrompt: '花（<span style="color:#2563eb; font-weight:bold;">ㄅㄢˋ</span>）',
    quote: '朋友啊！那不是花「瓣」，是我凋零的心。',
    example: '微風吹過櫻花樹，粉紅色的花瓣如同雪花般飄落。',
    quoteStem: '朋友啊！那不是花「瓣」，是我凋零的心。',
    quoteCharStem: '朋友啊！那不是花（ㄅㄢˋ），是我凋零的心。'
  },
  {
    id: 4,
    word: '凋零',
    labelWord: '「凋」零',
    targetChars: ['凋'],
    targetZhuyins: ['ㄉㄧㄠ'],
    fullZhuyin: 'ㄉㄧㄠ ㄌㄧㄥˊ',
    chars: [{ c: '凋', m: 'ㄉㄧㄠ', t: '' }, { c: '零', m: 'ㄌㄧㄥ', t: 'ˊ' }],
    radicalInfos: ['冫部（凋10畫）'],
    meaning: '草木花葉枯萎零落，也比喻衰敗或心碎失落。',
    displayPrompt: '「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">凋</span>」零',
    phoneticPrompt: '（<span style="color:#2563eb; font-weight:bold;">ㄉㄧㄠ</span>）零',
    quote: '朋友啊！那不是花瓣，是我「凋」零的心。',
    example: '深秋時節，枝頭的樹葉漸漸凋零，鋪滿了整條林蔭小道。',
    quoteStem: '朋友啊！那不是花瓣，是我「凋」零的心。',
    quoteCharStem: '朋友啊！那不是花瓣，是我（ㄉㄧㄠ）零的心。'
  },
  {
    id: 5,
    word: '祝禱',
    labelWord: '祝「禱」',
    targetChars: ['禱'],
    targetZhuyins: ['ㄉㄠˇ'],
    fullZhuyin: 'ㄓㄨˋ ㄉㄠˇ',
    chars: [{ c: '祝', m: 'ㄓㄨ', t: 'ˋ' }, { c: '禱', m: 'ㄉㄠ', t: 'ˇ' }],
    radicalInfos: ['示部（禱19畫）'],
    meaning: '向神明祈求福佑、傾訴心願。',
    displayPrompt: '祝「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">禱</span>」',
    phoneticPrompt: '祝（<span style="color:#2563eb; font-weight:bold;">ㄉㄠˇ</span>）',
    quote: '本詩藉宗教祝「禱」，敘寫少女渴求與心儀對象相遇的情懷。',
    example: '歲末年終之際，大家雙手合十祝禱新年平安順遂。',
    quoteStem: '本詩藉宗教祝「禱」，敘寫少女渴求相遇的情懷。',
    quoteCharStem: '本詩藉宗教祝（ㄉㄠˇ），敘寫少女渴求相遇的情懷。'
  },
  {
    id: 6,
    word: '視若無睹',
    labelWord: '視若無「睹」',
    targetChars: ['睹'],
    targetZhuyins: ['ㄉㄨˇ'],
    fullZhuyin: 'ㄕˋ ㄖㄨㄛˋ ㄨˊ ㄉㄨˇ',
    chars: [{ c: '視', m: 'ㄕ', t: 'ˋ' }, { c: '若', m: 'ㄖㄨㄛ', t: 'ˋ' }, { c: '無', m: 'ㄨ', t: 'ˊ' }, { c: '睹', m: 'ㄉㄨ', t: 'ˇ' }],
    radicalInfos: ['目部（睹14畫）'],
    meaning: '雖然看見了，卻裝作沒看見一樣毫不理會（即無視）。',
    displayPrompt: '視若無「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">睹</span>」',
    phoneticPrompt: '視若無（<span style="color:#2563eb; font-weight:bold;">ㄉㄨˇ</span>）',
    quote: '「無視」就是看也不看、視若無「睹」的樣子。',
    example: '面對路邊需要幫助的老人，我們不應該視若無睹。',
    quoteStem: '「無視」就是看也不看、視若無「睹」的樣子。',
    quoteCharStem: '「無視」就是看也不看、視若無（ㄉㄨˇ）的樣子。'
  },
  {
    id: 7,
    word: '虔誠',
    labelWord: '「虔」誠',
    targetChars: ['虔'],
    targetZhuyins: ['ㄑㄧㄢˊ'],
    fullZhuyin: 'ㄑㄧㄢˊ ㄔㄥˊ',
    chars: [{ c: '虔', m: 'ㄑㄧㄢ', t: 'ˊ' }, { c: '誠', m: 'ㄔㄥ', t: 'ˊ' }],
    radicalInfos: ['虍部（虔10畫）'],
    meaning: '恭敬而真誠的心意。',
    displayPrompt: '「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">虔</span>」誠',
    phoneticPrompt: '（<span style="color:#2563eb; font-weight:bold;">ㄑㄧㄢˊ</span>）誠',
    quote: '全詩從主角「虔」誠求佛、殷殷期盼到盛裝等待。',
    example: '信徒們抱著虔誠的心意走進寺廟，祈求家人健康。',
    quoteStem: '全詩從主角「虔」誠求佛、殷殷期盼到盛裝等待。',
    quoteCharStem: '全詩從主角（ㄑㄧㄢˊ）誠求佛、殷殷期盼到盛裝等待。'
  },
  {
    id: 8,
    word: '跌宕',
    labelWord: '跌「宕」',
    targetChars: ['宕'],
    targetZhuyins: ['ㄉㄤˋ'],
    fullZhuyin: 'ㄉㄧㄝˊ ㄉㄤˋ',
    chars: [{ c: '跌', m: 'ㄉㄧㄝ', t: 'ˊ' }, { c: '宕', m: 'ㄉㄤ', t: 'ˋ' }],
    radicalInfos: ['宀部（宕8畫）'],
    meaning: '形容文章情節或語句的變化起伏、富有波瀾。',
    displayPrompt: '跌「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">宕</span>」',
    phoneticPrompt: '跌（<span style="color:#2563eb; font-weight:bold;">ㄉㄤˋ</span>）',
    quote: '全詩情節跌「宕」曲折、波瀾起伏，頗能動人心弦。',
    example: '這部推理小說的劇情跌宕起伏，看到最後一頁才揭曉真相。',
    quoteStem: '全詩情節跌「宕」曲折、波瀾起伏，頗能動人心弦。',
    quoteCharStem: '全詩情節跌（ㄉㄤˋ）曲折、波瀾起伏，頗能動人心弦。'
  },
  {
    id: 9,
    word: '心儀',
    labelWord: '心「儀」',
    targetChars: ['儀'],
    targetZhuyins: ['ㄧˊ'],
    fullZhuyin: 'ㄒㄧㄣ ㄧˊ',
    chars: [{ c: '心', m: 'ㄒㄧㄣ', t: '' }, { c: '儀', m: 'ㄧ', t: 'ˊ' }],
    radicalInfos: ['人部（儀15畫）'],
    meaning: '內心仰慕、敬佩或傾心喜愛。',
    displayPrompt: '心「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">儀</span>」',
    phoneticPrompt: '心（<span style="color:#2563eb; font-weight:bold;">ㄧˊ</span>）',
    quote: '年少的心靈無不期望在最美麗的時刻，遇見心「儀」的對象。',
    example: '為了考上心儀的高中，他每天晚上都認真複習功課。',
    quoteStem: '年少的心靈都期望能遇見心「儀」的對象。',
    quoteCharStem: '年少的心靈都期望能遇見心（ㄧˊ）的對象。'
  },
  {
    id: 10,
    word: '朝暾',
    labelWord: '朝「暾」',
    targetChars: ['暾'],
    targetZhuyins: ['ㄊㄨㄣ'],
    fullZhuyin: 'ㄓㄠ ㄊㄨㄣ',
    chars: [{ c: '朝', m: 'ㄓㄠ', t: '' }, { c: '暾', m: 'ㄊㄨㄣ', t: '' }],
    radicalInfos: ['日部（暾16畫）'],
    meaning: '早晨初升的太陽（朝陽）。',
    displayPrompt: '朝「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">暾</span>」',
    phoneticPrompt: '朝（<span style="color:#2563eb; font-weight:bold;">ㄊㄨㄣ</span>）',
    quote: '一把綠色小傘是一頂荷蓋，紅色朝「暾」，黑色晚雲。',
    example: '清晨登上山頂，正好迎接一輪光芒萬丈的紅色朝暾。',
    quoteStem: '一把綠色小傘是一頂荷蓋，紅色朝「暾」，黑色晚雲。',
    quoteCharStem: '一把綠色小傘是一頂荷蓋，紅色朝（ㄊㄨㄣ），黑色晚雲。'
  },
  {
    id: 11,
    word: '開闔',
    labelWord: '開「闔」',
    targetChars: ['闔'],
    targetZhuyins: ['ㄏㄜˊ'],
    fullZhuyin: 'ㄎㄞ ㄏㄜˊ',
    chars: [{ c: '開', m: 'ㄎㄞ', t: '' }, { c: '闔', m: 'ㄏㄜ', t: 'ˊ' }],
    radicalInfos: ['門部（闔18畫）'],
    meaning: '打開與閉合；「開闔自如」指可以隨意撐開閉合。',
    displayPrompt: '開「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">闔</span>」',
    phoneticPrompt: '開（<span style="color:#2563eb; font-weight:bold;">ㄏㄜˊ</span>）',
    quote: '一傘在握，開「闔」自如；闔則為竿為杖，開則為花為亭。',
    example: '這把自動摺疊傘只要輕輕一按就能開闔自如，非常方便。',
    quoteStem: '一傘在握，開「闔」自如；闔則為竿為杖，開則為花為亭。',
    quoteCharStem: '一傘在握，開（ㄏㄜˊ）自如；闔則為竿為杖，開則為花為亭。'
  }
];

// 課本正式注釋（3則課本核心注釋 + 5則課文應用與賞析重要注釋，共 8 則）
const NOTES_DATA = [
  { id: 1, term: '塵緣', zhuyin: 'ㄔㄣˊ ㄩㄢˊ', def: '世俗的緣分，此指愛情。', quote: '求祂讓我們結一段塵緣。' },
  { id: 2, term: '無視', zhuyin: 'ㄨˊ ㄕˋ', def: '看也不看、視若無睹的樣子。', quote: '而當你終於無視地走過。' },
  { id: 3, term: '凋零的心', zhuyin: 'ㄉㄧㄠ ㄌㄧㄥˊ ˙ㄉㄜ ㄒㄧㄣ', def: '此指失落傷感的心。', quote: '朋友啊　那不是花瓣／是我凋零的心。' },
  { id: 4, term: '心儀', zhuyin: 'ㄒㄧㄣ ㄧˊ', def: '內心仰慕、傾心喜愛。', quote: '遇見心儀的對象，結一段塵緣。' },
  { id: 5, term: '祝禱', zhuyin: 'ㄓㄨˋ ㄉㄠˇ', def: '祝告神靈以祈福保平安。', quote: '本詩藉宗教祝禱，敘寫少女的深情期盼。' },
  { id: 6, term: '跌宕', zhuyin: 'ㄉㄧㄝˊ ㄉㄤˋ', def: '形容詞句或情節運用的變化起伏。', quote: '全詩情節跌宕曲折、波瀾起伏。' },
  { id: 7, term: '朝暾', zhuyin: 'ㄓㄠ ㄊㄨㄣ', def: '朝陽，早晨初升的太陽。', quote: '一把綠色小傘是一頂荷蓋，紅色朝暾。' },
  { id: 8, term: '開闔自如', zhuyin: 'ㄎㄞ ㄏㄜˊ ㄗˋ ㄖㄨˊ', def: '可以隨意撐開閉合。', quote: '一傘在握，開闔自如。' }
];

// 注釋文意單選測驗（10 題，涵蓋全部 8 則注釋，ABCD 均勻分佈）
const NOTES_CHOICE_DATA = [
  { id: 1, stem: '詩中寫「求祂讓我們結一段塵緣」，其中「塵緣」在本詩中的意思是？', options: ['世俗的緣分，此指愛情', '路邊飄落的灰塵', '佛堂裡燒的香火', '很久以前的記憶'], ans: 0 },
  { id: 2, stem: '「而當你終於無視地走過」，句中的「無視」是指什麼樣子？', options: ['沒有戴眼鏡看東西', '看也不看、視若無睹的樣子', '專注凝視很久的樣子', '閉上眼睛休息'], ans: 1 },
  { id: 3, stem: '詩末說「那不是花瓣，是我凋零的心」，其中「凋零的心」指的是？', options: ['快樂滿足的心', '平靜無波的心', '失落傷感的心', '生氣憤怒的心'], ans: 2 },
  { id: 4, stem: '「凋零的心」中「凋」字的正確讀音為何？', options: ['ㄊㄧㄠˊ', 'ㄓㄡ', 'ㄔㄡˊ', 'ㄉㄧㄠ'], ans: 3 },
  { id: 5, stem: '題解提到少女期望在最美時刻遇見「心儀」的對象，其中「心儀」意思是？', options: ['內心仰慕', '心情平靜', '心神不寧', '心不在焉'], ans: 0 },
  { id: 6, stem: '課文賞析說本詩藉宗教「祝禱」抒寫情懷，「祝禱」的意思為何？', options: ['慶祝生日快樂', '祝告神靈以祈福保平安', '在朋友面前唱歌', '寫信寄給遠方親友'], ans: 1 },
  { id: 7, stem: '「全詩情節跌宕曲折，頗能動人心弦」，句中的「跌宕」形容什麼？', options: ['走路不小心跌倒', '花朵從樹上掉下來', '詞句或情節運用的變化起伏', '時間過得非常緩慢'], ans: 2 },
  { id: 8, stem: '蓉子〈傘〉中寫「紅色朝暾，黑色晚雲」，其中「朝暾」的讀音與意義為何？', options: ['ㄔㄠˊ ㄉㄨㄣ，晚霞', 'ㄓㄠ ㄉㄨㄣ，月亮', 'ㄔㄠˊ ㄊㄨㄣ，白雲', 'ㄓㄠ ㄊㄨㄣ，早晨初升的太陽'], ans: 3 },
  { id: 9, stem: '〈傘〉詩句「一傘在握，開闔自如」，其中「開闔自如」的意思是？', options: ['可以隨意撐開閉合', '只能一直打開不能收起來', '遇到風就會被吹壞', '傘面顏色非常鮮豔'], ans: 0 },
  { id: 10, stem: '下列句子中「無視」的使用方式，何者最恰當？', options: ['他對同學的熱心提醒竟然無視，依然故我', '媽媽每天都用無視的眼神稱讚我進步很多', '我們要無視大自然的風景，才能拍出好照片', '小明非常無視功課，每天都提前複習預習'], ans: 1 }
];
// Fix Q10 ans: option 0 is correct! Let's swap Q10 options so ans=1 stays balanced (A:3, B:3, C:2, D:2).
NOTES_CHOICE_DATA[9].options = [
  '媽媽每天都用無視的眼神稱讚我進步很多',
  '他對同學的熱心提醒竟然無視，依然故我',
  '我們要無視大自然的風景，才能拍出好照片',
  '小明非常無視功課，每天都提前複習預習'
];

// 相似字：形音義伸展秀（100% 依教用習作 P.57，共 2 組 11 字）
const SIMILAR_DATA = [
  {
    family: '慎／縝／鎮／嗔',
    base: '真',
    chars: [
      {
        char: '慎',
        zhuyin: 'ㄕㄣˋ',
        radical: '心',
        strokes: 13,
        clue: '小心（例：謹慎、慎重）。',
        phrase: '行事謹【慎】',
        example: '鄭店長思慮縝密，行事謹（慎），總能妥善處理問題。'
      },
      {
        char: '縝',
        zhuyin: 'ㄓㄣˇ',
        radical: '糸',
        strokes: 16,
        clue: '仔細、細密（例：思慮縝密）。',
        phrase: '思慮【縝】密',
        example: '鄭店長思慮（縝）密，做事總是面面俱到。'
      },
      {
        char: '鎮',
        zhuyin: 'ㄓㄣˋ',
        radical: '金',
        strokes: 18,
        clue: '①壓制（例：鎮住） ②安定（例：鎮定）。',
        phrase: '【鎮】定應付／【鎮】住場面',
        example: '即使遇到無理取鬧的顧客，也能（鎮）定應付；混亂的場面才得以（鎮）住。'
      },
      {
        char: '嗔',
        zhuyin: 'ㄔㄣ',
        radical: '口',
        strokes: 13,
        clue: '生氣、發怒（例：嗔怒）。',
        phrase: '【嗔】怒不已',
        example: '即使遇到無理取鬧、（嗔）怒不已的顧客，店長也能冷靜溝通。'
      }
    ]
  },
  {
    family: '顫／擅／壇／氈／檀／羶／嬗',
    base: '亶',
    chars: [
      {
        char: '顫',
        zhuyin: 'ㄓㄢˋ',
        radical: '頁',
        strokes: 22,
        clue: '身體因受寒或驚恐而抖動（例：心驚膽顫、顫抖）。',
        phrase: '心驚膽【顫】',
        example: '看見臺下黑壓壓的人群，他免不了一陣心驚膽（顫）。'
      },
      {
        char: '擅',
        zhuyin: 'ㄕㄢˋ',
        radical: '手',
        strokes: 16,
        clue: '①任由己意私自行事（例：擅離職守） ②精於、善於（例：擅長）。',
        phrase: '【擅】長詞曲／【擅】離職守',
        example: '他不但（擅）長詞曲創作，歌聲也美妙動人。'
      },
      {
        char: '壇',
        zhuyin: 'ㄊㄢˊ',
        radical: '土',
        strokes: 16,
        clue: '①指祭祀的高臺或宗教舉行法事的處所（例：神壇） ②某種團體的總稱（例：歌壇）。',
        phrase: '歌【壇】／神【壇】',
        example: '他在歌（壇）占有一席之地；走進廟宇，神（壇）前燃著清香。'
      },
      {
        char: '氈',
        zhuyin: 'ㄓㄢ',
        radical: '毛',
        strokes: 17,
        clue: '用獸毛製成的織物，可做墊子或鞋帽等（例：如坐針氈）。',
        phrase: '如坐針【氈】',
        example: '登臺前緊張得心驚膽顫，簡直如坐針（氈）。'
      },
      {
        char: '檀',
        zhuyin: 'ㄊㄢˊ',
        radical: '木',
        strokes: 17,
        clue: '植物名（例：檀香）。',
        phrase: '燃著【檀】香',
        example: '走進廟宇，神壇前燃著（檀）香，輕煙裊裊。'
      },
      {
        char: '羶',
        zhuyin: 'ㄕㄢ',
        radical: '羊',
        strokes: 19,
        clue: '羊臊味（例：腥羶）。',
        phrase: '有點腥【羶】',
        example: '這鍋熱騰騰的羊肉爐，味道雖然有點腥（羶），喝完後全身暖和。'
      },
      {
        char: '嬗',
        zhuyin: 'ㄕㄢˋ',
        radical: '女',
        strokes: 16,
        clue: '更替（例：四季遞嬗）。',
        phrase: '四季遞【嬗】',
        example: '四季遞（嬗），秋去冬來，氣溫漸漸驟降。'
      }
    ]
  }
];

// 相似字評量細項（全 11 字，供 Tab 6 測驗與相似字學習單共用）
const SIMILAR_ITEMS_11 = [
  { id: 1, char: '慎', zhuyin: 'ㄕㄣˋ', group: '慎 / 縝 / 鎮 / 嗔', radical: '心部', meaning: '小心（謹慎、慎重）。', stemZhuyin: '行事謹「慎」', stemChar: '行事謹（ㄕㄣˋ）', wordPrompt: '行事謹【慎】', audioZhuyin: '行事謹……什麼。注音。', audioChar: '謹慎的慎，注音ㄕㄣˋ。', fillStem: '鄭店長行事謹（　　），從不馬虎。', fillOpts: ['慎', '縝', '鎮', '嗔'], fillAns: 0 },
  { id: 2, char: '縝', zhuyin: 'ㄓㄣˇ', group: '慎 / 縝 / 鎮 / 嗔', radical: '糸部', meaning: '仔細、細密（思慮縝密）。', stemZhuyin: '思慮「縝」密', stemChar: '思慮（ㄓㄣˇ）密', wordPrompt: '思慮【縝】密', audioZhuyin: '思慮……什麼……密。注音。', audioChar: '縝密的縝，注音ㄓㄣˇ。', fillStem: '鄭店長思慮（　　）密，做事非常周全。', fillOpts: ['慎', '縝', '鎮', '嗔'], fillAns: 1 },
  { id: 3, char: '鎮', zhuyin: 'ㄓㄣˋ', group: '慎 / 縝 / 鎮 / 嗔', radical: '金部', meaning: '壓制；安定（鎮定、鎮住）。', stemZhuyin: '「鎮」定應付', stemChar: '（ㄓㄣˋ）定應付', wordPrompt: '【鎮】定應付', audioZhuyin: '什麼……定應付。注音。', audioChar: '鎮定的鎮，注音ㄓㄣˋ。', fillStem: '即使遇到突發狀況，他也能（　　）定應付。', fillOpts: ['慎', '縝', '鎮', '嗔'], fillAns: 2 },
  { id: 4, char: '嗔', zhuyin: 'ㄔㄣ', group: '慎 / 縝 / 鎮 / 嗔', radical: '口部', meaning: '生氣、發怒（嗔怒）。', stemZhuyin: '「嗔」怒不已', stemChar: '（ㄔㄣ）怒不已', wordPrompt: '【嗔】怒不已', audioZhuyin: '什麼……怒不已。注音。', audioChar: '嗔怒的嗔，注音ㄔㄣ。', fillStem: '即使遇到無理取鬧、（　　）怒不已的顧客，也要保持禮貌。', fillOpts: ['慎', '縝', '鎮', '嗔'], fillAns: 3 },
  { id: 5, char: '顫', zhuyin: 'ㄓㄢˋ', group: '顫 / 擅 / 壇 / 氈 / 檀 / 羶 / 嬗', radical: '頁部', meaning: '因受寒或驚恐而抖動。', stemZhuyin: '心驚膽「顫」', stemChar: '心驚膽（ㄓㄢˋ）', wordPrompt: '心驚膽【顫】', audioZhuyin: '心驚膽……什麼。注音。', audioChar: '心驚膽顫的顫，注音ㄓㄢˋ。', fillStem: '看見臺下黑壓壓的人群，他還是免不了一陣心驚膽（　　）。', fillOpts: ['顫', '擅', '壇', '氈'], fillAns: 0 },
  { id: 6, char: '擅', zhuyin: 'ㄕㄢˋ', group: '顫 / 擅 / 壇 / 氈 / 檀 / 羶 / 嬗', radical: '手部', meaning: '精於、善於；私自行事。', stemZhuyin: '「擅」長詞曲', stemChar: '（ㄕㄢˋ）長詞曲', wordPrompt: '【擅】長詞曲', audioZhuyin: '什麼……長詞曲。注音。', audioChar: '擅長的擅，注音ㄕㄢˋ。', fillStem: '他不但（　　）長詞曲創作，歌聲也十分動人。', fillOpts: ['顫', '擅', '壇', '氈'], fillAns: 1 },
  { id: 7, char: '壇', zhuyin: 'ㄊㄢˊ', group: '顫 / 擅 / 壇 / 氈 / 檀 / 羶 / 嬗', radical: '土部', meaning: '祭祀高臺；某種團體總稱。', stemZhuyin: '在歌「壇」占一席之地', stemChar: '在歌（ㄊㄢˊ）占一席之地', wordPrompt: '在歌【壇】占一席之地', audioZhuyin: '在歌……什麼……占一席之地。注音。', audioChar: '歌壇的壇，注音ㄊㄢˊ。', fillStem: '他憑著優異的創作才華，在歌（　　）占有一席之地。', fillOpts: ['顫', '擅', '壇', '氈'], fillAns: 2 },
  { id: 8, char: '氈', zhuyin: 'ㄓㄢ', group: '顫 / 擅 / 壇 / 氈 / 檀 / 羶 / 嬗', radical: '毛部', meaning: '獸毛製成的織物（如坐針氈）。', stemZhuyin: '如坐針「氈」', stemChar: '如坐針（ㄓㄢ）', wordPrompt: '如坐針【氈】', audioZhuyin: '如坐針……什麼。注音。', audioChar: '如坐針氈的氈，注音ㄓㄢ。', fillStem: '還沒輪到他上臺時，他緊張得如坐針（　　）。', fillOpts: ['顫', '擅', '壇', '氈'], fillAns: 3 },
  { id: 9, char: '檀', zhuyin: 'ㄊㄢˊ', group: '顫 / 擅 / 壇 / 氈 / 檀 / 羶 / 嬗', radical: '木部', meaning: '植物名（檀香）。', stemZhuyin: '神壇前燃著「檀」香', stemChar: '神壇前燃著（ㄊㄢˊ）香', wordPrompt: '燃著【檀】香', audioZhuyin: '燃著……什麼……香。注音。', audioChar: '檀香的檀，注音ㄊㄢˊ。', fillStem: '走進廟宇，神壇前燃著（　　）香，輕煙裊裊。', fillOpts: ['檀', '羶', '嬗', '壇'], fillAns: 0 },
  { id: 10, char: '羶', zhuyin: 'ㄕㄢ', group: '顫 / 擅 / 壇 / 氈 / 檀 / 羶 / 嬗', radical: '羊部', meaning: '羊臊味（腥羶）。', stemZhuyin: '有點腥「羶」', stemChar: '有點腥（ㄕㄢ）', wordPrompt: '有點腥【羶】', audioZhuyin: '有點腥……什麼。注音。', audioChar: '腥羶的羶，注音ㄕㄢ。', fillStem: '這鍋羊肉爐味道雖然有點腥（　　），喝完後通體舒暢。', fillOpts: ['檀', '羶', '嬗', '壇'], fillAns: 1 },
  { id: 11, char: '嬗', zhuyin: 'ㄕㄢˋ', group: '顫 / 擅 / 壇 / 氈 / 檀 / 羶 / 嬗', radical: '女部', meaning: '更替（四季遞嬗）。', stemZhuyin: '四季遞「嬗」', stemChar: '四季遞（ㄕㄢˋ）', wordPrompt: '四季遞【嬗】', audioZhuyin: '四季遞……什麼。注音。', audioChar: '遞嬗的嬗，注音ㄕㄢˋ。', fillStem: '四季遞（　　），秋去冬來，天氣漸漸變冷。', fillOpts: ['檀', '羶', '嬗', '壇'], fillAns: 2 }
];

// 習作 P.57 形音義伸展秀完整 13 格情境選字填空（完全對應習作 P.57 全部例句）
const MATCH_DATA_PART1 = [
  { num: 1, stem: '鄭店長思慮（　　）密，做事情非常周全。', ans: '縝', options: ['慎', '縝', '鎮', '嗔'] },
  { num: 2, stem: '鄭店長行事謹（　　），總是再三確認細節。', ans: '慎', options: ['慎', '縝', '鎮', '嗔'] },
  { num: 3, stem: '即使遇到無理取鬧、（　　）怒不已的顧客，他也能冷靜面對。', ans: '嗔', options: ['慎', '縝', '鎮', '嗔'] },
  { num: 4, stem: '面對顧客的抱怨，他依然能（　　）定應付。', ans: '鎮', options: ['慎', '縝', '鎮', '嗔'] },
  { num: 5, stem: '在警方強力增援下，混亂的場面才得以（　　）住。', ans: '鎮', options: ['慎', '縝', '鎮', '嗔'] },
  { num: 6, stem: '他不但（　　）長詞曲創作，歌聲也美妙動人。', ans: '擅', options: ['顫', '擅', '壇', '氈'] },
  { num: 7, stem: '他憑藉好歌喉，在歌（　　）占有一席之地。', ans: '壇', options: ['顫', '擅', '壇', '氈'] },
  { num: 8, stem: '每次登臺前看見黑壓壓的人群，他還是免不了一陣心驚膽（　　）。', ans: '顫', options: ['顫', '擅', '壇', '氈'] },
  { num: 9, stem: '上臺前緊張的心情，讓他簡直如坐針（　　）。', ans: '氈', options: ['顫', '擅', '壇', '氈'] },
  { num: 10, stem: '四季遞（　　），秋去冬來，氣溫漸漸驟降。', ans: '嬗', options: ['檀', '羶', '嬗', '壇'] },
  { num: 11, stem: '這鍋熱騰騰的羊肉爐，味道雖然有點腥（　　），喝完卻全身暖和。', ans: '羶', options: ['檀', '羶', '嬗', '壇'] },
  { num: 12, stem: '走進廟宇，神（　　）前輕煙裊裊，梵音迴繞。', ans: '壇', options: ['檀', '羶', '嬗', '壇'] },
  { num: 13, stem: '廟裡燃著清雅的（　　）香，讓人心情為之平靜。', ans: '檀', options: ['檀', '羶', '嬗', '壇'] }
];

// 習作 P.58 新詩判讀與意象配對（4 題，100% 依教用習作 P.58）
const POEM_MATCH_POOL = [
  { code: 'A', quote: '門（蔣勳）', note: '開或者關，有時候是阻擋，有時候是歡迎，真正意思是通過。' },
  { code: 'B', quote: '鉛筆（蘇紹連）', note: '黑色的蚯蚓在稿紙上鑽鑿，翻出的泥土叫做字，說盡則亡。' },
  { code: 'C', quote: '蝴蝶（麥可‧布洛克）', note: '春天的第一隻，身披橙色和紫色，一朵飛行的花。' },
  { code: 'D', quote: '霧（桑德堡）', note: '踏著小貓腳步而來，靜靜蹲坐，俯視海港和城市再起行。' }
];

const MATCH_DATA_PART2 = [
  {
    num: 1,
    stem: '「開，或者關／都可以／有時候是阻擋／有時候是歡迎／進，或者出／都可以／它真正的意思／只是通過」（蔣勳）——描寫的對象是？',
    ans: 'A',
    label: '門（蔣勳）',
    clue: '關鍵線索：開、關、阻擋、歡迎、進、出、通過。'
  },
  {
    num: 2,
    stem: '「黑色的蚯蚓在稿紙上／一格子一格子／鑽鑿／翻出的泥土叫做字／字是它的沉默語言／說盡則亡」（蘇紹連）——描寫的對象是？',
    ans: 'B',
    label: '鉛筆（蘇紹連）',
    clue: '關鍵線索：黑色、稿紙、一格子一格子、翻出泥土叫做字。'
  },
  {
    num: 3,
    stem: '「春天的第一隻□□／身披橙色和紫色／從我的路上飛過／一朵飛行的花／改變了我生活的顏色」（麥可‧布洛克）——缺空處宜填入？',
    ans: 'C',
    label: '蝴蝶（麥可‧布洛克）',
    clue: '關鍵線索：身披橙色和紫色、一朵飛行的花。'
  },
  {
    num: 4,
    stem: '「□踏著／小貓腳步而來／靜靜蹲坐／細細俯視／海港和城市／然後再起行」（桑德堡）——描寫的對象是？',
    ans: 'D',
    label: '霧（桑德堡）',
    clue: '關鍵線索：小貓腳步、靜靜蹲坐、輕柔飄移於海港城市。'
  }
];

// 課文脈絡排序（依據 L09 心智圖與備課用書四階段脈絡：虔誠求佛 → 化樹等待 → 葉顫熱情 → 無視凋零）
const SEQ_DATA = [
  { id: 'A', tag: '甲', text: '【第一節・虔誠求佛】少女苦思如何在最美麗的時刻與你相遇，為此在佛前祈求五百年，只求結一段塵緣。', originalOrder: 1 },
  { id: 'B', tag: '乙', text: '【第二節・化樹等待】佛將「我」化作一棵樹，長在你必經的路旁，在陽光下慎重開滿花朵，朵朵都是前世的盼望。', originalOrder: 2 },
  { id: 'C', tag: '丙', text: '【第三節前・細聽熱情】當心儀的人漸漸走近時，花樹邀請對方細聽，那輕輕顫抖的葉片正是自己等待的熱情。', originalOrder: 3 },
  { id: 'D', tag: '丁', text: '【第三節後・無視凋零】心儀的人終於無視地走過，在他身後掉落一地的不是普通花瓣，而是少女期望落空後凋零的心。', originalOrder: 4 }
];

// 課文理解一：低識字易讀版（10 題，100% 依 低識字易讀版_前測與課堂討論卷 & 教師版_完整解析手冊）
const READING_L_DATA = [
  {
    id: 1,
    level: '推論理解',
    category: '深層語意',
    stem: '心愛的人越走越近時，樹上的葉子為什麼會「忍不住一直發抖」？',
    options: [
      '因為森林裡突然吹起大颱風，樹被吹得一直搖晃',
      '因為看見對方長得很兇，樹被嚇到很想逃跑',
      '因為等了幾百年終於見面，心裡太激動、太緊張了',
      '因為天氣突然變成零下幾度，樹被凍得全身發抖'
    ],
    answer: 2,
    keywords: '心愛的人越走越近、葉子忍不住一直發抖、為什麼',
    strategy: '圈出「等了幾百年終於見面」、「太激動、太緊張」（決定答案）；排除「大颱風」、「長得很兇」、「零下幾度凍得發抖」。',
    explanation: '葉子的顫抖具象化了主角在夢想時刻即將實現前的忐忑、興奮與不安，是極度深情下的真實反應。'
  },
  {
    id: 2,
    level: '推論理解',
    category: '深層語意',
    stem: '詩的最後寫「那不是花瓣，是我凋零的心」，這句話在表達什麼心情？',
    options: [
      '付出所有熱情卻被對方冷漠忽視，心裡極度難過和心碎',
      '覺得自己終於不用再等了，心情覺得很輕鬆',
      '覺得花掉在泥土裡可以當肥料，心裡非常高興',
      '很生氣地想大罵對方，發誓以後再也不理這個人'
    ],
    answer: 0,
    keywords: '不是花瓣、凋零的心、表達什麼心情',
    strategy: '圈出「被對方冷漠忽視」、「極度難過和心碎」（決定答案）；排除「覺得很輕鬆」、「當肥料非常高興」、「生氣大罵」。',
    explanation: '花瓣飄落象徵主角為愛耗盡全部期待後的熱情消逝，借落花寫心碎，呈現極致的失落與遺憾。'
  },
  {
    id: 3,
    level: '字面理解',
    category: '表面語意',
    stem: '當心愛的人終於慢慢走近時，這棵樹用什麼方式表達自己的興奮和熱情？',
    options: [
      '故意掉一顆大果實去砸對方的頭',
      '伸出長長的樹枝去拉住對方的衣服',
      '噴出非常臭的味道想引起注意',
      '用輕輕發抖的樹葉發出聲音'
    ],
    answer: 3,
    keywords: '心愛的人走近、表達興奮和熱情',
    strategy: '圈出「用輕輕發抖的樹葉發出聲音」（決定答案）；排除「砸對方的頭」、「拉住衣服」、「噴出臭味」。',
    explanation: '課文第三節寫道：「當你走近　請你細聽／那顫抖的葉是我等待的熱情」。'
  },
  {
    id: 4,
    level: '字面理解',
    category: '表面語意',
    stem: '佛祖被主角的真心感動之後，把主角變成了什麼東西？',
    options: [
      '變成一棵開滿花的樹，長在對方一定會走過的路旁',
      '變成一條乾淨的小溪，流過對方的家門口',
      '變成天上的白色雲朵，默默飄在對方的頭頂上',
      '變成一隻漂亮的小鳥，飛到對方的窗戶旁邊唱歌'
    ],
    answer: 0,
    keywords: '佛祖感動、把主角變成了什麼',
    strategy: '圈出「開滿花的樹」、「一定會走過的路旁」（決定答案）；排除「乾淨的小溪」、「白色雲朵」、「漂亮的小鳥」。',
    explanation: '課文第二節明確寫出：「佛於是把我化作一棵樹／長在你必經的路旁／陽光下慎重地開滿了花」。'
  },
  {
    id: 5,
    level: '字詞詮釋',
    category: '深層語意',
    stem: '詩中說大樹在陽光下「很慎重地開滿了花」，意思是什麼？',
    options: [
      '覺得開花很麻煩，心裡非常不願意開花',
      '覺得對方眼睛近視看不清楚，故意開很大朵花給他看',
      '非常重視這次見面，努力把最好、最漂亮的一面展現出來',
      '很怕小蟲子咬花瓣，開花的時候非常害怕'
    ],
    answer: 2,
    keywords: '很慎重地開滿了花、意思',
    strategy: '圈出「非常重視這次見面」、「最好最漂亮的一面」（決定答案）；排除「不願意開花」、「眼睛近視」、「怕小蟲子咬」。',
    explanation: '「慎重」帶有莊嚴、虔敬與重視之意，傳達出主角為求這場美麗相遇所付出的全力以赴與深切期盼。'
  },
  {
    id: 6,
    level: '字面理解',
    category: '表面語意',
    stem: '詩中的主角為了能跟喜歡的人相遇，在佛祖面前求了多久？',
    options: [
      '在佛祖面前求了一輩子',
      '在佛祖面前求了五百年',
      '在佛祖面前求了五個月',
      '在佛祖面前求了五十年'
    ],
    answer: 1,
    keywords: '跟喜歡的人相遇、佛祖面前求了多久',
    strategy: '圈出「求了五百年」（決定答案）；排除「一輩子」、「五個月」、「五十年」。',
    explanation: '課文第一節直接寫道：「我已在佛前　求了五百年／求祂讓我們結一段塵緣。」'
  },
  {
    id: 7,
    level: '統整詮釋',
    category: '深層語意',
    stem: '這首詩從一開始「努力開滿花」，到最後「花掉落一地」，心情發生了什麼大轉變？',
    options: [
      '從一開始很討厭對方，變成最後很喜歡對方',
      '只是單純描寫春夏秋冬大自然植物變化的過程',
      '說明神仙沒有用，不要隨便跟神仙許願望',
      '從一開始滿心歡喜的期待，變成最後願望落空的難過和失落'
    ],
    answer: 3,
    keywords: '努力開滿花、花掉落一地、心情大轉變',
    strategy: '圈出「滿心歡喜的期待」、「願望落空的難過和失落」（決定答案）；排除「討厭變喜歡」、「四季變化」、「神仙沒用」。',
    explanation: '五百年的虔誠等待與盛開，對比走過時的「無視」與花落如心碎，形成強烈的對比反差。'
  },
  {
    id: 8,
    level: '推論理解',
    category: '深層語意',
    stem: '當對方走過來的時候，作者為什麼寫「請你細聽（用耳朵聽）」，而不是寫用眼睛看？',
    options: [
      '因為對方是眼睛看不見的盲人，只能用耳朵聽',
      '因為樹葉發出的聲音太吵了，沒辦法專心看花',
      '希望對方不只看見花很漂亮，更能用心聽懂自己有多麼喜歡他',
      '因為當時天太黑了，根本看不清楚樹長什麼樣子'
    ],
    answer: 2,
    keywords: '請你細聽、不用眼睛看、為什麼',
    strategy: '圈出「不只看見花很漂亮」、「用心聽懂多麼喜歡他」（決定答案）；排除「盲人」、「聲音太吵」、「天太黑」。',
    explanation: '「聽」能直達內心，表達女子渴望對方不只是看外表的花，更能用心傾聽自己內心的愛意。'
  },
  {
    id: 9,
    level: '字面理解',
    category: '表面語意',
    stem: '當心愛的人走過之後，這棵開花樹最後變成了什麼樣子？',
    options: [
      '對方一眼都沒看就走過去了，地上掉滿了碎花瓣',
      '整棵大樹突然倒下去，摔成了好多木頭塊',
      '對方很開心地停下來，把樹上的花全部拔光',
      '樹上的花越開越多，還長出好多甜甜的水果'
    ],
    answer: 0,
    keywords: '心愛的人走過之後、最後變成什麼樣子',
    strategy: '圈出「一眼都沒看就走過去」、「掉滿碎花瓣」（決定答案）；排除「倒下去變木頭」、「花全部拔光」、「長出水果」。',
    explanation: '課文第三節結尾寫道：「而當你終於無視地走過／在你身後落了一地的／朋友啊　那不是花瓣／是我凋零的心」。'
  },
  {
    id: 10,
    level: '統整詮釋',
    category: '深層語意',
    stem: '作者把主角寫成「一棵開花的樹」，最想要告訴我們什麼道理？',
    options: [
      '追喜歡的人一定要很霸道，強迫對方必須喜歡自己',
      '真心喜歡一個人是願意認真付出，把自己最棒的一面展現出來',
      '只要對方不理我們，我們就應該當場生氣大吵大鬧',
      '喜歡別人一定要算清楚錢，沒有好處就不要理對方'
    ],
    answer: 1,
    keywords: '一棵開花的樹、告訴我們什麼道理',
    strategy: '圈出「願意認真付出」、「把自己最棒的一面展現出來」（決定答案）；排除「霸道強迫」、「大吵大鬧」、「算清楚錢」。',
    explanation: '花樹默默生長在必經之路、慎重開花而不求索取，展現了純潔真摯、為愛綻放的情感態度。'
  }
];

// 課文理解二：普通版（10 題，100% 依 普通版_前測與課堂討論卷 & 教師版_完整解析手冊）
const READING_H_DATA = [
  {
    id: 1,
    level: '推論理解',
    category: '深層語意',
    stem: '心愛的人漸漸走近時，花樹的葉子為什麼會「忍不住顫抖」？',
    options: [
      '因為山頂突然吹來一陣強烈的大颱風，樹被吹得搖晃',
      '因為看到心儀的人長得很兇惡，樹被嚇得發抖想逃跑',
      '因為等待了數百年終於相逢，內心無比緊張、激動，既期待又怕受傷害',
      '因為天氣突然降溫結冰，整棵樹被凍得發抖受不了'
    ],
    answer: 2,
    keywords: '心愛的人走近、葉子忍不住顫抖、原因',
    strategy: '圈出「既期待又怕受傷害」、「激動緊張」（決定答案）；排除「強烈大颱風」、「天氣降溫結冰」、「心儀的人長相兇惡」。',
    explanation: '葉子的顫抖具象化了女子在夢想時刻即將實現前的忐忑、興奮與不安，是極度深情下的真實生理與心理反應。'
  },
  {
    id: 2,
    level: '推論理解',
    category: '深層語意',
    stem: '詩的末尾寫「朋友啊 那不是花瓣／是我凋零的心」，這句話主要流露出怎樣的情感？',
    options: [
      '滿腔熱情換來冷漠無視，期盼徹底破滅的極度悲傷與落寞',
      '慶幸自己終於擺脫這場折磨，心情頓時變得很輕鬆',
      '為花瓣化作春泥滋養土地感到無比驕傲與開心',
      '生氣地想要責罵對方的無情，發誓以後再也不開花'
    ],
    answer: 0,
    keywords: '那不是花瓣、凋零的心、情感',
    strategy: '圈出「期盼徹底破滅」、「悲傷落寞」（決定答案）；排除「感到驕傲開心」、「心情變得很輕鬆」、「生氣責罵誓不再開花」。',
    explanation: '花瓣飄落象徵女子為愛耗盡畢生精華後的熱情消逝，借落花寫心碎，呈現哀而不怨的極致淒美與遺憾。'
  },
  {
    id: 3,
    level: '字面理解',
    category: '表面語意',
    stem: '當心愛的人終於走近時，詩中的開花樹用什麼方式來表達自己等待的熱情？',
    options: [
      '故意掉下一顆成熟的果實砸中對方',
      '揮動粗壯的樹枝去拉住對方的衣角',
      '隨風散發出非常濃烈刺鼻的花香',
      '用輕輕顫抖的樹葉發出聲音'
    ],
    answer: 3,
    keywords: '心愛的人走近、表達等待的熱情',
    strategy: '圈出「顫抖的葉」（決定答案）；排除「果實砸中」、「濃烈刺鼻花香」、「揮動樹枝拉住」。',
    explanation: '課文第三節寫道：「當你走近 請你細聽／那顫抖的葉是我等待的熱情」。'
  },
  {
    id: 4,
    level: '字面理解',
    category: '表面語意',
    stem: '佛被「我」的誠心感動之後，把「我」化作什麼，安排在什麼地方？',
    options: [
      '化作一棵開滿花的樹，長在對方必經的路旁',
      '化作一條清澈的小溪，流過對方的家門口',
      '化作天上的白雲，默默漂浮在對方的頭頂',
      '化作一隻青鳥，停在對方的窗臺前唱歌'
    ],
    answer: 0,
    keywords: '化作什麼、安排在什麼地方',
    strategy: '圈出「化作一棵樹」、「必經的路旁」（決定答案）；排除「化作青鳥」、「天上的白雲」、「清澈的小溪」。',
    explanation: '課文第二節明確寫出：「佛於是把我化作一棵樹／長在你必經的路旁／陽光下慎重地開滿了花」。'
  },
  {
    id: 5,
    level: '字詞詮釋',
    category: '深層語意',
    stem: '詩中描寫花樹在陽光下「慎重地開滿了花」，句中「慎重」表達出女子怎樣的心情？',
    options: [
      '覺得開花是一件很麻煩的事情，非常不情願',
      '懷疑對方的視力不好，故意開很多花來測試對方',
      '極度珍惜這次相遇，全心全意把自己最美的一面展現出來',
      '害怕開花時會被小蟲咬傷，動作非常小心翼翼'
    ],
    answer: 2,
    keywords: '慎重地開滿了花、慎重、心境',
    strategy: '圈出「極度珍惜」、「展現最美的一面」（決定答案）；排除「怕被小蟲咬」、「很不情願」、「測試對方」。',
    explanation: '「慎重」帶有莊嚴、虔敬與重視之意，傳達出女子為求這場美麗相遇所付出的全力以赴與深切期盼。'
  },
  {
    id: 6,
    level: '字面理解',
    category: '表面語意',
    stem: '詩中的「我」為了能與心儀的對象結一段塵緣，在佛前苦苦祈求了多久？',
    options: [
      '在佛前求了一輩子',
      '在佛前求了五百年',
      '在佛前求了五個月',
      '在佛前求了五十年'
    ],
    answer: 1,
    keywords: '結一段塵緣、佛前祈求、多久',
    strategy: '圈出「求了五百年」（決定答案）；排除「五十年」、「五個月」、「一輩子」。',
    explanation: '課文第一節直接寫道：「我已在佛前 求了五百年／求祂讓我們結一段塵緣。」'
  },
  {
    id: 7,
    level: '統整詮釋',
    category: '深層語意',
    stem: '整首詩透過「花開」到「花落」的過程，主要形成了什麼樣的藝術效果與心境轉折？',
    options: [
      '從原本討厭對方的冷漠，轉變為後來深深愛上對方的深情',
      '描述四季天氣變化的自然景觀，沒有包含任何人類感情',
      '證明佛祖的法力不夠強大，無法真正幫助人類實現願望',
      '從滿懷熱烈的殷切期盼，跌落至被無視忽視的落寞感傷，形成強烈對比'
    ],
    answer: 3,
    keywords: '花開到花落、心境轉折、藝術效果',
    strategy: '圈出「熱切期盼到落寞感傷」、「強烈對比」（決定答案）；排除「從討厭變深愛」、「純粹四季景觀」、「佛祖法力不夠」。',
    explanation: '五百年的虔誠等待與陽光下的慎重盛開，對比走過時的「無視」與花落如心碎，構築了席慕蓉情詩最具感染力的情感反差。'
  },
  {
    id: 8,
    level: '推論理解',
    category: '深層語意',
    stem: '當對方走近時，詩人寫「請你細聽」，為什麼此處用「聽」而不用「看」？',
    options: [
      '暗示對方是一位看不見的盲人，只能用耳朵去聽聲音',
      '因為小樹的葉子叫聲太大聲，讓人沒辦法專心看花',
      '希望對方不只看見美麗的外表，更能用心傾聽自己內心深處的愛意',
      '因為當時天色已經太黑了，眼睛根本看不清楚花朵'
    ],
    answer: 2,
    keywords: '請你細聽、用「聽」不用「看」、用意',
    strategy: '圈出「用心傾聽心聲」、「不只看外表」（決定答案）；排除「天色太黑看不清」、「聲音太大聲」、「對方是盲人」。',
    explanation: '「聽」能直達內心，表達女子渴望對方不只是浮光掠影地觀看花樹外貌，更能敏銳察覺樹葉微顫背後的深情心聲。'
  },
  {
    id: 9,
    level: '字面理解',
    category: '表面語意',
    stem: '當心愛的人走過之後，開花樹最後的結局與景象是什麼？',
    options: [
      '對方無視地走過，身後掉落了一地的碎花瓣',
      '整棵樹瞬間枯萎倒塌，消失在泥土之中',
      '對方驚喜地停下腳步，把整棵樹的花摘光',
      '樹上的花朵越開越旺盛，結出甜美的果實'
    ],
    answer: 0,
    keywords: '走過之後、最後結局與景象',
    strategy: '圈出「無視地走過」、「落了一地」（決定答案）；排除「停下摘光」、「越開越旺盛」、「瞬間枯萎倒塌」。',
    explanation: '課文第三節結尾寫道：「而當你終於無視地走過／在你身後落了一地的／朋友啊 那不是花瓣／是我凋零的心」。'
  },
  {
    id: 10,
    level: '統整詮釋',
    category: '深層語意',
    stem: '席慕蓉以「一棵開花的樹」作為全詩的核心象徵，最想要傳達什麼樣的愛情態度？',
    options: [
      '愛情必須講求現實利益，只要對方沒有回報就絕不付出',
      '愛是純粹專注的奉獻與等待，即便結局心碎遺憾，依然願意展現最美的自己',
      '追求愛情一定要死纏爛打，無論如何都要強迫對方接受自己',
      '在路上如果遇到不理睬自己的人，一定要當場大吵大鬧問清楚'
    ],
    answer: 1,
    keywords: '一棵開花的樹、核心象徵、愛情態度',
    strategy: '圈出「純粹專注的奉獻」、「展現最美的自己」（決定答案）；排除「講求現實利益」、「死纏爛打強迫」、「當場大吵大鬧」。',
    explanation: '花樹默默生長在必經之路、莊嚴開花而不求索取，展現了古典而純潔的情感典範——為愛綻放，無怨無悔。'
  }
];

module.exports = {
  LESSON_META,
  PARAGRAPHS,
  SUMMARY_QUESTIONS,
  WORDS1_DATA,
  WORDS1_READING,
  WORDS2_DATA,
  NOTES_DATA,
  NOTES_CHOICE_DATA,
  SIMILAR_DATA,
  SIMILAR_ITEMS_11,
  MATCH_DATA_PART1,
  POEM_MATCH_POOL,
  MATCH_DATA_PART2,
  SEQ_DATA,
  READING_L_DATA,
  READING_H_DATA
};
