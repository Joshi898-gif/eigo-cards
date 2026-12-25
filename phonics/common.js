// メニューとレッスンで共通の、名前・記録まわり（記録は端末の中に、子どもごとに分けてためる）
function getNames() { return JSON.parse(localStorage.getItem("phonics_names") || '["1 ばん","2 ばん","3 ばん"]'); }
// 端末の保存場所（localStorage）が いっぱいでも 画面を止めない。phonics_log は古い分を へらして もう一度
function safeSet(k, v) {
  try { localStorage.setItem(k, v); return true; } catch (e) {
    try {
      const log = JSON.parse(localStorage.getItem("phonics_log") || "[]");
      if (log.length > 500) { localStorage.setItem("phonics_log", JSON.stringify(log.slice(-500))); localStorage.setItem(k, v); return true; }
    } catch (e2) {}
    return false;
  }
}
function setNames(n) { safeSet("phonics_names", JSON.stringify(n)); }
function getChild() { return +(localStorage.getItem("phonics_child") || 0); }
function setChild(i) { safeSet("phonics_child", String(i)); }
function childName() { return getNames()[getChild()]; }
function getDone() { return JSON.parse(localStorage.getItem("phonics_done_" + getChild()) || "{}"); }
function setDone(id) { const d = getDone(); d[id] = new Date().toLocaleString("ja-JP"); safeSet("phonics_done_" + getChild(), JSON.stringify(d)); }

// 記録の 1 行が いま えらんでいる子のものか。番号（child）で見分ける（12/19。名前で見分けると、名前をかえたとき 苦手な音が 引きつがれない）。
// 番号の入っていない 前の記録だけ、名前で見分ける
function isMine(r) { return typeof r.child === "number" ? r.child === getChild() : r.name === childName(); }
// i 番目の子の なまえを かえる。その子の 前の記録（phonics_log・phonics_history）の名前も 新しい名前にする
function renameChild(i, name) {
  const names = getNames(), old = names[i];
  if (!name || name === old) return;
  const shared = names.some((n, k) => k !== i && n === old);   // ほかの子も 同じ名前だった（名前だけでは 見分けられない）
  try {
    const rows = JSON.parse(localStorage.getItem("phonics_log") || "[]");
    for (const r of rows) {
      if (typeof r.child === "number" ? r.child === i : (!shared && r.name === old)) { r.name = name; r.child = i; }
    }
    safeSet("phonics_log", JSON.stringify(rows));
    if (!shared) {
      const h = JSON.parse(localStorage.getItem("phonics_history") || "[]");
      for (const r of h) if (r["名前"] === old) r["名前"] = name;
      safeSet("phonics_history", JSON.stringify(h));
    }
  } catch (e) {}
  names[i] = name; setNames(names);
}

// 1 問ごとの記録（端末の中）。新しい 3,000 行だけ残す（ふくしゅうの 苦手えらびには 最近の分で足りる）
const LOG_MAX = 3000;
function logAnswer(lesson, part, question, answer, correct) {
  try {
    const rows = JSON.parse(localStorage.getItem("phonics_log") || "[]");
    rows.push({ time: new Date().toLocaleString("ja-JP"), name: childName(), child: getChild(), lesson, part, question, answer, correct,
                result: answer === correct ? "正解" : "まちがい" });
    safeSet("phonics_log", JSON.stringify(rows.slice(-LOG_MAX)));
  } catch (e) {}   // 記録できなくても 画面は進める
}

// おわったときの 1 行。いつも端末の中（phonics_history）にためる → メニューの「きろくを Excel に」で取り出せる。
// パソコンのサーバー（localhost）で開いているときは、学習記録.csv にも送る（送れなければ ためて次に送る）。
const LOCAL = ["localhost", "127.0.0.1"].includes(location.hostname) && location.port === "8773";
async function sendFinish(row, replaceLast) {
  const h = JSON.parse(localStorage.getItem("phonics_history") || "[]");
  if (replaceLast && h.length) h[h.length - 1] = row; else h.push(row);
  safeSet("phonics_history", JSON.stringify(h));
  if (!LOCAL) return true;
  // 「はじめから」で もう一度おわったときも、学習記録.csv には「（やりなおし）」を付けて 1 行足す
  const q = JSON.parse(localStorage.getItem("phonics_unsent") || "[]");
  q.push(replaceLast ? Object.assign({}, row, { "レッスン": row["レッスン"] + "（やりなおし）" }) : row);
  const left = [];
  for (const r of q) {
    try {
      const res = await fetch("/log", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(r) });
      if (!res.ok) throw new Error(res.status);
    } catch (e) { left.push(r); }
  }
  safeSet("phonics_unsent", JSON.stringify(left));
  return left.length === 0;
}

