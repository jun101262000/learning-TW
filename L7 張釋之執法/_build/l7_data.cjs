// L7 張釋之執法 核心教材與題庫資料模組（供電子書與 Word 學習單共用）
'use strict';

const LESSON_META = {
  lessonKey: '115上B3L7',
  lessonTitle: '第7課 司馬遷〈張釋之執法〉',
  shortTitle: '張釋之執法',
  author: '司馬遷',
  gradeLabel: '國文二上 第七課〈張釋之執法〉'
};

const PARAGRAPHS = [
  {
    id: 1,
    badge: '第一段 ‧ 事件緣起 ‧ 中渭橋驚馬',
    text: '釋之為廷尉。上行，出中渭橋，有一人從橋下走出，乘輿馬驚。於是使騎捕，屬之廷尉。',
    translation: '張釋之擔任廷尉。有一次，皇上出巡經過中渭橋，有一個人從橋下跑出來，驚嚇到天子座車的馬。於是皇上派騎兵去追捕，把他交給廷尉治罪。',
    questions: [
      {
        num: 1,
        type: '擷取訊息',
        q: '文中的縣人觸犯了什麼法？張釋之對他的判決又是什麼？',
        a: '(1) 文中縣人觸犯禁止通行的命令，使皇帝的馬匹受到驚嚇。\n(2) 張釋之判縣人要繳交罰金。'
      }
    ]
  },
  {
    id: 2,
    badge: '第二段 ‧ 依法審判 ‧ 縣人供詞與判決',
    text: '釋之治問。曰：「縣人來，聞蹕，匿橋下。久之，以為行已過，即出，見乘輿車騎即走耳。」廷尉奏當：「一人犯蹕，當罰金。」',
    translation: '釋之審問那個人，那人說：「我是縣裡的人，來到這裡，聽說皇上出巡，禁止通行，便躲在橋下。過了很久，以為出巡的隊伍已經通過了，就出來。結果一看到皇上的車駕，我便立刻跑走了。」廷尉向皇上報告他的判決：「這個人觸犯禁止通行的命令，判處他罰金。」',
    questions: [
      {
        num: 2,
        type: '擷取訊息',
        q: '從縣人的供詞中，何處可以看出他驚動皇帝座車是無心之過？',
        a: '「久之，以為行已過，即出，見乘輿車騎即走耳」（過了很久，以為出巡的隊伍已經通過了，就出來。結果一看到皇上的車駕，我便立刻跑走了）。'
      }
    ]
  },
  {
    id: 3,
    badge: '第三段 ‧ 衝突高潮 ‧ 文帝震怒不滿',
    text: '文帝怒曰：「此人親驚吾馬，吾馬賴柔和，令他馬，固不敗傷我乎？而廷尉乃當之罰金！」',
    translation: '文帝很生氣地說：「這個人驚嚇到我的馬兒，幸虧我的馬兒性情柔順溫和，假使換成別的馬，難道不會傷害到我嗎？但是廷尉居然只判處他罰金！」',
    questions: [
      {
        num: 3,
        type: '文意推論',
        q: '文帝對張釋之判決的反應為何？',
        a: '不滿而憤怒，認為應加重縣人的罪罰。'
      },
      {
        num: 4,
        type: '文意推論',
        q: '文帝認為犯蹕之人應該重罰的原因為何？',
        a: '由「此人親驚吾馬」可知，文帝認為此人犯下大不敬之罪，如果不是他的馬溫順柔和，他可能會受傷，所以應當重罰。'
      }
    ]
  },
  {
    id: 4,
    badge: '第四段 ‧ 據理力爭 ‧ 法治論述與文帝認同',
    text: '釋之曰：「法者，天子所與天下公共也。今法如此而更重之，是法不信於民也。且方其時，上使立誅之則已。今既下廷尉，廷尉，天下之平也，一傾而天下用法皆為輕重，民安所錯其手足？唯陛下察之。」良久，上曰：「廷尉當是也。」',
    translation: '釋之說：「法律是天子要跟天下人共同遵守的，現在法律的規定是這樣，卻（或作「假如」）加重他的罪，這法律就不被人民信任了。況且當時，皇上假使（或作「派人」）立刻殺了他，也就算了，但是現在既然交付給廷尉來治罪，而廷尉是天下執法的標準，一旦偏斜不正，那麼國家執行法律時都將因此而有或輕或重的差別。這樣的話，人民豈不是要手足無措嗎？希望陛下明察。」過了很久，皇上才說：「廷尉的判決是正確的。」',
    questions: [
      {
        num: 5,
        type: '文意推論',
        q: '張釋之堅持原判，所依據的原則為何？',
        a: '(1)「法者，天子所與天下公共也」─法律之前，人人平等。\n(2)「廷尉，天下之平也，一傾而天下用法皆為輕重，民安所錯其手足」─執法者皆須依法公正判決。'
      },
      {
        num: 6,
        type: '文意推論',
        q: '從「且方其時，上使立誅之則已」，可以看出君權時代皇帝的權勢如何？',
        a: '皇帝擁有至高無上的權力，可憑個人情緒或好惡，掌握生殺大權，不受國家制定的法律約束。'
      },
      {
        num: 7,
        type: '延伸思考',
        q: '張釋之說：「且方其時，上使立誅之則已。」你認為這樣說妥不妥當？請說說你的看法。',
        a: '張釋之處在君主專制時代，皇帝有「立誅之」的權力，符合當時觀念；但依「法者，天子所與天下公共也」，不經審判就處死畢竟不合法，會使人民不再信任法律。'
      },
      {
        num: 8,
        type: '延伸思考',
        q: '文末，漢文帝思考「良久」，他可能在想什麼？【問題討論二】',
        a: '文帝要加重刑罰的話已說出口，收回成命恐有損皇帝威嚴，但張釋之言之有理，經過一番內心掙扎後，最後決定尊重法律。'
      },
      {
        num: 9,
        type: '文意推論',
        q: '文帝由盛怒到聽完張釋之的辯駁，最後說：「廷尉當是也。」從這個轉變可看出文帝是怎樣的一位君主？',
        a: '文帝有採納忠言、尊重法律的雅量，是位善於管理情緒，且從善如流的明君。'
      }
    ]
  }
];

const SUMMARY_QUESTIONS = [
  {
    num: 10,
    type: '文意推論',
    q: '從本文可以看出張釋之是個什麼樣的官吏？',
    a: '君權時代，伴君如伴虎。張釋之在皇帝盛怒之下，還敢據理力爭，可看出他忠於職守，不畏強權，膽識過人。'
  },
  {
    num: 11,
    type: '寫作手法',
    q: '本文由多段對話所構成，這樣的寫法有何作用？',
    a: '(1) 藉對話推展情節。\n(2) 避免平鋪直敘，增加臨場感，使人如聞其聲，如見其人。\n(3) 凸顯人物形象：犯人─惶恐；張釋之─剛正不阿、不卑不亢；文帝─能察納雅言。'
  },
  {
    num: 12,
    type: '文意推論',
    q: '這篇文章記述縣人、文帝及張釋之三個人的談話，這三個人說話的語氣有什麼不同？【問題討論一】',
    a: '(1) 犯人：語句短促，表現出惶恐、緊張、害怕的心情。\n(2) 文帝：完全是皇帝的語氣，表現出不滿、生氣的心理。\n(3) 張釋之：理直氣壯，不卑不亢，表現出從容不迫的態度。'
  },
  {
    num: 13,
    type: '延伸思考',
    q: '張釋之對於「法」，有什麼重要的見解？在現今社會是不是仍有存在的價值？【問題討論三】',
    a: '(1) 天子須與天下人共同遵守法律，不可憑情緒處置；並須尊重司法權責，維持公正標準。\n(2) 依然適用於現代社會，司法不應受政治干預，公正獨立至關重要。'
  },
  {
    num: 14,
    type: '延伸思考',
    q: '想一想，若「法不信於民」（法律不被人民所信任），會衍生出什麼問題？',
    a: '(1) 政府失去威信，人民覺得無須守法，社會秩序崩盤瓦解。\n(2) 有權勢者可能透過關說、賄賂威脅利誘執法者，為所欲為。'
  }
];

