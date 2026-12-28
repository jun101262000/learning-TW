// generate_l10_worksheets.cjs
// 純 Node.js 零外部依賴原生 OOXML (.docx) 學習單產生器
// 產出 L10〈畫的哀傷〉詞語二、解釋（卷 A/B/C 學生版與教師版，共 12 份）
// 註：依使用者指示，詞語一學習單已不需要，且本課無相似字。
'use strict';

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const D = require('./l10_data.cjs');

const OUT_DIR = path.resolve(__dirname, '..', '學習單', 'Word檔');
fs.mkdirSync(OUT_DIR, { recursive: true });

// ==========================================
// Minimal Standards-Compliant ZIP Writer (CRC32 + Deflate)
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
// OOXML Document Helpers (計分表 9pt=18, 內文 >= 12pt=24)
// ==========================================
function xmlEsc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function r(text, opts = {}) {
  const size = Math.max(18, opts.size || 24);
  const color = opts.color || '0F172A';
  const bold = opts.bold ? '<w:b/><w:bCs/>' : '';
  const underline = opts.underline ? '<w:u w:val="single"/>' : '';
  const font = opts.font || 'DFKai-SB';
  const hAnsi = opts.hAnsi || font;
  const cs = opts.cs || font;
  const hint = opts.hintEastAsia ? ' w:hint="eastAsia"' : '';
  const parts = String(text).split('\n');
  const content = parts
    .map((part, i) => (i > 0 ? '<w:br/>' : '') + `<w:t xml:space="preserve">${xmlEsc(part)}</w:t>`)
    .join('');
  return `<w:r><w:rPr><w:rFonts w:ascii="${font}" w:eastAsia="${font}" w:hAnsi="${hAnsi}" w:cs="${cs}"${hint}/>${bold}<w:color w:val="${color}"/><w:sz w:val="${size}"/><w:szCs w:val="${size}"/>${underline}</w:rPr>${content}</w:r>`;
}

function renderZhuyinWordRuns(word, sizeHalfPt = 80, colorHex = '1E3A8A') {
  return Array.from(word).map((ch) => r(ch, {
    size: sizeHalfPt,
    color: colorHex,
    bold: false,
    font: '王漢宗中楷體注音',
    hAnsi: '標楷體',
    cs: '標楷體',
    hintEastAsia: true
  })).join('');
}

function p(runs, opts = {}) {
  const align = opts.align ? `<w:jc w:val="${opts.align}"/>` : '';
  const before = opts.before !== undefined ? opts.before : 40;
  const after = opts.after !== undefined ? opts.after : 40;
  const line = opts.line || 320;
  const pb = opts.pageBreakBefore ? '<w:pageBreakBefore/>' : '';
  const shd = opts.shading ? `<w:shd w:val="clear" w:color="auto" w:fill="${opts.shading}"/>` : '';
  const pBdr = opts.borderBox
    ? `<w:pBdr><w:top w:val="single" w:sz="6" w:space="4" w:color="${opts.borderBox}"/><w:left w:val="single" w:sz="6" w:space="6" w:color="${opts.borderBox}"/><w:bottom w:val="single" w:sz="6" w:space="4" w:color="${opts.borderBox}"/><w:right w:val="single" w:sz="6" w:space="6" w:color="${opts.borderBox}"/></w:pBdr>`
    : '';
  const inner = Array.isArray(runs) ? runs.join('') : runs;
  return `<w:p><w:pPr>${pb}${pBdr}${shd}<w:spacing w:before="${before}" w:after="${after}" w:line="${line}" w:lineRule="auto"/>${align}</w:pPr>${inner}</w:p>`;
}

function pageBreak() {
  return '<w:p><w:r><w:br w:type="page"/></w:r></w:p>';
}

