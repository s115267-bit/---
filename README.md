<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>甄嬛傳：下句是什麼？｜清宮接龍小遊戲</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@500;700;900&display=swap"
    rel="stylesheet"
  />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div class="lattice-bg" aria-hidden="true"></div>

  <main class="palace-wrapper">
    <!-- 卷軸上軸 -->
    <div class="scroll-roller scroll-top" aria-hidden="true">
      <span class="knob"></span>
      <span class="rod"></span>
      <span class="knob"></span>
    </div>

    <section class="scroll-body" aria-live="polite">
      <!-- 頁首資訊列 -->
      <header class="palace-header">
        <div class="seal-badge" title="甄學認證">甄學<br />御製</div>
        <div class="title-group">
          <p class="eyebrow">紫禁城深夜馬拉松・迷因接龍挑戰</p>
          <h1>甄嬛傳：下句是什麼？</h1>
        </div>
      </header>

      <!-- 開始畫面 -->
      <div id="start-screen" class="screen active">
        <div class="edict-card">
          <p class="edict-text">
            本宮今日心情尚可，特命你前來接龍。共 <strong>10 題</strong>，每題限時
            <strong>10 秒</strong>，答對加 <strong>10 分</strong>，答錯或逾時皆不給分。
            別在殿前露怯——畢竟「<span class="meme-inline">賤人就是矯情</span>」，但答錯可是會被賞一丈紅的。
          </p>
          <ul class="rules-list">
            <li>題庫收錄 32 句經典台詞，每次隨機抽 10 題</li>
            <li>作答後立即顯示正確出處與宮廷講評</li>
            <li>支援手機觸控與鍵盤（1–4 / A–D 選答案，Enter 下一題）</li>
          </ul>
        </div>
        <button id="start-btn" class="btn-gold" type="button">
          欽此，開始入宮
        </button>
      </div>

      <!-- 遊戲畫面 -->
      <div id="game-screen" class="screen">
        <div class="hud">
          <div class="hud-item">
            <span class="hud-label">題數</span>
            <strong id="q-progress">1 / 10</strong>
          </div>
          <div class="hud-item">
            <span class="hud-label">分數</span>
            <strong id="score-display">0</strong>
          </div>
          <div class="hud-item timer-box">
            <span class="hud-label">倒數</span>
            <strong id="timer-display">10.0s</strong>
          </div>
        </div>

        <div class="timer-track" aria-hidden="true">
          <div id="timer-bar" class="timer-bar"></div>
        </div>

        <article class="quote-card">
          <div class="quote-meta">
            <span id="character-tag" class="tag">角色提示</span>
            <span id="episode-tag" class="tag tag-muted">待揭曉</span>
          </div>
          <blockquote id="quote-prefix" class="quote-prefix"></blockquote>
          <p class="quote-blank">下句是：＿＿＿＿＿＿</p>
        </article>

        <div id="options-grid" class="options-grid" role="group" aria-label="作答選項"></div>

        <div id="feedback-panel" class="feedback-panel hidden">
          <div class="feedback-header">
            <span id="feedback-badge" class="feedback-badge"></span>
            <span id="feedback-points" class="feedback-points"></span>
          </div>
          <p id="feedback-answer" class="feedback-answer"></p>
          <p id="feedback-note" class="feedback-note"></p>
          <button id="next-btn" class="btn-crimson" type="button">下一題</button>
        </div>
      </div>

      <!-- 結算畫面 -->
      <div id="result-screen" class="screen">
        <div class="result-banner">
          <div class="vermilion-stamp" id="result-stamp">御賜</div>
          <p class="result-subtitle">本局甄學考核完畢</p>
          <h2 id="rank-title" class="rank-title"></h2>
          <p id="rank-desc" class="rank-desc"></p>

          <div class="stats-row">
            <div class="stat-box">
              <span>總分</span>
              <strong id="final-score">0</strong>
            </div>
            <div class="stat-box">
              <span>答對題數</span>
              <strong id="final-correct">0 / 10</strong>
            </div>
          </div>
        </div>

        <details class="review-box">
          <summary>查看本局 10 題作答明細</summary>
          <ul id="review-list" class="review-list"></ul>
        </details>

        <button id="restart-btn" class="btn-gold" type="button">
          重新挑戰（再戰十局）
        </button>
      </div>
    </section>

    <!-- 卷軸下軸 -->
    <div class="scroll-roller scroll-bottom" aria-hidden="true">
      <span class="knob"></span>
      <span class="rod"></span>
      <span class="knob"></span>
    </div>
  </main>

  <script src="script.js"></script>
