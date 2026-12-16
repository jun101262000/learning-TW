// generate_l8_words1_docx.cjs
// 嚴格參照 L7《詞語一_卷A》格式，嵌入 7 張生活情境實物圖片，並加入「短句練習與簡化課文念讀練習」單元
// 產出 L8〈找尋失落的水源〉詞語一_卷A_學生版.docx 與 詞語一_卷A_教師版.docx
'use strict';

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const D = require('./l8_data.cjs');

const OUT_DIR = path.resolve(__dirname, '..', '學習單', 'Word檔');
const THUMB_DIR = path.resolve(__dirname, 'w1_thumbs');
const RAW_IMG_DIR = path.resolve(__dirname, '..', 'assets', 'images', '詞語一');
fs.mkdirSync(OUT_DIR, { recursive: true });

// ==========================================
// Minimal Standards-Compliant ZIP Writer (CRC32 + Deflate / Store)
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

  for (const { name, content, store } of entries) {
    const nameBuf = Buffer.from(name, 'utf8');
    const dataBuf = Buffer.isBuffer(content) ? content : Buffer.from(content, 'utf8');
    const method = store ? 0 : 8;
    const payload = store ? dataBuf : zlib.deflateRawSync(dataBuf);
    const crc = crc32(dataBuf);

    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0);
    lh.writeUInt16LE(20, 4);
    lh.writeUInt16LE(0x0800, 6);
    lh.writeUInt16LE(method, 8);
    lh.writeUInt16LE(0, 10);
    lh.writeUInt16LE(0, 12);
    lh.writeUInt32LE(crc, 14);
    lh.writeUInt32LE(payload.length, 18);
    lh.writeUInt32LE(dataBuf.length, 22);
    lh.writeUInt16LE(nameBuf.length, 26);
    lh.writeUInt16LE(0, 28);

    localParts.push(lh, nameBuf, payload);

    const ch = Buffer.alloc(46);
    ch.writeUInt32LE(0x02014b50, 0);
    ch.writeUInt16LE(20, 4);
    ch.writeUInt16LE(20, 6);
    ch.writeUInt16LE(0x0800, 8);
    ch.writeUInt16LE(method, 10);
    ch.writeUInt16LE(0, 12);
    ch.writeUInt16LE(0, 14);
    ch.writeUInt32LE(crc, 16);
    ch.writeUInt32LE(payload.length, 20);
    ch.writeUInt32LE(dataBuf.length, 24);
    ch.writeUInt16LE(nameBuf.length, 28);
    ch.writeUInt16LE(0, 30);
    ch.writeUInt16LE(0, 32);
    ch.writeUInt16LE(0, 34);
    ch.writeUInt16LE(0, 36);
    ch.writeUInt32LE(0, 38);
    ch.writeUInt32LE(offset, 42);

    centralParts.push(ch, nameBuf);
    offset += lh.length + nameBuf.length + payload.length;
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
// ECMA-376 OOXML Helpers (最小字級 >= 12pt)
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
  const size = Math.max(24, opts.size || 24); // 最小 12pt (w:sz 24)
  const color = opts.color || '0F172A';
  const bold = opts.bold ? '<w:b/><w:bCs/>' : '';
  const underline = opts.underline ? '<w:u w:val="single"/>' : '';
  const font = opts.font || '標楷體';
  const hAnsi = opts.hAnsi || font;
  const cs = opts.cs || font;
  const hint = opts.hintEastAsia ? ' w:hint="eastAsia"' : '';
  const parts = String(text).split('\n');
  const content = parts
    .map((part, i) => (i > 0 ? '<w:br/>' : '') + `<w:t xml:space="preserve">${xmlEsc(part)}</w:t>`)
    .join('');
  return `<w:r><w:rPr><w:rFonts w:ascii="${font}" w:eastAsia="${font}" w:hAnsi="${hAnsi}" w:cs="${cs}"${hint}/>${bold}<w:color w:val="${color}"/><w:sz w:val="${size}"/><w:szCs w:val="${size}"/>${underline}</w:rPr>${content}</w:r>`;
}

