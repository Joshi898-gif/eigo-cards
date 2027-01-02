/* 理奈の勉強の記録を、理奈さん専用の Google の表に送る部品（2027-01-02「理奈も記録できる仕組みにして」。正本は クロード/理奈の記録/kiroku.js）
   1 問ごとに RK.log を呼ぶと、この端末にためる（rinam-out）。つないだ端末（rinam-okuri がある）だけが送る。つながないうちは、どこにも送らない
   みな・まな、イーリンの表とは別。送り先と合い言葉は、この端末の中だけ（公開ファイルには書かない） */
window.RK = (() => {
  const OUT = 'rinam-out', CON = 'rinam-okuri', DEV = 'rinam-dev', MAX = 4000, p2 = n => String(n).padStart(2, '0');
  const rd = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }, wr = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const okUrl = u => /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(u) || /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && /^http:\/\/(localhost|127\.0\.0\.1):\d+\//.test(u);
  const con = () => { const c = rd(CON, null); return c && c.k && okUrl(c.u) ? c : null; }, out = () => { const l = rd(OUT, []); return Array.isArray(l) ? l.filter(r => Array.isArray(r) && r.length === 11) : []; };
  const dev = () => { let d = rd(DEV, ''); if (typeof d !== 'string' || !d) { d = Math.random().toString(36).slice(2, 10); wr(DEV, d); } return d; }, plain = s => String(s == null ? '' : s).replace(/\{([^|{}]+)\|[^{}]+\}/g, '$1').replace(/\*\*|\[\[|\]\]/g, '').replace(/<[^>]*>/g, ''); let n = 0, tm = 0, run = null;
  /* ka 科目、kyu 級やまとまり、q 問題、mo 種類、ok 正解か（null は数えない）、c まちがえて選んだ答え、id 問題の番号 */
  function log(ka, kyu, q, mo, ok, c, id) { const d = new Date(), l = out(); l.push([`${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`, `${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(d.getSeconds())}`, ka, plain(kyu), plain(q).slice(0, 200), plain(mo), ok == null ? '—' : ok ? '正解' : 'まちがい', '', ok ? '' : plain(c).slice(0, 100), [dev(), d.getTime().toString(36), n++].join('-'), String(id || '')]); wr(OUT, l.slice(-MAX)); clearTimeout(tm); tm = setTimeout(sync, 15000); }
  async function go() { for (let t = 0; t < 50; t++) { const c = con(), l = out().slice(0, 100); if (!c || !l.length) return; let e = 'net'; const body = JSON.stringify({ k: c.k, n: c.n, r: l }); try { const z = await (await fetch(c.u, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body, keepalive: body.length < 20000 })).json(); e = z.ok ? '' : z.e || 'net'; } catch (x) { }
      const c2 = con(); if (!c2 || c2.k !== c.k) return; c2.err = e; if (!e) { c2.at = Date.now(); const s = new Set(l.map(r => r[9])); wr(OUT, out().filter(r => !s.has(r[9]))); } wr(CON, c2); if (e) return; } }
  const sync = () => run = run || go().catch(() => { }).finally(() => { run = null; });
  setTimeout(sync, 800); addEventListener('online', sync); document.addEventListener('visibilitychange', () => document.hidden && sync()); addEventListener('pagehide', sync);
  return { log: (...a) => { try { log(...a); } catch (e) { } }, sync, mada: () => out().length, con };
})();
