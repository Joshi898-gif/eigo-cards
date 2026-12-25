// 1 日分のレッスン。lesson.html?id=s（音の日）か lesson.html?review=1（グループのふくしゅうの日）。
// 中身は lessons.js、書き順は letters.js、記録と日の並びは common.js。
const A = "audio/";
const params = new URLSearchParams(location.search);
const REV = +(params.get("review") || 0);                       // ふくしゅうの日なら グループ番号
if (params.has("review") && !(REV >= 1 && REV <= 7)) location.replace("index.html");
const GL = REV ? DATA.lessons.filter(l => l.g === REV) : [];    // そのグループの 6 音
const BASE = REV ? null : (DATA.lessons.find(l => l.id === params.get("id")) || DATA.lessons[0]);
// パターン：同じ日を くりかえしても あきないように、出てくる単語と絵が ちがう組が 5 つある（lessons.js の sets）。
// 何も えらばなければ、その子が 前に おわったパターンの つぎ。
const SETS = REV ? [] : (BASE.sets || [{ intro: BASE.intro, yes: BASE.yes, no: BASE.no }]);
const PAT_KEY = REV ? "" : `phonics_pat_${getChild()}_${BASE.id}`;
const P = REV ? 0 : (() => {
  const q = +params.get("p");
  if (q >= 1 && q <= SETS.length) return q - 1;
  const last = localStorage.getItem(PAT_KEY);
  return last === null ? 0 : (+last + 1) % SETS.length;
})();
const LESSON = REV
  ? { id: "rev" + REV, label: "ふくしゅう", sub: "グループ " + REV + "（" + GL.map(l => l.label).join("・") + "）",
      letters: "", intro: [], mode: "start", note: "" }
  : Object.assign({}, BASE, SETS[P]);
const LI = REV ? DATA.lessons.indexOf(GL[GL.length - 1]) : DATA.lessons.indexOf(BASE);
// ふくしゅうの日の ききわけは、5 つのパターンの ⭕ の単語 ぜんぶから 出す
const yesAll = l => [...new Set((l.sets || [l]).flatMap(s => s.yes))];
const LEARNED = new Set(DATA.lessons.slice(0, LI + 1).map(l => l.id));   // きょうまでに ならった音
const WD = DATA.words;
const LABEL = REV ? `ふくしゅう（グループ ${REV}）` : LESSON.label + (LESSON.sub ? `（${LESSON.sub}）` : "") + (SETS.length > 1 ? ` パターン${P + 1}` : "");
document.title = LABEL;

const HAS_REV = REV || LI > 0;
const NAMES = { sR: "ふくしゅう", s1: "きょうの おと", s2: "たんごを きく", sB: "つなぐ", s3: "ききわけ", s4: "かく", sD: "きいて かく", sT: "ことば", s5: "おわり" };
const READ_N = DATA.blend.filter(b => b.parts.every(p => LEARNED.has(p[1]))).length;   // ならった音だけで 読める単語の数
const HAS_DICT = !REV && LI >= 5;   // 6 日目（n）から、ならった音だけの単語を 聞いて 紙に書く
const STEPS = REV ? ["sR", "sB", "s3", "s4", "sT", "s5"]
                  : (HAS_REV ? ["sR"] : []).concat(["s1", "s2"], READ_N ? ["sB"] : [], ["s3", "s4"], HAS_DICT ? ["sD"] : [], ["s5"]);
let startedAt = Date.now();
let quizState = "やっていない", quizWrong = [], quizRight = 0, quizCount = 0;
let blendState = "やっていない", blendRight = 0, blendCount = 0;
let dictState = HAS_DICT ? "やっていない" : "";

// ---- 音 ----
// Audio は 1 つだけ作って使い回す（iPad の Safari は、タップの外で新しく作った音を止めることがある）。
// 前の音を止めたときも、その音を待っている所を必ず先へ進める（止めると ended が来ず、画面が固まるため）。
// 先読み：使う音声を先に取っておき、あれば それを鳴らす（タップから音までが速くなり、電波が切れても鳴る）。
const player = new Audio();
const ready = new Map(), loading = new Set();
function pre(...names) {
  for (const n of names.flat(Infinity)) {
    if (!n || ready.has(n) || loading.has(n)) continue;
    loading.add(n);
    fetch(audioUrl(n)).then(r => r.ok ? r.blob() : Promise.reject()).then(b => ready.set(n, URL.createObjectURL(b))).catch(() => loading.delete(n));
  }
}
let seqId = 0, curDone = null;
function playOne(name) {
  return new Promise(res => {
    if (curDone) curDone();
    let timer;
    const done = () => { clearTimeout(timer); if (curDone === done) curDone = null; res(); };
    curDone = done;
    timer = setTimeout(done, 8000);                 // 読みこめないときも 8 秒で先へ
    player.onended = done; player.onerror = done;
    player.src = ready.get(name) || audioUrl(name);
    pre(name);
    player.play().catch(done);
  });
}
async function play(...names) {
  const id = ++seqId;
  for (const n of names) { if (id !== seqId) return false; await playOne(n); }
  return id === seqId;
}
function stopAll() { seqId++; player.pause(); if (curDone) curDone(); }
addEventListener("pagehide", stopAll);
const wait = ms => new Promise(r => setTimeout(r, ms));
const SND_LONG = "l_" + LESSON.id;
const wf = w => "w_" + WD[w].file;
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const isNum = p => /^[0-9]+$/.test(p);
// "card:Q♥" はトランプの形に描く。それ以外は絵文字のまま
// "img:ostrich" は 写真（img/ostrich.jpg。絵文字に ない もの）
const picHtml = p => p.startsWith("card:")
  ? `<span class="tcard${/[♥♦]/.test(p) ? " red" : ""}"><b>${p.slice(5, -1)}</b><i>${p.slice(-1)}</i></span>`
  : p.startsWith("img:") ? `<img class="pimg" src="img/${p.slice(4)}.jpg" alt="">` : p;

