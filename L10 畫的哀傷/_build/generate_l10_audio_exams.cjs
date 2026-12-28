// generate_l10_audio_exams.cjs
// 產出 L10〈畫的哀傷〉全 9 卷有聲考卷 HTML (有聲考卷/html/L10/) 與對應 Word 學生卷 (有聲考卷/word/L10/)
// 題序與選項 100% 對齊 generate_l10_worksheets.cjs 與 generate_l10_reading_docx.cjs
'use strict';

const fs = require('fs');
const path = require('path');
const D = require('./l10_data.cjs');
const STAGES = require('./l10_reading_stages.json');

const ROOT = path.resolve(__dirname, '..', '..');
const L8_TEMPLATE_PATH = path.join(ROOT, '有聲考卷', 'html', 'L8', 'L8-NA.html');
const OUT_HTML_DIR = path.join(ROOT, '有聲考卷', 'html', 'L10');
const OUT_WORD_DIR = path.join(ROOT, '有聲考卷', 'word', 'L10');
const L10_WS_DIR = path.join(ROOT, 'L10 畫的哀傷', '學習單', 'Word檔');
const L10_RC_DIR = path.join(ROOT, 'L10 畫的哀傷', '學習單', '課文理解學習單');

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
    .replace(/<title>[\s\S]*?<\/title>/, `<title>🎧 [${code}] 第十課〈畫的哀傷〉${escH(title)}</title>`)
    .replace(/href="\.\.\/\.\.\/word\/L8\/[^"]+"/, `href="../../word/L10/${wordFileName}"`);

  const encoded = Buffer.from(JSON.stringify(answersObj), 'utf8').toString('base64');
  let tail = bodyAfterMain
    .replace(/const ENCODED_ANSWERS = "[^"]*";/, `const ENCODED_ANSWERS = "${encoded}";`)
    .replace(/l8_teacher_check_mode/g, 'l10_teacher_check_mode');

  return `${head}<main class="main-wrap">\n${mainInnerHtml}\n  </main>${tail}`;
}

// ==========================================
// 1. Copy all 9 Word files to 有聲考卷/word/L10/
// ==========================================
const wordCopies = [
  [path.join(L10_WS_DIR, '解釋_卷A_學生版.docx'), 'L10-NA_畫的哀傷_解釋卷A_學生版.docx'],
  [path.join(L10_WS_DIR, '115上B3國L10解釋卷B 學用.docx'), 'L10-NB_畫的哀傷_解釋卷B_學生版.docx'],
  [path.join(L10_WS_DIR, '115上B3國L10解釋卷C 學用.docx'), 'L10-NC_畫的哀傷_解釋卷C_學生版.docx'],
  [path.join(L10_RC_DIR, '畫的哀傷_課文理解學習單_普通版_前測與課堂討論卷_12pt.docx'), 'L10-RH1_畫的哀傷_課文理解普通版_前測與討論卷.docx'],
  [path.join(L10_RC_DIR, '畫的哀傷_課文理解學習單_普通版_後測卷_12pt.docx'), 'L10-RH2_畫的哀傷_課文理解普通版_後測卷.docx'],
  [path.join(L10_RC_DIR, '畫的哀傷_課文理解學習單_普通版_補考分層亂序卷_12pt.docx'), 'L10-RH3_畫的哀傷_課文理解普通版_補考卷.docx'],
  [path.join(L10_RC_DIR, '畫的哀傷_課文理解學習單_低識字易讀版_前測與課堂討論卷_12pt.docx'), 'L10-RL1_畫的哀傷_課文理解易讀版_前測與討論卷.docx'],
  [path.join(L10_RC_DIR, '畫的哀傷_課文理解學習單_低識字易讀版_後測卷_12pt.docx'), 'L10-RL2_畫的哀傷_課文理解易讀版_後測卷.docx'],
  [path.join(L10_RC_DIR, '畫的哀傷_課文理解學習單_低識字易讀版_補考分層亂序卷_12pt.docx'), 'L10-RL3_畫的哀傷_課文理解易讀版_補考卷.docx']
];

