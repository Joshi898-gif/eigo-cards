/* 社会ノート。記録は localStorage の shakai-v1 だけ。時間制限なし、声なし。中身は data.js（正本は naiyou.txt） */
(() => { 'use strict';
const KEY = 'shakai-v1', FUKU = 10, app = document.getElementById('app'), $ = s => document.querySelector(s);
const md = s => String(s).replace(/\{([^|{}]+)\|([^|{}]+)\}/g, '<ruby>$1<rt>$2</rt></ruby>');
const hi = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const maze = l => { l = [...l]; for (let i = l.length; i > 1;) { const j = Math.random() * i-- | 0; [l[i], l[j]] = [l[j], l[i]]; } return l; };
const KAI = SHAKAI.flatMap(g => g.k), M = Object.fromEntries(KAI.map(k => [k.id, k]));
/* 学年は回の番号の頭の数字（3-9 ＝ 小3、7・8・9 ＝ 中1・中2・中3）。g：えらんでいる学年。12/28 本人「小学生の学年別にレベル分けして」 */
const NEN = ['3', '4', '5', '6', '7', '8', '9'], nenK = g => KAI.filter(k => k.id[0] === g), nenNa = g => g < 7 ? '{小|しょう}' + g : '{中|ちゅう}' + (g - 6);
/* 図のかわりの箱（data.js の hk）：[1, 字] は矢じるし、[0, 字] は箱 */
const hako = l => `<div class="zu hk">${l.map(([y, x]) => y ? `<span class="ya">${x === '＝' ? '＝' : (x === '→' ? '' : `<small>${md(x)}</small>`) + '→'}</span>` : `<span class="ha">${md(x)}</span>`).join('')}</div>`;
/* r：終わった回 { d 日, k 回の番号・fuku, n 問題, g 1 回でできた数 }、q：問題ごと「回:番号」→ { o さいごに 1 回でできたか 0/1, d 日 } */
const load = () => { let x = null; try { x = JSON.parse(localStorage.getItem(KEY)); } catch { } x = x && typeof x === 'object' ? x : {}; const day = t => /^\d{4}-\d\d-\d\d$/.test(t), o = { v: 1, g: x.g === undefined || !NEN.includes(x.g) ? '3' : x.g, r: [], q: {} };
  if (Array.isArray(x.r)) o.r = x.r.filter(c => c && day(c.d) && (c.k === 'fuku' || M[c.k]) && Number.isInteger(c.n) && Number.isInteger(c.g) && c.n > 0 && c.g >= 0 && c.g <= c.n);
  for (const k of KAI) for (let i = 0; i < 3; i++) { const c = x.q && x.q[k.id + ':' + i]; if (c && day(c.d)) o.q[k.id + ':' + i] = { o: c.o ? 1 : 0, d: c.d }; } return o; };
let D = load(), dame = false, S = null;
const save = f => { D = load(); f(D); try { localStorage.setItem(KEY, JSON.stringify(D)); dame = false; } catch { dame = true; } };
const sumi = k => D.r.some(x => x.k === k), tsugiK = () => nenK(D.g).find(k => !sumi(k.id));
const mondai = (k, i) => ({ id: k.id + ':' + i, k, ...k.q[i] });
/* ふくしゅう：えらんでいる学年の、おわった回の問題から 10 問。まちがえたもの、しばらく出ていないものを先に */
const fukuL = () => maze(nenK(D.g).filter(k => sumi(k.id)).flatMap(k => k.q.map((_, i) => mondai(k, i)))).sort((a, b) => { const x = D.q[a.id], y = D.q[b.id]; return (x ? x.o : 0) - (y ? y.o : 0) || (x ? x.d : '').localeCompare(y ? y.d : ''); }).slice(0, FUKU);
const top = t => `<div class="top"><button class="back" data-go="home">← ${md('{戻|もど}る')}</button><h1>${md(t)}</h1></div>`;
let at = 0;
const show = h => { app.innerHTML = (dame ? '<p class="wrap">この画面では、記録を残せません。</p>' : '') + h; scrollTo(0, 0); at = Date.now(); };
const V = {
  home() { S = null; D = load(); const t = tsugiK(), n = D.r.filter(x => x.d === hi()).length, z = nenK(D.g).filter(k => sumi(k.id)).length;
    show(`<div class="hero"><div><a href="../${location.protocol === 'file:' ? 'どんどん/index.html' : ''}">← イーリン</a><h1>${md('{社会|しゃかい}')}ノート</h1></div></div><div class="wrap">
     ${n ? `<p>✓ ${md(`{今日|きょう}は ${n} {回|かい} しました`)}</p>` : ''}
     <div class="nen" role="group" aria-label="学年">${NEN.map(g => { const a = nenK(g), c = a.filter(k => sumi(k.id)).length; return `<button data-nen="${g}" aria-pressed="${g === D.g}"><b>${md(nenNa(g))}</b><u><i style="width:${c / a.length * 100}%"></i></u><small>${c === a.length ? '✓' : c + '／' + a.length}</small></button>`; }).join('')}</div>
     ${t ? `<button class="kyo" data-k="${t.id}"><small>${md(z ? '{次|つぎ}の {回|かい}' : '{始|はじ}めの {回|かい}')}</small><b>${md(t.na)}</b><small>${md('{読|よ}んでから、{問題|もんだい}を 3 {問|もん}')}</small></button>` : `<p class="ten">✓ ${md(`${nenNa(D.g)}は {全部|ぜんぶ} おわりました`)}</p>`}
     ${z ? `<div class="row"><button class="btn w" data-go="fuku">${md(`{復習|ふくしゅう}（${Math.min(FUKU, z * 3)} {問|もん}）`)}</button></div>` : ''}
     ${SHAKAI.map(g => ({ na: g.na, k: g.k.filter(k => k.id[0] === D.g) })).filter(g => g.k.length).map(g => `<h2>${md(g.na)}</h2>${g.k.map(k => `<button class="wz" data-k="${k.id}"><b>${md(k.na)}</b><i>${sumi(k.id) ? '✓' : ''}</i></button>`).join('')}`).join('')}</div>`); },
  yomu(id) { const k = M[id]; S = null; show(`<div class="wrap">${top(nenNa(id[0]) + '　' + SHAKAI.find(g => g.k.includes(k)).na)}<p class="ki">${md(k.na)}</p>
     ${k.zu ? `<div class="zu">${k.zu}${k.kt.length ? `<p class="kt"><small>${md('{図|ず}の ことば')}：</small> ${k.kt.map(x => `<span>${md(x)}</span>`).join('')}</p>` : ''}</div>` : ''}
     ${k.hk ? hako(k.hk) : ''}<ul class="po">${k.p.map(x => `<li>${md(x)}</li>`).join('')}</ul><div class="row"><button class="btn" data-key="Enter" data-st="${id}">${md('{問題|もんだい}へ（3 {問|もん}）')}</button></div></div>`); },
  fuku() { D = load(); start('fuku', fukuL()); }
};
const start = (k, l, re) => { S = { k, l, all: l.length, ng: [], re, st: 'q' }; mon(); };
const na = k => k === 'fuku' ? '{復習|ふくしゅう}' : M[k].na;
const mon = () => { const p = S.l[0]; S.st = 'q'; S.e = maze(p.a.map((x, i) => i));
  show(`<div class="wrap">${top(`のこり ${S.l.length} {問|もん}`)}<div class="ask"><p class="f">${md(p.q)}</p>${S.e.map((i, n) => `<button class="e" data-key="${n + 1}" data-e="${i}">${md(p.a[i])}</button>`).join('')}<div id="m" role="status"><button class="waka" data-key="5" data-e="9">わからない</button></div></div></div>`); };
/* 記録に付けるのは、1 回の中で 1 問につき 1 度だけ（はじめの答え）。まちがえた問題は あとで もう 1 度 出る */
const eranda = i => { if (!S || S.st !== 'q') return; const p = S.l[0], good = i === 0; S.st = 'o'; S.t0 = Date.now();
  if (!S.ng.includes(p)) { if (!good) S.ng.push(p); if (!S.re) save(D => { D.q[p.id] = { o: good ? 1 : 0, d: hi() }; }); }
  S.good = good; document.querySelectorAll('.e').forEach(b => { b.disabled = true; if (b.dataset.e === '0') b.classList.add('o'); else if (+b.dataset.e === i) b.classList.add('x'); });
  $('#m').innerHTML = `<div class="msg ${good ? 'o' : 'n'}"><strong>${md(good ? '{正|ただ}しいです' : '{正|ただ}しい {答|こた}えは「' + p.a[0] + '」です')}</strong>${md(p.w)}</div><button class="btn" data-key="Enter" data-go2="1">つぎへ</button>`; $('[data-go2]').scrollIntoView({ block: 'nearest' }); };
const tsugi = () => { if (!S || S.st !== 'o' || Date.now() - S.t0 < 250) return; const p = S.l.shift(); if (!S.good) S.l.splice(Math.min(3, S.l.length), 0, p); if (S.l.length) return mon();
  const s = S; S = null; const c = { d: hi(), k: s.k, n: s.all, g: s.all - s.ng.length }; if (!s.re) save(D => { D.r = [...D.r, c]; }); const t = tsugiK();
  show(`<div class="wrap">${top(na(s.k))}<p class="ten">✓ ${md(`${c.n} {問|もん}の うち ${c.g} {問|もん} できました`)}</p>
   ${s.ng.length ? `<h2>${md('もう 1 {度|ど} {見|み}る')}</h2>${s.ng.map(p => `<div class="mi">${md(p.q)}<br><b>${md(p.a[0])}</b><br><small>${md(p.w)}</small></div>`).join('')}` : ''}
   <div class="row">${s.ng.length ? `<button class="btn" data-key="Enter" id="mo">${md(`まちがえた ${s.ng.length} {問|もん}を もう 1 {度|ど}`)}</button>` : ''}${t ? `<button class="btn${s.ng.length ? ' w' : ''}"${s.ng.length ? '' : ' data-key="Enter"'} data-k="${t.id}">${md('{次|つぎ}の {回|かい}へ')}</button>` : ''}<button class="btn w" data-go="home">おわる</button></div></div>`);
  if (s.ng.length) $('#mo').onclick = () => start(s.k, maze(s.ng), 1); };
app.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
  if (d.nen) { save(D => { D.g = d.nen; }); V.home(); } else if (d.go) V[d.go](); else if (d.k) V.yomu(d.k); else if (d.st) { D = load(); start(d.st, M[d.st].q.map((_, i) => mondai(M[d.st], i))); } else if (d.e) eranda(+d.e); else if (d.go2) tsugi(); });
addEventListener('pageshow', e => { if (e.persisted && $('.hero')) V.home(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && $('.hero')) V.home(); });
/* マウスなしの操作（12/28 本人「問題を解くときとか、マウスを頻繁に動かす場面で、マウスなしがいい」）。しるし data-key のあるボタンだけ、そのキーで押せる */
document.addEventListener('click', e=>{const a=document.activeElement;if(e.detail>0&&a&&a.matches('button'))a.blur()});
addEventListener('keydown', e => { if (e.repeat || e.ctrlKey || e.altKey || e.metaKey || Date.now() - at < 350) return; const b = [...document.querySelectorAll('[data-key]')].find(b => !b.disabled && b.dataset.key === e.key); if (!b || (e.key === 'Enter' && e.target.matches && e.target.matches('button,a,summary'))) return; e.preventDefault(); b.click(); });
window.SHAKAIN = { get S() { return S; }, load, KAI, fukuL }; V.home();
})();
