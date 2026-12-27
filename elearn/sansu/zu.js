/* 動かせる図。SN.zu(置く所, 図の指定, 目標に着いたとき) */
(function (G) {
const SN = G.SN, { md, frac, lcm, dec, num, mul, eq, red } = SN;
const B = '#2B6CB0', O = '#D9801A', R = '#C43D26', INK = '#22304A', GR = '#B9CADB';
const svg = (h, s, w = 340) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${s}</svg>`;
const t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 14}" fill="${o.c || INK}" text-anchor="${o.a || 'middle'}" ${o.b ? 'font-weight="700"' : ''}>${String(s).replace(/(^|[^A-Za-z])([xy])(?![A-Za-z])/g, '$1<tspan font-family="Cambria,Times New Roman,serif" font-style="italic" font-size="1.12em">$2</tspan>')}</text>`;
const ln = (x1, y1, x2, y2, c = INK, w = 1.5, x = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" ${x}/>`;
const rc = (x, y, w, h, f, s = INK, sw = 1.2, x2 = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${s}" stroke-width="${sw}" ${x2}/>`;
const fr = (x, y, n, d, o = {}) => { if (d === 1) return t(x, y + 5, n, { s: 15, ...o }); const s = o.s || 14, w = Math.max(String(n).length, String(d).length) * s * .6 + 4; return t(x, y - 3, n, { ...o, s }) + ln(x - w / 2, y, x + w / 2, y, o.c || INK, 1.3) + t(x, y + s, d, { ...o, s }); };
const btn = (a, l, x = '') => `<button class="zb" data-z="${a}" ${x}>${l}</button>`;

const Z = {
/* 同じぼうを n 本つなぐ：長さも重さも n 倍、1 m 分は同じ（小数でわるとき、両方 10 倍してよいわけ） */
rods: { init: s => ({ n: 1 }), act: (st, a) => { st.n = +a; },
  draw(s, st) { const b = num(s.B), L = b[0] / b[1], u = Math.min(110, 296 / L), n = st.n, x0 = 16, W = L * u * n, end = Math.min(W, 312), hide = s.hide && n === s.goal && !st.show; let g = '';
    for (let i = 0; i < n && i * L * u < 312; i++) g += rc(x0 + i * L * u, 34, Math.min(L * u, 312 - i * L * u), 26, i % 2 ? '#E4EAF1' : '#F4F7FA');
    if (W >= u - .01) g += rc(x0, 34, Math.min(u, 312), 26, B, B, 1.2, 'fill-opacity=".78"') + t(x0 + Math.min(u, 312) / 2, 52, '1 m', { c: '#fff', b: 1, s: Math.min(14, u / 2) }); else g += ln(x0 + u, 28, x0 + u, 66, B, 1.5, 'stroke-dasharray="4 3"') + t(x0 + u, 82, '1 m', { c: B, b: 1 });
    if (W > 312) g += t(330, 53, '…', { s: 18 });
    g += t(x0, 22, `${n} 本`, { a: 'start', b: 1, s: 15 });
    const h = SN.hissan(s.A, s.B), bs = [1, 2, 3, 10].concat(h.sh > 1 ? [100] : []), v = z => hide ? '？' : dec(mul(num(z), [n, 1]));
    return svg(90, g) + `<div class="zbtn">${bs.map(k => btn(k, md(`${k} 本`), `aria-pressed="${n === k}"`)).join('')}</div><table class="zt"><tr><th>${md('長さ')}</th><td>${v(s.B)} m</td></tr><tr><th>${md('重さ')}</th><td>${v(s.A)} kg</td></tr><tr class="on"><th>${md('1 m の重さ')}</th><td>${md('いつも同じ')}</td></tr></table>`; },
  goal: (s, st) => st.n === s.goal },

/* 2 つの分数のテープ：分け方を変えて、どちらもめもりに合う所をさがす */
bars: { init: s => ({ n: 2 }), act: (st, a, s) => { const m = Math.max(12, lcm(s.b, s.d)); st.n = Math.max(2, Math.min(m, a === '+' ? st.n + 1 : a === '-' ? st.n - 1 : +a)); },
  draw(s, st) { const { a, b, c, d } = s, n = st.n, sum = a / b + c / d, u = sum > 1 ? 152 : 304, x0 = 18, f1 = a * n % b === 0, f2 = c * n % d === 0, both = f1 && f2; let g = '';
    const tape = (y, p, col, fit, nn, dd) => { let q = rc(x0, y, u, 30, '#fff', GR) + rc(x0, y, p * u, 30, col, col, 1.2, 'fill-opacity=".42"'); for (let i = 1; i < n; i++) q += ln(x0 + i * u / n, y, x0 + i * u / n, y + 30, INK, n > 14 ? .6 : 1, 'stroke-opacity=".75"'); q += ln(x0 + p * u, y - 6, x0 + p * u, y + 36, fit ? col : R, 3); return q + fr(x0 + u + (sum > 1 ? 24 : -14), y + 14, nn, dd, { b: 1, c: sum > 1 || p < .9 ? INK : INK }) + t(x0 + Math.min(p * u, u - 40), y + 50, fit ? `ぴったり ${p * n + 1e-9 | 0} こ` : 'はしが合わない', { a: p > .5 ? 'end' : 'start', c: fit ? col : R, b: 1, s: 13 }); };
    g += tape(12, a / b, B, f1, a, b) + tape(82, c / d, O, f2, c, d); let H = 142;
    if (both || s.ghost) { const y = 152; H = 204; if (both) { g += rc(x0, y, a / b * u, 30, B, B, 1.2, 'fill-opacity=".42"') + rc(x0 + a / b * u, y, c / d * u, 30, O, O, 1.2, 'fill-opacity=".42"'); for (let i = 1; i < sum * n - .001; i++) g += ln(x0 + i * u / n, y, x0 + i * u / n, y + 30, INK, n > 14 ? .6 : 1, 'stroke-opacity=".75"'); g += ln(x0 + u, y - 6, x0 + u, y + 36, INK, 2) + t(x0 + u, y + 50, '1', { b: 1 }) + t(x0, y + 50, '合わせた長さ', { a: 'start', s: 13 }); }
      if (s.ghost) { const [p, q] = s.ghost, w = p / q * u; g += rc(x0, y - 3, w, 36, 'none', R, 2.5, 'stroke-dasharray="6 4"') + (both ? '' : rc(x0, y, u, 30, 'none', GR)) + fr(x0 + w + 13, y + (both ? 58 : 14), p, q, { c: R, b: 1 }); H = both ? 230 : 210; } }
    return svg(H, g) + `<div class="zstep">${btn('-', '−', 'aria-label="へらす"')}<b>${md('1 を')} ${n} ${md('に分ける')}</b>${btn('+', '＋', 'aria-label="ふやす"')}</div>` + (Math.max(12, lcm(s.b, s.d)) > 12 ? `<input class="zr" type="range" min="2" max="${lcm(s.b, s.d)}" value="${n}" aria-label="分ける数">` : ''); },
  goal: (s, st) => st.n % lcm(s.b, s.d) === 0 },

/* ペンキ：1/d dL ずつぬる。a/b m² を c つに分けた 1 つ分が、d こで 1 dL */
penki: { init: s => ({ k: s.c }), act: (st, a, s) => { st.k = Math.max(0, Math.min(s.d, st.k + (a === '+' ? 1 : -1))); },
  draw(s, st) { const { a, b, c, d } = s, k = st.k, sq = Math.ceil(a * Math.ceil(d / c) / b), S = sq === 1 ? 210 : sq === 2 ? 122 : 82, gap = 8, x0 = 84, y0 = 26, H = Math.max(S, 150) + 56, cw = S / b, ch = S / c; let g = '';
    const jh = 150, jy = y0; for (let i = 0; i < d; i++) g += rc(14, jy + jh - (i + 1) * jh / d, 38, jh / d, i < k ? (i % 2 ? '#F0A94F' : O) : '#fff', INK, 1.4, i < k ? 'fill-opacity=".8"' : ''); g += t(33, 16, '1 dL', { b: 1 }) + fr(66, jy + jh - jh / d / 2 - 2, 1, d, { s: 12 }) + t(33, jy + jh + 20, `${k} つ分`, { c: O, b: 1 });
    for (let q = 0; q < sq; q++) { const X = x0 + q * (S + gap); g += rc(X, y0, S, S, '#fff', INK, 2) + t(X + S / 2, 16, '1 m²', { b: 1, s: 13 }); }
    const pos = i => x0 + i * cw + Math.floor(i / b) * gap;
    for (let i = 0; i < k; i++) { const r = i % c, c0 = Math.floor(i / c) * a; for (let j = 0; j < a; j++) g += rc(pos(c0 + j), y0 + r * ch, cw, ch, i % 2 ? '#F0A94F' : O, '#fff', .8, 'fill-opacity=".8"'); g += t(pos(c0) + cw * (a > 1 && Math.floor((c0 + a - 1) / b) === Math.floor(c0 / b) ? a / 2 : .5), y0 + r * ch + ch / 2 + 5, i + 1, { c: INK, b: 1, s: Math.min(16, ch * .6) }); }
    for (let q = 0; q < sq; q++) { const X = x0 + q * (S + gap); for (let i = 1; i < b; i++) g += ln(X + i * cw, y0, X + i * cw, y0 + S, INK, 1, 'stroke-opacity=".6"'); for (let i = 1; i < c; i++) g += ln(X, y0 + i * ch, X + S, y0 + i * ch, INK, 1, 'stroke-dasharray="5 3" stroke-opacity=".7"'); }
    return svg(H - 20, g) + `<div class="zstep">${btn('-', '−', 'aria-label="へらす"')}<b>${frac(k, d)} dL ぬる</b>${btn('+', '＋', 'aria-label="ふやす"')}</div>`; },
  goal: (s, st) => st.k === s.goal },

/* 2 本の数直線：ペンキの量と広さに、同じ計算をして 1 にする */
issho: { init: s => ({ m: [1, 1], op: '' }), act: (st, a) => { if (a === 'x') { st.m = [1, 1]; st.op = ''; return; } const k = +a.slice(1); if (st.op.length > 14) return; st.m = a[0] === '*' ? mul(st.m, [k, 1]) : red([st.m[0], st.m[1] * k]); st.op += a[0] === '*' ? ` × ${k}` : ` ÷ ${k}`; },
  draw(s, st) { const y = mul(s.y, st.m), v = y[0] / y[1], v0 = s.y[0] / s.y[1], X = q => 34 + q * 185, x = Math.min(X(v), 326), one = eq(y, [1, 1]); let g = '';
    for (const [Y, u, c] of [[40, s.ux, B], [104, s.uy, O]]) g += ln(34, Y, 326, Y, c, 3) + t(16, Y + 5, 0) + t(334, Y - 12, u, { a: 'end', c, b: 1 });
    g += ln(34, 32, 34, 112) + ln(X(1), 32, X(1), 112, INK, 1.5, 'stroke-dasharray="4 4"') + t(X(1), 128, '1', { b: 1, s: 16 }) + ln(X(v0), 32, X(v0), 112, GR, 2.5) + (Math.abs(v - v0) > .02 ? fr(X(v0), 124, ...s.y, { c: '#5C6B80', s: 12 }) + fr(X(v0), 14, ...s.x, { c: '#5C6B80', s: 12 }) : '');
    g += ln(x, 32, x, 112, one ? R : INK, 4) + `<circle cx="${x}" cy="40" r="6" fill="${B}"/><circle cx="${x}" cy="104" r="6" fill="${O}"/>` + (X(v) > 327 ? t(322, 76, '→', { s: 20, c: R, a: 'end' }) : '');
    const [c, d] = s.y, ops = [...new Set([c > 1 && `/${c}`, c !== 2 && '/2', '*2', '*3', d > 3 && `*${d}`].filter(Boolean))];
    return svg(152, g) + `<table class="zt"><tr><th style="color:${B}">${s.nx ? md(s.nx) : s.ux}</th><td>${frac(...s.x)}${st.op}</td></tr><tr class="${one ? 'on' : ''}"><th style="color:#A85A08">${s.ny ? md(s.ny) : s.uy}</th><td>${frac(...s.y)}${st.op}${st.op ? ` ＝ ${y[1] === 1 ? y[0] : frac(...y)}` : ''}</td></tr></table><div class="zbtn">${ops.map(o => btn(o, (o[0] === '*' ? '× ' : '÷ ') + o.slice(1))).join('')}${btn('x', 'もどす')}</div>`; },
  goal: (s, st) => eq(mul(s.y, st.m), [1, 1]) },

/* いくつ分：x の中に y がいくつあるか */
kiru: { init: () => ({ k: 0 }), act: (st, a, s) => { st.k = Math.max(0, Math.min(Math.round(s.x[0] * s.y[1] / s.x[1] / s.y[0]), st.k + (a === '+' ? 1 : -1))); },
  draw(s, st) { const X = s.x[0] / s.x[1], y = s.y[0] / s.y[1], u = 300 / Math.max(1, X); let g = rc(18, 30, X * u, 34, '#fff', INK, 1.6) + fr(18 + X * u / 2, 14, ...s.x, { b: 1, s: 13 });
    for (let i = 0; i < st.k; i++) g += rc(18 + i * y * u, 30, y * u, 34, i % 2 ? '#F0A94F' : O, '#fff', 1, 'fill-opacity=".8"') + t(18 + (i + .5) * y * u, 52, i + 1, { b: 1 });
    return svg(74, g) + `<div class="zstep">${btn('-', '−', 'aria-label="へらす"')}<b>${frac(...s.y)} ${s.u} ずつ</b>${btn('+', '＋', 'aria-label="ふやす"')}</div>`; }, goal: () => false },

/* 比：p と q の組がいくつできるか。あまり・足りない分も見せる */
sets: { init: s => ({ s: s.s, o: s.o }), act: (st, a, s) => { const k = a[0], v = a[1] === '+' ? 1 : -1; st[k] = Math.max(0, Math.min(k === 's' ? s.p * 5 : s.q * 5, st[k] + v)); },
  draw(s, st) { const { p, q } = s, n = Math.max(Math.ceil(st.s / p), Math.ceil(st.o / q), 1); let h = '';
    for (let i = 0; i < n; i++) { const a = Math.min(p, Math.max(0, st.s - i * p)), b = Math.min(q, Math.max(0, st.o - i * q)), ok = a === p && b === q, dots = (k, m, c) => `<span class="dots">${Array.from({ length: m }, (_, j) => `<i class="${c}${j < k ? '' : ' no'}"></i>`).join('')}</span>`;
      h += `<div class="kumi ${ok ? '' : 'bad'}">${dots(a, p, 'ca')}${dots(b, q, 'cb')}<small>${ok ? md(`${i + 1} 組`) : md([a < p && `${s.la}が ${p - a} 足りない`, b < q && `${s.lb}が ${q - b} 足りない`].filter(Boolean).join('、'))}</small></div>`; }
    const row = (k, l, c) => `<div class="zstep">${k === 's' && !s.free ? '<span class="zb off"></span>' : btn(k + '-', '−', `aria-label="${l} をへらす"`)}<b><i class="${c}"></i>${md(l)} ${st[k]}</b>${k === 's' && !s.free ? '<span class="zb off"></span>' : btn(k + '+', '＋', `aria-label="${l} をふやす"`)}</div>`;
    return `<div class="kumis">${h}</div>${row('s', s.la, 'ca')}${row('o', s.lb, 'cb')}`; },
  goal: (s, st) => st.s * s.q === st.o * s.p && st.s > 0 },

/* 量をくらべる図（動かない） */
kurabe: { init: () => ({}), act() { }, draw(s) { const m = Math.max(...s.it.map(i => i[1])); return `<div class="kura">${s.it.map((i, k) => `<div><b>${md(i[0])}</b><span class="bar"><i class="${k ? 'cb' : 'ca'}" style="width:${Math.max(2, i[1] / m * 100)}%"></i></span><small>${i[3] ? `${md('□')} ${i[2]}` : md(`${i[1]} ${i[2]}`)}</small></div>`).join('')}</div>`; }, goal: () => false },
};
/* 2 本の数直線：下の量（x）を動かすと、上の量（y）も同じわりあいで動く。xs の i 番目を見せる。hide の番号では、上の数を □ にする */
Z.nisen = { init: s => ({ i: s.i || 0 }), act: (st, a, s) => { st.i = Math.max(0, Math.min(s.xs.length - 1, st.i + (a === '+' ? 1 : -1))); },
  draw(s, st) { const V = q => num(q)[0] / num(q)[1], mx = Math.max(...s.xs.map(V)) * 1.08, X = q => 26 + V(q) / mx * 280, per = num(s.per), x = X(s.xs[st.i]); let g = '';
    for (const [Y, u, c] of [[44, s.yu, B], [104, s.xu, O]]) g += ln(26, Y, 330, Y, c, 3) + t(334, Y === 44 ? 13 : 92, `（${u}）`, { a: 'end', c, b: 1, s: 13 }) + t(26, Y === 44 ? 26 : 128, 0);
    g += ln(26, 36, 26, 112) + rc(26, 98, x - 26, 12, O, 'none', 0, 'fill-opacity=".35"') + rc(26, 38, x - 26, 12, B, 'none', 0, 'fill-opacity=".35"');
    s.xs.forEach((q, i) => { const on = i === st.i, y = dec(mul(num(q), per)), h = (s.hide || []).includes(i) && !st.show, far = Math.abs(X(q) - x) > 34; g += ln(X(q), 38, X(q), 110, on ? R : GR, on ? 3.5 : 1.5); if (on || far && (i === (s.one ?? -1))) g += t(X(q), 128, q, { b: on, c: on ? R : INK, s: on ? 17 : 14 }) + t(X(q), 28, h ? '□' : y ?? '', { b: on, c: on ? R : INK, s: on ? 17 : 14 }); });
    return svg(136, g) + `<div class="zstep">${btn('-', '−', 'aria-label="へらす"')}<b>${s.xs[st.i]} ${md(s.xu)}</b>${btn('+', '＋', 'aria-label="ふやす"')}</div>`; },
  goal: (s, st) => st.i === s.goal };
/* こま送りの図：n まいの絵を ＋・− で動かす。draw(i) は svg や表の文字、cap(i) は下に出る文 */
Z.koma = { init: s => ({ i: s.i || 0 }), act: (st, a, s) => { st.i = Math.max(0, Math.min(s.n - 1, a === '+' ? st.i + 1 : a === '-' ? st.i - 1 : +a)); },
  draw(s, st) { const c = s.cap && s.cap(st.i, st.show); return `<div class="kz">${s.draw(st.i, st.show)}</div>${c ? `<p class="kcap">${md(c)}</p>` : ''}` + (s.n < 2 ? '' : s.labels ? `<div class="zbtn">${s.labels.map((l, k) => btn(k, md(l), `aria-pressed="${k === st.i}"`)).join('')}</div>` : `<div class="zstep">${btn('-', '←', 'aria-label="前へ"')}<b>${md(s.lab ? s.lab(st.i) : `${st.i + 1} / ${s.n}`)}</b>${btn('+', '→', 'aria-label="次へ"')}</div>`); },
  goal: (s, st) => st.i === s.goal };
SN.zuKinds = Z;
/* 図をかく部品（回の中から使う）。svg(高さ, 中身, はば 340)／t 文字／ln 線／rc 四角／pl 多角形／ci 円／fr 分数／hyo 表／masu 方眼のグラフ */
const pl = (ps, f = '#fff', o = {}) => `<polygon points="${ps.map(p => p.map(v => +v.toFixed(2)).join(',')).join(' ')}" fill="${f}" stroke="${o.c || INK}" stroke-width="${o.w || 2}" stroke-linejoin="round" ${o.x || ''}/>`;
const ci = (x, y, r, f = '#fff', o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${o.c || INK}" stroke-width="${o.w ?? 2}" ${o.x || ''}/>`;
/* おうぎ形：a0 度から a1 度まで（真上が 0、時計回り） */
const og = (x, y, r, a0, a1, f, o = {}) => { const p = a => [x + r * Math.sin(a * Math.PI / 180), y - r * Math.cos(a * Math.PI / 180)].map(v => v.toFixed(2)).join(' '); return a1 - a0 >= 359.99 ? ci(x, y, r, f, o) : `<path d="M${x} ${y}L${p(a0)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p(a1)}Z" fill="${f}" stroke="${o.c || INK}" stroke-width="${o.w ?? 1.5}" stroke-linejoin="round" ${o.x || ''}/>`; };
/* 表：rows の 1 列目は見出し。head なら 1 行目も見出し。on は色をつける [行, 列] の組 */
const hyo = (rows, o = {}) => `<div class="tw"><table class="hyo${o.ko ? ' ko' : ''}">${rows.map((r, i) => `<tr>${r.map((c, j) => `<${j === 0 && !o.plain || o.head && i === 0 ? 'th' : 'td'}${(o.on || []).some(p => p[0] === i && p[1] === j) ? ' class="on"' : ''}>${md(c)}</${j === 0 && !o.plain || o.head && i === 0 ? 'th' : 'td'}>`).join('')}</tr>`).join('')}</table></div>`;
/* 方眼のグラフ：X・Y は最大、sx・sy は 1 目もりの大きさ（数字は lx・ly 目もりごと）。draw(px, py) で中身をかく */
const masu = (o, inner) => { const W = 340, L = 44, T = 26, w = 270, h = o.h || 220, px = v => L + v / o.X * w, py = v => T + h - v / o.Y * h; let g = ''; for (let v = 0, i = 0; v <= o.X + 1e-9; v += o.sx, i++) g += ln(px(v), T, px(v), T + h, GR, 1) + (i % (o.lx || 1) ? '' : t(px(v), T + h + 18, +v.toFixed(4), { s: 13 })); for (let v = 0, i = 0; v <= o.Y + 1e-9; v += o.sy, i++) g += ln(L, py(v), L + w, py(v), GR, 1) + (i % (o.ly || 1) || !i ? '' : t(L - 7, py(v) + 5, +v.toFixed(4), { s: 13, a: 'end' })); g += ln(L, T, L, T + h, INK, 2) + ln(L, T + h, L + w, T + h, INK, 2) + t(L - 4, 14, o.yu || '', { s: 13, a: 'start' }) + t(L + w + 22, T + h + 34, o.xu || '', { s: 13, a: 'end' }); return svg(T + h + 40, g + inner(px, py), W); };
SN.e = { svg, t, ln, rc, fr, pl, ci, og, hyo, masu, B, O, R, INK, GR, usuB: '#CFE0F2', usuO: '#F8DDB9', usuG: '#CDE8DA', G: '#1B7A56' };
SN.zu = (host, spec, onGoal) => {
  let s = spec, z = Z[s.f], st = z.init(s), hit = false;
  const el = document.createElement('div'); el.className = 'zu'; host.replaceChildren(el);
  const draw = () => { const f = document.activeElement, k = f && el.contains(f) && f.dataset.z; el.innerHTML = z.draw(s, st); if (k) { const b = [...el.querySelectorAll('[data-z]')].find(b => b.dataset.z === k); if (b) b.focus({ preventScroll: true }); } if (!hit && s.goal != null && z.goal(s, st)) { hit = true; if (onGoal) onGoal(); } };
  el.addEventListener('click', e => { const b = e.target.closest('[data-z]'); if (!b) return; e.stopPropagation(); z.act(st, b.dataset.z, s); draw(); });
  el.addEventListener('input', e => { if (e.target.type === 'range') { z.act(st, e.target.value, s); const p = e.target.value; el.querySelector('svg').outerHTML = z.draw(s, st).match(/<svg[\s\S]*?<\/svg>/)[0]; el.querySelector('.zstep b').innerHTML = `${md('1 を')} ${p} ${md('に分ける')}`; } });
  draw();
  return { el, set(x) { if (x.ghost !== undefined) s = { ...s, ghost: x.ghost }; if (x.free) s = { ...s, free: x.free }; for (const k in x) if (k in st || k === 'show') st[k] = x[k]; draw(); }, get state() { return st; }, spec: () => s };
};
})(typeof globalThis !== 'undefined' ? globalThis : window);
