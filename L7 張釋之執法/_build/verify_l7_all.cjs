// verify_l7_all.cjs
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const zlib = require('zlib');

const ROOT = path.resolve(__dirname, '..', '..');
const L7_DIR = path.join(ROOT, 'L7 張釋之執法');
const html = fs.readFileSync(path.join(L7_DIR, 'index.html'), 'utf8');
const portal = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

let failed = 0;
function assert(cond, msg) {
  if (!cond) {
    console.error('❌ FAIL:', msg);
    failed++;
  } else {
    console.log('✅ PASS:', msg);
  }
}

// 1. Portal link check
assert(portal.includes('./L7 張釋之執法/index.html'), 'Portal index.html links to ./L7 張釋之執法/index.html');
assert(portal.includes('司馬遷〈張釋之執法〉'), 'Portal index.html displays L7 title');

// 2. HTML structural & 9-tab checks
const tabIds = ['tab-study', 'tab-author', 'tab-words1', 'tab-words2', 'tab-notes', 'tab-similar', 'tab-match', 'tab-reading-l', 'tab-reading-h'];
for (const id of tabIds) {
  assert(html.includes(`switchTab('${id}'`), `Nav button exists for ${id}`);
  assert(html.includes(`id="${id}"`), `Section exists for ${id}`);
}

const requiredDomIds = [
  'mainTopBar', 'mainNavTabs', 'topBarExpandPill', 'mainSidebarToolbar',
  'w1NavButtons', 'w1FocusContainer', 'w1AllCardsContainer', 'w1-unit-quiz-mount',
  'w2NavButtons', 'w2CardContainer', 'w2-unit-quiz-mount',
  'notesListContainer', 'notes-match-container', 'notes-choice-container',
  'similarCardsContainer', 'sim-unit-quiz-mount',
  'matchPart1List', 'matchPart2List', 'l7SeqCardGrid',
  'rq_L_timerDisplay', 'rq_H_timerDisplay'
];
for (const id of requiredDomIds) {
  assert(html.includes(`id="${id}"`), `Required DOM element #${id} present`);
}

// 3. JavaScript syntax & data count checks
const scStart = html.lastIndexOf('<script>') + '<script>'.length;
const scEnd = html.lastIndexOf('</script>');
const js = html.slice(scStart, scEnd);
try {
  new vm.Script(js);
  assert(true, 'L7 index.html <script> passes vm.Script syntax check');
} catch (e) {
  assert(false, 'L7 index.html JS syntax error: ' + e.message);
}

// Check forbidden/privacy/leftover strings
const forbidden = ['新港國中', '新港資源班', '陳玟君', '梁實秋', '〈鳥〉', '穠纖合度', '羽翮', '生命中的碎珠', '老師可以看答案'];
for (const term of forbidden) {
  assert(!html.includes(term), `Zero forbidden/leftover string: "${term}"`);
}

// 3b. Verify all 7 Words1 images exist and are non-empty
const w1ImgDir = path.join(L7_DIR, 'assets', 'images', '詞語一');
const w1Words = ['法律', '案件', '皇帝', '走', '罰金', '公平', '出來'];
for (const w of w1Words) {
  const imgPath = path.join(w1ImgDir, `${w}.jpg`);
  const exists = fs.existsSync(imgPath) && fs.statSync(imgPath).size > 10000;
  assert(exists, `Words1 image exists & valid: assets/images/詞語一/${w}.jpg`);
  assert(html.includes(`assets/images/詞語一/${w}.jpg`), `L7 index.html references ${w}.jpg`);
}

// 4. Verify all 20 .docx files are valid ZIP archives containing well-formed OOXML
const wsDir = path.join(L7_DIR, '學習單', 'Word檔');
const docxFiles = fs.readdirSync(wsDir).filter(f => f.endsWith('.docx')).sort();
assert(docxFiles.length === 20, `Exactly 20 .docx worksheets exist (found ${docxFiles.length})`);

