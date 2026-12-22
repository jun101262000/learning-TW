// verify_l9_all.cjs
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const zlib = require('zlib');

const ROOT = path.resolve(__dirname, '..', '..');
const L9_DIR = path.join(ROOT, 'L9 一棵開花的樹');
const html = fs.readFileSync(path.join(L9_DIR, 'index.html'), 'utf8');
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

// 1. Portal, sync script, md & assets folder checks
assert(portal.includes('./L9 一棵開花的樹/index.html'), 'Portal index.html links to ./L9 一棵開花的樹/index.html');
assert(portal.includes('./audio_exams.html?unit=L9'), 'Portal index.html links to ./audio_exams.html?unit=L9');
assert(portal.includes('席慕蓉〈一棵開花的樹〉'), 'Portal index.html displays L9 title');
assert(fs.existsSync(path.join(L9_DIR, 'sync_to_gdrive.ps1')), 'sync_to_gdrive.ps1 exists');
assert(fs.existsSync(path.join(L9_DIR, 'L9_一棵開花的樹_完整評量題庫彙整_可編輯檔.md')), 'L9 question bank markdown exists');

const w1ImgDir = path.join(L9_DIR, 'assets', 'images', '詞語一');
const w1Words = ['花', '開', '路', '等', '看', '走', '心'];
for (const w of w1Words) {
  const imgPath = path.join(w1ImgDir, `${w}.jpg`);
  const exists = fs.existsSync(imgPath) && fs.statSync(imgPath).size > 10000;
  assert(exists, `Words1 image exists & valid: assets/images/詞語一/${w}.jpg`);
  assert(html.includes(`assets/images/詞語一/${w}.jpg`), `L9 index.html references assets/images/詞語一/${w}.jpg`);
}
assert(html.includes('id="imageLightboxOverlay"'), 'Anti-spoiler single-image lightbox overlay present');

// 2. HTML structural & 9-tab checks
const tabIds = ['tab-study', 'tab-author', 'tab-words1', 'tab-words2', 'tab-notes', 'tab-similar', 'tab-match', 'tab-reading-l', 'tab-reading-h'];
for (const id of tabIds) {
  assert(html.includes(`switchTab('${id}'`), `Nav button exists for ${id}`);
  assert(html.includes(`id="${id}"`), `Section exists for ${id}`);
}

const requiredDomIds = [
  'mainTopBar', 'mainNavTabs', 'topBarExpandPill', 'mainSidebarToolbar',
  'w1NavButtons', 'w1FocusContainer', 'w1AllCardsContainer', 'w1-reading-practice', 'w1-unit-quiz-mount',
  'w2NavButtons', 'w2CardContainer', 'w2-unit-quiz-mount',
  'notesListContainer', 'notes-match-container', 'notes-choice-container',
  'similarCardsContainer', 'sim-unit-quiz-mount',
  'matchPart1List', 'matchPart2List', 'l9SeqCardGrid',
  'rq_L_timerDisplay', 'rq_H_timerDisplay'
];
for (const id of requiredDomIds) {
  assert(html.includes(`id="${id}"`), `Required DOM element #${id} present`);
}

for (const phrase of ['花開了！', '我在路上等你。', '你沒看，就走了。', '我的心好痛。']) {
  assert(html.includes(phrase), `Words1 reading area contains "${phrase}"`);
}
assert(!html.includes('<img src=""'), 'No empty <img src=""> tag in L9 index.html');

// 3. JavaScript syntax & data count checks
const scStart = html.lastIndexOf('<script>') + '<script>'.length;
const scEnd = html.lastIndexOf('</script>');
const js = html.slice(scStart, scEnd);
try {
  new vm.Script(js);
  assert(true, 'L9 index.html <script> passes vm.Script syntax check');
} catch (e) {
  assert(false, 'L9 index.html JS syntax error: ' + e.message);
}

assert(html.includes('const CURRENT_LESSON_KEY = "L9 一棵開花的樹";'), 'CURRENT_LESSON_KEY unified to "L9 一棵開花的樹"');

