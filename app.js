/* app.js — Daily English 화면 동작
 * 역할: english-content.js의 데이터(englishContent)를 화면에 그리고,
 *       음성 재생·학습 완료 저장 같은 기능을 담당합니다.
 */
(function () {
  "use strict";

  const app = document.getElementById("app");
  const navEl = document.getElementById("nav");

  /* ---------- 0. 콘텐츠 파일 확인 ---------- */
  if (
    typeof englishContent === "undefined" ||
    !Array.isArray(englishContent.listening) ||
    !Array.isArray(englishContent.sentence) ||
    !Array.isArray(englishContent.conversation)
  ) {
    app.innerHTML =
      '<div class="error-box"><h2>콘텐츠 파일을 불러오지 못했어요</h2>' +
      "<p>english-content.js 파일이 index.html과 같은 폴더에 있는지 확인해 주세요.</p></div>";
    return;
  }

  const DATA = englishContent;

  const CATS = [
    { key: "listening", label: "Listening", ko: "듣기", icon: "🎧", desc: "일상·직장·여행 상황의 영어를 듣고 따라 해 보세요." },
    { key: "sentence", label: "Sentence", ko: "오늘의 문장", icon: "✍️", desc: "실제로 자주 쓰는 패턴 문장을 하나씩 익혀 보세요." },
    { key: "conversation", label: "Conversation", ko: "회화", icon: "💬", desc: "카페·회의·식당 등 실생활 대화를 연습해 보세요." }
  ];
  const CAT_MAP = {};
  CATS.forEach(function (c) { CAT_MAP[c.key] = c; });

  const LEVEL_CLASS = { "하": "lv-1", "중": "lv-2", "상": "lv-3" };
  const SPEEDS = [0.75, 1, 1.25];
  const STORAGE_KEY = "dailyEnglish.progress.v1";
  const SPEED_KEY = "dailyEnglish.speed.v1";

  /* ---------- 1. 저장 (브라우저 localStorage) ---------- */
  const memoryStore = {}; // localStorage를 못 쓰는 환경을 위한 임시 보관소

  function loadJSON(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* 무시 */ }
    return memoryStore[key] !== undefined ? memoryStore[key] : fallback;
  }

  function saveJSON(key, value) {
    memoryStore[key] = value;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { /* 무시 */ }
  }

  function loadProgress() {
    const saved = loadJSON(STORAGE_KEY, {});
    const progress = {};
    CATS.forEach(function (c) {
      const validIds = DATA[c.key].map(function (x) { return x.id; });
      const arr = saved && Array.isArray(saved[c.key]) ? saved[c.key] : [];
      progress[c.key] = arr.filter(function (id) { return validIds.indexOf(id) !== -1; });
    });
    return progress;
  }

  /* ---------- 2. 상태 ---------- */
  const savedSpeed = Number(loadJSON(SPEED_KEY, 1));

  const state = {
    view: "home",
    index: { listening: 0, sentence: 0, conversation: 0 },
    showKo: { listening: false, sentence: false, conversation: true },
    speed: SPEEDS.indexOf(savedSpeed) !== -1 ? savedSpeed : 1,
    progress: loadProgress()
  };

  function isDone(cat, id) { return state.progress[cat].indexOf(id) !== -1; }
  function doneCount(cat) { return state.progress[cat].length; }
  function totalCount() { return CATS.reduce(function (n, c) { return n + DATA[c.key].length; }, 0); }
  function totalDone() { return CATS.reduce(function (n, c) { return n + doneCount(c.key); }, 0); }
  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }

  function toggleDone(cat, id) {
    const arr = state.progress[cat];
    const pos = arr.indexOf(id);
    if (pos === -1) arr.push(id); else arr.splice(pos, 1);
    saveJSON(STORAGE_KEY, state.progress);
  }

  /* ---------- 3. 유틸 ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function splitSentences(text) {
    const parts = text.match(/[^.!?]+[.!?]+["')\]]?(\s|$)|[^.!?]+$/g);
    if (!parts) return [text];
    return parts.map(function (p) { return p.trim(); }).filter(Boolean);
  }

  function itemTitle(cat, item) {
    if (cat === "listening") return item.title;
    if (cat === "sentence") return item.sentence;
    return item.scene + " 대화";
  }

  function getTodaySentenceIndex() {
    const d = new Date();
    const n = d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate();
    return n % DATA.sentence.length;
  }

  /* ---------- 4. 음성 (브라우저 기본 기능 사용, 무료) ---------- */
  const synth =
    "speechSynthesis" in window && "SpeechSynthesisUtterance" in window
      ? window.speechSynthesis
      : null;

  let voices = [];
  let playToken = 0;      // 재생을 취소할 때 숫자를 올려서 이전 재생을 무효화
  let playingKey = null;  // 지금 재생 중인 버튼 종류
  let currentUtterance = null; // 일부 브라우저의 재생 끊김 방지용 참조 보관

  function loadVoices() {
    if (!synth) return;
    voices = synth.getVoices().filter(function (v) { return /^en[-_]/i.test(v.lang); });
    voices.sort(function (a, b) {
      const au = /^en[-_]US$/i.test(a.lang) ? 0 : 1;
      const bu = /^en[-_]US$/i.test(b.lang) ? 0 : 1;
      return au - bu;
    });
  }
  if (synth) {
    loadVoices();
    if (typeof synth.addEventListener === "function") {
      synth.addEventListener("voiceschanged", loadVoices);
    } else {
      synth.onvoiceschanged = loadVoices;
    }
  }

  function voiceFor(speaker) {
    if (!voices.length) return null;
    if (speaker === "B" && voices.length > 1) return voices[1];
    return voices[0];
  }
  function pitchFor(speaker) {
    if (speaker !== "B") return 1;
    return voiceFor("B") === voiceFor("A") ? 1.2 : 1;
  }

  function clearSpeaking() {
    document.querySelectorAll(".speaking").forEach(function (el) { el.classList.remove("speaking"); });
  }
  function markSpeaking(selector) {
    clearSpeaking();
    const el = document.querySelector(selector);
    if (el) {
      el.classList.add("speaking");
      if (el.scrollIntoView) el.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }
  function updatePlayingUI() {
    document.querySelectorAll("[data-play-key]").forEach(function (b) {
      b.classList.toggle("is-playing", b.dataset.playKey === playingKey);
    });
  }

  function stopSpeech() {
    playToken++;
    if (synth) synth.cancel();
    playingKey = null;
    currentUtterance = null;
    clearSpeaking();
    updatePlayingUI();
  }

  // items: [{ text, voice, pitch, onStart }] 를 순서대로 읽어 줍니다.
  function play(key, items) {
    if (!synth) return;
    const busy = synth.speaking || synth.pending;
    stopSpeech();
    const token = playToken;
    playingKey = key;
    updatePlayingUI();
    let i = 0;

    function next() {
      if (token !== playToken) return;
      if (i >= items.length) {
        playingKey = null;
        currentUtterance = null;
        clearSpeaking();
        updatePlayingUI();
        return;
      }
      const it = items[i++];
      const u = new SpeechSynthesisUtterance(it.text);
      u.lang = "en-US";
      u.rate = state.speed;
      u.pitch = it.pitch || 1;
      if (it.voice) u.voice = it.voice;
      u.onstart = function () { if (token === playToken && it.onStart) it.onStart(); };
      u.onend = function () { next(); };
      u.onerror = function () { next(); };
      currentUtterance = u;
      synth.speak(u);
    }

    // 직전 재생을 취소한 직후에는 아주 잠깐 기다려야 안정적으로 재생됩니다.
    if (busy) setTimeout(next, 100); else next();
  }

  function handlePlay(kind, idx) {
    const cat = state.view;
    if (!CAT_MAP[cat]) return;
    const item = DATA[cat][state.index[cat]];
    const key = kind === "line" ? "line-" + idx : kind;

    if (playingKey === key) { stopSpeech(); return; }

    let items = [];
    if (kind === "script") {
      items = splitSentences(item.script).map(function (t, i) {
        return { text: t, onStart: function () { markSpeaking('[data-sent="' + i + '"]'); } };
      });
    } else if (kind === "sentence") {
      items = [{ text: item.sentence }];
    } else if (kind === "extra") {
      items = [{ text: item.extra.sentence }];
    } else if (kind === "line") {
      const ln = item.lines[idx];
      items = [{
        text: ln.en, voice: voiceFor(ln.speaker), pitch: pitchFor(ln.speaker),
        onStart: function () { markSpeaking('[data-line="' + idx + '"]'); }
      }];
    } else if (kind === "all") {
      items = item.lines.map(function (ln, i) {
        return {
          text: ln.en, voice: voiceFor(ln.speaker), pitch: pitchFor(ln.speaker),
          onStart: function () { markSpeaking('[data-line="' + i + '"]'); }
        };
      });
    }
    if (items.length) play(key, items);
  }

  /* ---------- 5. 화면 조각 만들기 ---------- */
  function playButton(kind, label) {
    return '<button class="btn btn-primary play-btn" data-action="play" data-kind="' + kind +
      '" data-play-key="' + kind + '"' + (synth ? "" : " disabled") + ">" +
      '<span class="ico-play">▶ ' + label + '</span><span class="ico-stop">■ 정지</span></button>';
  }

  function iconPlayButton(kind, idx, ariaLabel) {
    const key = kind === "line" ? "line-" + idx : kind;
    return '<button class="icon-btn play-btn" data-action="play" data-kind="' + kind + '"' +
      (idx !== undefined ? ' data-idx="' + idx + '"' : "") +
      ' data-play-key="' + key + '" aria-label="' + esc(ariaLabel) + '"' + (synth ? "" : " disabled") + ">" +
      '<span class="ico-play">🔊</span><span class="ico-stop">■</span></button>';
  }

  function speedControl() {
    return '<div class="speed" role="group" aria-label="재생 속도"><span class="speed-label">속도</span>' +
      SPEEDS.map(function (s) {
        return '<button class="speed-btn' + (s === state.speed ? " is-active" : "") +
          '" data-action="speed" data-speed="' + s + '">' + s + "배</button>";
      }).join("") + "</div>";
  }

  function koToggleButton() {
    return '<button class="btn btn-outline" data-action="toggle-ko"></button>';
  }

  function doneButton(cat, item) {
    const d = isDone(cat, item.id);
    return '<button class="btn btn-done' + (d ? " is-done" : "") + '" data-action="toggle-done" aria-pressed="' + d + '">' +
      (d ? "✓ 학습 완료 (다시 누르면 취소)" : "학습 완료로 표시하기") + "</button>";
  }

  function renderNav() {
    const tabs = [{ view: "home", label: "홈" }].concat(
      CATS.map(function (c) { return { view: c.key, label: c.label }; })
    );
    navEl.innerHTML = tabs.map(function (t) {
      const active = state.view === t.view;
      return '<button class="nav-btn' + (active ? " is-active" : "") + '" data-action="nav" data-view="' +
        t.view + '"' + (active ? ' aria-current="page"' : "") + ">" + t.label + "</button>";
    }).join("");
  }

  /* ----- 홈 ----- */
  function renderCatCard(c) {
    const list = DATA[c.key];
    const done = doneCount(c.key);
    const rows = list.map(function (item, i) {
      const d = isDone(c.key, item.id);
      return '<li><button class="item-row' + (d ? " is-done" : "") + '" data-action="open" data-cat="' + c.key +
        '" data-i="' + i + '"><span class="item-num">' + (i + 1) + '</span><span class="item-title">' +
        esc(itemTitle(c.key, item)) + '</span><span class="item-check" aria-hidden="true">' + (d ? "✓" : "") +
        "</span></button></li>";
    }).join("");
    return '<article class="card cat-card"><div class="cat-card-head"><div><h2>' + c.icon + " " + c.label +
      '</h2><p class="cat-ko">' + c.ko + '</p></div><div class="cat-count"><strong>' + done + "</strong> / " +
      list.length + " 완료</div></div>" +
      '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + list.length + '" aria-valuenow="' + done +
      '"><div class="bar-fill" style="width:' + pct(done, list.length) + '%"></div></div>' +
      '<ul class="item-list">' + rows + "</ul>" +
      '<button class="btn btn-primary" data-action="nav" data-view="' + c.key + '">' + c.label + " 학습 시작</button></article>";
  }

  function renderHome() {
    const total = totalCount();
    const done = totalDone();
    const ti = getTodaySentenceIndex();
    const today = DATA.sentence[ti];
    return '<section class="hero"><p class="hero-eyebrow">한국 직장인을 위한 영어 학습 서비스</p>' +
      "<h1>Daily English</h1>" +
      '<p class="hero-sub">출퇴근길 10분, 듣기·문장·회화로 매일 조금씩 영어 실력을 키워 보세요.</p>' +
      '<div class="hero-progress"><div class="hero-progress-text"><strong>' + done + "</strong> / " + total +
      ' 학습 완료</div><div class="bar"><div class="bar-fill" style="width:' + pct(done, total) + '%"></div></div></div></section>' +
      '<button class="card today" data-action="open" data-cat="sentence" data-i="' + ti + '">' +
      '<p class="today-label">오늘의 문장</p><p class="today-sentence" lang="en">' + esc(today.sentence) +
      '</p><p class="today-go">눌러서 바로 학습하기 →</p></button>' +
      '<section class="cat-grid">' + CATS.map(renderCatCard).join("") + "</section>" +
      '<div class="home-actions"><button class="link-btn" data-action="reset">학습 기록 초기화</button></div>';
  }

  /* ----- 각 학습 화면 ----- */
  function renderListening(item) {
    const sents = splitSentences(item.script);
    return '<article class="card study-card"><div class="meta">' +
      '<span class="badge ' + (LEVEL_CLASS[item.level] || "") + '">난이도 ' + esc(item.level) + "</span>" +
      '<span class="badge badge-gray">' + esc(item.scene) + "</span>" +
      '<span class="badge badge-gray">⏱ 약 ' + esc(item.durationSec) + "초</span></div>" +
      '<h2 class="study-title">' + esc(item.title) + "</h2>" +
      '<p class="script" lang="en">' +
      sents.map(function (s, i) { return '<span class="sent" data-sent="' + i + '">' + esc(s) + "</span>"; }).join(" ") +
      "</p>" +
      '<div class="controls">' + playButton("script", "재생") + speedControl() + "</div>" +
      '<div class="ko-area">' + koToggleButton() + '<p class="ko">' + esc(item.translation) + "</p></div>" +
      doneButton("listening", item) + "</article>";
  }

  function renderSentence(item) {
    return '<article class="card study-card"><div class="meta"><span class="badge">오늘의 영어 문장</span></div>' +
      '<p class="big-sentence" lang="en">' + esc(item.sentence) + "</p>" +
      '<div class="controls">' + playButton("sentence", "문장 듣기") + speedControl() + "</div>" +
      '<div class="ko-area">' + koToggleButton() + '<p class="ko big-ko">' + esc(item.translation) + "</p></div>" +
      '<div class="info-box grammar"><h3>📌 문법 포인트</h3><p>' + esc(item.grammarPoint) + "</p></div>" +
      '<div class="info-box extra"><h3>➕ 추가 예문</h3><div class="extra-row"><div><p class="extra-en" lang="en">' +
      esc(item.extra.sentence) + '</p><p class="ko">' + esc(item.extra.translation) + "</p></div>" +
      iconPlayButton("extra", undefined, "추가 예문 듣기") + "</div></div>" +
      doneButton("sentence", item) + "</article>";
  }

  function renderConversation(item) {
    const lines = item.lines.map(function (ln, idx) {
      return '<div class="line line-' + esc(ln.speaker.toLowerCase()) + '" data-line="' + idx + '">' +
        '<div class="avatar">' + esc(ln.speaker) + "</div>" +
        '<div class="bubble"><p class="en" lang="en">' + esc(ln.en) + '</p><p class="ko">' + esc(ln.ko) + "</p></div>" +
        iconPlayButton("line", idx, (idx + 1) + "번째 대사 듣기") + "</div>";
    }).join("");
    return '<article class="card study-card"><div class="meta"><span class="badge">' + esc(item.scene) + "</span></div>" +
      '<h2 class="study-title">' + esc(item.scene) + " 대화</h2>" +
      '<div class="dialog">' + lines + "</div>" +
      '<div class="controls">' + playButton("all", "전체 대화 이어 듣기") + speedControl() + koToggleButton() + "</div>" +
      doneButton("conversation", item) + "</article>";
  }

  function renderCategory(catKey) {
    const c = CAT_MAP[catKey];
    const list = DATA[catKey];
    const i = state.index[catKey];
    const item = list[i];
    const done = doneCount(catKey);

    const chips = list.map(function (it, n) {
      return '<button class="chip' + (n === i ? " is-active" : "") + (isDone(catKey, it.id) ? " is-done" : "") +
        '" data-action="goto" data-i="' + n + '" title="' + esc(itemTitle(catKey, it)) + '" aria-label="' +
        (n + 1) + "번 콘텐츠" + (isDone(catKey, it.id) ? " (완료)" : "") + '">' + (n + 1) + "</button>";
    }).join("");

    let detail = "";
    if (catKey === "listening") detail = renderListening(item);
    else if (catKey === "sentence") detail = renderSentence(item);
    else detail = renderConversation(item);

    const notice = synth ? "" :
      '<div class="notice">이 브라우저는 음성 재생을 지원하지 않아요. Chrome, Edge, Safari 최신 버전에서 열어 주세요.</div>';

    return '<section class="cat-head"><div><h1>' + c.icon + " " + c.label + "</h1><p>" + c.desc +
      '</p></div><div class="cat-count"><strong>' + done + "</strong> / " + list.length + " 완료</div></section>" +
      '<div class="chips" role="group" aria-label="콘텐츠 선택">' + chips + "</div>" + notice +
      '<div id="detail">' + detail + "</div>" +
      '<div class="pager"><button class="btn btn-outline" data-action="prev"' + (i === 0 ? " disabled" : "") +
      '>← 이전</button><span class="pager-info">' + (i + 1) + " / " + list.length +
      '</span><button class="btn btn-outline" data-action="next"' + (i === list.length - 1 ? " disabled" : "") +
      ">다음 →</button></div>";
  }

  /* ---------- 6. 화면 그리기 ---------- */
  function applyKo() {
    const detail = document.getElementById("detail");
    if (!detail) return;
    const show = state.showKo[state.view];
    detail.classList.toggle("ko-hidden", !show);
    document.querySelectorAll('[data-action="toggle-ko"]').forEach(function (b) {
      b.textContent = show ? "한국어 해석 숨기기" : "한국어 해석 보기";
      b.setAttribute("aria-pressed", String(show));
    });
  }

  function render() {
    renderNav();
    app.innerHTML = state.view === "home" ? renderHome() : renderCategory(state.view);
    applyKo();
    updatePlayingUI();
  }

  function rerenderKeepScroll() {
    const y = window.scrollY;
    render();
    window.scrollTo(0, y);
  }

  function go(view) {
    stopSpeech();
    state.view = view;
    render();
    window.scrollTo(0, 0);
  }

  function move(delta) {
    const cat = state.view;
    const n = state.index[cat] + delta;
    if (n < 0 || n >= DATA[cat].length) return;
    stopSpeech();
    state.index[cat] = n;
    render();
    window.scrollTo(0, 0);
  }

  /* ---------- 7. 클릭 처리 ---------- */
  document.addEventListener("click", function (e) {
    const el = e.target.closest("[data-action]");
    if (!el || el.disabled) return;
    const action = el.dataset.action;
    const cat = state.view;

    switch (action) {
      case "nav":
        go(el.dataset.view);
        break;
      case "open":
        stopSpeech();
        state.index[el.dataset.cat] = Number(el.dataset.i);
        go(el.dataset.cat);
        break;
      case "goto":
        stopSpeech();
        state.index[cat] = Number(el.dataset.i);
        render();
        break;
      case "prev":
        move(-1);
        break;
      case "next":
        move(1);
        break;
      case "toggle-ko":
        state.showKo[cat] = !state.showKo[cat];
        applyKo();
        break;
      case "toggle-done": {
        const item = DATA[cat][state.index[cat]];
        toggleDone(cat, item.id);
        rerenderKeepScroll();
        break;
      }
      case "speed": {
        const s = Number(el.dataset.speed);
        if (SPEEDS.indexOf(s) === -1) break;
        state.speed = s;
        saveJSON(SPEED_KEY, s);
        document.querySelectorAll('[data-action="speed"]').forEach(function (b) {
          b.classList.toggle("is-active", Number(b.dataset.speed) === s);
        });
        break;
      }
      case "play":
        handlePlay(el.dataset.kind, el.dataset.idx !== undefined ? Number(el.dataset.idx) : undefined);
        break;
      case "reset":
        if (window.confirm("학습 기록을 모두 지울까요?")) {
          CATS.forEach(function (c) { state.progress[c.key] = []; });
          saveJSON(STORAGE_KEY, state.progress);
          render();
        }
        break;
      default:
        break;
    }
  });

  window.addEventListener("beforeunload", function () { if (synth) synth.cancel(); });

  render();
})();