// ---- 単語の見せ方（今日の文字を赤く） ----
function highlight(w) {
  if (REV) return w;
  const lw = w.toLowerCase();
  const mark = (i, n) => w.slice(0, i) + "<b>" + w.substr(i, n) + "</b>" + w.slice(i + n);
  if (LESSON.id === "ck") { const m = lw.match(/ck|k|c(?!h)/); return m ? mark(m.index, m[0].length) : w; }
  for (const t of LESSON.label.split(" ")) {
    if (LESSON.mode === "start" && lw.startsWith(t)) return mark(0, t.length);
    if (lw === "circus" && t === "s") continue;    // はじめの s の音は c の文字。おわりの s を赤くしない
    const i = lw.indexOf(t);                       // 母音の日の cat なども、まん中を赤く
    if (i >= 0) return mark(i, t.length);
  }
  return w;
}
function wordHtml(w, withText = true, hl = true) {
  const d = WD[w];
  return `<div class="pic${isNum(d.pic) ? " num" : ""}">${picHtml(d.pic)}</div>` + (withText ?
    `<div class="word">${hl ? highlight(w) : w}</div><div class="ipa">${d.ipa}</div><div class="mean">${d.mean}</div>` : "");
}

// ---- 画面の切りかえ ----
const bar = document.getElementById("bar");
let busy = false;
STEPS.forEach(s => {
  const d = document.createElement("div");
  d.innerHTML = `<div class="dot"></div><div class="name">${NAMES[s]}</div>`;
  bar.appendChild(d);
  if (s !== "s5") d.onclick = () => { stopAll(); busy = true; show(s); };   // 上の名前で移れる
});
const enter = {};
function show(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.toggle("show", s.id === id));
  const k = STEPS.indexOf(id);
  [...bar.children].forEach((d, i) => d.className = "step" + (STEPS[i] === "s5" ? " fin" : "") + (k < 0 ? "" : i < k ? " done" : i === k ? " now" : ""));
  enter[id] && enter[id]();
}
function goNext(fromId) { stopAll(); show(STEPS[STEPS.indexOf(fromId) + 1]); }
document.querySelectorAll("[data-next]").forEach(b => b.onclick = () => {
  const sec = b.closest(".screen");
  if (sec.id === "s2" && wi < LESSON.intro.length - 1) { wi++; drawWord(); return; }
  goNext(sec.id);
});

// はじめ
document.getElementById("startLab").textContent = REV ? "ふくしゅう" : LESSON.label;
if (REV) document.getElementById("startLab").style.fontSize = "min(14vh,14vw)";
document.getElementById("startSub").textContent = LESSON.sub || "";
const startBtn = document.getElementById("startBtn");
startBtn.textContent = "▶ " + NAMES[STEPS[0]];
startBtn.onclick = () => { startedAt = Date.now(); show(STEPS[0]); };
{ const who = document.createElement("div"); who.className = "bigsub"; who.textContent = "👤 " + childName();
  startBtn.before(who); }
if (SETS.length > 1) {
  // パターンの えらびなおし（おうちの人用。ふつうは 自動で つぎのパターン）
  const row = document.createElement("div"); row.className = "patrow";
  row.innerHTML = `<span>パターン</span>` + SETS.map((s, i) =>
    `<button class="pat${i === P ? " on" : ""}" data-p="${i + 1}" aria-label="パターン ${i + 1}">${i + 1}</button>`).join("");
  row.onclick = e => {
    const b = e.target.closest("button[data-p]"); if (!b || +b.dataset.p === P + 1) return;
    const u = new URL(location.href); u.searchParams.set("p", b.dataset.p); location.replace(u);
  };
  startBtn.after(row);
}

// ---- ふくしゅう：まえの音（ふくしゅうの日は そのグループの 6 音）をまぜて出す。さわると音が出る ----
// 音の日は「直前の 3 音」＋「もっと前の音から 3 つ」（まちがいの多い音・長く出ていない音を先に）。
const labelOf = l => l.label + (l.sub ? `（${l.sub}）` : "");
function reviewSet() {
  const before = DATA.lessons.slice(0, LI);
  const recent = before.slice(-3), older = before.slice(0, -3);
  if (older.length <= 3) return before.slice(-6);
  const seen = JSON.parse(localStorage.getItem("phonics_seen_" + getChild()) || "{}");
  const miss = {};
  for (const r of JSON.parse(localStorage.getItem("phonics_log") || "[]")) {
    if (!isMine(r) || r.result !== "まちがい") continue;
    const name = String(r.lesson || "").replace(/ パターン\d+$/, "");
    const l = DATA.lessons.find(x => labelOf(x) === name) || DATA.lessons.find(x => x.label === r.correct);
    if (l) miss[l.id] = (miss[l.id] || 0) + 1;
  }
  const rank = shuffle(older.slice()).sort((a, b) => (miss[b.id] || 0) - (miss[a.id] || 0) || (seen[a.id] || 0) - (seen[b.id] || 0));
  return recent.concat(rank.slice(0, 3));
}
if (HAS_REV) {
  const tiles = document.getElementById("revTiles");
  enter.sR = () => {
    const prev = REV ? GL : reviewSet();
    const seen = JSON.parse(localStorage.getItem("phonics_seen_" + getChild()) || "{}");
    prev.forEach(l => seen[l.id] = Date.now());
    safeSet("phonics_seen_" + getChild(), JSON.stringify(seen));
    tiles.innerHTML = "";
    shuffle(prev.slice()).forEach(l => {
      const t = document.createElement("div");
      t.className = "tile"; t.textContent = l.label;
      t.onclick = () => { t.classList.add("on"); play("l_" + l.id); };
      tiles.appendChild(t);
    });
  };
}