const gasPath = path.join(ROOT, '115國文特教課堂教學管理系統_GAS後端程式.js');
const gasCode = fs.readFileSync(gasPath, 'utf8');
try {
  new vm.Script(gasCode);
  assert(true, 'GAS backend script passes vm.Script syntax check');
} catch (e) {
  assert(false, 'GAS backend syntax error: ' + e.message);
}
assert(gasCode.includes('L9 一棵開花的樹'), 'GAS backend includes L9 一棵開花的樹 normalization');

const forbidden = ['張釋之', '司馬遷', '漢文帝', '中渭橋', '新港國中', '新港資源班', '陳玟君', '梁實秋', '〈鳥〉', '生命中的碎珠', '找尋失落的水源', '撒可努', '老師可以看答案'];
for (const term of forbidden) {
  assert(!html.includes(term), `Zero forbidden/leftover string: "${term}"`);
}

// 4. Verify all 20 .docx files are valid ZIP archives containing well-formed OOXML
const wsDir = path.join(L9_DIR, '學習單', 'Word檔');
const docxFiles = fs.readdirSync(wsDir).filter(f => f.endsWith('.docx')).sort();
assert(docxFiles.length === 20, `Exactly 20 .docx worksheets exist (found ${docxFiles.length})`);

function readZipEntry(buf, targetName) {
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
    const lhOffset = buf.readUInt32LE(pos + 42);
    const name = buf.toString('utf8', pos + 46, pos + 46 + nameLen);
    if (name === targetName) {
      const lhNameLen = buf.readUInt16LE(lhOffset + 26);
      const lhExtraLen = buf.readUInt16LE(lhOffset + 28);
      const dataStart = lhOffset + 30 + lhNameLen + lhExtraLen;
      const compData = buf.subarray(dataStart, dataStart + compSize);
      return compMethod === 0 ? compData : zlib.inflateRawSync(compData);
    }
    pos += 46 + nameLen + extraLen + commentLen;
  }
  return null;
}

for (const f of docxFiles) {
  const buf = fs.readFileSync(path.join(wsDir, f));
  const docXml = readZipEntry(buf, 'word/document.xml');
  assert(!!docXml && docXml.toString('utf8').includes('<w:document'), `Valid OOXML package: ${f}`);
}

// 5. Verify all 11 audio exam HTMLs, 11 Word files, and exams_data.js
const examCodes = ['L9-NA', 'L9-NB', 'L9-NC', 'L9-SB', 'L9-SC', 'L9-RH1', 'L9-RH2', 'L9-RH3', 'L9-RL1', 'L9-RL2', 'L9-RL3'];
const audioHtmlDir = path.join(ROOT, '有聲考卷', 'html', 'L9');
const audioWordDir = path.join(ROOT, '有聲考卷', 'word', 'L9');
const examsDataCode = fs.readFileSync(path.join(ROOT, '有聲考卷', 'exams_data.js'), 'utf8');

try {
  new vm.Script(examsDataCode);
  assert(true, 'exams_data.js passes vm.Script syntax check');
} catch (e) {
  assert(false, 'exams_data.js syntax error: ' + e.message);
}

for (const code of examCodes) {
  const hPath = path.join(audioHtmlDir, `${code}.html`);
  assert(fs.existsSync(hPath), `Audio exam HTML exists: ${code}.html`);
  const eh = fs.readFileSync(hPath, 'utf8');
  const es = eh.slice(eh.lastIndexOf('<script>') + 8, eh.lastIndexOf('</script>'));
  try {
    new vm.Script(es);
    assert(true, `Audio exam ${code}.html <script> passes syntax check`);
  } catch (e) {
    assert(false, `Audio exam ${code}.html JS error: ` + e.message);
  }
  assert(examsDataCode.includes(`code: "${code}"`), `exams_data.js registers ${code}`);
}

const audioWordFiles = fs.readdirSync(audioWordDir).filter(f => f.endsWith('.docx'));
assert(audioWordFiles.length === 11, `Exactly 11 Word files in 有聲考卷/word/L9/ (found ${audioWordFiles.length})`);

console.log(`\n==============================`);
if (failed > 0) {
  console.error(`❌ VERIFICATION FAILED WITH ${failed} ERROR(S)`);
  process.exit(1);
} else {
  console.log(`🎉 ALL VERIFICATIONS PASSED 100%!`);
}
