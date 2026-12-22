// generate_l9_audio_exams.cjs
// 產出 L9〈一棵開花的樹〉全 11 卷有聲考卷 HTML (有聲考卷/html/L9/) 與對應 Word 學生卷 (有聲考卷/word/L9/)
'use strict';

const fs = require('fs');
const path = require('path');
const D = require('./l9_data.cjs');

const ROOT = path.resolve(__dirname, '..', '..');
const L8_TEMPLATE_PATH = path.join(ROOT, '有聲考卷', 'html', 'L8', 'L8-NA.html');
const OUT_HTML_DIR = path.join(ROOT, '有聲考卷', 'html', 'L9');
const OUT_WORD_DIR = path.join(ROOT, '有聲考卷', 'word', 'L9');
const L9_WS_DIR = path.join(ROOT, 'L9 一棵開花的樹', '學習單', 'Word檔');
const SCRATCH_SRC_DIR = 'C:\\Users\\user\\.gemini\\antigravity\\brain\\b9eff227-28e9-455d-9015-f77fcb293214\\scratch\\l9_sources';
const SCRATCH_CLEAN_DIR = 'C:\\Users\\user\\.gemini\\antigravity\\brain\\b9eff227-28e9-455d-9015-f77fcb293214\\scratch\\l9_extracted';

fs.mkdirSync(OUT_HTML_DIR, { recursive: true });
fs.mkdirSync(OUT_WORD_DIR, { recursive: true });

const tpl = fs.readFileSync(L8_TEMPLATE_PATH, 'utf8');
const headBeforeMain = tpl.slice(0, tpl.indexOf('<main class="main-wrap">'));
const bodyAfterMain = tpl.slice(tpl.indexOf('</main>') + '</main>'.length);

