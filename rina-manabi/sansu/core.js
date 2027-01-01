/* 計算・採点・復習の日・記録。画面にはさわらない（node の検査でも使う） */
(function (G) {
'use strict';
const SN = G.SN = G.SN || {};
SN.kai = SN.kai || {};      // 回の中身（kai/*.js が入れる）
SN.KEY = 'rinam-sansu-v1';   // 記録の置き場所。ほかのアプリの記録は読まない・書かない

/* ---------- 数：いつも [分子, 分母] の整数で持つ（小数の誤差を出さない） ---------- */
const gcd = SN.gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
SN.lcm = (a, b) => a / gcd(a, b) * b;
const red = SN.red = ([n, d]) => { if (!d) throw new Error('0 でわった'); const g = gcd(n, d) || 1, s = d < 0 ? -1 : 1; return [s * n / g, s * d / g]; };
const eq = SN.eq = (x, y) => x[0] * y[1] === y[0] * x[1];
SN.mul = (x, y) => red([x[0] * y[0], x[1] * y[1]]);
SN.div = (x, y) => red([x[0] * y[1], x[1] * y[0]]);
SN.add = (x, y) => red([x[0] * y[1] + y[0] * x[1], x[1] * y[1]]);
SN.sub = (x, y) => red([x[0] * y[1] - y[0] * x[1], x[1] * y[1]]);
/* "7.82" → [391,50]。数でないときは null */
const num = SN.num = s => {
  s = String(s); if (!/^-?(\d+(\.\d*)?|\.\d+)$/.test(s)) return null; const m = s[0] === '-' ? -1 : 1; if (m < 0) s = s.slice(1);
  const [i, f = ''] = s.split('.'); return red([m * Number((i || '0') + f), 10 ** f.length]);
};
/* [391,50] → "7.82"（わりきれないときは null） */
SN.dec = r => {
  const [n, d] = red(r); if (n < 0) { const s = SN.dec([-n, d]); return s && '-' + s; }
  for (let k = 0; k <= 8; k++) if (10 ** k % d === 0) {
    let s = String(n * (10 ** k / d)).padStart(k + 1, '0');
    return k ? s.slice(0, -k) + '.' + s.slice(-k) : s;
  }
  return null;
};
const F = SN.F = (n, d) => d === undefined ? `%{${n[0]}/${n[1]}}` : `%{${n}/${d}}`;
/* 答えの分数の書き方（整数・仮分数と帯分数）。o を 1 にすると、帯分数を先に書く */
SN.ft = (r, o) => {
  const [n, d] = red(r); if (d === 1) return String(n);
  if (o && n > d) return `${Math.floor(n / d)}${F(n % d, d)}（${F(n, d)}）`;
  return n > d ? `${F(n, d)}（${Math.floor(n / d)}${F(n % d, d)}）` : F(n, d);
};

/* ---------- 乱数：たねが同じなら同じ問題（とちゅうで閉じても同じ問題にもどれる） ---------- */
SN.rng = seed => {
  let a = seed >>> 0;
  const f = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  return { int: (lo, hi) => lo + Math.floor(f() * (hi - lo + 1)), pick: xs => xs[Math.floor(f() * xs.length)] };
};
/* 条件に合うまで作りなおす */
SN.until = (r, make) => { for (let i = 0; i < 5000; i++) { const x = make(r); if (x) return x; } throw new Error('条件に合う数が見つからない'); };
/* 既約の真分数 */
SN.pf = (r, dmin, dmax) => SN.until(r, r => { const d = r.int(dmin, dmax), n = r.int(1, d - 1); return gcd(n, d) === 1 && [n, d]; });

/* ---------- 問題を作る ---------- */
SN.typeOf = t => { const [k, x] = t.split('/'); return k === 'k5' ? SN.kakunin[+x] : k === 'm' ? SN.mae[x] : SN.kai[k] && SN.kai[k].types[x]; };
SN.make = (t, seed) => { const q = SN.typeOf(t).make(SN.rng(seed)); q.t = t; return q; };
/* 同じ問題かどうかを見る印と、記録に書く問題文 */
SN.toi = q => { const s = q.inp.pre || (/＝|式|答え/.test(q.inp.tpl || '') ? q.inp.tpl : ''); return ((/^計算しましょう/.test(q.text) ? '' : q.text + ' ') + (s || '')).trim(); };
SN.qid = q => q.key || SN.toi(q);
/* 最近出したものと同じ数にならない たね をえらぶ */
SN.freshSeed = (t, recent) => {
  let s = 0;
  for (let i = 0; i < 40; i++) { s = Math.floor(Math.random() * 2 ** 31); if (!recent.includes(SN.qid(SN.make(t, s)))) break; }
  return s;
};

/* ---------- 採点 ----------
 q.inp.t : fill（ひな形の □ をうめる）/ frac（分数）/ pick（図などの選ぶもの）/ hissan（画面のほうで 1 マスずつ）
 返り値 r : blank（まだ）/ near（大きさは合っている）/ ok / ng 。u は比べやすい形の答え */
SN.judge = (q, v) => {
  const t = q.inp.t;
  if (t === 'pick') return v == null ? { r: 'blank', msg: 'どちらかをえらびましょう。' } : { r: v === q.ans ? 'ok' : 'ng', u: v };
  if (t === 'fill') {
    const u = q.ans.map((_, i) => num(v[i] || ''));
    if (u.some(x => !x)) return { r: 'blank', msg: 'あいているマスがあります。' };
    if (u.every((x, i) => eq(x, num(q.ans[i])))) return { r: 'ok', u, msg: v.some(s => /\.\d*0$|\.$/.test(s)) ? '小数点より右の、さいごの 0 は書かなくてよいです。' : '' };
    if (q.ratio && u[0][0] && u[1][0] && eq(SN.div(u[0], u[1]), SN.div(num(q.ans[0]), num(q.ans[1])))) return { r: 'ok', u, msg: `${q.ans.join('：')} と同じ割合なので、正解です。` };
    return { r: 'ng', u };
  }
  // 分数
  const [w = '', n = '', d = ''] = v, W = w === '' ? 0 : +w;
  if (w === '' && n === '' && d === '') return { r: 'blank', msg: '答えを入れましょう。' };
  if ((n === '') !== (d === '')) return { r: 'blank', msg: '分子と分母の、両方を入れましょう。' };
  if (d !== '' && +d === 0) return { r: 'blank', msg: '分母に 0 は入りません。' };
  const N = n === '' ? 0 : +n, D = d === '' ? 1 : +d, u = [W * D + N, D];
  const o = { u, raw: [N, D], w: W };
  if (!eq(u, q.ans)) return { ...o, r: 'ng' };
  if (q.free) return { ...o, r: 'ok' };
  if (W && N >= D) return { ...o, r: 'near', msg: '大きさは合っています。帯分数の分数の部分は、1 より小さくします。' };
  if (n !== '' && N && gcd(N, D) > 1) return { ...o, r: 'near', yaku: true, msg: `大きさは合っています。分子と分母を同じ数でわって、もっとかんたんにしましょう（約分）。` };
  return { ...o, r: 'ok' };
};
/* 記録に残す、入れた答えの文字 */
SN.show = (q, v) => {
  if (q.inp.t === 'pick') return q.inp.opts[v];
  if (q.inp.t === 'fill') return v.join(q.ratio ? '：' : '、').replace(/-/g, '−');
  const [w, n, d] = v; return (w || '') + (n ? (w ? 'と' : '') + `%{${n}/${d}}` : '');
};
SN.isHs = q => q.inp.t === 'hissan' || q.inp.t === 'kake';
SN.right = q => q.at || (q.inp.t === 'pick' ? q.inp.opts[q.ans] : q.inp.t === 'fill' ? q.ans.join(q.ratio ? '：' : '、').replace(/-/g, '−') : SN.isHs(q) ? q.ans : SN.ft(q.ans));

/* ---------- わり算の筆算（日本の書き方） ----------
 A ÷ B（文字の小数）。小数点を動かし、1 マスずつの手順を作る。たての列は、わられる数の数字の位置 */
/* o.keta：小数点より右を何けたまで求めるか（0 なら一の位まで）。o.amari：そこで止めて、あまりを出す */
SN.hissan = (A, B, o = {}) => {
  const p = s => { const [i, f = ''] = s.split('.'); return { ds: [...(i + f)].map(Number), dot: i.length, f: f.length }; };
  const a = p(A), b = p(B), V = Number(b.ds.join('')), dot = a.dot + b.f, ds = a.ds.slice();
  while (ds.length < dot) ds.push(0);
  const shown = ds.length;                     // わられる数の段に書く数字（つけたした 0 をふくむ）
  let lead = 0; while (ds[lead] === 0 && lead < dot - 1) lead++;
  const put = (n, r, c) => { const s = String(n); return [...s].map((x, k) => ({ r, c: c - s.length + 1 + k, v: +x })); };
  const g = [], qs = {}; let rem = 0, first = -1, row = 2, i = lead;
  const end = o.keta == null ? 1e9 : dot - 1 + o.keta;
  for (; i <= end; i++) {
    if (i >= ds.length) { if (rem === 0 && i >= dot) break; ds.push(0); if (ds.length > shown + 5) throw new Error('わりきれない'); }
    const cur = rem * 10 + ds[i];
    if (first < 0 && cur < V) { rem = cur; continue; }
    if (first < 0) first = i;
    const q = Math.floor(cur / V); qs[i] = q;
    g.push({ k: 'q', cur, V, q, cells: [{ r: 0, c: i, v: q }] });
    if (q) {
      g.push({ k: 'p', cur, V, q, cells: put(q * V, row, i) }); rem = cur - q * V;
      g.push({ k: 's', cur, V, q, line: row, cells: put(rem, row + 1, i) }); row += 2;
    } else rem = cur;
    if (i < end && !(i + 1 >= ds.length && rem === 0 && i + 1 >= dot)) g.push({ k: 'd', zero: rem === 0, add: i + 1 >= shown, cells: [{ r: row - 1, c: i + 1, v: i + 1 < ds.length ? ds[i + 1] : 0 }] });
  }
  const last = i - 1, zeros = [];
  for (let c = dot - 1; c < first; c++) zeros.push({ r: 0, c, v: 0 });
  if (last >= dot) g.push({ k: 'dot', at: dot });
  if (zeros.length) g.push({ k: 'z', cells: zeros });
  let s = ''; for (let c = Math.min(first, dot - 1); c <= last; c++) s += (c === dot ? '.' : '') + (qs[c] || 0);
  if (first < 0) throw new Error('商が立たない');
  let am = null; if (o.amari) { if (last !== shown - 1 || !rem) throw new Error('あまりの形に合わない'); const k = Math.max(0, last + 1 - a.dot); am = SN.dec([rem, 10 ** k]); if (k) g.push({ k: 'r', at: a.dot, row: row - 1, last }); s += ' あまり ' + am; }
  return { A, B, a, b, V, am, rem, sh: b.f, dot, ds, shown, lead, first, last, rows: row, g, ans: s };
};

/* ---------- かけ算の筆算 ---------- 右をそろえて書き、さいごに小数点をうつ。列は 0 が左はし */
SN.kake = (A, B) => {
  const p = s => { const [i, f = ''] = s.split('.'); return { ds: [...(i + f)].map(Number), f: f.length, v: Number(i + f) }; }, a = p(A), b = p(B), P = String(a.v * b.v), f = a.f + b.f;
  const js = b.ds.slice().reverse().map((d, j) => ({ d, j })).filter(x => x.d); if (!js.length || !a.v) throw new Error('0 のかけ算'); if (js.length > 1 ? false : js[0].j) throw new Error('0 で終わる数');
  const C = Math.max(P.length, f + 1, a.ds.length, b.ds.length + 1), g = [], put = (n, r, e) => { const s = String(n); return [...s].map((x, k) => ({ r, c: e - s.length + 1 + k, v: +x })); }; let row = 2;
  for (const { d, j } of js) g.push({ k: 'p', V: a.v, d, j, cells: put(a.v * d, row++, C - 1 - j) });
  if (js.length > 1) g.push({ k: 's', cells: put(P, row++, C - 1), one: js.map(x => a.v * x.d * 10 ** x.j) });
  const last = row - 1; if (f) g.push({ k: 'dot', at: C - f, row: last }); const z = []; for (let c = C - f - 1; c < C - P.length; c++) z.push({ r: last, c, v: 0 }); if (z.length) g.push({ k: 'z', cells: z });
  return { A, B, a, b, P, f, C, g, rows: row, last, ans: SN.dec([a.v * b.v, 10 ** f]) };
};

/* ---------- 日づけ ---------- */
SN.now = () => Date.now();
SN.day = (add = 0) => { const d = new Date(SN.now()); d.setDate(d.getDate() + add); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

/* ---------- 復習：まちがえた種類を、翌日 → 7 日後 → 30 日後 に、数字を変えて ---------- */
SN.GAP = [1, 7, 30];
SN.review = (S, t, res, isReview) => {
  const good = res === 'ok', x = S.rev[t];
  if (!good) { S.rev[t] = { due: SN.day(SN.GAP[0]), step: 0 }; return; }
  if (!isReview || !x) return;                 // 練習で合っても、復習の予定はそのまま
  if (x.step + 1 >= SN.GAP.length) delete S.rev[t]; else S.rev[t] = { due: SN.day(SN.GAP[x.step + 1]), step: x.step + 1 };
};
SN.due = S => Object.keys(S.rev).filter(t => SN.typeOf(t) && S.rev[t].due <= SN.day()).sort((a, b) => S.rev[a].due < S.rev[b].due ? -1 : 1);

/* ---------- 記録 ---------- */
SN.blank = () => ({ v: 1, set: { furi: true, grade: 0 }, kai: {}, rev: {}, log: [], recent: {}, kk: null, kkd: null, q: [], hen: {}, tsu: null });
SN.fix = o => {
  const b = SN.blank(); if (!o || typeof o !== 'object' || o.v !== 1 || !Array.isArray(o.log)) return null;
  for (const k of ['kai', 'rev', 'recent', 'set']) b[k] = o[k] && typeof o[k] === 'object' ? o[k] : b[k];
  b.log = o.log; b.q = Array.isArray(o.q) ? o.q : []; b.hen = o.hen && typeof o.hen === 'object' ? o.hen : {}; b.tsu = o.tsu || null; b.last = o.last; b.kk = o.kk || null; b.kkd = o.kkd || null; return b;
};
})(typeof globalThis !== 'undefined' ? globalThis : window);