function tc(contentXml, opts = {}) {
  const wPct = opts.wPct ? `<w:tcW w:w="${Math.round(opts.wPct * 50)}" w:type="pct"/>` : '';
  const shd = opts.fill ? `<w:shd w:val="clear" w:color="auto" w:fill="${opts.fill}"/>` : '';
  const vAlign = `<w:vAlign w:val="${opts.vAlign || 'center'}"/>`;
  let bdr;
  if (opts.noBorders) {
    const rightB = opts.rightBorder
      ? '<w:right w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>'
      : '<w:right w:val="none" w:sz="0" w:space="0" w:color="auto"/>';
    bdr = `<w:tcBorders><w:top w:val="none" w:sz="0" w:space="0" w:color="auto"/><w:left w:val="none" w:sz="0" w:space="0" w:color="auto"/><w:bottom w:val="none" w:sz="0" w:space="0" w:color="auto"/>${rightB}</w:tcBorders>`;
  } else if (opts.headerBorders) {
    bdr = `<w:tcBorders><w:top w:val="single" w:sz="12" w:space="0" w:color="1E3A8A"/><w:left w:val="none" w:sz="0" w:space="0" w:color="auto"/><w:bottom w:val="single" w:sz="12" w:space="0" w:color="1E3A8A"/><w:right w:val="none" w:sz="0" w:space="0" w:color="auto"/></w:tcBorders>`;
  } else if (opts.boxColor) {
    bdr = `<w:tcBorders><w:top w:val="single" w:sz="8" w:space="0" w:color="${opts.boxColor}"/><w:left w:val="single" w:sz="8" w:space="0" w:color="${opts.boxColor}"/><w:bottom w:val="single" w:sz="8" w:space="0" w:color="${opts.boxColor}"/><w:right w:val="single" w:sz="8" w:space="0" w:color="${opts.boxColor}"/></w:tcBorders>`;
  } else {
    bdr = `<w:tcBorders><w:top w:val="single" w:sz="6" w:space="0" w:color="94A3B8"/><w:left w:val="single" w:sz="6" w:space="0" w:color="94A3B8"/><w:bottom w:val="single" w:sz="6" w:space="0" w:color="94A3B8"/><w:right w:val="single" w:sz="6" w:space="0" w:color="94A3B8"/></w:tcBorders>`;
  }
  const pad = opts.pad || { top: 60, bottom: 60, left: 100, right: 100 };
  const mar = `<w:tcMar><w:top w:w="${pad.top}" w:type="dxa"/><w:left w:w="${pad.left}" w:type="dxa"/><w:bottom w:w="${pad.bottom}" w:type="dxa"/><w:right w:w="${pad.right}" w:type="dxa"/></w:tcMar>`;
  const cellXml = `<w:tc><w:tcPr>${wPct}${bdr}${shd}${mar}${vAlign}</w:tcPr>${contentXml}</w:tc>`;
  return { xml: cellXml, wPct: opts.wPct || 0 };
}

function tr(cells, opts = {}) {
  const height = opts.height ? `<w:trHeight w:val="${opts.height}" w:hRule="atLeast"/>` : '';
  const cantSplit = '<w:cantSplit/>';
  const tblHeader = opts.header ? '<w:tblHeader/>' : '';
  const rowXml = `<w:tr><w:trPr>${cantSplit}${height}${tblHeader}</w:trPr>${cells.map(c => c.xml).join('')}</w:tr>`;
  return { xml: rowXml, colPcts: cells.map(c => c.wPct) };
}

function tbl(rows) {
  const TABLE_DXA = 10206;
  const pcts = rows[0] && rows[0].colPcts && rows[0].colPcts.length > 0 ? rows[0].colPcts : [100];
  const gridCols = pcts.map(pct => `<w:gridCol w:w="${Math.max(100, Math.round((pct / 100) * TABLE_DXA))}"/>`).join('');
  return `<w:tbl><w:tblPr><w:tblW w:w="5000" w:type="pct"/><w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>${gridCols}</w:tblGrid>${rows.map(rObj => rObj.xml).join('')}</w:tbl>`;
}

function buildHeaderBanner(title, subTitle) {
  const cellContent = [
    p([r(title, { size: 30, bold: true, color: '1E3A8A' })], { before: 20, after: 30, line: 280 }),
    p([r(subTitle, { size: 24, color: '475569' })], { before: 10, after: 30, line: 260 }),
    p([r('國文科 國二上 第十課〈畫的哀傷〉 ｜ 班級：______ 座號：______ 姓名：__________ 得分：______', { size: 24, bold: true, color: '0F172A' })], { before: 20, after: 20, line: 260 })
  ].join('');
  return tbl([tr([tc(cellContent, { wPct: 100, headerBorders: true, fill: 'F0F9FF', pad: { top: 80, bottom: 80, left: 120, right: 120 } })])]);
}