function escAttr(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function escH(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function seededShuffle(arr, seed) {
  const result = [...arr];
  let m = result.length;
  let s = seed;
  const nextRand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  while (m) {
    const i = Math.floor(nextRand() * m--);
    const t = result[m];
    result[m] = result[i];
    result[i] = t;
  }
  return result;
}

function shuffleMcqItem(item, seed) {
  const correctText = item.options[item.ans];
  const newOpts = seededShuffle(item.options, seed);
  return { ...item, options: newOpts, ans: newOpts.indexOf(correctText) };
}

function buildAudioExamHtml({ code, numCode, title, wordFileName, mainInnerHtml, answersObj }) {
  let head = headBeforeMain
    .replace(/<title>[\s\S]*?<\/title>/, `<title>🎧 [${code}] 第九課〈一棵開花的樹〉${escH(title)}</title>`)
    .replace(/href="\.\.\/\.\.\/word\/L8\/[^"]+"/, `href="../../word/L9/${wordFileName}"`);

  const encoded = Buffer.from(JSON.stringify(answersObj), 'utf8').toString('base64');
  let tail = bodyAfterMain
    .replace(/const ENCODED_ANSWERS = "[^"]*";/, `const ENCODED_ANSWERS = "${encoded}";`)
    .replace(/l8_teacher_check_mode/g, 'l9_teacher_check_mode');

  return `${head}<main class="main-wrap">\n${mainInnerHtml}\n  </main>${tail}`;
}

// ==========================================
// 1. Copy all 11 Word files to 有聲考卷/word/L9/
// ==========================================
const wordCopies = [
  [path.join(L9_WS_DIR, '解釋_卷A_學生版.docx'), 'L9-NA_一棵開花的樹_解釋卷A_學生版.docx'],
  [path.join(L9_WS_DIR, '115上B3國L9解釋卷B 學用.docx'), 'L9-NB_一棵開花的樹_解釋卷B_學生版.docx'],
  [path.join(L9_WS_DIR, '115上B3國L9解釋卷C 學用.docx'), 'L9-NC_一棵開花的樹_解釋卷C_學生版.docx'],
  [path.join(L9_WS_DIR, '115上B3國L9相似字卷B 學用.docx'), 'L9-SB_一棵開花的樹_相似字卷B_學生版.docx'],
  [path.join(L9_WS_DIR, '115上B3國L9相似字卷C 學用.docx'), 'L9-SC_一棵開花的樹_相似字卷C_學生版.docx'],
  [path.join(SCRATCH_SRC_DIR, '一棵開花的樹_課文理解學習單_普通版_前測與課堂討論卷_12pt.docx'), 'L9-RH1_一棵開花的樹_課文理解普通版_前測與討論卷.docx'],
  [path.join(SCRATCH_SRC_DIR, '一棵開花的樹_課文理解學習單_普通版_後測卷_12pt.docx'), 'L9-RH2_一棵開花的樹_課文理解普通版_後測卷.docx'],
  [path.join(SCRATCH_SRC_DIR, '一棵開花的樹_課文理解學習單_普通版_補考分層亂序卷_12pt.docx'), 'L9-RH3_一棵開花的樹_課文理解普通版_補考卷.docx'],
  [path.join(SCRATCH_SRC_DIR, '一棵開花的樹_課文理解學習單_低識字易讀版_前測與課堂討論卷_12pt.docx'), 'L9-RL1_一棵開花的樹_課文理解易讀版_前測與討論卷.docx'],
  [path.join(SCRATCH_SRC_DIR, '一棵開花的樹_課文理解學習單_低識字易讀版_後測卷_12pt.docx'), 'L9-RL2_一棵開花的樹_課文理解易讀版_後測卷.docx'],
  [path.join(SCRATCH_SRC_DIR, '一棵開花的樹_課文理解學習單_低識字易讀版_補考分層亂序卷_12pt.docx'), 'L9-RL3_一棵開花的樹_課文理解易讀版_補考卷.docx']
];

for (const [src, dstName] of wordCopies) {
  fs.copyFileSync(src, path.join(OUT_WORD_DIR, dstName));
}
console.log(`✅ Copied 11 Word files to ${OUT_WORD_DIR}`);

// ==========================================
// 2. Generate L9-NA, L9-NB, L9-NC (解釋卷 A/B/C)
// ==========================================
const NOTES_VERSIONS = [
  { key: 'A', code: 'L9-NA', numCode: '951', name: '卷 A', seed: 101, wordFile: 'L9-NA_一棵開花的樹_解釋卷A_學生版.docx' },
  { key: 'B', code: 'L9-NB', numCode: '952', name: '卷 B', seed: 202, wordFile: 'L9-NB_一棵開花的樹_解釋卷B_學生版.docx' },
  { key: 'C', code: 'L9-NC', numCode: '953', name: '卷 C', seed: 303, wordFile: 'L9-NC_一棵開花的樹_解釋卷C_學生版.docx' }
];

const ttsSafe = s => String(s).replace(/朝暾/g, '招吞').replace(/開闔/g, '開合').replace(/跌宕/g, '蝶當').replace(/祝禱/g, '祝島').replace(/視若無睹/g, '視若無賭');

for (const v of NOTES_VERSIONS) {
  const shuffledNotes = seededShuffle(D.NOTES_DATA, v.seed + 37);
  const shuffledPool = seededShuffle(D.NOTES_DATA, v.seed + 71);
  const shuffledMcq = seededShuffle(D.NOTES_CHOICE_DATA, v.seed + 97).map((q, idx) =>
    shuffleMcqItem(q, v.seed + 127 + idx * 13)
  );
  const optLetters = ['A', 'B', 'C', 'D'];
  const answersObj = {};

  const chipsHtml = shuffledPool.map(item =>
    `<button type="button" class="word-bank-chip" onclick="speakText('${escAttr(ttsSafe(item.term))}', this)" title="點擊聽詞語發音">🔊 ${escH(item.term)}</button>`
  ).join('');

  const p1Cards = shuffledNotes.map((n, idx) => {
    const qid = `p1_q${idx + 1}`;
    answersObj[qid] = {
      badge: `✔️ 標準答案：【${n.term}】`,
      detail: `課文原句：「${n.quote}」（注音：${n.zhuyin}）`,
      spoken: `第 ${idx + 1} 題標準答案：${ttsSafe(n.term)}。課文原句：「${ttsSafe(n.quote)}」`
    };
    return `
      <div class="q-card" id="card_${qid}">
        <div class="q-header">
          <div class="q-num-wrap">
            <span class="q-num-badge">第 ${idx + 1} 題</span>
            <span class="q-type-tag">配合寫詞</span>
          </div>
          <button type="button" class="btn-speak-main" onclick="speakText('題型一，第 ${idx + 1} 題。課本注釋釋義：${escAttr(ttsSafe(n.def))}。請從詞語參考庫找出正確詞語寫在紙本上。', this)">🔊 報讀本題</button>
        </div>
        <div class="q-stem">釋義：<strong>${escH(n.def)}</strong></div>
        <div class="paper-write-hint">✍️ 請在紙本考卷第 ${idx + 1} 題空格寫出對應詞語</div>
        <div class="teacher-ans-slot" data-qid="${qid}"></div>
      </div>`;
  }).join('\n');

  const p2Cards = shuffledMcq.map((q, idx) => {
    const qid = `p2_q${idx + 1}`;
    const ansL = optLetters[q.ans];
    const ansTxt = q.options[q.ans];
    answersObj[qid] = {
      badge: `✔️ 標準答案：(${ansL}) ${ansTxt}`,
      detail: `正確答案 (${ansL}) ${ansTxt}。`,
      spoken: `第 ${idx + 1} 題標準答案：選項 ${ansL}，${ttsSafe(ansTxt)}。`
    };
    const fullSpeak = `第 ${idx + 1} 題。${ttsSafe(q.stem)} ` + q.options.map((o, oi) => `選項 ${optLetters[oi]}，${ttsSafe(o)}。`).join(' ');
    const optsHtml = q.options.map((o, oi) => `
      <div class="opt-row">
        <button type="button" class="btn-speak-opt" onclick="speakText('選項 ${optLetters[oi]}，${escAttr(ttsSafe(o))}', this)" title="單獨聽選項 ${optLetters[oi]}">🔊</button>
        <span class="opt-letter">(${optLetters[oi]})</span>
        <span class="opt-text">${escH(o)}</span>
      </div>`).join('\n');
    return `
      <div class="q-card" id="card_${qid}">
        <div class="q-header">
          <div class="q-num-wrap">
            <span class="q-num-badge">第 ${idx + 1} 題</span>
            <span class="q-type-tag">單選題</span>
          </div>
          <button type="button" class="btn-speak-main" onclick="speakText('${escAttr(fullSpeak)}', this)">🔊 整題報讀</button>
        </div>
        <div class="q-stem">${escH(q.stem)}</div>
        <div class="opts-list">${optsHtml}</div>
        <div class="teacher-ans-slot" data-qid="${qid}"></div>
      </div>`;
  }).join('\n');

  const mainInner = `
    <section class="exam-hero">
      <div class="code-row">
        <span class="code-pill">🏷️ 考卷編碼：${v.code}</span>
        <span class="num-code-pill">🔢 數字快捷碼：${v.numCode}</span>
        <span class="unit-pill">第九課〈一棵開花的樹〉</span>
      </div>
      <h1>第九課〈一棵開花的樹〉解釋學習單（${v.name}）</h1>
      <div class="paper-notice">
        💡 <strong>作答指引：</strong>請拿出您的<strong>紙本考卷（核對右上角代號 ${v.code} 或 ${v.numCode}）</strong>，點擊各題「🔊 報讀」按鈕聆聽題目與選項，並直接在紙本上書寫作答。
      </div>
    </section>
    <div class="section-jump-bar no-print">
      <a href="#sec_part1" class="jump-pill">📌 題型一：詞與解釋配合題（${D.NOTES_DATA.length}題）</a>
      <a href="#sec_part2" class="jump-pill">📌 題型二：課本注釋文意單選（${D.NOTES_CHOICE_DATA.length}題）</a>
    </div>
    <section class="exam-section" id="sec_part1">
      <div class="section-banner">
        <div>
          <h2>題型一：詞與解釋配合題（全課 ${D.NOTES_DATA.length} 則注釋）</h2>
          <p>說明：請聽讀或細讀下方標準釋義，從【詞語參考庫】中找出正確詞語，直接填寫在紙本欄位中。</p>
        </div>
      </div>
      <div class="word-bank-box">
        <div class="word-bank-header">
          <strong>📚 【詞語參考庫】（點擊詞語可聽發音）：</strong>
          <button type="button" class="btn-speak-sub" onclick="speakText('詞語參考庫共有八個詞語：${escAttr(shuffledPool.map(x => ttsSafe(x.term)).join('、'))}', this)">🔊 朗讀全部參考詞庫</button>
        </div>
        <div class="word-bank-chips">${chipsHtml}</div>
      </div>
      ${p1Cards}
    </section>
    <section class="exam-section" id="sec_part2">
      <div class="section-banner">
        <div>
          <h2>題型二：課本注釋文意單選（共 ${D.NOTES_CHOICE_DATA.length} 題）</h2>
          <p>說明：請聽讀或細讀題幹與四個選項，在紙本括弧中填入最正確的選項代號 (A、B、C 或 D)。</p>
        </div>
      </div>
      ${p2Cards}
    </section>`;

  const html = buildAudioExamHtml({
    code: v.code,
    numCode: v.numCode,
    title: `解釋學習單（${v.name}）`,
    wordFileName: v.wordFile,
    mainInnerHtml: mainInner,
    answersObj
  });
  fs.writeFileSync(path.join(OUT_HTML_DIR, `${v.code}.html`), html, 'utf8');
}
console.log('✅ Generated L9-NA, L9-NB, L9-NC');

// ==========================================
// 3. Generate L9-SB, L9-SC (相似字卷 B/C)
// ==========================================
const SIMILAR_MCQ_PART1 = [
  { tag: '【異音字讀音辨識】', stem: '「行事謹慎」的「慎」字，正確讀音是什麼？', options: ['ㄕㄣˋ', 'ㄓㄣˇ', 'ㄓㄣˋ', 'ㄔㄣ'], ans: 0 },
  { tag: '【異音字讀音辨識】', stem: '「思慮縝密」中，「縝」字的正確讀音是什麼？', options: ['ㄕㄣˋ', 'ㄓㄣˇ', 'ㄓㄣˋ', 'ㄔㄣ'], ans: 1 },
  { tag: '【異音字讀音辨識】', stem: '「心驚膽顫」與「四季遞嬗」的讀音分別為何？', options: ['ㄓㄢˋ ／ ㄕㄢˋ', 'ㄔㄢˋ ／ ㄊㄢˊ', 'ㄓㄢ ／ ㄕㄢ', 'ㄊㄢˊ ／ ㄕㄢˋ'], ans: 0 },
  { tag: '【異音字讀音辨識】', stem: '下列哪一組「　」中的字，讀音完全相同？', options: ['「慎」重 ／ 「鎮」定', '心驚膽「顫」 ／ 如坐針「氈」', '「壇」前 ／ 「檀」香', '「嗔」怒 ／ 「縝」密'], ans: 2 },
  { tag: '【同字族情境選字（部首提示）】', stem: '「行事謹（　）」指小心謹慎，屬於內心態度（心部），應填入哪一個字？', options: ['慎', '縝', '鎮', '嗔'], ans: 0 },
  { tag: '【同字族情境選字（部首提示）】', stem: '「思慮（　）密」指心思細密如絲線般有條理（糸部），應填入哪一個字？', options: ['慎', '縝', '鎮', '嗔'], ans: 1 },
  { tag: '【同字族情境選字（部首提示）】', stem: '「（　）怒不已」指生氣發怒的樣子，與嘴巴說話發怒（口部）有關，應填入哪一個字？', options: ['慎', '縝', '鎮', '嗔'], ans: 3 },
  { tag: '【同字族情境選字（部首提示）】', stem: '「如坐針（　）」指獸毛製成的織物（毛部），應填入哪一個字？', options: ['顫', '擅', '壇', '氈'], ans: 3 },
  { tag: '【同字族情境選字（部首提示）】', stem: '「燃著（　）香」指一種有香氣的植物樹木（木部），應填入哪一個字？', options: ['檀', '羶', '嬗', '壇'], ans: 0 },
  { tag: '【同字族情境選字（部首提示）】', stem: '「有點腥（　）」指羊臊味（羊部），應填入哪一個字？', options: ['檀', '羶', '嬗', '氈'], ans: 1 }
];

const SIMILAR_MCQ_PART2 = [
  { tag: '【同字族情境選字】', stem: '鄭店長思慮（　）密，做事總是再三確認細節。', options: ['慎', '縝', '鎮', '嗔'], ans: 1 },
  { tag: '【同字族情境選字】', stem: '面對無理取鬧的顧客，他依然能（　）定應付，毫不慌亂。', options: ['慎', '縝', '鎮', '嗔'], ans: 2 },
  { tag: '【同字族情境選字】', stem: '在警方強力增援下，混亂的場面才得以（　）住。', options: ['慎', '縝', '鎮', '嗔'], ans: 2 },
  { tag: '【同字族情境選字】', stem: '他不但（　）長詞曲創作，歌聲也美妙動人。', options: ['顫', '擅', '壇', '氈'], ans: 1 },
  { tag: '【同字族情境選字】', stem: '他憑著優異的創作才華，在歌（　）占有一席之地。', options: ['顫', '擅', '壇', '氈'], ans: 2 },
  { tag: '【同字族情境選字】', stem: '每次登臺前看見臺下黑壓壓的人群，他還是免不了一陣心驚膽（　）。', options: ['顫', '擅', '壇', '氈'], ans: 0 },
  { tag: '【同字族情境選字】', stem: '還沒輪到他上臺報告時，他緊張得如坐針（　）。', options: ['顫', '擅', '壇', '氈'], ans: 3 },
  { tag: '【同字族情境選字】', stem: '四季遞（　），秋去冬來，天氣漸漸變冷。', options: ['檀', '羶', '嬗', '壇'], ans: 2 },
  { tag: '【同字族情境選字】', stem: '走進廟宇，神壇前燃著清雅的（　）香，讓人心情平靜。', options: ['檀', '羶', '嬗', '氈'], ans: 0 },
  { tag: '【短詞用字完全正確】', stem: '下列哪一個詞語的用字「完全正確」？', options: ['思慮慎密', '行事謹縝', '心驚膽擅', '如坐針氈'], ans: 3 },
  { tag: '【短詞用字完全正確】', stem: '下列哪一個詞語的用字「完全正確」？', options: ['四季遞檀', '有點腥羶', '擅長詞曲', '鎮怒不已'], ans: 2 },
  { tag: '【短詞用字完全正確】', stem: '下列哪一個詞語的用字「完全正確」？', options: ['神壇檀香', '歌氈明星', '謹鎮小心', '四季遞顫'], ans: 0 }
];

const SIM_VERSIONS = [
  { key: 'B', code: 'L9-SB', numCode: '962', name: '卷 B', seed: 202, wordFile: 'L9-SB_一棵開花的樹_相似字卷B_學生版.docx' },
  { key: 'C', code: 'L9-SC', numCode: '963', name: '卷 C', seed: 303, wordFile: 'L9-SC_一棵開花的樹_相似字卷C_學生版.docx' }
];

for (const v of SIM_VERSIONS) {
  const optLetters = ['A', 'B', 'C', 'D'];
  const answersObj = {};

  const renderSimSection = (items, seedOffset, stepMult, prefix) => {
    const shuffled = seededShuffle(items, v.seed + seedOffset).map((q, idx) =>
      shuffleMcqItem(q, v.seed + seedOffset + idx * stepMult)
    );
    return shuffled.map((q, idx) => {
      const qid = `${prefix}_q${idx + 1}`;
      const ansL = optLetters[q.ans];
      const ansTxt = q.options[q.ans];
      answersObj[qid] = {
        badge: `✔️ 標準答案：(${ansL}) ${ansTxt}`,
        detail: `正確選項 (${ansL}) ${ansTxt}。`,
        spoken: `第 ${idx + 1} 題標準答案：選項 ${ansL}，${ansTxt}。`
      };
      const safeStemSpeak = q.stem.replace(/（　）/g, '，空格，');
      const fullSpeak = `第 ${idx + 1} 題，${q.tag.replace(/[【】]/g, '')}。${safeStemSpeak} ` +
        q.options.map((o, oi) => `選項 ${optLetters[oi]}，${o}。`).join(' ');
      const optsHtml = q.options.map((o, oi) => `
        <div class="opt-row">
          <button type="button" class="btn-speak-opt" onclick="speakText('選項 ${optLetters[oi]}，${escAttr(o)}', this)" title="單獨聽選項 ${optLetters[oi]}">🔊</button>
          <span class="opt-letter">(${optLetters[oi]})</span>
          <span class="opt-text">${escH(o)}</span>
        </div>`).join('\n');
      return `
        <div class="q-card" id="card_${qid}">
          <div class="q-header">
            <div class="q-num-wrap">
              <span class="q-num-badge">第 ${idx + 1} 題</span>
              <span class="q-type-tag">${escH(q.tag.replace(/[【】]/g, ''))}</span>
            </div>
            <button type="button" class="btn-speak-main" onclick="speakText('${escAttr(fullSpeak)}', this)">🔊 整題報讀</button>
          </div>
          <div class="q-stem">${escH(q.stem)}</div>
          <div class="opts-list opts-grid-2">${optsHtml}</div>
          <div class="teacher-ans-slot" data-qid="${qid}"></div>
        </div>`;
    }).join('\n');
  };

  const s1Html = renderSimSection(SIMILAR_MCQ_PART1, 53, 17, 's1');
  const s2Html = renderSimSection(SIMILAR_MCQ_PART2, 211, 19, 's2');

  const mainInner = `
    <section class="exam-hero">
      <div class="code-row">
        <span class="code-pill">🏷️ 考卷編碼：${v.code}</span>
        <span class="num-code-pill">🔢 數字快捷碼：${v.numCode}</span>
        <span class="unit-pill">第九課〈一棵開花的樹〉</span>
      </div>
      <h1>第九課〈一棵開花的樹〉相似字形音義學習單（${v.name}）</h1>
      <div class="paper-notice">
        💡 <strong>作答指引：</strong>請拿出您的<strong>紙本考卷（核對右上角代號 ${v.code} 或 ${v.numCode}）</strong>，點擊各題「🔊 報讀」按鈕聆聽題目與選項，並直接在紙本上書寫作答。
      </div>
    </section>
    <div class="section-jump-bar no-print">
      <a href="#sec_sim1" class="jump-pill">📌 題型一：字音與部首形義選擇題（10題｜有提示）</a>
      <a href="#sec_sim2" class="jump-pill">📌 題型二：語境選字與用字辨識（12題｜無提示）</a>
    </div>
    <section class="exam-section" id="sec_sim1">
      <div class="section-banner">
        <div>
          <h2>題型一：字音與部首形義選擇題（共 10 題單選）｜基礎／策略鷹架版</h2>
          <p>說明：請細讀或聽讀題目與部首提示，從選項中選出最正確的答案，並在紙本括弧中填入代號 (A、B、C 或 D)。</p>
        </div>
      </div>
      ${s1Html}
    </section>
    <section class="exam-section" id="sec_sim2">
      <div class="section-banner">
        <div>
          <h2>題型二：語境選字與用字辨識選擇題（共 12 題單選）｜進階／段考銜接版</h2>
          <p>說明：請根據句子語境或詞語正確用字，在紙本括弧中填入最正確的選項代號 (A、B、C 或 D)。</p>
        </div>
      </div>
      ${s2Html}
    </section>`;

  const html = buildAudioExamHtml({
    code: v.code,
    numCode: v.numCode,
    title: `相似字形音義學習單（${v.name}）`,
    wordFileName: v.wordFile,
    mainInnerHtml: mainInner,
    answersObj
  });
  fs.writeFileSync(path.join(OUT_HTML_DIR, `${v.code}.html`), html, 'utf8');
}
console.log('✅ Generated L9-SB, L9-SC');

// ==========================================
// 4. Generate L9-RH1~RH3, L9-RL1~RL3 (課文理解 6 卷)
// ==========================================
function parseDocxQuestions(cleanTxtPath) {
  const lines = fs.readFileSync(cleanTxtPath, 'utf8').split('\n').map(s => s.trim()).filter(Boolean);
  const qs = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/\[([^\]]+)\]\s*(\d+)\.\s*(.+)$/);
    if (m) {
      const level = m[1];
      const num = parseInt(m[2], 10);
      const stem = m[3];
      const options = [];
      for (let k = 1; k <= 4; k++) {
        const om = (lines[i + k] || '').match(/^\(([A-D])\)\s*(.+)$/);
        if (om) options.push(om[2]);
      }
      qs.push({ num, level, stem, options });
      i += 4;
    }
  }
  return qs;
}