// 詞語一（7 組，依使用者指示圖片先留空 img: ''）
const WORDS1_DATA = [
  {
    id: 1,
    word: '法律',
    zhuyin: 'ㄈㄚˇ ㄌㄩˋ',
    chars: [{ c: '法', m: 'ㄈㄚ', t: 'ˇ' }, { c: '律', m: 'ㄌㄩ', t: 'ˋ' }],
    targetChars: ['法', '律'],
    targetZhuyins: ['ㄈㄚˇ', 'ㄌㄩˋ'],
    fullZhuyin: 'ㄈㄚˇ ㄌㄩˋ',
    distractors: ['去', '津', '筆'],
    radicalInfos: ['水部（8畫）', '彳部（9畫）'],
    meaning: '國家制定的規章制度，每個人都要共同遵守。',
    quizMeaning: '國家制定的規章制度，每個人都要共同遵守。',
    phrases: ['遵守法律', '法律規定'],
    quote: '法律是天子要跟天下人共同遵守的。',
    quoteBlank: '（　　）是天子要跟天下人共同遵守的。',
    example: '大家在路上都要遵守交通法律。',
    exampleBlank: '大家在路上都要遵守交通（　　）。',
    displayPrompt: '「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">法</span>」「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">律</span>」',
    phoneticPrompt: '「<span style="color:#2563eb; font-weight:bold;">ㄈㄚˇ</span>」「<span style="color:#2563eb; font-weight:bold;">ㄌㄩˋ</span>」',
    radical: '水部（8畫）／ 彳部（9畫）',
    structure: '法（左右：氵＋去）／ 律（左右：彳＋聿）',
    mnemonic: '「法」如水平公正，「律」如準繩規範，合起來就是人人遵守的規矩。',
    img: 'assets/images/詞語一/法律.jpg'
  },
  {
    id: 2,
    word: '案件',
    zhuyin: 'ㄢˋ ㄐㄧㄢˋ',
    chars: [{ c: '案', m: 'ㄢ', t: 'ˋ' }, { c: '件', m: 'ㄐㄧㄢ', t: 'ˋ' }],
    targetChars: ['案', '件'],
    targetZhuyins: ['ㄢˋ', 'ㄐㄧㄢˋ'],
    fullZhuyin: 'ㄢˋ ㄐㄧㄢˋ',
    distractors: ['安', '牛', '事'],
    radicalInfos: ['木部（10畫）', '人部（6畫）'],
    meaning: '法院審理或警察調查處理的法律事件。',
    quizMeaning: '法院審理或警察調查處理的法律事件。',
    phrases: ['審理案件', '破獲案件'],
    quote: '皇上把這件驚嚇馬匹的案件交給廷尉處理。',
    quoteBlank: '皇上把這件驚嚇馬匹的（　　）交給廷尉處理。',
    example: '警察叔叔正在仔細調查這件案件。',
    exampleBlank: '警察叔叔正在仔細調查這件（　　）。',
    displayPrompt: '「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">案</span>」「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">件</span>」',
    phoneticPrompt: '「<span style="color:#2563eb; font-weight:bold;">ㄢˋ</span>」「<span style="color:#2563eb; font-weight:bold;">ㄐㄧㄢˋ</span>」',
    radical: '木部（10畫）／ 人部（6畫）',
    structure: '案（上下：安＋木）／ 件（左右：亻＋牛）',
    mnemonic: '「安」在「木」桌上放卷宗為「案」，「人」旁一頭「牛」分辨事「件」。',
    img: 'assets/images/詞語一/案件.jpg'
  },
  {
    id: 3,
    word: '皇帝',
    zhuyin: 'ㄏㄨㄤˊ ㄉㄧˋ',
    chars: [{ c: '皇', m: 'ㄏㄨㄤ', t: 'ˊ' }, { c: '帝', m: 'ㄉㄧ', t: 'ˋ' }],
    targetChars: ['皇', '帝'],
    targetZhuyins: ['ㄏㄨㄤˊ', 'ㄉㄧˋ'],
    fullZhuyin: 'ㄏㄨㄤˊ ㄉㄧˋ',
    distractors: ['王', '白', '巾'],
    radicalInfos: ['白部（9畫）', '巾部（9畫）'],
    meaning: '古代君主國家的最高統治者。',
    quizMeaning: '古代君主國家的最高統治者。',
    phrases: ['古代皇帝', '皇帝出巡'],
    quote: '課文裡的漢文帝是西漢的皇帝。',
    quoteBlank: '課文裡的漢文帝是西漢的（　　）。',
    example: '歷史故事裡常出現英明的皇帝。',
    exampleBlank: '歷史故事裡常出現英明的（　　）。',
    displayPrompt: '「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">皇</span>」「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">帝</span>」',
    phoneticPrompt: '「<span style="color:#2563eb; font-weight:bold;">ㄏㄨㄤˊ</span>」「<span style="color:#2563eb; font-weight:bold;">ㄉㄧˋ</span>」',
    radical: '白部（9畫）／ 巾部（9畫）',
    structure: '皇（上下：白＋王）／ 帝（上中下結構）',
    mnemonic: '「白」下面一個「王」就是「皇」，戴冠披巾的君王是「帝」。',
    img: 'assets/images/詞語一/皇帝.jpg'
  },
  {
    id: 4,
    word: '走',
    zhuyin: 'ㄗㄡˇ',
    chars: [{ c: '走', m: 'ㄗㄡ', t: 'ˇ' }],
    targetChars: ['走'],
    targetZhuyins: ['ㄗㄡˇ'],
    fullZhuyin: 'ㄗㄡˇ',
    distractors: ['足', '土', '起'],
    radicalInfos: ['走部（7畫）'],
    meaning: '課文文言指「奔跑」；現代生活常指雙腳移動行走。',
    quizMeaning: '課文文言指「奔跑」；現代生活常指雙腳移動行走。',
    phrases: ['走路小心', '快步走開'],
    quote: '有一人從橋下走出，乘輿馬驚。',
    quoteBlank: '有一人從橋下（　　）出，乘輿馬驚。',
    example: '上學時，我每天走路去學校。',
    exampleBlank: '上學時，我每天（　　）路去學校。',
    displayPrompt: '「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">走</span>」',
    phoneticPrompt: '「<span style="color:#2563eb; font-weight:bold;">ㄗㄡˇ</span>」',
    radical: '走部（7畫）',
    structure: '上下結構（土＋龰）',
    mnemonic: '上面是「土」，下面是邁開雙腳，在地上奔跑移動就是「走」。',
    img: 'assets/images/詞語一/走.jpg'
  },
  {
    id: 5,
    word: '罰金',
    zhuyin: 'ㄈㄚˊ ㄐㄧㄣ',
    chars: [{ c: '罰', m: 'ㄈㄚ', t: 'ˊ' }, { c: '金', m: 'ㄐㄧㄣ', t: '' }],
    targetChars: ['罰', '金'],
    targetZhuyins: ['ㄈㄚˊ', 'ㄐㄧㄣ'],
    fullZhuyin: 'ㄈㄚˊ ㄐㄧㄣ',
    distractors: ['言', '全', '罪'],
    radicalInfos: ['网部（14畫）', '金部（8畫）'],
    meaning: '觸犯法律規定時，依法判處繳交的錢。',
    quizMeaning: '觸犯法律規定時，依法判處繳交的錢。',
    phrases: ['判處罰金', '繳交罰金'],
    quote: '一人犯蹕，當罰金。',
    quoteBlank: '一人犯蹕，當（　　）。',
    example: '闖紅燈違反規定，會被處以罰金。',
    exampleBlank: '闖紅燈違反規定，會被處以（　　）。',
    displayPrompt: '「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">罰</span>」「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">金</span>」',
    phoneticPrompt: '「<span style="color:#2563eb; font-weight:bold;">ㄈㄚˊ</span>」「<span style="color:#2563eb; font-weight:bold;">ㄐㄧㄣ</span>」',
    radical: '网部（14畫）／ 金部（8畫）',
    structure: '罰（上中下：罒＋言＋刂）／ 金（獨體字）',
    mnemonic: '法「網」下用「言」詞和「刀」法懲處是「罰」，繳納錢財就是「罰金」。',
    img: 'assets/images/詞語一/罰金.jpg'
  },
  {
    id: 6,
    word: '公平',
    zhuyin: 'ㄍㄨㄥ ㄆㄧㄥˊ',
    chars: [{ c: '公', m: 'ㄍㄨㄥ', t: '' }, { c: '平', m: 'ㄆㄧㄥ', t: 'ˊ' }],
    targetChars: ['公', '平'],
    targetZhuyins: ['ㄍㄨㄥ', 'ㄆㄧㄥˊ'],
    fullZhuyin: 'ㄍㄨㄥ ㄆㄧㄥˊ',
    distractors: ['私', '半', '正'],
    radicalInfos: ['八部（4畫）', '干部（5畫）'],
    meaning: '公正不偏心，對待每一個人都一樣。',
    quizMeaning: '公正不偏心，對待每一個人都一樣。',
    phrases: ['公平公正', '公平比賽'],
    quote: '廷尉審判案件一定要保持公平。',
    quoteBlank: '廷尉審判案件一定要保持（　　）。',
    example: '運動會比賽，裁判一定要公平。',
    exampleBlank: '運動會比賽，裁判一定要（　　）。',
    displayPrompt: '「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">公</span>」「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">平</span>」',
    phoneticPrompt: '「<span style="color:#2563eb; font-weight:bold;">ㄍㄨㄥ</span>」「<span style="color:#2563eb; font-weight:bold;">ㄆㄧㄥˊ</span>」',
    radical: '八部（4畫）／ 干部（5畫）',
    structure: '公（上下：八＋厶）／ 平（對稱結構）',
    mnemonic: '把私心分開是「公」，左右對稱像天秤一樣穩就是「平」。',
    img: 'assets/images/詞語一/公平.jpg'
  },
  {
    id: 7,
    word: '出來',
    zhuyin: 'ㄔㄨ ㄌㄞˊ',
    chars: [{ c: '出', m: 'ㄔㄨ', t: '' }, { c: '來', m: 'ㄌㄞ', t: 'ˊ' }],
    targetChars: ['出', '來'],
    targetZhuyins: ['ㄔㄨ', 'ㄌㄞˊ'],
    fullZhuyin: 'ㄔㄨ ㄌㄞˊ',
    distractors: ['山', '米', '入'],
    radicalInfos: ['凵部（5畫）', '人部（8畫）'],
    meaning: '從裡面移動到外面。',
    quizMeaning: '從裡面移動到外面。',
    phrases: ['走出來', '跑出來'],
    quote: '縣人以為隊伍已經過了，就從橋下出來。',
    quoteBlank: '縣人以為隊伍已經過了，就從橋下（　　）。',
    example: '下雨停了，太陽從雲後面出來了。',
    exampleBlank: '下雨停了，太陽從雲後面（　　）了。',
    displayPrompt: '「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">出</span>」「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">來</span>」',
    phoneticPrompt: '「<span style="color:#2563eb; font-weight:bold;">ㄔㄨ</span>」「<span style="color:#2563eb; font-weight:bold;">ㄌㄞˊ</span>」',
    radical: '凵部（5畫）／ 人部（8畫）',
    structure: '出（上下：兩山相疊）／ 來（對稱結構）',
    mnemonic: '兩座小「山」疊在一起是「出」，兩個人走到「木」旁是「來」。',
    img: 'assets/images/詞語一/出來.jpg'
  }
];

