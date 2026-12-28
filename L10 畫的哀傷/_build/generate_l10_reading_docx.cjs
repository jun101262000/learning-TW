// generate_l10_reading_docx.cjs
// 依據 課文理解學習單編排指引.md 產出 L10〈畫的哀傷〉20 題課文理解學習單全套 8 份 Word (.docx)
// （第 10 課維持 4:6 比例 = 8 題表面語意 + 12 題深層語意，每題 5 分，滿分 100 分）
// 同步輸出 _build/l10_reading_stages.json 供有聲考卷 L10-RH1~3 / L10-RL1~3 100% 對齊使用
'use strict';

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const D = require('./l10_data.cjs');

const OUT_DIR = path.resolve(__dirname, '..', '學習單', '課文理解學習單');
fs.mkdirSync(OUT_DIR, { recursive: true });

// ==========================================
// Minimal Standards-Compliant ZIP Writer
// ==========================================
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function buildZip(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;
  for (const { name, content } of entries) {
    const nameBuf = Buffer.from(name, 'utf8');
    const dataBuf = Buffer.isBuffer(content) ? content : Buffer.from(content, 'utf8');
    const compressed = zlib.deflateRawSync(dataBuf);
    const crc = crc32(dataBuf);

    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0);
    lh.writeUInt16LE(20, 4);
    lh.writeUInt16LE(0x0800, 6);
    lh.writeUInt16LE(8, 8);
    lh.writeUInt16LE(0, 10);
    lh.writeUInt16LE(0, 12);
    lh.writeUInt32LE(crc, 14);
    lh.writeUInt32LE(compressed.length, 18);
    lh.writeUInt32LE(dataBuf.length, 22);
    lh.writeUInt16LE(nameBuf.length, 26);
    lh.writeUInt16LE(0, 28);
    localParts.push(lh, nameBuf, compressed);

    const ch = Buffer.alloc(46);
    ch.writeUInt32LE(0x02014b50, 0);
    ch.writeUInt16LE(20, 4);
    ch.writeUInt16LE(20, 6);
    ch.writeUInt16LE(0x0800, 8);
    ch.writeUInt16LE(8, 10);
    ch.writeUInt16LE(0, 12);
    ch.writeUInt16LE(0, 14);
    ch.writeUInt32LE(crc, 16);
    ch.writeUInt32LE(compressed.length, 20);
    ch.writeUInt32LE(dataBuf.length, 24);
    ch.writeUInt16LE(nameBuf.length, 28);
    ch.writeUInt16LE(0, 30);
    ch.writeUInt16LE(0, 32);
    ch.writeUInt16LE(0, 34);
    ch.writeUInt16LE(0, 36);
    ch.writeUInt32LE(0, 38);
    ch.writeUInt32LE(offset, 42);
    centralParts.push(ch, nameBuf);
    offset += lh.length + nameBuf.length + compressed.length;
  }
  const centralBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);
  return Buffer.concat([...localParts, centralBuf, eocd]);
}

// ==========================================
// OOXML Helpers（全卷統一 微軟正黑體 12pt=24）
// ==========================================
function xmlEsc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

function r(text, opts = {}) {
  const size = opts.size || 24; // 12pt
  const color = opts.color || '0F172A';
  const bold = opts.bold ? '<w:b/><w:bCs/>' : '';
  const font = 'Microsoft JhengHei';
  const parts = String(text).split('\n');
  const content = parts.map((part, i) => (i > 0 ? '<w:br/>' : '') + `<w:t xml:space="preserve">${xmlEsc(part)}</w:t>`).join('');
  return `<w:r><w:rPr><w:rFonts w:ascii="${font}" w:eastAsia="${font}" w:hAnsi="${font}" w:cs="${font}"/>${bold}<w:color w:val="${color}"/><w:sz w:val="${size}"/><w:szCs w:val="${size}"/></w:rPr>${content}</w:r>`;
}