function readZipEntry(buf, targetName) {
  // Parse ZIP central directory from EOCD
  let eocdOffset = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) { eocdOffset = i; break; }
  }
  if (eocdOffset === -1) throw new Error('Missing EOCD');
  const cdOffset = buf.readUInt32LE(eocdOffset + 16);
  const cdCount = buf.readUInt16LE(eocdOffset + 10);
  let pos = cdOffset;
  for (let n = 0; n < cdCount; n++) {
    if (buf.readUInt32LE(pos) !== 0x02014b50) throw new Error('Bad CD signature');
    const compMethod = buf.readUInt16LE(pos + 10);
    const compSize = buf.readUInt32LE(pos + 20);
    const nameLen = buf.readUInt16LE(pos + 28);
    const extraLen = buf.readUInt16LE(pos + 30);
    const commentLen = buf.readUInt16LE(pos + 32);
    const localOffset = buf.readUInt32LE(pos + 42);
    const name = buf.slice(pos + 46, pos + 46 + nameLen).toString('utf8');
    if (name === targetName) {
      const lNameLen = buf.readUInt16LE(localOffset + 26);
      const lExtraLen = buf.readUInt16LE(localOffset + 28);
      const dataStart = localOffset + 30 + lNameLen + lExtraLen;
      const raw = buf.slice(dataStart, dataStart + compSize);
      return compMethod === 8 ? zlib.inflateRawSync(raw).toString('utf8') : raw.toString('utf8');
    }
    pos += 46 + nameLen + extraLen + commentLen;
  }
  return null;
}