for (const [src, dstName] of wordCopies) {
  fs.copyFileSync(src, path.join(OUT_WORD_DIR, dstName));
}
console.log(`✅ Copied 9 Word files to ${OUT_WORD_DIR}`);

// ==========================================
// 2. Generate L10-NA, L10-NB, L10-NC (解釋卷 A/B/C，與 Word 100% 同序)
// ==========================================
const NOTES_VERSIONS = [
  { key: 'A', code: 'L10-NA', numCode: '1051', name: '卷 A', seed: 10513, wordFile: 'L10-NA_畫的哀傷_解釋卷A_學生版.docx' },
  { key: 'B', code: 'L10-NB', numCode: '1052', name: '卷 B', seed: 10629, wordFile: 'L10-NB_畫的哀傷_解釋卷B_學生版.docx' },
  { key: 'C', code: 'L10-NC', numCode: '1053', name: '卷 C', seed: 10751, wordFile: 'L10-NC_畫的哀傷_解釋卷C_學生版.docx' }
];

const ttsSafe = s => String(s)
  .replace(/國木田獨步/g, '國木田獨部')
  .replace(/恫嚇/g, '動喝')
  .replace(/獨占鰲頭/g, '獨占敖頭')
  .replace(/目眩神迷/g, '目炫神迷')
  .replace(/馬廄/g, '馬救')
  .replace(/臨摹/g, '林模')
  .replace(/撒野/g, '洒野')
  .replace(/輟學/g, '綽學');