// きろくを CSV（Excel で開ける）にして保存する
const COLUMNS = ["日時", "名前", "レッスン", "かかった時間（分）", "つなぐ", "ききわけ", "かきとり", "まちがえた単語"];
function downloadHistory() {
  const h = JSON.parse(localStorage.getItem("phonics_history") || "[]");
  if (!h.length) { alert("まだ きろくが ありません。"); return; }
  saveCsv(COLUMNS, h.map(r => COLUMNS.map(c => r[c])), "フォニックス学習記録");
}
function saveCsv(head, rows, base) {
  const esc = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csv = [head, ...rows].map(r => r.map(esc).join(",")).join("\r\n");
  const d = new Date(), day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv" }));
  a.download = `${base}_${day}.csv`;
  document.body.appendChild(a); a.click(); a.remove();
}
const escHtml = v => String(v ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// 49 日の並び：各グループの 6 音のあとに「ふくしゅうの日」（id は "rev1"〜"rev7"）
function allDays() {
  const days = [];
  for (let g = 1; g <= 7; g++) {
    DATA.lessons.filter(l => l.g === g).forEach(l => days.push({ id: l.id, url: "lesson.html?id=" + encodeURIComponent(l.id) }));
    days.push({ id: "rev" + g, g, url: "lesson.html?review=" + g });
  }
  return days;
}

// オフライン対応：sw.js が音声と画面を端末に取っておく（2 回目からは通信なしで出る）。
// 公開ページ（https）だけ。パソコンの中（localhost）では、音声を作り直したときに古い音が残らないよう、使わない。
if ("serviceWorker" in navigator && location.protocol === "https:") {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
// 作りなおして 使わなくなった 古い音声を、端末の取りおきから消す（最初のページを開いて 少ししてから。12/19）。
// 取りおきが まだ無い端末では 何もしない
async function pruneAudio() {
  try {
    if (!("caches" in window) || !(await caches.has("phonics-audio"))) return 0;
    const keep = new Set(allAudio().map(n => new URL(audioUrl(n), location.href).href));
    const c = await caches.open("phonics-audio"); let n = 0;
    for (const req of await c.keys()) if (!keep.has(req.url)) { await c.delete(req); n++; }
    return n;
  } catch (e) { return 0; }
}
// 音声の場所。?h= は中身の印（作りなおすと変わる → 端末の取りおきが 古い音のまま残らない）
function audioUrl(n) { const h = DATA.ah && DATA.ah[n]; return "audio/" + n + ".mp3" + (h ? "?h=" + h : ""); }
// 電波なし用の仕組み（service worker）が この開き方で 使えるか
async function offlineReady() {
  if (!("serviceWorker" in navigator) || location.protocol !== "https:") return false;
  const ok = await Promise.race([navigator.serviceWorker.ready.then(() => true), new Promise(r => setTimeout(() => r(false), 8000))]);
  return ok;
}
// 教材で使う音声ファイルの名前ぜんぶ
function allAudio() {
  const f = w => DATA.words[w].file, out = new Set();
  for (const l of DATA.lessons) {
    out.add("s_" + l.id); out.add("l_" + l.id);
    for (const s of (l.sets || [l])) {
      s.intro.forEach(w => out.add("w_" + f(w)));
      s.yes.concat(s.no).forEach(w => out.add("w_" + f(w)));
    }
  }
  DATA.blend.forEach(b => { out.add("b_" + f(b.w)); out.add("w_" + f(b.w)); });
  Object.values(DATA.tricky || {}).flat().concat(Object.values(DATA.phrases || {}).flat()).forEach(x => out.add(x.file));
  return [...out];
}
// ぜんぶの音声と画面を先に取っておく（電波のない所で使う前に、おうちの人が 1 回 押す）
async function downloadAll(onProgress) {
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  const pages = ["index.html", "lesson.html", "check.html"];
  const urls = new Set(pages.concat(["./"]));
  for (const p of pages) {
    try { (await (await fetch(p)).text()).replace(/<script src="([^"]+)"/g, (_, u) => urls.add(u)); } catch (e) {}
  }
  allAudio().forEach(n => urls.add(audioUrl(n)));
  Object.values(DATA.words).forEach(d => { if (d.pic.startsWith("img:")) urls.add("img/" + d.pic.slice(4) + ".jpg"); });   // 写真の絵
  const list = [...urls]; let done = 0, failed = 0;
  const worker = async () => {
    while (list.length) {
      const u = list.pop();
      // 1 つが止まっても 全体が止まらないように、20 秒で あきらめて つぎへ（もう一度 押せば 取りなおす）
      const ac = new AbortController(), t = setTimeout(() => ac.abort(), 20000);
      try { const r = await fetch(u, { signal: ac.signal }); if (!r.ok) failed++; else await r.blob(); } catch (e) { failed++; }
      clearTimeout(t);
      onProgress(++done, urls.size);
    }
  };
  await Promise.all([1, 2, 3, 4, 5, 6].map(worker));
  await pruneAudio();   // 作りなおして 使わなくなった 古い音声を 取りおきから消す
  return failed;
}