// ---- 1 きょうの おと ----
const bigS = document.getElementById("bigS");
bigS.textContent = LESSON.label;
document.getElementById("bigSub").textContent = LESSON.sub || "";
const next1 = document.querySelector("#s1 [data-next]");
// 音が おわるまで「つぎへ」は押せない（12/13 保護者の指定。何回目でも）
enter.s1 = async () => { next1.disabled = true; if (await play(SND_LONG)) next1.disabled = false; };
bigS.onclick = async () => {
  bigS.classList.remove("wiggle"); void bigS.offsetWidth; bigS.classList.add("wiggle");
  if (await play(SND_LONG)) next1.disabled = false;
};

// ---- 2 たんごを きく ----
let wi = 0;
const wordCard = document.getElementById("wordCard");
const nextWord = document.querySelector("#s2 [data-next]");
const wordBtn = document.getElementById("wordBtn");
// 12/13 保護者の指定：音は さいしょに 出さない。文字だけ見せて 子どもに 言わせる →「きく」で 音と絵
// → 子どもが「🔊 sun」を 1 回 押して 自分でも 言う（「きく」と 合わせて 2 回 聞く。12/17 に 2 回 → 1 回）→「つぎへ」が 押せる。
// 連打よけ：押してから 2 秒は 押しても 反応しない（数にも 入れない）
const SAY_N = 1, COOL = 2000;
let shown = false, said = 0, lastPress = 0;
function sunLabel(w) { wordBtn.textContent = said < SAY_N ? `🔊 ${w}　あと ${SAY_N - said}` : `🔊 ${w}`; }
function reveal() {   // きく：音を鳴らして 同時に 絵・発音記号・意味を出す
  const w = LESSON.intro[wi];
  shown = true; said = 0; lastPress = Date.now();
  wordCard.innerHTML = wordHtml(w);
  wordCard.classList.remove("pop"); void wordCard.offsetWidth; wordCard.classList.add("pop");
  sunLabel(w);
  play(wf(w));
}
function saySun() {   // 「🔊 sun」：SAY_N 回で つぎへ
  const w = LESSON.intro[wi], now = Date.now();
  if (now - lastPress < COOL) return;
  lastPress = now;
  const r = wi;
  if (said < SAY_N) said++;
  sunLabel(w);
  wordBtn.classList.remove("wiggle"); void wordBtn.offsetWidth; wordBtn.classList.add("wiggle");
  play(wf(w)).then(ok => { if (ok && wi === r && said >= SAY_N) nextWord.disabled = false; });
}
wordBtn.onclick = () => { if (!shown) reveal(); else saySun(); };
wordCard.onclick = () => { if (shown) saySun(); };
function drawWord() {
  const w = LESSON.intro[wi];
  shown = false; said = 0;
  wordBtn.textContent = "🔊 きく";
  wordCard.innerHTML = `<div class="word only">${highlight(w)}</div>`;   // 文字だけ
  wordCard.classList.remove("pop"); void wordCard.offsetWidth; wordCard.classList.add("pop");
  nextWord.disabled = true;
}
enter.s2 = () => { wi = 0; drawWord(); };

// ---- つなぐ：絵も音も出さずに 単語だけ見せる → 子どもが 1 音ずつ言って つないで 読む →「こたえ」で 音 → 絵 ----
// （12/13 保護者の指定。区切った音を聞かせるやり方は 音が不自然なので やめた）。文字にさわると その音だけ出る（ヒント）。
const BL = DATA.blend.map(b => ({ w: b.w, parts: b.parts, ids: b.parts.map(p => p[1]) }));
const TODAY = new Set(REV ? GL.map(l => l.id) : [LESSON.id]);
const hasToday = b => b.ids.some(i => TODAY.has(i));
function pick(list, n) {   // きょうの音が入った単語を先に
  const a = shuffle(list.slice());
  return a.filter(hasToday).concat(a.filter(b => !hasToday(b))).slice(0, n);
}
const readable = BL.filter(b => b.ids.every(i => LEARNED.has(i)));   // ならった音だけで 読める単語
let rounds = [], ri = 0, roundDone = false;
const bTitle = document.getElementById("bTitle"), bPics = document.getElementById("bPics"), bTiles = document.getElementById("bTiles");
const bAns = document.getElementById("bAns"), bMark = document.getElementById("bMark");
const bAgain = document.getElementById("bAgain"), bNext = document.getElementById("bNext");
const bOk = document.getElementById("bOk"), bNg = document.getElementById("bNg"), skipB = document.getElementById("skipBlend");
enter.sB = () => {
  rounds = pick(readable, 5).map(b => ({ b }));
  if (!rounds.length) { blendState = ""; goNext("sB"); return; }   // 読める単語が まだ ない日
  ri = 0; blendRight = 0; blendCount = 0; blendState = "とちゅう";
  pre(rounds.map(r => [wf(r.b.w), r.b.ids.map(i => "s_" + i)]));
  drawRound();
};
function drawRound() {
  const r = rounds[ri], b = r.b;
  roundDone = false; bMark.textContent = "";
  bPics.innerHTML = ""; bTiles.innerHTML = ""; bAns.style.display = "none";
  bTitle.textContent = "📖 よんで みよう（1 おとずつ いって、つなげてね）";
  bAgain.textContent = "🔊 こたえ"; bAgain.style.display = "";
  bNext.style.display = "none"; bOk.style.display = "none"; bNg.style.display = "none";
  skipB.style.visibility = "";
  b.parts.forEach(([g, id]) => {
    const t = document.createElement("div");
    t.className = "tile"; t.textContent = g;
    t.onclick = () => { t.classList.add("on"); play("s_" + id); };   // ヒント：その文字の音だけ
    bTiles.appendChild(t);
  });
  // こたえ：単語の音を聞かせてから 絵を見せる
  bAgain.onclick = async () => {
    if (!roundDone) {
      roundDone = true;
      bAgain.style.display = "none";   // こたえの あとは「よめた」「むずかしい」だけ（絵を さわると もういちど 鳴る）
      const ok = await play(wf(b.w));
      if (rounds[ri] !== r) return;
      bAns.innerHTML = wordHtml(b.w); bAns.style.display = "";
      bAns.onclick = () => play(wf(b.w));
      bOk.style.display = ""; bNg.style.display = "";
      skipB.style.visibility = "hidden";   // こたえの あいだは「とばす」を かくす（低い画面で「むずかしい」に かぶるため）
      if (!ok) return;
    } else play(wf(b.w));
  };
}
// よめたかどうかは おうちの人が押す（記録に残す）
function blendAnswer(ok) {
  const b = rounds[ri].b;
  logAnswer(LABEL, "つなぐ（よむ）", b.w, ok ? "よめた" : "むずかしい", "よめた");
  blendCount++; if (ok) blendRight++;
  if (ri < rounds.length - 1) { ri++; drawRound(); return; }
  blendState = `よめた ${blendRight}/${blendCount}`;
  goNext("sB");
}
bOk.onclick = () => blendAnswer(true);
bNg.onclick = () => blendAnswer(false);
document.getElementById("skipBlend").onclick = () => {
  blendState = blendCount ? `とちゅうで とばした（よめた ${blendRight}/${blendCount}）` : "とばした";
  goNext("sB");
};