// 詞語二（14 組，100% 依 L5 詞語一 二 解釋.docx）
const WORDS2_DATA = [
  {
    id: 1,
    word: '贏得',
    targetChars: ['贏', '得'],
    targetZhuyins: ['ㄧㄥˊ', 'ㄉㄜˊ'],
    fullZhuyin: 'ㄧㄥˊ ㄉㄜˊ',
    chars: [{ c: '贏', m: 'ㄧㄥ', t: 'ˊ' }, { c: '得', m: 'ㄉㄜ', t: 'ˊ' }],
    radicalInfos: ['貝部（贏20畫）', '彳部（得11畫）'],
    meaning: '獲得、取得勝利或讚譽。',
    displayPrompt: '「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">贏</span>」「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">得</span>」',
    phoneticPrompt: '「<span style="color:#2563eb; font-weight:bold;">ㄧㄥˊ</span>」「<span style="color:#2563eb; font-weight:bold;">ㄉㄜˊ</span>」',
    quote: '張釋之公正執法，贏得後人的敬重。',
    example: '他憑著努力練習，終於贏得比賽冠軍。',
    quoteStem: '張釋之公正執法，「贏」「得」後人的敬重。',
    quoteCharStem: '張釋之公正執法，（ㄧㄥˊ）（ㄉㄜˊ）後人的敬重。'
  },
  {
    id: 2,
    word: '上行',
    labelWord: '上「行」',
    targetChars: ['行'],
    targetZhuyins: ['ㄒㄧㄥˊ'],
    fullZhuyin: 'ㄕㄤˋ ㄒㄧㄥˊ',
    chars: [{ c: '上', m: 'ㄕㄤ', t: 'ˋ' }, { c: '行', m: 'ㄒㄧㄥ', t: 'ˊ' }],
    radicalInfos: ['行部（行6畫）'],
    meaning: '皇上出巡，本文的皇上是漢文帝。',
    displayPrompt: '上「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">行</span>」',
    phoneticPrompt: '上「<span style="color:#2563eb; font-weight:bold;">ㄒㄧㄥˊ</span>」',
    quote: '上行，出中渭橋。',
    example: '漢文帝上行出巡，經過中渭橋時發生驚馬事件。',
    quoteStem: '上「行」，出中渭橋。',
    quoteCharStem: '上（ㄒㄧㄥˊ），出中渭橋。'
  },
  {
    id: 3,
    word: '乘輿',
    targetChars: ['乘', '輿'],
    targetZhuyins: ['ㄔㄥˊ', 'ㄩˊ'],
    fullZhuyin: 'ㄔㄥˊ ㄩˊ',
    chars: [{ c: '乘', m: 'ㄔㄥ', t: 'ˊ' }, { c: '輿', m: 'ㄩ', t: 'ˊ' }],
    radicalInfos: ['丿部（乘10畫）', '車部（輿17畫）'],
    meaning: '君王坐的車子。',
    displayPrompt: '「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">乘</span>」「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">輿</span>」',
    phoneticPrompt: '「<span style="color:#2563eb; font-weight:bold;">ㄔㄥˊ</span>」「<span style="color:#2563eb; font-weight:bold;">ㄩˊ</span>」',
    quote: '有一人從橋下走出，乘輿馬驚。',
    example: '縣人從橋下突然跑出，驚嚇到皇帝乘輿的馬。',
    quoteStem: '有一人從橋下走出，「乘」「輿」馬驚。',
    quoteCharStem: '有一人從橋下走出，（ㄔㄥˊ）（ㄩˊ）馬驚。'
  },
  {
    id: 4,
    word: '藏匿',
    labelWord: '藏「匿」',
    targetChars: ['匿'],
    targetZhuyins: ['ㄋㄧˋ'],
    fullZhuyin: 'ㄘㄤˊ ㄋㄧˋ',
    chars: [{ c: '藏', m: 'ㄘㄤ', t: 'ˊ' }, { c: '匿', m: 'ㄋㄧ', t: 'ˋ' }],
    radicalInfos: ['匚部（匿11畫）'],
    meaning: '躲藏、隱瞞不讓人發現。',
    displayPrompt: '藏「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">匿</span>」',
    phoneticPrompt: '藏「<span style="color:#2563eb; font-weight:bold;">ㄋㄧˋ</span>」',
    quote: '縣人來，聞蹕，匿橋下。',
    example: '縣人聽見交通管制，便先藏匿在橋下等待。',
    quoteStem: '縣人聽見交通管制，先藏「匿」橋下。',
    quoteCharStem: '縣人聽見交通管制，先藏（ㄋㄧˋ）橋下。'
  },
  {
    id: 5,
    word: '犯蹕',
    labelWord: '犯「蹕」',
    targetChars: ['蹕'],
    targetZhuyins: ['ㄅㄧˋ'],
    fullZhuyin: 'ㄈㄢˋ ㄅㄧˋ',
    chars: [{ c: '犯', m: 'ㄈㄢ', t: 'ˋ' }, { c: '蹕', m: 'ㄅㄧ', t: 'ˋ' }],
    radicalInfos: ['足部（蹕18畫）'],
    meaning: '觸犯古代帝王出巡時禁止人車通行的命令。',
    displayPrompt: '犯「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">蹕</span>」',
    phoneticPrompt: '犯「<span style="color:#2563eb; font-weight:bold;">ㄅㄧˋ</span>」',
    quote: '一人犯蹕，當罰金。',
    example: '依漢代法律規定，犯蹕之人應當判處罰金。',
    quoteStem: '一人犯「蹕」，當罰金。',
    quoteCharStem: '一人犯（ㄅㄧˋ），當罰金。'
  },
  {
    id: 6,
    word: '屬之廷尉',
    labelWord: '「屬」之「廷尉」',
    targetChars: ['屬', '廷', '尉'],
    targetZhuyins: ['ㄓㄨˇ', 'ㄊㄧㄥˊ', 'ㄨㄟˋ'],
    fullZhuyin: 'ㄓㄨˇ ㄓ ㄊㄧㄥˊ ㄨㄟˋ',
    chars: [{ c: '屬', m: 'ㄓㄨ', t: 'ˇ' }, { c: '之', m: 'ㄓ', t: '' }, { c: '廷', m: 'ㄊㄧㄥ', t: 'ˊ' }, { c: '尉', m: 'ㄨㄟ', t: 'ˋ' }],
    radicalInfos: ['尸部（屬21畫）', '廴部（廷7畫）', '寸部（尉11畫）'],
    meaning: '把他交給主管司法的最高官吏（廷尉）。',
    displayPrompt: '「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">屬</span>」之「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">廷</span>」「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">尉</span>」',
    phoneticPrompt: '「<span style="color:#2563eb; font-weight:bold;">ㄓㄨˇ</span>」之「<span style="color:#2563eb; font-weight:bold;">ㄊㄧㄥˊ</span>」「<span style="color:#2563eb; font-weight:bold;">ㄨㄟˋ</span>」',
    quote: '於是使騎捕，屬之廷尉。',
    example: '皇上派騎兵逮捕縣人後，便屬之廷尉依法審理。',
    quoteStem: '於是使騎捕，「屬」之「廷」「尉」。',
    quoteCharStem: '於是使騎捕，（ㄓㄨˇ）之（ㄊㄧㄥˊ）（ㄨㄟˋ）。'
  },
  {
    id: 7,
    word: '據理力爭',
    targetChars: ['據', '理', '力', '爭'],
    targetZhuyins: ['ㄐㄩˋ', 'ㄌㄧˇ', 'ㄌㄧˋ', 'ㄓㄥ'],
    fullZhuyin: 'ㄐㄩˋ ㄌㄧˇ ㄌㄧˋ ㄓㄥ',
    chars: [{ c: '據', m: 'ㄐㄩ', t: 'ˋ' }, { c: '理', m: 'ㄌㄧ', t: 'ˇ' }, { c: '力', m: 'ㄌㄧ', t: 'ˋ' }, { c: '爭', m: 'ㄓㄥ', t: '' }],
    radicalInfos: ['手部（據16畫）', '玉部（理11畫）', '力部（力2畫）', '爪部（爭8畫）'],
    meaning: '依據道理與法規極力爭辯，絕不退讓。',
    displayPrompt: '「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">據</span>」「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">理</span>」「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">力</span>」「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">爭</span>」',
    phoneticPrompt: '「<span style="color:#2563eb; font-weight:bold;">ㄐㄩˋ</span>」「<span style="color:#2563eb; font-weight:bold;">ㄌㄧˇ</span>」「<span style="color:#2563eb; font-weight:bold;">ㄌㄧˋ</span>」「<span style="color:#2563eb; font-weight:bold;">ㄓㄥ</span>」',
    quote: '面對文帝盛怒，張釋之依然據理力爭。',
    example: '只要是對的事情，我們就應該勇敢地據理力爭。',
    quoteStem: '面對文帝盛怒，張釋之依然「據」「理」「力」「爭」。',
    quoteCharStem: '面對文帝盛怒，張釋之依然（ㄐㄩˋ）（ㄌㄧˇ）（ㄌㄧˋ）（ㄓㄥ）。'
  },
  {
    id: 8,
    word: '以為行已過',
    labelWord: '以為「行」已過',
    targetChars: ['行'],
    targetZhuyins: ['ㄏㄤˊ'],
    fullZhuyin: 'ㄧˇ ㄨㄟˊ ㄏㄤˊ ㄧˇ ㄍㄨㄛˋ',
    chars: [{ c: '以', m: 'ㄧ', t: 'ˇ' }, { c: '為', m: 'ㄨㄟ', t: 'ˊ' }, { c: '行', m: 'ㄏㄤ', t: 'ˊ' }, { c: '已', m: 'ㄧ', t: 'ˇ' }, { c: '過', m: 'ㄍㄨㄛ', t: 'ˋ' }],
    radicalInfos: ['行部（行6畫）'],
    meaning: '以為出巡的隊伍已經過去了。（行，音ㄏㄤˊ，指隊伍。）',
    displayPrompt: '以為「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">行</span>」已過',
    phoneticPrompt: '以為「<span style="color:#2563eb; font-weight:bold;">ㄏㄤˊ</span>」已過',
    quote: '久之，以為行已過，即出。',
    example: '縣人躲在橋下許久，以為行已過才走出來。',
    quoteStem: '久之，以為「行」已過，即出。',
    quoteCharStem: '久之，以為（ㄏㄤˊ）已過，即出。'
  },
  {
    id: 9,
    word: '廷尉奏當',
    labelWord: '廷尉奏「當」',
    targetChars: ['當'],
    targetZhuyins: ['ㄉㄤ'],
    fullZhuyin: 'ㄊㄧㄥˊ ㄨㄟˋ ㄗㄡˋ ㄉㄤ',
    chars: [{ c: '廷', m: 'ㄊㄧㄥ', t: 'ˊ' }, { c: '尉', m: 'ㄨㄟ', t: 'ˋ' }, { c: '奏', m: 'ㄗㄡ', t: 'ˋ' }, { c: '當', m: 'ㄉㄤ', t: '' }],
    radicalInfos: ['田部（當13畫）'],
    meaning: '廷尉向皇上報告判決結果。（當，音ㄉㄤ，指判決。）',
    displayPrompt: '廷尉奏「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">當</span>」',
    phoneticPrompt: '廷尉奏「<span style="color:#2563eb; font-weight:bold;">ㄉㄤ</span>」',
    quote: '廷尉奏當：「一人犯蹕，當罰金。」',
    example: '審問結束後，廷尉奏當依法判處縣人罰金。',
    quoteStem: '廷尉奏「當」：「一人犯蹕，當罰金。」',
    quoteCharStem: '廷尉奏（ㄉㄤ）：「一人犯蹕，當罰金。」'
  },
  {
    id: 10,
    word: '立誅之',
    labelWord: '立「誅」之',
    targetChars: ['誅'],
    targetZhuyins: ['ㄓㄨ'],
    fullZhuyin: 'ㄌㄧˋ ㄓㄨ ㄓ',
    chars: [{ c: '立', m: 'ㄌㄧ', t: 'ˋ' }, { c: '誅', m: 'ㄓㄨ', t: '' }, { c: '之', m: 'ㄓ', t: '' }],
    radicalInfos: ['言部（誅13畫）'],
    meaning: '立刻殺了他。（誅，殺。）',
    displayPrompt: '立「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">誅</span>」之',
    phoneticPrompt: '立「<span style="color:#2563eb; font-weight:bold;">ㄓㄨ</span>」之',
    quote: '且方其時，上使立誅之則已。',
    example: '張釋之說，若當時皇上直接立誅之也就算了，如今交給廷尉就須依法審判。',
    quoteStem: '且方其時，上使立「誅」之則已。',
    quoteCharStem: '且方其時，上使立（ㄓㄨ）之則已。'
  },
  {
    id: 11,
    word: '傾斜',
    labelWord: '「傾」斜',
    targetChars: ['傾'],
    targetZhuyins: ['ㄑㄧㄥ'],
    fullZhuyin: 'ㄑㄧㄥ ㄒㄧㄝˊ',
    chars: [{ c: '傾', m: 'ㄑㄧㄥ', t: '' }, { c: '斜', m: 'ㄒㄧㄝ', t: 'ˊ' }],
    radicalInfos: ['人部（傾13畫）'],
    meaning: '偏斜不正、歪斜。',
    displayPrompt: '「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">傾</span>」斜',
    phoneticPrompt: '「<span style="color:#2563eb; font-weight:bold;">ㄑㄧㄥ</span>」斜',
    quote: '一傾而天下用法皆為輕重。',
    example: '執法若像天平一樣傾斜不正，人民便無所適從。',
    quoteStem: '執法一旦「傾」斜，天下用法皆為輕重。',
    quoteCharStem: '執法一旦（ㄑㄧㄥ）斜，天下用法皆為輕重。'
  },
  {
    id: 12,
    word: '陛下',
    labelWord: '「陛」下',
    targetChars: ['陛'],
    targetZhuyins: ['ㄅㄧˋ'],
    fullZhuyin: 'ㄅㄧˋ ㄒㄧㄚˋ',
    chars: [{ c: '陛', m: 'ㄅㄧ', t: 'ˋ' }, { c: '下', m: 'ㄒㄧㄚ', t: 'ˋ' }],
    radicalInfos: ['阜部（陛10畫）'],
    meaning: '古代臣民對帝王的敬稱。',
    displayPrompt: '「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">陛</span>」下',
    phoneticPrompt: '「<span style="color:#2563eb; font-weight:bold;">ㄅㄧˋ</span>」下',
    quote: '唯陛下察之。',
    example: '張釋之懇切地說：「唯陛下察之。」',
    quoteStem: '唯「陛」下察之。',
    quoteCharStem: '唯（ㄅㄧˋ）下察之。'
  },
  {
    id: 13,
    word: '抗辯',
    labelWord: '抗「辯」',
    targetChars: ['辯'],
    targetZhuyins: ['ㄅㄧㄢˋ'],
    fullZhuyin: 'ㄎㄤˋ ㄅㄧㄢˋ',
    chars: [{ c: '抗', m: 'ㄎㄤ', t: 'ˋ' }, { c: '辯', m: 'ㄅㄧㄢ', t: 'ˋ' }],
    radicalInfos: ['辛部（辯21畫）'],
    meaning: '提出理由反駁、據理爭辯。',
    displayPrompt: '抗「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">辯</span>」',
    phoneticPrompt: '抗「<span style="color:#2563eb; font-weight:bold;">ㄅㄧㄢˋ</span>」',
    quote: '張釋之面對君王的質疑，冷靜抗辯。',
    example: '在法庭上，律師依據證據為當事人提出抗辯。',
    quoteStem: '張釋之面對君王質疑，冷靜提出抗「辯」。',
    quoteCharStem: '張釋之面對君王質疑，冷靜提出抗（ㄅㄧㄢˋ）。'
  },
  {
    id: 14,
    word: '不卑不亢',
    labelWord: '不卑不「亢」',
    targetChars: ['亢'],
    targetZhuyins: ['ㄎㄤˋ'],
    fullZhuyin: 'ㄅㄨˋ ㄅㄟ ㄅㄨˋ ㄎㄤˋ',
    chars: [{ c: '不', m: 'ㄅㄨ', t: 'ˋ' }, { c: '卑', m: 'ㄅㄟ', t: '' }, { c: '不', m: 'ㄅㄨ', t: 'ˋ' }, { c: '亢', m: 'ㄎㄤ', t: 'ˋ' }],
    radicalInfos: ['亠部（亢4畫）'],
    meaning: '形容人態度從容得體，既不自卑屈服，也不高傲自大。',
    displayPrompt: '不卑不「<span style="color:#ef4444; border-bottom:3px solid #ef4444;">亢</span>」',
    phoneticPrompt: '不卑不「<span style="color:#2563eb; font-weight:bold;">ㄎㄤˋ</span>」',
    quote: '張釋之說話的態度理直氣壯、不卑不亢。',
    example: '面對長官的提問，他始終保持不卑不亢的從容態度。',
    quoteStem: '張釋之說話理直氣壯、不卑不「亢」。',
    quoteCharStem: '張釋之說話理直氣壯、不卑不（ㄎㄤˋ）。'
  }
];