// 將句中中文字以王漢宗中楷體注音渲染，標點符號維持標楷體
function renderMixedZhuyinRuns(text, sizeHalfPt = 36, colorHex = '0F172A') {
  return Array.from(text).map(ch => {
    if (/[，。！？、：「」『』（）\s]/.test(ch)) {
      return r(ch, { size: sizeHalfPt, color: colorHex, font: '標楷體' });
    }
    return r(ch, {
      size: sizeHalfPt,
      color: colorHex,
      font: '王漢宗中楷體注音',
      hAnsi: '標楷體',
      cs: '標楷體',
      hintEastAsia: true
    });
  });
}

function p(runs, opts = {}) {
  const align = opts.align ? `<w:jc w:val="${opts.align}"/>` : '';
  const before = opts.before !== undefined ? opts.before : 30;
  const after = opts.after !== undefined ? opts.after : 30;
  const line = opts.line || 300;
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
  const bdr = opts.headerBorders
    ? `<w:tcBorders><w:top w:val="single" w:sz="12" w:space="0" w:color="334155"/><w:left w:val="none" w:sz="0" w:space="0" w:color="auto"/><w:bottom w:val="single" w:sz="12" w:space="0" w:color="334155"/><w:right w:val="none" w:sz="0" w:space="0" w:color="auto"/></w:tcBorders>`
    : `<w:tcBorders><w:top w:val="single" w:sz="6" w:space="0" w:color="94A3B8"/><w:left w:val="single" w:sz="6" w:space="0" w:color="94A3B8"/><w:bottom w:val="single" w:sz="6" w:space="0" w:color="94A3B8"/><w:right w:val="single" w:sz="6" w:space="0" w:color="94A3B8"/></w:tcBorders>`;
  const pad = opts.pad || { top: 45, bottom: 45, left: 80, right: 80 };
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
  const TABLE_DXA = 10466;
  const pcts = rows[0] && rows[0].colPcts && rows[0].colPcts.length > 0 ? rows[0].colPcts : [100];
  const gridCols = pcts.map(pct => `<w:gridCol w:w="${Math.max(100, Math.round((pct / 100) * TABLE_DXA))}"/>`).join('');
  return `<w:tbl><w:tblPr><w:tblW w:w="5000" w:type="pct"/><w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>${gridCols}</w:tblGrid>${rows.map(rObj => rObj.xml).join('')}</w:tbl>`;
}