</body>
</html>
:root {
  --crimson-dark: #430b12;
  --crimson: #69131d;
  --crimson-light: #8d1d2b;
  --gold: #d4af37;
  --gold-bright: #f2d675;
  --paper: #f7f1e3;
  --paper-dark: #eadec6;
  --ink: #2b1817;
  --ink-muted: #6b534c;
  --success: #1f6f4a;
  --danger: #a61c28;
  --shadow: 0 18px 45px rgba(24, 4, 7, 0.48);
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  font-family: "Noto Serif TC", "PingFang TC", "Microsoft JhengHei", serif;
  color: var(--ink);
  background: radial-gradient(circle at top, #7b1824 0%, #3d0910 62%, #220408 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 14px;
  position: relative;
  overflow-x: hidden;
}

/* 清宮窗花背景 */
.lattice-bg {
  position: fixed;
  inset: 0;
  pointer-events: none;
  opacity: 0.14;
  background-image:
    repeating-linear-gradient(
      45deg,
      var(--gold) 0,
      var(--gold) 1.5px,
      transparent 1.5px,
      transparent 28px
    ),
    repeating-linear-gradient(
      -45deg,
      var(--gold) 0,
      var(--gold) 1.5px,
      transparent 1.5px,
      transparent 28px
    );
  mask-image: radial-gradient(circle at center, #000 35%, transparent 95%);
}

.palace-wrapper {
  width: 100%;
  max-width: 740px;
  position: relative;
  z-index: 1;
}

/* 卷軸上下軸 */
.scroll-roller {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 6px;
}

.scroll-roller .rod {
  flex: 1;
  height: 18px;
  border-radius: 999px;
  background: linear-gradient(
    180deg,
    #5a1119 0%,
    var(--gold) 28%,
    var(--gold-bright) 50%,
    #8c6214 82%,
    #3b0a10 100%
  );
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.45);
}

.scroll-roller .knob {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, var(--gold-bright), #9a6c16 70%, #4b2f05);
  border: 2px solid #f7e29c;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.5);
}

/* 卷軸主體 */
.scroll-body {
  background:
    linear-gradient(180deg, rgba(212, 175, 55, 0.12), transparent 140px),
    repeating-linear-gradient(
      0deg,
      rgba(120, 82, 32, 0.03) 0px,
      rgba(120, 82, 32, 0.03) 2px,
      transparent 2px,
      transparent 8px
    ),
    var(--paper);
  border-left: 6px solid var(--crimson);
  border-right: 6px solid var(--crimson);
  box-shadow: var(--shadow);
  padding: 26px 28px 32px;
  position: relative;
}

.scroll-body::before {
  content: "";
  position: absolute;
  inset: 10px;
  border: 1.5px solid rgba(212, 175, 55, 0.65);
  pointer-events: none;
}

/* 頁首 */
.palace-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-bottom: 18px;
  border-bottom: 2px solid rgba(105, 19, 29, 0.22);
  margin-bottom: 22px;
  position: relative;
  z-index: 1;
}

.seal-badge {
  flex: 0 0 auto;
  width: 58px;
  height: 58px;
  border-radius: 8px;
  background: var(--crimson);
  color: var(--gold-bright);
  border: 2px solid var(--gold);
  display: grid;
  place-items: center;
  text-align: center;
  font-weight: 900;
  font-size: 0.95rem;
  line-height: 1.15;
  transform: rotate(-4deg);
  box-shadow: 0 4px 10px rgba(67, 11, 18, 0.28);
}

.eyebrow {
  margin: 0 0 4px;
  font-size: 0.85rem;
  letter-spacing: 0.14em;
  color: var(--crimson-light);
  font-weight: 700;
}

h1 {
  margin: 0;
  font-size: clamp(1.5rem, 4vw, 2.15rem);
  color: var(--crimson-dark);
  letter-spacing: 0.05em;
}

/* 畫面切換 */
.screen {
  display: none;
  position: relative;
  z-index: 1;
}