function p(runs, opts = {}) {
  const align = opts.align ? `<w:jc w:val="${opts.align}"/>` : '';
  const before = opts.before !== undefined ? opts.before : 35;
  const after = opts.after !== undefined ? opts.after : 35;
  const line = opts.line || 280; // 1.17x
  const shd = opts.shading ? `<w:shd w:val="clear" w:color="auto" w:fill="${opts.shading}"/>` : '';
  const pBdr = opts.borderBox
    ? `<w:pBdr><w:top w:val="single" w:sz="6" w:space="4" w:color="${opts.borderBox}"/><w:left w:val="single" w:sz="6" w:space="6" w:color="${opts.borderBox}"/><w:bottom w:val="single" w:sz="6" w:space="4" w:color="${opts.borderBox}"/><w:right w:val="single" w:sz="6" w:space="6" w:color="${opts.borderBox}"/></w:pBdr>`
    : '';
  const inner = Array.isArray(runs) ? runs.join('') : runs;
  return `<w:p><w:pPr>${pBdr}${shd}<w:spacing w:before="${before}" w:after="${after}" w:line="${line}" w:lineRule="auto"/>${align}</w:pPr>${inner}</w:p>`;
}

function pageBreak() {
  return '<w:p><w:r><w:br w:type="page"/></w:r></w:p>';
}

function tc(contentXml, opts = {}) {
  const wPct = opts.wPct ? `<w:tcW w:w="${Math.round(opts.wPct * 50)}" w:type="pct"/>` : '';
  const span = opts.gridSpan ? `<w:gridSpan w:val="${opts.gridSpan}"/>` : '';
  const shd = opts.fill ? `<w:shd w:val="clear" w:color="auto" w:fill="${opts.fill}"/>` : '';
  const vAlign = `<w:vAlign w:val="${opts.vAlign || 'center'}"/>`;
  const bdrColor = opts.bdrColor || '94A3B8';
  const bdr = `<w:tcBorders><w:top w:val="single" w:sz="6" w:space="0" w:color="${bdrColor}"/><w:left w:val="single" w:sz="6" w:space="0" w:color="${bdrColor}"/><w:bottom w:val="single" w:sz="6" w:space="0" w:color="${bdrColor}"/><w:right w:val="single" w:sz="6" w:space="0" w:color="${bdrColor}"/></w:tcBorders>`;
  const pad = opts.pad || { top: 55, bottom: 55, left: 85, right: 85 };
  const mar = `<w:tcMar><w:top w:w="${pad.top}" w:type="dxa"/><w:left w:w="${pad.left}" w:type="dxa"/><w:bottom w:w="${pad.bottom}" w:type="dxa"/><w:right w:w="${pad.right}" w:type="dxa"/></w:tcMar>`;
  return { xml: `<w:tc><w:tcPr>${wPct}${span}${bdr}${shd}${mar}${vAlign}</w:tcPr>${contentXml}</w:tc>`, wPct: opts.wPct || 0 };
}

function tr(cells, opts = {}) {
  const cantSplit = '<w:cantSplit/>';
  const tblHeader = opts.header ? '<w:tblHeader/>' : '';
  return { xml: `<w:tr><w:trPr>${cantSplit}${tblHeader}</w:trPr>${cells.map(c => c.xml).join('')}</w:tr>`, colPcts: cells.map(c => c.wPct) };
}

function tbl(rows, customPcts) {
  const TABLE_DXA = 10206;
  const pcts = customPcts || (rows[0] && rows[0].colPcts) || [100];
  const gridCols = pcts.map(pct => `<w:gridCol w:w="${Math.max(100, Math.round((pct / 100) * TABLE_DXA))}"/>`).join('');
  return `<w:tbl><w:tblPr><w:tblW w:w="5000" w:type="pct"/><w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>${gridCols}</w:tblGrid>${rows.map(rObj => rObj.xml).join('')}</w:tbl>`;
}

function writeDocx(filePath, bodyXml) {
  const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`;
  const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;
  const docRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;
  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault><w:rPr><w:rFonts w:ascii="Microsoft JhengHei" w:eastAsia="Microsoft JhengHei" w:hAnsi="Microsoft JhengHei" w:cs="Microsoft JhengHei"/><w:sz w:val="24"/><w:szCs w:val="24"/><w:lang w:val="en-US" w:eastAsia="zh-TW"/></w:rPr></w:rPrDefault>
    <w:pPrDefault/>
  </w:docDefaults>
  <w:style w:type="paragraph" w:styleId="Normal" w:default="1"><w:name w:val="Normal"/><w:qFormat/></w:style>
  <w:style w:type="table" w:styleId="TableNormal" w:default="1"><w:name w:val="Normal Table"/><w:semiHidden/><w:unhideWhenUsed/></w:style>
</w:styles>`;
  const docXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${bodyXml}
    <w:p/>
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="680" w:right="790" w:bottom="680" w:left="790" w:header="400" w:footer="400" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;
  fs.writeFileSync(filePath, buildZip([
    { name: '[Content_Types].xml', content: contentTypes },
    { name: '_rels/.rels', content: rels },
    { name: 'word/_rels/document.xml.rels', content: docRels },
    { name: 'word/styles.xml', content: stylesXml },
    { name: 'word/document.xml', content: docXml }
  ]));
}