let globalDocPrId = 1;
function makeDrawingRun(rId, cx, cy, label) {
  const id = globalDocPrId++;
  const name = xmlEsc(`Picture ${id} ${label}`);
  return `<w:r><w:rPr><w:noProof/></w:rPr><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:effectExtent l="0" t="0" r="0" b="0"/><wp:docPr id="${id}" name="${name}"/><wp:cNvGraphicFramePr><a:graphicFrameLocks xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="${id}" name="${name}"/><pic:cNvPicPr><a:picLocks noChangeAspect="1" noChangeArrowheads="1"/></pic:cNvPicPr></pic:nvPicPr><pic:blipFill><a:blip r:embed="${rId}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;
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

function buildHeader(title, subTitle) {
  const cellContent = [
    p([r(title, { size: 28, bold: true, color: '1E3A8A' })], { before: 15, after: 20, line: 270 }),
    p([r(subTitle, { size: 24, bold: true, color: '0369A1' })], { before: 10, after: 20, line: 260 }),
    p([r('國文科 國二上 第八課〈找尋失落的水源〉 ｜ 班級：______ 座號：______ 姓名：__________ 得分：______', { size: 24, bold: true, color: '475569' })], { before: 10, after: 15, line: 260 })
  ].join('');
  return tbl([tr([tc(cellContent, { wPct: 100, headerBorders: true, fill: 'F8FAFC', pad: { top: 65, bottom: 65, left: 100, right: 100 } })])]);
}

function buildCorrectionTable(rowCount = 7) {
  const header = tr([
    tc(p([r('錯字／弱點詞', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 28, fill: 'F1F5F9' }),
    tc(p([r('訂正習寫 1', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 24, fill: 'F1F5F9' }),
    tc(p([r('訂正習寫 2', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 24, fill: 'F1F5F9' }),
    tc(p([r('訂正習寫 3', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 24, fill: 'F1F5F9' })
  ], { header: true });

  const rows = [];
  for (let i = 0; i < rowCount; i++) {
    rows.push(tr([
      tc(p([r(`${i + 1}. `, { size: 24 })], { before: 15, after: 15 }), { wPct: 28 }),
      tc(p([r(' ', { size: 24 })], { before: 15, after: 15 }), { wPct: 24 }),
      tc(p([r(' ', { size: 24 })], { before: 15, after: 15 }), { wPct: 24 }),
      tc(p([r(' ', { size: 24 })], { before: 15, after: 15 }), { wPct: 24 })
    ], { height: 420 }));
  }
  return tbl([header, ...rows]);
}

function buildWordBankParagraphs(wordsList, fontType) {
  const codes = ['(A)', '(B)', '(C)', '(D)', '(E)', '(F)', '(G)'];
  const buildLine = (slice, startIdx) => {
    const runs = [];
    slice.forEach((item, idx) => {
      const code = codes[startIdx + idx];
      if (idx > 0) runs.push(r('   ', { size: 28 }));
      if (fontType === 'blank') {
        runs.push(r(`${code} `, { size: 28, bold: true, color: '0F172A' }));
        runs.push(r(item.word, { size: 44, font: '書法空白加框（注音一）', hAnsi: '標楷體', cs: '標楷體', hintEastAsia: true, color: '0F172A' }));
      } else {
        runs.push(r(`${code} `, { size: 28, bold: true, color: '0F172A' }));
        runs.push(r(item.word, { size: 28, font: '王漢宗中楷體注音', hAnsi: '標楷體', cs: '標楷體', hintEastAsia: true, color: '0F172A' }));
      }
    });
    return p(runs, { before: 30, after: 30, line: fontType === 'blank' ? 420 : 320 });
  };
  return [
    buildLine(wordsList.slice(0, 6), 0),
    buildLine(wordsList.slice(6), 6)
  ];
}

// 解析 JPEG SOF 取得寬高（供無 meta.json 時直接讀取原圖用）
function parseJpegDimensions(buf) {
  let pos = 2;
  while (pos < buf.length - 8) {
    if (buf[pos] !== 0xff) { pos++; continue; }
    const marker = buf[pos + 1];
    if (marker >= 0xc0 && marker <= 0xc3) {
      const h = buf.readUInt16BE(pos + 5);
      const w = buf.readUInt16BE(pos + 7);
      return { thumbW: w, thumbH: h };
    }
    const len = buf.readUInt16BE(pos + 2);
    pos += 2 + len;
  }
  return { thumbW: 600, thumbH: 600 };
}

// ==========================================
// 讀取 7 張縮圖（若無則自動回退至原圖）並建立 rId 對照
// ==========================================
const metaPath = path.join(THUMB_DIR, 'meta.json');
const thumbMeta = fs.existsSync(metaPath)
  ? JSON.parse(fs.readFileSync(metaPath, 'utf8').replace(/^\uFEFF/, ''))
  : [];

const imageEntries = [];
const wordToMedia = {};
D.WORDS1_DATA.forEach((w, idx) => {
  const thumbFile = path.join(THUMB_DIR, `${w.word}.jpeg`);
  const rawFile = path.join(RAW_IMG_DIR, `${w.word}.jpg`);
  const useThumb = fs.existsSync(thumbFile);
  const buf = fs.readFileSync(useThumb ? thumbFile : rawFile);
  const m = (useThumb && thumbMeta.find(x => x.word === w.word)) || parseJpegDimensions(buf);
  const maxEmu = 1650000; // ~4.6 cm，兼顧 7 列緊湊排版與大圖清晰度
  let cx = maxEmu, cy = maxEmu;
  if (m.thumbW >= m.thumbH) {
    cy = Math.round(maxEmu * m.thumbH / m.thumbW);
  } else {
    cx = Math.round(maxEmu * m.thumbW / m.thumbH);
  }
  const rId = `rId${idx + 2}`; // rId1 = styles.xml
  const fileName = `media/image${idx + 1}.jpeg`;
  imageEntries.push({ rId, fileName, buf });
  wordToMedia[w.word] = { rId, cx, cy };
});

function buildWords1Docx(isTeacher) {
  globalDocPrId = 1;
  const modeSuffix = isTeacher ? '【教師解答版】' : '';
  const blocks = [];
  const wCount = D.WORDS1_DATA.length; // 7

  // ==========================================
  // 單元 1：卷 A 題型一 生字精熟習寫（3次）＋ 4欄7列訂正表（嵌入生活情境照片）
  // ==========================================
  blocks.push(
    buildHeader(
      `國文二上 第八課〈找尋失落的水源〉詞語一學習單（卷 A）-家課HW${modeSuffix}`,
      '題型一：生字精熟習寫（請依字形筆畫端正習寫3次）'
    ),
    p([r('說明：請仔細觀察每個生字的圖片、筆畫與注音，在右方練習格內各工整習寫 3 次；如有錯字，請於頁面下方訂正表加強熟練。', { size: 24, color: '475569' })], { before: 40, after: 40 })
  );

  const u1Header = tr([
    tc(p([r('編號', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 7, fill: 'F1F5F9' }),
    tc(p([r('圖片', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 34, fill: 'F1F5F9' }),
    tc(p([r('目標生字／注音', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 19, fill: 'F1F5F9' }),
    tc(p([r('習寫 1', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 13.3, fill: 'F1F5F9' }),
    tc(p([r('習寫 2', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 13.3, fill: 'F1F5F9' }),
    tc(p([r('習寫 3', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 13.4, fill: 'F1F5F9' })
  ], { header: true });

  const u1Order = seededShuffle(D.WORDS1_DATA, 8101);
  const u1Rows = u1Order.map((item, idx) => {
    const med = wordToMedia[item.word];
    const ansWord = isTeacher ? item.word : '';
    return tr([
      tc(p([r(String(idx + 1), { size: 24, bold: true })], { align: 'center', before: 10, after: 10 }), { wPct: 7 }),
      tc(p([makeDrawingRun(med.rId, med.cx, med.cy, item.word)], { align: 'center', before: 20, after: 20 }), { wPct: 34, pad: { top: 30, bottom: 30, left: 40, right: 40 } }),
      tc(p([r(item.word, { size: 80, font: '王漢宗中楷體注音', hAnsi: '標楷體', cs: '標楷體', hintEastAsia: true, color: '1E3A8A' })], { align: 'center', before: 10, after: 10, line: 480 }), { wPct: 19, pad: { top: 20, bottom: 20, left: 40, right: 40 } }),
      tc(p([r(ansWord, { size: 28, bold: isTeacher, color: isTeacher ? 'DC2626' : '0F172A' })], { align: 'center', before: 10, after: 10 }), { wPct: 13.3 }),
      tc(p([r(ansWord, { size: 28, bold: isTeacher, color: isTeacher ? 'DC2626' : '0F172A' })], { align: 'center', before: 10, after: 10 }), { wPct: 13.3 }),
      tc(p([r(ansWord, { size: 28, bold: isTeacher, color: isTeacher ? 'DC2626' : '0F172A' })], { align: 'center', before: 10, after: 10 }), { wPct: 13.4 })
    ], { height: 1820 });
  });

  blocks.push(tbl([u1Header, ...u1Rows]));
  blocks.push(
    p([r(`★ 錯字弱點複習自我訂正區（4欄${wCount}列自主檢視）`, { size: 24, bold: true, color: 'B45309' })], { before: 80, after: 40 }),
    buildCorrectionTable(wCount)
  );

  // ==========================================
  // 單元 2（詞語一卷 A 專屬）：短句練習與簡化課文念讀區
  // ==========================================
  blocks.push(
    pageBreak(),
    buildHeader(
      `國文二上 第八課〈找尋失落的水源〉詞語一學習單（卷 A）-家課HW${modeSuffix}`,
      '念讀練習：短句練習與簡化課文（請大聲朗讀 3 次並打勾）'
    ),
    p([r('說明：請指著文字逐字大聲念讀，每完成一次朗讀就在後方空格打勾（✓）！', { size: 24, color: '475569' })], { before: 50, after: 50 }),
    p([r('【一、短句念讀練習】', { size: 28, bold: true, color: '065F46' })], { before: 40, after: 30 })
  );

  const phraseHeader = tr([
    tc(p([r('題號', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 9, fill: 'ECFDF5' }),
    tc(p([r('短句念讀內容（附注音）', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 61, fill: 'ECFDF5' }),
    tc(p([r('念讀 3 次打卡', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 30, fill: 'ECFDF5' })
  ], { header: true });

  const phraseRows = D.WORDS1_READING.shortPhrases.map((phrase, idx) => tr([
    tc(p([r(String(idx + 1), { size: 26, bold: true, color: '065F46' })], { align: 'center', before: 15, after: 15 }), { wPct: 9 }),
    tc(p(renderMixedZhuyinRuns(phrase, 44, '0F172A'), { before: 20, after: 20, line: 380 }), { wPct: 61, pad: { top: 45, bottom: 45, left: 90, right: 90 } }),
    tc(p([r('□ 第1次  □ 第2次\n□ 第3次', { size: 24, color: '334155' })], { align: 'center', before: 15, after: 15, line: 280 }), { wPct: 30 })
  ], { height: 760 }));

  blocks.push(tbl([phraseHeader, ...phraseRows]));

  blocks.push(
    p([r('【二、簡化課文念讀練習（共 4 段）】', { size: 28, bold: true, color: '0369A1' })], { before: 120, after: 40 })
  );

  const simHeader = tr([
    tc(p([r('段落', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 12, fill: 'EFF6FF' }),
    tc(p([r('簡化課文內容', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 62, fill: 'EFF6FF' }),
    tc(p([r('念讀 3 次打卡', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 26, fill: 'EFF6FF' })
  ], { header: true });

  const simRows = D.WORDS1_READING.simplifiedParagraphs.map(sp => tr([
    tc(p([r(`第 ${sp.id} 段`, { size: 24, bold: true, color: '0369A1' })], { align: 'center', before: 15, after: 15 }), { wPct: 12 }),
    tc(p([r(sp.text, { size: 28, color: '0F172A' })], { before: 20, after: 20, line: 360 }), { wPct: 62, pad: { top: 60, bottom: 60, left: 90, right: 90 } }),
    tc(p([r('□ 第1次\n□ 第2次\n□ 第3次', { size: 24, color: '334155' })], { align: 'center', before: 15, after: 15, line: 280 }), { wPct: 26 })
  ], { height: 900 }));

  blocks.push(tbl([simHeader, ...simRows]));

  // ==========================================
  // 輔助函式：卷 A（家課）與卷 B/C（評量）看圖填字頁面
  // ==========================================
  function addPictureQuizSection(unitTitle, subTitle, wordBankMode, orderList, isPart3BlankHeader) {
    blocks.push(
      pageBreak(),
      buildHeader(unitTitle, subTitle),
      p([r('說明：看圖填入生字', { size: 24, color: '475569' })], { before: 30, after: 20 }),
      ...buildWordBankParagraphs(D.WORDS1_DATA, wordBankMode)
    );

    const qHeader = tr([
      tc(p([r('編號', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 7, fill: 'F1F5F9' }),
      tc(p([r('圖片', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 34, fill: 'F1F5F9' }),
      tc(p([r(isPart3BlankHeader ? ' ' : '生字', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 19, fill: 'F1F5F9' }),
      tc(p([r(isPart3BlankHeader ? ' ' : '訂正1', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 13.3, fill: 'F1F5F9' }),
      tc(p([r(isPart3BlankHeader ? ' ' : '訂正2', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 13.3, fill: 'F1F5F9' }),
      tc(p([r(isPart3BlankHeader ? ' ' : '訂正3', { size: 24, bold: true })], { align: 'center', before: 15, after: 15 }), { wPct: 13.4, fill: 'F1F5F9' })
    ], { header: true });

    const qRows = orderList.map((item, idx) => {
      const med = wordToMedia[item.word];
      const ansWord = isTeacher ? item.word : '';
      return tr([
        tc(p([r(String(idx + 1), { size: 24, bold: true })], { align: 'center', before: 10, after: 10 }), { wPct: 7 }),
        tc(p([makeDrawingRun(med.rId, med.cx, med.cy, item.word)], { align: 'center', before: 20, after: 20 }), { wPct: 34, pad: { top: 30, bottom: 30, left: 40, right: 40 } }),
        tc(p([r(ansWord, { size: 28, bold: isTeacher, color: isTeacher ? 'DC2626' : '0F172A' })], { align: 'center', before: 10, after: 10 }), { wPct: 19 }),
        tc(p([r(' ', { size: 24 })], { align: 'center', before: 10, after: 10 }), { wPct: 13.3 }),
        tc(p([r(' ', { size: 24 })], { align: 'center', before: 10, after: 10 }), { wPct: 13.3 }),
        tc(p([r(' ', { size: 24 })], { align: 'center', before: 10, after: 10 }), { wPct: 13.4 })
      ], { height: 1820 });
    });

    blocks.push(tbl([qHeader, ...qRows]));
  }

  const orderA = seededShuffle(D.WORDS1_DATA, 8203);
  const orderB = seededShuffle(D.WORDS1_DATA, 8311);
  const orderC = seededShuffle(D.WORDS1_DATA, 8427);

  // 卷 A - 家課 HW（題型二 + 題型三）
  addPictureQuizSection(
    `國文二上 第八課〈找尋失落的水源〉詞語一學習單（卷 A）-家課HW${modeSuffix}`,
    '題型二：生字精熟習寫（請依字形筆畫端正習寫1次，有錯再訂正）',
    'zhuyin',
    orderA,
    false
  );
  addPictureQuizSection(
    `國文二上 第八課〈找尋失落的水源〉詞語一學習單（卷 A）-家課HW${modeSuffix}`,
    '題型三：生字精熟習寫（請依字形筆畫端正習寫1次，有錯再訂正）',
    'blank',
    orderA,
    true
  );

  // 卷 B - 評量（題型二 + 題型三）
  addPictureQuizSection(
    `國文二上 第八課〈找尋失落的水源〉詞語一學習單（卷 B）-評量${modeSuffix}`,
    '題型二：生字精熟習寫（請依字形筆畫端正習寫1次，有錯再訂正）',
    'zhuyin',
    orderB,
    false
  );
  addPictureQuizSection(
    `國文二上 第八課〈找尋失落的水源〉詞語一學習單（卷 B）-評量${modeSuffix}`,
    '題型三：生字精熟習寫（請依字形筆畫端正習寫1次，有錯再訂正）',
    'blank',
    orderB,
    true
  );

  // 卷 C - 評量（題型二 + 題型三）
  addPictureQuizSection(
    `國文二上 第八課〈找尋失落的水源〉詞語一學習單（卷 C）-評量${modeSuffix}`,
    '題型二：生字精熟習寫（請依字形筆畫端正習寫1次，有錯再訂正）',
    'zhuyin',
    orderC,
    false
  );
  addPictureQuizSection(
    `國文二上 第八課〈找尋失落的水源〉詞語一學習單（卷 C）-評量${modeSuffix}`,
    '題型三：生字精熟習寫（請依字形筆畫端正習寫1次，有錯再訂正）',
    'blank',
    orderC,
    true
  );

  // ==========================================
  // 組裝完整 OOXML Package（含 7 張 JPEG 圖資）
  // ==========================================
  const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="jpeg" ContentType="image/jpeg"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`;

  const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

  const imgRelLines = imageEntries.map(im =>
    `  <Relationship Id="${im.rId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="${im.fileName}"/>`
  ).join('\n');

  const docRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
${imgRelLines}
</Relationships>`;

  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="標楷體" w:eastAsia="標楷體" w:hAnsi="標楷體" w:cs="標楷體"/>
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
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
  <w:body>
    ${blocks.join('\n')}
    <w:p/>
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="720" w:right="720" w:bottom="720" w:left="720" w:header="450" w:footer="450" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;

  const zipEntries = [
    { name: '[Content_Types].xml', content: contentTypes },
    { name: '_rels/.rels', content: rels },
    { name: 'word/_rels/document.xml.rels', content: docRels },
    { name: 'word/styles.xml', content: stylesXml },
    { name: 'word/document.xml', content: docXml },
    ...imageEntries.map(im => ({ name: `word/${im.fileName}`, content: im.buf, store: true }))
  ];

  const fileName = `詞語一_卷A_${isTeacher ? '教師版' : '學生版'}.docx`;
  const outPath = path.join(OUT_DIR, fileName);
  fs.writeFileSync(outPath, buildZip(zipEntries));
  console.log(`✅ Generated ${fileName} (${fs.statSync(outPath).size} bytes)`);
}

buildWords1Docx(false);
buildWords1Docx(true);