.screen.active {
  display: block;
  animation: fadeIn 0.28s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 開始畫面 */
.edict-card {
  background: rgba(255, 252, 245, 0.78);
  border: 1px solid rgba(212, 175, 55, 0.55);
  border-radius: 10px;
  padding: 20px 22px;
  margin-bottom: 22px;
}

.edict-text {
  margin: 0 0 14px;
  line-height: 1.85;
  font-size: 1.02rem;
}

.meme-inline {
  background: rgba(105, 19, 29, 0.1);
  color: var(--crimson);
  padding: 1px 6px;
  border-radius: 4px;
  font-weight: 700;
}

.rules-list {
  margin: 0;
  padding-left: 20px;
  color: var(--ink-muted);
  line-height: 1.8;
  font-size: 0.95rem;
}

/* 按鈕 */
.btn-gold,
.btn-crimson {
  width: 100%;
  border: none;
  border-radius: 10px;
  padding: 14px 20px;
  font-family: inherit;
  font-size: 1.08rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  cursor: pointer;
  transition: transform 0.15s ease, filter 0.15s ease, box-shadow 0.15s ease;
}

.btn-gold {
  background: linear-gradient(135deg, #b8891d 0%, var(--gold-bright) 50%, #b8891d 100%);
  color: var(--crimson-dark);
  border: 2px solid var(--crimson);
  box-shadow: 0 6px 16px rgba(105, 19, 29, 0.25);
}

.btn-crimson {
  background: linear-gradient(135deg, var(--crimson-light), var(--crimson-dark));
  color: var(--gold-bright);
  border: 1.5px solid var(--gold);
  box-shadow: 0 6px 14px rgba(67, 11, 18, 0.25);
}

.btn-gold:hover,
.btn-crimson:hover {
  transform: translateY(-2px);
  filter: brightness(1.04);
}

.btn-gold:active,
.btn-crimson:active {
  transform: translateY(0);
}

/* HUD 與計時器 */
.hud {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-bottom: 10px;
}

.hud-item {
  background: rgba(255, 252, 245, 0.85);
  border: 1px solid rgba(212, 175, 55, 0.5);
  border-radius: 8px;
  padding: 8px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.hud-label {
  font-size: 0.78rem;
  color: var(--ink-muted);
}

.hud-item strong {
  font-size: 1.2rem;
  color: var(--crimson-dark);
}

.timer-box.danger strong {
  color: var(--danger);
}

.timer-track {
  height: 10px;
  background: rgba(67, 11, 18, 0.14);
  border-radius: 999px;
  overflow: hidden;
  margin-bottom: 18px;
  border: 1px solid rgba(212, 175, 55, 0.45);
}

.timer-bar {
  height: 100%;
  width: 100%;
  background: linear-gradient(90deg, var(--gold), var(--crimson-light));
  transition: width 0.1s linear, background 0.2s ease;
}

.timer-bar.danger {
  background: linear-gradient(90deg, #d93829, #8d0b15);
}

/* 題目卡 */
.quote-card {
  background: #fffdf8;
  border: 1.5px solid rgba(212, 175, 55, 0.75);
  border-radius: 12px;
  padding: 20px 22px;
  margin-bottom: 16px;
  box-shadow: inset 0 0 0 1px rgba(105, 19, 29, 0.08);
}

.quote-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}

.tag {
  font-size: 0.8rem;
  padding: 3px 10px;
  border-radius: 999px;
  background: rgba(105, 19, 29, 0.1);
  color: var(--crimson);
  font-weight: 700;
}

.tag-muted {
  background: rgba(212, 175, 55, 0.22);
  color: #6b4e09;
}

.quote-prefix {
  margin: 0 0 8px;
  font-size: clamp(1.22rem, 3vw, 1.52rem);
  font-weight: 900;
  color: var(--crimson-dark);
  line-height: 1.55;
}

.quote-blank {
  margin: 0;
  font-size: 0.96rem;
  color: var(--ink-muted);
}

/* 選項 */
.options-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
}

.option-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  text-align: left;
  padding: 13px 16px;
  border-radius: 10px;
  border: 1.5px solid rgba(105, 19, 29, 0.28);
  background: #fffcf5;
  color: var(--ink);
  font-family: inherit;
  font-size: 1rem;
  line-height: 1.45;
  cursor: pointer;
  transition: transform 0.12s ease, border-color 0.15s ease, background 0.15s ease;
}

.option-btn:hover:not(:disabled) {
  transform: translateX(3px);
  border-color: var(--gold);
  background: #fff6dc;
}

.option-btn:disabled {
  cursor: default;
}

.option-key {
  flex: 0 0 28px;
  height: 28px;
  border-radius: 6px;
  background: var(--crimson);
  color: var(--gold-bright);
  display: grid;
  place-items: center;
  font-size: 0.85rem;
  font-weight: 700;
}

.option-btn.correct {
  border-color: var(--success);
  background: #e6f4ec;
  color: #12482e;
  font-weight: 700;
}

.option-btn.correct .option-key {
  background: var(--success);
  color: #fff;
}

.option-btn.wrong {
  border-color: var(--danger);
  background: #fbe8ea;
  color: #79111a;
}

.option-btn.wrong .option-key {
  background: var(--danger);
  color: #fff;
}

.option-btn.dimmed {
  opacity: 0.52;
}

/* 作答回饋 */
.feedback-panel {
  margin-top: 16px;
  padding: 16px 18px;
  border-radius: 10px;
  background: rgba(255, 250, 240, 0.96);
  border: 1.5px solid var(--gold);
}

.feedback-panel.hidden {
  display: none;
}

.feedback-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.feedback-badge {
  font-weight: 900;
  font-size: 1rem;
}

.feedback-badge.ok {
  color: var(--success);
}

.feedback-badge.bad {
  color: var(--danger);
}

.feedback-points {
  font-weight: 700;
  color: var(--crimson);
}

.feedback-answer {
  margin: 0 0 6px;
  font-weight: 700;
  color: var(--crimson-dark);
}

.feedback-note {
  margin: 0 0 14px;
  font-size: 0.92rem;
  color: var(--ink-muted);
  line-height: 1.6;
}

/* 結算畫面 */
.result-banner {
  text-align: center;
  background: #fffdf8;
  border: 2px solid var(--gold);
  border-radius: 12px;
  padding: 24px 20px;
  margin-bottom: 16px;
  position: relative;
}

.vermilion-stamp {
  display: inline-block;
  padding: 4px 12px;
  border: 2.5px solid var(--danger);
  color: var(--danger);
  font-weight: 900;
  letter-spacing: 0.16em;
  transform: rotate(-6deg);
  margin-bottom: 10px;
  border-radius: 4px;
}

.result-subtitle {
  margin: 0 0 6px;
  font-size: 0.9rem;
  color: var(--ink-muted);
}

.rank-title {
  margin: 0 0 8px;
  font-size: clamp(1.55rem, 4.2vw, 2.1rem);
  color: var(--crimson-dark);
}

.rank-desc {
  margin: 0 auto 18px;
  max-width: 520px;
  line-height: 1.7;
  color: var(--ink-muted);
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  max-width: 380px;
  margin: 0 auto;
}

.stat-box {
  background: var(--paper);
  border: 1px solid rgba(212, 175, 55, 0.7);
  border-radius: 10px;
  padding: 12px;
}

.stat-box span {
  display: block;
  font-size: 0.82rem;
  color: var(--ink-muted);
}

.stat-box strong {
  font-size: 1.5rem;
  color: var(--crimson);
}

.review-box {
  background: rgba(255, 252, 245, 0.85);
  border: 1px solid rgba(212, 175, 55, 0.65);
  border-radius: 10px;
  padding: 12px 16px;
  margin-bottom: 18px;
}

.review-box summary {
  cursor: pointer;
  font-weight: 700;
  color: var(--crimson-dark);
}

.review-list {
  list-style: none;
  margin: 12px 0 0;
  padding: 0;
  display: grid;
  gap: 8px;
}

.review-item {
  padding: 10px 12px;
  border-radius: 8px;
  background: #fff;
  border-left: 4px solid var(--success);
  font-size: 0.9rem;
  line-height: 1.5;
}

.review-item.wrong {
  border-left-color: var(--danger);
}

@media (max-width: 560px) {
  .scroll-body {
    padding: 20px 16px 24px;
  }

  .palace-header {
    gap: 12px;
  }

  .seal-badge {
    width: 48px;
    height: 48px;
    font-size: 0.82rem;
  }
}
const QUESTION_BANK = [
  {
    character: "華妃・年世蘭",
    episode: "第34集",
    prefix: "賤人就是矯情，",
    answer: "裝模作樣地勾引皇上！",
    options: [
      "裝模作樣地勾引皇上！",
      "還敢在御花園放蝴蝶！",
      "偏要挑今晚來碎玉軒！",
      "竟敢拿本宮當替身！"
    ],
    note: "全劇迷因天花板，華妃氣到連語氣詞都自帶BGM。"
  },
  {
    character: "皇后・宜修",
    episode: "第72集",
    prefix: "臣妾很想知足，但是",
    answer: "臣妾做不到啊！",
    options: [
      "臣妾做不到啊！",
      "臣妾早已看透啊！",
      "皇上莫要逼我啊！",
      "這後宮容不下啊！"
    ],
    note: "從「臣妾做不到」一路演變成年度鬼畜迷因。"
  },
  {
    character: "甄嬛",
    episode: "第19集",
    prefix: "容不容得下嬪妾是娘娘的氣度，",
    answer: "能不能讓娘娘容下是嬪妾的本事。",
    options: [
      "能不能讓娘娘容下是嬪妾的本事。",
      "願不願放過嬪妾是娘娘的慈悲。",
      "敢不敢與嬪妾一戰是娘娘的膽識。",
      "留不留得住嬪妾是娘娘的造化。"
    ],
    note: "不帶半個髒字，卻把華妃嗆得啞口無言。"
  },
  {
    character: "甄嬛",
    episode: "第45集",
    prefix: "這幾年的情愛與時光，",
    answer: "終究是錯付了！",
    options: [
      "終究是錯付了！",
      "全成了鏡花水月！",
      "只換來一紙空文！",
      "再也回不到從前！"
    ],
    note: "得知「莞莞類卿」真相後的名場面，心碎滿地。"
  },
  {
    character: "安陵容",
    episode: "第68集",
    prefix: "在宮中待久了，",
    answer: "苦杏仁吃著也是甜的。",
    options: [
      "苦杏仁吃著也是甜的。",
      "冷宮的風吹著也是暖的。",
      "毒酒喝著也是香的。",
      "眼淚流著也是亮的。"
    ],
    note: "安小鳥臨終前最後的倔強，令人唏噓。"
  },
  {
    character: "甄嬛",
    episode: "第68集",
    prefix: "再冷，",
    answer: "也不該拿別人的血來暖自己。",
    options: [
      "也不該拿別人的血來暖自己。",
      "也不能忘了昔日姐妹情分。",
      "更不該把人心當成墊腳石。",
      "也別在深夜裡怨天尤人。"
    ],
    note: "面對安陵容的辯解，甄嬛給出最冷靜的審判。"
  },
  {
    character: "葉瀾依",
    episode: "第51集",
    prefix: "這福氣給你要不要啊？",
    answer: "（冷笑轉身不理）",
    options: [
      "（冷笑轉身不理）",
      "本宮可消受不起！",
      "你留著自己享吧！",
      "快拿去賞給旁人！"
    ],
    note: "現代打工人拒收大餅、拒接加班的萬用迷因。"
  },
  {
    character: "葉瀾依",
    episode: "第76集",
    prefix: "你的福氣",
    answer: "在後頭。",
    options: [
      "在後頭。",
      "還沒到呢。",
      "早用完了。",
      "在御花園裡。"
    ],
    note: "聽起來像祝福，實則滿滿都是陰間濾鏡。"
  },
  {
    character: "甄嬛",
    episode: "第76集",
    prefix: "四郎，那年杏花微雨，你說你是果郡王，",
    answer: "也許從一開始便都是錯的。",
    options: [
      "也許從一開始便都是錯的。",
      "如今卻成了這般光景。",
      "終究沒能白頭偕老。",
      "我竟信了你的鬼話。"
    ],
    note: "大結局送皇上最後一程的經典收尾。"
  },
  {
    character: "甄嬛",
    episode: "第76集",
    prefix: "剛入宮的甄嬛已經死了，皇上你忘了，是您親手殺了她，",
    answer: "臣妾是鈕祜祿甄嬛。",
    options: [
      "臣妾是鈕祜祿甄嬛。",
      "臣妾是熹貴妃。",
      "臣妾是莫愁前路。",
      "臣妾再也不信情愛。"
    ],
    note: "改姓復仇氣場全開，一秒切換爽劇模式。"
  },
  {
    character: "甄嬛",
    episode: "第76集",
    prefix: "皇上，",
    answer: "駕崩。",
    options: [
      "駕崩。",
      "息怒。",
      "保重。",
      "慢走。"
    ],
    note: "馬拉松直播彈幕刷爆的終極名場面。"
  },
  {
    character: "華妃・年世蘭",
    episode: "早期名場",
    prefix: "那就賞夏常在一丈紅吧！",
    answer: "就算用她的血，為宮里的楓葉積點顏色。",
    options: [
      "就算用她的血，為宮里的楓葉積點顏色。",
      "讓她知道碎玉軒不是好惹的。",
      "免得她日後再亂嚼舌根。",
      "省得皇上看了心煩。"
    ],
    note: "新人剛入宮就領盒飯，展現紫禁城生存難度。"
  },
  {
    character: "甄嬛",
    episode: "第2集",
    prefix: "以色事他人，",
    answer: "能得幾時好？",
    options: [
      "能得幾時好？",
      "終究難免色衰？",
      "何如守得本心？",
      "豈能長久恩寵？"
    ],
    note: "入宮前立下的 Flag，後來回宮卻親自打臉。"
  },
  {
    character: "甄嬛",
    episode: "第5集",
    prefix: "有時候不爭，",
    answer: "比能爭會爭之人有福多了。",
    options: [
      "比能爭會爭之人有福多了。",
      "反而能保住一條性命。",
      "更能看清人心險惡。",
      "才算懂得宮中規矩。"
    ],
    note: "佛系心法第一式，但通常撐不到下一集。"
  },
  {
    character: "崔槿汐",
    episode: "第7集",
    prefix: "不求一心，",
    answer: "但求用心。",
    options: [
      "但求用心。",
      "但求無愧。",
      "但求安穩。",
      "但求長久。"
    ],
    note: "槿汐姑姑在感情上的務實勸世語。"
  },
  {
    character: "甄嬛",
    episode: "第6集",
    prefix: "若做人做事皆是開頭美好，而結局潦倒，又有何意義？",
    answer: "倒不如像松柏，終年青翠，無花無果也就罷了。",
    options: [
      "倒不如像松柏，終年青翠，無花無果也就罷了。",
      "倒不如歸隱山林，粗茶淡飯也算自在。",
      "倒不如早早抽身，免得惹一身塵埃。",
      "倒不如學那寒梅，獨自傲立風雪。"
    ],
    note: "杏花與松柏的對比，預示後宮情愛多半難善終。"
  },
  {
    character: "敬妃",
    episode: "第61集",
    prefix: "我宮裡一共有三百二十六塊磚石，",
    answer: "可是這每一塊，我都撫摸過無數遍了。",
    options: [
      "可是這每一塊，我都撫摸過無數遍了。",
      "連角落的青苔我都算得清清楚楚。",
      "沒有一塊是皇上陪我走過的。",
      "全寫滿了這些年的寂寞。"
    ],
    note: "社恐與孤獨感的極致展現，敬妃真的數過。"
  },
  {
    character: "甄玉嬈",
    episode: "第62集",
    prefix: "我寧願嫁與匹夫草草一生，",
    answer: "也斷不入宮門王府半步。",
    options: [
      "也斷不入宮門王府半步。",
      "也絕不與人共侍一夫。",
      "也不要這滿身榮華富貴。",
      "也勝過在深宮步步驚心。"
    ],
    note: "全劇最清醒的拒絕入宮宣言。"
  },
  {
    character: "齊妃",
    episode: "第33集",
    prefix: "翠果，",
    answer: "打爛她的嘴！",
    options: [
      "打爛她的嘴！",
      "把她拖出去！",
      "掌嘴二十！",
      "堵上她的嘴！"
    ],
    note: "齊妃情緒上頭時的經典指令。"
  },
  {
    character: "甄嬛",
    episode: "第76集",
    prefix: "臣妾要這天下來做什麼？",
    answer: "臣妾要的，始終都沒有得到。",
    options: [
      "臣妾要的，始終都沒有得到。",
      "不過是換來一身傷痕。",
      "到頭來還是一場空。",
      "從未有人真正懂我。"
    ],
    note: "權力巔峰卻最空虛的嘆息。"
  },
  {
    character: "甄嬛",
    episode: "金句收錄",
    prefix: "任何時候都不要為不值得的人、不值得的事",
    answer: "費時間、費心力。",
    options: [
      "費時間、費心力。",
      "掉眼淚、傷身子。",
      "動肝火、折壽命。",
      "賭前程、賠家族。"
    ],
    note: "放進現代職場手冊也完全成立。"
  },
  {
    character: "甄嬛",
    episode: "金句收錄",
    prefix: "喜怒不形於色，心事勿讓人知。",
    answer: "更別叫人容易揣測你的喜惡。",
    options: [
      "更別叫人容易揣測你的喜惡。",
      "方能在深宮之中明哲保身。",
      "才不會成為眾矢之的。",
      "才是上位者該有的城府。"
    ],
    note: "撲克臉生存指南。"
  },
  {
    character: "甄嬛",
    episode: "金句收錄",
    prefix: "與其心生敬佩，",
    answer: "不如自己便是那樣的人。",
    options: [
      "不如自己便是那樣的人。",
      "不如默默遠離是非。",
      "不如學會明哲保身。",
      "不如把籌碼握在手裡。"
    ],
    note: "格局拉滿的自我期許。"
  },
  {
    character: "崔槿汐",
    episode: "金句收錄",
    prefix: "放不下榮華富貴的人，",
    answer: "就永遠成不了大氣候。",
    options: [
      "就永遠成不了大氣候。",
      "終究會被宮牆吞噬。",
      "早晚會栽在算計裡。",
      "只配當別人的棋子。"
    ],
    note: "看透宮鬥本質的清醒發言。"
  },
  {
    character: "甄嬛",
    episode: "金句收錄",
    prefix: "人貴自重。別人如何輕賤你都不要緊，",
    answer: "重要的是你自己別輕賤了自己。",
    options: [
      "重要的是你自己別輕賤了自己。",
      "只要底線還在就不算輸。",
      "總有一天會討回公道。",
      "別讓仇者快、親者痛。"
    ],
    note: "低谷期最需要記住的一句。"
  },
  {
    character: "太后",
    episode: "金句收錄",
    prefix: "人生難免不如意時，",
    answer: "你懂得排遣就好。",
    options: [
      "你懂得排遣就好。",
      "熬過去便是晴天。",
      "不必處處與人爭高下。",
      "且看這宮牆花開花落。"
    ],
    note: "太后的養生與情緒管理哲學。"
  },
  {
    character: "甄嬛",
    episode: "金句收錄",
    prefix: "世間的陰差陽錯從未停歇，",
    answer: "都是尋常。",
    options: [
      "都是尋常。",
      "何必執著。",
      "莫要強求。",
      "皆是命數。"
    ],
    note: "看盡起落後的平淡註解。"
  },
  {
    character: "甄嬛",
    episode: "第5集",
    prefix: "逆風如解意，",
    answer: "容易莫摧殘。",
    options: [
      "容易莫摧殘。",
      "吹落滿庭寒。",
      "莫教梅花落。",
      "且留一缕香。"
    ],
    note: "倚梅園祈福名句，也是甄嬛與果郡王緣分的起點。"
  },
  {
    character: "沈眉莊",
    episode: "第4集",
    prefix: "寧可枝頭抱香死，",
    answer: "不曾吹落北風中。",
    options: [
      "不曾吹落北風中。",
      "誓不低頭向權貴。",
      "猶留傲骨映寒霜。",
      "豈肯隨波逐流去。"
    ],
    note: "展現眉莊剛烈傲氣的詩句。"
  },
  {
    character: "甄嬛",
    episode: "第22集",
    prefix: "以利相聚，",
    answer: "必然會為爭利而散。",
    options: [
      "必然會為爭利而散。",
      "終究難免反目成仇。",
      "最經不起風浪考驗。",
      "只會換來滿盤皆輸。"
    ],
    note: "聊朝政也聊人性的經典剖析。"
  },
  {
    character: "華妃・年世蘭",
    episode: "金句收錄",
    prefix: "做衣如做人，",
    answer: "一定要花團錦簇、轟轟烈烈才好。",
    options: [
      "一定要花團錦簇、轟轟烈烈才好。",
      "寧可張揚奪目，也不願低調苟活。",
      "少了金銀珠寶，便失了本宮的氣勢。",
      "要讓六宮一眼就瞧見。"
    ],
    note: "華妃美學：氣場不能輸。"
  },
  {
    character: "安陵容",
    episode: "第67集",
    prefix: "原是",
    answer: "我不配。",
    options: [
      "我不配。",
      "我太貪心。",
      "我走錯了路。",
      "我怨不得誰。"
    ],
    note: "自我懷疑拉滿的台詞，也是不少人的揪心瞬間。"
  }
];

const TOTAL_QUESTIONS = 10;
const TIME_LIMIT = 10; // 秒
const POINTS_PER_QUESTION = 10;

const els = {
  startScreen: document.getElementById("start-screen"),
  gameScreen: document.getElementById("game-screen"),
  resultScreen: document.getElementById("result-screen"),
  startBtn: document.getElementById("start-btn"),
  restartBtn: document.getElementById("restart-btn"),
  nextBtn: document.getElementById("next-btn"),
  qProgress: document.getElementById("q-progress"),
  scoreDisplay: document.getElementById("score-display"),
  timerDisplay: document.getElementById("timer-display"),
  timerBox: document.querySelector(".timer-box"),
  timerBar: document.getElementById("timer-bar"),
  characterTag: document.getElementById("character-tag"),
  episodeTag: document.getElementById("episode-tag"),
  quotePrefix: document.getElementById("quote-prefix"),
  optionsGrid: document.getElementById("options-grid"),
  feedbackPanel: document.getElementById("feedback-panel"),
  feedbackBadge: document.getElementById("feedback-badge"),
  feedbackPoints: document.getElementById("feedback-points"),
  feedbackAnswer: document.getElementById("feedback-answer"),
  feedbackNote: document.getElementById("feedback-note"),
  rankTitle: document.getElementById("rank-title"),
  rankDesc: document.getElementById("rank-desc"),
  resultStamp: document.getElementById("result-stamp"),
  finalScore: document.getElementById("final-score"),
  finalCorrect: document.getElementById("final-correct"),
  reviewList: document.getElementById("review-list")
};

let state = {
  questions: [],
  currentIndex: 0,
  score: 0,
  correctCount: 0,
  answered: false,
  timeLeft: TIME_LIMIT,
  timerId: null,
  history: []
};

function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function switchScreen(target) {
  [els.startScreen, els.gameScreen, els.resultScreen].forEach((el) => {
    el.classList.toggle("active", el === target);
  });
}

function startGame() {
  clearInterval(state.timerId);
  const picked = shuffleArray(QUESTION_BANK).slice(0, TOTAL_QUESTIONS);

  state = {
    questions: picked,
    currentIndex: 0,
    score: 0,
    correctCount: 0,
    answered: false,
    timeLeft: TIME_LIMIT,
    timerId: null,
    history: []
  };

  els.scoreDisplay.textContent = "0";
  switchScreen(els.gameScreen);
  renderQuestion();
}

function renderQuestion() {
  const q = state.questions[state.currentIndex];
  state.answered = false;
  state.timeLeft = TIME_LIMIT;

  els.qProgress.textContent = `${state.currentIndex + 1} / ${TOTAL_QUESTIONS}`;
  els.characterTag.textContent = q.character;
  els.episodeTag.textContent = "出處：作答後揭曉";
  els.quotePrefix.textContent = `「${q.prefix}`;
  els.feedbackPanel.classList.add("hidden");
  els.nextBtn.textContent =
    state.currentIndex === TOTAL_QUESTIONS - 1 ? "查看御賜稱號" : "下一題";

  const shuffledOptions = shuffleArray(q.options);
  const keys = ["A", "B", "C", "D"];
  els.optionsGrid.innerHTML = "";

  shuffledOptions.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.dataset.option = optText;
    btn.innerHTML = `
      <span class="option-key">${keys[idx]}</span>
      <span>${escapeHtml(optText)}</span>
    `;
    btn.addEventListener("click", () => handleAnswer(optText, btn));
    els.optionsGrid.appendChild(btn);
  });

  startTimer();
}

