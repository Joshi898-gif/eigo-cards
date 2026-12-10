// メニューとレッスンで共通の、名前・記録まわり（記録は端末の中に、子どもごとに分けてためる）
function getNames() { return JSON.parse(localStorage.getItem("phonics_names") || '["1 ばん","2 ばん","3 ばん"]'); }
function setNames(n) { localStorage.setItem("phonics_names", JSON.stringify(n)); }
function getChild() { return +(localStorage.getItem("phonics_child") || 0); }
function setChild(i) { localStorage.setItem("phonics_child", String(i)); }
function childName() { return getNames()[getChild()]; }
function getDone() { return JSON.parse(localStorage.getItem("phonics_done_" + getChild()) || "{}"); }
function setDone(id) { const d = getDone(); d[id] = new Date().toLocaleString("ja-JP"); localStorage.setItem("phonics_done_" + getChild(), JSON.stringify(d)); }

// 1 問ごとの記録（端末の中）
function logAnswer(lesson, part, question, answer, correct) {
  const rows = JSON.parse(localStorage.getItem("phonics_log") || "[]");
  rows.push({ time: new Date().toLocaleString("ja-JP"), name: childName(), lesson, part, question, answer, correct,
              result: answer === correct ? "正解" : "まちがい" });
  localStorage.setItem("phonics_log", JSON.stringify(rows));
}

// おわったときの 1 行。いつも端末の中（phonics_history）にためる → メニューの「きろくを Excel に」で取り出せる。
// パソコンのサーバー（localhost）で開いているときは、学習記録.csv にも送る（送れなければ ためて次に送る）。
const LOCAL = ["localhost", "127.0.0.1"].includes(location.hostname) && location.port === "8773";
async function sendFinish(row, replaceLast) {
  const h = JSON.parse(localStorage.getItem("phonics_history") || "[]");
  if (replaceLast && h.length) h[h.length - 1] = row; else h.push(row);
  localStorage.setItem("phonics_history", JSON.stringify(h));
  if (!LOCAL || replaceLast) return true;
  const q = JSON.parse(localStorage.getItem("phonics_unsent") || "[]");
  q.push(row);
  const left = [];
  for (const r of q) {
    try {
      const res = await fetch("/log", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(r) });
      if (!res.ok) throw new Error(res.status);
    } catch (e) { left.push(r); }
  }
  localStorage.setItem("phonics_unsent", JSON.stringify(left));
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