// ==========================================
// 同步亂序引擎（確保普通版與易讀版題序與答案完全一致，且 A/B/C/D 均勻分散、無長連號）
// ==========================================
function seededPerm(len, seed) {
  const arr = Array.from({ length: len }, (_, i) => i);
  let s = (seed ^ 0x9e3779b9) >>> 0;
  const nextRand = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let m = arr.length - 1; m > 0; m--) {
    const i = Math.floor(nextRand() * (m + 1));
    [arr[m], arr[i]] = [arr[i], arr[m]];
  }
  return arr;
}

function makeBalancedTargets(count, seed) {
  const base = [];
  for (let i = 0; i < count; i++) base.push(i % 4);
  for (let attempt = 0; attempt < 200; attempt++) {
    const perm = seededPerm(count, seed + attempt * 131).map(i => base[i]);
    let maxRun = 1;
    let cur = 1;
    for (let i = 1; i < perm.length; i++) {
      cur = perm[i] === perm[i - 1] ? cur + 1 : 1;
      if (cur > maxRun) maxRun = cur;
    }
    if (maxRun <= 2) return perm;
  }
  return seededPerm(count, seed).map(i => base[i]);
}

function applyPermToPair(hList, lList, qOrderPerm, optSeedBase) {
  const outH = [];
  const outL = [];
  const targets = makeBalancedTargets(qOrderPerm.length, optSeedBase);
  qOrderPerm.forEach((origIdx, newPos) => {
    const hItem = hList[origIdx];
    const lItem = lList[origIdx];
    const targetAns = targets[newPos];
    const wrongIndices = seededPerm(3, optSeedBase + newPos * 97 + 7).map(k => [0, 1, 2, 3].filter(x => x !== hItem.answer)[k]);
    const optPerm = [];
    let wPtr = 0;
    for (let pos = 0; pos < 4; pos++) {
      optPerm.push(pos === targetAns ? hItem.answer : wrongIndices[wPtr++]);
    }
    outH.push({
      ...hItem,
      origId: hItem.id,
      options: optPerm.map(k => hItem.options[k]),
      answer: targetAns
    });
    outL.push({
      ...lItem,
      origId: lItem.id,
      options: optPerm.map(k => lItem.options[k]),
      answer: targetAns
    });
  });
  return { H: outH, L: outL };
}

// Stage 1: 前測與課堂討論卷（20 題混合亂序，L10 專屬種子 10111）
const s1Perm = seededPerm(20, 10111);
const STAGE1 = applyPermToPair(D.READING_H_DATA, D.READING_L_DATA, s1Perm, 10200);

// Stage 2: 後測卷（20 題全面隨機打亂，L10 專屬種子 10333）
const s2Perm = seededPerm(20, 10333);
const STAGE2 = applyPermToPair(D.READING_H_DATA, D.READING_L_DATA, s2Perm, 10400);

// Stage 3: 補考分層亂序卷（第 1～8 題固定為表面語意，第 9～20 題固定為深層語意）
const surfaceIndices = D.READING_H_DATA.map((q, idx) => q.category === '表面語意' ? idx : -1).filter(i => i !== -1);
const deepIndices = D.READING_H_DATA.map((q, idx) => q.category === '深層語意' ? idx : -1).filter(i => i !== -1);
const s3SurfacePerm = seededPerm(surfaceIndices.length, 10555).map(i => surfaceIndices[i]);
const s3DeepPerm = seededPerm(deepIndices.length, 10666).map(i => deepIndices[i]);
const s3Perm = [...s3SurfacePerm, ...s3DeepPerm];
const STAGE3 = applyPermToPair(D.READING_H_DATA, D.READING_L_DATA, s3Perm, 10700);