function startTimer() {
  clearInterval(state.timerId);
  const startTime = performance.now();
  updateTimerUI(TIME_LIMIT);

  state.timerId = setInterval(() => {
    const elapsed = (performance.now() - startTime) / 1000;
    const remaining = Math.max(0, TIME_LIMIT - elapsed);
    state.timeLeft = remaining;
    updateTimerUI(remaining);

    if (remaining <= 0) {
      clearInterval(state.timerId);
      handleAnswer(null, null);
    }
  }, 50);
}

function updateTimerUI(remaining) {
  els.timerDisplay.textContent = `${remaining.toFixed(1)}s`;
  const pct = (remaining / TIME_LIMIT) * 100;
  els.timerBar.style.width = `${pct}%`;

  const isDanger = remaining <= 3;
  els.timerBox.classList.toggle("danger", isDanger);
  els.timerBar.classList.toggle("danger", isDanger);
}

function handleAnswer(selectedOption, clickedBtn) {
  if (state.answered) return;
  state.answered = true;
  clearInterval(state.timerId);

  const q = state.questions[state.currentIndex];
  const isCorrect = selectedOption === q.answer;

  if (isCorrect) {
    state.score += POINTS_PER_QUESTION;
    state.correctCount += 1;
    els.scoreDisplay.textContent = String(state.score);
  }

  const allBtns = [...els.optionsGrid.querySelectorAll(".option-btn")];
  allBtns.forEach((btn) => {
    btn.disabled = true;
    const val = btn.dataset.option;
    if (val === q.answer) {
      btn.classList.add("correct");
    } else if (btn === clickedBtn && !isCorrect) {
      btn.classList.add("wrong");
    } else {
      btn.classList.add("dimmed");
    }
  });

  els.episodeTag.textContent = q.episode;
  els.feedbackPanel.classList.remove("hidden");

  if (selectedOption === null) {
    els.feedbackBadge.textContent = "逾時未答！";
    els.feedbackBadge.className = "feedback-badge bad";
    els.feedbackPoints.textContent = "+0 分";
  } else if (isCorrect) {
    els.feedbackBadge.textContent = "答對了！慧眼如炬";
    els.feedbackBadge.className = "feedback-badge ok";
    els.feedbackPoints.textContent = `+${POINTS_PER_QUESTION} 分`;
  } else {
    els.feedbackBadge.textContent = "答錯啦！恐遭杖斃";
    els.feedbackBadge.className = "feedback-badge bad";
    els.feedbackPoints.textContent = "+0 分";
  }

  els.feedbackAnswer.textContent = `完整台詞：「${q.prefix}${q.answer}」`;
  els.feedbackNote.textContent = q.note;

  state.history.push({
    prefix: q.prefix,
    answer: q.answer,
    selected: selectedOption ?? "（逾時未答）",
    isCorrect
  });
}

