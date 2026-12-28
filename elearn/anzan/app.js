/* 毎日 暗算（四則計算）。記録は localStorage の anzan-v1 だけ。時間制限なし、声なし */
(() => { 'use strict';
const KEY = 'anzan-v1', N = 10, app = document.getElementById('app'), $ = s => document.querySelector(s), W = WAZA;
const md = s => String(s).replace(/\{([^|{}]+)\|([^|{}]+)\}/g, '<ruby>$1<rt>$2</rt></ruby>');
const hi = (n = 0) => { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const isDay = t => /^\d{4}-\d\d-\d\d$/.test(t), rnd = n => Math.random() * n | 0, maze = l => { l = [...l]; for (let i = l.length; i > 1;) { const j = rnd(i--); [l[i], l[j]] = [l[j], l[i]]; } return l; };
/* t：わざごとの { l むずかしさ 1〜3, u つづけて正しい, d つづけてまちがい, n 問題, g 1 回でできた数 }、r：終わった回 { d 日, k day・ran・わざ, n, g, s 秒 }、w：{ d 日, i 今日のわざの番号 } */
const load = () => { let x = null; try { x = JSON.parse(localStorage.getItem(KEY)); } catch { } x = x && typeof x === 'object' ? x : {}; const o = { v: 1, t: {}, r: [], w: null };
  for (const k of JUN) { const c = x.t && x.t[k]; if (c && [c.l, c.u, c.d, c.n, c.g].every(Number.isInteger) && c.l > 0 && c.l < 4) o.t[k] = { l: c.l, u: c.u, d: c.d, n: c.n, g: c.g }; }
  if (Array.isArray(x.r)) o.r = x.r.filter(c => c && isDay(c.d) && (/^(day|ran|x5|s1|s2)$/.test(c.k) || W[c.k]) && [c.n, c.g, c.s].every(Number.isInteger) && c.n > 0 && c.g >= 0 && c.g <= c.n && c.s > 0);
  if (x.w && isDay(x.w.d) && Number.isInteger(x.w.i) && x.w.i >= 0) o.w = { d: x.w.d, i: x.w.i }; return o; };
let D = load(), dame = false;
const save = f => { D = load(); f(D); try { localStorage.setItem(KEY, JSON.stringify(D)); dame = false; } catch { dame = true; } };
/* 1 問ごと（はじめの答えだけ）。5 問つづけて正しいと 1 段むずかしく、3 問つづけてまちがえると 1 段やさしく */
const kiroku = (k, good) => save(D => { const c = D.t[k] = D.t[k] || { l: 1, u: 0, d: 0, n: 0, g: 0 }; c.n++; if (good) { c.g++; c.u++; c.d = 0; if (c.u >= 5 && c.l < 3) { c.l++; c.u = 0; } } else { c.u = 0; c.d++; if (c.d >= 3 && c.l > 1) { c.l--; c.d = 0; } } });
/* 今日のわざ：その日にはじめて開いたとき 1 つ進む。前の日に 10 問していなければ、同じわざのまま */
const kyou = () => { const t = hi(); if (!D.w || D.w.d !== t) save(D => { const w = D.w; D.w = !w ? { d: t, i: 0 } : { d: t, i: D.r.some(x => x.k === 'day' && x.d === w.d) ? (w.i + 1) % JUN.length : w.i }; }); return JUN[D.w.i % JUN.length]; };
const sumi = () => D.r.filter(x => x.k === 'day' && x.d === hi()).length;
const dai = (k, seen) => { let p, i = 0; do p = W[k].gen(D.t[k] ? D.t[k].l : 1); while (seen.has(p.q) && i++ < 60); seen.add(p.q); return { k, ...p }; };
/* 毎日の 10 問：今日のわざ 4 問、＋・−・×・÷ から 1 問ずつ、のこり 2 問は まちがいの多いわざ（なければ まぜて） */
const nigate = k => { const c = D.t[k]; return c ? (c.n - c.g + .5) / (c.n + 1) + Math.random() * .25 : .3 + Math.random() * .25; };
const kumi = () => { const t = kyou(), seen = new Set(), l = []; for (let i = 0; i < 4; i++) l.push(dai(t, seen)); for (const g of '＋−×÷') l.push(dai(maze(JUN.filter(k => W[k].g === g && k !== t))[0], seen)); for (const k of JUN.filter(k => k !== t).sort((a, b) => nigate(b) - nigate(a)).slice(0, 2)) l.push(dai(k, seen)); return [...l.slice(0, 2), ...maze(l.slice(2))]; };
const ritu = c => Math.round(c.g / c.n * 100) + ' %', jikan = s => (s > 59 ? (s / 60 | 0) + ' 分 ' : '') + s % 60 + ' 秒', hizuke = d => +d.slice(5, 7) + '/' + +d.slice(8), ippatu = c => (c.s / c.n).toFixed(1);
/* わざの名前：「問題 → 始め方」。式の途中では折り返さない */
const nmH = k => { const [q, y] = W[k].nm.split(' → '), nb = s => md(s).replace(/[(\d][\d()×÷＋− ]*[\d)]/g, '<span class="nb">$&</span>'); return `<span class="nq">${nb(q)}</span> <span class="ny">→ ${nb(y)}</span>`; };
const top = t => `<div class="top"><button class="back" data-go="home">← ${md('{戻|もど}る')}</button><h1>${md(t)}</h1></div>`;
const show = h => { app.innerHTML = (dame ? '<p class="wrap">この{0}では、記録を残せません。</p>'.replace('{0}', '画面') : '') + h; scrollTo(0, 0); };
const wake = s => `<ol class="wk">${s.map(x => `<li>${md(x).replace(/[(−\d][\d()×÷＋− ]*? ＝ −?\d+/g, '<span class="nb">$&</span>')}</li>`).join('')}</ol>`;
let S = null;
const V = {
  home() { S = null; D = load(); const t = kyou(), n = sumi(), P = D.r.filter(x => x.k === 'day'), H = P.slice(-7), mx = Math.max(...H.map(x => x.s / x.n), 1);
    show(`<div class="hero"><div><a href="../${location.protocol === 'file:' ? 'どんどん/index.html' : ''}">← イーリン</a><h1>${md('{毎日|まいにち} {暗算|あんざん}')}</h1></div></div><div class="wrap">
     <button class="kyo${n ? ' sumi' : ''}" data-go="kyo"><small>${md(n ? `✓ {今日|きょう}は おわりました（${n} {回|かい}）` : `{今日|きょう}の ${N} {問|もん}`)}</small><b>${nmH(t)}</b><small>${md(n ? 'もう 1 {回|かい} する' : 'わざを {見|み}てから {始|はじ}めます')}</small></button>
     ${H.length ? `<h2>${md('1 {問|もん}に かかった {秒|びょう}')}</h2><div class="bo">${H.map(x => `<span>${ippatu(x)}<i style="height:${Math.max(4, x.s / x.n / mx * 84)}px"></i></span>`).join('')}</div><div class="bo" style="height:auto;border:0">${H.map(x => `<span>${hizuke(x.d)}<br>${ritu(x).replace(' ', '')}</span>`).join('')}</div>` : ''}
     <h2>${md('{好|す}きな わざを {練習|れんしゅう}')}</h2><button class="btn w" data-go="ran">ランダム（20 ${md('{問|もん}')}）</button>
     ${['＋', '−', '×', '÷', 'まぜて'].map(g => `<h2>${{ '＋': 'たし{算|ざん}', '−': '{引|ひ}き{算|ざん}', '×': 'かけ{算|ざん}', '÷': 'わり{算|ざん}', 'まぜて': 'まぜた {計算|けいさん}' }[g]}</h2>`.replace(/<h2>(.*)<\/h2>/, (m, a) => `<h2>${md(a)}</h2>`) + JUN.filter(k => W[k].g === g).map(k => `<button class="wz" data-w="${k}"><b>${nmH(k)}</b><small>${D.t[k] ? `${D.t[k].g}／${D.t[k].n}` : ''}</small></button>`).join('')).join('')}</div>`); },
  waza(k, day) { const w = W[k], p = w.rei; S = null;
    show(`<div class="wrap">${top(day ? '{今日|きょう}の わざ' : 'わざ')}<p class="ki">${nmH(k)}</p><h2>やり${md('{方|かた}')}</h2><p>${md(w.ki)}</p><h2>なぜ？</h2><p>${md(w.na)}</p><h2>${md('{例|れい}')}</h2><div class="rei"><p>${p.q} ＝ ${fmt(p.a)}</p>${wake(p.s)}</div><div class="row"><button class="btn" data-st="${day ? 'day' : k}">${md(`{始|はじ}める（${N} {問|もん}）`)}</button></div></div>`); },
  kyo() { D = load(); V.waza(kyou(), 1); },
  ran() { D = load(); const s = new Set(); start('ran', maze([...JUN, ...maze(JUN).slice(0, 20 - JUN.length)]).map(k => dai(k, s))); }
};
/* 時間：画面を閉じている・ほかを見ている間は数えない */
const toki = () => { if (S && S.at) { S.ms += Date.now() - S.at; S.at = 0; } }, owaru = () => S.st === 'o' && S.l.length === 1;
document.addEventListener('visibilitychange', () => { if (document.hidden) toki(); else if (S) { if (!owaru()) S.at = Date.now(); } else if ($('.kyo')) V.home(); });
addEventListener('pageshow', e => { if (e.persisted && !S && $('.kyo')) V.home(); });
const start = (k, l, re) => { S = { k, l, all: l.length, v: '', st: 'q', ng: [], again: new Set(), re, ms: 0, at: document.hidden ? 0 : Date.now() }; mon(); };
const na = k => k === 'day' ? '{今日|きょう}の {暗算|あんざん}' : k === 'ran' ? 'ランダム' : '{練習|れんしゅう}';
/* st：q＝答える　n＝まちがえたので正しい答えを入れる　o＝次へ */
const mon = () => { const p = S.l[0]; S.v = ''; S.st = 'q';
  show(`<div class="wrap">${top(`${na(S.k)}　のこり ${S.l.length} {問|もん}`)}<div class="ask"><div class="f${p.q.length > 12 ? ' na' : ''}">${p.q} ＝</div><div class="v" id="v" aria-label="答え"></div><div class="msg" id="m" role="status"></div><div class="pad">${['7', '8', '9', 'c', '4', '5', '6', '1', '2', '3', 'ok', '0', 'wk'].map(n => `<button data-n="${n}"${{ c: ' data-key="⌫"', ok: ' data-key="Enter"', wk: ' data-key="W"' }[n] || ''} class="${n === 'c' ? 'ok' : n === 'ok' ? 'btn ok' : n === 'wk' ? 'wk2' : ''}"${n === 'wk' ? ' style="grid-column:span 2"' : ''}>${{ c: '<small>けす</small>', ok: 'OK', wk: 'わからない' }[n] || n}</button>`).join('')}</div></div></div>`); };
const kaku = () => { $('#v').textContent = S.v; };
const oshie = h => { const p = S.l[0], m = $('#m'); S.st = 'n'; S.v = ''; kaku(); m.className = 'msg n'; m.innerHTML = `<div>${h}<strong>${p.q} ＝ ${fmt(p.a)}</strong>${wake(p.s)}<small>${md('{答|こた}えを {入|い}れて、つぎへ')}</small></div>`; $('[data-n=wk]').style.visibility = 'hidden'; };
/* 1 回のれんしゅうで、記録に付けるのは 1 問につき 1 回だけ */
const ng = p => { if (!S.again.has(p)) { S.again.add(p); S.ng.push(p); if (!S.re) kiroku(p.k, false); } };
const osu = n => { if (!S || !$('#v')) return; const p = S.l[0], good = /\d/.test(S.v) && +S.v === p.a;
  if (S.st === 'o') { if (n === 'ok' && Date.now() - S.t0 > 250) tsugi(); return; }
  if (n === 'c') S.v = '';
  else if (/^\d$/.test(n)) { if (S.v.length < 6) S.v = S.v === '0' ? n : S.v + n; }
  else if (n === 'wk') { if (S.st === 'q') { ng(p); oshie(''); } return; }
  else if (n === 'ok') { if (!/\d/.test(S.v)) return;
    if (S.st === 'q') { if (good) { if (!S.again.has(p) && !S.re) kiroku(p.k, true); return maru(); } ng(p); return oshie(`${S.v} では ありません。<br>`); }
    if (good) { S.l.splice(0, 1); S.l.splice(Math.min(3, S.l.length), 0, p); return mon(); } S.v = ''; }
  kaku(); };
const maru = () => { const m = $('#m'); S.st = 'o'; S.t0 = Date.now(); if (S.l.length === 1) toki(); m.className = 'msg o'; m.innerHTML = `<div><strong>○ ${md('{正|ただ}しいです')}</strong></div>`; $('[data-n=ok]').textContent = 'つぎへ'; $('[data-n=wk]').style.visibility = 'hidden'; };
const tsugi = () => { S.l.shift(); if (S.l.length) return mon(); const s = S; S = null; const c = { d: hi(), k: s.k, n: s.all, g: s.all - s.ng.length, s: Math.max(1, Math.round(s.ms / 1000)) }, mae = load().r.filter(x => x.k === c.k).slice(-5).reverse(); if (!s.re) save(D => { D.r = [...D.r, c].slice(-400); });
  show(`<div class="wrap">${top(na(s.k))}${s.k === 'day' && !s.re ? `<p class="ki" style="background:var(--okb)">✓ ${md('{今日|きょう}の {暗算|あんざん}、おわり！')}</p>` : ''}<div class="kek"><div>${md('{正答率|せいとうりつ}')}<b>${ritu(c)}</b><small>${md(`${c.n} {問|もん}の うち ${c.g} {問|もん}`)}</small></div><div>${md('{時間|じかん}')}<b>${jikan(c.s)}</b><small>${md(`1 {問|もん} ${ippatu(c)} {秒|びょう}`)}</small></div></div>
   ${mae.length && !s.re ? `<h2>${md('{前|まえ}の {結果|けっか}')}</h2><table class="hyo">${mae.map(x => `<tr><td>${hizuke(x.d)}</td><td>${ritu(x)}</td><td>${jikan(x.s)}</td></tr>`).join('')}</table>` : ''}
   ${s.ng.length ? `<h2>${md('もう 1 {度|ど} {見|み}る わざ')}</h2>${s.ng.map(p => `<div class="rei"><p>${p.q} ＝ ${fmt(p.a)}</p><small>${md('{同|おな}じ わざ：')}${nmH(p.k)}</small>${wake(p.s)}</div>`).join('')}` : ''}
   <div class="row">${s.ng.length ? `<button class="btn" id="mo">${md(`まちがえた ${s.ng.length} {問|もん}を もう 1 {度|ど}`)}</button>` : ''}<button class="btn w" data-st="${s.k}">${md('もう 1 {回|かい}')}</button><button class="btn w" data-go="home">${md('おわる')}</button></div></div>`);
  if (s.ng.length) $('#mo').onclick = () => start(s.k, maze(s.ng), 1); };
app.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
  if (d.go) V[d.go](); else if (d.w) { D = load(); V.waza(d.w); } else if (d.st) { D = load(); const s = new Set(); d.st === 'day' ? start('day', kumi()) : d.st === 'ran' ? V.ran() : start(d.st, Array.from({ length: N }, () => dai(d.st, s))); } else if (d.n) osu(d.n); });
addEventListener('keydown', e => { if (!S || e.repeat || e.ctrlKey || e.altKey || e.metaKey) return; if (/^\d$/.test(e.key)) osu(e.key); else if (e.key === 'Enter') { e.preventDefault(); osu('ok'); } else if (e.key === 'Backspace') { e.preventDefault(); osu('c'); } else if (e.code === 'KeyW' || e.key === 'w') { e.preventDefault(); osu('wk'); } });
/* マウスなしの操作（12/28 本人「問題を解くときとか、マウスを頻繁に動かす場面で、マウスなしがいい」）。わからない＝W */
document.addEventListener('click',e=>{const a=document.activeElement;if(e.detail>0&&a&&a.matches('button'))a.blur()});
window.ANZAN = { get S() { return S; }, get D() { return D; }, kumi, kyou, load }; V.home();
})();