// 解釋（全 25 則，100% 依 L5 詞語一 二 解釋.docx）
const NOTES_DATA = [
  { id: 1, term: '廷尉', zhuyin: 'ㄊㄧㄥˊ ㄨㄟˋ', def: '漢代主管司法的最高官吏。', quote: '釋之為廷尉。' },
  { id: 2, term: '上行', zhuyin: 'ㄕㄤˋ ㄒㄧㄥˊ', def: '皇上出巡，本文的皇上是漢文帝。', quote: '上行，出中渭橋。' },
  { id: 3, term: '走', zhuyin: 'ㄗㄡˇ', def: '奔跑。', quote: '有一人從橋下走出，乘輿馬驚。' },
  { id: 4, term: '乘輿', zhuyin: 'ㄔㄥˊ ㄩˊ', def: '君王坐的車子。', quote: '有一人從橋下走出，乘輿馬驚。' },
  { id: 5, term: '屬之廷尉', zhuyin: 'ㄓㄨˇ ㄓ ㄊㄧㄥˊ ㄨㄟˋ', def: '把他交給廷尉。', quote: '於是使騎捕，屬之廷尉。' },
  { id: 6, term: '治問', zhuyin: 'ㄓˋ ㄨㄣˋ', def: '審問。', quote: '釋之治問。' },
  { id: 7, term: '縣人', zhuyin: 'ㄒㄧㄢˋ ㄖㄣˊ', def: '縣民。', quote: '縣人來，聞蹕，匿橋下。' },
  { id: 8, term: '蹕', zhuyin: 'ㄅㄧˋ', def: '古代帝王出巡時，禁止人車通行的交通管制。', quote: '聞蹕，匿橋下。' },
  { id: 9, term: '行', zhuyin: 'ㄏㄤˊ', def: '隊伍。', quote: '久之，以為行已過，即出。' },
  { id: 10, term: '奏當', zhuyin: 'ㄗㄡˋ ㄉㄤ', def: '向皇上報告判決結果。', quote: '廷尉奏當：「一人犯蹕，當罰金。」' },
  { id: 11, term: '奏「當」', zhuyin: 'ㄉㄤ', def: '判決。', quote: '廷尉奏當：「一人犯蹕，當罰金。」' },
  { id: 12, term: '吾馬賴柔和', zhuyin: 'ㄨˊ ㄇㄚˇ ㄌㄞˋ ㄖㄡˊ ㄏㄜˊ', def: '幸虧我的馬性情柔順溫和。', quote: '吾馬賴柔和，令他馬，固不敗傷我乎？' },
  { id: 13, term: '令他馬', zhuyin: 'ㄌㄧㄥˋ ㄊㄚ ㄇㄚˇ', def: '假使別的馬。', quote: '令他馬，固不敗傷我乎？' },
  { id: 14, term: '固', zhuyin: 'ㄍㄨˋ', def: '豈、難道。', quote: '令他馬，固不敗傷我乎？' },
  { id: 15, term: '乃', zhuyin: 'ㄋㄞˇ', def: '竟、居然。', quote: '而廷尉乃當之罰金！' },
  { id: 16, term: '天子所與天下公共也', zhuyin: 'ㄊㄧㄢ ㄗˇ ㄙㄨㄛˇ ㄩˇ ㄊㄧㄢ ㄒㄧㄚˋ ㄍㄨㄥˋ ㄍㄨㄥ ㄧㄝˇ', def: '是天子要跟天下人共同遵守的。', quote: '法者，天子所與天下公共也。' },
  { id: 17, term: '方其時', zhuyin: 'ㄈㄤ ㄑㄧˊ ㄕˊ', def: '當那個時候。', quote: '且方其時，上使立誅之則已。' },
  { id: 18, term: '立誅之', zhuyin: 'ㄌㄧˋ ㄓㄨ ㄓ', def: '立刻殺了他。', quote: '且方其時，上使立誅之則已。' },
  { id: 19, term: '今既「下」廷尉', zhuyin: 'ㄒㄧㄚˋ', def: '指上位者交付任務給下位者。', quote: '今既下廷尉，廷尉，天下之平也。' },
  { id: 20, term: '廷尉，天下之平也', zhuyin: 'ㄊㄧㄥˊ ㄨㄟˋ，ㄊㄧㄢ ㄒㄧㄚˋ ㄓ ㄆㄧㄥˊ ㄧㄝˇ', def: '廷尉是負責定義天下執法標準的單位。', quote: '廷尉，天下之平也，一傾而天下用法皆為輕重。' },
  { id: 21, term: '傾', zhuyin: 'ㄑㄧㄥ', def: '偏斜不正。', quote: '一傾而天下用法皆為輕重。' },
  { id: 22, term: '用法皆為輕重', zhuyin: 'ㄩㄥˋ ㄈㄚˇ ㄐㄧㄝ ㄨㄟˊ ㄑㄧㄥ ㄓㄨㄥˋ', def: '指執法時都因此而變輕或變重。', quote: '一傾而天下用法皆為輕重。' },
  { id: 23, term: '民安所錯其手足', zhuyin: 'ㄇㄧㄣˊ ㄢ ㄙㄨㄛˇ ㄘㄨㄛˋ ㄑㄧˊ ㄕㄡˇ ㄗㄨˊ', def: '指人民將手足無措，不知如何是好。', quote: '民安所錯其手足？' },
  { id: 24, term: '唯', zhuyin: 'ㄨㄟˊ', def: '這裡是表示希望的語氣。', quote: '唯陛下察之。' },
  { id: 25, term: '陛下', zhuyin: 'ㄅㄧˋ ㄒㄧㄚˋ', def: '古代臣民對帝王的敬稱。', quote: '唯陛下察之。' }
];