// 匯出給有聲考卷對齊使用
const stagesExport = {
  RH1: STAGE1.H, RL1: STAGE1.L,
  RH2: STAGE2.H, RL2: STAGE2.L,
  RH3: STAGE3.H, RL3: STAGE3.L
};
fs.writeFileSync(path.join(__dirname, 'l10_reading_stages.json'), JSON.stringify(stagesExport, null, 2), 'utf8');

// ==========================================
// 學生卷表頭（固定 3 列）＋ 解題策略引導
// ==========================================
function buildStudentHeader(stageTitle, versionLabel, isMakeup = false) {
  const sLabel = isMakeup ? '表面(1~8題)正確率：(   /8)    %' : '表面正確率：(   /8)     %';
  const dLabel = isMakeup ? '深層(9~20題)正確率：(   /12)   %' : '深層正確率：(   /12)    %';
  const statusLabel = isMakeup ? '補考結果：□已通過 □再輔導' : '補考狀態：□需補考 □已補考';

  const row1 = tr([
    tc(p([r('班級：________', { size: 24 })], { before: 15, after: 15 }), { wPct: 18 }),
    tc(p([r('座號：________', { size: 24 })], { before: 15, after: 15 }), { wPct: 18 }),
    tc(p([r('姓名：________', { size: 24 })], { before: 15, after: 15 }), { wPct: 22 }),
    tc(p([r('測驗日期：____/____', { size: 24 })], { before: 15, after: 15 }), { wPct: 22 }),
    tc(p([r(`版本：${versionLabel}`, { size: 24, bold: true, color: '1E3A8A' })], { before: 15, after: 15 }), { wPct: 20 })
  ]);

  const row2 = tr([
    tc(p([r('總分：______ 分', { size: 24, bold: true })], { before: 15, after: 15 }), { wPct: 18 }),
    tc(p([r(sLabel, { size: 22 })], { before: 15, after: 15 }), { wPct: 24 }),
    tc(p([r(dLabel, { size: 22 })], { before: 15, after: 15 }), { wPct: 24 }),
    tc(p([r('訂正狀態：□需訂正 □已訂正', { size: 22 })], { before: 15, after: 15 }), { wPct: 17 }),
    tc(p([r(statusLabel, { size: 22 })], { before: 15, after: 15 }), { wPct: 17 })
  ]);

  const row3 = tr([
    tc(p([
      r('【正確率快速對照表】\n', { size: 22, bold: true, color: '0369A1' }),
      r('● 表面語意（共 8 題）：對1題 13% ｜ 對2題 25% ｜ 對3題 38% ｜ 對4題 50% ｜ 對5題 63% ｜ 對6題 75% ｜ 對7題 88% ｜ 對8題 100%\n', { size: 20 }),
      r('● 深層語意（共 12 題）：對1題 8% ｜ 對2題 17% ｜ 對3題 25% ｜ 對4題 33% ｜ 對5題 42% ｜ 對6題 50% ｜ 對7題 58% ｜ 對8題 67% ｜ 對9題 75% ｜ 對10題 83% ｜ 對11題 92% ｜ 對12題 100%', { size: 20 })
    ], { before: 15, after: 15, line: 250 }), { wPct: 100, gridSpan: 5, fill: 'F8FAFC' })
  ]);

  const titleBanner = p([
    r(`國文二上 第十課〈畫的哀傷〉課文理解學習單 ── ${stageTitle}`, { size: 28, bold: true, color: '1E3A8A' })
  ], { align: 'center', before: 20, after: 50 });

  const guideBox = p([
    r('【解題策略引導】作答時請務必依循以下三步驟（每題 5 分，共 20 題，滿分 100 分）：\n', { size: 24, bold: true, color: 'B45309' }),
    r('1. 讀題時圈出「題目關鍵字」（掌握問的是誰、何時、何種心情、動作或主旨）。\n', { size: 24 }),
    r('2. 閱讀選項時圈出「決定性字詞」（能決定它是答案，或排除它不是答案的關鍵字詞）。\n', { size: 24 }),
    r('3. 參考題號前的思考層次標籤（如 [字面理解]、[推論理解]），帶著線索作答。', { size: 24 })
  ], { before: 50, after: 70, line: 280, shading: 'FFFBEB', borderBox: 'F59E0B' });

  return [titleBanner, tbl([row1, row2, row3], [18, 18, 22, 22, 20]), guideBox];
}

