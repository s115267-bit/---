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