// 解釋文意單選測驗（15 題，ABCD 答案均勻分佈）
const NOTES_CHOICE_DATA = [
  { id: 1, stem: '課文開頭「釋之為廷尉」，其中「廷尉」在漢代是什麼官職？', options: ['漢代主管司法的最高官吏', '掌管宮廷飲食的總管', '皇帝身邊的貼身侍衛長', '管理全國農田水利的官員'], ans: 0 },
  { id: 2, stem: '「上行，出中渭橋」中的「上行」，意思為何？', options: ['向上走去', '皇上出巡，本文的皇上是漢文帝', '流行於朝廷的規矩', '走在橋的上方'], ans: 1 },
  { id: 3, stem: '「有一人從橋下走出，乘輿馬驚。」句中的「走」字意思是？', options: ['慢慢散步', '離開家鄉', '奔跑', '爬出來'], ans: 2 },
  { id: 4, stem: '「於是使騎捕，屬之廷尉。」句中「屬之廷尉」的意思為何？', options: ['屬於廷尉的家屬', '向廷尉請教意見', '在廷尉面前跪拜', '把他交給廷尉'], ans: 3 },
  { id: 5, stem: '「縣人來，聞蹕，匿橋下。」句中的「蹕」是指什麼？', options: ['古代帝王出巡時，禁止人車通行的交通管制', '軍隊出征時的號角聲', '橋下湍急的流水聲', '街市上熱鬧的叫賣聲'], ans: 0 },
  { id: 6, stem: '「久之，以為行已過，即出。」句中「行」讀作ㄏㄤˊ，意思是？', options: ['行走', '隊伍', '行為', '道路'], ans: 1 },
  { id: 7, stem: '「廷尉奏當：『一人犯蹕，當罰金。』」句中的「奏當」意思為何？', options: ['向皇上請求賞賜', '上書辭去官職', '向皇上報告判決結果', '演奏宮廷樂曲'], ans: 2 },
  { id: 8, stem: '文帝怒曰：「吾馬賴柔和，令他馬，固不敗傷我乎？」句中「令他馬」的意思是？', options: ['命令其他馬匹', '讓馬休息一下', '管理別人的馬', '假使別的馬'], ans: 3 },
  { id: 9, stem: '「令他馬，固不敗傷我乎？」句中的「固」字在此作何解釋？', options: ['豈、難道', '堅固、結實', '本來、原來', '堅持、執著'], ans: 0 },
  { id: 10, stem: '「而廷尉乃當之罰金！」句中的「乃」字表達什麼意思？', options: ['於是、就', '竟、居然', '你的', '就是'], ans: 1 },
  { id: 11, stem: '「且方其時，上使立誅之則已。」句中「方其時」的意思是？', options: ['在那個地方', '方法與時機', '當那個時候', '將來有一天'], ans: 2 },
  { id: 12, stem: '「今既下廷尉」中的「下」字，在課文注釋中的意思為何？', options: ['走下台階', '地位卑微', '降級處罰', '指上位者交付任務給下位者'], ans: 3 },
  { id: 13, stem: '「廷尉，天下之平也」這句話的意思為何？', options: ['廷尉是負責定義天下執法標準的單位', '廷尉讓天下土地都變得平坦', '廷尉是朝廷中最平安的官位', '廷尉負責管理天下所有糧倉'], ans: 0 },
  { id: 14, stem: '「一傾而天下用法皆為輕重，民安所錯其手足？」其中「民安所錯其手足」意思是？', options: ['人民不小心弄錯了方向', '指人民將手足無措，不知如何是好', '人民安居樂業、悠閒自在', '人民互相幫忙、攜手合作'], ans: 1 },
  { id: 15, stem: '「唯陛下察之。」句中的「唯」字，在這裡表達什麼語氣？', options: ['表示唯一的數量', '表示拒絕與反對', '這裡是表示希望的語氣', '表示驚訝與懷疑'], ans: 2 }
];

// 相似字：形音義伸展秀（100% 依教用習作 P.46）
const SIMILAR_DATA = [
  {
    family: '匿／暱／偌／諾',
    base: '匿',
    chars: [
      {
        char: '匿',
        zhuyin: 'ㄋㄧˋ',
        radical: '匚',
        strokes: 11,
        clue: '①躲藏、躲避 ②隱瞞（例：匿名）。',
        phrase: '銷聲【匿】跡',
        example: '這位暱稱「二哥」的影星在事業當紅之際，突然宣布隱退，從此銷聲（匿）跡，留給影迷無限懷想。'
      },
      {
        char: '暱',
        zhuyin: 'ㄋㄧˋ',
        radical: '日',
        strokes: 15,
        clue: '親近（例：暱稱、親暱）。',
        phrase: '【暱】稱',
        example: '這位（暱）稱「二哥」的影星在事業當紅之際，突然宣布隱退，從此銷聲匿跡，留給影迷無限懷想。'
      },
      {
        char: '偌',
        zhuyin: 'ㄖㄨㄛˋ',
        radical: '人',
        strokes: 11,
        clue: '如此、這樣（例：偌大）。',
        phrase: '【偌】大的家業',
        example: '祖父允諾祖母將（偌）大的家業交由長孫繼承。'
      },
      {
        char: '諾',
        zhuyin: 'ㄋㄨㄛˋ',
        radical: '言',
        strokes: 16,
        clue: '①允許、答應 ②表示同意的應答聲（例：唯唯諾諾、允諾）。',
        phrase: '唯唯【諾】【諾】／允【諾】',
        example: '總經理作風強勢，部屬對於他的各種指示都唯唯（諾）（諾），不敢表示意見。'
      }
    ]
  },
  {
    family: '誅／銖／殊／株／侏',
    base: '誅',
    chars: [
      {
        char: '誅',
        zhuyin: 'ㄓㄨ',
        radical: '言',
        strokes: 13,
        clue: '①責備 ②殺（例：口誅筆伐、天誅地滅）。',
        phrase: '口【誅】筆伐／天【誅】地滅',
        example: '他生性刻薄、錙銖必較，涉入貪瀆弊案後，更引起各界的口（誅）筆伐。'
      },
      {
        char: '銖',
        zhuyin: 'ㄓㄨ',
        radical: '金',
        strokes: 14,
        clue: '古時重量單位，二十四銖為一兩（例：錙銖必較）。',
        phrase: '錙【銖】必較',
        example: '他生性刻薄、錙（銖）必較，涉入貪瀆弊案後，更引起各界的口誅筆伐。'
      },
      {
        char: '殊',
        zhuyin: 'ㄕㄨ',
        radical: '歹',
        strokes: 10,
        clue: '①特別的 ②不同的（例：殊途同歸、殊榮）。',
        phrase: '【殊】途同歸／屢獲【殊】榮',
        example: '他倆的讀書方式雖大相逕庭，但（殊）途同歸，皆能在競賽中屢獲（殊）榮。'
      },
      {
        char: '株',
        zhuyin: 'ㄓㄨ',
        radical: '木',
        strokes: 10,
        clue: '樹木露在地面上的根部（例：守株待兔）。',
        phrase: '守【株】待兔',
        example: '我們不要當思想的巨人，行動的侏儒，與其守（株）待兔，不如主動出擊。'
      },
      {
        char: '侏',
        zhuyin: 'ㄓㄨ',
        radical: '人',
        strokes: 8,
        clue: '侏儒：身材過度矮小的人（「侏儒」一詞往往連用）。',
        phrase: '【侏】儒',
        example: '我們不要當思想的巨人，行動的（侏）儒，與其守株待兔，不如主動出擊。'
      }
    ]
  }
];