function buildStudentQuestionsXml(items, isMakeup = false) {
  const blocks = [];
  items.forEach((q, idx) => {
    if (isMakeup && idx === 0) {
      blocks.push(p([r('【第一區：表面語意題（第 1～8 題）】── 可從課文原句直接對應找答案', { size: 24, bold: true, color: '0369A1' })], { before: 40, after: 40, shading: 'E0F2FE', borderBox: '38BDF8' }));
    }
    if (isMakeup && idx === 8) {
      blocks.push(p([r('【第二區：深層語意題（第 9～20 題）】── 須結合文脈推論、字詞詮釋與全篇主旨', { size: 24, bold: true, color: '7C3AED' })], { before: 70, after: 40, shading: 'F3E8FF', borderBox: 'A855F7' }));
    }
    blocks.push(
      p([
        r('（　）', { size: 24, bold: true }),
        r(`${idx + 1}. `, { size: 24, bold: true, color: '1E3A8A' }),
        r(`[${q.level}] `, { size: 24, bold: true, color: q.category === '表面語意' ? '0284C7' : '7C3AED' }),
        r(q.stem, { size: 24, bold: true })
      ], { before: 45, after: 15, line: 280 }),
      p([
        r(`　　(A) ${q.options[0]}\n　　(B) ${q.options[1]}\n　　(C) ${q.options[2]}\n　　(D) ${q.options[3]}`, { size: 24, color: '334155' })
      ], { before: 10, after: 45, line: 275 })
    );
  });
  return blocks;
}

const generatedFiles = [];

const studentSpecs = [
  { file: '畫的哀傷_課文理解學習單_普通版_前測與課堂討論卷_12pt.docx', stage: '前測與課堂討論卷', ver: '普通版', items: STAGE1.H, makeup: false },
  { file: '畫的哀傷_課文理解學習單_普通版_後測卷_12pt.docx', stage: '後測卷', ver: '普通版', items: STAGE2.H, makeup: false },
  { file: '畫的哀傷_課文理解學習單_普通版_補考分層亂序卷_12pt.docx', stage: '補考分層亂序卷', ver: '普通版', items: STAGE3.H, makeup: true },
  { file: '畫的哀傷_課文理解學習單_低識字易讀版_前測與課堂討論卷_12pt.docx', stage: '前測與課堂討論卷', ver: '低識字易讀版', items: STAGE1.L, makeup: false },
  { file: '畫的哀傷_課文理解學習單_低識字易讀版_後測卷_12pt.docx', stage: '後測卷', ver: '低識字易讀版', items: STAGE2.L, makeup: false },
  { file: '畫的哀傷_課文理解學習單_低識字易讀版_補考分層亂序卷_12pt.docx', stage: '補考分層亂序卷', ver: '低識字易讀版', items: STAGE3.L, makeup: true }
];

for (const sp of studentSpecs) {
  const xml = [
    ...buildStudentHeader(sp.stage, sp.ver, sp.makeup),
    ...buildStudentQuestionsXml(sp.items, sp.makeup)
  ].join('\n');
  writeDocx(path.join(OUT_DIR, sp.file), xml);
  generatedFiles.push(sp.file);
}

