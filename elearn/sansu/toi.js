/* 1 問の画面：答えを入れる → まちがい方で 3 つに分ける（計算だけ／図へもどる／前の学年の短い復習）→ ヒント 3 段階。筆算は 1 マスずつ */
(function (G) {
const SN = G.SN, { md, frac } = SN, $ = (h, s) => h.querySelector(s);
/* いま字を受け取る所。小さな問題や短い復習が開くと、上に重なる */
const stack = []; SN.active = () => { while (stack.length && !stack.at(-1).el.isConnected) stack.pop(); return stack.at(-1); };
const PAD = ['1', '2', '3', '4', '5', 'del', '6', '7', '8', '9', '0', '.'].map(k => `<button data-k="${k}" aria-label="${k === 'del' ? '1 字消す' : k === '.' ? '小数点' : k}">${k === 'del' ? '⌫' : k}</button>`).join('');
const pad = q => `<div class="pad${q.inp.neg ? ' ng7' : ''}">${PAD}${q.inp.neg ? '<button data-k="-" aria-label="マイナス">−</button>' : ''}</div>`;
SN.say = t => { const s = G.speechSynthesis; if (!s) return SN.toast('この機械では、読み上げが使えません。'); s.cancel(); const v = s.getVoices(), j = v.find(x => /^ja/i.test(x.lang)); if (v.length && !j) return SN.toast('この機械には、日本語の声が入っていません。'); const u = new SpeechSynthesisUtterance(SN.speech(t)); u.lang = 'ja-JP'; if (j) u.voice = j; u.rate = .92; s.speak(u); };
SN.sp = t => `<button class="sp" data-a="say" data-t="${SN.esc(t)}" aria-label="読み上げる">🔊</button>`;

/* 答えのらんを作る。□ が 1 つ 1 つのマスになる */
const fields = q => { const p = q.inp; let i = 0; const f = c => `<button class="f ${c || ''}" data-f="${i++}"></button>`;
  if (p.t === 'fill') { const kt = String(p.tpl).split(/(?<=、|　)/), h = (kt.length > 1 ? kt.map(x => `<span class="kt">${md(x)}</span>`).join('') : md(p.tpl)).replace(/□/g, () => { const l = p.pre2 && p.pre2[i], b = f(); return l ? `<span class="pr2"><small>${md(l)}</small>${b}</span>` : b; }); return h; }
  const w = p.plain ? '' : `<span class="wh"><small>${md('帯分数のとき')}</small>${f('whole')}</span>`; if (p.plain) i = 1;
  return `${p.pre ? `<span>${md(p.pre)}</span>` : ''}${w}<span class="fr"><span>${f()}</span><span>${f()}</span></span>${p.unit ? `<span>${md(p.unit)}</span>` : ''}`; };

const F1 = q => (String(q.inp.tpl || '').match(/□/g) || []).length > 1;
/* o: onDone(結果) 1 回だけ／onNext／onWrong(途中の記録)／prev／quiet（確認用：合っているか言わない）／fig（いま出ている図）／words／next（ボタンの字） */
SN.ask = (host, q, o = {}) => {
  const hs = SN.isHs(q), pick = q.inp.t === 'pick', P = o.prev || {}, ins = P.ins ? [...P.ins] : [], ks = P.ks ? [...P.ks] : [];
  let asked = false, hint = P.hint || 0, wrong = ins.length, near = 0, over = false, figOn = null, H = null, cur = 0, v = [], fresh = new Set();
  const el = document.createElement('div'); el.className = 'ask'; host.replaceChildren(el);
  el.innerHTML = `<div class="big q">${md(q.text, o.words)} ${SN.sp(SN.toi(q))}</div>${q.svg ? `<div class="zu">${q.svg}</div>` : ''}<div class="fs"></div>` +
    (pick ? `<div class="opts">${q.inp.opts.map((x, i) => `<button data-p="${i}" data-key="${i + 1}" aria-pressed="false">${md(x)}</button>`).join('')}</div>` : hs ? '<div class="hs"></div>' : `<div class="inb">${fields(q)}</div>`) +
    `<div class="fb" role="status"></div><div class="hz"></div><div class="sz"></div><div class="dock">${pick ? '' : pad(q) + (hs || q.inp.t === 'frac' || F1(q) ? '<p class="kh">← → で マスを うごく</p>' : '')}<div class="acts"></div></div>`;
  const F = [...el.querySelectorAll('[data-f]')], fb = $(el, '.fb'), me = { el, key: k => key(k) };
  const val = () => { const a = []; F.forEach(b => a[+b.dataset.f] = v[+b.dataset.f] || ''); return pick ? v[0] : q.inp.t === 'frac' ? [a[0] || '', a[1], a[2]] : a; };
  const paint = () => F.forEach((b, i) => { const n = +b.dataset.f; b.textContent = (v[n] || '').replace('-', '−'); b.classList.toggle('on', !over && i === cur); b.classList.toggle('fresh', fresh.has(n)); b.disabled = over; b.setAttribute('aria-label', `マス ${i + 1}：${v[n] || 'からっぽ'}`); });
  /* まちがえたあとの古い数は赤で残し、そのマスに打つと入れかわる */
  const stale = () => F.forEach(b => fresh.add(+b.dataset.f));
  const say = (c, h) => { fb.className = 'fb ' + c; fb.innerHTML = h; };
  const save = () => o.onWrong && o.onWrong({ ins, ks, hint });
  const kiku = () => SN.kiku({ ...o.kiku, q: SN.toi(q), a: q.hints.filter(Boolean).join(' ') || SN.right(q), in: [...ins], hints: q.hints, after: h => { if (!over) { hint = Math.max(hint, h || 0); asked = true; save(); hints(); acts(); } } });
  const acts = () => { $(el, ':scope>.dock>.acts').innerHTML = over ? (o.onNext ? `<button class="btn" data-q="next" data-key="Enter">${md(o.next || '次へ')}</button>` : '') + (o.kiku ? SN.kikuBtn : '') :
    `${o.quiet ? `<button class="lt" data-q="skip" data-key="W">${md('習っていない・分からない')}</button>` : q.hints.length && hint < 3 && !o.sub ? `<button class="lt" data-q="hint" data-key="H">ヒント ${hint + 1}/3</button>` : ''}${q.fig && !o.fig && !figOn && !o.quiet ? `<button class="lt" data-q="fig">${md('図を見る')}</button>` : ''}${o.kiku ? SN.kikuBtn : ''}${hint >= 3 || asked ? `<button class="lt" data-q="give" data-key="W">${md(hint >= 3 ? '答えを見たので、次へ' : '先に進む')}</button>` : ''}${hs ? '' : `<button class="btn" data-q="ok" data-key="Enter">${md(o.quiet ? '次へ' : '答える')}</button>`}`; };
  const hints = () => { $(el, '.hz').innerHTML = q.hints.slice(0, hint).map((h, i) => h ? `<div class="hint"><small>${md(['考え方', '式', 'とき方'][i])}</small><br>${md(h, o.words)} ${SN.sp(h)}</div>` : '').join(''); };
  const fig = s => { figOn = SN.zu($(el, '.fs'), s || q.fig); };
  const finish = (res, extra) => { if (over) return; over = true; SN.hold(300); if (H) H.stop(); fresh.clear(); paint(); $(el, '.sz').innerHTML = ''; const p = $(el, ':scope>.dock>.pad'); if (p) p.hidden = true; if (p) p.style.display = 'none'; el.querySelectorAll('[data-p]').forEach(b => b.disabled = true);
    if (!o.quiet) { say(res === 'give' ? 'near' : 'ok', res === 'give' ? `${md('答え')}　<b>${md(SN.right(q))}</b><br>${md('同じ種類の問題を、数字を変えてまた出します。')}` : `<div class="maru"><span>${md('合っています')}</span></div>${extra ? md(extra) : ''}${q.ato ? `<div>${md(q.ato)} ${SN.sp(q.ato)}</div>` : ''}`); }
    acts(); if (o.onDone) o.onDone({ res: res === 'give' || wrong ? 'ng' : hint ? 'hint' : 'ok', skip: res === 'skip', good: res === 'ok', ins, ks, hint, near }); if (!o.quiet) fb.scrollIntoView({ block: 'nearest' }); };
  /* 小さな問題（ここの計算だけ） */
  const sub = s => { const z = $(el, '.sz'); el.classList.add('busy'); z.innerHTML = '<div class="sub"></div>'; const back = () => { el.classList.remove('busy'); z.innerHTML = ''; v = []; fresh.clear(); cur = 0; paint(); say('near', md('その計算でよいです。もう一度、もとの答えを入れましょう。')); }; SN.ask(z.firstChild, s, { sub: 1, onNext: back, next: 'もとの問題へ' }); };
  const missed = d => { // d.k: keisan 計算ミス／shiki 考え方・式／mae 前の学年
    wrong++; ks.push(d.k === 'mae' ? 'mae:' + d.mae : d.k); if (wrong >= 3) hint = 3; else if (wrong === 2) hint = Math.max(hint, 2); save();
    say('ng', `<b>${md(d.head || { keisan: '考え方は合っています', shiki: 'もう一度、考えましょう', mae: 'もう少しです' }[d.k])}</b><br>${md(d.msg)}${d.k === 'mae' ? `<div class="row"><button class="btn w" data-q="mae" data-m="${d.mae}">${md(SN.mae[d.mae].name + 'を短く復習する')}</button></div>` : ''}`);
    if (d.k === 'shiki' && (!hs || d.zu)) { const s = d.fig || q.fig; if (o.fig) { if (d.fig && d.fig.ghost) o.fig.set({ ghost: d.fig.ghost }); } else if (s) fig(s); }
    hints(); acts(); stale(); cur = 0; paint(); if (d.sub && wrong < 3 && !o.sub) sub(d.sub); else fb.scrollIntoView({ block: 'nearest' }); };
  const submit = () => { if (over || el.classList.contains('busy')) return;
    const x = val(), j = SN.judge(q, x);
    if (j.r === 'blank') { if (!pick) { const k = F.findIndex(b => !v[+b.dataset.f] && !b.classList.contains('whole')); if (k >= 0) cur = k; } paint(); return say('near', md(j.msg)); }
    if (o.quiet) { if (j.r !== 'ok') ins.push(SN.show(q, x)); if (j.r === 'near' && !(j.yaku && (SN.typeOf(q.t || '') || {}).yaku)) wrong = 0; else wrong = j.r === 'ok' ? 0 : 1; return finish(wrong ? 'ng' : 'ok'); }
    if (j.r === 'ok') return finish('ok', j.msg);
    if (j.r === 'near') { near++; if (j.yaku) ks.push('yaku'); stale(); cur = F.length - 2; paint(); return say('near', md(j.msg) + (near > 1 && j.yaku ? `<div class="row"><button class="btn w" data-q="mae" data-m="yakubun">${md('約分を短く復習する')}</button></div>` : '')); }
    if (o.sub) { ins.push(1); stale(); cur = 0; paint(); hint = Math.min(3, Math.max(1, hint) + 1); hints(); return say('ng', md(hint >= 3 ? 'とき方を見て、入れてみましょう。' : 'もう一度、計算してみましょう。')); }
    ins.push(SN.show(q, x)); missed(SN.kaesu(q, j)); };
  /* せまい画面：入れるマスが下の数字ボタンにかくれていたら、見える所まで送る。はじめは、問題の文が見える分だけ */
  const mieru = first => { const d = $(el, ':scope>.dock'), b = el.querySelector('.hs .on,.inb .on'); if (over || !b || !d || getComputedStyle(d).position !== 'sticky') return; const B = (b.closest('.inb .fr') || b).getBoundingClientRect(), D = d.getBoundingClientRect(), y = B.bottom + 10 - (B.right <= D.left ? innerHeight : D.top), m = first ? Math.min(160, el.getBoundingClientRect().top - 4) : y; if (y > 0 && m > 0) scrollBy(0, Math.min(y, m)); };
  const key = k => { key0(k); mieru(); };
  function key0(k) { if (el.classList.contains('busy')) return; if (k === 'Enter') return over ? o.onNext && next() : hs ? 0 : submit(); if (over) return; if (hs) return H.key(k); if (pick) return;
    if (k === 'Tab' || k === '/') { cur = (cur + 1) % F.length; return paint(); } if (k === 'back') { cur = (cur + F.length - 1) % F.length; return paint(); }
    const n = +F[cur].dataset.f; if (fresh.delete(n)) v[n] = ''; 
    let s = v[n] || ''; if (k === '-') { if (!q.inp.neg) return; s = s[0] === '-' ? s.slice(1) : '-' + s; } else if (k === 'del') { if (!s && cur) cur--; else s = s.slice(0, -1); } else if (k === '.') { if (q.inp.t === 'frac' || s.includes('.')) return; s = (s || '0') + '.'; } else if (s.length < 7) s = s === '0' ? k : s === '-0' ? '-' + k : s + k;
    if (+F[cur].dataset.f === n) v[n] = s; if (!/ok|near/.test(fb.className)) say('', ''); paint(); }
  const next = () => { const f = o.onNext; o.onNext = null; if (f) f(); };
  el.addEventListener('pointerdown', e => { if (e.target.closest('[data-k],[data-f]')) e.preventDefault(); });
  el.addEventListener('click', e => { const b = e.target.closest('[data-k],[data-f],[data-p],[data-q]'); if (!b || b.closest('.ask') !== el) return; e.stopPropagation(); const d = b.dataset;
    if (d.k) return key(d.k); if (d.f) { if (over) return; cur = F.indexOf(b); return paint(); }
    if (d.p) { if (over) return; v[0] = +d.p; el.querySelectorAll('[data-p]').forEach(x => x.setAttribute('aria-pressed', x === b)); return; }
    if (d.q === 'kiku') return kiku(); if (d.q === 'ok') submit(); if (d.q === 'next') next(); if (d.q === 'hint') { hint++; save(); hints(); acts(); } if (d.q === 'fig') { fig(); acts(); $(el, '.fs').scrollIntoView({ block: 'nearest' }); }
    if (d.q === 'give') finish('give'); if (d.q === 'skip') { wrong = 1; finish('skip'); } if (d.q === 'mae') SN.mini(d.m); });
  stack.push(me); if (F.length && F[0].classList.contains('whole')) cur = 1;
  hints(); acts(); paint(); if (hs) H = (q.inp.t === 'kake' ? kakezan : hissan)($(el, '.hs'), q, { missed, finish, ins, say, mini: () => { } });
  setTimeout(() => el.isConnected && mieru(1), 0);
  return me;
};

/* 筆算（わり算）。①両方の小数点を動かす ②たてる・かける・ひく・おろす を 1 マスずつ ③商の小数点 */
function hissan(host, q, api) {
  const h = SN.hissan(q.inp.A, q.inp.B, q.inp), bl = h.b.ds.length, blead = h.b.ds.findIndex(x => x), val = {}, K = (r, c) => r + ',' + c;
  let sa = 0, sb = 0, gi = -1, buf = {}, cur = 0, bad = 0, info = '', dot = false, done = false, fell = null;
  const order = g => g.k === 'p' || g.k === 's' ? [...g.cells].reverse() : g.cells;
  const cell = (r, c, s, k = '', st = '') => `<span class="${k}" style="grid-row:${r + 1};grid-column:${c + 1};${st}">${s}</span>`;
  const msg = g => { const { cur: n, V, q: w } = g; return { q: n < V ? `${n} の中に ${V} は入りません。商に 0 を書きます。` : `${n} の中に、${V} はいくつありますか。`, p: `${V} × ${w} の答えを、右のマスから書きます。`, s: `${n} − ${V * (w || 0)} の答えを、右のマスから書きます。`, dot: '商の小数点をうちます。どこにうちますか。', r: 'あまりの小数点をうちます。どこにうちますか。', z: '小数点の前に 0 を書きます。' + (g.cells && g.cells.length > 1 ? 'あいているマスにも 0 を書きます。' : '') }[g.k]; };
  const draw = () => { const shift = gi < 0 && !done, g = h.g[gi], nA = shift ? Math.max(h.a.ds.length, h.a.dot + sa) : h.shown, off = bl + 1; let o = '';
    // わる数
    h.b.ds.forEach((d, i) => { const D = h.b.dot, p = D + sb; o += cell(1, i, d + (i === D - 1 && (sb || !h.b.f) && h.b.f ? '<i class="dt old"></i>' : '') + (i === p - 1 && h.b.f && p < bl ? `<i class="dt ${sb ? 'mv' : ''}"></i>` : ''), !shift && i < blead ? 'gone' : ''); });
    o += cell(1, bl, '<svg viewBox="0 0 16 46" preserveAspectRatio="none"><path d="M3 0Q16 23 3 46" fill="none" stroke="#22304A" stroke-width="2.5"/></svg>', 'cv');
    for (let i = 0; i < nA; i++) { const D = h.a.dot, p = D + sa, last = nA - 1, vis = p <= last || h.last >= h.dot && !shift; o += cell(1, off + i, (h.a.ds[i] ?? 0) + (i === D - 1 && sa && h.a.f ? '<i class="dt old"></i>' : '') + (i === p - 1 && (h.a.f || !shift && vis) && vis ? `<i class="dt ${sa ? 'mv' : ''}"></i>` : ''), 'top0 ' + (!shift && i < h.lead ? 'gone' : i >= h.a.ds.length ? 'new' : '')); }
    for (let i = nA; i < h.ds.length && !shift; i++) if (Object.keys(val).some(k => +k.split(',')[1] === i)) o += cell(1, off + i, '', 'top0');
    for (const k in val) { const [r, c] = k.split(',').map(Number); o += cell(r, off + c, val[k].v + (r === 0 && dot && c === h.dot - 1 || val[k].dt ? '<i class="dt mv"></i>' : ''), (val[k].d ? 'fall ' + (fell === k ? '' : 'x') : 'in') + (val[k].l ? ' ln' : '')); }
    if (dot && !val[K(0, h.dot - 1)] && !(g && g.k === 'z')) o += cell(0, off + h.dot - 1, '<i class="dt mv"></i>');
    if (g && g.cells) order(g).forEach((c, i) => { const s = `grid-row:${c.r + 1};grid-column:${off + c.c + 1}`; o += `<button class="${i === cur ? 'on' : ''}" data-h="${i}" style="${s}" aria-label="マス">${buf[i] ?? ''}${g.k === 'z' && c.c === h.dot - 1 ? '<i class="dt mv"></i>' : ''}</button>`; });
    if (g && g.k === 'dot') for (let c = Math.max(1, Math.min(h.first, h.dot) - 1); c <= h.last + 1; c++) o += `<button class="gap" data-d="${c}" style="grid-row:1;grid-column:${off + c + 1}" aria-label="ここにうつ"></button>`;
    if (g && g.k === 'r') for (let c = Math.max(1, g.at - 1); c <= g.last + 1; c++) o += `<button class="gap" data-d="${c}" style="grid-row:${g.row + 1};grid-column:${off + c + 1}" aria-label="ここにうつ"></button>`;
    for (const x of h.g.slice(0, Math.max(0, gi + 1))) if (x.k === 's') { /* ひき算の横線 */ const p = h.g.find(y => y.k === 'p' && y.cells[0].r === x.line), a = p.cells[0].c, b = p.cells.at(-1).c; for (let c = a; c <= b; c++) o += `<span class="ln" style="grid-row:${x.line + 2};grid-column:${off + c + 1};pointer-events:none"></span>`; }
    const cols = bl + 1 + Math.max(h.ds.length, nA), rows = shift ? 2 : h.rows;
    const mv = (n, s, k) => `<div><span>${md(n)}</span><button class="zb" data-m="${k}-" ${s ? '' : 'disabled'} aria-label="${n}の小数点を左へもどす">←</button><button class="zb" data-m="${k}+" ${s > 2 ? 'disabled' : ''} aria-label="${n}の小数点を右へ動かす">${md('右へ')} →</button></div>`;
    host.innerHTML = `<div class="say">${done ? md(`商は ${h.ans.replace(' あまり', '、あまりは')}`) : shift ? md('わる数が整数になるように、両方の小数点を動かしましょう。') : info + md(msg(g))}</div>${shift ? `<div class="mv2">${mv('わる数', sb, 'b')}${mv('わられる数', sa, 'a')}</div>` : ''}<div class="tw"><div class="hg" style="grid-template-columns:repeat(${bl},var(--cell)) 16px repeat(${cols - bl - 1},var(--cell));grid-template-rows:repeat(${rows},var(--cell))">${o}</div></div>${shift ? `<div class="acts"><button class="btn" data-m="ok">${md('これでよい')}</button></div>` : ''}`;
    const p = host.parentNode.querySelector(':scope>.dock>.pad'); if (p) p.style.display = shift || done || g && !g.cells ? 'none' : ''; };
  const step = () => { info = ''; gi++; buf = {}; cur = 0; bad = 0; fell = null;
    while (h.g[gi] && h.g[gi].k === 'd') { const g = h.g[gi], c = g.cells[0]; if (g.zero) for (const k in val) if (+k.split(',')[0] === c.r && val[k].v === '0') delete val[k]; val[K(c.r, c.c)] = { v: String(c.v), d: 1 }; fell = K(c.r, c.c); info = md(g.add ? 'わりきれないので、0 をつけておろしました。' : `${c.v} をおろしました。`) + '<br>'; gi++; }
    if (gi >= h.g.length) { done = true; gi = h.g.length; draw(); api.finish('ok', q.inp.keta != null && !q.inp.amari && h.rem ? `商は ${h.ans}… です。` : `答えは ${h.ans} です。`); } else draw(); };
  const wrong = (d, s) => { bad++; api.ins.push(s); api.missed(d); };
  const check = () => { const g = h.g[gi], O = order(g), ent = O.map((_, i) => buf[i]).join(''), right = O.map(c => c.v).join('');
    if (ent === right) { O.forEach(c => val[K(c.r, c.c)] = { v: String(c.v) }); api.say('', ''); return step(); }
    const read = g.k === 'p' || g.k === 's' ? [...ent].reverse().join('') : ent; buf = {}; cur = 0;
    if (g.k !== 'z' && O.length > 1 && [...ent].reverse().join('') === right) { draw(); return api.say('near', md('数は合っています。筆算では、右のマス（一の位）から書きます。')); }
    const { cur: n, V, q: w } = g, e = +read, more = bad >= 2 ? `正しい数は ${O.map(c => c.v).reverse().join('')} です。入れて進みましょう。` : '';
    if (g.k === 'q') wrong({ k: bad >= 1 && !more ? 'mae' : 'keisan', mae: 'warizan', msg: more || (e > w ? `${V} × ${e} ＝ ${V * e} で、${n} より大きくなってしまいます。` : `${V} × ${e} ＝ ${V * e}。のこりの ${n - V * e} の中に、まだ ${V} が入ります。`) }, `${n} の中に ${V} は ${e}`);
    if (g.k === 'p') wrong({ k: bad >= 1 && !more ? 'mae' : 'keisan', mae: 'kakezan', msg: more || `${V} × ${w} をもう一度計算しましょう。一の位は ${V % 10} × ${w} です。` }, `${V} × ${w} ＝ ${e}`);
    if (g.k === 's') wrong({ k: 'keisan', msg: more || `${n} − ${V * w} をもう一度計算しましょう。くり下がりに気をつけます。` }, `${n} − ${V * w} ＝ ${e}`);
    if (g.k === 'z') wrong({ k: 'keisan', msg: '小数点の前と、あいているマスに 0 を書きます。' }, ent);
    draw(); };
  const shiftOk = () => { const need = h.sh;
    if (sb < need) return sa === sb && sa ? api.say('near', md('両方同じだけ動かせています。でも、わる数がまだ整数ではありません。')) : wrong({ k: 'shiki', msg: `わる数の ${h.B} が、まだ整数になっていません。` }, `小数点：わる数 ${sb} けた、わられる数 ${sa} けた`);
    if (sa !== sb) return wrong({ k: 'shiki', zu: 1, msg: `わる数は ${sb} けた、わられる数は ${sa} けた動かしています。同じだけ動かさないと、商が変わってしまいます。` }, `小数点：わる数 ${sb} けた、わられる数 ${sa} けた`);
    if (sb > need) return api.say('near', md('それでも商は同じです。でも、わる数が整数になったら止めたほうが、計算が楽です。1 けたもどしましょう。'));
    api.say('', ''); step(); };
  host.addEventListener('pointerdown', e => { if (e.target.closest('[data-h]')) e.preventDefault(); });
  host.addEventListener('click', e => { if (done) return; const b = e.target.closest('[data-m],[data-h],[data-d]'); if (!b) return; e.stopPropagation(); const d = b.dataset;
    if (d.h) { cur = +d.h; return draw(); }
    if (d.d && h.g[gi].k === 'r') { const g = h.g[gi]; if (+d.d === g.at) { for (let c = g.at - 1; c <= g.last && !val[K(g.row, c)]; c++) val[K(g.row, c)] = { v: '0' }; val[K(g.row, g.at - 1)].dt = 1; api.say('', ''); return step(); } return wrong({ k: 'shiki', msg: 'あまりの小数点は、わられる数の、もとの小数点（ななめの線で消した点）の真下にうちます。' }, 'あまりの小数点の場所'); }
    if (d.d) { if (+d.d === h.dot) { dot = true; api.say('', ''); return step(); } return wrong({ k: 'shiki', msg: 'わられる数の、動かしたあとの小数点（赤い点）の真上にうちます。' }, '商の小数点の場所'); }
    if (d.m === 'ok') return shiftOk(); const n = d.m[1] === '+' ? 1 : -1; if (d.m[0] === 'a') sa = Math.max(0, Math.min(3, sa + n)); else sb = Math.max(0, Math.min(3, sb + n)); draw(); const f = host.querySelector(`[data-m="${d.m}"]`); if (f && !f.disabled) f.focus({ preventScroll: true }); });
  draw();
  return { stop() { done = true; draw(); }, key(k) { const g = h.g[gi]; if (done || !g || !g.cells) return; const O = order(g); if (k === 'del') { if (buf[cur] == null && cur) cur--; delete buf[cur]; return draw(); } if (!/^\d$/.test(k)) return; buf[cur] = k; const e = O.findIndex((_, i) => buf[i] == null); if (e < 0) return check(); cur = buf[cur + 1] == null && cur + 1 < O.length ? cur + 1 : e; draw(); } };
}

/* 筆算（かけ算）。①右のマスから 1 だんずつ ②たす ③小数点をうつ */
function kakezan(host, q, api) {
  const h = SN.kake(q.inp.A, q.inp.B), C = h.C, val = {}, K = (r, c) => r + ',' + c; let gi = -1, buf = {}, cur = 0, bad = 0, dot = false, done = false;
  const order = g => g.k === 'z' ? g.cells : [...g.cells].reverse(), cell = (r, c, s, k = '') => `<span class="${k}" style="grid-row:${r + 1};grid-column:${c + 2}">${s}</span>`;
  const msg = g => ({ p: `${h.a.v} × ${g.d} の答えを、右のマスから書きます。${g.j ? 'かける数の' + (g.j === 1 ? '十' : '百') + 'の位なので、' + g.j + ' けた左にずらします。' : ''}`, s: 'たてにたして、右のマスから書きます。', dot: `小数点をうちます。小数点より右のけた数は、${h.a.f} ＋ ${h.b.f} ＝ ${h.f} けたです。`, z: 'けたが足りないので、左に 0 を書きます。' }[g.k]);
  const draw = () => { const g = h.g[gi]; let o = '';
    h.a.ds.forEach((d, i) => o += cell(0, C - h.a.ds.length + i, d + (h.a.f && i === h.a.ds.length - 1 - h.a.f ? '<i class="dt"></i>' : ''))); o += `<span style="grid-row:2;grid-column:1">×</span>`;
    h.b.ds.forEach((d, i) => o += cell(1, C - h.b.ds.length + i, d + (h.b.f && i === h.b.ds.length - 1 - h.b.f ? '<i class="dt"></i>' : '')));
    for (let c = -1; c < C; c++) { o += cell(2, c, '', 'ln'); if (h.last > 2) o += cell(h.last, c, '', 'ln'); }
    for (const k in val) { const [r, c] = k.split(',').map(Number); o += cell(r, c, val[k] + (dot && r === h.last && c === C - h.f - 1 ? '<i class="dt mv"></i>' : ''), 'in' + (done && r === h.last && h.f && zero(c) ? ' gone' : '')); }
    if (dot && !val[K(h.last, C - h.f - 1)] && !(g && g.k === 'z')) o += cell(h.last, C - h.f - 1, '<i class="dt mv"></i>');
    if (g && g.cells) order(g).forEach((c, i) => o += `<button class="${i === cur ? 'on' : ''}" data-h="${i}" style="grid-row:${c.r + 1};grid-column:${c.c + 2}" aria-label="マス">${buf[i] ?? ''}${g.k === 'z' && c.c === C - h.f - 1 ? '<i class="dt mv"></i>' : ''}</button>`);
    if (g && g.k === 'dot') for (let c = Math.max(1, Math.min(C - h.P.length, g.at)); c <= C; c++) o += `<button class="gap" data-d="${c}" style="grid-row:${h.last + 1};grid-column:${c + 2}" aria-label="ここにうつ"></button>`;
    host.innerHTML = `<div class="say">${done ? md(`積は ${h.ans}`) : md(msg(g))}</div><div class="tw"><div class="hg" style="grid-template-columns:repeat(${C + 1},var(--cell)) 8px;grid-template-rows:repeat(${h.rows},var(--cell))">${o}</div></div>`;
    const p = host.parentNode.querySelector(':scope>.dock>.pad'); if (p) p.style.display = done || g && !g.cells ? 'none' : ''; };
  const zero = c => { for (let i = c; i < C; i++) if (val[K(h.last, i)] !== '0') return false; return c >= C - h.f; };
  const step = () => { gi++; buf = {}; cur = 0; bad = 0; if (gi >= h.g.length) { done = true; draw(); api.finish('ok', h.f && zero(C - 1) ? `小数点より右の、さいごの 0 は消します。答えは ${h.ans} です。` : `答えは ${h.ans} です。`); } else draw(); };
  const wrong = (d, s) => { bad++; api.ins.push(s); api.missed(d); };
  const check = () => { const g = h.g[gi], O = order(g), ent = O.map((_, i) => buf[i]).join(''), right = O.map(c => c.v).join('');
    if (ent === right) { O.forEach(c => val[K(c.r, c.c)] = String(c.v)); api.say('', ''); return step(); }
    buf = {}; cur = 0; const n = O.map(c => c.v).reverse().join(''), e = [...ent].reverse().join('');
    if (g.k !== 'z' && O.length > 1 && ent === n) { draw(); return api.say('near', md('数は合っています。筆算では、右のマス（一の位）から書きます。')); }
    const more = bad >= 2 ? `正しい数は ${n} です。入れて進みましょう。` : '';
    if (g.k === 'p') wrong({ k: bad >= 1 && !more ? 'mae' : 'keisan', mae: 'kakezan', msg: more || `${h.a.v} × ${g.d} をもう一度計算しましょう。一の位は ${h.a.v % 10} × ${g.d} です。くり上がりに気をつけます。` }, `${h.a.v} × ${g.d} ＝ ${e}`);
    if (g.k === 's') wrong({ k: 'keisan', msg: more || 'たし算をもう一度しましょう。くり上がりに気をつけます。' }, `たし算 ${e}`);
    if (g.k === 'z') wrong({ k: 'keisan', msg: 'あいているマスには、全部 0 を書きます。' }, ent); draw(); };
  host.addEventListener('pointerdown', e => { if (e.target.closest('[data-h]')) e.preventDefault(); });
  host.addEventListener('click', e => { if (done) return; const b = e.target.closest('[data-h],[data-d]'); if (!b) return; e.stopPropagation(); const d = b.dataset; if (d.h) { cur = +d.h; return draw(); }
    if (+d.d === h.g[gi].at) { dot = true; api.say('', ''); return step(); } wrong({ k: 'shiki', msg: `右から数えて ${h.f} けたの所にうちます。かけられる数に ${h.a.f} けた、かける数に ${h.b.f} けたあります。` }, '積の小数点の場所'); });
  step();
  return { stop() { done = true; draw(); }, key(k) { const g = h.g[gi]; if (done || !g || !g.cells) return; const O = order(g); if (k === 'del') { if (buf[cur] == null && cur) cur--; delete buf[cur]; return draw(); } if (!/^\d$/.test(k)) return; buf[cur] = k; const e = O.findIndex((_, i) => buf[i] == null); if (e < 0) return check(); cur = buf[cur + 1] == null && cur + 1 < O.length ? cur + 1 : e; draw(); } };
}

/* 前に習ったことの短い復習（重ねて出す。2 問） */
SN.mini = id => { const m = SN.mae[id], ov = document.getElementById('ov'); let n = 0;
  ov.innerHTML = `<div class="ov"><div role="dialog" aria-modal="true" aria-label="短い復習"><p class="lead">${md(m.name)}</p>${m.setsu.map(s => `<p class="big">${md(s)}</p>`).join('')}<div class="mq"></div><div class="row"><button class="btn w" data-c>${md('もとの問題にもどる')}</button></div></div></div>`;
  const close = () => { ov.innerHTML = ''; SN.active(); }; ov.querySelector('[data-c]').onclick = close;
  const go = () => { if (n++ > 1) return close(); const q = SN.make('m/' + id, SN.freshSeed('m/' + id, [])); SN.ask(ov.querySelector('.mq'), q, { onDone: r => SN.onMini && SN.onMini(q, r), onNext: go, next: n > 1 ? 'もとの問題にもどる' : '次へ' }); }; go(); };
SN.toast = t => { const d = document.getElementById('warn'); d.innerHTML = `<p class="warn">${md(t)}</p>`; clearTimeout(SN.tt); SN.tt = setTimeout(() => d.innerHTML = '', 5000); };

document.addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey) return; const a = SN.active(), f = document.activeElement, ta = f && f.matches('textarea,input[type=text]'), onBtn = f && f.matches('button,summary,input') && !f.matches('.f,[data-k],[data-h]'); if (!a || ta) return;
  const k = e.key.normalize('NFKC'), L = { KeyH: 'H', KeyW: 'W' }[e.code] || k, D = a.el.classList.contains('busy') ? null : [...a.el.querySelectorAll('[data-key]')].find(b => b.dataset.key === L && b.offsetParent && !b.disabled);
  if (D && L !== 'Enter') { e.preventDefault(); if (!e.repeat && SN.free()) D.click(); } else if (/^[\d.\/-]$/.test(k)) { e.preventDefault(); a.key(k); } else if (k === 'Backspace') { e.preventDefault(); a.key('del'); } else if (k === 'Enter' && !onBtn) { e.preventDefault(); if (!e.repeat && SN.free()) a.key('Enter'); } else if (k === 'ArrowRight') a.key('Tab'); else if (k === 'ArrowLeft') a.key('back'); });
/* 画面が変わった直後の二度押しを受けない */
let lock = 0; SN.hold = (ms = 350) => { lock = Date.now() + ms; }; SN.free = () => Date.now() >= lock;
document.addEventListener('click', e => { if (!SN.free() && e.target.closest('[data-q],[data-a]')) { e.stopPropagation(); e.preventDefault(); return; } if (e.detail > 0 && document.activeElement && document.activeElement !== document.body && document.activeElement.matches('button')) document.activeElement.blur(); }, true);
})(typeof globalThis !== 'undefined' ? globalThis : window);
