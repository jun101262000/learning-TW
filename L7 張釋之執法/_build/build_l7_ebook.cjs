// build_l7_ebook.cjs
// 依據 115 國文電子書最新規範（v2.1 + L6 雙軌理解引擎）組裝 L7 司馬遷〈張釋之執法〉完整互動電子書
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const D = require('./l7_data.cjs');

const ROOT = path.resolve(__dirname, '..', '..');
const L6_HTML_PATH = path.join(ROOT, 'L6 鳥', 'index.html');
const L7_DIR = path.join(ROOT, 'L7 張釋之執法');
const L7_HTML_PATH = path.join(L7_DIR, 'index.html');

console.log('📖 Reading L6 engine template from:', L6_HTML_PATH);
const l6 = fs.readFileSync(L6_HTML_PATH, 'utf8');

// Helper to escape strings inside HTML attributes
function escAttr(s) {
  return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// ==========================================
// 1. HEAD + CSS + TOP BAR + NAV + SIDEBAR
// ==========================================
const studyStart = l6.indexOf('<section class="tab-pane active" id="tab-study">');
const readingLEnd = l6.indexOf('</section>', l6.indexOf('<section class="tab-pane" id="tab-reading-l">')) + '</section>'.length;
const scriptTagStart = l6.indexOf('<script>');

if (studyStart === -1 || readingLEnd === -1 || scriptTagStart === -1) {
  throw new Error('Failed to locate structural anchors in L6 index.html');
}

let headAndChrome = l6.slice(0, studyStart);
let modalsHtml = l6.slice(readingLEnd, scriptTagStart);

// Update title & header & nav in headAndChrome
headAndChrome = headAndChrome.replace(
  /<title>[\s\S]*?<\/title>/,
  '<title>⚖️ 國文二上 第7課 司馬遷〈張釋之執法〉數位適性教材系統</title>'
);
headAndChrome = headAndChrome.replace(
  /<span class="site-title">[\s\S]*?<\/span>/,
  '<span class="site-title">⚖️ 第7課 司馬遷〈張釋之執法〉</span>'
);

// Replace nav tabs with L7 9-tab structure (Tab 8 = 課文理解一 易讀版, Tab 9 = 課文理解二 普通版)
const navStart = headAndChrome.indexOf('<nav class="nav-tabs" id="mainNavTabs">');
const navEnd = headAndChrome.indexOf('</nav>', navStart) + '</nav>'.length;
const l7Nav = `<nav class="nav-tabs" id="mainNavTabs">
    <button class="tab-btn active" onclick="switchTab('tab-study', this)">📖 1. 課文研讀</button>
    <button class="tab-btn" onclick="switchTab('tab-author', this)">👤 2. 作家與題解</button>
    <button class="tab-btn" onclick="switchTab('tab-words1', this)">✍️ 3. 詞語一</button>
    <button class="tab-btn" onclick="switchTab('tab-words2', this)">🔍 4. 詞語二</button>
    <button class="tab-btn" onclick="switchTab('tab-notes', this)">💡 5. 解釋</button>
    <button class="tab-btn" onclick="switchTab('tab-similar', this)">🔤 6. 相似字</button>
    <button class="tab-btn" onclick="switchTab('tab-match', this)">🎯 7. 習作配合題</button>
    <button class="tab-btn" onclick="switchTab('tab-reading-l', this)">🌱 8. 課文理解一</button>
    <button class="tab-btn" onclick="switchTab('tab-reading-h', this)">📚 9. 課文理解二</button>
  </nav>`;
headAndChrome = headAndChrome.slice(0, navStart) + l7Nav + headAndChrome.slice(navEnd);

// Clean modal placeholder
modalsHtml = modalsHtml.replace(
  '例：第四課〈愛蓮說〉字詞聚焦與課文意象探討',
  '例：第七課〈張釋之執法〉課文研讀與詞語二練習'
);

// ==========================================
// 2. BUILD ALL 9 SECTIONS FOR L7
// ==========================================

// --- TAB 1: 課文研讀（4 段原文＋語譯＋3次念讀碼錶＋14題活化教學引導提問） ---
const paraCardsHtml = D.PARAGRAPHS.map(p => {
  const safeSpeakOrig = escAttr(p.text);
  const safeSpeakTrans = escAttr(p.translation);
  const qHtml = p.questions.map(q => `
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

  return `
    <article class="para-card" id="paraCard${p.id}" style="background:#ffffff; border:2px solid #cbd5e1; border-radius:14px; padding:20px; margin-bottom:24px; box-shadow:0 3px 10px rgba(0,0,0,0.03);">
      <div class="para-header" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px; border-bottom:1.5px dashed #e2e8f0; padding-bottom:10px;">
        <span class="para-badge" style="background:#0284c7; color:#fff; font-size:14pt; font-weight:bold; padding:4px 14px; border-radius:20px;">
          ${p.badge}
        </span>
        <div class="para-actions" style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="action-btn speech-btn tool-btn" onclick="speakText('${safeSpeakOrig}')">🔊 朗讀原文</button>
          <button type="button" class="action-btn tool-btn" onclick="speakText('${safeSpeakTrans}')">🗣️ 朗讀語譯</button>
          <button type="button" class="action-btn tool-btn" onclick="toggleParaSummary(${p.id})" style="background:#e0f2fe; color:#0369a1; border-color:#7dd3fc;">💡 白話語譯</button>
          <button type="button" class="action-btn tool-btn" onclick="toggleParaSummary('Q${p.id}')" style="background:#fef3c7; color:#92400e; border-color:#fde047;">❓ 段落提問 (${p.questions.length})</button>
        </div>
      </div>

      <div class="para-text" style="font-size:20pt; line-height:2.0; color:#0f172a; margin-bottom:16px; letter-spacing:0.5px;">
        ${p.text}
      </div>

      <div id="paraSummary${p.id}" style="display:none; background:#f0f9ff; border-left:5px solid #0284c7; padding:14px 18px; border-radius:0 10px 10px 0; margin-bottom:16px;">
        <div style="font-size:15pt; font-weight:bold; color:#0369a1; margin-bottom:6px;">📘 逐段白話語譯</div>
        <div style="font-size:17.5pt; line-height:1.85; color:#1e293b;">${p.translation}</div>
      </div>

      <div id="paraSummaryQ${p.id}" style="display:none; background:#fffbeb; border-left:5px solid #f59e0b; padding:14px 18px; border-radius:0 10px 10px 0; margin-bottom:16px;">
        <div style="font-size:15pt; font-weight:bold; color:#b45309; margin-bottom:10px;">💬 課堂引導提問</div>
        ${qHtml}
      </div>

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
          <div class="card-title">📖 1. 課文研讀 ‧ 張釋之執法（司馬遷）</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="tool-btn" onclick="toggleAllTranslations()" id="btnToggleAllTrans" style="background:#e0f2fe; color:#0369a1; border-color:#7dd3fc; font-size:14pt;">📘 一鍵展開/收合全課語譯</button>
            <button type="button" class="tool-btn" onclick="speakText('${escAttr(D.PARAGRAPHS.map(p => p.text).join(''))}')" style="background:#0284c7; color:#fff; border:none; font-size:14pt;">🔊 全課原文朗讀</button>
          </div>
        </div>

        <div style="padding:16px 20px;">
          <div class="para-list" id="studyParaList">
            ${paraCardsHtml}
          </div>

          <!-- 課後統整引導提問 (Q10-Q14) -->
          <div style="background:#f8fafc; border:2px solid #c4b5fd; border-radius:14px; padding:20px; margin-top:24px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
              <h3 style="font-size:19pt; font-weight:bold; color:#5b21b6; margin:0;">🧠 課後統整與深層提問（Q10～Q14）</h3>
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

// --- TAB 2: 作家與題解（司馬遷與《史記》、心智圖總覽） ---
const tabAuthorHtml = `<section class="tab-pane" id="tab-author">
      <div class="card">
        <div class="card-header">
          <div class="card-title">👤 2. 作家與題解 ‧ 司馬遷與〈張釋之執法〉</div>
          <span class="sec-badge">作家專欄 ‧ 題解探究 ‧ 心智架構</span>
        </div>

        <div style="padding:16px 20px;">
          <!-- 作家檔案卡 -->
          <div style="background:#f8fafc; border:2px solid #cbd5e1; border-radius:12px; padding:20px; margin-bottom:22px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:10px;">
              <h3 style="font-size:20pt; font-weight:bold; color:#0369a1; margin:0;">
                🖋️ 作家簡介：司馬遷（西漢 ‧ 字子長）
              </h3>
              <button type="button" class="tool-btn" onclick="speakText('司馬遷，字子長，西漢左馮翊夏陽人，是中國古代最偉大的史學家與文學家。他繼承父親司馬談遺志擔任太史令，因替李陵辯護而遭受宮刑，仍忍辱發憤完成史記。史記是中國第一部紀傳體通史，被魯迅譽為史家之絕唱，無韻之離騷。')">
                🔊 聆聽作家介紹
              </button>
            </div>
            <p style="font-size:18pt; line-height:1.85; color:#1e293b; margin:0 0 14px 0;">
              司馬遷，字<strong>子長</strong>，西漢夏陽（今陝西省韓城市）人，中國歷史上偉大的史學家與文學家。曾任<strong>太史令</strong>，繼承父志撰寫史書；後因替將軍李陵辯護而觸怒漢武帝，遭受宮刑，仍忍辱負重完成百三十篇鉅著《<strong>史記</strong>》。
            </p>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:12px;">
              <div style="background:#fff; border:1.5px solid #bae6fd; border-radius:10px; padding:12px 16px;">
                <div style="font-size:14pt; color:#0284c7; font-weight:bold;">📜 代表鉅著：《史記》</div>
                <div style="font-size:16pt; color:#334155; margin-top:4px;">中國第一部<strong>紀傳體通史</strong>（起自黃帝，迄於漢武帝），為「正史之祖」。</div>
              </div>
              <div style="background:#fff; border:1.5px solid #bae6fd; border-radius:10px; padding:12px 16px;">
                <div style="font-size:14pt; color:#0284c7; font-weight:bold;">📚 五種體例（共 130 篇）</div>
                <div style="font-size:16pt; color:#334155; margin-top:4px;"><strong>本紀</strong>（帝王）、<strong>表</strong>（大事年表）、<strong>書</strong>（典章制度）、<strong>世家</strong>（諸侯）、<strong>列傳</strong>（重要人物）。</div>
              </div>
              <div style="background:#fff; border:1.5px solid #bae6fd; border-radius:10px; padding:12px 16px;">
                <div style="font-size:14pt; color:#0284c7; font-weight:bold;">🏆 文學與史學地位</div>
                <div style="font-size:16pt; color:#334155; margin-top:4px;">魯迅盛讚為「<strong>史家之絕唱，無韻之離騷</strong>」，人物刻畫栩栩如生。</div>
              </div>
            </div>
          </div>

          <!-- 題解與寫作背景 -->
          <div style="background:#f0f9ff; border:2px solid #7dd3fc; border-radius:12px; padding:20px; margin-bottom:22px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:10px;">
              <h3 style="font-size:20pt; font-weight:bold; color:#0369a1; margin:0;">
                ⚖️ 題解與主旨：節選自《史記‧張釋之馮唐列傳》
              </h3>
              <button type="button" class="tool-btn" onclick="speakText('本課選自史記張釋之馮唐列傳，題目由編者所加。記敘漢文帝出巡經過中渭橋時，有縣人受驚跑出驚嚇乘輿馬匹，廷尉張釋之依法判處罰金。文帝盛怒不滿，張釋之據理力爭，闡明法者天子所與天下公共也，以及廷尉天下之平也的法治精神，最終讓文帝心服認同。')">
                🔊 聆聽題解說明
              </button>
            </div>
            <p style="font-size:18pt; line-height:1.85; color:#1e293b; margin:0;">
              本文節選自《史記‧張釋之馮唐列傳》，篇名由編者擬定。全文以精鍊生動的<strong>人物對話</strong>展開，透過「縣人犯蹕驚馬」一案，展現廷尉<strong>張釋之</strong>不畏君王威怒、據理力爭、堅持「<strong>法律之前，人人平等</strong>」與「<strong>司法獨立公正</strong>」的執法精神；同時也刻畫出<strong>漢文帝</strong>能克制個人情緒、察納雅言的明君雅量。
            </p>
          </div>

          <!-- 課文心智圖核心脈絡（依教用心智圖整理） -->
          <div style="background:#ffffff; border:2px solid #cbd5e1; border-radius:12px; padding:20px; margin-bottom:22px;">
            <h3 style="font-size:19pt; font-weight:bold; color:#0f172a; margin:0 0 14px 0;">🗺️ 全課四階段情節心智圖</h3>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:14px;">
              <div style="background:#f0fdf4; border:2px solid #86efac; border-radius:10px; padding:14px;">
                <div style="font-size:16pt; font-weight:bold; color:#166534; margin-bottom:6px;">1️⃣ 事件緣起</div>
                <div style="font-size:15pt; color:#1e293b; line-height:1.6;">
                  • 人：漢文帝、縣人<br>
                  • 時／地：文帝出巡時、中渭橋<br>
                  • 事：縣人犯蹕，乘輿馬驚
                </div>
              </div>
              <div style="background:#eff6ff; border:2px solid #93c5fd; border-radius:10px; padding:14px;">
                <div style="font-size:16pt; font-weight:bold; color:#1d4ed8; margin-bottom:6px;">2️⃣ 審判過程</div>
                <div style="font-size:15pt; color:#1e293b; line-height:1.6;">
                  • 逮捕：使騎捕，屬之廷尉<br>
                  • 供詞：聞蹕匿橋下，以為行過即出<br>
                  • 判決：一人犯蹕，當<strong>罰金</strong>
                </div>
              </div>
              <div style="background:#fef2f2; border:2px solid #fca5a5; border-radius:10px; padding:14px;">
                <div style="font-size:16pt; font-weight:bold; color:#b91c1c; margin-bottom:6px;">3️⃣ 文帝震怒</div>
                <div style="font-size:15pt; color:#1e293b; line-height:1.6;">
                  • 賴吾馬柔和，令他馬固不敗傷我乎？<br>
                  • 乃當之罰金！（對判決不滿）
                </div>
              </div>
              <div style="background:#faf5ff; border:2px solid #d8b4fe; border-radius:10px; padding:14px;">
                <div style="font-size:16pt; font-weight:bold; color:#6d28d9; margin-bottom:6px;">4️⃣ 據理力爭 ➔ 文帝認同</div>
                <div style="font-size:15pt; color:#1e293b; line-height:1.6;">
                  • 天子與天下人應<strong>共同守法</strong><br>
                  • 加重刑罰 ➔ 人民將<strong>不信任</strong>法律<br>
                  • 廷尉傾斜 ➔ 人民<strong>手足無措</strong><br>
                  • 結果：良久，上曰「廷尉當是也」
                </div>
              </div>
            </div>
          </div>

          <!-- 人物語氣對照表 -->
          <div style="background:#fffbeb; border:2px solid #fde047; border-radius:12px; padding:18px 20px;">
            <h3 style="font-size:18pt; font-weight:bold; color:#92400e; margin:0 0 12px 0;">🎭 三位人物語氣與形象對照</h3>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px;">
              <div style="background:#fff; border:1px solid #fde68a; border-radius:8px; padding:12px;">
                <div style="font-size:16pt; font-weight:bold; color:#b45309;">🏃 縣人（犯人）</div>
                <div style="font-size:15pt; color:#334155; margin-top:4px;">語句短促急切 ➔ 惶恐、緊張、害怕（無心之過）</div>
              </div>
              <div style="background:#fff; border:1px solid #fde68a; border-radius:8px; padding:12px;">
                <div style="font-size:16pt; font-weight:bold; color:#b91c1c;">👑 漢文帝</div>
                <div style="font-size:15pt; color:#334155; margin-top:4px;">先盛怒質問、後沉思認同 ➔ 威嚴不滿，終能從善如流、尊重法治</div>
              </div>
              <div style="background:#fff; border:1px solid #fde68a; border-radius:8px; padding:12px;">
                <div style="font-size:16pt; font-weight:bold; color:#0369a1;">⚖️ 張釋之（廷尉）</div>
                <div style="font-size:15pt; color:#334155; margin-top:4px;">條理分明、委婉堅定 ➔ 剛正不阿、不卑不亢、忠於職守</div>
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

// --- TAB 3: 詞語一（7 組，圖片先留空，完整學習區與 6 大題型評量區） ---
const w1Count = D.WORDS1_DATA.length;
const tabWords1Html = `<section class="tab-pane" id="tab-words1">
      <div class="card" id="w1-card" style="border-top:4px solid #0284c7;">
        <div class="card-header" style="flex-wrap:wrap; gap:10px;">
          <div class="card-title">✍️ 3. 詞語一 ‧ 核心基礎詞語專注學習（共 ${w1Count} 組）</div>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <button type="button" class="tool-btn" onclick="toggleWords1ViewMode()" id="btnW1Mode" style="font-size:14pt;">
              📋 一次一組聚焦模式
            </button>
            <button type="button" class="tool-btn" onclick="document.getElementById('w1-quiz-section').scrollIntoView({behavior:'smooth'})" style="background:#0284c7; color:#fff; border:none; font-size:14pt;">
              🎯 前往六大題型評量
            </button>
          </div>
        </div>

        <div style="padding:16px 20px;">
          <p style="font-size:17pt; color:#475569; margin-bottom:14px; line-height:1.6;">
            💡 點選上方<strong>詞語晶片按鈕</strong>或<strong>「◀ 上一組 ／ 下一組 ▶」</strong>，專注精讀本課 ${w1Count} 組核心詞語（大字、注音、生活情境實物圖片、部首筆畫、結構口訣、課文關聯句與生活例句），並可進行下方六大題型評量！
          </p>

          <div style="background:#f8fafc; border:1.5px solid #e2e8f0; border-radius:12px; padding:12px 16px; margin-bottom:16px;">
            <div style="font-size:15pt; font-weight:bold; color:#64748b; margin-bottom:8px;">
              📌 點擊詞語快速切換（共 ${w1Count} 組）：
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

      <div class="card" id="w1-quiz-section" style="border-top:4px solid #f59e0b; margin-top:28px;">
        <div class="card-header" style="flex-wrap:wrap; gap:10px;">
          <div class="card-title">🎯 詞語一 ‧ 延伸能力自主評量（${w1Count} 詞全測・全卷作答後檢核）</div>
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

// --- TAB 4: 詞語二（14 組，完整學習區與 3 大題型評量區） ---
const w2Count = D.WORDS2_DATA.length;
const tabWords2Html = `<section class="tab-pane" id="tab-words2">
      <div class="card">
        <div class="card-header" style="flex-wrap:wrap; gap:10px;">
          <div class="card-title">🔍 4. 詞語二 ‧ 課文核心與多音重點詞語（共 ${w2Count} 詞）</div>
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
            💡 點選上方<strong>詞語按鈕</strong>聚焦精讀本課 ${w2Count} 組重點詞彙（特別留意文言多音字如 上「行」ㄒㄧㄥˊ vs 以為「行」ㄏㄤˊ已過、「屬」ㄓㄨˇ之廷尉、廷尉奏「當」ㄉㄤ），並點擊<strong>「🔊 拼讀語音朗讀」</strong>進行標準逐字拼讀練習！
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

// --- TAB 5: 解釋（全 25 則，極簡視覺聚焦＋點選展開課文出處＋先配合再單選） ---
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

// --- TAB 6: 相似字（形音義伸展秀：2 組字族共 9 字 + 3 大題型評量） ---
const simCount = D.SIMILAR_ITEMS_9.length;
const simFillCount = D.MATCH_DATA_PART1.length;
const tabSimilarHtml = `<section class="tab-pane" id="tab-similar">
      <div class="card" style="border-top: 4px solid #7c3aed; margin-bottom:20px;">
        <div class="card-header" style="background:#f5f3ff; padding:18px 22px; border-radius:10px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div>
            <div style="display:flex; align-items:center; gap:10px;">
              <span style="font-size:28pt;">🔤</span>
              <h2 style="font-size:20pt; font-weight:900; color:#5b21b6; margin:0;">
                6. 相似字 ‧ 形音義伸展秀（習作 P.46）
              </h2>
            </div>
            <p style="font-size:16pt; color:#6b21a8; margin:6px 0 0 0;">
              聚焦辨析【匿／暱／偌／諾】與【誅／銖／殊／株／侏】2 大字族共 ${simCount} 字，配備純注音鍵盤、看注音寫國字與情境選字自主評量！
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
          📚 習作 P.46「二、形音義伸展秀」核心辨析（2 組家族字・共 ${simCount} 字）：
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

// --- TAB 7: 習作配合題（史記名句活用 P.49 + 形音義伸展秀綜合演練 P.46 + 課文脈絡排序） ---
const shijiPoolCardsHtml = D.SHIJI_QUOTES_POOL.map(item => `
  <div style="background:#ffffff; border:1.5px solid #fde047; border-radius:10px; padding:12px 16px;">
    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
      <div style="font-size:17pt; font-weight:bold; color:#92400e;">(${item.code}) ${item.quote}</div>
      <button type="button" class="tool-btn" onclick="speakText('${escAttr(item.quote + '。意思是：' + item.note)}')" style="font-size:12pt; padding:3px 8px;">🔊</button>
    </div>
    <div style="font-size:14.5pt; color:#64748b; margin-top:4px;">📌 釋義：${item.note}</div>
  </div>
`).join('');

const tabMatchHtml = `<section class="tab-pane" id="tab-match">
      <!-- 大題一：習作 P.49 五、史記名句活用 -->
      <div class="card" style="border-top:4px solid #f59e0b; margin-bottom:24px;">
        <div class="card-header" style="flex-wrap:wrap; gap:10px;">
          <div class="card-title">🎯 7. 習作配合題 ‧ 史記名句活用（習作 P.49）</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="tool-btn" onclick="checkMatchPart2()" style="background:#0284c7; color:#fff; border:none; font-size:14pt;">✔️ 檢查作答</button>
            <button type="button" class="tool-btn" onclick="revealMatchPart2()" style="background:#f59e0b; color:#fff; border:none; font-size:14pt;">💡 顯示答案</button>
            <button type="button" class="tool-btn" onclick="resetMatchPart2()" style="background:#64748b; color:#fff; border:none; font-size:14pt;">🔄 重新作答</button>
          </div>
        </div>

        <div style="padding:16px 20px;">
          <p style="font-size:17pt; color:#475569; margin-bottom:14px; line-height:1.6;">
            📜 請根據各題文意，從下方【《史記》名句小辭典】中選出最適當的名句代號填入括弧中：
          </p>

          <div style="background:#fffbeb; border:2px solid #fcd34d; border-radius:12px; padding:16px; margin-bottom:18px;">
            <div style="font-size:15.5pt; font-weight:bold; color:#b45309; margin-bottom:10px;">📚 《史記》名句參考庫（點喇叭聽發音與釋義）：</div>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:10px;">
              ${shijiPoolCardsHtml}
            </div>
          </div>

          <div id="matchPart2List" style="display:flex; flex-direction:column; gap:14px;"></div>
          <div id="matchPart2Result" style="margin-top:16px; font-size:17pt; font-weight:bold;"></div>
        </div>
      </div>

      <!-- 大題二：習作 P.46 形音義伸展秀綜合選字填空 -->
      <div class="card" style="border-top:4px solid #0284c7; margin-bottom:24px;">
        <div class="card-header" style="flex-wrap:wrap; gap:10px;">
          <div class="card-title">📝 大題二：習作 P.46 形音義伸展秀綜合選字填空（共 ${simFillCount} 題）</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="tool-btn" onclick="checkMatchPart1()" style="background:#0284c7; color:#fff; border:none; font-size:14pt;">✔️ 檢查作答</button>
            <button type="button" class="tool-btn" onclick="revealMatchPart1()" style="background:#f59e0b; color:#fff; border:none; font-size:14pt;">💡 顯示答案</button>
            <button type="button" class="tool-btn" onclick="resetMatchPart1()" style="background:#64748b; color:#fff; border:none; font-size:14pt;">🔄 重新作答</button>
          </div>
        </div>

        <div style="padding:16px 20px;">
          <div id="matchPart1List" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(360px, 1fr)); gap:12px;"></div>
          <div id="matchPart1Result" style="margin-top:16px; font-size:17pt; font-weight:bold;"></div>
        </div>
      </div>

      <!-- 大題三：課文脈絡情節排序（依據 L07 心智圖） -->
      <div class="card" style="border-top:4px solid #10b981;">
        <div class="card-header" style="flex-wrap:wrap; gap:10px;">
          <div class="card-title">🧩 大題三：課文事件脈絡排序（起 ➔ 承 ➔ 轉 ➔ 合）</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="tool-btn" onclick="checkL7Seq()" style="background:#10b981; color:#fff; border:none; font-size:14pt;">✔️ 檢查順序</button>
            <button type="button" class="tool-btn" onclick="revealL7Seq()" style="background:#f59e0b; color:#fff; border:none; font-size:14pt;">💡 顯示順序</button>
            <button type="button" class="tool-btn" onclick="resetL7Seq()" style="background:#64748b; color:#fff; border:none; font-size:14pt;">🔄 重新排列</button>
          </div>
        </div>
        <div style="padding:16px 20px;">
          <p style="font-size:16.5pt; color:#475569; margin-bottom:14px;">
            📌 請依課文事件發展的先後順序，依序點擊下方四張情節卡片（1 ➔ 2 ➔ 3 ➔ 4）：
          </p>
          <div id="l7SeqAnswerBar" style="background:#f0fdf4; border:2px dashed #86efac; border-radius:10px; padding:12px 16px; margin-bottom:14px; font-size:16.5pt; font-weight:bold; color:#166534;">
            目前排定順序：（尚未點選）
          </div>
          <div id="l7SeqCardGrid" style="display:grid; grid-template-columns:1fr; gap:12px;"></div>
          <div id="l7SeqFeedback" style="margin-top:14px; font-size:17pt; font-weight:bold;"></div>
        </div>
      </div>

      <div style="text-align:center; margin:30px 0 10px 0;">
        <button type="button" class="tool-btn" onclick="scrollToPageTop()" style="font-size:16pt; padding:10px 28px;">
          🔝 一鍵回到頁面頂端
        </button>
      </div>
    </section>`;

// --- TAB 8: 課文理解一（低識字易讀版 ‧ L） & TAB 9: 課文理解二（普通版 ‧ H） ---
// Reuse L6's exact battle-tested tab-reading-l and tab-reading-h DOM containers so rq_L_* and rq_H_* work 100% natively!
const l6ReadingLStart = l6.indexOf('<section class="tab-pane" id="tab-reading-l">');
const l6ReadingLEnd = l6.indexOf('</section>', l6ReadingLStart) + '</section>'.length;
let tabReadingLHtml = l6.slice(l6ReadingLStart, l6ReadingLEnd);
tabReadingLHtml = tabReadingLHtml
  .replace(/<span>🌱 9\. 課文理解L<\/span>/, '<span>🌱 8. 課文理解一（低識字易讀版）</span>')
  .replace(/易讀特教 ‧ 10題/, '低識字易讀版 ‧ 10題')
  .replace(/課文理解L/g, '課文理解一（易讀版）');

const l6ReadingHStart = l6.indexOf('<section class="tab-pane" id="tab-reading-h">');
const l6ReadingHEnd = l6.indexOf('</section>', l6ReadingHStart) + '</section>'.length;
let tabReadingHHtml = l6.slice(l6ReadingHStart, l6ReadingHEnd);
tabReadingHHtml = tabReadingHHtml
  .replace(/<span>📚 8\. 課文理解H<\/span>/, '<span>📚 9. 課文理解二（普通版）</span>')
  .replace(/進階思維 ‧ 10題/, '普通版 ‧ 10題')
  .replace(/課文理解H/g, '課文理解二（普通版）');

// ==========================================
// 3. ADAPT CORE ENGINE SCRIPT FROM L6 TO L7
// ==========================================
let engineScript = l6.slice(scriptTagStart + '<script>'.length, l6.lastIndexOf('</script>'));

// Slice out L6's top data+renderer block (everything before `const DEFAULT_GAS_URL`) and L6's bottom SENTENCE_JUDGE_DATA block
const gasIdx = engineScript.indexOf('const DEFAULT_GAS_URL');
const rqHIdx = engineScript.indexOf('const READING_H_DATA');
const rqLAfterIdx = engineScript.indexOf('const readingQuizState');
const sentenceIdx = engineScript.indexOf('const SENTENCE_JUDGE_DATA');

if (gasIdx === -1 || rqHIdx === -1 || rqLAfterIdx === -1 || sentenceIdx === -1) {
  throw new Error('Failed to locate script anchors in L6 index.html');
}

let midEngine = engineScript.slice(gasIdx, rqHIdx);
let readingEngine = engineScript.slice(rqLAfterIdx, sentenceIdx);

// 3a. Replace storage keys & lesson metadata in midEngine & readingEngine
function modernizeKeysAndTitles(code) {
  return code
    .replace(/L6_GAS_WEBHOOK/g, 'L7_GAS_WEBHOOK')
    .replace(/L6_USER_SEAT/g, 'L7_USER_SEAT')
    .replace(/L6_TEACHER_SUBMODE/g, 'L7_TEACHER_SUBMODE')
    .replace(/L6_IDENTITY_CONFIRMED/g, 'L7_IDENTITY_CONFIRMED')
    .replace(/l5_class_session_records/g, 'l7_class_session_records')
    .replace(/〈鳥〉今日課堂綜合學習歷程總成績單/g, '〈張釋之執法〉今日課堂綜合學習歷程總成績單')
    .replace(/國文第二冊 第五課〈鳥〉/g, '國文第三冊 第七課〈張釋之執法〉')
    .replace(/新港國中特教國文自製電子書系統/g, '國文數位適性電子書系統')
    .replace(/CURRENT_LESSON_KEY \|\| "L5 鳥"/g, 'CURRENT_LESSON_KEY || "115上B3L7"')
    .replace(/title:\s*'課文理解H'/g, "title: '課文理解二（普通版）'")
    .replace(/title:\s*'課文理解L'/g, "title: '課文理解一（易讀版）'")
    .replace(/if \(tabId === 'tab-match'\) \{[\s\S]*?\}/, "if (tabId === 'tab-match' && typeof renderMatchQuestions === 'function') { renderMatchQuestions(); if (typeof initL7Seq === 'function' && l7SeqShuffled.length === 0) initL7Seq(); }")
    // Replace L6 TTS polyphone overrides with L7 classical Chinese polyphone overrides
    .replace(/str = str\.replace\(\/羽翮\/g, '羽隔'\);/g, "str = str.replace(/屬之廷尉/g, '主之廷尉').replace(/以為行已過/g, '以為航已過').replace(/乘輿/g, '承魚').replace(/犯蹕/g, '犯必').replace(/聞蹕/g, '聞必').replace(/不卑不亢/g, '不卑不抗');")
    .replace(/str = str\.replace\(\/穠纖合度\/g, '農仙合度'\);/g, "str = str.replace(/廷尉奏當/g, '廷尉奏當');")
    .replace(/spokenWord = spokenWord\.replace\(\/羽翮\/g, '羽隔'\);/g, "spokenWord = spokenWord.replace(/屬之廷尉/g, '主之廷尉').replace(/以為行已過/g, '以為航已過').replace(/乘輿/g, '承魚').replace(/犯蹕/g, '犯必').replace(/不卑不亢/g, '不卑不抗');")
    .replace(/spokenWord = spokenWord\.replace\(\/穠纖合度\/g, '農仙合度'\);/g, '');
}

midEngine = modernizeKeysAndTitles(midEngine);
readingEngine = modernizeKeysAndTitles(readingEngine);

// 3b. Replace LESSON_CHAR_TO_ZHUYIN in midEngine with L7 full character map
const l7CharToZhuyin = {
  // 詞語一 7 詞
  '法': 'ㄈㄚˇ', '律': 'ㄌㄩˋ', '案': 'ㄢˋ', '件': 'ㄐㄧㄢˋ',
  '皇': 'ㄏㄨㄤˊ', '帝': 'ㄉㄧˋ', '走': 'ㄗㄡˇ', '罰': 'ㄈㄚˊ',
  '金': 'ㄐㄧㄣ', '公': 'ㄍㄨㄥ', '平': 'ㄆㄧㄥˊ', '出': 'ㄔㄨ', '來': 'ㄌㄞˊ',
  // 詞語二 14 詞
  '贏': 'ㄧㄥˊ', '得': 'ㄉㄜˊ', '上': 'ㄕㄤˋ', '行': 'ㄒㄧㄥˊ',
  '乘': 'ㄔㄥˊ', '輿': 'ㄩˊ', '藏': 'ㄘㄤˊ', '匿': 'ㄋㄧˋ',
  '犯': 'ㄈㄢˋ', '蹕': 'ㄅㄧˋ', '屬': 'ㄓㄨˇ', '之': 'ㄓ',
  '廷': 'ㄊㄧㄥˊ', '尉': 'ㄨㄟˋ', '據': 'ㄐㄩˋ', '理': 'ㄌㄧˇ',
  '力': 'ㄌㄧˋ', '爭': 'ㄓㄥ', '以': 'ㄧˇ', '為': 'ㄨㄟˊ',
  '已': 'ㄧˇ', '過': 'ㄍㄨㄛˋ', '奏': 'ㄗㄡˋ', '當': 'ㄉㄤ',
  '立': 'ㄌㄧˋ', '誅': 'ㄓㄨ', '傾': 'ㄑㄧㄥ', '斜': 'ㄒㄧㄝˊ',
  '陛': 'ㄅㄧˋ', '下': 'ㄒㄧㄚˋ', '抗': 'ㄎㄤˋ', '辯': 'ㄅㄧㄢˋ',
  '不': 'ㄅㄨˋ', '卑': 'ㄅㄟ', '亢': 'ㄎㄤˋ',
  // 相似字 9 字
  '暱': 'ㄋㄧˋ', '偌': 'ㄖㄨㄛˋ', '諾': 'ㄋㄨㄛˋ',
  '銖': 'ㄓㄨ', '殊': 'ㄕㄨ', '株': 'ㄓㄨ', '侏': 'ㄓㄨ'
};
const lctzStart = midEngine.indexOf('const LESSON_CHAR_TO_ZHUYIN = {');
const lctzEnd = midEngine.indexOf('};', lctzStart) + 2;
midEngine = midEngine.slice(0, lctzStart) +
  'const LESSON_CHAR_TO_ZHUYIN = ' + JSON.stringify(l7CharToZhuyin, null, 2) + ';' +
  midEngine.slice(lctzEnd);

// 3c. Replace UNIT_QUIZ_BANKS's titles & sim_zhuyin / sim_write / sim_fill banks cleanly
const simZhuyinQs = D.SIMILAR_ITEMS_9.map(s => ({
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

const simWriteQs = D.SIMILAR_ITEMS_9.map(s => ({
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

// Replace sim_zhuyin .. end of UNIT_QUIZ_BANKS in midEngine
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
      title: '相似字 ‧ 📝 題型三：情境選字填空（共 ${simFillQs.length} 題・取材自習作 P.46）',
      category: '相似字評量',
      subCategory: '情境選字填空',
      mountId: 'sim-unit-quiz-mount',
      nextSubKey: 'sim_zhuyin',
      nextTab: 'tab-similar',
      questions: ${JSON.stringify(simFillQs, null, 6)}
    }`;

midEngine = midEngine.slice(0, simBankStart) + newSimBanks + midEngine.slice(uqbEnd);

// Update UNIT_QUIZ_BANKS count labels for w1 (7題), w2 (14題), notes (25題/15題)
midEngine = midEngine
  .replace(/詞語一 ‧ 1️⃣ 圖詞配對（共 10 題）/g, `詞語一 ‧ 1️⃣ 圖詞配對（共 ${w1Count} 題）`)
  .replace(/詞語一 ‧ 2️⃣ 聽詞選詞（共 10 題）/g, `詞語一 ‧ 2️⃣ 聽詞選詞（共 ${w1Count} 題）`)
  .replace(/詞語一 ‧ 3️⃣ 積木選字（共 10 題）/g, `詞語一 ‧ 3️⃣ 積木選字（共 ${w1Count} 題）`)
  .replace(/詞語一 ‧ 4️⃣ 課本填空（共 10 題）/g, `詞語一 ‧ 4️⃣ 課本填空（共 ${w1Count} 題）`)
  .replace(/詞語一 ‧ 5️⃣ 生活填空（共 10 題）/g, `詞語一 ‧ 5️⃣ 生活填空（共 ${w1Count} 題）`)
  .replace(/第一階段：看圖詞抄寫・共 10 題/g, `第一階段：看圖詞抄寫・共 ${w1Count} 題`)
  .replace(/第二階段：看圖選字寫・共 10 題/g, `第二階段：看圖選字寫・共 ${w1Count} 題`)
  .replace(/第三階段：看圖自主寫・共 10 題/g, `第三階段：看圖自主寫・共 ${w1Count} 題`)
  .replace(/詞語二 ‧ 🎧 測驗一：聽詞選詞（共 16 題）/g, `詞語二 ‧ 🎧 測驗一：聽詞選詞（共 ${w2Count} 題）`)
  .replace(/詞語二 ‧ ⌨️ 測驗二：注音手動輸入（共 16 題）/g, `詞語二 ‧ ⌨️ 測驗二：注音手動輸入（共 ${w2Count} 題）`)
  .replace(/詞語二 ‧ ✍️ 測驗三：看注音寫國字（共 16 題）/g, `詞語二 ‧ ✍️ 測驗三：看注音寫國字（共 ${w2Count} 題）`)
  .replace(/解釋 ‧ 🧩 題型一：詞釋配對測驗（全 22 題）/g, `解釋 ‧ 🧩 題型一：詞釋配對測驗（全 ${notesCount} 題）`)
  .replace(/解釋 ‧ 📝 題型二：注釋文意單選測驗（全 15 題）/g, `解釋 ‧ 📝 題型二：注釋文意單選測驗（全 ${notesChoiceCount} 題）`);

// 3d. Enhance empty-image placeholder in choice_img (w1_match) AND Words1 Focus Card so img: '' renders cleanly with zero broken images!
const oldChoiceImgBox = `<div style="border-radius:12px; overflow:hidden; border:2px solid #cbd5e1; box-shadow:0 4px 12px rgba(0,0,0,0.08); cursor:pointer;" onclick="openSingleImageModal('\${qObj.img}', '')">
              <img src="\${qObj.img}" alt="\${qObj.item.word}" style="width:220px; font-size:24pt; letter-spacing:2px; height:140px; object-fit:cover; display:block;">
            </div>`;
const newChoiceImgBox = `\${qObj.img ? \`<div style="border-radius:12px; overflow:hidden; border:2px solid #cbd5e1; box-shadow:0 4px 12px rgba(0,0,0,0.08); cursor:pointer;" onclick="openSingleImageModal('\${qObj.img}', '')">
              <img src="\${qObj.img}" alt="\${qObj.item.word}" style="width:220px; height:140px; object-fit:cover; display:block;">
            </div>\` : \`<div style="width:220px; height:140px; border-radius:12px; border:2px dashed #94a3b8; background:#f8fafc; display:flex; flex-direction:column; align-items:center; justify-content:center; color:#64748b; text-align:center; padding:10px; font-size:13pt; line-height:1.4;">
              <div style="font-size:24pt; margin-bottom:4px;">📷</div>
              <div>圖片待補<br><span style="font-size:11pt; color:#94a3b8;">（請依釋義與語音作答）</span></div>
            </div>\`}`;

if (midEngine.includes(oldChoiceImgBox)) {
  midEngine = midEngine.replace(oldChoiceImgBox, newChoiceImgBox);
} else {
  console.warn('Note: exact oldChoiceImgBox not matched; applying regex fallback');
  midEngine = midEngine.replace(
    /<div style="border-radius:12px; overflow:hidden; border:2px solid #cbd5e1;[^>]*onclick="openSingleImageModal\('\$\{qObj\.img\}', ''\)">\s*<img src="\$\{qObj\.img\}"[^>]*>\s*<\/div>/,
    newChoiceImgBox
  );
}

// Also ensure Words1 Focus Card shows a dignified empty image frame when !item.img
midEngine = midEngine.replace(
  /grid-template-columns:\$\{item\.img \? 'repeat\(auto-fit, minmax\(300px, 1fr\)\)' : '1fr'\}/g,
  `grid-template-columns:repeat(auto-fit, minmax(300px, 1fr))`
);
midEngine = midEngine.replace(
  /\$\{item\.img \? `([\s\S]*?)` : ''\}/,
  (match, inner) => `\${item.img ? \`${inner}\` : \`<div style="background:#f8fafc; border:2.5px dashed #94a3b8; border-radius:14px; min-height:240px; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:24px; color:#64748b; text-align:center;">
    <div style="font-size:38pt; margin-bottom:8px;">📷</div>
    <div style="font-size:16pt; font-weight:bold; color:#475569;">詞語一圖片預留區</div>
    <div style="font-size:13.5pt; color:#94a3b8; margin-top:6px;">尚未放入實物照片（預留檔名：assets/images/詞語一/\${item.word}.jpg）</div>
  </div>\`}`
);

// Make sure DOMContentLoaded initializes both L7 reading quizzes and L7 renderers
midEngine = midEngine.replace(
  "if (typeof initSeqCards === 'function') initSeqCards();",
  "if (typeof initSeqCards === 'function') initSeqCards(); if (typeof initL7Seq === 'function') initL7Seq();"
);

// Check if readingEngine calls initReadingQuiz on tab switch or DOMContentLoaded
if (!readingEngine.includes("initReadingQuiz('L'")) {
  // We'll call initReadingQuiz('L') and initReadingQuiz('H') on DOMContentLoaded safely below
}

// ==========================================
// 4. BUILD L7 DATA + RENDERERS JS BLOCK
// ==========================================
const l7DataJs = `
// ==========================================
// 115 國文二上 第七課〈張釋之執法〉專屬核心資料庫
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

const l7RenderersJs = `
// ==========================================
// 115 國文二上 第七課〈張釋之執法〉專屬渲染與互動邏輯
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
  for (let i = 1; i <= 4; i++) {
    const el = document.getElementById('paraSummary' + i);
    if (el) el.style.display = allTransOpen ? 'block' : 'none';
  }
}

// 3 次唸讀計時碼錶（逐段獨立計時）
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

// 【Tab 7】習作配合題（P.49 史記名句活用 + P.46 形音義選字填空 + 課文脈絡排序）
function renderMatchQuestions() {
  const p1 = document.getElementById('matchPart1List');
  if (p1) {
    p1.innerHTML = MATCH_DATA_PART1.map((item, idx) => \`
      <div style="background:#fff; border:1.5px solid #e2e8f0; border-radius:10px; padding:12px 14px;">
        <div style="font-size:16.5pt; color:#1e293b; margin-bottom:8px; line-height:1.7;">
          <strong>\${idx + 1}.</strong> \${item.stem.replace('（　　）', \`
            <select id="matchPart1Select_\${idx}" style="font-size:16pt; padding:2px 8px; border:2px solid #0284c7; border-radius:6px; font-weight:bold; color:#0284c7;">
              <option value="">--請選擇--</option>
              \${item.options.map(opt => \`<option value="\${opt}">\${opt}</option>\`).join('')}
            </select>
          \`)}
        </div>
        <div id="matchPart1Feedback_\${idx}" style="font-size:14pt; font-weight:bold; display:none;"></div>
      </div>
    \`).join('');
  }

  const p2 = document.getElementById('matchPart2List');
  if (p2) {
    p2.innerHTML = MATCH_DATA_PART2.map((item, idx) => \`
      <div style="background:#fff; border:1.5px solid #fde047; border-radius:10px; padding:14px 18px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
        <div style="font-size:17.5pt; color:#1e293b; flex:1; min-width:280px; line-height:1.7;">
          <strong>\${idx + 1}.</strong> \${item.stem}
        </div>
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <button type="button" class="tool-btn" onclick="speakText('\${item.stem.replace(/（　+）/g, '什麼').replace(/'/g, '')}')" style="font-size:13pt; padding:4px 8px;">🔊</button>
          <select id="matchPart2Select_\${idx}" style="font-size:15.5pt; padding:6px 12px; border:2px solid #f59e0b; border-radius:8px; font-weight:bold; color:#92400e;">
            <option value="">-- 請選名句 --</option>
            <option value="A">(A) 無顏見江東父老</option>
            <option value="B">(B) 智者千慮，必有一失</option>
            <option value="C">(C) 當斷不斷，反受其亂</option>
            <option value="D">(D) 忠言逆耳利於行，良藥苦口利於病</option>
          </select>
          <span id="matchPart2Feedback_\${idx}" style="font-size:15pt; font-weight:bold;"></span>
        </div>
      </div>
    \`).join('');
  }
}

function checkMatchPart1() {
  let correct = 0;
  MATCH_DATA_PART1.forEach((item, idx) => {
    const sel = document.getElementById('matchPart1Select_' + idx);
    const fb = document.getElementById('matchPart1Feedback_' + idx);
    if (!sel || !fb) return;
    fb.style.display = 'block';
    if (sel.value === item.ans) {
      correct++;
      fb.style.color = '#15803d';
      fb.innerText = '✅ 正確！';
    } else {
      fb.style.color = '#b91c1c';
      fb.innerText = '❌ 需訂正（正解：' + item.ans + '）';
    }
  });
  const res = document.getElementById('matchPart1Result');
  if (res) {
    res.style.color = correct === MATCH_DATA_PART1.length ? '#15803d' : '#0369a1';
    res.innerText = \`🎉 檢查結果：答對 \${correct} / \${MATCH_DATA_PART1.length} 題（得分：\${Math.round((correct / MATCH_DATA_PART1.length) * 100)} 分）\`;
  }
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
  MATCH_DATA_PART1.forEach((_, idx) => {
    const sel = document.getElementById('matchPart1Select_' + idx);
    const fb = document.getElementById('matchPart1Feedback_' + idx);
    if (sel) sel.value = '';
    if (fb) fb.style.display = 'none';
  });
  const res = document.getElementById('matchPart1Result');
  if (res) res.innerText = '';
}

function checkMatchPart2() {
  let correct = 0;
  MATCH_DATA_PART2.forEach((item, idx) => {
    const sel = document.getElementById('matchPart2Select_' + idx);
    const fb = document.getElementById('matchPart2Feedback_' + idx);
    if (!sel || !fb) return;
    if (sel.value === item.ans) {
      correct++;
      fb.style.color = '#15803d';
      fb.innerText = '✅ 正確！';
    } else {
      fb.style.color = '#b91c1c';
      fb.innerText = '❌ 正解：(' + item.ans + ') ' + item.label;
    }
  });
  const res = document.getElementById('matchPart2Result');
  if (res) {
    const score = Math.round((correct / MATCH_DATA_PART2.length) * 100);
    res.style.color = correct === MATCH_DATA_PART2.length ? '#15803d' : '#92400e';
    res.innerText = \`🎉 史記名句活用檢查結果：答對 \${correct} / \${MATCH_DATA_PART2.length} 題（得分：\${score} 分）\`;
  }
}

function revealMatchPart2() {
  MATCH_DATA_PART2.forEach((item, idx) => {
    const sel = document.getElementById('matchPart2Select_' + idx);
    const fb = document.getElementById('matchPart2Feedback_' + idx);
    if (!sel || !fb) return;
    sel.value = item.ans;
    fb.style.color = '#15803d';
    fb.innerText = '💡 正解：(' + item.ans + ') ' + item.label;
  });
}

function resetMatchPart2() {
  MATCH_DATA_PART2.forEach((_, idx) => {
    const sel = document.getElementById('matchPart2Select_' + idx);
    const fb = document.getElementById('matchPart2Feedback_' + idx);
    if (sel) sel.value = '';
    if (fb) fb.innerText = '';
  });
  const res = document.getElementById('matchPart2Result');
  if (res) res.innerText = '';
}

// L7 課文脈絡排序互動
let l7SeqPicked = [];
let l7SeqShuffled = [];
function initL7Seq() {
  l7SeqPicked = [];
  l7SeqShuffled = [...SEQ_DATA].sort(() => Math.random() - 0.5);
  renderL7Seq();
}
function renderL7Seq() {
  const grid = document.getElementById('l7SeqCardGrid');
  const bar = document.getElementById('l7SeqAnswerBar');
  if (!grid) return;
  if (bar) {
    bar.textContent = l7SeqPicked.length === 0
      ? '目前排定順序：（尚未點選）'
      : '目前排定順序：' + l7SeqPicked.map((id, i) => \`(\${i + 1}) \${SEQ_DATA.find(x => x.id === id).tag}\`).join(' ➔ ');
  }
  grid.innerHTML = l7SeqShuffled.map(item => {
    const pickedIdx = l7SeqPicked.indexOf(item.id);
    const picked = pickedIdx !== -1;
    return \`
      <button type="button" onclick="toggleL7SeqPick('\${item.id}')" style="text-align:left; padding:14px 18px; border-radius:10px; border:2px solid \${picked ? '#10b981' : '#cbd5e1'}; background:\${picked ? '#ecfdf5' : '#ffffff'}; cursor:pointer; font-family:inherit; font-size:16.5pt; color:#0f172a; line-height:1.6; display:flex; align-items:center; gap:12px;">
        <span style="min-width:44px; height:44px; border-radius:50%; background:\${picked ? '#10b981' : '#e2e8f0'}; color:\${picked ? '#fff' : '#334155'}; display:inline-flex; align-items:center; justify-content:center; font-weight:bold; font-size:16pt; flex-shrink:0;">
          \${picked ? (pickedIdx + 1) : item.tag}
        </span>
        <span><strong>（\${item.tag}）</strong>\${item.text}</span>
      </button>
    \`;
  }).join('');
}
function toggleL7SeqPick(id) {
  const idx = l7SeqPicked.indexOf(id);
  if (idx !== -1) l7SeqPicked.splice(idx, 1);
  else l7SeqPicked.push(id);
  renderL7Seq();
}
function checkL7Seq() {
  const fb = document.getElementById('l7SeqFeedback');
  if (!fb) return;
  if (l7SeqPicked.length < SEQ_DATA.length) {
    fb.style.color = '#b45309';
    fb.textContent = '⚠️ 請先依序點選全部 4 張情節卡片！';
    return;
  }
  const correctOrder = [...SEQ_DATA].sort((a, b) => a.originalOrder - b.originalOrder).map(x => x.id);
  const ok = l7SeqPicked.every((id, i) => id === correctOrder[i]);
  if (ok) {
    fb.style.color = '#15803d';
    fb.textContent = '🎉 完全正確！事件脈絡為：乙（事件緣起）➔ 丁（依法審判）➔ 甲（文帝震怒）➔ 丙（據理力爭與認同）';
  } else {
    fb.style.color = '#b91c1c';
    fb.textContent = '❌ 順序再想一想喔！提示：先從中渭橋驚馬開始，再審判罰金、文帝發怒，最後張釋之據理力爭。';
  }
}
function revealL7Seq() {
  l7SeqPicked = [...SEQ_DATA].sort((a, b) => a.originalOrder - b.originalOrder).map(x => x.id);
  renderL7Seq();
  const fb = document.getElementById('l7SeqFeedback');
  if (fb) {
    fb.style.color = '#15803d';
    fb.textContent = '💡 正確順序：乙 ➔ 丁 ➔ 甲 ➔ 丙';
  }
}
function resetL7Seq() {
  const fb = document.getElementById('l7SeqFeedback');
  if (fb) fb.textContent = '';
  initL7Seq();
}
`;

const l7ReadingDataJs = `
const READING_H_DATA = ${JSON.stringify(D.READING_H_DATA, null, 2)};

const READING_L_DATA = ${JSON.stringify(D.READING_L_DATA, null, 2)};
`;

// Assemble complete script
const finalScript = `
<script>
${l7DataJs}
${l7RenderersJs}
${midEngine}
${l7ReadingDataJs}
${readingEngine}
</script>
`;

// Assemble full HTML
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

// Check for leftover L6/L5 lesson names
const forbidden = ['梁實秋', '〈鳥〉', '穠纖合度', '羽翮', '蹓躂', '生命中的碎珠', '新港國中', '新港資源班', '陳玟君'];
const foundLeaks = forbidden.filter(term => fullHtml.includes(term));
if (foundLeaks.length > 0) {
  console.warn('⚠️ Detected leftover references:', foundLeaks);
} else {
  console.log('✅ ZERO LEFTOVER L6/L5/PRIVACY REFERENCES DETECTED!');
}

// Ensure directories exist and write outputs
fs.mkdirSync(path.join(L7_DIR, 'assets', 'images', '詞語一'), { recursive: true });
fs.writeFileSync(L7_HTML_PATH, fullHtml, 'utf8');
console.log('🎉 Written L7 index.html:', L7_HTML_PATH, '(' + fs.statSync(L7_HTML_PATH).size + ' bytes)');

// ==========================================
// 6. GENERATE L7 完整評量題庫彙整_可編輯檔.md
// ==========================================
const mdLines = [
  '# 115 國文二上 第七課 司馬遷〈張釋之執法〉完整評量題庫彙整（可編輯檔）',
  '',
  '---',
  '',
  '## 一、課文與語譯（共 4 段）',
  ...D.PARAGRAPHS.flatMap(p => [
    `### ${p.badge}`,
    `- **原文**：${p.text}`,
    `- **語譯**：${p.translation}`,
    ''
  ]),
  '## 二、詞語一（共 7 組・含情境圖片）',
  ...D.WORDS1_DATA.map((w, i) => `${i + 1}. **${w.word}**（${w.zhuyin}）：${w.meaning}｜生活例句：${w.example}`),
  '',
  '## 三、詞語二（共 14 組）',
  ...D.WORDS2_DATA.map((w, i) => `${i + 1}. **${w.labelWord || w.word}**（${w.fullZhuyin}）：${w.meaning}｜原句：${w.quote}`),
  '',
  '## 四、課文正式注釋（全 25 條）',
  ...D.NOTES_DATA.map(n => `${n.id}. **${n.term}**（${n.zhuyin}）：${n.def}（原句：${n.quote}）`),
  '',
  '## 五、相似字：形音義伸展秀（習作 P.46・2 組共 9 字）',
  ...D.SIMILAR_DATA.flatMap((g, gi) => [
    `### 第 ${gi + 1} 組：【${g.family}】`,
    ...g.chars.map(c => `- **${c.char}**（${c.zhuyin}，${c.radical}部 ${c.strokes}畫）：${c.clue}｜例句：${c.example}`),
    ''
  ]),
  '## 六、習作配合題：史記名句活用（習作 P.49・共 4 題）',
  ...D.MATCH_DATA_PART2.map(m => `${m.num}. ${m.stem} ➔ **(${m.ans}) ${m.label}**`),
  '',
  '## 七、課文理解一（低識字易讀版・10 題）',
  ...D.READING_L_DATA.map(q => `${q.id}. [${q.level}] ${q.stem} ➔ 正解：(${['A', 'B', 'C', 'D'][q.answer]}) ${q.options[q.answer]}`),
  '',
  '## 八、課文理解二（普通版・10 題）',
  ...D.READING_H_DATA.map(q => `${q.id}. [${q.level}] ${q.stem} ➔ 正解：(${['A', 'B', 'C', 'D'][q.answer]}) ${q.options[q.answer]}`),
  ''
];

const mdPath = path.join(L7_DIR, 'L7_張釋之執法_完整評量題庫彙整_可編輯檔.md');
fs.writeFileSync(mdPath, mdLines.join('\n'), 'utf8');
console.log('📝 Written题庫彙整檔:', mdPath);