// ==========================================
// 教師手冊（完整解析手冊 & 補考分層亂序卷教師手冊）
// ==========================================
const letters = ['A', 'B', 'C', 'D'];
function buildDashboardPage(titleText) {
  const hdr = p([r(titleText, { size: 28, bold: true, color: '1E3A8A' })], { align: 'center', before: 20, after: 50 });

  // 表一（僅保留 4 欄）
  const t1Title = p([r('表一、試題閱讀理解層次與正確率換算對照表（第 10 課維持 4：6 比例，共 20 題）', { size: 24, bold: true, color: '0369A1' })], { before: 30, after: 30 });
  const t1Rows = [
    tr([
      tc(p([r('語意層次', { size: 22, bold: true })], { align: 'center' }), { wPct: 20, fill: 'E0F2FE' }),
      tc(p([r('對應題號與評量核心', { size: 22, bold: true })], { align: 'center' }), { wPct: 26, fill: 'E0F2FE' }),
      tc(p([r('題數佔比', { size: 22, bold: true })], { align: 'center' }), { wPct: 16, fill: 'E0F2FE' }),
      tc(p([r('答對題數與正確率對照', { size: 22, bold: true })], { align: 'center' }), { wPct: 38, fill: 'E0F2FE' })
    ], { header: true }),
    tr([
      tc(p([r('表面語意\n（字面理解）', { size: 22, bold: true })], { align: 'center' }), { wPct: 20 }),
      tc(p([r('原題第 1,3,5,7,9,10,14,15 題\n（課文訊息檢索與細節對應）', { size: 20 })]), { wPct: 26 }),
      tc(p([r('8 題 (40%)', { size: 22, bold: true })], { align: 'center' }), { wPct: 16 }),
      tc(p([r('對1題:13%｜對2題:25%｜對3題:38%｜對4題:50%｜對5題:63%｜對6題:75%｜對7題:88%｜對8題:100%', { size: 20 })]), { wPct: 38 })
    ]),
    tr([
      tc(p([r('深層語意\n（推論／統整）', { size: 22, bold: true })], { align: 'center' }), { wPct: 20 }),
      tc(p([r('原題第 2,4,6,8,11,12,13,16,17,18,19,20 題\n（動機推論、字詞詮釋、主旨）', { size: 20 })]), { wPct: 26 }),
      tc(p([r('12 題 (60%)', { size: 22, bold: true })], { align: 'center' }), { wPct: 16 }),
      tc(p([r('對1:8%｜對2:17%｜對3:25%｜對4:33%｜對5:42%｜對6:50%｜對7:58%｜對8:67%｜對9:75%｜對10:83%｜對11:92%｜對12:100%', { size: 20 })]), { wPct: 38 })
    ]),
    tr([
      tc(p([r('全份試卷總計', { size: 22, bold: true })], { align: 'center' }), { wPct: 20, fill: 'F8FAFC' }),
      tc(p([r('共 20 題完整課文理解評量', { size: 20 })]), { wPct: 26, fill: 'F8FAFC' }),
      tc(p([r('20 題 (100%)', { size: 22, bold: true })], { align: 'center' }), { wPct: 16, fill: 'F8FAFC' }),
      tc(p([r('每題 5 分，滿分 100 分', { size: 20, bold: true })]), { wPct: 38, fill: 'F8FAFC' })
    ])
  ];

  // 表二（座號 01～06，不設姓名欄）
  const t2Title = p([r('表二、個別學生學習狀態追蹤記錄表（座號 01～06）', { size: 24, bold: true, color: '0369A1' })], { before: 70, after: 30 });
  const t2Hdr = tr([
    tc(p([r('座號', { size: 18, bold: true })], { align: 'center' }), { wPct: 6, fill: 'E0F2FE' }),
    tc(p([r('前測繳交', { size: 18, bold: true })], { align: 'center' }), { wPct: 8, fill: 'E0F2FE' }),
    tc(p([r('前測總分', { size: 18, bold: true })], { align: 'center' }), { wPct: 8, fill: 'E0F2FE' }),
    tc(p([r('前測表/深', { size: 18, bold: true })], { align: 'center' }), { wPct: 12, fill: 'E0F2FE' }),
    tc(p([r('後測繳交', { size: 18, bold: true })], { align: 'center' }), { wPct: 8, fill: 'E0F2FE' }),
    tc(p([r('後測總分', { size: 18, bold: true })], { align: 'center' }), { wPct: 8, fill: 'E0F2FE' }),
    tc(p([r('後測表/深', { size: 18, bold: true })], { align: 'center' }), { wPct: 12, fill: 'E0F2FE' }),
    tc(p([r('後測訂正狀態', { size: 18, bold: true })], { align: 'center' }), { wPct: 13, fill: 'E0F2FE' }),
    tc(p([r('補考／補救狀態', { size: 18, bold: true })], { align: 'center' }), { wPct: 13, fill: 'E0F2FE' }),
    tc(p([r('關鍵字圈選輔導備註', { size: 18, bold: true })], { align: 'center' }), { wPct: 12, fill: 'E0F2FE' })
  ], { header: true });

  const t2Body = ['01', '02', '03', '04', '05', '06'].map(seat => tr([
    tc(p([r(seat, { size: 20, bold: true })], { align: 'center' }), { wPct: 6 }),
    tc(p([r('□已繳', { size: 18 })], { align: 'center' }), { wPct: 8 }),
    tc(p([r(' ', { size: 18 })]), { wPct: 8 }),
    tc(p([r('表:  /8\n深:  /12', { size: 18 })]), { wPct: 12 }),
    tc(p([r('□已繳', { size: 18 })], { align: 'center' }), { wPct: 8 }),
    tc(p([r(' ', { size: 18 })]), { wPct: 8 }),
    tc(p([r('表:  /8\n深:  /12', { size: 18 })]), { wPct: 12 }),
    tc(p([r('□不需 □訂正中\n□已訂正', { size: 18 })]), { wPct: 13 }),
    tc(p([r('□需補考 □已補考\n□已通過', { size: 18 })]), { wPct: 13 }),
    tc(p([r(' ', { size: 18 })]), { wPct: 12 })
  ]));

  const tipNote = p([
    r('💡 實務評量建議：若要減少重複紙筆測驗負擔，後測未達標者可採「訂正檢核＝補考通過」流程：先在卷上圈出題幹與選項決定詞完成訂正，再由教師口語抽問 1～2 題確認理由，能說出依據即可判定通過。', { size: 20, color: '475569' })
  ], { before: 45, after: 20, shading: 'F8FAFC', borderBox: 'CBD5E1' });

  return [hdr, t1Title, tbl(t1Rows), t2Title, tbl([t2Hdr, ...t2Body]), tipNote, pageBreak()];
}