function nextQuestion() {
  if (!state.answered) return;
  if (state.currentIndex + 1 < TOTAL_QUESTIONS) {
    state.currentIndex += 1;
    renderQuestion();
  } else {
    showResult();
  }
}

function getRankByScore(score) {
  if (score === 100) {
    return {
      title: "甄學界至尊",
      stamp: "滿分封神",
      desc: "連舒痕膠與杏花微雨都瞞不過你，紫禁城馬拉松首席就是你！"
    };
  }
  if (score >= 80) {
    return {
      title: "後宮資深嬪妃",
      stamp: "位極人臣",
      desc: "台詞功底深厚，已能從容應對華妃與皇后的連環試探。"
    };
  }
  if (score >= 60) {
    return {
      title: "宮中熟面孔",
      stamp: "小有體面",
      desc: "在碎玉軒與御花園混得開，再多刷幾輪就能晉升。"
    };
  }
  if (score >= 40) {
    return {
      title: "初入宮廷",
      stamp: "尚需磨練",
      desc: "剛踏進宮門還不太熟水深，建議先去倚梅園冷靜一下。"
    };
  }
  return {
    title: "還不懂宮中規矩",
    stamp: "慎言慎行",
    desc: "這份答卷連蘇培盛看了都搖頭，快回去重溫全集再來！"
  };
}

