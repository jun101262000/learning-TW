// build_l8_ebook.cjs
// 依據 115 國文電子書最新規範（v2.1 + 2026/12 定案版）組裝 L8 亞榮隆‧撒可努〈找尋失落的水源〉完整互動電子書
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const D = require('./l8_data.cjs');

const ROOT = path.resolve(__dirname, '..', '..');
const L7_HTML_PATH = path.join(ROOT, 'L7 張釋之執法', 'index.html');
const L8_DIR = path.join(ROOT, 'L8 找尋失落的水源');
const L8_HTML_PATH = path.join(L8_DIR, 'index.html');

console.log('📖 Reading L7 battle-tested engine template from:', L7_HTML_PATH);
const l7 = fs.readFileSync(L7_HTML_PATH, 'utf8');

function escAttr(s) {
  return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// ==========================================
// 1. HEAD + CSS + TOP BAR + NAV + MODALS
// ==========================================
const studyStart = l7.indexOf('<section class="tab-pane active" id="tab-study">');
const readingHEnd = l7.indexOf('</section>', l7.indexOf('<section class="tab-pane" id="tab-reading-h">')) + '</section>'.length;
const scriptTagStart = l7.indexOf('<script>');

if (studyStart === -1 || readingHEnd === -1 || scriptTagStart === -1) {
  throw new Error('Failed to locate structural anchors in L7 index.html');
}

let headAndChrome = l7.slice(0, studyStart);
let modalsHtml = l7.slice(readingHEnd, scriptTagStart);

headAndChrome = headAndChrome
  .replace(/<title>[\s\S]*?<\/title>/, '<title>🌊 國文二上 第8課 亞榮隆‧撒可努〈找尋失落的水源〉數位適性教材系統</title>')
  .replace(/<span class="site-title">[\s\S]*?<\/span>/, '<span class="site-title">🌊 第8課 亞榮隆‧撒可努〈找尋失落的水源〉</span>');

modalsHtml = modalsHtml.replace(
  '例：第七課〈張釋之執法〉課文研讀與詞語二練習',
  '例：第八課〈找尋失落的水源〉課文研讀與詞語二練習'
);

// ==========================================
// 2. BUILD ALL 9 SECTIONS FOR L8
// ==========================================

// --- TAB 1: 課文研讀（10 段原文＋段旨＋3次念讀碼錶＋15題活化教學引導提問） ---
const paraCardsHtml = D.PARAGRAPHS.map(p => {
  const safeSpeakOrig = escAttr(p.text);
  const safeSpeakSummary = escAttr(p.summary);
  const qHtml = (p.questions || []).map(q => `
    <div style="background:#fff; border:1.5px solid #e2e8f0; border-radius:10px; padding:12px 16px; margin-bottom:10px;">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;">
        <div style="font-size:16pt; font-weight:bold; color:#0f172a; line-height:1.6; flex:1;">
          <span style="background:#e0f2fe; color:#0369a1; font-size:12.5pt; padding:2px 8px; border-radius:6px; margin-right:6px;">${q.type}</span>
          Q${q.num}. ${q.q}
        </div>
        <button type="button" class="tool-btn" onclick="toggleGuideAns('guideAns_${q.num}')" style="font-size:13pt; padding:4px 10px; background:#fef3c7; color:#92400e; border-color:#fde047;">👁️ 參考答案</button>
      </div>
      <div id="guideAns_${q.num}" style="display:none; margin-top:10px; padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:0 8px 8px 0; font-size:15.5pt; color:#166534; line-height:1.7; white-space:pre-line;">${q.a}</div>
    </div>
  `).join('');

  const qBtnHtml = (p.questions && p.questions.length > 0)
    ? `<button type="button" class="action-btn tool-btn" onclick="toggleParaSummary('Q${p.id}')" style="background:#fef3c7; color:#92400e; border-color:#fde047;">❓ 段落提問 (${p.questions.length})</button>`
    : '';

  return `
    <article class="para-card" id="paraCard${p.id}" style="background:#ffffff; border:2px solid #cbd5e1; border-radius:14px; padding:20px; margin-bottom:24px; box-shadow:0 3px 10px rgba(0,0,0,0.03);">
      <div class="para-header" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px; border-bottom:1.5px dashed #e2e8f0; padding-bottom:10px;">
        <span class="para-badge" style="background:#0284c7; color:#fff; font-size:14pt; font-weight:bold; padding:4px 14px; border-radius:20px;">
          ${p.badge}
        </span>
        <div class="para-actions" style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="action-btn speech-btn tool-btn" onclick="speakText('${safeSpeakOrig}')">🔊 朗讀本段</button>
          <button type="button" class="action-btn tool-btn" onclick="speakText('${safeSpeakSummary}')">🗣️ 朗讀段旨</button>
          <button type="button" class="action-btn tool-btn" onclick="toggleParaSummary(${p.id})" style="background:#e0f2fe; color:#0369a1; border-color:#7dd3fc;">💡 段落大意</button>
          ${qBtnHtml}
        </div>
      </div>

      <div class="para-text" style="font-size:20pt; line-height:2.0; color:#0f172a; margin-bottom:16px; letter-spacing:0.5px;">
        ${p.text}
      </div>

      <div id="paraSummary${p.id}" style="display:none; background:#f0f9ff; border-left:5px solid #0284c7; padding:14px 18px; border-radius:0 10px 10px 0; margin-bottom:16px;">
        <div style="font-size:15pt; font-weight:bold; color:#0369a1; margin-bottom:6px;">📘 段落大意與核心主旨</div>
        <div style="font-size:17.5pt; line-height:1.85; color:#1e293b;">${p.summary}</div>
      </div>

      ${(p.questions && p.questions.length > 0) ? `
      <div id="paraSummaryQ${p.id}" style="display:none; background:#fffbeb; border-left:5px solid #f59e0b; padding:14px 18px; border-radius:0 10px 10px 0; margin-bottom:16px;">
        <div style="font-size:15pt; font-weight:bold; color:#b45309; margin-bottom:10px;">💬 課堂引導提問</div>
        ${qHtml}
      </div>` : ''}

      <!-- 3 次唸讀計時碼錶 -->
      <div style="background:#f8fafc; border:1.5px solid #e2e8f0; border-radius:10px; padding:12px 16px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
        <div style="font-size:14.5pt; font-weight:bold; color:#475569;">⏱️ 本段 3 次朗讀打卡計時：</div>
        <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
          <button type="button" class="tool-btn" id="readTimerBtn_${p.id}" onclick="toggleParaReadTimer(${p.id})" style="background:#10b981; color:#fff; border:none; font-size:14pt; padding:6px 14px;">▶️ 開始計時</button>
          <span id="readTimerVal_${p.id}" style="font-size:15pt; font-weight:bold; color:#0369a1; min-width:72px;">0.0 秒</span>
          <div id="readLog_${p.id}" style="display:flex; gap:6px; flex-wrap:wrap;">
            <span class="read-chip" id="readChip_${p.id}_1" style="background:#e2e8f0; color:#475569; padding:3px 10px; border-radius:14px; font-size:13pt;">第1次：--</span>
            <span class="read-chip" id="readChip_${p.id}_2" style="background:#e2e8f0; color:#475569; padding:3px 10px; border-radius:14px; font-size:13pt;">第2次：--</span>
            <span class="read-chip" id="readChip_${p.id}_3" style="background:#e2e8f0; color:#475569; padding:3px 10px; border-radius:14px; font-size:13pt;">第3次：--</span>
          </div>
        </div>
      </div>
    </article>
  `;
}).join('\n');

const summaryQHtml = D.SUMMARY_QUESTIONS.map(q => `
  <div style="background:#fff; border:1.5px solid #cbd5e1; border-radius:10px; padding:14px 18px; margin-bottom:12px;">
    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;">
      <div style="font-size:16.5pt; font-weight:bold; color:#0f172a; line-height:1.6; flex:1;">
        <span style="background:#ede9fe; color:#5b21b6; font-size:12.5pt; padding:2px 8px; border-radius:6px; margin-right:6px;">${q.type}</span>
        Q${q.num}. ${q.q}
      </div>
      <div style="display:flex; gap:6px;">
        <button type="button" class="tool-btn" onclick="speakText('${escAttr(q.q)}')" style="font-size:13pt; padding:4px 10px;">🔊</button>
        <button type="button" class="tool-btn" onclick="toggleGuideAns('guideAns_${q.num}')" style="font-size:13pt; padding:4px 10px; background:#fef3c7; color:#92400e; border-color:#fde047;">👁️ 參考答案</button>
      </div>
    </div>
    <div id="guideAns_${q.num}" style="display:none; margin-top:10px; padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:0 8px 8px 0; font-size:15.5pt; color:#166534; line-height:1.7; white-space:pre-line;">${q.a}</div>
  </div>
`).join('');

const tabStudyHtml = `<section class="tab-pane active" id="tab-study">
      <div class="card">
        <div class="card-header" style="flex-wrap:wrap; gap:10px;">
          <div class="card-title">📖 1. 課文研讀 ‧ 找尋失落的水源（亞榮隆‧撒可努）</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="tool-btn" onclick="toggleAllTranslations()" id="btnToggleAllTrans" style="background:#e0f2fe; color:#0369a1; border-color:#7dd3fc; font-size:14pt;">📘 一鍵展開/收合全課段落大意</button>
            <button type="button" class="tool-btn" onclick="speakText('${escAttr(D.PARAGRAPHS.map(p => p.text).join(''))}')" style="background:#0284c7; color:#fff; border:none; font-size:14pt;">🔊 全課課文朗讀</button>
          </div>
        </div>

        <div style="padding:16px 20px;">
          <div class="para-list" id="studyParaList">
            ${paraCardsHtml}
          </div>

          <!-- 課後統整引導提問 (Q14-Q15) -->
          <div style="background:#f8fafc; border:2px solid #c4b5fd; border-radius:14px; padding:20px; margin-top:24px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
              <h3 style="font-size:19pt; font-weight:bold; color:#5b21b6; margin:0;">🧠 課後統整與深層提問（Q14～Q15）</h3>
              <span class="sec-badge" style="background:#ede9fe; color:#5b21b6;">活化教學討論題</span>
            </div>
            ${summaryQHtml}
          </div>
        </div>
      </div>

      <div style="text-align:center; margin:30px 0 10px 0;">
        <button type="button" class="tool-btn" onclick="scrollToPageTop()" style="font-size:16pt; padding:10px 28px;">
          🔝 一鍵回到頁面頂端
        </button>
      </div>
    </section>`;

// --- TAB 2: 作家與題解（亞榮隆‧撒可努、五階段心智架構、自然哲學對照） ---
const tabAuthorHtml = `<section class="tab-pane" id="tab-author">
      <div class="card">
        <div class="card-header">
          <div class="card-title">👤 2. 作家與題解 ‧ 亞榮隆‧撒可努與〈找尋失落的水源〉</div>
          <span class="sec-badge">作家專欄 ‧ 題解探究 ‧ 心智架構</span>
        </div>

        <div style="padding:16px 20px;">
          <!-- 作家檔案卡 -->
          <div style="background:#f8fafc; border:2px solid #cbd5e1; border-radius:12px; padding:20px; margin-bottom:22px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:10px;">
              <h3 style="font-size:20pt; font-weight:bold; color:#0369a1; margin:0;">
                🖋️ 作家簡介：亞榮隆‧撒可努（排灣族 ‧ 漢名戴志強）
              </h3>
              <button type="button" class="tool-btn" onclick="speakText('亞榮隆撒可努，排灣族原住民，漢名戴志強，臺灣臺東縣人，民國六十一年生。臺東大學兒童文學研究所碩士班肄業，現職臺東森林警察，業餘從事寫作。作品以敘述原住民族部落成長體驗為主，文字質樸率真，充滿對人文及自然的真誠關懷。著有山豬飛鼠撒可努、走風的人、外公的海等書。')">
                🔊 聆聽作家介紹
              </button>
            </div>
            <p style="font-size:18pt; line-height:1.85; color:#1e293b; margin:0 0 14px 0;">
              <strong>亞榮隆‧撒可努</strong>，排灣族原住民，漢名<strong>戴志強</strong>，臺灣臺東縣人，民國六十一年（西元一九七二年）生。臺灣警察專科學校畢業，臺東大學兒童文學研究所碩士班<strong>肄業</strong>，現職臺東<strong>森林警察</strong>，業餘從事寫作，並創辦「獵人學校」推動山林文化傳承。
            </p>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:12px;">
              <div style="background:#fff; border:1.5px solid #bae6fd; border-radius:10px; padding:12px 16px;">
                <div style="font-size:14pt; color:#0284c7; font-weight:bold;">🏔️ 族名意涵</div>
                <div style="font-size:16pt; color:#334155; margin-top:4px;">「亞榮隆」意為<strong>雷聲</strong>；「撒可努」象徵動物奔馳、植物成長的<strong>生生不息</strong>。</div>
              </div>
              <div style="background:#fff; border:1.5px solid #bae6fd; border-radius:10px; padding:12px 16px;">
                <div style="font-size:14pt; color:#0284c7; font-weight:bold;">📚 代表作品</div>
                <div style="font-size:16pt; color:#334155; margin-top:4px;">《<strong>山豬‧飛鼠‧撒可努</strong>》、《<strong>山豬‧飛鼠‧撒可努2：走風的人</strong>》、《外公的海》。</div>
              </div>
              <div style="background:#fff; border:1.5px solid #bae6fd; border-radius:10px; padding:12px 16px;">
                <div style="font-size:14pt; color:#0284c7; font-weight:bold;">🌿 寫作風格</div>
                <div style="font-size:16pt; color:#334155; margin-top:4px;">風格清新生動、文字<strong>質樸率真</strong>，深度展現對土地的敬畏與原住民文化認同。</div>
              </div>
            </div>
          </div>

          <!-- 題解與寫作背景 -->
          <div style="background:#f0f9ff; border:2px solid #7dd3fc; border-radius:12px; padding:20px; margin-bottom:22px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:10px;">
              <h3 style="font-size:20pt; font-weight:bold; color:#0369a1; margin:0;">
                💧 題解與主旨：節選自《山豬‧飛鼠‧撒可努2：走風的人》〈水神的指引〉
              </h3>
              <button type="button" class="tool-btn" onclick="speakText('本文節選自山豬飛鼠撒可努2走風的人中的水神的指引一文。走風的人是部落對父親的尊稱，代表與自然生命靈魂溝通的人。文章藉由靜夜聆聽與老獵人找尋水源的故事，闡述原住民族對自然資源夠用就好、取用有節的生活哲學，啟發我們敬天惜物並感恩土地。')">
                🔊 聆聽題解說明
              </button>
            </div>
            <p style="font-size:18pt; line-height:1.85; color:#1e293b; margin:0;">
              本文節選自《山豬‧飛鼠‧撒可努2：走風的人》〈水神的指引〉。部落尊稱作者父親為「<strong>走風的人</strong>」，代表能與自然和生命靈魂對話的智者。全文透過靜夜感悟自然奧祕與老獵人誠心找水的傳說，闡述原住民族對自然資源「<strong>夠用就好</strong>」、<strong>取用有節</strong>且<strong>感恩共享</strong>的生活哲學。
            </p>
          </div>

          <!-- 課文心智圖核心脈絡（五階段結構） -->
          <div style="background:#ffffff; border:2px solid #cbd5e1; border-radius:12px; padding:20px; margin-bottom:22px;">
            <h3 style="font-size:19pt; font-weight:bold; color:#0f172a; margin:0 0 14px 0;">🗺️ 全課五階段情節結構心智圖</h3>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px;">
              <div style="background:#f0fdf4; border:2px solid #86efac; border-radius:10px; padding:14px;">
                <div style="font-size:16pt; font-weight:bold; color:#166534; margin-bottom:6px;">1️⃣ 前言（第1～2段）</div>
                <div style="font-size:15pt; color:#1e293b; line-height:1.6;">
                  • 靜夜聽聲：黑暗使聽覺敏銳<br>
                  • 父親：熟悉黑夜、貫穿黑夜的美<br>
                  • 祖父：<strong>自然從未啞過</strong>
                </div>
              </div>
              <div style="background:#eff6ff; border:2px solid #93c5fd; border-radius:10px; padding:14px;">
                <div style="font-size:16pt; font-weight:bold; color:#1d4ed8; margin-bottom:6px;">2️⃣ 起因（第3段）</div>
                <div style="font-size:15pt; color:#1e293b; line-height:1.6;">
                  • 到達獵場唯一水源地<br>
                  • 作者驚訝：水量這麼小？<br>
                  • 父親：雖小卻<strong>彌足珍貴</strong>
                </div>
              </div>
              <div style="background:#fefce8; border:2px solid #fde047; border-radius:10px; padding:14px;">
                <div style="font-size:16pt; font-weight:bold; color:#a16207; margin-bottom:6px;">3️⃣ 經過（第4～5段）</div>
                <div style="font-size:15pt; color:#1e293b; line-height:1.6;">
                  • 部落遷走後水斷絕<br>
                  • 老獵人誠心對話＋夢見插竹管<br>
                  • 石板共鳴分享：<strong>夠用就好</strong>
                </div>
              </div>
              <div style="background:#faf5ff; border:2px solid #d8b4fe; border-radius:10px; padding:14px;">
                <div style="font-size:16pt; font-weight:bold; color:#6d28d9; margin-bottom:6px;">4️⃣ 影響（第6～9段）</div>
                <div style="font-size:15pt; color:#1e293b; line-height:1.6;">
                  • 桂竹引水智慧與寶特瓶接水<br>
                  • 樹根土地戀愛 ➔ 春水香甜<br>
                  • 反對賣水：<strong>唯有付出才受益</strong>
                </div>
              </div>
              <div style="background:#f0fdfa; border:2px solid #5eead4; border-radius:10px; padding:14px;">
                <div style="font-size:16pt; font-weight:bold; color:#0f766e; margin-bottom:6px;">5️⃣ 結語（第10段）</div>
                <div style="font-size:15pt; color:#1e293b; line-height:1.6;">
                  • 獵寮旁整齊擺放水瓶<br>
                  • 體會自然恩典<br>
                  • 回應自然的<strong>真實與歸屬</strong>
                </div>
              </div>
            </div>
          </div>

          <!-- 傳統自然觀對比現代思維 -->
          <div style="background:#fffbeb; border:2px solid #fde047; border-radius:12px; padding:18px 20px;">
            <h3 style="font-size:18pt; font-weight:bold; color:#92400e; margin:0 0 12px 0;">🌿 課文三大自然智慧與對照</h3>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px;">
              <div style="background:#fff; border:1px solid #fde68a; border-radius:8px; padding:12px;">
                <div style="font-size:16pt; font-weight:bold; color:#0369a1;">👂 自然從未啞過</div>
                <div style="font-size:15pt; color:#334155; margin-top:4px;">人類忘記溝通語言，靜心傾聽就能與土地對話。</div>
              </div>
              <div style="background:#fff; border:1px solid #fde68a; border-radius:8px; padding:12px;">
                <div style="font-size:16pt; font-weight:bold; color:#15803d;">💧 夠用就好（取用有節）</div>
                <div style="font-size:15pt; color:#334155; margin-top:4px;">只取生活所需，並設空心石板與人共享甘泉。</div>
              </div>
              <div style="background:#fff; border:1px solid #fde68a; border-radius:8px; padding:12px;">
                <div style="font-size:16pt; font-weight:bold; color:#b45309;">🤝 付出勞動 vs 賣水圖利</div>
                <div style="font-size:15pt; color:#334155; margin-top:4px;">買水只能物質滿足；親自上山付出才能擁抱大地親情。</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style="text-align:center; margin:30px 0 10px 0;">
        <button type="button" class="tool-btn" onclick="scrollToPageTop()" style="font-size:16pt; padding:10px 28px;">
          🔝 一鍵回到頁面頂端
        </button>
      </div>
    </section>`;

// --- TAB 3: 詞語一（7 單字，預留空圖 + 短句與簡化課文念讀練習區 + 6 大題型評量區） ---
const w1Count = D.WORDS1_DATA.length;
const shortPhraseCardsHtml = D.WORDS1_READING.shortPhrases.map((phrase, idx) => `
  <div style="background:#ffffff; border:1.5px solid #86efac; border-radius:12px; padding:14px 18px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
    <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
      <span style="background:#16a34a; color:#fff; font-size:13pt; font-weight:bold; padding:2px 10px; border-radius:14px;">短句 ${idx + 1}</span>
      <span style="font-size:22pt; font-weight:900; color:#0f172a; font-family:'DFKai-SB',serif;">${phrase}</span>
    </div>
    <button type="button" class="tool-btn speech-btn" onclick="speakText('${escAttr(phrase)}')" style="font-size:13.5pt; padding:6px 14px;">🔊 朗讀短句</button>
  </div>
`).join('');

const simplifiedParaCardsHtml = D.WORDS1_READING.simplifiedParagraphs.map(sp => `
  <div style="background:#ffffff; border:1.5px solid #bae6fd; border-radius:12px; padding:16px 18px; margin-bottom:12px;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
      <span style="background:#0284c7; color:#fff; font-size:13pt; font-weight:bold; padding:3px 12px; border-radius:14px;">${sp.title}</span>
      <button type="button" class="tool-btn speech-btn" onclick="speakText('${escAttr(sp.text)}')" style="font-size:13.5pt; padding:5px 14px;">🔊 朗讀本段</button>
    </div>
    <div style="font-size:19pt; line-height:1.9; color:#0f172a; margin-bottom:12px;">${sp.text}</div>
    <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:8px 12px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
      <span style="font-size:13.5pt; font-weight:bold; color:#475569;">⏱️ 3 次念讀打卡：</span>
      <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
        <button type="button" class="tool-btn" id="readTimerBtn_sim_${sp.id}" onclick="toggleParaReadTimer('sim_${sp.id}')" style="background:#10b981; color:#fff; border:none; font-size:13pt; padding:4px 12px;">▶️ 開始計時</button>
        <span id="readTimerVal_sim_${sp.id}" style="font-size:14pt; font-weight:bold; color:#0369a1; min-width:65px;">0.0 秒</span>
        <span class="read-chip" id="readChip_sim_${sp.id}_1" style="background:#e2e8f0; color:#475569; padding:2px 8px; border-radius:12px; font-size:12.5pt;">第1次：--</span>
        <span class="read-chip" id="readChip_sim_${sp.id}_2" style="background:#e2e8f0; color:#475569; padding:2px 8px; border-radius:12px; font-size:12.5pt;">第2次：--</span>
        <span class="read-chip" id="readChip_sim_${sp.id}_3" style="background:#e2e8f0; color:#475569; padding:2px 8px; border-radius:12px; font-size:12.5pt;">第3次：--</span>
      </div>
    </div>
  </div>
`).join('');

const tabWords1Html = `<section class="tab-pane" id="tab-words1">
      <div class="card" id="w1-card" style="border-top:4px solid #0284c7;">
        <div class="card-header" style="flex-wrap:wrap; gap:10px;">
          <div class="card-title">✍️ 3. 詞語一 ‧ 核心基礎識字與念讀練習（共 ${w1Count} 字）</div>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <button type="button" class="tool-btn" onclick="toggleWords1ViewMode()" id="btnW1Mode" style="font-size:14pt;">
              📋 一次一組聚焦模式
            </button>
            <button type="button" class="tool-btn" onclick="document.getElementById('w1-reading-practice').scrollIntoView({behavior:'smooth'})" style="background:#10b981; color:#fff; border:none; font-size:14pt;">
              🗣️ 短句與簡化課文念讀
            </button>
            <button type="button" class="tool-btn" onclick="document.getElementById('w1-quiz-section').scrollIntoView({behavior:'smooth'})" style="background:#0284c7; color:#fff; border:none; font-size:14pt;">
              🎯 前往六大題型評量
            </button>
          </div>
        </div>

        <div style="padding:16px 20px;">
          <p style="font-size:17pt; color:#475569; margin-bottom:14px; line-height:1.6;">
            💡 點選上方<strong>生字晶片按鈕</strong>或<strong>「◀ 上一組 ／ 下一組 ▶」</strong>，專注精讀本課 ${w1Count} 個核心基礎生字（水、山、土、找、冰、好、喝），接著在下方進行「短句練習與簡化課文念讀」及六大題型評量！
          </p>

          <div style="background:#f8fafc; border:1.5px solid #e2e8f0; border-radius:12px; padding:12px 16px; margin-bottom:16px;">
            <div style="font-size:15pt; font-weight:bold; color:#64748b; margin-bottom:8px;">
              📌 點擊生字快速切換（共 ${w1Count} 組）：
            </div>
            <div id="w1NavButtons" style="display:flex; flex-wrap:wrap; gap:8px;"></div>
          </div>

          <div style="background:#e2e8f0; height:10px; border-radius:999px; overflow:hidden; margin-bottom:20px;">
            <div id="w1ProgressBar" style="width:${(100 / w1Count).toFixed(1)}%; height:100%; background:linear-gradient(90deg, #0284c7, #38bdf8); transition:width 0.3s ease; border-radius:999px;"></div>
          </div>

          <div id="w1FocusContainer"></div>
          <div id="w1AllCardsContainer" style="display:none; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:20px;"></div>
        </div>
      </div>

      <!-- 詞語一專屬：短句練習與簡化課文念讀練習區 -->
      <div class="card" id="w1-reading-practice" style="border-top:4px solid #10b981; margin-top:26px;">
        <div class="card-header" style="flex-wrap:wrap; gap:10px; background:linear-gradient(135deg, #ecfdf5 0%, #f0fdf4 100%);">
          <div class="card-title" style="color:#065f46;">🗣️ 詞語一念讀練習區 ‧ 短句練習與簡化課文</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="tool-btn" onclick="speakText('${escAttr(D.WORDS1_READING.shortPhrases.join(' '))}')" style="background:#16a34a; color:#fff; border:none; font-size:14pt;">🔊 全部短句連讀</button>
            <button type="button" class="tool-btn" onclick="speakText('${escAttr(D.WORDS1_READING.simplifiedParagraphs.map(p => p.text).join(''))}')" style="background:#0284c7; color:#fff; border:none; font-size:14pt;">🔊 簡化課文全文朗讀</button>
          </div>
        </div>
        <div style="padding:18px 20px;">
          <!-- 短句練習 -->
          <div style="background:#f0fdf4; border:2px solid #86efac; border-radius:14px; padding:16px; margin-bottom:20px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
              <h3 style="font-size:18pt; font-weight:bold; color:#15803d; margin:0;">🌱 一、短句念讀練習（結合本課 7 個基礎字）</h3>
              <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
                <button type="button" class="tool-btn" id="readTimerBtn_w1Phrase" onclick="toggleParaReadTimer('w1Phrase')" style="background:#10b981; color:#fff; border:none; font-size:13pt; padding:4px 12px;">▶️ 短句計時</button>
                <span id="readTimerVal_w1Phrase" style="font-size:14pt; font-weight:bold; color:#0369a1; min-width:65px;">0.0 秒</span>
                <span class="read-chip" id="readChip_w1Phrase_1" style="background:#e2e8f0; color:#475569; padding:2px 8px; border-radius:12px; font-size:12.5pt;">第1次：--</span>
                <span class="read-chip" id="readChip_w1Phrase_2" style="background:#e2e8f0; color:#475569; padding:2px 8px; border-radius:12px; font-size:12.5pt;">第2次：--</span>
                <span class="read-chip" id="readChip_w1Phrase_3" style="background:#e2e8f0; color:#475569; padding:2px 8px; border-radius:12px; font-size:12.5pt;">第3次：--</span>
              </div>
            </div>
            <div style="display:flex; flex-direction:column; gap:10px;">
              ${shortPhraseCardsHtml}
            </div>
          </div>

          <!-- 簡化課文念讀 -->
          <div style="background:#f0f9ff; border:2px solid #7dd3fc; border-radius:14px; padding:16px;">
            <h3 style="font-size:18pt; font-weight:bold; color:#0369a1; margin:0 0 12px 0;">📖 二、簡化課文念讀練習（共 4 段・適合反覆朗讀）</h3>
            ${simplifiedParaCardsHtml}
          </div>
        </div>
      </div>

      <div class="card" id="w1-quiz-section" style="border-top:4px solid #f59e0b; margin-top:28px;">
        <div class="card-header" style="flex-wrap:wrap; gap:10px;">
          <div class="card-title">🎯 詞語一 ‧ 延伸能力自主評量（${w1Count} 字全測・全卷作答後檢核）</div>
          <span class="sec-badge" style="background:#fef3c7; color:#b45309;">評量區（比照規範）</span>
        </div>
        <div class="sub-quiz-nav" id="w1-sub-quiz-nav">
          <button type="button" class="sub-quiz-tab-btn active" onclick="switchW1SubQuiz('w1_match', this)">1️⃣ 圖詞配對 (${w1Count}題)</button>
          <button type="button" class="sub-quiz-tab-btn" onclick="switchW1SubQuiz('w1_listen', this)">2️⃣ 聽詞選詞 (${w1Count}題)</button>
          <button type="button" class="sub-quiz-tab-btn" onclick="switchW1SubQuiz('w1_puzzle', this)">3️⃣ 積木選字 (${w1Count}題)</button>
          <button type="button" class="sub-quiz-tab-btn" onclick="switchW1SubQuiz('w1_textfill', this)">4️⃣ 課本填空 (${w1Count}題)</button>
          <button type="button" class="sub-quiz-tab-btn" onclick="switchW1SubQuiz('w1_lifefill', this)">5️⃣ 生活填空 (${w1Count}題)</button>
          <button type="button" class="sub-quiz-tab-btn" onclick="switchW1SubQuiz('w1_write_1', this)">✍️ 6️⃣ 看圖手寫 (3階段・各${w1Count}題)</button>
        </div>
        <div id="w1-unit-quiz-mount"></div>
      </div>

      <div style="text-align:center; margin:30px 0 10px 0;">
        <button type="button" class="tool-btn" onclick="scrollToPageTop()" style="font-size:16pt; padding:10px 28px;">
          🔝 一鍵回到頁面頂端
        </button>
      </div>
    </section>`;

// --- TAB 4: 詞語二（15 組，聚焦考「」目標字） ---
const w2Count = D.WORDS2_DATA.length;
const tabWords2Html = `<section class="tab-pane" id="tab-words2">
      <div class="card">
        <div class="card-header" style="flex-wrap:wrap; gap:10px;">
          <div class="card-title">🔍 4. 詞語二 ‧ 習作重點詞彙與目標字（共 ${w2Count} 詞）</div>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <button type="button" class="tool-btn" onclick="toggleWords2ViewMode()" id="btnW2Mode" style="font-size:14pt;">
              📋 一次一組聚焦模式
            </button>
            <button type="button" class="tool-btn" onclick="document.getElementById('w2-quiz-section').scrollIntoView({behavior:'smooth'})" style="background:#0284c7; color:#fff; border:none; font-size:14pt;">
              🎯 前往三大題型評量
            </button>
          </div>
        </div>

        <div style="padding:16px 20px;">
          <p style="font-size:17pt; color:#475569; margin-bottom:14px; line-height:1.6;">
            💡 點選上方<strong>詞語按鈕</strong>聚焦精讀本課 ${w2Count} 組重點詞彙（評量與注音/國字測驗聚焦測驗紅字底線標註之「」目標字），並點擊<strong>「🔊 拼讀語音朗讀」</strong>進行標準逐字拼讀練習！
          </p>

          <div id="w2NavButtons" style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:20px;"></div>
          <div id="w2CardContainer" style="display:flex; flex-direction:column; gap:20px;"></div>
        </div>
      </div>

      <div class="card" id="w2-quiz-section" style="border-top:4px solid #0284c7; margin-top:30px;">
        <div class="card-header" style="flex-wrap:wrap; gap:10px;">
          <div class="card-title">🎯 詞語二 ‧ 延伸能力自主評量（3 大題型・各 ${w2Count} 題）</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;" id="w2-sub-quiz-nav">
            <button type="button" class="sub-quiz-tab-btn active" onclick="switchW2SubQuiz('w2_listen', this)">🎧 測驗一：聽詞選詞 (${w2Count}題)</button>
            <button type="button" class="sub-quiz-tab-btn" onclick="switchW2SubQuiz('w2_zhuyin', this)">⌨️ 測驗二：注音手動輸入 (${w2Count}題)</button>
            <button type="button" class="sub-quiz-tab-btn" onclick="switchW2SubQuiz('w2_write', this)">✍️ 測驗三：看注音寫國字 (${w2Count}題)</button>
          </div>
        </div>
        <div id="w2-unit-quiz-mount" style="padding:16px 0;"></div>
      </div>

      <div style="text-align:center; margin:30px 0 10px 0;">
        <button type="button" class="tool-btn" onclick="scrollToPageTop()" style="font-size:16pt; padding:10px 28px;">
          🔝 一鍵回到頁面頂端
        </button>
      </div>
    </section>`;

// --- TAB 5: 解釋（全 7 則正式注釋＋點選展開課文出處＋先配合再單選） ---
const notesCount = D.NOTES_DATA.length;
const notesChoiceCount = D.NOTES_CHOICE_DATA.length;
const tabNotesHtml = `<section class="tab-pane" id="tab-notes">
      <div class="card">
        <div class="card-header" style="flex-wrap:wrap; gap:10px;">
          <div class="card-title">💡 5. 解釋 ‧ 課文正式注釋（全 ${notesCount} 條）</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="tool-btn" onclick="toggleNotesFlipMode()" id="btnNotesFlip" style="font-size:14pt;">
              🃏 逐一翻牌自我測驗
            </button>
            <button type="button" class="tool-btn" onclick="showAllNotesAnswers()" style="font-size:14pt;">
              👁️ 一鍵全開答案
            </button>
            <button type="button" class="tool-btn" onclick="document.getElementById('notes-quiz-section').scrollIntoView({behavior:'smooth'})" style="background:#0284c7; color:#fff; border:none; font-size:14pt;">
              🎯 前往注釋評量
            </button>
          </div>
        </div>

        <div style="padding:16px 20px;">
          <div style="display:flex; flex-direction:column; gap:16px;" id="notesListContainer"></div>
        </div>
      </div>

      <div class="card" id="notes-quiz-section" style="border-top:4px solid #f59e0b; margin-top:28px;">
        <div class="card-header" style="flex-wrap:wrap; gap:10px;">
          <div class="card-title">🎯 解釋 ‧ 課文正式注釋評量（先配合題，再單選題）</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="tool-btn primary" id="btnNotesType1" onclick="switchNotesQuizType('match')" style="font-size:14pt;">🧩 題型一：詞釋配對題 (全${notesCount}題)</button>
            <button type="button" class="tool-btn" id="btnNotesType2" onclick="switchNotesQuizType('choice')" style="font-size:14pt; background:#f8fafc; color:#1e293b;">📝 題型二：注釋文意單選 (全${notesChoiceCount}題)</button>
          </div>
        </div>

        <!-- 題型一容器：一次呈現一條解釋配對（無課文原句洩題） -->
        <div id="notes-match-container" style="display:block; padding:16px 0;"></div>

        <!-- 題型二容器：文意單選測驗 -->
        <div id="notes-choice-container" style="display:none; padding:16px 0;"></div>
      </div>

      <div style="text-align:center; margin:30px 0 10px 0;">
        <button type="button" class="tool-btn" onclick="scrollToPageTop()" style="font-size:16pt; padding:10px 28px;">
          🔝 一鍵回到頁面頂端
        </button>
      </div>
    </section>`;

// --- TAB 6: 相似字（形音義伸展秀 P.51：3 組字族共 8 字 + 3 大題型評量） ---
const simCount = D.SIMILAR_ITEMS_8.length;
const simFillCount = D.MATCH_DATA_PART1.length;
const tabSimilarHtml = `<section class="tab-pane" id="tab-similar">
      <div class="card" style="border-top: 4px solid #7c3aed; margin-bottom:20px;">
        <div class="card-header" style="background:#f5f3ff; padding:18px 22px; border-radius:10px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div>
            <div style="display:flex; align-items:center; gap:10px;">
              <span style="font-size:28pt;">🔤</span>
              <h2 style="font-size:20pt; font-weight:900; color:#5b21b6; margin:0;">
                6. 相似字 ‧ 形音義伸展秀（習作 P.51）
              </h2>
            </div>
            <p style="font-size:16pt; color:#6b21a8; margin:6px 0 0 0;">
              聚焦辨析【肄／肆】、【蕨／蹶／獗／厥】與【獵／躐】3 大字族共 ${simCount} 字，配備純注音鍵盤、看注音寫國字與情境選字自主評量！
            </p>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button type="button" class="tool-btn" onclick="document.getElementById('sim-workbook-board').scrollIntoView({behavior:'smooth'})" style="background:#7c3aed; color:#fff; border:none; padding:8px 18px; font-weight:bold;">
              📖 課堂互動黑板
            </button>
            <button type="button" class="tool-btn" onclick="document.getElementById('sim-quiz-area').scrollIntoView({behavior:'smooth'})" style="background:#0284c7; color:#fff; border:none; padding:8px 18px; font-weight:bold;">
              🎯 自主評量區
            </button>
          </div>
        </div>
      </div>

      <div id="sim-workbook-board" class="card" style="border:3px solid #7c3aed; border-radius:16px; margin-bottom:28px; background:#fff; padding:20px;">
        <div style="font-size:18pt; font-weight:bold; color:#5b21b6; margin-bottom:16px;">
          📚 習作 P.51「二、形音義伸展秀」核心辨析（3 組家族字・共 ${simCount} 字）：
        </div>
        <div id="similarCardsContainer" style="display:flex; flex-direction:column; gap:20px;"></div>
      </div>

      <div class="card" id="sim-quiz-area" style="border-top:4px solid #7c3aed; margin-top:28px;">
        <div class="card-header" style="flex-wrap:wrap; gap:10px;">
          <div class="card-title">🎯 相似字 ‧ 課堂互動自主評量</div>
        </div>
        <div class="sub-quiz-nav" id="sim-sub-quiz-nav">
          <button type="button" class="sub-quiz-tab-btn active" onclick="switchSimSubQuiz('sim_zhuyin', this)">⌨️ 題型一：看詞寫注音 (${simCount}題)</button>
          <button type="button" class="sub-quiz-tab-btn" onclick="switchSimSubQuiz('sim_write', this)">✍️ 題型二：看注音寫國字 (${simCount}題)</button>
          <button type="button" class="sub-quiz-tab-btn" onclick="switchSimSubQuiz('sim_fill', this)">📝 題型三：情境選字填空 (${simFillCount}題)</button>
        </div>
        <div id="sim-unit-quiz-mount" style="padding:16px 0;"></div>
      </div>

      <div style="text-align:center; margin:30px 0 10px 0;">
        <button type="button" class="tool-btn" onclick="scrollToPageTop()" style="font-size:16pt; padding:10px 28px;">
          🔝 一鍵回到頁面頂端
        </button>
      </div>
    </section>`;

// --- TAB 7: 習作配合題（大題一：活用「水」資源 P.52 + 大題二：形音義伸展秀綜合演練 P.51 + 大題三：課文脈絡排序 5 階段） ---
const waterIdiomPoolCardsHtml = D.WATER_IDIOMS_POOL.map(item => `
  <div style="background:#ffffff; border:1.5px solid #fde047; border-radius:10px; padding:12px 16px;">
    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
      <div style="font-size:17pt; font-weight:bold; color:#92400e;">${item.quote}</div>
      <button type="button" class="tool-btn" onclick="speakText('${escAttr(item.quote + '。意思是：' + item.note)}')" style="font-size:12pt; padding:3px 8px;">🔊</button>
    </div>
    <div style="font-size:14.5pt; color:#64748b; margin-top:4px;">📌 釋義：${item.note}</div>
  </div>
`).join('');

const tabMatchHtml = `<section class="tab-pane" id="tab-match">
      <!-- 大題一：習作 P.52 三、活用「水」資源 -->
      <div class="card" style="border-top:4px solid #f59e0b; margin-bottom:24px;">
        <div class="card-header" style="flex-wrap:wrap; gap:10px;">
          <div class="card-title">🎯 7. 習作配合題 ‧ 活用「水」資源（習作 P.52）</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" id="btnMatchPart2Check" class="tool-btn" onclick="checkMatchPart2()" style="background:#0284c7; color:#fff; border:none; font-size:14pt;">✔️ 檢查作答</button>
            <button type="button" id="btnMatchPart2Retry" class="tool-btn" onclick="retryMatchPart2()" style="display:none; background:#dc2626; color:#fff; border:none; font-size:14pt; font-weight:bold;">🔁 進行錯題重答</button>
            <button type="button" class="tool-btn" onclick="revealMatchPart2()" style="background:#f59e0b; color:#fff; border:none; font-size:14pt;">💡 顯示答案</button>
            <button type="button" id="btnMatchPart2Reset" class="tool-btn" onclick="resetMatchPart2()" style="background:#64748b; color:#fff; border:none; font-size:14pt;">🔄 開始新一輪練習</button>
          </div>
        </div>

        <div style="padding:16px 20px;">
          <div id="matchPart2RetryBanner" style="display:none; background:#fef3c7; border:2px solid #f59e0b; border-radius:10px; padding:10px 16px; margin-bottom:14px; font-size:15pt; font-weight:bold; color:#92400e;"></div>
          <p style="font-size:17pt; color:#475569; margin-bottom:14px; line-height:1.6;">
            💧 請根據各題文意，從下方選項中選出最適當的「水」字成語（選項隨機重排，A～F 依序呈現）：
          </p>

          <div style="background:#fffbeb; border:2px solid #fcd34d; border-radius:12px; padding:16px; margin-bottom:18px;">
            <div style="font-size:15.5pt; font-weight:bold; color:#b45309; margin-bottom:10px;">📚 「水」字成語參考庫（點喇叭聽發音與釋義）：</div>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:10px;">
              ${waterIdiomPoolCardsHtml}
            </div>
          </div>

          <div id="matchPart2List" style="display:flex; flex-direction:column; gap:14px;"></div>
          <div id="matchPart2Result" style="margin-top:16px; font-size:17pt; font-weight:bold;"></div>
        </div>
      </div>

      <!-- 大題二：習作 P.51 形音義伸展秀綜合選字填空 -->
      <div class="card" style="border-top:4px solid #0284c7; margin-bottom:24px;">
        <div class="card-header" style="flex-wrap:wrap; gap:10px;">
          <div class="card-title">📝 大題二：習作 P.51 形音義伸展秀綜合選字填空（共 ${simFillCount} 題）</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" id="btnMatchPart1Check" class="tool-btn" onclick="checkMatchPart1()" style="background:#0284c7; color:#fff; border:none; font-size:14pt;">✔️ 檢查作答</button>
            <button type="button" id="btnMatchPart1Retry" class="tool-btn" onclick="retryMatchPart1()" style="display:none; background:#dc2626; color:#fff; border:none; font-size:14pt; font-weight:bold;">🔁 進行錯題重答</button>
            <button type="button" class="tool-btn" onclick="revealMatchPart1()" style="background:#f59e0b; color:#fff; border:none; font-size:14pt;">💡 顯示答案</button>
            <button type="button" id="btnMatchPart1Reset" class="tool-btn" onclick="resetMatchPart1()" style="background:#64748b; color:#fff; border:none; font-size:14pt;">🔄 開始新一輪練習</button>
          </div>
        </div>

        <div style="padding:16px 20px;">
          <div id="matchPart1RetryBanner" style="display:none; background:#fef3c7; border:2px solid #f59e0b; border-radius:10px; padding:10px 16px; margin-bottom:14px; font-size:15pt; font-weight:bold; color:#92400e;"></div>
          <div id="matchPart1List" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(360px, 1fr)); gap:12px;"></div>
          <div id="matchPart1Result" style="margin-top:16px; font-size:17pt; font-weight:bold;"></div>
        </div>
      </div>

      <!-- 大題三：課文脈絡情節排序（5 階段：前言 ➔ 起因 ➔ 經過 ➔ 影響 ➔ 結語） -->
      <div class="card" style="border-top:4px solid #10b981;">
        <div class="card-header" style="flex-wrap:wrap; gap:10px;">
          <div class="card-title">🧩 大題三：課文事件脈絡排序（前言 ➔ 起因 ➔ 經過 ➔ 影響 ➔ 結語）</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" id="btnL8SeqCheck" class="tool-btn" onclick="checkL8Seq()" style="background:#10b981; color:#fff; border:none; font-size:14pt;">✔️ 檢查順序</button>
            <button type="button" id="btnL8SeqRetry" class="tool-btn" onclick="retryL8Seq()" style="display:none; background:#dc2626; color:#fff; border:none; font-size:14pt; font-weight:bold;">🔁 進行錯題重答</button>
            <button type="button" class="tool-btn" onclick="revealL8Seq()" style="background:#f59e0b; color:#fff; border:none; font-size:14pt;">💡 顯示順序</button>
            <button type="button" id="btnL8SeqReset" class="tool-btn" onclick="resetL8Seq()" style="background:#64748b; color:#fff; border:none; font-size:14pt;">🔄 開始新一輪排列</button>
          </div>
        </div>
        <div style="padding:16px 20px;">
          <div id="l8SeqRetryBanner" style="display:none; background:#fef3c7; border:2px solid #f59e0b; border-radius:10px; padding:10px 16px; margin-bottom:14px; font-size:15pt; font-weight:bold; color:#92400e;"></div>
          <p style="font-size:16.5pt; color:#475569; margin-bottom:14px;">
            📌 請依課文敘事與思維脈絡的先後順序，依序點擊下方五張情節卡片（1 ➔ 2 ➔ 3 ➔ 4 ➔ 5）：
          </p>
          <div id="l8SeqAnswerBar" style="background:#f0fdf4; border:2px dashed #86efac; border-radius:10px; padding:12px 16px; margin-bottom:14px; font-size:16.5pt; font-weight:bold; color:#166534;">
            目前排定順序：（尚未點選）
          </div>
          <div id="l8SeqCardGrid" style="display:grid; grid-template-columns:1fr; gap:12px;"></div>
          <div id="l8SeqFeedback" style="margin-top:14px; font-size:17pt; font-weight:bold;"></div>
        </div>
      </div>

      <div style="text-align:center; margin:30px 0 10px 0;">
        <button type="button" class="tool-btn" onclick="scrollToPageTop()" style="font-size:16pt; padding:10px 28px;">
          🔝 一鍵回到頁面頂端
        </button>
      </div>
    </section>`;

// --- TAB 8 & TAB 9: 課文理解一（低識字易讀版） & 課文理解二（普通版） ---
const l7ReadingLStart = l7.indexOf('<section class="tab-pane" id="tab-reading-l">');
const l7ReadingLEnd = l7.indexOf('</section>', l7ReadingLStart) + '</section>'.length;
const tabReadingLHtml = l7.slice(l7ReadingLStart, l7ReadingLEnd);

const l7ReadingHStart = l7.indexOf('<section class="tab-pane" id="tab-reading-h">');
const l7ReadingHEnd = l7.indexOf('</section>', l7ReadingHStart) + '</section>'.length;
const tabReadingHHtml = l7.slice(l7ReadingHStart, l7ReadingHEnd);

// ==========================================
// 3. ADAPT CORE ENGINE SCRIPT FROM L7 TO L8
// ==========================================
const engineScript = l7.slice(scriptTagStart + '<script>'.length, l7.lastIndexOf('</script>'));

const gasIdx = engineScript.indexOf('const DEFAULT_GAS_URL');
const rqHIdx = engineScript.indexOf('const READING_H_DATA');
const rqLAfterIdx = engineScript.indexOf('const readingQuizState');

if (gasIdx === -1 || rqHIdx === -1 || rqLAfterIdx === -1) {
  throw new Error('Failed to locate script anchors in L7 index.html');
}

let midEngine = engineScript.slice(gasIdx, rqHIdx);
let readingEngine = engineScript.slice(rqLAfterIdx);

function modernizeKeysAndTitles(code) {
  return code
    .replace(/L7_GAS_WEBHOOK/g, 'L8_GAS_WEBHOOK')
    .replace(/L7_USER_SEAT/g, 'L8_USER_SEAT')
    .replace(/L7_TEACHER_SUBMODE/g, 'L8_TEACHER_SUBMODE')
    .replace(/L7_IDENTITY_CONFIRMED/g, 'L8_IDENTITY_CONFIRMED')
    .replace(/l7_class_session_records/g, 'l8_class_session_records')
    .replace(/〈張釋之執法〉今日課堂綜合學習歷程總成績單/g, '〈找尋失落的水源〉今日課堂綜合學習歷程總成績單')
    .replace(/國文第三冊 第七課〈張釋之執法〉/g, '國文第三冊 第八課〈找尋失落的水源〉')
    .replace(/CURRENT_LESSON_KEY \|\| "L7 張釋之執法"/g, 'CURRENT_LESSON_KEY || "L8 找尋失落的水源"')
    .replace(/initL7Seq/g, 'initL8Seq')
    .replace(/l7SeqShuffled/g, 'l8SeqShuffled')
    .replace(/testTitle\.includes\("史記"\)/g, 'testTitle.includes("水")')
    // Replace L7 classical Chinese TTS polyphone overrides with L8-specific pronunciation aids
    .replace(
      /str = str\.replace\(\/屬之廷尉\/g[^;]+;/g,
      "str = str.replace(/撒可努/g, '薩可努').replace(/卡瑪/g, '卡馬').replace(/打盹/g, '打頓').replace(/部落耆老/g, '部落奇老').replace(/傾瀉/g, '傾謝');"
    )
    .replace(/str = str\.replace\(\/廷尉奏當\/g, '廷尉奏當'\);/g, '')
    .replace(/spokenWord = spokenWord\.replace\(\/屬之廷尉\/g[^;]+;/g, "spokenWord = spokenWord.replace(/撒可努/g, '薩可努').replace(/卡瑪/g, '卡馬').replace(/打盹/g, '打頓').replace(/部落耆老/g, '部落奇老').replace(/傾瀉/g, '傾謝');")
    .replace(/if \(ch\.c === '翮'\)[\s\S]*?if \(ch\.c === '藏'\) charWord = 'ㄘㄤˊ';/g,
      "if (ch.c === '耆') charWord = '奇';\n          if (ch.c === '肄') charWord = '意';\n          if (ch.c === '佇') charWord = '住';\n          if (ch.c === '聆') charWord = '靈';\n          if (ch.c === '盹') charWord = '頓';\n          if (ch.c === '瀉') charWord = '謝';"
    )
    .replace(/spokenWord = spokenWord\.replace\(\/乾癟\/g, '甘癟'\);/g, '')
    .replace(/spokenWord = spokenWord\.replace\(\/翹著長喙\/g, '橋著長喙'\);/g, '')
    .replace(/spokenWord = spokenWord\.replace\(\/瞵視昂藏\/g, '瞵視昂ㄘㄤˊ'\);/g, '');
}

midEngine = modernizeKeysAndTitles(midEngine);
readingEngine = modernizeKeysAndTitles(readingEngine);

// Replace LESSON_CHAR_TO_ZHUYIN with L8 complete character map
const l8CharToZhuyin = {
  // 詞語一 7 字
  '水': 'ㄕㄨㄟˇ', '山': 'ㄕㄢ', '土': 'ㄊㄨˇ', '找': 'ㄓㄠˇ',
  '冰': 'ㄅㄧㄥ', '好': 'ㄏㄠˇ', '喝': 'ㄏㄜ',
  // 詞語二 15 詞（含全部字元）
  '部': 'ㄅㄨˋ', '落': 'ㄌㄨㄛˋ', '耆': 'ㄑㄧˊ', '老': 'ㄌㄠˇ',
  '肄': 'ㄧˋ', '業': 'ㄧㄝˋ',
  '佇': 'ㄓㄨˋ', '立': 'ㄌㄧˋ',
  '聆': 'ㄌㄧㄥˊ', '聽': 'ㄊㄧㄥ',
  '黃': 'ㄏㄨㄤˊ', '藤': 'ㄊㄥˊ',
  '彌': 'ㄇㄧˊ', '足': 'ㄗㄨˊ', '珍': 'ㄓㄣ', '貴': 'ㄍㄨㄟˋ',
  '芋': 'ㄩˋ', '葉': 'ㄧㄝˋ',
  '遷': 'ㄑㄧㄢ', '移': 'ㄧˊ',
  '挖': 'ㄨㄚ', '掘': 'ㄐㄩㄝˊ',
  '打': 'ㄉㄚˇ', '盹': 'ㄉㄨㄣˇ',
  '蕨': 'ㄐㄩㄝˊ', '類': 'ㄌㄟˋ',
  '狩': 'ㄕㄡˋ', '獵': 'ㄌㄧㄝˋ',
  '工': 'ㄍㄨㄥ', '寮': 'ㄌㄧㄠˊ',
  '灌': 'ㄍㄨㄢˋ', '溉': 'ㄍㄞˋ',
  '傾': 'ㄑㄧㄥ', '瀉': 'ㄒㄧㄝˋ',
  // 相似字 8 字（補充未出現者）
  '肆': 'ㄙˋ', '蹶': 'ㄐㄩㄝˊ', '獗': 'ㄐㄩㄝˊ', '厥': 'ㄐㄩㄝˊ', '躐': 'ㄌㄧㄝˋ'
};
const lctzStart = midEngine.indexOf('const LESSON_CHAR_TO_ZHUYIN = {');
const lctzEnd = midEngine.indexOf('};', lctzStart) + 2;
midEngine = midEngine.slice(0, lctzStart) +
  'const LESSON_CHAR_TO_ZHUYIN = ' + JSON.stringify(l8CharToZhuyin, null, 2) + ';' +
  midEngine.slice(lctzEnd);

// Fix handwriting_w1 hardcoded (10題) stage labels and empty img guard in midEngine
midEngine = midEngine
  .replace(/1️⃣ 第一階段：看圖詞抄寫 \(10題\)/g, `1️⃣ 第一階段：看圖詞抄寫 (${w1Count}題)`)
  .replace(/2️⃣ 第二階段：看圖選字寫 \(10題\)/g, `2️⃣ 第二階段：看圖選字寫 (${w1Count}題)`)
  .replace(/3️⃣ 第三階段：看圖自主寫 \(10題\)/g, `3️⃣ 第三階段：看圖自主寫 (${w1Count}題)`);

const oldHwImgDiv = `<div style="border-radius:12px; overflow:hidden; border:2px solid #cbd5e1; box-shadow:0 4px 12px rgba(0,0,0,0.08); cursor:pointer;" onclick="openSingleImageModal('\${item.img}', '')">
              <img src="\${item.img}" alt="\${item.word}" style="width:180px; height:120px; object-fit:cover; display:block;">
            </div>`;
const newHwImgDiv = `\${item.img ? \`<div style="border-radius:12px; overflow:hidden; border:2px solid #cbd5e1; box-shadow:0 4px 12px rgba(0,0,0,0.08); cursor:pointer;" onclick="openSingleImageModal('\${item.img}', '')">
              <img src="\${item.img}" alt="\${item.word}" style="width:180px; height:120px; object-fit:cover; display:block;">
            </div>\` : \`<div style="width:180px; height:120px; border-radius:12px; border:2px dashed #94a3b8; background:#ffffff; display:flex; flex-direction:column; align-items:center; justify-content:center; color:#64748b; text-align:center; padding:8px; font-size:12pt;">
              <div style="font-size:22pt; margin-bottom:2px;">📷</div>
              <div>圖片預留區</div>
            </div>\`}`;

if (midEngine.includes(oldHwImgDiv)) {
  midEngine = midEngine.replace(oldHwImgDiv, newHwImgDiv);
} else {
  midEngine = midEngine.replace(
    /<div style="border-radius:12px; overflow:hidden; border:2px solid #cbd5e1;[^>]*onclick="openSingleImageModal\('\$\{item\.img\}', ''\)">\s*<img src="\$\{item\.img\}"[^>]*>\s*<\/div>/,
    newHwImgDiv
  );
}

// Replace sim_zhuyin .. end of UNIT_QUIZ_BANKS
const simZhuyinQs = D.SIMILAR_ITEMS_8.map(s => ({
  type: 'zhuyin_input',
  word: s.wordPrompt,
  targetChar: s.char,
  targetChars: [s.char],
  targetZhuyin: s.zhuyin,
  targetZhuyins: [s.zhuyin],
  q: `請看詞語「${s.wordPrompt}」，輸入目標字【${s.char}】的正確注音：`,
  stem: `請看詞語「${s.wordPrompt}」，輸入目標字【${s.char}】的正確注音：`,
  audioText: s.audioZhuyin,
  ans: s.zhuyin,
  hint: `讀作 ${s.zhuyin}（${s.meaning}）`,
  item: {
    word: s.wordPrompt,
    displayPrompt: s.wordPrompt,
    meaning: s.meaning
  }
}));

const simWriteQs = D.SIMILAR_ITEMS_8.map(s => ({
  type: 'handwriting_sim',
  targetChar: s.char,
  targetChars: [s.char],
  targetZhuyin: s.zhuyin,
  targetZhuyins: [s.zhuyin],
  radical: s.radical,
  group: s.group,
  meaning: s.meaning,
  example: s.stemChar,
  q: `${s.stemChar}`,
  audioText: s.audioChar
}));

const simFillQs = D.MATCH_DATA_PART1.map(item => {
  const letters = ['A', 'B', 'C', 'D', 'E'];
  const ansIdx = item.options.indexOf(item.ans);
  return {
    type: 'choice_fill',
    targetTerm: `【${item.ans}】`,
    wordTitle: `第 ${item.num} 題`,
    item: { word: item.ans, term: item.ans },
    q: item.stem,
    audioText: item.stem.replace(/（　　）/g, '什麼'),
    options: item.options.map((opt, idx) => `（${letters[idx]}）${opt}`),
    ans: ansIdx,
    hint: `請根據語境辨析「${item.options.join(' / ')}」的字義。`
  };
});

const simBankStart = midEngine.indexOf('sim_zhuyin:');
const uqbEnd = midEngine.indexOf('\n  };', simBankStart);
if (simBankStart === -1 || uqbEnd === -1) {
  throw new Error('Could not locate sim_zhuyin / end of UNIT_QUIZ_BANKS');
}

const newSimBanks = `sim_zhuyin: {
      title: '相似字 ‧ 題型一：看詞寫注音（共 ${simZhuyinQs.length} 題・自主評量）',
      category: '相似字評量',
      subCategory: '看詞寫注音',
      mountId: 'sim-unit-quiz-mount',
      nextSubKey: 'sim_write',
      nextTab: 'tab-similar',
      questions: ${JSON.stringify(simZhuyinQs, null, 6)}
    },
    sim_write: {
      title: '相似字 ‧ ✍️ 題型二：看注音寫國字（全 ${simWriteQs.length} 題）',
      category: '相似字評量',
      subCategory: '相似字手寫',
      mountId: 'sim-unit-quiz-mount',
      nextSubKey: 'sim_fill',
      nextTab: 'tab-similar',
      questions: ${JSON.stringify(simWriteQs, null, 6)}
    },
    sim_fill: {
      title: '相似字 ‧ 📝 題型三：情境選字填空（共 ${simFillQs.length} 題・取材自習作 P.51）',
      category: '相似字評量',
      subCategory: '情境選字填空',
      mountId: 'sim-unit-quiz-mount',
      nextSubKey: 'sim_zhuyin',
      nextTab: 'tab-similar',
      questions: ${JSON.stringify(simFillQs, null, 6)}
    }`;

midEngine = midEngine.slice(0, simBankStart) + newSimBanks + midEngine.slice(uqbEnd);

// Update UNIT_QUIZ_BANKS count labels for L8 (w1: 7, w2: 15, notes: 7/10)
midEngine = midEngine
  .replace(/詞語二 ‧ 🎧 測驗一：聽詞選詞（共 14 題）/g, `詞語二 ‧ 🎧 測驗一：聽詞選詞（共 ${w2Count} 題）`)
  .replace(/詞語二 ‧ ⌨️ 測驗二：注音手動輸入（共 14 題）/g, `詞語二 ‧ ⌨️ 測驗二：注音手動輸入（共 ${w2Count} 題）`)
  .replace(/詞語二 ‧ ✍️ 測驗三：看注音寫國字（共 14 題）/g, `詞語二 ‧ ✍️ 測驗三：看注音寫國字（共 ${w2Count} 題）`)
  .replace(/解釋 ‧ 🧩 題型一：詞釋配對測驗（全 25 題）/g, `解釋 ‧ 🧩 題型一：詞釋配對測驗（全 ${notesCount} 題）`)
  .replace(/解釋 ‧ 📝 題型二：注釋文意單選測驗（全 15 題）/g, `解釋 ‧ 📝 題型二：注釋文意單選測驗（全 ${notesChoiceCount} 題）`);

// Update hint text in Words2 empty state / renderWords2QuizView if needed
midEngine = midEngine.replace(/<span style="font-size:16pt; color:#64748b;">本課課文注釋共有 25 則/g, `<span style="font-size:16pt; color:#64748b;">本課課文注釋共有 ${notesCount} 則`);

// ==========================================
// 4. BUILD L8 DATA + RENDERERS JS BLOCK
// ==========================================
const l8DataJs = `
// ==========================================
// 115 國文二上 第八課〈找尋失落的水源〉專屬核心資料庫
// ==========================================
const CURRENT_LESSON_KEY = ${JSON.stringify(D.LESSON_META.lessonKey)};

const WORDS1_DATA = ${JSON.stringify(D.WORDS1_DATA, null, 2)};

const WORDS2_DATA = ${JSON.stringify(D.WORDS2_DATA, null, 2)};

const NOTES_DATA = ${JSON.stringify(D.NOTES_DATA, null, 2)};

const NOTES_CHOICE_DATA = ${JSON.stringify(D.NOTES_CHOICE_DATA, null, 2)};

const SIMILAR_DATA = ${JSON.stringify(D.SIMILAR_DATA, null, 2)};

const MATCH_DATA_PART1 = ${JSON.stringify(D.MATCH_DATA_PART1, null, 2)};

const MATCH_DATA_PART2 = ${JSON.stringify(D.MATCH_DATA_PART2, null, 2)};

const SEQ_DATA = ${JSON.stringify(D.SEQ_DATA, null, 2)};

const QUESTIONS_DATA = [];
`;

const l8RenderersJs = `
// ==========================================
// 115 國文二上 第八課〈找尋失落的水源〉專屬渲染與互動邏輯
// ==========================================
function toggleParaSummary(id) {
  const el = document.getElementById('paraSummary' + id);
  if (!el) return;
  el.style.display = (el.style.display === 'none' || !el.style.display) ? 'block' : 'none';
}

function toggleGuideAns(elId) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.style.display = (el.style.display === 'none' || !el.style.display) ? 'block' : 'none';
}

let allTransOpen = false;
function toggleAllTranslations() {
  allTransOpen = !allTransOpen;
  for (let i = 1; i <= ${D.PARAGRAPHS.length}; i++) {
    const el = document.getElementById('paraSummary' + i);
    if (el) el.style.display = allTransOpen ? 'block' : 'none';
  }
}

// 3 次唸讀計時碼錶（逐段與簡化課文／短句通用）
const paraReadTimers = {};
function toggleParaReadTimer(pid) {
  if (!paraReadTimers[pid]) {
    paraReadTimers[pid] = { running: false, start: 0, interval: null, count: 0 };
  }
  const st = paraReadTimers[pid];
  const btn = document.getElementById('readTimerBtn_' + pid);
  const val = document.getElementById('readTimerVal_' + pid);

  if (!st.running) {
    st.running = true;
    st.start = Date.now();
    if (btn) { btn.textContent = '⏹️ 停止並打卡'; btn.style.background = '#ef4444'; }
    st.interval = setInterval(() => {
      const sec = ((Date.now() - st.start) / 1000).toFixed(1);
      if (val) val.textContent = sec + ' 秒';
    }, 100);
  } else {
    st.running = false;
    clearInterval(st.interval);
    const sec = ((Date.now() - st.start) / 1000).toFixed(1);
    if (val) val.textContent = sec + ' 秒';
    st.count = (st.count % 3) + 1;
    const chip = document.getElementById('readChip_' + pid + '_' + st.count);
    if (chip) {
      chip.textContent = '第' + st.count + '次：' + sec + 's';
      chip.style.background = '#dcfce7';
      chip.style.color = '#166534';
      chip.style.fontWeight = 'bold';
    }
    if (btn) { btn.textContent = '▶️ 開始計時'; btn.style.background = '#10b981'; }
  }
}

// 【Tab 5】解釋卡片：極簡聚焦（僅顯示詞語＋注音＋課文解釋；課文出處預設收合，點選才展開）
function renderNotesCards() {
  const container = document.getElementById('notesListContainer');
  if (!container) return;
  container.innerHTML = NOTES_DATA.map((note, idx) => \`
    <div class="note-card" style="background:#ffffff; border:1.5px solid #cbd5e1; border-radius:12px; padding:16px 20px; box-shadow:0 2px 6px rgba(0,0,0,0.03);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; flex-wrap:wrap; gap:8px;">
        <div style="font-size:20pt; font-weight:bold; color:#0369a1;">
          \${idx + 1}. \${note.term} <span style="font-size:15pt; color:#64748b; font-weight:normal;">（\${note.zhuyin}）</span>
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button type="button" class="tool-btn" onclick="speakText('\${note.term.replace(/'/g, '')}。\${note.def.replace(/'/g, '')}')" style="font-size:13pt; padding:4px 10px;">🔊 朗讀</button>
          <button type="button" class="tool-btn" onclick="toggleNoteSource('noteSrc_\${note.id}', this)" style="font-size:13pt; padding:4px 10px; background:#f0f9ff; color:#0369a1; border-color:#bae6fd;">📖 點選查看課文出處 ▼</button>
          <button type="button" class="tool-btn note-flip-btn" onclick="toggleSingleNoteDef('noteDef_\${note.id}', this)" style="font-size:13pt; padding:4px 10px; background:#fef3c7; color:#92400e; border-color:#fde047;">👁️ 隱藏／顯示解釋</button>
        </div>
      </div>
      <div id="noteDef_\${note.id}" class="note-def-box" style="font-size:18pt; line-height:1.7; color:#1e293b; display:block; background:#f8fafc; border-left:4px solid #0284c7; padding:10px 14px; border-radius:0 8px 8px 0; margin-top:8px;">
        📌 <strong>解釋</strong>：\${note.def}
      </div>
      <div id="noteSrc_\${note.id}" style="display:none; font-size:15.5pt; color:#475569; background:#f0f9ff; border-left:4px solid #38bdf8; padding:8px 14px; border-radius:0 8px 8px 0; margin-top:8px;">
        📖 <strong>課文原句</strong>：\${note.quote}
      </div>
    </div>
  \`).join('');
}

function toggleNoteSource(id, btn) {
  const el = document.getElementById(id);
  if (!el) return;
  const open = el.style.display === 'none';
  el.style.display = open ? 'block' : 'none';
  if (btn) btn.textContent = open ? '📖 收合課文出處 ▲' : '📖 點選查看課文出處 ▼';
}

function toggleSingleNoteDef(id, btn) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.display = (el.style.display === 'none') ? 'block' : 'none';
}

let notesFlipHidden = false;
function toggleNotesFlipMode() {
  notesFlipHidden = !notesFlipHidden;
  document.querySelectorAll('.note-def-box').forEach(el => {
    el.style.display = notesFlipHidden ? 'none' : 'block';
  });
  const btn = document.getElementById('btnNotesFlip');
  if (btn) btn.textContent = notesFlipHidden ? '📖 恢復全部顯示解釋' : '🃏 逐一翻牌自我測驗';
}

function showAllNotesAnswers() {
  notesFlipHidden = false;
  document.querySelectorAll('.note-def-box').forEach(el => { el.style.display = 'block'; });
  const btn = document.getElementById('btnNotesFlip');
  if (btn) btn.textContent = '🃏 逐一翻牌自我測驗';
}

// 【Tab 6】相似字卡片（形音義伸展秀）
function renderSimilarCards() {
  const container = document.getElementById('similarCardsContainer');
  if (!container) return;
  container.innerHTML = SIMILAR_DATA.map((group, gIdx) => \`
    <div class="sim-group-card" style="border:2px solid #ddd6fe; border-radius:12px; background:#faf5ff; padding:18px; margin-bottom:16px;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:10px;">
        <h4 style="font-size:18pt; font-weight:bold; color:#6d28d9; margin:0;">
          第 \${gIdx + 1} 組家族字：【\${group.family}】
        </h4>
        <button type="button" class="tool-btn" onclick="toggleSimGroupHint(\${gIdx})" style="font-size:13pt; padding:4px 12px; background:#ede9fe; color:#5b21b6; border-color:#c4b5fd;">
          💡 收合／展開字形詳解
        </button>
      </div>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:12px;" id="simGroupChars_\${gIdx}">
        \${group.chars.map(c => \`
          <div style="background:#fff; border:1.5px solid #e9d5ff; border-radius:10px; padding:14px; box-shadow:0 2px 5px rgba(0,0,0,0.02);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <span style="font-size:28pt; font-weight:bold; color:#7c3aed;">\${c.char}</span>
              <span style="font-size:17pt; color:#dc2626; font-weight:bold;">\${c.zhuyin}</span>
              <button type="button" class="tool-btn" onclick="speakText('\${c.char}，注音\${c.zhuyin}。\${c.clue}')" style="font-size:12pt; padding:2px 8px;">🔊</button>
            </div>
            <div style="font-size:14pt; color:#475569; margin-bottom:4px;">部首：\${c.radical}部 ｜ \${c.strokes}畫</div>
            <div style="font-size:15.5pt; color:#1e293b; line-height:1.6; margin-bottom:6px;"><strong>釋義：</strong>\${c.clue}</div>
            <div style="font-size:14.5pt; color:#0369a1; background:#f0f9ff; padding:8px 10px; border-radius:6px; line-height:1.6;"><strong>例句：</strong>\${c.example}</div>
          </div>
        \`).join('')}
      </div>
    </div>
  \`).join('');
}

function toggleSimGroupHint(gIdx) {
  const el = document.getElementById('simGroupChars_' + gIdx);
  if (!el) return;
  el.style.display = (el.style.display === 'none') ? 'grid' : 'none';
}

// 【Tab 7】習作配合題（P.52 活用「水」資源 + P.51 形音義選字填空 + 課文脈絡排序 5 階段）
const MATCH_PART2_DICT = ${JSON.stringify(D.WATER_IDIOMS_POOL.map(x => ({ id: x.code, label: x.quote })))};

let matchPart1State = { startTime: Date.now(), isRetryMode: false, retryRound: 0, mastered: false, lockedCorrect: {}, wrongIndices: [], optionOrders: {} };
let matchPart2State = { startTime: Date.now(), isRetryMode: false, retryRound: 0, mastered: false, lockedCorrect: {}, wrongIndices: [], optionOrders: {} };
let l8SeqState = { startTime: Date.now(), isRetryMode: false, retryRound: 0, mastered: false, submitted: false };

function _shuffleArr(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderMatchPart1List() {
  const p1 = document.getElementById('matchPart1List');
  if (!p1) return;
  p1.innerHTML = MATCH_DATA_PART1.map((item, idx) => {
    const isLocked = !!matchPart1State.lockedCorrect[idx];
    const inRetryHidden = matchPart1State.isRetryMode && isLocked;
    if (!matchPart1State.optionOrders[idx]) {
      matchPart1State.optionOrders[idx] = _shuffleArr(item.options);
    }
    const opts = matchPart1State.optionOrders[idx];
    return \`
      <div id="matchPart1Card_\${idx}" style="background:\${isLocked ? '#f0fdf4' : '#fff'}; border:1.5px solid \${isLocked ? '#86efac' : '#e2e8f0'}; border-radius:10px; padding:12px 14px; \${inRetryHidden ? 'opacity:0.72;' : ''}">
        <div style="font-size:16.5pt; color:#1e293b; margin-bottom:8px; line-height:1.7;">
          <strong>\${idx + 1}.</strong> \${item.stem.replace('（　　）', \`
            <select id="matchPart1Select_\${idx}" \${isLocked ? 'disabled' : ''} style="font-size:16pt; padding:2px 8px; border:2px solid \${isLocked ? '#16a34a' : '#0284c7'}; border-radius:6px; font-weight:bold; color:\${isLocked ? '#15803d' : '#0284c7'}; background:\${isLocked ? '#dcfce7' : '#fff'};">
              <option value="">--請選擇--</option>
              \${opts.map(opt => \`<option value="\${opt}" \${isLocked && opt === item.ans ? 'selected' : ''}>\${opt}</option>\`).join('')}
            </select>
          \`)}
        </div>
        <div id="matchPart1Feedback_\${idx}" style="font-size:14pt; font-weight:bold; color:\${isLocked ? '#15803d' : ''}; display:\${isLocked ? 'block' : 'none'};">\${isLocked ? '✅ 已答對鎖定' : ''}</div>
      </div>
    \`;
  }).join('');
}

function renderMatchPart2List() {
  const p2 = document.getElementById('matchPart2List');
  if (!p2) return;
  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
  p2.innerHTML = MATCH_DATA_PART2.map((item, idx) => {
    const isLocked = !!matchPart2State.lockedCorrect[idx];
    if (!matchPart2State.optionOrders[idx]) {
      matchPart2State.optionOrders[idx] = _shuffleArr(MATCH_PART2_DICT);
    }
    const opts = matchPart2State.optionOrders[idx];
    return \`
      <div id="matchPart2Card_\${idx}" style="background:\${isLocked ? '#f0fdf4' : '#fff'}; border:1.5px solid \${isLocked ? '#86efac' : '#fde047'}; border-radius:10px; padding:14px 18px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; \${matchPart2State.isRetryMode && isLocked ? 'opacity:0.72;' : ''}">
        <div style="font-size:17.5pt; color:#1e293b; flex:1; min-width:280px; line-height:1.7;">
          <strong>\${idx + 1}.</strong> \${item.stem}
        </div>
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <button type="button" class="tool-btn" onclick="speakText('\${item.stem.replace(/（　+）/g, '什麼').replace(/'/g, '')}')" style="font-size:13pt; padding:4px 8px;">🔊</button>
          <select id="matchPart2Select_\${idx}" \${isLocked ? 'disabled' : ''} style="font-size:15.5pt; padding:6px 12px; border:2px solid \${isLocked ? '#16a34a' : '#f59e0b'}; border-radius:8px; font-weight:bold; color:\${isLocked ? '#15803d' : '#92400e'}; background:\${isLocked ? '#dcfce7' : '#fff'};">
            <option value="">-- 請選成語 --</option>
            \${opts.map((opt, oIdx) => \`<option value="\${opt.id}" \${isLocked && opt.id === item.ans ? 'selected' : ''}>(\${letters[oIdx]}) \${opt.label}</option>\`).join('')}
          </select>
          <span id="matchPart2Feedback_\${idx}" style="font-size:15pt; font-weight:bold; color:\${isLocked ? '#15803d' : ''};">\${isLocked ? '✅ 已答對鎖定' : ''}</span>
        </div>
      </div>
    \`;
  }).join('');
}

function updateMatchResetLockUI(partNum, locked) {
  const btn = document.getElementById(partNum === 1 ? 'btnMatchPart1Reset' : 'btnMatchPart2Reset');
  if (!btn) return;
  if (locked) {
    btn.style.background = '#cbd5e1';
    btn.style.color = '#475569';
    btn.textContent = '🔒 完成錯題重答後解鎖新一輪';
  } else {
    btn.style.background = '#64748b';
    btn.style.color = '#fff';
    btn.textContent = '🔄 開始新一輪練習';
  }
}

function renderMatchQuestions() {
  matchPart1State = { startTime: Date.now(), isRetryMode: false, retryRound: 0, mastered: false, lockedCorrect: {}, wrongIndices: [], optionOrders: {} };
  matchPart2State = { startTime: Date.now(), isRetryMode: false, retryRound: 0, mastered: false, lockedCorrect: {}, wrongIndices: [], optionOrders: {} };
  renderMatchPart1List();
  renderMatchPart2List();
  ['btnMatchPart1Retry', 'btnMatchPart2Retry'].forEach(id => { const el = document.getElementById(id); if (el) el.style.display = 'none'; });
  ['matchPart1RetryBanner', 'matchPart2RetryBanner'].forEach(id => { const el = document.getElementById(id); if (el) el.style.display = 'none'; });
  updateMatchResetLockUI(1, false);
  updateMatchResetLockUI(2, false);
}

function checkMatchPart1() {
  let wrongIndices = [];
  let wrongLabels = [];
  const targetIndices = matchPart1State.isRetryMode
    ? matchPart1State.wrongIndices
    : MATCH_DATA_PART1.map((_, idx) => idx);

  targetIndices.forEach(idx => {
    const item = MATCH_DATA_PART1[idx];
    const sel = document.getElementById('matchPart1Select_' + idx);
    const fb = document.getElementById('matchPart1Feedback_' + idx);
    if (!sel || !fb) return;
    fb.style.display = 'block';
    if (sel.value === item.ans) {
      matchPart1State.lockedCorrect[idx] = true;
      sel.disabled = true;
      sel.style.borderColor = '#16a34a';
      sel.style.background = '#dcfce7';
      sel.style.color = '#15803d';
      fb.style.color = '#15803d';
      fb.innerText = '✅ 正確！已鎖定';
    } else {
      wrongIndices.push(idx);
      wrongLabels.push(\`第\${idx + 1}題\`);
      fb.style.color = '#b91c1c';
      fb.innerText = '❌ 尚未正確，請透過「🔁 進行錯題重答」再練！';
    }
  });

  const total = MATCH_DATA_PART1.length;
  const totalCorrect = Object.keys(matchPart1State.lockedCorrect).length;
  const durationSec = Math.max(1, Math.round((Date.now() - matchPart1State.startTime) / 1000));
  const res = document.getElementById('matchPart1Result');
  const retryBtn = document.getElementById('btnMatchPart1Retry');
  const banner = document.getElementById('matchPart1RetryBanner');

  let quizStatus = '';
  let noteText = '';
  if (wrongIndices.length === 0) {
    quizStatus = matchPart1State.isRetryMode ? '錯題全對精熟' : '首次即滿分';
    noteText = matchPart1State.isRetryMode ? \`錯題訂正第\${matchPart1State.retryRound}輪後全對精熟\` : '習作P.51一次全對';
    matchPart1State.mastered = true;
    matchPart1State.isRetryMode = false;
    matchPart1State.wrongIndices = [];
    if (retryBtn) retryBtn.style.display = 'none';
    if (banner) banner.style.display = 'none';
    updateMatchResetLockUI(1, false);
    if (res) {
      res.style.color = '#15803d';
      res.innerText = \`🎉 太棒了！全部 \${total} 題皆已答對（得分：100 分 ‧ 狀態：\${quizStatus}），已自動登錄至成績庫，現可進行新一輪練習！\`;
    }
  } else {
    quizStatus = matchPart1State.isRetryMode ? \`錯題重答中(剩\${wrongIndices.length}題)\` : '初測待訂正';
    noteText = matchPart1State.isRetryMode ? \`第\${matchPart1State.retryRound}輪錯題訂正(剩\${wrongIndices.length}題)\` : '習作P.51初測完成';
    matchPart1State.mastered = false;
    matchPart1State.wrongIndices = wrongIndices;
    if (retryBtn) {
      retryBtn.style.display = 'inline-block';
      retryBtn.textContent = \`🔁 進行錯題重答（共 \${wrongIndices.length} 題，直到全對）\`;
    }
    updateMatchResetLockUI(1, true);
    if (res) {
      res.style.color = '#b91c1c';
      res.innerText = \`⚠️ 目前答對 \${totalCorrect} / \${total} 題（尚餘 \${wrongIndices.length} 題需訂正，狀態：\${quizStatus}）。請點「🔁 進行錯題重答」直到全對後，才可開始新一輪！\`;
    }
  }
  sendAssessmentRecord(\`習作 P.51 ‧ 形音義選字填空（共 \${total} 題）\`, totalCorrect, total, wrongLabels, durationSec, noteText, null, quizStatus);
}

function retryMatchPart1() {
  if (!matchPart1State.wrongIndices || matchPart1State.wrongIndices.length === 0) return;
  matchPart1State.isRetryMode = true;
  matchPart1State.retryRound = (matchPart1State.retryRound || 0) + 1;
  matchPart1State.wrongIndices.forEach(idx => {
    matchPart1State.optionOrders[idx] = _shuffleArr(MATCH_DATA_PART1[idx].options);
  });
  renderMatchPart1List();
  const banner = document.getElementById('matchPart1RetryBanner');
  if (banner) {
    banner.style.display = 'block';
    banner.innerText = \`🔁 錯題循環重答中（第 \${matchPart1State.retryRound} 輪訂正・尚有 \${matchPart1State.wrongIndices.length} 題，全部答對後即可解鎖新一輪練習！）\`;
  }
  const retryBtn = document.getElementById('btnMatchPart1Retry');
  if (retryBtn) retryBtn.style.display = 'none';
  const res = document.getElementById('matchPart1Result');
  if (res) res.innerText = '';
}

function revealMatchPart1() {
  MATCH_DATA_PART1.forEach((item, idx) => {
    const sel = document.getElementById('matchPart1Select_' + idx);
    const fb = document.getElementById('matchPart1Feedback_' + idx);
    if (!sel || !fb) return;
    sel.value = item.ans;
    fb.style.display = 'block';
    fb.style.color = '#15803d';
    fb.innerText = '💡 正解：' + item.ans;
  });
}

function resetMatchPart1() {
  if (matchPart1State.wrongIndices && matchPart1State.wrongIndices.length > 0 && !matchPart1State.mastered) {
    alert(\`🔒 尚有 \${matchPart1State.wrongIndices.length} 題錯題未訂正完成！請先點擊「🔁 進行錯題重答」直到全對精熟，再開始新一輪練習。\`);
    return;
  }
  matchPart1State = { startTime: Date.now(), isRetryMode: false, retryRound: 0, mastered: false, lockedCorrect: {}, wrongIndices: [], optionOrders: {} };
  renderMatchPart1List();
  const retryBtn = document.getElementById('btnMatchPart1Retry');
  if (retryBtn) retryBtn.style.display = 'none';
  const banner = document.getElementById('matchPart1RetryBanner');
  if (banner) banner.style.display = 'none';
  const res = document.getElementById('matchPart1Result');
  if (res) res.innerText = '';
  updateMatchResetLockUI(1, false);
}

function checkMatchPart2() {
  let wrongIndices = [];
  let wrongLabels = [];
  const targetIndices = matchPart2State.isRetryMode
    ? matchPart2State.wrongIndices
    : MATCH_DATA_PART2.map((_, idx) => idx);

  targetIndices.forEach(idx => {
    const item = MATCH_DATA_PART2[idx];
    const sel = document.getElementById('matchPart2Select_' + idx);
    const fb = document.getElementById('matchPart2Feedback_' + idx);
    if (!sel || !fb) return;
    if (sel.value === item.ans) {
      matchPart2State.lockedCorrect[idx] = true;
      sel.disabled = true;
      sel.style.borderColor = '#16a34a';
      sel.style.background = '#dcfce7';
      sel.style.color = '#15803d';
      fb.style.color = '#15803d';
      fb.innerText = '✅ 正確！已鎖定';
    } else {
      wrongIndices.push(idx);
      wrongLabels.push(\`第\${idx + 1}題\`);
      fb.style.color = '#b91c1c';
      fb.innerText = '❌ 尚未正確，請進行錯題重答';
    }
  });

  const total = MATCH_DATA_PART2.length;
  const totalCorrect = Object.keys(matchPart2State.lockedCorrect).length;
  const durationSec = Math.max(1, Math.round((Date.now() - matchPart2State.startTime) / 1000));
  const res = document.getElementById('matchPart2Result');
  const retryBtn = document.getElementById('btnMatchPart2Retry');
  const banner = document.getElementById('matchPart2RetryBanner');

  let quizStatus = '';
  let noteText = '';
  if (wrongIndices.length === 0) {
    quizStatus = matchPart2State.isRetryMode ? '錯題全對精熟' : '首次即滿分';
    noteText = matchPart2State.isRetryMode ? \`活用水資源訂正第\${matchPart2State.retryRound}輪後全對精熟\` : '活用水資源一次全對';
    matchPart2State.mastered = true;
    matchPart2State.isRetryMode = false;
    matchPart2State.wrongIndices = [];
    if (retryBtn) retryBtn.style.display = 'none';
    if (banner) banner.style.display = 'none';
    updateMatchResetLockUI(2, false);
    if (res) {
      res.style.color = '#15803d';
      res.innerText = \`🎉 活用「水」資源全數答對（\${total}/\${total} ‧ 100 分 ‧ 狀態：\${quizStatus}），已自動登錄至成績庫，現可進行新一輪練習！\`;
    }
  } else {
    quizStatus = matchPart2State.isRetryMode ? \`錯題重答中(剩\${wrongIndices.length}題)\` : '初測待訂正';
    noteText = matchPart2State.isRetryMode ? \`活用水資源第\${matchPart2State.retryRound}輪訂正(剩\${wrongIndices.length}題)\` : '活用水資源初測完成';
    matchPart2State.mastered = false;
    matchPart2State.wrongIndices = wrongIndices;
    if (retryBtn) {
      retryBtn.style.display = 'inline-block';
      retryBtn.textContent = \`🔁 進行錯題重答（共 \${wrongIndices.length} 題，直到全對）\`;
    }
    updateMatchResetLockUI(2, true);
    if (res) {
      res.style.color = '#b91c1c';
      res.innerText = \`⚠️ 目前答對 \${totalCorrect} / \${total} 題（尚餘 \${wrongIndices.length} 題需訂正，狀態：\${quizStatus}）。請點「🔁 進行錯題重答」直到全對後，才可開始新一輪！\`;
    }
  }
  sendAssessmentRecord(\`習作 P.52 ‧ 活用「水」資源（共 \${total} 題）\`, totalCorrect, total, wrongLabels, durationSec, noteText, null, quizStatus);
}

function retryMatchPart2() {
  if (!matchPart2State.wrongIndices || matchPart2State.wrongIndices.length === 0) return;
  matchPart2State.isRetryMode = true;
  matchPart2State.retryRound = (matchPart2State.retryRound || 0) + 1;
  matchPart2State.wrongIndices.forEach(idx => {
    matchPart2State.optionOrders[idx] = _shuffleArr(MATCH_PART2_DICT);
  });
  renderMatchPart2List();
  const banner = document.getElementById('matchPart2RetryBanner');
  if (banner) {
    banner.style.display = 'block';
    banner.innerText = \`🔁 錯題循環重答中（第 \${matchPart2State.retryRound} 輪訂正・選項已重新洗牌並依序編排 A～F，尚有 \${matchPart2State.wrongIndices.length} 題！）\`;
  }
  const retryBtn = document.getElementById('btnMatchPart2Retry');
  if (retryBtn) retryBtn.style.display = 'none';
  const res = document.getElementById('matchPart2Result');
  if (res) res.innerText = '';
}

function revealMatchPart2() {
  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
  MATCH_DATA_PART2.forEach((item, idx) => {
    const sel = document.getElementById('matchPart2Select_' + idx);
    const fb = document.getElementById('matchPart2Feedback_' + idx);
    if (!sel || !fb) return;
    sel.value = item.ans;
    const opts = matchPart2State.optionOrders[idx] || MATCH_PART2_DICT;
    const visIdx = opts.findIndex(o => o.id === item.ans);
    const visLetter = visIdx >= 0 ? letters[visIdx] : item.ans;
    fb.style.color = '#15803d';
    fb.innerText = '💡 正解：(' + visLetter + ') ' + item.label;
  });
}

function resetMatchPart2() {
  if (matchPart2State.wrongIndices && matchPart2State.wrongIndices.length > 0 && !matchPart2State.mastered) {
    alert(\`🔒 尚有 \${matchPart2State.wrongIndices.length} 題錯題未訂正完成！請先點擊「🔁 進行錯題重答」直到全對精熟，再開始新一輪練習。\`);
    return;
  }
  matchPart2State = { startTime: Date.now(), isRetryMode: false, retryRound: 0, mastered: false, lockedCorrect: {}, wrongIndices: [], optionOrders: {} };
  renderMatchPart2List();
  const retryBtn = document.getElementById('btnMatchPart2Retry');
  if (retryBtn) retryBtn.style.display = 'none';
  const banner = document.getElementById('matchPart2RetryBanner');
  if (banner) banner.style.display = 'none';
  const res = document.getElementById('matchPart2Result');
  if (res) res.innerText = '';
  updateMatchResetLockUI(2, false);
}

// L8 課文脈絡排序互動（5 階段）
let l8SeqPicked = [];
let l8SeqShuffled = [];
function updateL8SeqResetLockUI(locked) {
  const btn = document.getElementById('btnL8SeqReset');
  if (!btn) return;
  if (locked) {
    btn.style.background = '#cbd5e1';
    btn.style.color = '#475569';
    btn.textContent = '🔒 排對後解鎖新一輪';
  } else {
    btn.style.background = '#64748b';
    btn.style.color = '#fff';
    btn.textContent = '🔄 開始新一輪排列';
  }
}
function initL8Seq() {
  l8SeqPicked = [];
  l8SeqShuffled = [...SEQ_DATA].sort(() => Math.random() - 0.5);
  l8SeqState = { startTime: Date.now(), isRetryMode: false, retryRound: 0, mastered: false, submitted: false };
  const retryBtn = document.getElementById('btnL8SeqRetry');
  if (retryBtn) retryBtn.style.display = 'none';
  const banner = document.getElementById('l8SeqRetryBanner');
  if (banner) banner.style.display = 'none';
  updateL8SeqResetLockUI(false);
  renderL8Seq();
}
function renderL8Seq() {
  const grid = document.getElementById('l8SeqCardGrid');
  const bar = document.getElementById('l8SeqAnswerBar');
  if (!grid) return;
  if (bar) {
    bar.textContent = l8SeqPicked.length === 0
      ? '目前排定順序：（尚未點選）'
      : '目前排定順序：' + l8SeqPicked.map((id, i) => \`(\${i + 1}) \${SEQ_DATA.find(x => x.id === id).tag}\`).join(' ➔ ');
  }
  grid.innerHTML = l8SeqShuffled.map(item => {
    const pickedIdx = l8SeqPicked.indexOf(item.id);
    const picked = pickedIdx !== -1;
    return \`
      <button type="button" onclick="toggleL8SeqPick('\${item.id}')" style="text-align:left; padding:14px 18px; border-radius:10px; border:2px solid \${picked ? '#10b981' : '#cbd5e1'}; background:\${picked ? '#ecfdf5' : '#ffffff'}; cursor:pointer; font-family:inherit; font-size:16.5pt; color:#0f172a; line-height:1.6; display:flex; align-items:center; gap:12px;">
        <span style="min-width:44px; height:44px; border-radius:50%; background:\${picked ? '#10b981' : '#e2e8f0'}; color:\${picked ? '#fff' : '#334155'}; display:inline-flex; align-items:center; justify-content:center; font-weight:bold; font-size:16pt; flex-shrink:0;">
          \${picked ? (pickedIdx + 1) : item.tag}
        </span>
        <span><strong>（\${item.tag}）</strong>\${item.text}</span>
      </button>
    \`;
  }).join('');
}
function toggleL8SeqPick(id) {
  const idx = l8SeqPicked.indexOf(id);
  if (idx !== -1) l8SeqPicked.splice(idx, 1);
  else l8SeqPicked.push(id);
  renderL8Seq();
}
function checkL8Seq() {
  const fb = document.getElementById('l8SeqFeedback');
  if (!fb) return;
  const total = SEQ_DATA.length;
  if (l8SeqPicked.length < total) {
    fb.style.color = '#b45309';
    fb.textContent = \`⚠️ 請先依序點選全部 \${total} 張情節卡片！\`;
    return;
  }
  const correctOrder = [...SEQ_DATA].sort((a, b) => a.originalOrder - b.originalOrder).map(x => x.id);
  let matchedCount = 0;
  const wrongTags = [];
  l8SeqPicked.forEach((id, i) => {
    if (id === correctOrder[i]) matchedCount++;
    else wrongTags.push(\`位置\${i + 1}\`);
  });
  const ok = (matchedCount === correctOrder.length);
  const durationSec = Math.max(1, Math.round((Date.now() - l8SeqState.startTime) / 1000));
  const retryBtn = document.getElementById('btnL8SeqRetry');
  const banner = document.getElementById('l8SeqRetryBanner');
  l8SeqState.submitted = true;

  if (ok) {
    const statusVal = l8SeqState.isRetryMode ? '錯題全對精熟' : '首次即滿分';
    l8SeqState.mastered = true;
    l8SeqState.isRetryMode = false;
    if (retryBtn) retryBtn.style.display = 'none';
    if (banner) banner.style.display = 'none';
    updateL8SeqResetLockUI(false);
    fb.style.color = '#15803d';
    fb.textContent = \`🎉 完全正確！脈絡為：甲（前言）➔ 乙（起因）➔ 丙（經過）➔ 丁（影響）➔ 戊（結語）｜狀態：\${statusVal}，已登錄成績庫！\`;
    sendAssessmentRecord(\`課文順序 ‧ 情節脈絡排序（共 \${total} 段）\`, total, total, [], durationSec, statusVal === '錯題全對精熟' ? '課文順序錯題重答精熟' : '課文順序一次排對', null, statusVal);
  } else {
    const statusVal = l8SeqState.isRetryMode ? \`錯題重答中(剩\${wrongTags.length}題)\` : '初測待訂正';
    l8SeqState.mastered = false;
    if (retryBtn) retryBtn.style.display = 'inline-block';
    updateL8SeqResetLockUI(true);
    fb.style.color = '#b91c1c';
    fb.textContent = \`❌ 本次排對 \${matchedCount} / \${total} 個順序（狀態：\${statusVal}）！提示：從靜夜聽聲開始，依序找尋水源、老獵人故事、春水哲理到獵寮水瓶。請點擊「🔁 進行錯題重答」直到全對！\`;
    sendAssessmentRecord(\`課文順序 ‧ 情節脈絡排序（共 \${total} 段）\`, matchedCount, total, wrongTags, durationSec, l8SeqState.isRetryMode ? \`課文順序第\${l8SeqState.retryRound}輪重答\` : '課文順序初測完成', null, statusVal);
  }
}
function retryL8Seq() {
  l8SeqState.isRetryMode = true;
  l8SeqState.retryRound = (l8SeqState.retryRound || 0) + 1;
  l8SeqPicked = [];
  l8SeqShuffled = [...SEQ_DATA].sort(() => Math.random() - 0.5);
  renderL8Seq();
  const banner = document.getElementById('l8SeqRetryBanner');
  if (banner) {
    banner.style.display = 'block';
    banner.textContent = \`🔁 錯題循環重答中（第 \${l8SeqState.retryRound} 輪訂正・請依「前言 ➔ 起因 ➔ 經過 ➔ 影響 ➔ 結語」重新點選 \${SEQ_DATA.length} 張卡片，排對後即可解鎖新一輪！）\`;
  }
  const retryBtn = document.getElementById('btnL8SeqRetry');
  if (retryBtn) retryBtn.style.display = 'none';
  const fb = document.getElementById('l8SeqFeedback');
  if (fb) fb.textContent = '';
}
function revealL8Seq() {
  l8SeqPicked = [...SEQ_DATA].sort((a, b) => a.originalOrder - b.originalOrder).map(x => x.id);
  renderL8Seq();
  const fb = document.getElementById('l8SeqFeedback');
  if (fb) {
    fb.style.color = '#15803d';
    fb.textContent = '💡 正確順序：甲 ➔ 乙 ➔ 丙 ➔ 丁 ➔ 戊';
  }
}
function resetL8Seq() {
  if (l8SeqState.submitted && !l8SeqState.mastered) {
    alert('🔒 尚有課文順序錯誤尚未訂正！請先點擊「🔁 進行錯題重答」直到全部排對，再開始新一輪練習。');
    return;
  }
  const fb = document.getElementById('l8SeqFeedback');
  if (fb) fb.textContent = '';
  initL8Seq();
}
`;

const l8ReadingDataJs = `
const READING_H_DATA = ${JSON.stringify(D.READING_H_DATA, null, 2)};

const READING_L_DATA = ${JSON.stringify(D.READING_L_DATA, null, 2)};
`;

// Assemble complete script
const finalScript = `
<script>
${l8DataJs}
${l8RenderersJs}
${midEngine}
${l8ReadingDataJs}
${readingEngine}
</script>
`;

// Assemble full HTML (include anti-spoiler single-image lightbox overlay)
const imageLightboxHtml = `
  <!-- 單圖放大檢視燈箱（防洩題・隱藏切換箭頭） -->
  <div id="imageLightboxOverlay" style="position:fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(0,0,0,0.85); z-index:10000; display:none; align-items:center; justify-content:center; flex-direction:column;" onclick="if(event.target===this)closeImageLightbox()">
    <div style="position:absolute; top:20px; right:30px; display:flex; gap:16px;">
      <button type="button" class="tool-btn" onclick="closeImageLightbox()" style="background:#ef4444; color:#fff; font-size:16pt; padding:6px 16px; border-radius:8px; border:none;">✕ 關閉</button>
    </div>
    <div style="display:flex; align-items:center; gap:20px; max-width:95vw; max-height:85vh;">
      <button type="button" id="lightboxPrevBtn" class="tool-btn" onclick="switchLightboxImage(-1)" style="display:none; background:rgba(255,255,255,0.25); color:#fff; font-size:28pt; padding:12px 18px; border-radius:50%; border:none; cursor:pointer;">❮</button>
      <div style="text-align:center;">
        <img id="lightboxImage" alt="生活情境放大照片" style="max-width:80vw; max-height:75vh; object-fit:contain; border-radius:8px; box-shadow:0 8px 30px rgba(0,0,0,0.5);" />
        <div id="lightboxCaption" style="color:#fff; font-size:16pt; margin-top:12px; font-weight:bold;"></div>
      </div>
      <button type="button" id="lightboxNextBtn" class="tool-btn" onclick="switchLightboxImage(1)" style="display:none; background:rgba(255,255,255,0.25); color:#fff; font-size:28pt; padding:12px 18px; border-radius:50%; border:none; cursor:pointer;">❯</button>
    </div>
  </div>`;

const fullHtml = `${headAndChrome}
${tabStudyHtml}
${tabAuthorHtml}
${tabWords1Html}
${tabWords2Html}
${tabNotesHtml}
${tabSimilarHtml}
${tabMatchHtml}
${tabReadingLHtml}
${tabReadingHHtml}
${modalsHtml}
${finalScript}
${imageLightboxHtml}
</body>
</html>
`;

// ==========================================
// 5. VALIDATE JAVASCRIPT SYNTAX & LEFTOVERS
// ==========================================
const scStart = fullHtml.lastIndexOf('<script>') + '<script>'.length;
const scEnd = fullHtml.lastIndexOf('</script>');
const jsCode = fullHtml.slice(scStart, scEnd);

console.log('🔍 Validating JavaScript syntax (length:', jsCode.length, 'chars)...');
try {
  new vm.Script(jsCode);
  console.log('✅ JAVASCRIPT SYNTAX VALIDATION PASSED 100%!');
} catch (err) {
  console.error('❌ JAVASCRIPT SYNTAX ERROR:', err);
  process.exit(1);
}

const forbidden = ['張釋之', '司馬遷', '漢文帝', '中渭橋', '梁實秋', '〈鳥〉', '穠纖合度', '羽翮', '生命中的碎珠', '新港國中', '新港資源班', '陳玟君', '老師可以看答案'];
const foundLeaks = forbidden.filter(term => fullHtml.includes(term));
if (foundLeaks.length > 0) {
  console.error('❌ Detected leftover/forbidden references:', foundLeaks);
  process.exit(1);
} else {
  console.log('✅ ZERO LEFTOVER L7/L6/L5/PRIVACY REFERENCES DETECTED!');
}

// Ensure directories exist and write outputs
fs.mkdirSync(path.join(L8_DIR, 'assets', 'images', '詞語一'), { recursive: true });
fs.writeFileSync(L8_HTML_PATH, fullHtml, 'utf8');
console.log('🎉 Written L8 index.html:', L8_HTML_PATH, '(' + fs.statSync(L8_HTML_PATH).size + ' bytes)');

// ==========================================
// 6. GENERATE L8 完整評量題庫彙整_可編輯檔.md
// ==========================================
const mdLines = [
  '# 115 國文二上 第八課 亞榮隆‧撒可努〈找尋失落的水源〉完整評量題庫彙整（可編輯檔）',
  '',
  '---',
  '',
  '## 一、課文全文與段落大意（共 10 段）',
  ...D.PARAGRAPHS.flatMap(p => [
    `### ${p.badge}`,
    `- **課文**：${p.text}`,
    `- **段旨**：${p.summary}`,
    ''
  ]),
  '## 二、詞語一（共 7 字・含生活情境圖片＋短句與簡化課文念讀）',
  ...D.WORDS1_DATA.map((w, i) => `${i + 1}. **${w.word}**（${w.zhuyin}｜圖片：\`${w.img}\`）：${w.meaning}｜生活例句：${w.example}`),
  '',
  '### 短句練習',
  ...D.WORDS1_READING.shortPhrases.map((s, i) => `${i + 1}. ${s}`),
  '',
  '### 簡化課文（4 段）',
  ...D.WORDS1_READING.simplifiedParagraphs.map(sp => `- **${sp.title}**：${sp.text}`),
  '',
  '## 三、詞語二（共 15 組・聚焦「」目標字）',
  ...D.WORDS2_DATA.map((w, i) => `${i + 1}. **${w.labelWord || w.word}**（${w.fullZhuyin}）：${w.meaning}｜例句：${w.example}`),
  '',
  '## 四、課本正式注釋（全 7 條）',
  ...D.NOTES_DATA.map(n => `${n.id}. **${n.term}**（${n.zhuyin}）：${n.def}（原句：${n.quote}）`),
  '',
  '## 五、相似字：形音義伸展秀（習作 P.51・3 組共 8 字）',
  ...D.SIMILAR_DATA.flatMap((g, gi) => [
    `### 第 ${gi + 1} 組：【${g.family}】`,
    ...g.chars.map(c => `- **${c.char}**（${c.zhuyin}，${c.radical}部 ${c.strokes}畫）：${c.clue}｜例句：${c.example}`),
    ''
  ]),
  '## 六、習作配合題：活用「水」資源（習作 P.52・共 6 題）',
  ...D.MATCH_DATA_PART2.map(m => `${m.num}. ${m.stem} ➔ **(${m.ans}) ${m.label}**`),
  '',
  '## 七、課文理解一（低識字易讀版・10 題）',
  ...D.READING_L_DATA.map(q => `${q.id}. [${q.level}] ${q.stem} ➔ 正解：(${['A', 'B', 'C', 'D'][q.answer]}) ${q.options[q.answer]}`),
  '',
  '## 八、課文理解二（普通版・10 題）',
  ...D.READING_H_DATA.map(q => `${q.id}. [${q.level}] ${q.stem} ➔ 正解：(${['A', 'B', 'C', 'D'][q.answer]}) ${q.options[q.answer]}`),
  ''
];

const mdPath = path.join(L8_DIR, 'L8_找尋失落的水源_完整評量題庫彙整_可編輯檔.md');
fs.writeFileSync(mdPath, mdLines.join('\n'), 'utf8');
console.log('📝 Written 題庫彙整檔:', mdPath);