// 相似字評量細項（全 9 字＋習作 P.46 情境 13 題）
const SIMILAR_ITEMS_9 = [
  { id: 1, char: '匿', zhuyin: 'ㄋㄧˋ', group: '匿 / 暱 / 偌 / 諾', radical: '匚部', meaning: '躲藏、隱瞞。', stemZhuyin: '銷聲「匿」跡', stemChar: '銷聲（ㄋㄧˋ）跡', wordPrompt: '銷聲【匿】跡', audioZhuyin: '銷聲……什麼……跡。注音。', audioChar: '銷聲匿跡的匿，注音ㄋㄧˋ。', fillStem: '這位影星宣布隱退後，從此銷聲（　　）跡，留給影迷無限懷想。', fillOpts: ['匿', '暱', '偌', '諾'], fillAns: 0 },
  { id: 2, char: '暱', zhuyin: 'ㄋㄧˋ', group: '匿 / 暱 / 偌 / 諾', radical: '日部', meaning: '親近。', stemZhuyin: '「暱」稱二哥', stemChar: '（ㄋㄧˋ）稱二哥', wordPrompt: '【暱】稱', audioZhuyin: '什麼……稱。注音。', audioChar: '暱稱的暱，注音ㄋㄧˋ。', fillStem: '這位（　　）稱「二哥」的影星在事業當紅之際，突然宣布隱退。', fillOpts: ['匿', '暱', '偌', '諾'], fillAns: 1 },
  { id: 3, char: '偌', zhuyin: 'ㄖㄨㄛˋ', group: '匿 / 暱 / 偌 / 諾', radical: '人部', meaning: '如此、這樣。', stemZhuyin: '「偌」大的家業', stemChar: '（ㄖㄨㄛˋ）大的家業', wordPrompt: '【偌】大的家業', audioZhuyin: '什麼……大的家業。注音。', audioChar: '偌大的偌，注音ㄖㄨㄛˋ。', fillStem: '祖父允諾祖母將（　　）大的家業交由長孫繼承。', fillOpts: ['匿', '暱', '偌', '諾'], fillAns: 2 },
  { id: 4, char: '諾', zhuyin: 'ㄋㄨㄛˋ', group: '匿 / 暱 / 偌 / 諾', radical: '言部', meaning: '允許、答應；表示同意的應答聲。', stemZhuyin: '唯唯「諾」諾', stemChar: '唯唯（ㄋㄨㄛˋ）諾', wordPrompt: '允【諾】', audioZhuyin: '允……什麼。注音。', audioChar: '允諾的諾，注音ㄋㄨㄛˋ。', fillStem: '祖父允（　　）祖母將偌大的家業交由長孫繼承。', fillOpts: ['匿', '暱', '偌', '諾'], fillAns: 3 },
  { id: 5, char: '誅', zhuyin: 'ㄓㄨ', group: '誅 / 銖 / 殊 / 株 / 侏', radical: '言部', meaning: '責備；殺。', stemZhuyin: '口「誅」筆伐', stemChar: '口（ㄓㄨ）筆伐', wordPrompt: '口【誅】筆伐', audioZhuyin: '口……什麼……筆伐。注音。', audioChar: '口誅筆伐的誅，注音ㄓㄨ。', fillStem: '他涉入貪瀆弊案後，更引起各界的口（　　）筆伐。', fillOpts: ['誅', '銖', '殊', '株'], fillAns: 0 },
  { id: 6, char: '銖', zhuyin: 'ㄓㄨ', group: '誅 / 銖 / 殊 / 株 / 侏', radical: '金部', meaning: '古時重量單位，二十四銖為一兩。', stemZhuyin: '錙「銖」必較', stemChar: '錙（ㄓㄨ）必較', wordPrompt: '錙【銖】必較', audioZhuyin: '錙……什麼……必較。注音。', audioChar: '錙銖必較的銖，注音ㄓㄨ。', fillStem: '他生性刻薄、錙（　　）必較，對很小的事都十分計較。', fillOpts: ['誅', '銖', '殊', '株'], fillAns: 1 },
  { id: 7, char: '殊', zhuyin: 'ㄕㄨ', group: '誅 / 銖 / 殊 / 株 / 侏', radical: '歹部', meaning: '特別的；不同的。', stemZhuyin: '「殊」途同歸', stemChar: '（ㄕㄨ）途同歸', wordPrompt: '【殊】途同歸', audioZhuyin: '什麼……途同歸。注音。', audioChar: '殊途同歸的殊，注音ㄕㄨ。', fillStem: '他倆的讀書方式雖大相逕庭，但（　　）途同歸，皆能屢獲佳績。', fillOpts: ['誅', '銖', '殊', '株'], fillAns: 2 },
  { id: 8, char: '株', zhuyin: 'ㄓㄨ', group: '誅 / 銖 / 殊 / 株 / 侏', radical: '木部', meaning: '樹木露在地面上的根部。', stemZhuyin: '守「株」待兔', stemChar: '守（ㄓㄨ）待兔', wordPrompt: '守【株】待兔', audioZhuyin: '守……什麼……待兔。注音。', audioChar: '守株待兔的株，注音ㄓㄨ。', fillStem: '與其守（　　）待兔，不如主動出擊。', fillOpts: ['誅', '銖', '株', '侏'], fillAns: 2 },
  { id: 9, char: '侏', zhuyin: 'ㄓㄨ', group: '誅 / 銖 / 殊 / 株 / 侏', radical: '人部', meaning: '侏儒：身材過度矮小的人。', stemZhuyin: '行動的「侏」儒', stemChar: '行動的（ㄓㄨ）儒', wordPrompt: '【侏】儒', audioZhuyin: '什麼……儒。注音。', audioChar: '侏儒的侏，注音ㄓㄨ。', fillStem: '我們不要當思想的巨人，行動的（　　）儒。', fillOpts: ['誅', '銖', '株', '侏'], fillAns: 3 }
];

// 習作 P.46 形音義伸展秀完整 12 格情境選字填空（完全對應習作 P.46 全部例句）
const MATCH_DATA_PART1 = [
  { num: 1, stem: '總經理作風強勢，部屬對於他的各種指示都唯唯（　　）諾，不敢表示意見。', ans: '諾', options: ['匿', '暱', '偌', '諾'] },
  { num: 2, stem: '這位（　　）稱「二哥」的影星在事業當紅之際，突然宣布隱退。', ans: '暱', options: ['匿', '暱', '偌', '諾'] },
  { num: 3, stem: '那位影星宣布隱退後，從此銷聲（　　）跡，留給影迷無限懷想。', ans: '匿', options: ['匿', '暱', '偌', '諾'] },
  { num: 4, stem: '祖父允（　　）祖母將家業交由長孫繼承。', ans: '諾', options: ['匿', '暱', '偌', '諾'] },
  { num: 5, stem: '祖父允諾祖母將（　　）大的家業交由長孫繼承。', ans: '偌', options: ['匿', '暱', '偌', '諾'] },
  { num: 6, stem: '我們不要當思想的巨人，行動的（　　）儒。', ans: '侏', options: ['誅', '銖', '殊', '株', '侏'] },
  { num: 7, stem: '與其守（　　）待兔，不如主動出擊。', ans: '株', options: ['誅', '銖', '殊', '株', '侏'] },
  { num: 8, stem: '他生性刻薄、錙（　　）必較，對很小的事都十分計較。', ans: '銖', options: ['誅', '銖', '殊', '株', '侏'] },
  { num: 9, stem: '他涉入貪瀆弊案後，更引起各界的口（　　）筆伐。', ans: '誅', options: ['誅', '銖', '殊', '株', '侏'] },
  { num: 10, stem: '他倆的讀書方式雖大相逕庭，但（　　）途同歸。', ans: '殊', options: ['誅', '銖', '殊', '株', '侏'] },
  { num: 11, stem: '兩人皆能在競賽中屢獲（　　）榮。', ans: '殊', options: ['誅', '銖', '殊', '株', '侏'] },
  { num: 12, stem: '俗話說：「人不為己，天（　　）地滅。」但我們處事時應顧及別人立場。', ans: '誅', options: ['誅', '銖', '殊', '株', '侏'] }
];

// 習作 P.49 五、史記名句活用（共 4 題，100% 依習作 P.49）
const MATCH_DATA_PART2 = [
  {
    num: 1,
    stem: '俗話說：「（　　　　　　）。」在混亂局面下，領導者的決策應該更加果決、明確。',
    ans: 'C',
    label: '當斷不斷，反受其亂',
    clue: '辦事猶豫不決，反遭受禍害牽累。'
  },
  {
    num: 2,
    stem: '再聰明的人，也不應該驕傲自滿，因為（　　　　　　）。',
    ans: 'B',
    label: '智者千慮，必有一失',
    clue: '聰明的人對問題雖然深思熟慮，偶爾也會失誤出錯。'
  },
  {
    num: 3,
    stem: '如果當初項羽能接納忠言，又怎會落得（　　　　　　），自刎烏江的結局呢？',
    ans: 'A',
    label: '無顏見江東父老',
    clue: '指心懷羞愧，沒臉見自己人。'
  },
  {
    num: 4,
    stem: '俗話說：「（　　　　　　）。」諫言可能令人不悅，但對於聽的人卻是十分受用。',
    ans: 'D',
    label: '忠言逆耳利於行，良藥苦口利於病',
    clue: '有益於人的諫言多令人不悅，能治病的藥物多苦口難嚥。'
  }
];

const SHIJI_QUOTES_POOL = [
  { code: 'A', quote: '無顏見江東父老', note: '指心懷羞愧，沒臉見自己人。' },
  { code: 'B', quote: '智者千慮，必有一失', note: '聰明的人對問題雖然深思熟慮，偶爾也會失誤出錯。' },
  { code: 'C', quote: '當斷不斷，反受其亂', note: '辦事猶豫不決，反遭受禍害牽累。' },
  { code: 'D', quote: '忠言逆耳利於行，良藥苦口利於病', note: '有益於人的諫言多令人不悅，能治病的藥物多苦口難嚥。' }
];