const RC_EXAMS = [
  {
    code: 'L9-RH1', numCode: '971', track: '普通版', stage: '前測與課堂討論卷',
    cleanFile: '一棵開花的樹_課文理解學習單_普通版_前測與課堂討論卷_12pt.clean.txt',
    wordFile: 'L9-RH1_一棵開花的樹_課文理解普通版_前測與討論卷.docx',
    ansLetters: ['C', 'A', 'D', 'A', 'C', 'B', 'D', 'C', 'A', 'B'],
    origNums: [7, 8, 3, 2, 5, 1, 9, 6, 4, 10],
    baseData: D.READING_H_DATA,
    guide: '1. 請先聽讀或讀懂題目，並在紙本題幹中「圈出題目關鍵字」（掌握問的是誰、何時、何種心情或動作）。<br>2. 閱讀選項時，請在選項中「圈選出能決定它是答案、或排除不是答案的決定性字詞」，確認依據後再選出最佳答案！'
  },
  {
    code: 'L9-RH2', numCode: '972', track: '普通版', stage: '後測卷',
    cleanFile: '一棵開花的樹_課文理解學習單_普通版_後測卷_12pt.clean.txt',
    wordFile: 'L9-RH2_一棵開花的樹_課文理解普通版_後測卷.docx',
    ansLetters: ['D', 'B', 'A', 'C', 'D', 'A', 'B', 'C', 'C', 'A'],
    origNums: [7, 2, 8, 3, 6, 5, 10, 9, 4, 1],
    baseData: D.READING_H_DATA,
    guide: '1. 請先聽讀或讀懂題目，並在紙本題幹中「圈出題目關鍵字」。<br>2. 閱讀選項時，請在選項中「圈選出能決定它是答案、或排除不是答案的決定性字詞」，確認依據後再選出最佳答案！'
  },
  {
    code: 'L9-RH3', numCode: '973', track: '普通版', stage: '補考分層亂序卷',
    cleanFile: '一棵開花的樹_課文理解學習單_普通版_補考分層亂序卷_12pt.clean.txt',
    wordFile: 'L9-RH3_一棵開花的樹_課文理解普通版_補考卷.docx',
    ansLetters: ['C', 'B', 'D', 'A', 'A', 'C', 'B', 'D', 'C', 'A'],
    origNums: [4, 2, 3, 1, 9, 5, 10, 7, 6, 8],
    baseData: D.READING_H_DATA,
    guide: '1. 本卷分成兩部分：第 1～4 題為「表面語意」（從課文直接找答案），第 5～10 題為「深層語意」（需要思考背後的道理和心情）。<br>2. 作答時請先「圈出題目關鍵字」，再在選項中「圈選出決定它是答案、或排除不對的字詞」後再作答！'
  },
  {
    code: 'L9-RL1', numCode: '981', track: '低識字易讀版', stage: '前測與課堂討論卷',
    cleanFile: '一棵開花的樹_課文理解學習單_低識字易讀版_前測與課堂討論卷_12pt.clean.txt',
    wordFile: 'L9-RL1_一棵開花的樹_課文理解易讀版_前測與討論卷.docx',
    ansLetters: ['C', 'A', 'D', 'A', 'C', 'B', 'D', 'C', 'A', 'B'],
    origNums: [7, 8, 3, 2, 5, 1, 9, 6, 4, 10],
    baseData: D.READING_L_DATA,
    guide: '1. 請先聽讀或讀懂題目，並在紙本題幹中「圈出題目關鍵字」。<br>2. 閱讀選項時，請在選項中「圈選出能決定它是答案、或排除不是答案的決定性字詞」，確認依據後再選出最佳答案！'
  },
  {
    code: 'L9-RL2', numCode: '982', track: '低識字易讀版', stage: '後測卷',
    cleanFile: '一棵開花的樹_課文理解學習單_低識字易讀版_後測卷_12pt.clean.txt',
    wordFile: 'L9-RL2_一棵開花的樹_課文理解易讀版_後測卷.docx',
    ansLetters: ['D', 'B', 'A', 'C', 'D', 'A', 'B', 'C', 'C', 'A'],
    origNums: [7, 2, 8, 3, 6, 5, 10, 9, 4, 1],
    baseData: D.READING_L_DATA,
    guide: '1. 請先聽讀或讀懂題目，並在紙本題幹中「圈出題目關鍵字」。<br>2. 閱讀選項時，請在選項中「圈選出能決定它是答案、或排除不是答案的決定性字詞」，確認依據後再選出最佳答案！'
  },
  {
    code: 'L9-RL3', numCode: '983', track: '低識字易讀版', stage: '補考分層亂序卷',
    cleanFile: '一棵開花的樹_課文理解學習單_低識字易讀版_補考分層亂序卷_12pt.clean.txt',
    wordFile: 'L9-RL3_一棵開花的樹_課文理解易讀版_補考卷.docx',
    ansLetters: ['C', 'B', 'D', 'A', 'A', 'C', 'B', 'D', 'C', 'A'],
    origNums: [4, 2, 3, 1, 9, 5, 10, 7, 6, 8],
    baseData: D.READING_L_DATA,
    guide: '1. 本卷分成兩部分：第 1～4 題為「表面語意」（從課文直接找答案），第 5～10 題為「深層語意」（需要思考背後的道理和心情）。<br>2. 作答時請先「圈出題目關鍵字」，再在選項中「圈選出決定它是答案、或排除不對的字詞」後再作答！'
  }
];