// ---- 3 ききわけ（音の日は ⭕❌、ふくしゅうの日は 3 つの音から えらぶ。右下の「とばす」で飛ばせる）----
let order = [], qi = 0, quizGen = 0;
const quizCard = document.getElementById("quizCard"), mark = document.getElementById("mark");
const choices = document.getElementById("choices");
document.getElementById("yesno").style.display = REV ? "none" : "";
const hasLetters = (w, l) => l.id === "ck" ? /[ck]/.test(w) : w.includes(l.letters);
// 発音記号で、その音が単語に「聞こえる」かを見る（つづりに無くても聞こえる音を、まちがいの選択肢に出さないため）
// 後読み (?<! は 古い iPad（iOS 16.3 まで）で 止まるので 使わない。「前の 1 文字が ちがう」は (?:^|[^…]) で書く
const SOUND_IPA = { s: "s", a: "æ", t: "t", i: "ɪ", p: "p", n: "n", ck: "k", e: "ɛ", h: "h", r: "r", m: "m", d: "d(?!ʒ)",
  g: "ɡ|g", o: "ɑ(?!r)|ɔ(?![rɪ])", u: "ʌ", l: "l", f: "f", b: "b", ai: "eɪ", j: "dʒ", oa: "oʊ", ie: "aɪ", ee: "(?:^|[^aeɔ])i",
  or: "ɔr", z: "z", w: "w", ng: "ŋ", v: "v", oo_s: "(?:^|[^oa])ʊ", oo_l: "(?:^|[^j])u", y: "j", x: "ks", ch: "tʃ", sh: "(?:^|[^t])ʃ",
  th_v: "ð", th_u: "θ", qu: "kw", ou: "aʊ", oi: "ɔɪ", ue: "ju", er: "ər|ɜr", ar: "ɑr" };
const START_IPA = { ee: "i", oo_s: "ʊ", oo_l: "u", sh: "ʃ" };   // 語のはじめなら 前の文字の決まりは いらない
const heard = (w, l, atStart) => {
  const ipa = WD[w].ipa.replace(/[\/ˈˌ]/g, "");
  if (atStart) return new RegExp("^(?:" + (START_IPA[l.id] || SOUND_IPA[l.id]) + ")").test(ipa);
  return new RegExp("(?:" + SOUND_IPA[l.id] + ")").test(ipa);
};
if (REV) {
  document.getElementById("quizQ").textContent = GL.every(l => l.mode === "start") ? "どの おとで はじまる？" : "どの おとが きこえる？";
} else {
  document.getElementById("quizQ").innerHTML = `<span class="lab" style="font-size:44px">${LESSON.label}</span>` +
    (LESSON.sub ? `<span style="font-size:18px">（${LESSON.sub}）</span>` : "") +
    (LESSON.mode === "start" ? " で はじまる？" : " の おとが はいってる？");
}
function drawQuiz() {
  const it = order[qi];
  quizCard.innerHTML = wordHtml(it.w, true, false);   // 文字・発音記号・意味は 見えない形で 場所だけ取る（答えたとき ⭕❌ が 動かないように。12/25）
  quizCard.classList.add("hid");
  mark.textContent = "";
  busy = false;
  if (REV) {
    choices.innerHTML = "";
    const others = shuffle(othersFor(it.w, it.l)).slice(0, 2);
    shuffle([it.l, ...others]).forEach(l => {
      const t = document.createElement("div");
      t.className = "tile"; t.textContent = l.label;
      t.onclick = () => answer(l === it.l, l.label, it.l.label);
      choices.appendChild(t);
    });
  }
  play(wf(it.w));
}
// ふくしゅうの日の まちがいの選択肢：その単語に 文字も音も 入っていない音
// 同じ文字の音（oo の みじかい・ながい、th の こえあり・なし）は どちらか 1 つだけ（同じ選択肢が 2 つ ならばないように。12/25）
const othersFor = (w, l) => { const atStart = GL.every(x => x.mode === "start"), seen = new Set();
  return shuffle(GL.filter(x => x !== l && !hasLetters(w, x) && !heard(w, x, atStart) && x.label !== l.label))
    .filter(x => !seen.has(x.label) && seen.add(x.label)); };