// 課文脈絡排序（依據 L07 心智圖）
const SEQ_DATA = [
  { id: 'B', tag: '乙', text: '【事件緣起】漢文帝出巡經過中渭橋，縣人從橋下跑出驚嚇馬匹，騎兵逮捕後交給廷尉。', originalOrder: 1 },
  { id: 'D', tag: '丁', text: '【依法審判】張釋之審問縣人，得知是無心之過，依律奏報「一人犯蹕，當罰金」。', originalOrder: 2 },
  { id: 'A', tag: '甲', text: '【文帝震怒】文帝認為此人差點讓自己受傷，不滿只判罰金，想加重刑罰。', originalOrder: 3 },
  { id: 'C', tag: '丙', text: '【據理力爭與認同】張釋之闡述法律平等與司法公正，文帝沉思良久後認同「廷尉當是也」。', originalOrder: 4 }
];

// 課文理解一：低識字易讀版（10 題，100% 依 低識字易讀版_前測與課堂討論卷 & 解析手冊）
const READING_L_DATA = [
  {
    id: 1,
    level: '推論理解',
    category: '深層語意',
    stem: '張釋之對皇帝說：「事情已經交給我處理，我就必須照規矩來」，核心想法是什麼？',
    options: [
      '官員不想聽皇帝的話，想跟皇帝吵架打架',
      '官員覺得自己的地位比皇帝大，皇帝要聽自己的',
      '處罰要依照法律的規定，不能看皇帝心情亂改',
      '官員後悔了，覺得剛才應該在路上就把犯人殺掉'
    ],
    answer: 2,
    keywords: '事情已經交給我處理、照規矩來、核心想法',
    strategy: '圈出「依照法律規定」、「不能看皇帝心情亂改」（決定答案）；排除「吵架打架」、「地位比皇帝大」、「後悔沒殺掉」。',
    explanation: '張釋之委婉說明專制君權雖能當場殺人，但既然走入司法程序交給廷尉處理，就必須回歸國家法律審判，捍衛司法獨立與法制威信。'
  },
  {
    id: 2,
    level: '推論理解',
    category: '深層語意',
    stem: '如果皇帝一不高興就隨便把處罰改得很重，會發生什麼可怕的結果？',
    options: [
      '人民不再相信政府和法律，大家會害怕得不知道怎麼做才好',
      '所有小偷壞人都會變乖，社會完全沒有壞人',
      '政府可以收到很多錢，大家生活變得很有錢',
      '士兵會覺得很輕鬆，以後都不用出來巡邏了'
    ],
    answer: 0,
    keywords: '一不高興、隨便把處罰改重、可怕結果',
    strategy: '圈出「不再相信政府和法律」、「害怕得不知道怎麼做才好」（決定答案）；排除「沒有壞人」、「變得很有錢」、「不用巡邏」。',
    explanation: '課文原文指出「是法不信於民也」與「民安所錯其手足」，法規若隨君王喜怒朝令夕改，人民就會失去信任且無所適從。'
  },
  {
    id: 3,
    level: '字面理解',
    category: '表面語意',
    stem: '張釋之問清楚事情之後，最後決定怎麼處罰那個人？',
    options: [
      '把那個人直接關進監獄一輩子',
      '覺得他很可憐，當場放走不處罰',
      '認為他太過分了，要抓去砍頭處死',
      '因為違反走路上路的規定，只要罰錢就好'
    ],
    answer: 3,
    keywords: '問清楚事情、最後決定、怎麼處罰',
    strategy: '圈出「違反規定」、「只要罰錢就好」（決定答案）；排除「關一輩子」、「放走不處罰」、「砍頭處死」。',
    explanation: '課文原文：「廷尉奏當：『一人犯蹕，當罰金。』」張釋之依律判處繳交罰金。'
  },
  {
    id: 4,
    level: '字面理解',
    category: '表面語意',
    stem: '那個從橋下跑出來的人，跟官員解釋自己為什麼會這樣做？',
    options: [
      '以為皇帝走遠了才走出來，看到馬車嚇到逃跑',
      '想找皇帝告狀喊冤，請皇帝幫忙作主',
      '想偷看皇帝長得帥不帥，被發現很害怕',
      '故意躲在橋下惡作劇，想嚇一嚇大家'
    ],
    answer: 0,
    keywords: '從橋下跑出來、解釋、為什麼會這樣做',
    strategy: '圈出「以為皇帝走遠了才走出來」、「看到馬車嚇到逃跑」（決定答案）；排除「告狀喊冤」、「偷看長相」、「故意惡作劇」。',
    explanation: '縣人回答：「聞蹕，匿橋下。久之，以為行已過，即出，見乘輿車騎即走耳。」證明純屬無心之過。'
  },
  {
    id: 5,
    level: '推論理解',
    category: '深層語意',
    stem: '皇帝生氣地說「還好我的馬很乖，換成別的馬我早就受傷了」，意思是什麼？',
    options: [
      '皇帝怪士兵平常沒有把馬教好',
      '皇帝想送這匹乖巧的馬給官員當禮物',
      '皇帝覺得自己差點沒命，那個人的罪應該判得很重',
      '皇帝想要大家稱讚他的馬真的很乖很可愛'
    ],
    answer: 2,
    keywords: '還好我的馬很乖、早就受傷了、意思是什麼',
    strategy: '圈出「差點沒命」、「罪應該判得很重」（決定答案）；排除「怪士兵」、「送禮物」、「稱讚馬可愛」。',
    explanation: '文帝以反問語氣強調事件差點危及天子安全，認為只判罰金實在太輕，心中帶有個人受驚的情緒。'
  },
  {
    id: 6,
    level: '字面理解',
    category: '表面語意',
    stem: '皇帝坐馬車經過橋上的時候，突然發生什麼事？',
    options: [
      '士兵吵架，忘記保護皇帝安全',
      '有人突然從橋下跑出來，嚇到皇帝的馬',
      '橋壞掉了，皇帝的馬車掉進水裡',
      '有人拿武器跑出來要打皇帝'
    ],
    answer: 1,
    keywords: '皇帝坐馬車、經過橋上、突然發生什麼事',
    strategy: '圈出「從橋下跑出來」、「嚇到皇帝的馬」（決定答案）；排除「士兵吵架」、「橋壞掉」、「拿武器打皇帝」。',
    explanation: '課文開頭明確記載：「上行，出中渭橋，有一人從橋下走出，乘輿馬驚。」'
  },
  {
    id: 7,
    level: '統整詮釋',
    category: '深層語意',
    stem: '皇帝想了很久之後，最後對張釋之說「你說得對」，可以看出皇帝是一個怎樣的人？',
    options: [
      '表面上假裝答應，心裡想著以後找機會報仇的人',
      '吵架吵輸了覺得很丟臉，只好無奈點頭的人',
      '覺得肚子餓了想快點回宮吃飯，不想再說話的人',
      '能控制自己的脾氣，願意聽真話並遵守法律的好長官'
    ],
    answer: 3,
    keywords: '想了很久、說「你說得對」、怎樣的人',
    strategy: '圈出「控制脾氣」、「願意聽真話並遵守法律」（決定答案）；排除「假裝答應報仇」、「吵輸無奈」、「想回宮吃飯」。',
    explanation: '文帝身為至高無上的君王，經過內心沉思後收回情緒成命，展現察納雅言、尊重國家法律的明君風範。'
  },
  {
    id: 8,
    level: '字詞詮釋',
    category: '深層語意',
    stem: '課文說執法官員要像「天下之平（天平／秤子）」一樣，這是要官員做到什麼事？',
    options: [
      '官員要平平安安上班，不要惹長官生氣',
      '官員每天都要量體重，不能變得太胖',
      '判決要像天平一樣公平，不能隨便亂偏心',
      '官員上班的地方地板一定要鋪得很平整'
    ],
    answer: 2,
    keywords: '天下之平、天平／秤子、做到什麼事',
    strategy: '圈出「像天平一樣公平」、「不能隨便亂偏心」（決定答案）；排除「平平安安上班」、「量體重」、「地板平整」。',
    explanation: '「平」在此作名詞，借指「標準、天秤」。廷尉掌管全國司法，判決必須客觀公正，一旦偏頗國家法制就會崩壞。'
  },
  {
    id: 9,
    level: '字面理解',
    category: '表面語意',
    stem: '皇帝聽完張釋之說「只要罰錢」之後，心裡覺得如何？',
    options: [
      '非常生氣，覺得處罰太輕了很不能接受',
      '安靜地走回宮殿，完全不在意這件事',
      '很高興，稱讚張釋之處罰得剛剛好',
      '覺得張釋之很聰明，要多發薪水給他'
    ],
    answer: 0,
    keywords: '聽完「只要罰錢」、心裡覺得如何',
    strategy: '圈出「非常生氣」、「處罰太輕不能接受」（決定答案）；排除「不在意」、「很高興稱讚」、「多發薪水」。',
    explanation: '課文原文：「文帝怒曰：『此人親驚吾馬……而廷尉乃當之罰金！』」'
  },
  {
    id: 10,
    level: '統整詮釋',
    category: '深層語意',
    stem: '讀完「張釋之執法」這個故事，它最想讓我們學會什麼重要道理？',
    options: [
      '遇到大官或大老闆，只要乖乖討好他們就可以',
      '法律面前人人平等，有權力的人也要一起守法',
      '只要很有錢很有勢力，就可以自己改法律規定',
      '在路上看到長官出巡，最好的方法就是假裝沒看到'
    ],
    answer: 1,
    keywords: '張釋之執法、最想讓我們學會、重要道理',
    strategy: '圈出「法律面前人人平等」、「有權力的人也要一起守法」（決定答案）；排除「討好大官」、「自己改規定」、「假裝沒看到」。',
    explanation: '全篇以「法者，天子所與天下公共也」為綱領，奠定了法律面前天子與庶民一律平等、司法不受政治干預的法治真諦。'
  }
];

