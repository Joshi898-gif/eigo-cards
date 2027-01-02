/* 五線譜を描く・鳴らす 小さな道具（記号の絵は全部 自作の線）。
   書き方： C4q=ド（4 の高さ）の 4 分音符。長さ w h q e s（全・2 分・4 分・8 分・16 分）、. で付点。r で休符（rq）。# b n は臨時記号（F#4q）
   ( … )=連桁、3( … )=三連符、~=タイ、< … >=スラー、' スタッカート _ テヌート ^ アクセント（音符のうしろ）
   |  ||  |]  |:  :|  [1 [2=1・2 番かっこ、@p @mf など、@cr( @di( … @)=クレシェンド・デクレシェンド、@Fine @D.C. @D.S. @segno @coda */
(function (G) {
const IX = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 }, SEMI = [0, 2, 4, 5, 7, 9, 11], DO = ['ド', 'レ', 'ミ', 'ファ', 'ソ', 'ラ', 'シ'], LEN = { w: 4, h: 2, q: 1, e: .5, s: .25 }, SH = [3, 0, 4, 1, 5, 2, 6];
const keyOf = k => { const m = {}; (k > 0 ? SH.slice(0, k) : SH.slice().reverse().slice(0, -k)).forEach(i => m[i] = k > 0 ? 1 : -1); return m; };
/* 文字 → 小節。音の高さ（midi）は 調号と、その小節の前の臨時記号から決める */
function parse(src, o = {}) {
  const ks = keyOf(o.k || 0), ms = []; let m = { ev: [], sta: '', end: '|' }, acc = {}, beam = null, tri = false, slur = false, bid = 0;
  const close = e => { m.end = e; ms.push(m); m = { ev: [], sta: '', end: '|' }; acc = {}; };
  for (const t of src.trim().split(/\s+/)) {
    if (t === '|' || t === '||' || t === '|]' || t === ':|') { close(t); continue; }
    if (t === '|:') { if (m.ev.length) close('|'); m.sta = '|:'; continue; }
    if (/^\[[12]$/.test(t)) { m.volta = +t[1]; continue; }
    if (t[0] === '@') { m.ev.push({ mark: t.slice(1) }); continue; }
    if (t === '(' || t === '3(') { beam = ++bid; tri = t === '3('; continue; }
    if (t === ')') { beam = null; tri = false; continue; }
    if (t === '<') { slur = true; m.ev.push({ mark: 'sl(' }); continue; }
    if (t === '>') { slur = false; m.ev.push({ mark: 'sl)' }); continue; }
    const x = t.match(/^(?:r|([A-G])([#bn])?(\d))([whqes])(\.)?(['_^]*)(~)?$/); if (!x) throw Error('読めない記号：' + t);
    const [, L, a, oc, d, dot, art, tie] = x, e = { d, dot: !!dot, len: LEN[d] * (dot ? 1.5 : 1) * (tri ? 2 / 3 : 1), beam, tri, art, tie: !!tie };
    if (L) { const i = IX[L]; e.step = +oc * 7 + i; e.acc = a; if (a) acc[e.step] = a === '#' ? 1 : a === 'b' ? -1 : 0; e.alt = e.step in acc ? acc[e.step] : ks[i] || 0; e.midi = (+oc + 1) * 12 + SEMI[i] + e.alt; e.name = DO[i] + (e.alt > 0 ? '♯' : e.alt < 0 ? '♭' : ''); e.abc = L + (e.alt > 0 ? '♯' : e.alt < 0 ? '♭' : ''); } else e.rest = true;
    m.ev.push(e);
  }
  if (m.ev.length) ms.push(m);
  return ms;
}
/* ---- 記号の絵（五線の 1 間＝10。y は下がプラス。下の線 y=0、ト音記号は ソの線 y=-10 が中心） ---- */
const ln = (d, w, x = '') => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x}/>`, fl = d => `<path d="${d}" fill="currentColor"/>`, R = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="currentColor"/>`, C = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`, g = (x, y, s) => `<g transform="translate(${x} ${y})">${s}</g>`;
const CLEF = ln('M1.5 5C-4 5.5-6-3.5 1-5C9-6.5 12.5 9.5 0.5 10C-11.5 10-15-3-6-13C1-20.5 7.5-25 6.3-36C5.6-43-0.5-42-1.2-33C-1.6-26 2-8 4.4 14C5.8 26-3.6 27-5.2 21', 1.7) + ln('M2-5C9-5.5 10.8 6 4 9', 3.1) + ln('M-9.6-1C-9.6-6-7-11-2.5-16', 3) + ln('M1-19.5C5-24 6.6-28 6.2-34', 2.8) + C(-3, 20.3, 3);
const SHARP = ln('M-1.9-10.5V12M2.2-12V10.5', 1.2) + ln('M-4.4-2.6L4.6-5.4M-4.4 5.2L4.6 2.4', 2.8, ' style="stroke-linecap:butt"'), FLAT = ln('M-2.8-17V5.5', 1.3) + ln('M-2.8-1C0-5 5-4 3.6-.5C2.6 2 0 3.6-2.8 5.5', 1.9), NAT = ln('M-2.6-13V6M2.6-6V13', 1.2) + ln('M-2.6-3.4L2.6-5.4M-2.6 5.4L2.6 3.4', 2.8, ' style="stroke-linecap:butt"'), ACC = { '#': SHARP, b: FLAT, n: NAT };
const QR = fl('M-3.4-34.5L4.2-25.5C.6-21.5 1-18.5 5-13.2C-1.2-15.6-3-11 .9-6.2C-6.6-9.6-6.4-17.2.2-16.4L-4.6-22.6C-.4-26.6-.6-29.6-3.4-34.5Z'), hook = y => C(-3.2, y + 2.6, 2.5) + ln(`M-3.2 ${y + 4.6}C0 ${y + 5.6} 3 ${y + 3.6} 4.6 ${y}`, 1.3);
const REST = { w: R(-6, -30, 12, 5), h: R(-6, -25, 12, 5), q: QR, e: hook(-29) + ln('M4.6-29L-.6-9', 1.5), s: hook(-29) + hook(-19.5).replace(/(<path d="M)-3.2/, '$1-4.4') + ln('M4.6-29L-1.6-1', 1.5) };
const head = d => d === 'w' ? '<ellipse rx="7.4" ry="4.7" fill="currentColor"/><ellipse rx="3.3" ry="3.4" transform="rotate(-25)" fill="#fff"/>' : d === 'h' ? '<ellipse rx="6.3" ry="4.5" transform="rotate(-22)" fill="currentColor"/><ellipse rx="5" ry="2.3" transform="rotate(-32)" fill="#fff"/>' : '<ellipse rx="6.3" ry="4.5" transform="rotate(-22)" fill="currentColor"/>';
const flag = (up, y) => up ? fl(`M0 ${y}C.6 ${y + 7.5} 9.6 ${y + 10} 6.2 ${y + 21.5}C7 ${y + 13.5} 2.4 ${y + 10.5} 0 ${y + 9.5}Z`) : fl(`M0 ${y}C.6 ${y - 7.5} 9.6 ${y - 10} 6.2 ${y - 21.5}C7 ${y - 13.5} 2.4 ${y - 10.5} 0 ${y - 9.5}Z`);
const SEGNO = ln('M5-7C3-11-5-10-4-5C-3-1 4-1 4.5 3C5 8-4 8-5 4', 2.2) + ln('M6-10L-6 8', 1.1) + C(-5.4, .6, 1.3) + C(5.6, -2.6, 1.3), CODA = '<ellipse rx="5" ry="7" fill="none" stroke="currentColor" stroke-width="2"/>' + ln('M0-11V11M-9 0H9', 1.2);
const txt = (x, y, s, z, st = '') => `<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle" fill="currentColor" style="${st}">${s}</text>`, SER = 'font-family:Times New Roman,Times,serif;font-weight:700;', ITA = SER + 'font-style:italic;';
const W = { w: 44, h: 32, q: 25, e: 19, s: 15 }, yOf = st => -(st - 30) * 5;
/* o: k 調号 t 拍子 '4/4' n 1=ドレミ 2=CDE を下に書く、lab 好きな字を並べる、max 1 段の幅、noclef、bare=拍子と棒なしの並べ書き */
function draw(src, o = {}) {
  let ms = parse(src, o); const k = o.k || 0, headW = first => 34 + Math.abs(k) * 9 + (k ? 10 : 0) + (first && o.t ? 22 : 0); let n = 0; ms.forEach(m => m.ev.forEach(e => { if (!e.mark) e.i = n++; }));
  const wev = e => e.mark ? (e.mark === 'segno' || e.mark === 'coda' ? 0 : 0) : W[e.d] * (o.wide || 1) + (e.acc ? 9 : 0) + (e.dot ? 6 : 0) + (o.n || o.lab ? 3 : 0), wm = m => 12 + (m.sta ? 10 : 0) + m.ev.reduce((s, e) => s + wev(e), 0) + (m.end === ':|' ? 8 : 0);
  const max = (o.max || 640) - 8, rows = [];
  /* 小節の線がない並べ書きが 幅に入らないときは、同じくらいの数ずつ 2 段・3 段に分ける（連桁や記号のあるものは分けない） */
  if (o.bare && ms.length === 1 && headW(true) + wm(ms[0]) > max && !ms[0].ev.some(e => e.mark || e.beam)) { const ev = ms[0].ev, c = Math.ceil(ev.length / Math.ceil((wm(ms[0]) + 12) / (max - headW(true)))); ms = []; for (let i = 0; i < ev.length; i += c) ms.push({ ev: ev.slice(i, i + c), sta: '', end: '|' }); } let row = null; for (const m of ms) { const w = wm(m); if (!row || row.w + w > max && row.ms.length) rows.push(row = { ms: [], w: headW(!rows.length) }); row.ms.push(m); row.w += w; }
  let y = 0, out = '', wide = 0; const pend = { tie: null, sl: null, hp: null };
  const arc = (x1, y1, x2, y2, up) => { const h = Math.min(13, 5 + (x2 - x1) * .1) * (up ? -1 : 1), a = (x1 + x2) / 2; return fl(`M${x1} ${y1}Q${a} ${(y1 + y2) / 2 + h * 1.7} ${x2} ${y2}Q${a} ${(y1 + y2) / 2 + h * 1.25} ${x1} ${y1}Z`); };
  rows.forEach((r, ri) => {
    let s = '', x = 26, top = k > 2 ? -60 : -54, bot = 12; const last = ri === rows.length - 1, stretch = o.bare ? 1 : !last || r.w > max * .82 ? Math.max(.74, (Math.min(max, rows.length > 1 ? max : r.w) - headW(!ri)) / (r.w - headW(!ri))) : 1, notes = [];
    s += g(18, -10, CLEF); x = 37; const pos = k > 0 ? [38, 35, 39, 36, 33, 37, 34] : [34, 37, 33, 36, 32, 35, 31]; for (let i = 0; i < Math.abs(k); i++) { s += g(x + 2, yOf(pos[i]), k > 0 ? SHARP : FLAT); x += 9; } if (k) x += 8; if (!ri && o.t) { const [a, b] = o.t.split('/'); s += txt(x + 6, -21.5, a, 25, SER) + txt(x + 6, -1.5, b, 25, SER); x += 20; }
    const x0 = x = headW(!ri), lines = () => [0, 1, 2, 3, 4].map(i => `<path d="M4 ${-i * 10}H${xEnd}" stroke="currentColor" stroke-width="1"/>`).join(''); let xEnd = 0;
    for (const m of r.ms) { const mx = x; if (m.sta) { s += R(x, -40, 3.2, 40) + R(x + 5, -40, 1.2, 40) + C(x + 10, -15, 1.9) + C(x + 10, -25, 1.9); x += 12; } x += 5 * stretch;
      const wmk = { l: [] }; for (const e of m.ev) { if (e.mark) { const k2 = e.mark; if (k2 === 'sl(' || k2 === 'sl)' || /^(cr|di)\($|^\)$/.test(k2)) { notes.push({ mark: k2 }); continue; } if (k2 === 'segno' || k2 === 'coda') { s += g(m.ev.indexOf(e) ? x - 4 : x + 11, -57, k2 === 'segno' ? SEGNO : CODA); top = Math.min(top, -72); continue; } if (/^(Fine|D\.|To)/.test(k2)) { wmk.l.push(k2.replace(/_/g, ' ')); continue; } notes.push({ mark: 'dy', t: k2 }); continue; }
        const w = wev(e) * stretch; e.x = x + (e.acc ? 9 : 0) + 8; e.y = e.rest ? -20 : yOf(e.step); notes.push(e); x += w; }
      x += 7 * stretch; if (m.end === ':|') { s += C(x - 5, -15, 1.9) + C(x - 5, -25, 1.9) + R(x, -40, 1.2, 40) + R(x + 3, -40, 3.2, 40); x += 6.2; } else if (m.end === '||') s += R(x - 3, -40, 1.2, 40) + R(x, -40, 1.2, 40); else if (m.end === '|]') s += R(x - 5, -40, 1.2, 40) + R(x - 2, -40, 3.4, 40); else if (!o.bare) s += R(x, -40, 1.2, 40);
      if (m.volta) { s += ln(`M${mx + 3}-52V-64H${x - 3}${m.end === ':|' ? 'V-52' : ''}`, 1.1) + txt(mx + 12, -53, m.volta + '.', 11, 'font-weight:700'); top = Math.min(top, -68); } wmk.l.forEach((t, i) => { s += `<text x="${x}" y="${-50 - i * 14}" font-size="13" text-anchor="end" fill="currentColor" style="${ITA}">${t}</text>`; top = Math.min(top, -64 - i * 14); }); xEnd = x + 1.2; }
    wide = Math.max(wide, xEnd + 5);
    /* 音符 */
    const real = notes.filter(e => !e.mark), groups = {}; real.forEach(e => { if (e.beam && !e.rest) (groups[e.beam] = groups[e.beam] || []).push(e); });
    real.forEach(e => { if (!e.rest) e.up = e.step < 34; }); for (const q of Object.values(groups)) { const far = q.reduce((a, b) => Math.abs(b.step - 34) > Math.abs(a.step - 34) ? b : a), up = far.step < 34; q.forEach(e => e.up = up); if (q.length > 1 && q.some(e => 'es'.includes(e.d))) { const a = q[0], z = q.at(-1), sx = e => e.x + (up ? 5.6 : -5.6), d = up ? -1 : 1, sl = Math.max(-.22, Math.min(.22, (z.y - a.y) / (sx(z) - sx(a)) * .6)); let c = a.y + d * 30; const at = e => c + sl * (sx(e) - sx(a)); q.forEach(e => { const sh = d * (at(e) - e.y); if (sh < 26) c += d * (26 - sh); }); q.forEach(e => e.ty = at(e)); const bm = (x1, x2, off) => { const f = xx => c + sl * (xx - sx(a)) + off; return fl(`M${x1} ${f(x1) - 2.3}L${x2} ${f(x2) - 2.3}V${f(x2) + 2.3}L${x1} ${f(x1) + 2.3}Z`); }; s += bm(sx(a) - .6, sx(z) + .6, -d * 2); for (let i = 0; i < q.length; i++) if (q[i].d === 's') { let j = i; while (q[j + 1] && q[j + 1].d === 's') j++; const o2 = -d * 8.4; s += i === j ? i ? bm(sx(q[i]) - 8, sx(q[i]) + .6, o2) : bm(sx(q[i]) - .6, sx(q[i]) + 8, o2) : bm(sx(q[i]) - .6, sx(q[j]) + .6, o2); i = j; } } }
    const tris = {}; real.forEach(e => { if (e.tri) (tris[e.beam] = tris[e.beam] || []).push(e); });
    for (const e of real) { let h = ''; if (e.rest) { h = REST[e.d]; s += `<g class="nt" data-i="${e.i}">${g(e.x, 0, h)}${e.dot ? C(e.x + 10, -25, 1.9) : ''}</g>`; continue; }
      for (let l = 28; l >= e.step; l -= 2) s += R(e.x - 10, yOf(l) - .6, 20, 1.2); for (let l = 40; l <= e.step; l += 2) s += R(e.x - 10, yOf(l) - .6, 20, 1.2);
      if (e.acc) s += g(e.x - 13, e.y, ACC[e.acc]); let b = head(e.d); if (e.dot) b += C(11.5, e.step % 2 ? 0 : -5, 1.9); b = g(e.x, e.y, b);
      if (e.d !== 'w') { const sx = e.x + (e.up ? 5.6 : -5.6), ty = e.ty ?? (e.up ? Math.min(e.y - 33, e.step < 27 ? -20 : 0) : Math.max(e.y + 33, e.step > 41 ? -20 : -40)); e.ty = ty; b += R(sx - .65, Math.min(e.y, ty), 1.3, Math.abs(ty - e.y)); if (!groups[e.beam] || groups[e.beam].length < 2) { if (e.d === 'e' || e.d === 's') b += g(sx, 0, flag(e.up, ty)); if (e.d === 's') b += g(sx, 0, flag(e.up, ty + (e.up ? 8 : -8))); } } else e.ty = e.y;
      const d = e.up ? 1 : -1; let ay = e.y + d * 11; for (const a of e.art) { if ((e.step & 1) === 0 && e.step >= 30 && e.step <= 38 && a !== '^') ay = e.y + d * 10 + d * 5; s += a === "'" ? C(e.x, ay, 2) : a === '_' ? R(e.x - 6, ay - 1, 12, 2) : ln(`M${e.x - 7} ${ay - 4 + (e.up ? 3 : -3)}L${e.x + 7} ${ay + (e.up ? 3 : -3)}L${e.x - 7} ${ay + 4 + (e.up ? 3 : -3)}`, 1.5); ay += d * 9; }
      s += `<g class="nt" data-i="${e.i}">${b}</g>`; top = Math.min(top, e.y - 12, e.ty - 6); bot = Math.max(bot, e.y + 10, e.ty + 6, e.art ? ay + 2 : 0); }
    for (const q of Object.values(tris)) { const a = q[0], z = q.at(-1), up = a.up, yy = up ? Math.min(...q.map(e => e.ty)) - 8 : Math.max(...q.map(e => e.ty)) + 15; s += txt((a.x + z.x) / 2 + (up ? 5 : -5), yy, '3', 12, ITA); up ? top = Math.min(top, yy - 12) : bot = Math.max(bot, yy + 4); }
    /* タイ・スラー・強弱 */
    const dyY = Math.max(bot + 15, 24); let dy = false; notes.forEach((e, i) => { const nx = () => notes.slice(i + 1).find(z => !z.mark), pv = () => notes.slice(0, i).reverse().find(z => !z.mark && !z.rest);
      if (!e.mark && pend.tie) { s += arc(headW(false) - 6, e.y + (e.up ? 8 : -8), e.x - 3, e.y + (e.up ? 8 : -8), !e.up); pend.tie = null; }
      if (e.tie) { const z = nx(), q = e.up ? 8 : -8; if (z) s += arc(e.x + 3, e.y + q, z.x - 3, z.y + q, !e.up); else { s += arc(e.x + 3, e.y + q, xEnd, e.y + q, !e.up); pend.tie = e; } }
      if (e.mark === 'sl(') pend.sl = nx(); if (e.mark === 'sl)' && pend.sl) { const a = pend.sl, z = pv(), up = !a.up || !z.up, f = n => up ? (n.up ? n.ty - 4 : n.y - 9) : n.y + 9; s += arc(a.x, f(a), z.x, f(z), up); if (up) top = Math.min(top, f(a) - 18, f(z) - 18); pend.sl = null; }
      if (e.mark === 'dy') { const z = nx() || pv(); s += txt(z.x, dyY, e.t, 17, ITA); dy = true; } if (/^(cr|di)\($/.test(e.mark || '')) pend.hp = [e.mark[0], nx()]; if (e.mark === ')' && pend.hp) { const [c, a] = pend.hp, z = pv(), m1 = dyY - 5, xa = a.x - 4 + (notes[notes.indexOf(a) - 2]?.mark === 'dy' ? 16 : 0), xb = z.x + 6; s += c === 'c' ? ln(`M${xb} ${m1 - 5}L${xa} ${m1}L${xb} ${m1 + 5}`, 1.2) : ln(`M${xa} ${m1 - 5}L${xb} ${m1}L${xa} ${m1 + 5}`, 1.2); pend.hp = null; dy = true; } }); if (dy) bot = dyY + 6;
    if (o.n || o.lab) { real.forEach(e => { const t = o.lab ? o.lab[e.i] : e.rest ? '' : o.n === 2 ? e.abc : e.name; if (t) s += txt(e.x, bot + 14, t, t.length > 2 ? 11 : 12.5, 'font-weight:600'); }); bot += 20; }
    y += -top; out += g(0, y, lines() + s); y += bot + 6; });
  return `<svg class="score" viewBox="0 0 ${Math.round(wide)} ${Math.round(y)}" width="${Math.round(wide)}" height="${Math.round(y)}" role="img" aria-label="${o.alt || '楽譜'}">${out}</svg>`;
}
/* 表の中に置く 小さい絵：w h q e（. で付点）、rw rh rq re、# b n */
function mini(t) { let b = '', y = 44; if (ACC[t]) return `<svg class="mini" viewBox="0 0 24 34" width="24" height="34" aria-hidden="true">${g(12, 19, ACC[t])}</svg>`; if (t === 'segno' || t === 'coda') return `<svg class="mini" viewBox="0 0 34 30" width="34" height="30" aria-hidden="true">${g(17, 15, t === 'segno' ? SEGNO : CODA)}</svg>`; if (t === 'fermata') return `<svg class="mini" viewBox="0 0 34 46" width="34" height="46" aria-hidden="true">${ln('M6 15C7 3 27 3 28 15', 2.4) + C(17, 13, 2.2) + g(17, 34, head('w'))}</svg>`; if (t[0] === 'r') { const d = t[1]; b = g(17, 42, (d === 'w' ? R(-13, -30.6, 26, 1.2) : d === 'h' ? R(-13, -20.6, 26, 1.2) : '') + REST[d]); } else { const d = t[0]; b = g(12, 38, head(d) + (t[1] ? C(11.5, -2, 1.9) : '')); if (d !== 'w') b += R(17, 6, 1.3, 32); if (d === 'e' || d === 's') b += g(17.6, 0, flag(true, 6)); if (d === 's') b += g(17.6, 0, flag(true, 14)); } return `<svg class="mini" viewBox="0 0 34 46" width="34" height="46" aria-hidden="true">${b}</svg>`; }
/* 鳴らす順番。くり返し・1 番 2 番かっこは自動、D.C. などは o.o（小節の番号の並び）で決める */
function order(ms, o = {}) { if (o.o) return o.o; const r = []; let s = 0, i = 0, pass = 1; while (i < ms.length) { const m = ms[i]; if (m.sta && pass === 1) s = i; if (m.volta && m.volta !== pass) { i++; if (m.volta === 1) pass = 2; continue; } r.push(i); if (m.end === ':|' && pass === 1) { pass = 2; i = s; continue; } if (m.end === ':|' || m.volta === 2) { pass = 1; s = i + 1; } i++; } return r; }
/* 鳴らす音の並び：[{i, at, len, midi|null, art, sl}]（拍で数える） */
function seq(src, o = {}) { const ms = parse(src, o), r = []; let n = 0, at = 0, sl = false, dy = .7, tie = null; ms.forEach(m => m.ev.forEach(e => { if (!e.mark) e.i = n++; })); const DY = { pp: .25, p: .38, mp: .5, mf: .65, f: .85, ff: 1 };
  for (const k of order(ms, o)) for (const e of ms[k].ev) { if (e.mark) { if (e.mark === 'sl(') sl = true; if (e.mark === 'sl)') { sl = false; if (r.length) r.at(-1).sl = false; } if (DY[e.mark]) dy = DY[e.mark]; continue; } if (tie && !e.rest && tie.midi === e.midi) { tie.len += e.len; r.push({ i: e.i, at, len: e.len, mute: true }); } else r.push(tie = { i: e.i, at, len: e.len, midi: e.rest ? null : e.midi, art: e.art, sl, v: dy }); if (!e.tie) tie = null; at += e.len; }
  return { l: r, beats: at }; }
/* 楽譜でない図：swing=1 拍の分け方、kenban=ピアノの 1 オクターブ */
function zu(k) {
  const T = (x, y, s, z = 14, c = 'currentColor') => `<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle" fill="${c}" font-weight="600">${s}</text>`, bx = (x, y, w, f) => `<rect x="${x}" y="${y}" width="${w}" height="34" rx="5" fill="${f}" stroke="currentColor" stroke-width="1.2"/>`;
  if (k === 'swing') return `<svg class="zu" viewBox="0 0 420 122" width="420" height="122" role="img" aria-label="ふつうの 8 分音符は半分ずつ、Swing は 2 対 1">${[[6, [[0, 90, 'タ'], [90, 90, 'タ']]], [60, [[0, 120, 'ター'], [120, 60, 'タ']]]].map(([y, l]) => [0, 200].map(o => l.map(([x, w, t], i) => bx(12 + o + x, y, w, i ? '#fff' : '#F3EBD8') + T(12 + o + x + w / 2, y + 23, t, 15)).join('')).join('')).join('')}${T(102, 114, '1 拍')}${T(302, 114, '1 拍')}</svg>`;
  const w = 48, n = ['ド', 'レ', 'ミ', 'ファ', 'ソ', 'ラ', 'シ', 'ド'], han = i => i === 2 || i === 6;
  return `<svg class="zu" viewBox="0 0 400 168" width="400" height="168" role="img" aria-label="ピアノの鍵盤。ミとファ、シとドの間には黒い鍵盤がない">${n.map((t, i) => `<rect x="${8 + i * w}" y="4" width="${w}" height="120" rx="4" fill="${[2, 3, 6, 7].includes(i) ? '#F3EBD8' : '#fff'}" stroke="currentColor" stroke-width="1.2"/>` + T(8 + i * w + w / 2, 114, t)).join('')}${[0, 1, 3, 4, 5].map(i => `<rect x="${8 + (i + 1) * w - 14}" y="4" width="28" height="72" rx="3" fill="currentColor"/>`).join('')}${n.map((_, i) => han(i) ? ln(`M${8 + i * w + w / 2} 132V138H${8 + (i + 1) * w + w / 2}V132`, 1.6) + T(8 + (i + 1) * w, 156, '半音') : '').join('')}</svg>`;
}
G.SC = { zu, parse, draw, mini, seq, order, DO, yOf };
})(typeof globalThis !== 'undefined' ? globalThis : window);