function buildQuickAnswerSection() {
  const s1Ans = STAGE1.H.map(q => letters[q.answer]);
  const s2Ans = STAGE2.H.map(q => letters[q.answer]);
  const s3Ans = STAGE3.H.map(q => letters[q.answer]);

  const rows = [
    tr([
      tc(p([r('題號', { size: 22, bold: true })], { align: 'center' }), { wPct: 10, fill: 'F1F5F9' }),
      tc(p([r('前測與討論卷（對應原題）', { size: 22, bold: true })], { align: 'center' }), { wPct: 30, fill: 'F1F5F9' }),
      tc(p([r('後測卷（對應原題）', { size: 22, bold: true })], { align: 'center' }), { wPct: 30, fill: 'F1F5F9' }),
      tc(p([r('補考分層亂序卷（對應原題）', { size: 22, bold: true })], { align: 'center' }), { wPct: 30, fill: 'F1F5F9' })
    ], { header: true })
  ];

  for (let i = 0; i < 20; i++) {
    const q1 = STAGE1.H[i];
    const q2 = STAGE2.H[i];
    const q3 = STAGE3.H[i];
    rows.push(tr([
      tc(p([r(String(i + 1), { size: 22, bold: true })], { align: 'center' }), { wPct: 10 }),
      tc(p([r(`${letters[q1.answer]} （原Q${q1.origId}・${q1.category.slice(0, 2)}）`, { size: 22, bold: true, color: 'DC2626' })], { align: 'center' }), { wPct: 30 }),
      tc(p([r(`${letters[q2.answer]} （原Q${q2.origId}・${q2.category.slice(0, 2)}）`, { size: 22, bold: true, color: 'DC2626' })], { align: 'center' }), { wPct: 30 }),
      tc(p([r(`${letters[q3.answer]} （原Q${q3.origId}・${q3.category.slice(0, 2)}）`, { size: 22, bold: true, color: 'DC2626' })], { align: 'center' }), { wPct: 30 })
    ]));
  }

  const mnemonics = p([
    r('【教師批改速算口訣（五題一組）】\n', { size: 24, bold: true, color: '0369A1' }),
    r(`● 前測與討論卷：${s1Ans.slice(0, 5).join('')} - ${s1Ans.slice(5, 10).join('')} - ${s1Ans.slice(10, 15).join('')} - ${s1Ans.slice(15, 20).join('')}\n`, { size: 24, bold: true }),
    r(`● 後測卷：${s2Ans.slice(0, 5).join('')} - ${s2Ans.slice(5, 10).join('')} - ${s2Ans.slice(10, 15).join('')} - ${s2Ans.slice(15, 20).join('')}\n`, { size: 24, bold: true }),
    r(`● 補考分層亂序卷（表面 1～8 題）：${s3Ans.slice(0, 4).join('')} - ${s3Ans.slice(4, 8).join('')}\n`, { size: 24, bold: true, color: '0284C7' }),
    r(`● 補考分層亂序卷（深層 9～20 題）：${s3Ans.slice(8, 12).join('')} - ${s3Ans.slice(12, 16).join('')} - ${s3Ans.slice(16, 20).join('')}`, { size: 24, bold: true, color: '7C3AED' })
  ], { before: 50, after: 60, line: 300, shading: 'F0F9FF', borderBox: '7DD3FC' });

  return [
    p([r('三階段快速批改解答對照表（普通版與易讀版完全共用）', { size: 24, bold: true, color: '1E3A8A' })], { before: 20, after: 40 }),
    tbl(rows),
    mnemonics,
    pageBreak()
  ];
}