// 課文理解二：普通版（10 題，100% 依 普通版_前測與課堂討論卷 & 解析手冊）
const READING_H_DATA = [
  {
    id: 1,
    level: '推論理解',
    category: '深層語意',
    stem: '張釋之提到「且方其時，上使立誅之則已。今既下廷尉……」，他這段話的核心論點是什麼？',
    options: [
      '後悔當時沒有立刻殺了縣人，現在已經來不及處死',
      '暗示廷尉的權力大於皇帝，皇帝必須聽從廷尉命令',
      '既然案子已經交付司法官，就必須回歸國家法律審判，不能憑皇帝情緒加重刑罰',
      '鼓勵皇帝以後遇到任何犯人，都應該在現場直接處決'
    ],
    answer: 2,
    keywords: '立誅之則已、既下廷尉、核心論點',
    strategy: '圈出「交付司法官」、「回歸法律審判」、「不能憑皇帝情緒加刑」（決定答案）；排除「後悔沒殺」、「現場直接處決」、「權力大於皇帝」。',
    explanation: '張釋之委婉說明專制君權雖能當場殺人，但既然走入司法程序，就必須捍衛司法獨立與法制威信。'
  },
  {
    id: 2,
    level: '推論理解',
    category: '深層語意',
    stem: '若皇帝依據自己的憤怒任意加重刑罰，張釋之認為會對國家社會造成什麼嚴重的後果？',
    options: [
      '法律將失去人民的信任，百姓會手足無措、無所適從',
      '大家都會稱讚皇帝執法嚴厲，壞人從此不敢犯法',
      '國庫將會收到更多罰金，政府財政大幅好轉',
      '騎兵會變得更加懶散，不再認真巡查道路安全'
    ],
    answer: 0,
    keywords: '任意加重刑罰、嚴重後果',
    strategy: '圈出「失去人民信任」、「百姓手足無措」（決定答案）；排除「國庫財政好轉」、「稱讚嚴厲」、「騎兵懶散」。',
    explanation: '課文原文指出「是法不信於民也」與「民安所錯其手足」，法規朝令夕改隨君王喜怒而變，人民將對體制絕望。'
  },
  {
    id: 3,
    level: '字面理解',
    category: '表面語意',
    stem: '張釋之審問完縣人之後，依照當時法律向文帝奏報的判決結果是什麼？',
    options: [
      '犯下驚嚇天子的死罪，判處斬首示眾',
      '認為純屬意外無心之過，當場無罪釋放',
      '犯了大不敬之罪，判處流放邊疆勞役',
      '觸犯禁止通行的命令（犯蹕），判處罰金'
    ],
    answer: 3,
    keywords: '審問完、奏報、判決結果',
    strategy: '圈出「犯蹕」、「判處罰金」（決定答案）；排除「斬首示眾」、「流放邊疆」、「無罪釋放」。',
    explanation: '課文原文：「廷尉奏當：『一人犯蹕，當罰金。』」'
  },
  {
    id: 4,
    level: '字面理解',
    category: '表面語意',
    stem: '根據縣人的供詞，他當時為什麼會躲在橋下，後來又跑出來？',
    options: [
      '聽說皇帝出巡管制而躲避，以為隊伍已過才出來，看到車駕嚇得逃跑',
      '為了偷看皇帝的長相，被騎兵發現後心虛逃跑',
      '故意躲在橋下惡作劇，想測試皇帝騎兵的反應',
      '想要攔轎告狀喊冤，卻因為太害怕而逃跑'
    ],
    answer: 0,
    keywords: '縣人供詞、躲在橋下、後來跑出來',
    strategy: '圈出「聽說出巡管制」、「以為隊伍已過才出來」（決定答案）；排除「攔轎喊冤」、「惡作劇」、「偷看長相」。',
    explanation: '縣人回答：「聞蹕，匿橋下。久之，以為行已過，即出，見乘輿車騎即走耳。」證明純屬無心之過。'
  },
  {
    id: 5,
    level: '推論理解',
    category: '深層語意',
    stem: '漢文帝生氣地說「吾馬賴柔和，令他馬，固不敗傷我乎」，他這句話背後想表達的意思是什麼？',
    options: [
      '皇帝怪罪騎兵平常沒有把馬匹訓練得更加聽話',
      '皇帝認為任何馬都不可能傷害自己，是在安慰官員',
      '幸虧自己的馬性情溫和，若是別的馬早就害皇帝受傷，因此犯人罪責重大',
      '皇帝稱讚自己的座騎非常優秀，想藉機炫耀神駒'
    ],
    answer: 2,
    keywords: '吾馬賴柔和、固不敗傷我乎、想表達的意思',
    strategy: '圈出「幸虧馬溫和」、「否則早就受傷」、「罪責重大」（決定答案）；排除「炫耀神駒」、「怪罪訓練」、「安慰官員」。',
    explanation: '文帝以反問語氣強調事件差點危及天子安全，認為只判罰金實在太輕，心中帶有個人受驚的情緒。'
  },
  {
    id: 6,
    level: '字面理解',
    category: '表面語意',
    stem: '當漢文帝出巡經過中渭橋時，發生了什麼意外突發事件？',
    options: [
      '騎兵發生內部爭執，延誤了出巡時間',
      '有人突然從橋下跑出來，驚嚇到皇帝座車的馬',
      '橋面突然倒塌，皇帝的馬車掉入河中',
      '有刺客拿著武器衝出來攻擊皇帝'
    ],
    answer: 1,
    keywords: '漢文帝出巡、中渭橋、突發事件',
    strategy: '圈出「橋下跑出來」、「驚嚇座車的馬」（決定答案）；排除「刺客攻擊」、「橋面倒塌」、「騎兵爭執」。',
    explanation: '課文開頭明確記載：「上行，出中渭橋，有一人從橋下走出，乘輿馬驚。」'
  },
  {
    id: 7,
    level: '統整詮釋',
    category: '深層語意',
    stem: '文末漢文帝沉默沉思「良久」，最後說出「廷尉當是也」，這展現出漢文帝具有怎樣的君王胸襟？',
    options: [
      '在群臣面前愛面子，故意假裝答應但事後報復',
      '因為找不到法律條文反駁，只好無奈被迫認輸',
      '覺得這件事無關緊要，只想趕快結束爭論回宮',
      '能克制個人情緒、採納忠言，願意尊重法制的明君雅量'
    ],
    answer: 3,
    keywords: '良久、廷尉當是也、君王胸襟',
    strategy: '圈出「克制個人情緒」、「採納忠言」、「尊重法制雅量」（決定答案）；排除「假裝答應事後報復」、「無奈認輸」、「覺得無關緊要」。',
    explanation: '文帝身為至高無上的專制君王，經過內心天人交戰後收回情緒成命，展現察納雅言、尊重國家法律的明君風範。'
  },
  {
    id: 8,
    level: '字詞詮釋',
    category: '深層語意',
    stem: '張釋之說「廷尉，天下之平也，一傾而天下用法皆為輕重」，句中「天下之平」的含意為何？',
    options: [
      '天下的土地都非常平坦，皇帝的馬車可以隨意奔馳',
      '法律是用來掃除天下所有的敵人，維持地方平靜',
      '司法執法人員是國家公正的標準，必須像秤一樣公平不偏不倚',
      '廷尉的官職是朝廷中最平安、最沒有危險的職位'
    ],
    answer: 2,
    keywords: '廷尉、天下之平、一傾、含意為何',
    strategy: '圈出「國家公正標準」、「像秤一樣公平不偏」（決定答案）；排除「最平安職位」、「掃除敵人」、「土地平坦」。',
    explanation: '「平」在此作名詞，借指「標準、天秤」。廷尉掌管全國司法，判決必須客觀公正，一旦偏頗國家法制就會崩壞。'
  },
  {
    id: 9,
    level: '字面理解',
    category: '表面語意',
    stem: '漢文帝聽完張釋之的罰金判決後，當下的反應與態度是什麼？',
    options: [
      '非常憤怒，認為處罰太輕，無法接受只罰錢',
      '冷靜不說話，立刻退朝回宮思考',
      '稱讚張釋之依法審判，當場賞賜黃金',
      '覺得縣人很可憐，主動提議免除他的罰金'
    ],
    answer: 0,
    keywords: '漢文帝、聽完判決、當下反應',
    strategy: '圈出「非常憤怒」、「處罰太輕」（決定答案）；排除「當場賞賜」、「免除罰金」、「冷靜退朝」。',
    explanation: '課文原文：「文帝怒曰：『此人親驚吾馬……而廷尉乃當之罰金！』」'
  },
  {
    id: 10,
    level: '統整詮釋',
    category: '深層語意',
    stem: '綜合全文，「張釋之執法」這個歷史故事，最想傳達給現代社會的公民核心價值是什麼？',
    options: [
      '遇到地位比自己高的人，一定要想辦法討好順從',
      '法律面前人人平等，司法獨立與公正客觀是民主法治的基石',
      '只要擁有絕對的權力，就可以依照心情改變法律規則',
      '在路上遇到長官或貴賓出巡時，最好假裝沒看到直接走開'
    ],
    answer: 1,
    keywords: '張釋之執法、現代社會、公民核心價值',
    strategy: '圈出「法律面前人人平等」、「司法獨立與公正客觀」（決定答案）；排除「討好順從」、「有權力就可改法」、「假裝沒看到」。',
    explanation: '全篇以「法者，天子所與天下公共也」為綱領，奠定了法律面前天子與庶民一律平等、司法不受政治干預的法治真諦。'
  }
];

module.exports = {
  LESSON_META,
  PARAGRAPHS,
  SUMMARY_QUESTIONS,
  WORDS1_DATA,
  WORDS2_DATA,
  NOTES_DATA,
  NOTES_CHOICE_DATA,
  SIMILAR_DATA,
  SIMILAR_ITEMS_9,
  MATCH_DATA_PART1,
  MATCH_DATA_PART2,
  SHIJI_QUOTES_POOL,
  SEQ_DATA,
  READING_L_DATA,
  READING_H_DATA
};
