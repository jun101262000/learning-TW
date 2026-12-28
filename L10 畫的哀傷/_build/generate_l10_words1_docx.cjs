// generate_l10_words1_docx.cjs
// 產出 L10〈畫的哀傷〉多元題型 詞語一_卷A_學生版_題組題.docx 與 詞語一_卷A_教師版_題組題.docx
'use strict';

const path = require('path');
const { generateWords1Worksheets } = require('../../words1_multitype_docx.cjs');
const D = require('./l10_data.cjs');

generateWords1Worksheets({
  data: D,
  gradeLabel: '國文科 國二上 第十課〈畫的哀傷〉',
  lessonTitle: '國文二上 第十課〈畫的哀傷〉',
  filePrefix: '115上B3國L10詞語一 題組題',
  outDir: path.resolve(__dirname, '..', '學習單', 'Word檔'),
  assetsImgDir: path.resolve(__dirname, '..', 'assets', 'images', '詞語一'),
  seedBase: 10100
});