function buildWordCorrectionTable(rowCount, rowHeight = 460) {
  const header = tr([
    tc(p([r('錯字／弱點詞', { size: 24, bold: true })], { align: 'center', before: 20, after: 20 }), { wPct: 28, fill: 'F1F5F9' }),
    tc(p([r('訂正習寫 1', { size: 24, bold: true })], { align: 'center', before: 20, after: 20 }), { wPct: 24, fill: 'F1F5F9' }),
    tc(p([r('訂正習寫 2', { size: 24, bold: true })], { align: 'center', before: 20, after: 20 }), { wPct: 24, fill: 'F1F5F9' }),
    tc(p([r('訂正習寫 3', { size: 24, bold: true })], { align: 'center', before: 20, after: 20 }), { wPct: 24, fill: 'F1F5F9' })
  ], { header: true });

  const bodyRows = [];
  for (let i = 0; i < rowCount; i++) {
    bodyRows.push(tr([
      tc(p([r(`${i + 1}. `, { size: 24 })], { before: 20, after: 20 }), { wPct: 28 }),
      tc(p([r(' ', { size: 24 })], { before: 20, after: 20 }), { wPct: 24 }),
      tc(p([r(' ', { size: 24 })], { before: 20, after: 20 }), { wPct: 24 }),
      tc(p([r(' ', { size: 24 })], { before: 20, after: 20 }), { wPct: 24 })
    ], { height: rowHeight }));
  }
  return tbl([header, ...bodyRows]);
}

function buildAssessmentHeader(title, subTitle) {
  const cellContent = [
    p([r(title, { size: 28, bold: true, color: '1E3A8A' })], { before: 15, after: 20, line: 270 }),
    p([r(subTitle, { size: 24, color: '475569' })], { before: 10, after: 20, line: 260 }),
    p([r('班級：______ 座號：______ 姓名：__________', { size: 24, bold: true, color: '0F172A' })], { before: 10, after: 15, line: 260 })
  ].join('');
  return tbl([tr([tc(cellContent, { wPct: 100, headerBorders: true, fill: 'FFFFFF', pad: { top: 65, bottom: 65, left: 100, right: 100 } })])]);
}

function buildEvalResultTable(totalCount) {
  const intro = p([
    r('評量結果：   □成績已登記', { size: 18, bold: true, color: '0F172A' })
  ], { before: 40, after: 20, line: 220 });

  const padHdr = { top: 25, bottom: 25, left: 35, right: 35 };
  const padBody = { top: 30, bottom: 30, left: 40, right: 35 };

  const hdr = tr([
    tc(p([
      r('目 標\n', { size: 18, bold: true }),
      r('答對／全部＝正確率', { size: 18 })
    ], { align: 'center', before: 10, after: 10, line: 210 }), { wPct: 20, boxColor: '334155', pad: padHdr }),
    tc(p([r('過 程', { size: 18, bold: true })], { align: 'center', before: 10, after: 10, line: 210 }), { wPct: 20, boxColor: '334155', pad: padHdr }),
    tc(p([
      r('成 果\n', { size: 18, bold: true }),
      r('答對／全部＝正確率', { size: 18 })
    ], { align: 'center', before: 10, after: 10, line: 210 }), { wPct: 20, boxColor: '334155', pad: padHdr }),
    tc(p([r('決 定', { size: 18, bold: true })], { align: 'center', before: 10, after: 10, line: 210 }), { wPct: 20, boxColor: '334155', pad: padHdr }),
    tc(p([
      r('訂正\n', { size: 18, bold: true }),
      r('成果', { size: 18, bold: true })
    ], { align: 'center', before: 10, after: 10, line: 210 }), { wPct: 20, boxColor: '334155', pad: padHdr })
  ], { header: true });

  const bodyRow = tr([
    tc(p([
      r('　／ ', { size: 18 }),
      r(` ${totalCount} `, { size: 18, underline: true }),
      r(' ＝', { size: 18 })
    ], { align: 'center', before: 15, after: 15, line: 210 }), { wPct: 20, boxColor: '334155', pad: padBody }),
    tc(p([
      r('□獨立完成\n□部分查課本／有聲教材\n□全部查課本／有聲書', { size: 18 })
    ], { before: 10, after: 10, line: 220 }), { wPct: 20, boxColor: '334155', pad: padBody }),
    tc(p([
      r('　／ ', { size: 18 }),
      r(` ${totalCount} `, { size: 18, underline: true }),
      r(' ＝', { size: 18 })
    ], { align: 'center', before: 15, after: 15, line: 210 }), { wPct: 20, boxColor: '334155', pad: padBody }),
    tc(p([
      r('□達標，進入下一關\n□再考一次\n□先練習，再考試', { size: 18 })
    ], { before: 10, after: 10, line: 220 }), { wPct: 20, boxColor: '334155', pad: padBody }),
    tc(p([
      r('□無需訂正\n□請訂正____題\n□已訂正', { size: 18 })
    ], { before: 10, after: 10, line: 220 }), { wPct: 20, boxColor: '334155', pad: padBody })
  ]);

  return [intro, tbl([hdr, bodyRow])];
}

