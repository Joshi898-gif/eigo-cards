// フォニックスの オフライン対応。教材や音声を直したら、下の V を 新しくする（古い取りおきが 消える）。
// 音声は 版の入らない取りおき AUDIO に入れる（公開しなおしても消えない）。音声の中身が変わると ?h= が変わるので 新しい音になる。
const AUDIO = "phonics-audio";
const V = "phonics-202612120939";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("phonics-") && k !== V && k !== AUDIO).map(k => caches.delete(k)))).then(() => self.clients.claim())));

// Safari は 音声を「一部分だけ」たのむ（Range）。取りおきから その部分だけを 切って返す。
async function ranged(req, res) {
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get("range") || "");
  if (!m) return res;
  const buf = await res.arrayBuffer(), size = buf.byteLength;
  let a = m[1] === "" ? Math.max(0, size - Number(m[2])) : Number(m[1]);
  let b = m[1] === "" || m[2] === "" ? size - 1 : Math.min(Number(m[2]), size - 1);
  if (a > b || a >= size) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  return new Response(buf.slice(a, b + 1), { status: 206, headers: {
    "Content-Type": res.headers.get("Content-Type") || "audio/mpeg", "Content-Range": `bytes ${a}-${b}/${size}`,
    "Content-Length": String(b - a + 1), "Accept-Ranges": "bytes" } });
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (u.origin !== location.origin) return;
  if (u.pathname.includes("/audio/")) {
    // 音声：取りおきが あれば それを使う。なければ 取ってきて 取りおく
    e.respondWith((async () => {
      const c = await caches.open(AUDIO);
      let hit = await c.match(u.href);
      if (!hit) {
        const res = await fetch(u.href);
        if (!res.ok) return res;
        await c.put(u.href, res.clone());
        hit = res;
      }
      return req.headers.has("range") ? ranged(req, hit) : hit;
    })());
  } else {
    // 画面とプログラム：いつも新しいものを取りに行き、つながらないときだけ 取りおきを使う
    e.respondWith((async () => {
      const c = await caches.open(V);
      try {
        const res = await fetch(req);
        if (res.ok) c.put(req, res.clone());
        return res;
      } catch (err) {
        return (await c.match(req)) || (await c.match(req, { ignoreSearch: true })) || Response.error();
      }
    })());
  }
});
