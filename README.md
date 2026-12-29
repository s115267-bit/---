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
