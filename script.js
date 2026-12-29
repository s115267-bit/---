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