for (const v of NOTES_VERSIONS) {
  const shuffledNotes = seededShuffle(D.NOTES_DATA, v.seed + 41);
  const shuffledPool = [...D.NOTES_DATA];
  const shuffledMcq = seededShuffle(D.NOTES_CHOICE_DATA, v.seed + 193).map((q, idx) =>
    shuffleMcqItem(q, v.seed + 193 + idx * 29)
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
        <span class="unit-pill">第十課〈畫的哀傷〉</span>
      </div>
      <h1>第十課〈畫的哀傷〉解釋學習單（${v.name}）</h1>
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
          <button type="button" class="btn-speak-sub" onclick="speakText('詞語參考庫共有六個詞語：${escAttr(shuffledPool.map(x => ttsSafe(x.term)).join('、'))}', this)">🔊 朗讀全部參考詞庫</button>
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
console.log('✅ Generated L10-NA, L10-NB, L10-NC');

// ==========================================
// 3. Generate L10-RH1~RH3, L10-RL1~RL3 (課文理解 6 卷，20 題)
// ==========================================
const RC_EXAMS = [
  {
    code: 'L10-RH1', numCode: '1071', track: '普通版', stage: '前測與課堂討論卷',
    items: STAGES.RH1,
    wordFile: 'L10-RH1_畫的哀傷_課文理解普通版_前測與討論卷.docx',
    guide: '1. 請先聽讀或讀懂題目，並在紙本題幹中「圈出題目關鍵字」（掌握問的是誰、何時、何種心情或動作）。<br>2. 閱讀選項時，請在選項中「圈選出能決定它是答案、或排除不是答案的決定性字詞」，確認依據後再選出最佳答案！'
  },
  {
    code: 'L10-RH2', numCode: '1072', track: '普通版', stage: '後測卷',
    items: STAGES.RH2,
    wordFile: 'L10-RH2_畫的哀傷_課文理解普通版_後測卷.docx',
    guide: '1. 請先聽讀或讀懂題目，並在紙本題幹中「圈出題目關鍵字」。<br>2. 閱讀選項時，請在選項中「圈選出能決定它是答案、或排除不是答案的決定性字詞」，確認依據後再選出最佳答案！'
  },
  {
    code: 'L10-RH3', numCode: '1073', track: '普通版', stage: '補考分層亂序卷',
    items: STAGES.RH3,
    wordFile: 'L10-RH3_畫的哀傷_課文理解普通版_補考卷.docx',
    guide: '1. 本卷分成兩部分：第 1～8 題為「表面語意」（從課文直接找答案），第 9～20 題為「深層語意」（需要思考背後的道理和心情）。<br>2. 作答時請先「圈出題目關鍵字」，再在選項中「圈選出決定它是答案、或排除不對的字詞」後再作答！'
  },
  {
    code: 'L10-RL1', numCode: '1081', track: '低識字易讀版', stage: '前測與課堂討論卷',
    items: STAGES.RL1,
    wordFile: 'L10-RL1_畫的哀傷_課文理解易讀版_前測與討論卷.docx',
    guide: '1. 請先聽讀或讀懂題目，並在紙本題幹中「圈出題目關鍵字」。<br>2. 閱讀選項時，請在選項中「圈選出能決定它是答案、或排除不是答案的決定性字詞」，確認依據後再選出最佳答案！'
  },
  {
    code: 'L10-RL2', numCode: '1082', track: '低識字易讀版', stage: '後測卷',
    items: STAGES.RL2,
    wordFile: 'L10-RL2_畫的哀傷_課文理解易讀版_後測卷.docx',
    guide: '1. 請先聽讀或讀懂題目，並在紙本題幹中「圈出題目關鍵字」。<br>2. 閱讀選項時，請在選項中「圈選出能決定它是答案、或排除不是答案的決定性字詞」，確認依據後再選出最佳答案！'
  },
  {
    code: 'L10-RL3', numCode: '1083', track: '低識字易讀版', stage: '補考分層亂序卷',
    items: STAGES.RL3,
    wordFile: 'L10-RL3_畫的哀傷_課文理解易讀版_補考卷.docx',
    guide: '1. 本卷分成兩部分：第 1～8 題為「表面語意」（從課文直接找答案），第 9～20 題為「深層語意」（需要思考背後的道理和心情）。<br>2. 作答時請先「圈出題目關鍵字」，再在選項中「圈選出決定它是答案、或排除不對的字詞」後再作答！'
  }
];

for (const cfg of RC_EXAMS) {
  const qs = cfg.items;
  if (qs.length !== 20) throw new Error(`Expected 20 questions in ${cfg.code}, got ${qs.length}`);

  const optLetters = ['A', 'B', 'C', 'D'];
  const answersObj = {};
  const qCardsHtml = qs.map((q, idx) => {
    const qid = `rq_${idx + 1}`;
    const ansL = optLetters[q.answer];
    const ansTxt = q.options[q.answer];
    answersObj[qid] = {
      badge: `✔️ 標準答案：(${ansL}) ${ansTxt}`,
      detail: `🔑 關鍵字策略：${q.strategy}\n📘 解析：${q.explanation}`,
      spoken: ttsSafe(`第 ${idx + 1} 題標準答案：選項 ${ansL}，${ansTxt}。解析：${q.explanation}`)
    };

    const isSurface = q.level === '字面理解';
    const tagClass = isSurface ? 'tag-surface' : 'tag-deep';
    const fullSpeak = ttsSafe(`第 ${idx + 1} 題，${q.level}。${q.stem} ` +
      q.options.map((o, oi) => `選項 ${optLetters[oi]}，${o}。`).join(' '));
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
        <span class="unit-pill">第十課〈畫的哀傷〉</span>
      </div>
      <h1>第十課〈畫的哀傷〉課文理解學習單【${cfg.track}・${cfg.stage}】</h1>
      <div class="paper-notice">
        💡 <strong>作答指引：</strong>請拿出您的<strong>紙本考卷（核對右上角代號 ${cfg.code} 或 ${cfg.numCode}）</strong>，點擊各題「🔊 報讀」按鈕聆聽題目與選項，並直接在紙本上書寫作答。
      </div>
    </section>
    <section class="exam-section">
      <div class="section-banner">
        <div>
          <h2>${cfg.track} ‧ ${cfg.stage}（共 20 題單選｜表面語意 8 題 ＋ 深層語意 12 題）</h2>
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
console.log('✅ Generated L10-RH1~RH3 & L10-RL1~RL3');