// ⭕ と ❌ を まぜる：同じ答えが 3 つ続かない・前半にも後半にも ⭕ と ❌ が入る（ただの でたらめだと ⭕⭕⭕❌❌❌ のように かたよって見える）
function mixedOrder(yes, no) {
  let best = null;
  for (let k = 0; k < 200; k++) {
    const a = shuffle(yes.concat(no)), h = Math.floor(a.length / 2);
    const run = a.some((x, i) => i >= 2 && x.yes === a[i - 1].yes && x.yes === a[i - 2].yes);
    const half = [a.slice(0, h), a.slice(h)].every(p => p.some(x => x.yes) && p.some(x => !x.yes));
    if (!run && half) return a;
    best = a;
  }
  return best;
}
enter.s3 = () => {
  order = REV
    ? shuffle(GL.map(l => { const ws = shuffle(yesAll(l)); return { w: ws.find(w => othersFor(w, l).length >= 2) || ws[0], l }; }))
    : mixedOrder([...new Set(LESSON.yes)].map(w => ({ w, yes: true })), LESSON.no.map(w => ({ w, yes: false })));
  qi = 0; quizRight = 0; quizCount = 0; quizWrong = []; quizState = "とちゅう"; quizGen++;
  drawQuiz();
};
quizCard.onclick = () => { if (!busy && order[qi]) play(wf(order[qi].w)); };
async function answer(ok, ansText, rightText) {
  if (busy || !order[qi]) return;
  busy = true;
  const it = order[qi], gen = quizGen;
  logAnswer(LABEL, "ききわけ", it.w, ansText, rightText);
  quizCount++; if (ok) quizRight++; else quizWrong.push(it.w);
  mark.textContent = ok ? "💮" : "🤔";
  quizCard.classList.remove("hid");
  quizCard.innerHTML = wordHtml(it.w, true, it.yes !== false);   // その音が無い単語は赤くしない
  await play(wf(it.w));
  await wait(500);
  if (gen !== quizGen || document.querySelector(".screen.show").id !== "s3") return;
  qi++;
  if (qi < order.length) drawQuiz(); else { quizState = `${quizRight}/${quizCount}`; goNext("s3"); }
}
document.querySelectorAll(".ans").forEach(b => b.onclick = () => {
  const ans = b.dataset.ans === "yes", it = order[qi];
  if (it) answer(ans === it.yes, ans ? "⭕" : "❌", it.yes ? "⭕" : "❌");
});
document.getElementById("skipQuiz").onclick = () => {
  busy = true;
  quizState = quizCount >= order.length && order.length ? `${quizRight}/${quizCount}`
    : quizCount ? `とちゅうで とばした（${quizRight}/${quizCount}）` : "とばした";
  goNext("s3");
};