function buildAccuracyTable(totalCount) {
  const intro = p([r('正確率換算：', { size: 18, bold: true, color: '0F172A' })], { before: 35, after: 15, line: 210 });
  const pcts = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
  const padAcc = { top: 20, bottom: 20, left: 20, right: 20 };
  const r0 = tr([
    tc(p([r('%', { size: 18, bold: true })], { align: 'center', before: 5, after: 5, line: 200 }), { wPct: 12, boxColor: '334155', pad: padAcc }),
    ...pcts.map(pct => tc(p([r(String(pct), { size: 18 })], { align: 'center', before: 5, after: 5, line: 200 }), { wPct: 8.8, boxColor: '334155', pad: padAcc }))
  ]);
  const r1 = tr([
    tc(p([r('題數', { size: 18, bold: true })], { align: 'center', before: 5, after: 5, line: 200 }), { wPct: 12, boxColor: '334155', pad: padAcc }),
    ...pcts.map(pct => tc(p([r(String(Math.round(totalCount * pct / 100)), { size: 18 })], { align: 'center', before: 5, after: 5, line: 200 }), { wPct: 8.8, boxColor: '334155', pad: padAcc }))
  ]);
  return [intro, tbl([r0, r1])];
}

function buildExplainCorrectionTable(rowCount, rowHeight = 440) {
  const header = tr([
    tc(p([r('題號', { size: 24, bold: true })], { align: 'center', before: 20, after: 20 }), { wPct: 8, fill: 'F1F5F9' }),
    tc(p([r('錯題詞語', { size: 24, bold: true })], { align: 'center', before: 20, after: 20 }), { wPct: 27, fill: 'F1F5F9' }),
    tc(p([r('訂正解釋（寫 1 次）', { size: 24, bold: true })], { align: 'center', before: 20, after: 20 }), { wPct: 65, fill: 'F1F5F9' })
  ], { header: true });

  const bodyRows = [];
  for (let i = 0; i < rowCount; i++) {
    bodyRows.push(tr([
      tc(p([r(`${i + 1}.`, { size: 24 })], { align: 'center', before: 20, after: 20 }), { wPct: 8 }),
      tc(p([r(' ', { size: 24 })], { before: 20, after: 20 }), { wPct: 27 }),
      tc(p([r(' ', { size: 24 })], { before: 20, after: 20 }), { wPct: 65 })
    ], { height: rowHeight }));
  }
  return tbl([header, ...bodyRows]);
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
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="DFKai-SB" w:eastAsia="DFKai-SB" w:hAnsi="DFKai-SB" w:cs="DFKai-SB"/>
        <w:sz w:val="24"/>
        <w:szCs w:val="24"/>
        <w:lang w:val="en-US" w:eastAsia="zh-TW"/>
      </w:rPr>
    </w:rPrDefault>
    <w:pPrDefault/>
  </w:docDefaults>
  <w:style w:type="paragraph" w:styleId="Normal" w:default="1">
    <w:name w:val="Normal"/>
    <w:qFormat/>
  </w:style>
  <w:style w:type="table" w:styleId="TableNormal" w:default="1">
    <w:name w:val="Normal Table"/>
    <w:semiHidden/>
    <w:unhideWhenUsed/>
  </w:style>
</w:styles>`;

  const docXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${bodyXml}
    <w:p/>
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="720" w:right="850" w:bottom="720" w:left="850" w:header="450" w:footer="450" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;

  const zipBuf = buildZip([
    { name: '[Content_Types].xml', content: contentTypes },
    { name: '_rels/.rels', content: rels },
    { name: 'word/_rels/document.xml.rels', content: docRels },
    { name: 'word/styles.xml', content: stylesXml },
    { name: 'word/document.xml', content: docXml }
  ]);
  fs.writeFileSync(filePath, zipBuf);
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

// L10 專屬種子，確保與 L7/L8/L9 題序與答案順序完全不同
const VERSIONS = [
  { key: 'A', name: '卷 A', seed: 10513 },
  { key: 'B', name: '卷 B', seed: 10629 },
  { key: 'C', name: '卷 C', seed: 10751 }
];

const generatedFiles = [];

function renderWordQuizRuns(item, mode) {
  const targetSet = new Set(item.targetChars);
  let targetIdx = 0;
  const runs = [];
  for (const ch of item.word) {
    if (targetSet.has(ch) && targetIdx < item.targetZhuyins.length) {
      if (mode === 'zhuyin') {
        runs.push(r('「', { size: 28, color: '0369A1', bold: true }));
        runs.push(r(ch, { size: 28, color: '1E3A8A', bold: true, underline: true }));
        runs.push(r('」', { size: 28, color: '0369A1', bold: true }));
      } else {
        runs.push(r(`(${item.targetZhuyins[targetIdx]})`, { size: 26, color: '0369A1', bold: true }));
      }
      targetIdx++;
    } else {
      runs.push(r(ch, { size: 28, color: '0F172A', bold: false }));
    }
  }
  return runs;
}

// ==========================================
// 1. 詞語二學習單（卷 A 家課 / 卷 B、C 評量 × 學生/教師 = 6 份）
// ==========================================
function generateWords2Worksheets() {
  const w2Count = D.WORDS2_DATA.length;

  for (const v of VERSIONS) {
    for (const isTeacher of [false, true]) {
      const blocks = [];
      const titleA = `國文二上 第十課〈畫的哀傷〉詞語二學習單（${v.name}）-家課${isTeacher ? '【教師紅字解答版】' : '【學生自主練習版】'}`;
      const titleBC = `國文二上 第十課〈畫的哀傷〉詞語二學習單（${v.name}）-評量${isTeacher ? '【教師解答版】' : ''}`;

      if (v.key === 'A') {
        blocks.push(
          buildHeaderBanner(titleA, '詞語總覽（國字附注音、意思與課文例句）'),
          p([r(`說明：請先瀏覽本課 ${w2Count} 組重點詞語的國字注音、意思與例句，特別留意「」標註之目標字字形與讀音。`, { size: 24, color: '475569' })], { before: 80, after: 70 })
        );

        const ovHeader = tr([
          tc(p([r('號', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 6, fill: 'F1F5F9' }),
          tc(p([r('目標詞語', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 28, fill: 'F1F5F9' }),
          tc(p([r('意思', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 30, fill: 'F1F5F9' }),
          tc(p([r('例句', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 36, fill: 'F1F5F9' })
        ], { header: true });

        const ovRows = D.WORDS2_DATA.map((item, idx) => tr([
          tc(p([r(String(idx + 1), { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 6 }),
          tc(p(renderZhuyinWordRuns(item.word, 40, '1E3A8A'), { before: 15, after: 15, line: 280 }), { wPct: 28, pad: { top: 45, bottom: 45, left: 70, right: 70 } }),
          tc(p([r(item.meaning, { size: 24, color: '0F172A' })], { before: 15, after: 15, line: 260 }), { wPct: 30, pad: { top: 45, bottom: 45, left: 70, right: 70 } }),
          tc(p([r(item.quote, { size: 24, color: '334155' })], { before: 15, after: 15, line: 260 }), { wPct: 36, pad: { top: 45, bottom: 45, left: 70, right: 70 } })
        ], { height: 500 }));

        blocks.push(tbl([ovHeader, ...ovRows]));

        blocks.push(
          pageBreak(),
          buildHeaderBanner(titleA, '題型一：重點詞語習寫（請端正寫出詞語各 3 次）'),
          p([r(`說明：請細讀左方 ${w2Count} 組目標詞語的國字與注音，在右方練習格內工整習寫 3 次。`, { size: 24, color: '475569' })], { before: 80, after: 70 })
        );

        const wrHeader = tr([
          tc(p([r('號', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 6, fill: 'F1F5F9' }),
          tc(p([r('目標詞語', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 46, fill: 'F1F5F9' }),
          tc(p([r('習寫 1', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 16, fill: 'F1F5F9' }),
          tc(p([r('習寫 2', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 16, fill: 'F1F5F9' }),
          tc(p([r('習寫 3', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 16, fill: 'F1F5F9' })
        ], { header: true });

        const wrRows = D.WORDS2_DATA.map((item, idx) => {
          const ansCell = isTeacher ? item.word : '';
          return tr([
            tc(p([r(String(idx + 1), { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 6 }),
            tc(p(renderZhuyinWordRuns(item.word, 80, '1E3A8A'), { before: 15, after: 15, line: 480 }), { wPct: 46, pad: { top: 45, bottom: 45, left: 70, right: 70 } }),
            tc(p([r(ansCell, { size: 28, bold: isTeacher, color: isTeacher ? 'DC2626' : '0F172A' })], { align: 'center', before: 15, after: 15 }), { wPct: 16 }),
            tc(p([r(ansCell, { size: 28, bold: isTeacher, color: isTeacher ? 'DC2626' : '0F172A' })], { align: 'center', before: 15, after: 15 }), { wPct: 16 }),
            tc(p([r(ansCell, { size: 28, bold: isTeacher, color: isTeacher ? 'DC2626' : '0F172A' })], { align: 'center', before: 15, after: 15 }), { wPct: 16 })
          ], { height: 1100 });
        });

        blocks.push(tbl([wrHeader, ...wrRows]));
        blocks.push(pageBreak());

        blocks.push(
          buildHeaderBanner(titleA, '詞語注音練習（請依序在右方方格內填入標示字的注音，一格寫一個注音）'),
          p([r(`說明：請看左方詞語中「」標示的目標字，在右方對應方格中「一格填寫一個注音」（共 ${w2Count} 題）。`, { size: 24, color: '475569' })], { before: 70, after: 70 })
        );
      } else {
        blocks.push(
          buildAssessmentHeader(titleBC, '題型二：依題目寫出注音（請寫出目標字的正確讀音）'),
          ...buildEvalResultTable(w2Count),
          ...buildAccuracyTable(w2Count),
          p([r(`說明：請看左方詞語中「」標示的目標字，在右方對應方格中「一格填寫一個注音」（共 ${w2Count} 題）。`, { size: 24, color: '475569' })], { before: 50, after: 50 })
        );
      }

      const zyHeader = tr([
        tc(p([r('題號', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 8, fill: 'F1F5F9' }),
        tc(p([r('題目詞語', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 48, fill: 'F1F5F9' }),
        tc(p([r('第 1 格', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 22, fill: 'F1F5F9' }),
        tc(p([r('第 2 格', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 22, fill: 'F1F5F9' })
      ], { header: true });

      const shuffledZy = seededShuffle(D.WORDS2_DATA, v.seed + 17);
      const zyRows = shuffledZy.map((item, idx) => {
        const boxCells = [];
        for (let g = 0; g < 2; g++) {
          if (g < item.targetZhuyins.length) {
            const ans = isTeacher ? item.targetZhuyins[g] : ' ';
            boxCells.push(tc(
              p([r(ans, { size: 28, bold: isTeacher, color: isTeacher ? 'DC2626' : '0F172A' })], { align: 'center', before: 15, after: 15 }),
              { wPct: 22, boxColor: '334155', pad: { top: 45, bottom: 45, left: 40, right: 40 } }
            ));
          } else {
            boxCells.push(tc(p([r(' ', { size: 24 })], { before: 15, after: 15 }), { wPct: 22, noBorders: true }));
          }
        }
        return tr([
          tc(p([r(String(idx + 1), { size: 24, bold: true, color: '1E3A8A' })], { align: 'center', before: 15, after: 15 }), { wPct: 8 }),
          tc(p(renderWordQuizRuns(item, 'zhuyin'), { before: 15, after: 15, line: 300 }), { wPct: 48, pad: { top: 45, bottom: 45, left: 80, right: 80 } }),
          ...boxCells
        ], { height: 540 });
      });

      blocks.push(tbl([zyHeader, ...zyRows]));
      blocks.push(
        pageBreak(),
        p([r(`【訂正專區 ‧ 錯字強化習寫（共 ${w2Count} 題 ‧ 每詞訂正 3 次）】`, { size: 24, bold: true, color: 'B45309' })], { before: 40, after: 60 }),
        buildWordCorrectionTable(w2Count, 420)
      );

      // 【題型三：寫出國字】
      blocks.push(pageBreak());
      if (v.key === 'A') {
        blocks.push(
          buildHeaderBanner(titleA, '詞語國字練習（請依序在右方方格內填入注音對應的國字，一格寫一個國字）'),
          p([r(`說明：請看左方詞語中的注音提示，在右方對應方格中「一格填寫一個國字」（共 ${w2Count} 題）。`, { size: 24, color: '475569' })], { before: 70, after: 70 })
        );
      } else {
        blocks.push(
          buildAssessmentHeader(titleBC, '題型三：依題目寫出國字（請寫出目標注音的正確國字）'),
          ...buildEvalResultTable(w2Count),
          ...buildAccuracyTable(w2Count),
          p([r(`說明：請看左方詞語中的注音提示，在右方對應方格中「一格填寫一個國字」（共 ${w2Count} 題）。`, { size: 24, color: '475569' })], { before: 50, after: 50 })
        );
      }

      const chHeader = tr([
        tc(p([r('題號', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 8, fill: 'F1F5F9' }),
        tc(p([r('題目詞語', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 52, fill: 'F1F5F9' }),
        tc(p([r('第 1 格', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 20, fill: 'F1F5F9' }),
        tc(p([r('第 2 格', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 20, fill: 'F1F5F9' })
      ], { header: true });

      const shuffledChar = seededShuffle(D.WORDS2_DATA, v.seed + 103);
      const chRows = shuffledChar.map((item, idx) => {
        const boxCells = [];
        for (let g = 0; g < 2; g++) {
          if (g < item.targetChars.length) {
            const ans = isTeacher ? item.targetChars[g] : ' ';
            boxCells.push(tc(
              p([r(ans, { size: 28, bold: isTeacher, color: isTeacher ? 'DC2626' : '0F172A' })], { align: 'center', before: 15, after: 15 }),
              { wPct: 20, boxColor: '334155', pad: { top: 45, bottom: 45, left: 40, right: 40 } }
            ));
          } else {
            boxCells.push(tc(p([r(' ', { size: 24 })], { before: 15, after: 15 }), { wPct: 20, noBorders: true }));
          }
        }
        return tr([
          tc(p([r(String(idx + 1), { size: 24, bold: true, color: '1E3A8A' })], { align: 'center', before: 15, after: 15 }), { wPct: 8 }),
          tc(p(renderWordQuizRuns(item, 'char'), { before: 15, after: 15, line: 300 }), { wPct: 52, pad: { top: 45, bottom: 45, left: 80, right: 80 } }),
          ...boxCells
        ], { height: 540 });
      });

      blocks.push(tbl([chHeader, ...chRows]));
      blocks.push(
        pageBreak(),
        p([r(`【訂正專區 ‧ 錯字強化習寫（共 ${w2Count} 題 ‧ 每詞訂正 3 次）】`, { size: 24, bold: true, color: 'B45309' })], { before: 40, after: 60 }),
        buildWordCorrectionTable(w2Count, 420)
      );

      const fileName = v.key === 'A'
        ? `詞語二_卷A_${isTeacher ? '教師版' : '學生版'}.docx`
        : `115上B3國 L10 詞語2卷${v.key} ${isTeacher ? '教用' : '學用'}.docx`;
      const outPath = path.join(OUT_DIR, fileName);
      writeDocx(outPath, blocks.join('\n'));
      generatedFiles.push(fileName);
    }
  }
}

function getNoteTermDisplayInfo(term) {
  const realChars = [];
  for (let i = 0; i < term.length; i++) {
    const ch = term[i];
    if (!/[「」，、。]/.test(ch)) realChars.push(i);
  }
  if (realChars.length <= 4) {
    return {
      isLong: false,
      answerText: term,
      poolRuns: [r(term, { size: 24, color: '0284C7', bold: true })]
    };
  }
  const splitIdx = realChars[3] + 1;
  const head = term.slice(0, splitIdx);
  const tail = term.slice(splitIdx);
  return {
    isLong: true,
    answerText: `${head}……`,
    poolRuns: [
      r(head, { size: 24, color: '1E3A8A', bold: true, underline: true }),
      r(tail, { size: 24, color: '64748B', bold: false })
    ]
  };
}

// ==========================================
// 2. 解釋學習單（卷 A 家課 / 卷 B、C 評量 × 學生/教師 = 6 份）
// ==========================================
function generateNotesWorksheets() {
  const nCount = D.NOTES_DATA.length;          // 6
  const mcqCount = D.NOTES_CHOICE_DATA.length; // 10

  for (const v of VERSIONS) {
    for (const isTeacher of [false, true]) {
      const modeText = isTeacher ? '【教師解答版】' : '';
      const roleSuffix = v.key === 'A' ? '-家課' : '-評量';
      const title = `國文二上 第十課〈畫的哀傷〉解釋學習單（${v.name}）${roleSuffix}${modeText}`;
      const blocks = [];

      blocks.push(
        buildAssessmentHeader(title, `題型一：詞與解釋配合題（全課 ${nCount} 則正式注釋・請直接寫出詞語）`),
        ...buildEvalResultTable(nCount),
        ...buildAccuracyTable(nCount),
        p([r('說明：請細讀下方課本標準釋義，從【詞語參考庫】中找出正確詞語直接填寫在欄位中（不寫代號）。', { size: 24, color: '475569' })], { before: 50, after: 50 })
      );

      const poolRuns = [r('【詞語參考庫】\n', { size: 24, bold: true, color: '0369A1' })];
      D.NOTES_DATA.forEach((n, idx) => {
        const info = getNoteTermDisplayInfo(n.term);
        poolRuns.push(...info.poolRuns);
        if (idx < D.NOTES_DATA.length - 1) {
          poolRuns.push(r((idx + 1) % 3 === 0 ? '\n' : '　｜　', { size: 24, color: '94A3B8' }));
        }
      });
      blocks.push(p(poolRuns, { before: 40, after: 80, line: 320, shading: 'F0F9FF', borderBox: '7DD3FC' }));

      const shuffledNotes = seededShuffle(D.NOTES_DATA, v.seed + 41);
      const mHeader = tr([
        tc(p([r('題號', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 7, fill: 'F1F5F9' }),
        tc(p([r('寫出詞語', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 33, fill: 'F1F5F9' }),
        tc(p([r('課本正式注釋釋義內容', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 60, fill: 'F1F5F9' })
      ], { header: true });

      const mRows = shuffledNotes.map((n, idx) => {
        const info = getNoteTermDisplayInfo(n.term);
        return tr([
          tc(p([r(String(idx + 1), { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 7 }),
          tc(p([r(isTeacher ? info.answerText : ' ', { size: 24, bold: isTeacher, color: isTeacher ? 'DC2626' : '0F172A' })], { align: 'center', before: 15, after: 15 }), { wPct: 33, pad: { top: 45, bottom: 45, left: 70, right: 70 } }),
          tc(p([r(n.def, { size: 24, color: '0F172A' })], { before: 15, after: 15, line: 280 }), { wPct: 60, pad: { top: 45, bottom: 45, left: 80, right: 80 } })
        ], { height: 540 });
      });

      blocks.push(tbl([mHeader, ...mRows]));

      blocks.push(
        pageBreak(),
        p([r(`【題型一訂正專區（共 ${nCount} 題 ‧ 每題解釋訂正 1 次）】`, { size: 24, bold: true, color: 'B45309' })], { before: 40, after: 60 }),
        buildExplainCorrectionTable(nCount, 460)
      );

      // 【題型二】課本注釋文意單選測驗（10 題，各課獨立隨機洗牌）
      blocks.push(
        pageBreak(),
        buildAssessmentHeader(title, `題型二：課本注釋文意單選測驗（共 ${mcqCount} 題標準單選）`),
        ...buildEvalResultTable(mcqCount),
        ...buildAccuracyTable(mcqCount),
        p([r('說明：請細讀各題題幹描述，並在括弧中填入最正確的選項代號 (A、B、C 或 D)。', { size: 24, color: '475569' })], { before: 50, after: 50 })
      );

      const shuffledMcq = seededShuffle(D.NOTES_CHOICE_DATA, v.seed + 193);
      const optLetters = ['A', 'B', 'C', 'D'];
      shuffledMcq.forEach((q, idx) => {
        const shuffledQ = shuffleMcqItem(q, v.seed + 193 + idx * 29);
        blocks.push(
          p([
            r('（ ', { size: 26 }),
            r(isTeacher ? optLetters[shuffledQ.ans] : '　', { size: 26, bold: isTeacher, color: isTeacher ? 'DC2626' : '0F172A' }),
            r(' ） ', { size: 26 }),
            r(`${idx + 1}. ${shuffledQ.stem}`, { size: 26, bold: true })
          ], { before: 50, after: 20, line: 300 }),
          p([
            r(`　　(A) ${shuffledQ.options[0]}　　(B) ${shuffledQ.options[1]}\n　　(C) ${shuffledQ.options[2]}　　(D) ${shuffledQ.options[3]}`, { size: 24, color: '334155' })
          ], { before: 10, after: 60, line: 290 })
        );
      });

      blocks.push(
        pageBreak(),
        p([r(`【題型二訂正專區（共 ${mcqCount} 題 ‧ 每題解釋訂正 1 次）】`, { size: 24, bold: true, color: 'B45309' })], { before: 40, after: 60 }),
        buildExplainCorrectionTable(mcqCount, 460)
      );

      const fileName = v.key === 'A'
        ? `解釋_卷A_${isTeacher ? '教師版' : '學生版'}.docx`
        : `115上B3國L10解釋卷${v.key} ${isTeacher ? '教用' : '學用'}.docx`;
      const outPath = path.join(OUT_DIR, fileName);
      writeDocx(outPath, blocks.join('\n'));
      generatedFiles.push(fileName);
    }
  }
}

generateWords2Worksheets();
generateNotesWorksheets();

console.log(`✅ Successfully generated ${generatedFiles.length} genuine OOXML .docx worksheets in:\n   ${OUT_DIR}`);
generatedFiles.forEach(f => {
  const sz = fs.statSync(path.join(OUT_DIR, f)).size;
  console.log(`   - ${f} (${sz} bytes)`);
});