function buildDetailedExplanations(items, labelPrefix) {
  const blocks = [p([r(`逐題關鍵字判定與詳細解析（${labelPrefix}）`, { size: 26, bold: true, color: '1E3A8A' })], { before: 20, after: 50 })];
  items.forEach((q, idx) => {
    blocks.push(
      p([
        r(`第 ${idx + 1} 題 `, { size: 24, bold: true, color: '1E3A8A' }),
        r(`[${q.level}｜${q.category}] `, { size: 22, bold: true, color: q.category === '表面語意' ? '0284C7' : '7C3AED' }),
        r(`正解：(${letters[q.answer]}) ${q.options[q.answer]}`, { size: 24, bold: true, color: 'DC2626' })
      ], { before: 45, after: 10 }),
      p([r(`題目：${q.stem}`, { size: 22, bold: true, color: '0F172A' })], { before: 5, after: 10 }),
      p([
        r(`【題目關鍵字】${q.keywords}\n`, { size: 22, bold: true, color: 'B45309' }),
        r(`● 關鍵字判定與排除策略：${q.strategy}\n`, { size: 22, color: '334155' }),
        r(`● 詳細解析：${q.explanation}`, { size: 22, color: '166534' })
      ], { before: 5, after: 40, line: 265, shading: 'F8FAFC', borderBox: 'CBD5E1' })
    );
  });
  return blocks;
}

// 1. 教師版完整解析手冊
const fullManualXml = [
  ...buildDashboardPage('國文二上 第十課〈畫的哀傷〉課文理解學習單 ── 教師版完整解析與追蹤手冊'),
  ...buildQuickAnswerSection(),
  ...buildDetailedExplanations(D.READING_H_DATA, '原題 1～20 題完整解析')
].join('\n');
const fullManualFile = '畫的哀傷_課文理解學習單_教師版_完整解析手冊_12pt.docx';
writeDocx(path.join(OUT_DIR, fullManualFile), fullManualXml);
generatedFiles.push(fullManualFile);

// 2. 補考分層亂序卷教師手冊
const makeupManualXml = [
  ...buildDashboardPage('國文二上 第十課〈畫的哀傷〉補考分層亂序卷 ── 教師手冊'),
  ...buildQuickAnswerSection(),
  ...buildDetailedExplanations(STAGE3.H, '補考分層亂序卷第 1～20 題順序')
].join('\n');
const makeupManualFile = '畫的哀傷_課文理解學習單_補考分層亂序卷_教師手冊_12pt.docx';
writeDocx(path.join(OUT_DIR, makeupManualFile), makeupManualXml);
generatedFiles.push(makeupManualFile);

console.log(`✅ Successfully generated ${generatedFiles.length} reading comprehension .docx files in:\n   ${OUT_DIR}`);
generatedFiles.forEach(f => {
  const sz = fs.statSync(path.join(OUT_DIR, f)).size;
  console.log(`   - ${f} (${sz} bytes)`);
});
console.log('📊 Stage 1 answers:', STAGE1.H.map(q => letters[q.answer]).join(''));
console.log('📊 Stage 2 answers:', STAGE2.H.map(q => letters[q.answer]).join(''));
console.log('📊 Stage 3 answers:', STAGE3.H.map(q => letters[q.answer]).join(''));