for (const cfg of RC_EXAMS) {
  const qs = parseDocxQuestions(path.join(SCRATCH_CLEAN_DIR, cfg.cleanFile));
  if (qs.length !== 10) throw new Error(`Expected 10 questions in ${cfg.cleanFile}, got ${qs.length}`);

  const optLetters = ['A', 'B', 'C', 'D'];
  const answersObj = {};
  const qCardsHtml = qs.map((q, idx) => {
    const qid = `rq_${idx + 1}`;
    const ansL = cfg.ansLetters[idx];
    const ansIdx = optLetters.indexOf(ansL);
    const ansTxt = q.options[ansIdx];
    const origItem = cfg.baseData[cfg.origNums[idx] - 1];
    answersObj[qid] = {
      badge: `✔️ 標準答案：(${ansL}) ${ansTxt}`,
      detail: `🔑 關鍵字策略：${origItem.strategy}\n📘 解析：${origItem.explanation}`,
      spoken: `第 ${idx + 1} 題標準答案：選項 ${ansL}，${ansTxt}。解析：${origItem.explanation}`
    };

    const isSurface = q.level === '字面理解';
    const tagClass = isSurface ? 'tag-surface' : 'tag-deep';
    const fullSpeak = `第 ${idx + 1} 題，${q.level}。${q.stem} ` +
      q.options.map((o, oi) => `選項 ${optLetters[oi]}，${o}。`).join(' ');
    const optsHtml = q.options.map((o, oi) => `
      <div class="opt-row">
        <button type="button" class="btn-speak-opt" onclick="speakText('選項 ${optLetters[oi]}，${escAttr(o)}', this)" title="單獨聽選項 ${optLetters[oi]}">🔊</button>
        <span class="opt-letter">(${optLetters[oi]})</span>
        <span class="opt-text">${escH(o)}</span>
      </div>`).join('\n');

    return `
      <div class="q-card" id="card_${qid}">
        <div class="q-header">
          <div class="q-num-wrap">
            <span class="q-num-badge">第 ${idx + 1} 題</span>
            <span class="q-type-tag ${tagClass}">[${escH(q.level)}]</span>
          </div>
          <button type="button" class="btn-speak-main" onclick="speakText('${escAttr(fullSpeak)}', this)">🔊 整題報讀</button>
        </div>
        <div class="q-stem">${escH(q.stem)}</div>
        <div class="opts-list">${optsHtml}</div>
        <div class="teacher-ans-slot" data-qid="${qid}"></div>
      </div>`;
  }).join('\n');

  const mainInner = `
    <section class="exam-hero">
      <div class="code-row">
        <span class="code-pill">🏷️ 考卷編碼：${cfg.code}</span>
        <span class="num-code-pill">🔢 數字快捷碼：${cfg.numCode}</span>
        <span class="unit-pill">第九課〈一棵開花的樹〉</span>
      </div>
      <h1>第九課〈一棵開花的樹〉課文理解學習單【${cfg.track}・${cfg.stage}】</h1>
      <div class="paper-notice">
        💡 <strong>作答指引：</strong>請拿出您的<strong>紙本考卷（核對右上角代號 ${cfg.code} 或 ${cfg.numCode}）</strong>，點擊各題「🔊 報讀」按鈕聆聽題目與選項，並直接在紙本上書寫作答。
      </div>
    </section>
    <section class="exam-section">
      <div class="section-banner">
        <div>
          <h2>${cfg.track} ‧ ${cfg.stage}（共 10 題單選｜表面語意 4 題 ＋ 深層語意 6 題）</h2>
          <p>${cfg.guide}</p>
        </div>
      </div>
      <div id="teacherQuickKeyBanner" style="display:none;" class="teacher-quick-strip"></div>
      ${qCardsHtml}
    </section>`;

  const html = buildAudioExamHtml({
    code: cfg.code,
    numCode: cfg.numCode,
    title: `課文理解學習單【${cfg.track}・${cfg.stage}】`,
    wordFileName: cfg.wordFile,
    mainInnerHtml: mainInner,
    answersObj
  });
  fs.writeFileSync(path.join(OUT_HTML_DIR, `${cfg.code}.html`), html, 'utf8');
}
console.log('✅ Generated L9-RH1~RH3 & L9-RL1~RL3');