// ---- 4 かく（書き順は任天堂「アルファベットの一般的な書き順」にそろえる）----
const STROKE_COLORS = ["#f08c1e", "#3aa83a", "#e8457a", "#3a8ad8"];
const NS = "http://www.w3.org/2000/svg";
const svg = document.getElementById("writeSvg");
const strokes = [];
if (REV) {
  // ふくしゅうの日は「聞いて書く」：音を聞いて、紙に文字を書き、こたえを見る
  document.querySelector("#s4 .writeRow").style.display = "none";
  document.querySelector("#s4 > .title").style.display = "none";
  document.getElementById("replayWrite").style.display = "none";
  document.getElementById("dict").style.display = "";
  let dOrder = [], di = 0, dEnd = false;
  const dAns = document.getElementById("dictAns"), dCount = document.getElementById("dictCount");
  const drawDict = () => {
    dAns.textContent = "";
    dCount.textContent = `${di + 1} / ${dOrder.length}`;
    play("l_" + dOrder[di].id);
  };
  enter.s4 = () => { dOrder = shuffle(GL.slice()).slice(0, 4); di = 0; dEnd = false; drawDict(); };
  document.getElementById("dictPlay").onclick = () => { if (!dEnd) play("l_" + dOrder[di].id); };
  document.getElementById("dictShow").onclick = () => { if (dEnd) return; dAns.textContent = dOrder[di].label; play("l_" + dOrder[di].id); };
  document.getElementById("dictNext").onclick = () => {
    if (dEnd) return;
    if (di < dOrder.length - 1) { di++; drawDict(); } else { dEnd = true; dAns.textContent = "👏"; dCount.textContent = "おわり！"; }
  };
} else {
  const letters = [...LESSON.letters];
  const CELL = 110;
  svg.setAttribute("viewBox", `-10 0 ${letters.length * CELL + 10} 200`);
  svg.style.width = `calc(min(50vh, 70vw) * ${(letters.length * CELL + 10) / 200})`;
  svg.style.maxWidth = "62vw";
  let html = "";
  for (const y of [30, 80, 150, 190]) html += `<line x1="-10" x2="${letters.length * CELL}" y1="${y}" y2="${y}" stroke="${y === 150 ? "#e2d2bc" : "#eee"}" stroke-width="${y === 150 ? 2 : 1.5}"/>`;
  svg.innerHTML = html;
  letters.forEach((ch, li) => {
    const g = document.createElementNS(NS, "g");
    g.setAttribute("transform", `translate(${li * CELL},0)`);
    svg.appendChild(g);
    const placed = [];
    (LETTERS[ch] || []).forEach((st, si) => {
      const color = STROKE_COLORS[si % 4];
      if (st.dot) {
        const c = document.createElementNS(NS, "circle");
        c.setAttribute("cx", st.dot[0]); c.setAttribute("cy", st.dot[1]); c.setAttribute("r", 9); c.setAttribute("fill", color);
        g.appendChild(c);
        strokes.push({ dot: c, label: numLabel(g, st.dot[0] + 20, st.dot[1] - 8, si + 1, color, placed) });
        return;
      }
      const guide = document.createElementNS(NS, "path");
      guide.setAttribute("d", st); guide.setAttribute("fill", "none"); guide.setAttribute("stroke", "#f5e9d8");
      guide.setAttribute("stroke-width", 16); guide.setAttribute("stroke-linecap", "round"); guide.setAttribute("stroke-linejoin", "round");
      g.insertBefore(guide, g.firstChild);
      const p = document.createElementNS(NS, "path");
      p.setAttribute("d", st); p.setAttribute("fill", "none"); p.setAttribute("stroke", color);
      p.setAttribute("stroke-width", 13); p.setAttribute("stroke-linecap", "round"); p.setAttribute("stroke-linejoin", "round");
      g.appendChild(p);
      const len = p.getTotalLength();
      // 書きはじめの点と番号（文字のまん中から外へずらす）
      const s0 = p.getPointAtLength(0), s1 = p.getPointAtLength(Math.min(len, 2));
      const startDot = document.createElementNS(NS, "circle");
      startDot.setAttribute("cx", s0.x); startDot.setAttribute("cy", s0.y); startDot.setAttribute("r", 7); startDot.setAttribute("fill", color);
      g.appendChild(startDot);
      let nx = -(s1.y - s0.y), ny = s1.x - s0.x; const n = Math.hypot(nx, ny) || 1; nx /= n; ny /= n;
      if ((s0.x + nx - 50) ** 2 + (s0.y + ny - 115) ** 2 < (s0.x - 50) ** 2 + (s0.y - 115) ** 2) { nx = -nx; ny = -ny; }
      const lab = numLabel(g, s0.x + nx * 20, s0.y + ny * 20, si + 1, color, placed);
      // 向きの矢印
      const arrows = [];
      const count = Math.max(1, Math.round(len / 55));
      for (let k = 1; k <= count; k++) {
        const f = k / (count + 1), L = f * len;
        const a = p.getPointAtLength(Math.max(0, L - 1)), b2 = p.getPointAtLength(Math.min(len, L + 1)), m = p.getPointAtLength(L);
        const ang = Math.atan2(b2.y - a.y, b2.x - a.x) * 180 / Math.PI;
        const ar = document.createElementNS(NS, "path");
        ar.setAttribute("d", "M-3.5 -5 L3.5 0 L-3.5 5"); ar.setAttribute("fill", "none"); ar.setAttribute("stroke", "#fff");
        ar.setAttribute("stroke-width", 2.8); ar.setAttribute("stroke-linecap", "round"); ar.setAttribute("stroke-linejoin", "round");
        ar.setAttribute("transform", `translate(${m.x.toFixed(1)},${m.y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
        g.appendChild(ar);
        arrows.push({ el: ar, f });
      }
      strokes.push({ el: p, len, arrows, label: lab, startDot });
    });
  });
  document.getElementById("writeWords").innerHTML = LESSON.intro.map(w => {
    const d = WD[w];
    return `<div class="ww" data-w="${w}"><span class="pic${isNum(d.pic) ? " num" : ""}">${picHtml(d.pic)}</span>` +
      `<span class="word">${highlight(w)}</span><span class="ipa">${d.ipa}</span><span class="mean">${d.mean}</span></div>`;
  }).join("");
  document.querySelectorAll(".ww").forEach(el => el.onclick = () => play(wf(el.dataset.w)));
  enter.s4 = () => animateWrite();
  document.getElementById("replayWrite").onclick = () => { animateWrite(); play(SND_LONG); };
}
function numLabel(g, x, y, n, color, placed) {
  for (const q of placed) if (Math.hypot(q[0] - x, q[1] - y) < 22) { y -= 22; }   // 重なるときは上へずらす
  placed.push([x, y]);
  const t = document.createElementNS(NS, "g");
  t.setAttribute("transform", `translate(${x.toFixed(1)},${y.toFixed(1)})`);
  t.innerHTML = `<circle r="11" fill="${color}"/><text text-anchor="middle" dominant-baseline="central" font-size="14" font-weight="bold" fill="#fff" font-family="Arial">${n}</text>`;
  g.appendChild(t);
  return t;
}
let writeTimers = [];
function animateWrite() {
  writeTimers.forEach(clearTimeout); writeTimers = [];
  let t = 0;
  for (const s of strokes) {
    if (s.dot) {
      s.dot.style.opacity = 0; s.label.style.opacity = 0.25;
      writeTimers.push(setTimeout(() => { s.dot.style.opacity = 1; s.label.style.opacity = 1; }, t));
      t += 500; continue;
    }
    const dur = Math.max(500, s.len * 9);
    s.el.style.transition = "none";
    s.el.style.strokeDasharray = s.len; s.el.style.strokeDashoffset = s.len;
    s.arrows.forEach(a => a.el.style.opacity = 0);
    s.label.style.opacity = 0.25; s.startDot.style.opacity = 0.25;
    const start = t;
    writeTimers.push(setTimeout(() => {
      s.label.style.opacity = 1; s.startDot.style.opacity = 1;
      void s.el.getBoundingClientRect();
      s.el.style.transition = `stroke-dashoffset ${dur}ms linear`;
      s.el.style.strokeDashoffset = 0;
    }, start));
    s.arrows.forEach(a => writeTimers.push(setTimeout(() => a.el.style.opacity = 1, start + a.f * dur + 60)));
    t += dur + 350;
  }
}

// ---- きいて かく（6 日目から）：単語を聞いて紙に書き、こたえ（文字のタイル）で答え合わせ ----
if (HAS_DICT) {
  let dw = [], dj = 0, dOk = 0;
  const dwCount = document.getElementById("dwCount"), dwPic = document.getElementById("dwPic"), dwTiles = document.getElementById("dwTiles");
  const dwJudge = document.getElementById("dwJudge"), dwShow = document.getElementById("dwShow");
  const drawDw = () => {
    dwCount.textContent = `${dj + 1} / ${dw.length}`;
    dwPic.innerHTML = ""; dwTiles.innerHTML = ""; dwJudge.style.display = "none"; dwShow.style.display = "";
    play(wf(dw[dj].w));
  };
  enter.sD = () => { dw = pick(readable, 2); dj = 0; dOk = 0; dictState = "とちゅう"; pre(dw.map(b => ["b_" + WD[b.w].file, wf(b.w)])); drawDw(); };
  document.getElementById("dwPlay").onclick = () => play(wf(dw[dj].w));
  document.getElementById("dwSlow").onclick = () => play("b_" + WD[dw[dj].w].file);
  dwShow.onclick = () => {
    const b = dw[dj];
    dwPic.innerHTML = `<div class="opt ok${isNum(WD[b.w].pic) ? " num" : ""}">${picHtml(WD[b.w].pic)}</div>`;
    b.parts.forEach(([g, id]) => {
      const t = document.createElement("div");
      t.className = "tile"; t.textContent = g;
      t.onclick = () => play("s_" + id);
      dwTiles.appendChild(t);
    });
    dwShow.style.display = "none"; dwJudge.style.display = "";
    play(wf(b.w));
  };
  const judge = ok => {
    const b = dw[dj];
    logAnswer(LABEL, "きいて かく", b.w, ok ? "かけた" : "まちがえた", "かけた");
    if (ok) dOk++;
    if (dj < dw.length - 1) { dj++; drawDw(); } else { dictState = `${dOk}/${dw.length}`; goNext("sD"); }
  };
  document.getElementById("dwOk").onclick = () => judge(true);
  document.getElementById("dwNg").onclick = () => judge(false);
  document.getElementById("skipDict").onclick = () => { dictState = dj || dOk ? `とちゅうで とばした（${dOk}/${dw.length}）` : "とばした"; goNext("sD"); };
}

// ---- ことば（ふくしゅうの日）：そのまま おぼえる ことば 2 つ → ならった音だけで読める 短い句 2 つ ----
if (REV) {
  const items = (DATA.tricky[REV] || []).map(x => ({ kind: "tricky", ...x })).concat((DATA.phrases[REV] || []).map(x => ({ kind: "phrase", ...x })));
  pre(items.map(x => x.file));
  let ti = 0, loggedAt = -1;
  const tTitle = document.getElementById("tTitle"), tCard = document.getElementById("tCard"), tPlay = document.getElementById("tPlay"), tNext = document.getElementById("tNext");
  const drawT = () => {
    const it = items[ti];
    tNext.disabled = true;
    if (it.kind === "tricky") {
      tTitle.textContent = "👀 そのまま おぼえる ことば";
      tCard.innerHTML = `<div class="word" style="font-size:min(22vh,26vw)">${it.w}</div><div class="mean">${it.mean}</div>`;
      tPlay.textContent = "🔊 きく";
      play(it.file).then(() => tNext.disabled = false);
    } else {
      tTitle.textContent = "📖 よんで みよう";
      tCard.innerHTML = `<div class="word" style="font-size:min(8vh,6.2vw)">${it.t}</div><div class="mean" id="tMean" style="visibility:hidden">${it.mean}</div>`;
      tPlay.textContent = "🔊 こたえ";
    }
  };
  const hear = () => {
    const it = items[ti];
    const m = document.getElementById("tMean"); if (m) m.style.visibility = "";
    if (loggedAt !== ti) { loggedAt = ti; logAnswer(LABEL, it.kind === "tricky" ? "ことば（おぼえる）" : "ことば（よむ）", it.w || it.t, "きいた", "きいた"); }
    play(it.file).then(() => tNext.disabled = false);
  };
  tPlay.onclick = hear; tCard.onclick = hear;
  tNext.onclick = () => { if (ti < items.length - 1) { ti++; drawT(); } else goNext("sT"); };
  enter.sT = () => { ti = 0; loggedAt = -1; drawT(); };
}

// ---- 5 おわり：自動で記録（パソコンの 学習記録.csv へ。送れないときは端末にためる）----
let finishCount = 0;   // 「はじめから」で もう一度おわったら、きろくは 足さずに 書きかえる
enter.s5 = async () => {
  setDone(LESSON.id);
  if (PAT_KEY) safeSet(PAT_KEY, String(P));
  logAnswer(LABEL, "おわり", "1 日分", "できた", "できた");
  const saved = document.getElementById("saved");
  saved.textContent = "きろく ちゅう…";
  const ok = await sendFinish({
    "日時": new Date().toLocaleString("ja-JP"), "名前": childName(), "レッスン": LABEL,
    "かかった時間（分）": Math.max(1, Math.round((Date.now() - startedAt) / 60000)),
    "つなぐ": blendState, "ききわけ": quizState, "かきとり": dictState, "まちがえた単語": quizWrong.join(" "),
  }, finishCount++ > 0);
  saved.textContent = ok ? "📒 きろく しました" : "📒 きろく しました（パソコンへは あとで おくります）";
};
document.getElementById("againBtn").onclick = () => { startedAt = Date.now(); show(STEPS[0]); };
const DAYS = allDays();
const nextDay = DAYS[DAYS.findIndex(d => d.id === LESSON.id) + 1];
const nextBtn = document.getElementById("nextLesson");
if (nextDay) { nextBtn.onclick = () => location.href = nextDay.url; nextBtn.textContent = nextDay.g ? "ふくしゅうの ひ ▶" : "つぎの おと ▶"; }
else nextBtn.style.display = "none";

// ---- おうちの人へ ----
document.getElementById("pTitle").textContent = `おうちの人へ（${LABEL}）`;
document.getElementById("pLines").innerHTML = REV
  ? `グループ ${REV} の 6 音（${GL.map(l => l.label).join("・")}）をまとめて復習する日です。<br>` +
    `「ふくしゅう」：文字を見せて、子どもに先に音を言わせてから、さわって答え合わせをします。<br>` +
    `「つなぐ」：絵も音も出さずに 単語だけ出ます。子どもが 1 音ずつ言って つないで読みます（文字にさわると その音だけ出ます）。読めたら「こたえ」で 音と絵が出ます。よめたかどうかを押してください。<br>` +
    `「ききわけ」：単語を聞いて、どの音かを 3 つから選びます。<br>` +
    `「かく」：音だけを聞いて、紙に文字を書きます。「こたえ」で文字が出ます。<br>` +
    `「ことば」：the や I のように、音どおりに読めない ことばを 2 つ、そのまま おぼえます。そのあと、ならった音だけで読める 短い句を 2 つ読みます。子どもが読んでから「こたえ」を押してください。<br>` +
    `目安：文字を見てすぐ音が言える・「つなぐ」で 5 問中 4 問以上できる・聞いた音の文字が書ける、なら次のグループへ。`
  : `${LESSON.note}<br>` +
    `音は、文字の名前（エー、ビー）ではなく、音（${LESSON.hold ? "のばして" : "短く"}）で言います。子どもと一緒に、まねして言ってください。<br>` +
    `「たんごを きく」：はじめは 文字だけ出ます。子どもに 先に 言わせてから「きく」を押すと、音と絵が出ます。そのあと 子どもが 単語のボタンを もう 1 回 押して 自分でも 言うと、「つぎへ」が押せます。押してから 2 秒は 押しても 反応しません。<br>` +
    (READ_N ? `「つなぐ」：絵も音も出さずに、ならった文字だけの単語が出ます。子どもが 1 音ずつ言って つないで読みます（文字にさわると その音だけ出ます）。読めたら「こたえ」で 音と絵が出ます。よめたかどうかを押してください。<br>` : "") +
    `「ききわけ」でまちがえた単語は、${LESSON.mode === "start" ? "最初の音" : "その音のところ"}をゆっくり聞かせてください。やらない日は右下の「とばす」で飛ばせます。<br>` +
    `「かく」では、紙（ノート）とえんぴつを用意してください。番号の順に、点から書きはじめます。<br>` +
    (HAS_REV ? `「ふくしゅう」では、文字を見せて、子どもに先に音を言わせてから、さわって答え合わせをします。前の 3 音と、もっと前の音（まちがいの多い音・しばらく出ていない音）から 3 つが出ます。<br>` : "") +
    (HAS_DICT ? `「きいて かく」：単語を聞いて、1 音ずつ言いながら紙に書きます。「こたえ」で文字が出たら、書けたかどうかを押します。<br>` : "") +
    `かけたら、まえの文字を 2〜3 個、音だけ言って書かせてみてください（聞いて書く練習）。`;
const parent = document.getElementById("parent");
document.getElementById("parentBtn").onclick = () => {
  const rows = JSON.parse(localStorage.getItem("phonics_log") || "[]").slice().reverse();
  document.getElementById("logTable").innerHTML =
    "<tr><th>日時</th><th>名前</th><th>レッスン</th><th>部分</th><th>問題</th><th>子どもの答え</th><th>正しい答え</th><th>結果</th></tr>" +
    rows.map(r => "<tr>" + [r.time, r.name, r.lesson, r.part, r.question, r.answer, r.correct, r.result].map(v => `<td>${escHtml(v)}</td>`).join("") + "</tr>").join("");
  parent.style.display = "block";
};
document.getElementById("closeParent").onclick = () => parent.style.display = "none";
document.getElementById("csvBtn").onclick = () => {
  const rows = JSON.parse(localStorage.getItem("phonics_log") || "[]");
  if (!rows.length) { alert("まだ きろくが ありません。"); return; }
  saveCsv(["日時", "名前", "レッスン", "部分", "問題", "子どもの答え", "正しい答え", "結果"],
    rows.map(r => [r.time, r.name, r.lesson, r.part, r.question, r.answer, r.correct, r.result]), "フォニックス記録");
};
// その日に使う音声を、はじめに取っておく
pre(REV ? "" : SND_LONG, LESSON.intro.map(wf), [...(LESSON.yes || []), ...(LESSON.no || [])].map(wf),
    DATA.lessons.slice(0, LI + 1).map(l => ["l_" + l.id, "s_" + l.id]), REV ? GL.flatMap(l => yesAll(l).map(wf)) : []);
show("s0");