let docxOk = 0;
for (const f of docxFiles) {
  const buf = fs.readFileSync(path.join(wsDir, f));
  const isZip = buf[0] === 0x50 && buf[1] === 0x4b && buf[2] === 0x03 && buf[3] === 0x04;
  const docXml = readZipEntry(buf, 'word/document.xml');
  const stylesXml = readZipEntry(buf, 'word/styles.xml');
  const isTeacher = f.includes('教師版') || f.includes('教用');
  const hasRedAns = docXml && docXml.includes('w:val="DC2626"');
  const hasTitle = docXml && docXml.includes('張釋之執法');
  const noPrivacy = docXml && !/新港國中|新港資源班|陳玟君/.test(docXml);
  const teacherFlagMatch = isTeacher ? hasRedAns : !hasRedAns;

  // 1. 表頭不得含 [第 X 頁]
  const noPageTag = docXml && !docXml.includes('[第');
  // 2. 全檔字級規範：有評量儀表區者允許 9pt (w:sz=18) 以上，其餘嚴格 >= 12pt (w:sz=24)
  const hasDashboardSpec =
    f.startsWith('115上B3國 L7 詞語2卷') ||
    f.startsWith('解釋_') ||
    f.startsWith('115上B3國L7解釋卷') ||
    f.startsWith('相似字_') ||
    f.startsWith('115上B3國L7相似字卷');
  const minAllowedSz = hasDashboardSpec ? 18 : 24;
  const szVals = docXml ? [...docXml.matchAll(/<w:sz w:val="(\d+)"\/>/g)].map(m => parseInt(m[1], 10)) : [];
  const allFontOk = szVals.length > 0 && szVals.every(v => v >= minAllowedSz);

  let specOk = true;
  if (f.startsWith('詞語二_')) {
    const noLongBlank = !docXml.includes('（　　　　）');
    const corrTables = [...docXml.matchAll(/<w:tbl>(?:(?!<\/w:tbl>)[\s\S])*?錯字／弱點詞[\s\S]*?<\/w:tbl>/g)];
    const corrRows14 = corrTables.length === 2 && corrTables.every(m => (m[0].match(/<w:tr>/g) || []).length === 15); // 1 header + 14 rows
    const hasOverview = docXml.includes('詞語總覽');
    const has40pt = docXml.includes('w:val="80"');
    const hasZhuyinFont = docXml.includes('王漢宗中楷體注音') && docXml.includes('王漢宗中楷體破音一') && docXml.includes('王漢宗中楷體破音二');
    const writeTblMatch = docXml.match(/重點詞語習寫[\s\S]*?(<w:tbl>[\s\S]*?<\/w:tbl>)/);
    const noExplainInWrite = writeTblMatch && !writeTblMatch[1].includes('獲得、取得勝利');
    specOk = noLongBlank && corrRows14 && hasOverview && has40pt && hasZhuyinFont && noExplainInWrite;
    if (!specOk) console.error(`❌ W2-A spec failed for ${f}:`, { noLongBlank, corrRows14, hasOverview, has40pt, hasZhuyinFont, noExplainInWrite });
  } else if (f.startsWith('115上B3國 L7 詞語2卷')) {
    const noLongBlank = !docXml.includes('（　　　　）');
    const noOverviewOrWrite = !docXml.includes('詞語總覽') && !docXml.includes('重點詞語習寫');
    const noClozeOrLife = !docXml.includes('題型四：') && !docXml.includes('題型五：') && !docXml.includes('課文原句克漏字') && !docXml.includes('生活例句應用篇');
    const hasEvalDashboard = (docXml.match(/評量結果：/g) || []).length === 2 &&
      docXml.includes('成績已登記') &&
      (docXml.match(/正確率換算：/g) || []).length === 2 &&
      docXml.includes('w:val="18"');
    const has2Sections = docXml.includes('題型二：') && docXml.includes('題型三：');
    const wordCorr = [...docXml.matchAll(/<w:tbl>(?:(?!<\/w:tbl>)[\s\S])*?錯字／弱點詞[\s\S]*?<\/w:tbl>/g)];
    const corrOk = wordCorr.length === 2 && wordCorr.every(m => (m[0].match(/<w:tr>/g) || []).length === 15);
    specOk = noLongBlank && noOverviewOrWrite && noClozeOrLife && hasEvalDashboard && has2Sections && corrOk;
    if (!specOk) console.error(`❌ W2-BC spec failed for ${f}:`, { noLongBlank, noOverviewOrWrite, noClozeOrLife, hasEvalDashboard, has2Sections, corrOk });
  } else if (f.startsWith('解釋_') || f.startsWith('115上B3國L7解釋卷')) {
    const poolSlice = docXml.slice(0, docXml.indexOf('題型二：'));
    const noCodePool = !poolSlice.includes('(A)');
    const hasFourCharRule = docXml.includes('天子所與……');
    const hasWideCol = docXml.includes('w:w="1650" w:type="pct"'); // 33% = 1650 pct
    const hasEvalDashboard = (docXml.match(/評量結果：/g) || []).length === 2 &&
      docXml.includes('成績已登記') &&
      (docXml.match(/正確率換算：/g) || []).length === 2 &&
      docXml.includes('w:val="18"');
    const corrTables = [...docXml.matchAll(/<w:tbl>(?:(?!<\/w:tbl>)[\s\S])*?訂正解釋（寫 1 次）[\s\S]*?<\/w:tbl>/g)];
    const corrCountsOk = corrTables.length === 2 &&
      (corrTables[0][0].match(/<w:tr>/g) || []).length === 26 &&
      (corrTables[1][0].match(/<w:tr>/g) || []).length === 16;
    specOk = noCodePool && hasFourCharRule && hasWideCol && hasEvalDashboard && corrCountsOk;
    if (!specOk) console.error(`❌ Notes spec failed for ${f}:`, { noCodePool, hasFourCharRule, hasWideCol, hasEvalDashboard, corrCountsOk });
  } else if (f.startsWith('詞語一_')) {
    const hasZhuyin = docXml.includes('王漢宗中楷體注音') && docXml.includes('w:val="80"');
    const hasBlankBox = docXml.includes('書法空白加框（注音一）') && docXml.includes('w:val="44"');
    const hasDrawings = (docXml.match(/<w:drawing>/g) || []).length === 49;
    const has7Jpegs = [1, 2, 3, 4, 5, 6, 7].every(n => readZipEntry(buf, `word/media/image${n}.jpeg`) !== null);
    const corrTables = [...docXml.matchAll(/<w:tbl>(?:(?!<\/w:tbl>)[\s\S])*?錯字／弱點詞[\s\S]*?<\/w:tbl>/g)];
    const corrRows7 = corrTables.length === 1 && (corrTables[0][0].match(/<w:tr>/g) || []).length === 8;
    specOk = hasZhuyin && hasBlankBox && hasDrawings && has7Jpegs && corrRows7;
    if (!specOk) console.error(`❌ W1 spec failed for ${f}:`, { hasZhuyin, hasBlankBox, hasDrawings, has7Jpegs, corrRows7 });
  } else if (f.startsWith('相似字_')) {
    const hasEvalDashboard = (docXml.match(/評量結果：/g) || []).length === 3 &&
      docXml.includes('成績已登記') &&
      (docXml.match(/正確率換算：/g) || []).length === 3 &&
      docXml.includes('w:val="18"');
    const corrTables = [...docXml.matchAll(/<w:tbl>(?:(?!<\/w:tbl>)[\s\S])*?錯字／弱點詞[\s\S]*?<\/w:tbl>/g)];
    const corrCountsOk = corrTables.length === 3 &&
      (corrTables[0][0].match(/<w:tr>/g) || []).length === 10 &&
      (corrTables[1][0].match(/<w:tr>/g) || []).length === 10 &&
      (corrTables[2][0].match(/<w:tr>/g) || []).length === 13;
    specOk = hasEvalDashboard && corrCountsOk;
    if (!specOk) console.error(`❌ Similar-A spec failed for ${f}:`, { hasEvalDashboard, corrCountsOk });
  } else if (f.startsWith('115上B3國L7相似字卷')) {
    const hasEvalDashboard = (docXml.match(/評量結果：/g) || []).length === 2 &&
      docXml.includes('成績已登記') &&
      (docXml.match(/正確率換算：/g) || []).length === 2 &&
      docXml.includes('w:val="18"');
    const hasMcqSections = docXml.includes('字音與部首形義選擇題') &&
      docXml.includes('語境選字與用字辨識選擇題') &&
      docXml.includes('(A)') && docXml.includes('(B)') && docXml.includes('(C)') && docXml.includes('(D)');
    const hasTags = docXml.includes('【異音字讀音辨識】') &&
      docXml.includes('【同字族情境選字（部首提示）】') &&
      docXml.includes('【同字族情境選字】') &&
      docXml.includes('【短詞用字完全正確】');
    const guideOk = isTeacher
      ? (docXml.includes('教師命題與施測設計說明') && docXml.includes('基礎／策略鷹架版') && docXml.includes('進階／段考銜接版'))
      : !docXml.includes('教師命題與施測設計說明');
    const hasDiffHintHeader =
      docXml.includes('基礎／策略鷹架版（有部首／字義提示）') &&
      docXml.includes('進階／段考銜接版（無提示）');
    const noHandwriteModes = !docXml.includes('看詞寫注音') && !docXml.includes('看注音寫國字');
    const corrTables = [...docXml.matchAll(/<w:tbl>(?:(?!<\/w:tbl>)[\s\S])*?錯字／弱點詞[\s\S]*?<\/w:tbl>/g)];
    const corrCountsOk = corrTables.length === 2 &&
      (corrTables[0][0].match(/<w:tr>/g) || []).length === 11 &&
      (corrTables[1][0].match(/<w:tr>/g) || []).length === 13;
    specOk = hasEvalDashboard && hasMcqSections && hasTags && guideOk && hasDiffHintHeader && noHandwriteModes && corrCountsOk;
    if (!specOk) console.error(`❌ Similar-BC spec failed for ${f}:`, { hasEvalDashboard, hasMcqSections, hasTags, guideOk, hasDiffHintHeader, noHandwriteModes, corrCountsOk });
  }

  if (isZip && docXml && stylesXml && hasTitle && noPrivacy && teacherFlagMatch && noPageTag && allFontOk && specOk) {
    docxOk++;
  } else {
    console.error(`❌ DOCX check failed for ${f}:`, { isZip, hasDocXml: !!docXml, hasStylesXml: !!stylesXml, hasTitle, noPrivacy, teacherFlagMatch, noPageTag, allFontOk, specOk });
    failed++;
  }
}
assert(docxOk === 20, `All 20 .docx files passed ZIP + OOXML + font>=${'9pt/12pt'} + custom spec verification (${docxOk}/20)`);

if (failed > 0) {
  console.error(`\n❌ VERIFICATION FAILED with ${failed} error(s).`);
  process.exit(1);
}
console.log('\n🎉 ALL L7 EBOOK & WORKSHEET VERIFICATION CHECKS PASSED 100%!');
