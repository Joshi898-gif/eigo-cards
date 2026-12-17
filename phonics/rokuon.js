// 授業の録音（パソコンのサーバー localhost:8773 で開いたときだけ）。
// 授業を始めると「おわり」まで ぜんぶ録音し、5 秒ごとに パソコン（server.py）へ送る。
// 録音中は 保存するだけで 計算はしない（パソコンが熱くならず、ファンが回りにくい）。
// あわせて「いつ・どの音を鳴らしたか」「どの画面か」「どのボタンを押したか」「答え」を時刻つきで送る。
// 授業がおわると server.py が tools/bunseki.py を動かし、苦手の報告（Word）を開く。
// lesson.js のあとに読みこむ（play / playOne / show / logAnswer を包んで 記録を取る）。
(() => {
  if (typeof LOCAL === "undefined" || !LOCAL || !navigator.mediaDevices || !window.MediaRecorder) return;
  const ON_KEY = "phonics_rec_on";
  const isOn = () => localStorage.getItem(ON_KEY) !== "0";

  // ---- 右上の表示（おうちの人用）：押すと 録音する／しない を切りかえ ----
  const badge = document.createElement("button");
  badge.id = "recBadge";
  badge.style.cssText = "position:fixed;left:8px;bottom:8px;z-index:50;border:0;border-radius:18px;padding:6px 12px;" +
    "font-size:14px;font-weight:bold;cursor:pointer;opacity:.85";
  document.body.appendChild(badge);
  function paint(msg) {
    if (msg) { badge.textContent = msg; badge.style.background = "#fff3bf"; badge.style.color = "#5c3c00"; return; }
    if (rec) { badge.textContent = "● ろくおん中"; badge.style.background = "#ffe3e3"; badge.style.color = "#c92a2a"; }
    else if (isOn()) { badge.textContent = "🎤 はじめると ろくおん"; badge.style.background = "#e7f5ff"; badge.style.color = "#1864ab"; }
    else { badge.textContent = "🎤 ろくおん しない"; badge.style.background = "#f1f3f5"; badge.style.color = "#868e96"; }
  }
  badge.onclick = e => {
    e.stopPropagation();
    if (rec) { if (confirm("ろくおんを やめますか？（ここまでの分で 報告を作ります）")) finish("stop"); return; }
    localStorage.setItem(ON_KEY, isOn() ? "0" : "1"); paint();
  };

  // ---- 録音 ----
  let rec = null, stream = null, sid = "", t0 = 0, seq = 0, ending = false, starting = false;
  let finishTimer = null, restart = false, leaving = false;
  let events = [], sendChain = Promise.resolve();
  const now = () => Math.round(performance.now() - t0);
  const post = (path, body, type) => fetch(path, { method: "POST", body, headers: { "Content-Type": type || "application/json" } });
  // 送るのは 1 つずつ順番に（音のかけらの順番がくずれないように）
  const queue = f => (sendChain = sendChain.then(f).catch(() => {}));
  function ev(o) { if (rec || starting) events.push(Object.assign({ t: now() }, o)); }
  function flushEvents() {
    if (!events.length) return;
    const list = events; events = [];
    const id = sid;   // 送るのは あと。「はじめから」で sid が かわる前の番号で送る
    queue(() => post(`/rec/event?id=${id}`, JSON.stringify(list)));
  }

  async function start() {
    if (rec || starting || !isOn()) return;
    starting = true; t0 = performance.now(); events = [];   // マイクの許可を待つあいだの出来事も ためておく
    try {
      // エコー消しは オン：スピーカーから出た教材の音を、マイクが拾いにくくする（ハウリングも防ぐ）
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 } });
    } catch (e) { starting = false; events = []; paint("🎤 マイクが つかえません"); setTimeout(() => paint(), 4000); return; }
    const d = new Date(), p = n => String(n).padStart(2, "0");
    sid = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
    const mime = MediaRecorder.isTypeSupported("audio/webm;codecs=opus") ? "audio/webm;codecs=opus" : "";
    rec = new MediaRecorder(stream, Object.assign({ audioBitsPerSecond: 32000 }, mime ? { mimeType: mime } : {}));
    seq = 0; ending = false; starting = false;
    const info = { id: sid, child: childName(), lesson: LABEL, lessonId: LESSON.id, review: REV,
                   steps: STEPS.map(s => NAMES[s]), start: d.toISOString(), recAt: now(), mime: rec.mimeType };
    queue(() => post("/rec/start", JSON.stringify(info)));
    rec.ondataavailable = e => {
      if (!e.data || !e.data.size) return;
      const n = seq++, id = sid;
      // ページを はなれたあとの 最後のかけらは fetch だと とどかないので sendBeacon で送る
      if (leaving) { navigator.sendBeacon(`/rec/chunk?id=${id}&seq=${n}`, e.data); return; }
      queue(() => post(`/rec/chunk?id=${id}&seq=${n}`, e.data, "application/octet-stream"));
      flushEvents();
    };
    rec.start(5000);
    paint();
  }
  function finish(reason) {
    if (!rec || ending) return;
    ending = true;
    ev({ type: "end", reason });
    const r = rec, id = sid;
    r.onstop = () => {
      const ms = now();   // 「はじめから」で 時計が 0 にもどる前に はかる
      flushEvents();
      queue(() => post("/rec/end", JSON.stringify({ id, reason, ms })));
      stream.getTracks().forEach(t => t.stop());
      rec = null; paint();
      if (restart) { restart = false; start(); }   // 「はじめから」：前の録音を しめてから 新しく はじめる
    };
    r.stop();
  }
  // ページを閉じた・ほかの日へ移ったとき：ここまでの分を送って おわりにする
  addEventListener("pagehide", () => {
    if (!rec) return;
    leaving = true;
    try { rec.requestData(); } catch (e) {}
    ev({ type: "end", reason: "leave" });
    const list = events; events = [];
    navigator.sendBeacon(`/rec/event?id=${sid}`, new Blob([JSON.stringify(list)], { type: "application/json" }));
    navigator.sendBeacon("/rec/end", new Blob([JSON.stringify({ id: sid, reason: "leave", ms: now() })], { type: "application/json" }));
  });

  // ---- 記録を取るために lesson.js の関数を包む ----
  // ファイル名 → 単語（w_sun → sun）
  const FILE2WORD = {};
  for (const [w, o] of Object.entries(DATA.words)) FILE2WORD[o.file] = w;
  const LESSON_IDS = DATA.lessons.map(l => l.id).sort((a, b) => b.length - a.length);
  function describe(name) {
    const m = /^(w|d|b|s|l)_(.+)$/.exec(name || "");
    if (!m) return { kind: "other" };
    if (m[1] === "w") return { kind: "word", word: FILE2WORD[m[2]] || m[2] };
    if (m[1] === "b") return { kind: "blend", word: FILE2WORD[m[2]] || m[2] };
    if (m[1] === "d") {   // d_<音のid>_<単語>。音の id に _ が入ることがある（oo_l, th_u）ので、長い id から合わせる
      const id = LESSON_IDS.find(i => m[2].startsWith(i + "_")) || m[2].split("_")[0];
      const f = m[2].slice(id.length + 1);
      return { kind: "demo", sound: id, word: FILE2WORD[f] || f };
    }
    return { kind: m[1] === "s" ? "sound" : "sound_long", sound: m[2] };
  }
  const _playOne = playOne;
  playOne = function (name) {
    const a = now();
    return _playOne(name).then(r => { ev(Object.assign({ type: "audio", name, t: a, t1: now() }, describe(name))); return r; });
  };
  const _show = show;
  show = function (id) {
    // おわりの画面から 4 秒たつ前に「はじめから」を押したら、前の録音を すぐ しめて、しめおわったら 新しく はじめる
    if (finishTimer && id !== "s5") {
      clearTimeout(finishTimer); finishTimer = null;
      const live = rec && !ending;   // 録音していなかったときは 待たずに ふつうに はじめる
      finish("finish");
      if (id !== "s0" && live) restart = true;
    }
    if (id !== "s0" && !restart) start();
    ev({ type: "step", step: id, name: NAMES[id] || id });
    _show(id);
    if (id === "s5") finishTimer = setTimeout(() => { finishTimer = null; finish("finish"); }, 4000);   // おわりの画面の あとの声も少し入れる
  };
  // 単語だけの画面が 出た時（子どもは ここから「きく」「こたえ」までに 読む）
  const _drawWord = drawWord;
  drawWord = function () { _drawWord(); ev({ type: "item", part: NAMES.s2, word: LESSON.intro[wi] }); };
  const _drawRound = drawRound;
  drawRound = function () { _drawRound(); ev({ type: "item", part: NAMES.sB, word: rounds[ri].b.w }); };
  const _logAnswer = logAnswer;
  logAnswer = function (lesson, part, question, answer, correct) {
    ev({ type: "answer", part, question, answer, correct, ok: answer === correct });
    return _logAnswer(lesson, part, question, answer, correct);
  };
  // 押したボタン（「ヒント」「もういちど」など）
  document.addEventListener("click", e => {
    const b = e.target.closest("button, .tile, .card, [data-w]");
    if (!b || b === badge) return;
    const text = (b.getAttribute("aria-label") || b.textContent || "").replace(/\s+/g, " ").trim().slice(0, 40);
    ev({ type: "tap", text, id: b.id || "", w: b.dataset ? (b.dataset.w || "") : "" });
  }, true);
  paint();
})();