function showResult() {
  const rank = getRankByScore(state.score);
  els.rankTitle.textContent = rank.title;
  els.resultStamp.textContent = rank.stamp;
  els.rankDesc.textContent = rank.desc;
  els.finalScore.textContent = `${state.score} 分`;
  els.finalCorrect.textContent = `${state.correctCount} / ${TOTAL_QUESTIONS}`;

  els.reviewList.innerHTML = state.history
    .map((item, i) => {
      const statusText = item.isCorrect
        ? "✓ 正確"
        : `✗ 你的作答：${item.selected}`;
      return `
        <li class="review-item ${item.isCorrect ? "" : "wrong"}">
          <div><strong>第 ${i + 1} 題：</strong>${escapeHtml(item.prefix)}<u>${escapeHtml(item.answer)}</u></div>
          <div>${escapeHtml(statusText)}</div>
        </li>
      `;
    })
    .join("");

  switchScreen(els.resultScreen);
}

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// 事件綁定
els.startBtn.addEventListener("click", startGame);
els.restartBtn.addEventListener("click", startGame);
els.nextBtn.addEventListener("click", nextQuestion);

// 鍵盤快捷鍵
document.addEventListener("keydown", (e) => {
  if (!els.gameScreen.classList.contains("active")) return;

  const keyMap = { "1": 0, a: 0, "2": 1, b: 1, "3": 2, c: 2, "4": 3, d: 3 };
  const lower = e.key.toLowerCase();

  if (!state.answered && lower in keyMap) {
    const btns = els.optionsGrid.querySelectorAll(".option-btn");
    const targetBtn = btns[keyMap[lower]];
    if (targetBtn) {
      targetBtn.click();
    }
  } else if (state.answered && e.key === "Enter") {
    e.preventDefault();
    nextQuestion();
  }
});
