/* 画面：はじめ／回（予想→図→考える→きまり→説明→練習）／復習／小5の確認／記録 */
(function (G) {
const SN = G.SN, { md, sp, esc } = SN, app = document.getElementById('app'), ov = document.getElementById('ov');
/* ---------- 保存 ---------- */
let S, bad = false;
const load = () => { let t = null; try { t = localStorage.getItem(SN.KEY); } catch (e) { bad = true; } if (!t) return SN.blank(); let o = null; try { o = SN.fix(JSON.parse(t)); } catch (e) { } if (!o) { try { localStorage.setItem(SN.KEY + '-kowareta', t); } catch (e) { } SN.toast('前の記録が読めませんでした。別の名前で残してあります。'); return SN.blank(); } return o; };
const save = () => { try { localStorage.setItem(SN.KEY, JSON.stringify(S)); bad = false; } catch (e) { bad = true; } if (bad) SN.toast('この機械に記録を残せていません。「記録」から、ファイルに保存してください。'); };
/* べつのタブが記録を書いたとき：記録は読みなおす。いま開いている回の進みは、画面が持っているものを使う（進んだほうの印はのこす） */
G.addEventListener('storage', e => { if (e.key !== SN.KEY) return; const k = V.v === 'kai' ? V.id : V.v === 'ni' ? 'm-' + V.id : '', mine = k && S.kai[k]; S = load(); if (!mine) return; const o = S.kai[k] || {}; for (const x of ['st', 'n']) if (o[x] > mine[x]) mine[x] = o[x]; if (o.fin && !mine.fin) mine.fin = o.fin; S.kai[k] = mine; });
const hm = () => { const d = new Date(SN.now()); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
/* m: s 考える問題／r 練習／f 復習／k 確認／m 短い復習／e 説明 */
const rec = (m, id, q, r, x) => { S.log.push({ d: SN.day(), t: hm(), m, id, ty: q.t || '', q: SN.toi(q), a: String(SN.right(q)), in: r.ins, res: r.res, h: r.hint || 0, k: r.ks || [], ...(r.near ? { y: 1 } : {}), ...(r.skip ? { sk: 1 } : {}), ...x }); };
const used = (t, q) => { const a = S.recent[t] = S.recent[t] || []; a.push(SN.qid(q)); if (a.length > 6) a.shift(); };
const newQ = t => ({ t, s: SN.freshSeed(t, S.recent[t] || []) });
const doneR = (t, r, rev) => SN.review(S, t, r.res === 'hint' && r.hint < 2 ? 'ok' : r.res, rev);
SN.app = { save: () => save(), go: (...a) => go(...a), show: (...a) => show(...a), top: (...a) => top(...a), get views() { return views; }, rec, used, newQ, doneR, hm };
SN.onMini = (q, r) => { rec('m', q.t.slice(2), q, r); save(); };

/* ---------- 部品 ---------- */
let V = { v: 'home' };
const furi = () => document.body.classList.toggle('nofuri', !S.set.furi);
const top = (title, back = 'home') => `<div class="top"><button class="back" data-a="${back}">← ${md('もどる')}</button><h1>${title}</h1><button data-a="furi" aria-pressed="${S.set.furi}">ふりがな</button></div>`;
const show = (h, keep) => { app.innerHTML = h; furi(); SN.hold(); if (!keep) scrollTo(0, 0); };
const $ = s => app.querySelector(s);
const P = (t, w) => `<p class="big">${md(t, w)} ${sp(t)}</p>`;
const go = (v, x = {}) => { if (G.speechSynthesis) speechSynthesis.cancel(); ov.innerHTML = ''; V = { v, ...x }; views[v](); };
const kaiS = id => S.kai[id] = S.kai[id] || { st: 0, at: 0, si: 0, n: 0 };

const obi = () => SN.niseObi();
/* ---------- まず最初にやること（12/28 本人の言った順：九九 → 2 けたの × ÷ → 倍数と約数 → 分数 → 割合 → 小6）。3〜5 は 小5 の一覧（mokuji.js）と同じ回 ---------- */
const NIKU = ['kakezan', 'kake22', 'wari21', 'warizan'], NINA = { warizan: 'わる数が 2 けたの わり算' }, niName = i => NINA[i] || SN.mae[i].name;
const banOf = id => { const [g, n] = id.split('-'); return SN.mokuji[g].flatMap(u => u.k).findIndex(k => k.no === +n) + 1; };
const KUKU = `location.href='${location.protocol === 'file:' ? '九九/index.html' : 'kuku/'}'+location.search`;
const line = (no, name, st, at) => `<button class="kai open" ${at}><i>${no}</i><span>${md(name)}</span><small>${md(st || 'はじめる')}</small></button>`;
const saisho = row => { const by = u => SN.mokuji[5].find(x => x.u === u).k.map((k, i) => row(5, k, i + 1)).join('');
  return `<div class="jun">${[['{九九|くく}', line('', '{九九|くく}を おぼえる・ためす', '', `onclick="${KUKU}"`)],
    ['2 けたの かけ算・わり算', NIKU.map((i, n) => { const s = S.kai['m-' + i]; return line(n + 1, niName(i), s && s.i ? 'とちゅう' : s && s.fin ? '練習まで終わり' : '', `data-a="ni" data-id="${i}"`); }).join('')],
    ['倍数と約数', by('倍数と約数')], ['分数', by('分数')], ['割合', by('割合')], ['小6 の内容', line('', '小6 の一覧を見る', '', 'data-a="grade" data-g="6"')]].map(([h, b], i) => `<section class="unit"><h2><i class="ban">${i + 1}</i>${md(h)}</h2>${b}</section>`).join('')}</div>`; };
const views = {
/* 2 けたの かけ算・わり算：説明 → 10 問。記録は「短い復習」と同じ形（m） */
ni() { const id = V.id, m = SN.mae[id], s = S.kai['m-' + id] = S.kai['m-' + id] || { i: 0, ok: 0 }, t = 'm/' + id; save();
  if (V.end) return show(`${top(md(niName(id)))}<main class="one wrap"><p class="lead">${md('練習が終わりました')}</p>${P(`10 問のうち ${V.end.ok} 問、1 回で合いました。`)}<div class="row"><button class="btn" data-a="home">${md('一覧へ')}</button><button class="btn w" data-a="ni" data-id="${id}">${md('もう 10 問')}</button></div></main>`);
  const x = V.q = V.q || newQ(t), q = SN.make(x.t, x.s); q.diag = q.diag || (() => ({ k: 'keisan', head: 'ちがいます', msg: 'もう一度、計算をたしかめましょう。「やり方」とヒントも使えます。' }));
  show(`${top(md(niName(id)))}<main class="one wrap"><details class="card" ${s.i ? '' : 'open'}><summary>${md('やり方')}</summary>${m.setsu.map(y => `<p>${md(y)}</p>`).join('')}</details><small>${s.i + 1} / 10</small><div id="q"></div></main>`);
  SN.ask($('#q'), q, { next: s.i < 9 ? '次の問題' : '次へ', onDone: r => { rec('m', id, q, r); used(t, q); if (r.res === 'ok') s.ok++; s.i++; if (s.i > 9) { V.end = { ok: s.ok }; s.i = s.ok = 0; s.fin = SN.day(); } save(); }, onNext: () => { V.q = null; views.ni(); } }); },
...SN.shiV,
home() {
  const g = S.set.grade, due = SN.due(S), k5 = S.kkd, rec5 = k5 ? k5.items.filter(x => x.r === 'x').map(x => SN.kakunin[x.i].kai) : [];
  const cont = S.last && SN.kai[S.last] && S.kai[S.last] && !S.kai[S.last].fin ? S.last : null;
  const row = (g, k, n) => { const id = g + '-' + k.no, on = SN.kai[id], s = S.kai[id]; const r = rec5.includes(id) ? 'おすすめ' : ''; return `<button class="kai ${on ? 'open' : ''}" ${on ? `data-a="kai" data-id="${id}"` : 'disabled'}><i>${n || banOf(id)}</i><span>${md(k.name)}</span><small>${on ? md([r, s && s.fin ? '練習まで終わり' : s && s.st ? 'とちゅう' : r ? '' : 'はじめる'].filter(Boolean).join('・')) : md(r ? 'おすすめ・準備中' : '準備中')}</small></button>`; };
  show(`<header class="hero"><div><h1>${md('算数ノート')}</h1><div class="links">${location.search === '?e' ? `<a href="../../rina-home/#sansu">← ${md('もどる')}</a>` : ''}<button data-a="furi" aria-pressed="${S.set.furi}">ふりがな ${S.set.furi ? 'あり' : 'なし'}</button><button data-a="log">${md('記録')}</button></div></div></header>${obi()}<main class="wrap"><div class="now">${SN.hako()}
  ${cont ? `<button data-a="kai" data-id="${cont}"><b>${md('続きから：' + SN.nameOf(cont))}</b></button>` : ''}
  ${due.length ? `<button class="rev" data-a="rev"><b>${md(due.length > 10 ? `復習が ${due.length} 問あります。1 回に 10 問ずつ出ます` : `復習が ${due.length} 問あります`)}</b></button>` : ''}
  ${S.kk ? `<button class="chk" data-a="kaku"><b>${md(`小5 の確認の続き（あと ${S.kk.list.length - S.kk.res.length} 問）`)}</b></button>` : k5 ? '' : `<button class="chk" data-a="kaku0"><b>${md('小5 の確認（20 問）')}<br><small>${md('どの回から始めるとよいかが分かります。受けなくても始められます。')}</small></b></button>`}<button class="chk" onclick="${KUKU}"><b>${md('{九九|くく}・べんりな かけ算（おぼえる）')}</b></button></div>
  <div class="tabs" role="tablist">${[0, 5, 6].map(x => `<button role="tab" aria-selected="${x === g}" data-a="grade" data-g="${x}">${md(x ? '小' + x : 'まず{最初|さいしょ}にやること')}</button>`).join('')}</div>
  ${g ? `<div class="units">${SN.mokuji[g].map(u => `<section class="unit"><h2>${md(u.u)}</h2>${u.k.map(k => row(g, k)).join('')}</section>`).join('')}</div>` : saisho(row)}
  ${k5 ? `<div class="row"><button class="btn w" data-a="kres">${md('小5 の確認の結果')}</button></div>` : ''}</main>`);
},

/* ===== 回 ===== */
kai() {
  const { id } = V, K = SN.kai[id], s = kaiS(id), at = V.at = V.at ?? s.at, last = s.at !== at; S.last = id; s.at = at; s.st = Math.max(s.st, at); save();
  const nm = ['予想', '図', '考える', 'きまり', '説明', '練習'];
  show(`${top(md(SN.nameOf(id)))}<nav class="st" aria-label="回の順番">${nm.map((x, i) => `<button data-a="st" data-i="${i}" ${i > s.st ? 'disabled' : ''} class="${i <= s.st ? 'did' : ''}" ${i === at ? 'aria-current="step"' : ''}>${md(x)}</button>`).join('')}</nav><main class="wrap" id="m"></main>`);
  [yosou, zu, steps, kimari, setsu, renshu][at]($('#m'), K, s, id); if (at !== 2 && at !== 5) $('#m').insertAdjacentHTML('beforeend', `<p class="kik"><button data-a="kikud">${md('分からない')}</button></p>`);
},
rev() { const L = V.list = V.list || SN.due(S).slice(0, 10).map(newQ); V.i = V.i || 0; V.ok = V.ok || 0;
  if (V.i >= L.length) return show(`${top(md('復習'))}<main class="one wrap"><p class="lead">${md('復習が終わりました')}</p>${P(`${L.length} 問のうち ${V.ok} 問、1 回で合いました。`)}<p class="big">${md('まちがえた種類は、あした、数字を変えてまた出ます。合った種類は、少し間をあけて出ます。')}</p>${SN.due(S).length ? `<p class="big">${md(`あと ${SN.due(S).length} 問あります。今つづけても、あしたでもよいです。`)}</p>` : ''}<div class="row">${SN.due(S).length ? `<button class="btn w" data-a="rev">${md('つづける')}</button>` : ''}<button class="btn" data-a="home">${md('一覧へ')}</button></div></main>`);
  const x = L[V.i], q = SN.make(x.t, x.s), id = x.t.split('/')[0];
  show(`${top(md(`復習　${V.i + 1} / ${L.length}`))}<main class="one wrap"><small>${md(SN.nameOf(id))}</small><div id="q"></div></main>`);
  SN.ask($('#q'), q, { kiku: { kai: id, dan: '復習' }, words: SN.kai[id].words, onDone: r => { rec('f', id, q, r); used(x.t, q); doneR(x.t, r, true); if (r.res === 'ok') V.ok++; V.i++; save(); }, onNext: () => views.rev() }); },

/* ===== 小5 の確認 ===== */
kaku0() { show(`${top(md('小5 の確認'))}<main class="one wrap"><p class="lead">${md('20 問で、小5 の内容を確認します')}</p><p class="big">${md('点数をつけるためのものではありません。どの回をやるとよいかを見つけるためのものです。')}</p><ul class="big"><li>${md('紙とえんぴつを使ってよいです。')}</li><li>${md('時間は決まっていません。とちゅうでやめても、続きからできます。')}</li><li>${md('習っていない問題や、分からない問題は、そのボタンをおしてください。')}</li></ul><div class="row"><button class="btn" data-a="kstart">${md('始める')}</button></div></main>`); },
kaku() { const K = S.kk; if (!K) return go('home'); const i = K.res.length;
  if (i >= K.list.length) return kend(); const x = K.list[i], t = 'k5/' + x.i, q = SN.make(t, x.s);
  show(`${top(md('小5 の確認'))}<main class="one wrap"><small>${md(i < 20 ? `${i + 1} / 20 問` : `もう少し確かめます（あと ${K.list.length - i} 問）`)}</small><div id="q"></div></main>`);
  SN.ask($('#q'), q, { quiet: 1, onDone: r => { if (S.kk !== K && S.kk && S.kk.res.length !== i) return go('kaku'); const k = S.kk; k.res.push(r.skip ? 's' : r.res === 'ok' ? 'o' : 'x'); rec('k', SN.kakunin[x.i].kai, q, r); if (!r.skip && r.res !== 'ok' && i < 20) k.list.push({ i: x.i, s: SN.freshSeed(t, [SN.qid(q)]) }); save(); go('kaku'); } }); },
kres() { const R = S.kkd, by = f => R.items.filter(f), li = xs => xs.map(x => { const k = SN.kakunin[x.i], on = SN.kai[k.kai]; return `<button class="kai ${on ? 'open' : ''}" ${on ? `data-a="kai" data-id="${k.kai}"` : 'disabled'}><i>${banOf(k.kai)}</i><span>${md(SN.nameOf(k.kai))}</span><small>${md(x.r === 'm' ? '2 回目で合った' : on ? 'はじめる' : '準備中')}</small></button>`; }).join('');
  const X = by(x => x.r === 'x'), M = by(x => x.r === 'm'), O = by(x => x.r === 'o');
  show(`${top(md('小5 の確認の結果'))}<main class="one wrap"><p class="lead">${md(X.length ? `おすすめは ${X.length} 回分です` : '小5 の内容は、だいじょうぶです')}</p><p><small>${md(`${R.d} に確認`)}</small></p>${X.length ? `<p class="big">${md('先にこの回をやると、小6 の内容が分かりやすくなります。')}</p>${li(X)}` : `<p class="big">${md('小6 から始めて、だいじょうぶです。')}</p>`}${M.length ? `<div class="card"><h2>${md('計算ミスかもしれない所')}</h2>${li(M)}</div>` : ''}${O.length ? `<div class="card"><h2>${md('合っていた所')}</h2><p>${O.map(x => md(SN.kakunin[x.i].name)).join('、')}</p></div>` : ''}<div class="row"><button class="btn" data-a="home">${md('一覧へ')}</button><button class="btn w" data-a="kstart">${md('もう一度確認する')}</button></div></main>`); },

/* ===== 記録 ===== */
log() { const d = V.d = V.d || SN.day(), L = S.log.filter(x => x.d === d), days = [...new Set(S.log.map(x => x.d).concat(S.q.map(x => x.d), SN.day()))].sort(), i = days.indexOf(d), sum = summary(d);
  const nm = { s: '考える問題', r: '練習', f: '復習', k: '確認', m: '短い復習', n: '返事のあとの問題' }, miss = L.filter(x => 'srfkmn'.includes(x.m) && x.res === 'ng');
  show(`${top(md('記録'))}<main class="one wrap"><div class="dn"><button class="zb" data-a="day" data-d="${days[i - 1] || ''}" ${i > 0 ? '' : 'disabled'} aria-label="前の日">‹</button><b>${jd(d)}</b><button class="zb" data-a="day" data-d="${days[i + 1] || ''}" ${i < days.length - 1 ? '' : 'disabled'} aria-label="次の日">›</button></div>
  ${SN.shiLog(d)}${L.length ? `<p style="text-align:center"><small>${L[0].t} 〜 ${L.at(-1).t}</small></p><div class="nums"><div>${md('問題')}<b>${sum.n}</b></div><div>${md('1 回で正解')}<b>${sum.ok}</b></div><div>${md('ヒントで正解')}<b>${sum.hint}</b></div><div>${md('まちがえた')}<b>${sum.ng}</b></div></div>
  <p>${sum.kai.map(k => `${k.g ? `${k.g} ${k.no}　` : ''}${md(k.name)}：${md(k.t)}`).join('<br>')}</p>
  ${sum.ask ? `<div class="ask1"><small>${md('大人の方へ：聞いてみる質問')}</small><p>${md(sum.ask.q)}</p><details><summary>${md('答えの例を見る')}</summary>${md(sum.ask.a)}</details></div>` : ''}
  ${L.some(x => x.m === 'e') ? `<div class="card"><h2>${md('自分で説明する')}</h2>${L.filter(x => x.m === 'e').map(x => `<p>${md(x.q)}<br><b>${md(x.a)}</b></p>`).join('')}</div>` : ''}
  <div class="card"><h2>${md('まちがえた問題')}</h2>${miss.length ? miss.map(x => `<div class="miss"><small>${x.t}　${md(nm[x.m])}　${md(nameX(x))}</small><br>${md(x.q)}<dl><dt>${md('入れた答え')}</dt><dd>${x.sk ? md('習っていない・分からない') : x.in.map(y => md(y)).join('　→　')}</dd><dt>${md('正しい答え')}</dt><dd><b>${md(x.a)}</b></dd></dl></div>`).join('') : `<p>${md('ありません。')}</p>`}</div>` : S.q.some(x => x.d === d) ? '' : `<p class="big" style="text-align:center">${md('この日の記録は、まだありません。')}</p>`}
  <div class="row">${L.length ? `<button class="btn" data-a="copy">${md('この日のまとめをコピー')}</button>` : ''}<button class="btn w" data-a="csv">${md('全部の記録を表に出す（CSV）')}</button></div>
  <details class="card"><summary>${md('控えを保存する・読みこむ')}</summary><p>${md('この機械が使えなくなったときのために、記録を 1 つのファイルに残せます。読みこむと、今の記録と置きかえます。')}</p><div class="row"><button class="btn w" data-a="bk">${md('控えを保存')}</button><button class="btn w" data-a="rd">${md('控えを読みこむ')}</button></div><input type="file" id="fi" accept=".json,application/json" hidden></details><p id="msg" role="status"></p></main>`);
},
};
const jd = d => { const x = new Date(d + 'T12:00'); return `${x.getFullYear()}年${x.getMonth() + 1}月${x.getDate()}日（${'日月火水木金土'[x.getDay()]}）`; };
const nameX = x => x.m === 'm' ? SN.mae[x.id] ? SN.mae[x.id].name : '' : SN.nameOf(x.id);
/* その日のまとめ。聞いてみる質問は、まちがえた種類のある回から先にえらぶ */
const summary = SN.summary = (d, st = S) => { const L = st.log.filter(x => x.d === d), Q = L.filter(x => 'srfkmn'.includes(x.m)), c = r => Q.filter(x => x.res === r).length, ids = [...new Set(L.filter(x => 'srfe'.includes(x.m)).map(x => x.id))];
  const kai = ids.map(id => { const q = Q.filter(x => x.id === id && x.m !== 'k' && x.m !== 'm'), f = m => q.filter(x => x.m === m).length, g = id.split('-')[0]; return { g: '小' + g, no: banOf(id), name: SN.nameOf(id), t: [f('s') && `考える問題 ${f('s')} 問`, f('r') && `練習 ${f('r')} 問`, f('f') && `復習 ${f('f')} 問`].filter(Boolean).join('、') || '説明' }; });
  const k = Q.filter(x => x.m === 'k').length; if (k) kai.push({ g: '', no: '', name: '小5 の確認', t: `${k} 問` });
  let ask = null; const ng = Q.filter(x => 'rf'.includes(x.m) && x.res === 'ng' && SN.kai[x.id]);
  if (ng.length) { const n = {}; ng.forEach(x => n[x.ty] = (n[x.ty] || 0) + 1); const [id, ty] = Object.keys(n).sort((a, b) => n[b] - n[a])[0].split('/'); ask = SN.kai[id].kiku.find(z => z.t.includes(ty)); }
  if (!ask) { const id = ids.filter(i => SN.kai[i]).at(-1); if (id) { const z = SN.kai[id].kiku; ask = z[+d.slice(-2) % z.length]; } }
  return { n: Q.length, ok: c('ok'), hint: c('hint'), ng: c('ng'), kai, ask, miss: Q.filter(x => x.res === 'ng') }; };

/* ---------- 回の 6 つの段 ---------- */
const nx = (l, a = 'nx', x = '') => `<button class="btn" data-a="${a}" ${x}>${md(l)}</button>`;
function yosou(m, K, s) { const y = K.yosou, c = s.yo; m.innerHTML = `<div class="one"><p class="lead">${md('計算する前に、予想しましょう')}</p>${P(y.text, K.words)}<div class="opts">${y.opts.map((o, i) => `<button data-a="yo" data-i="${i}" aria-pressed="${c === i}">${md(o)}</button>`).join('')}</div><div id="n">${c == null ? '' : yn()}</div></div>`; }
const yn = () => `<p class="note">${md('予想をのこしました。合っているかは、図と計算で確かめます。')}</p><div class="row">${nx('図で見る')}</div>`;
function zu(m, K, s) { m.innerHTML = `<div class="two"><div id="z"></div><div>${P(K.zu.text, K.words)}<div id="n"><div class="row"><button class="btn w" data-a="nx">${md('分からないので、先に進む')}</button></div></div></div></div>`;
  SN.zu(m.querySelector('#z'), K.zu.fig, () => { m.querySelector('#n').innerHTML = `<p class="note">${md(K.zu.ato)} ${sp(K.zu.ato)}</p><div class="row">${nx('考える')}</div>`; }); }
/* 図は「考える」のあいだ、横に出したまま。目標の形にしておく */
const lessonFig = (h, K, si = 1) => { const f = K.zu.fig, z = SN.zu(h, { ...f, goal: null, hide: f.hide, ...(f.f === 'rods' ? { goal: 10 } : {}) }); if (f.f === 'rods') z.set({ n: 10 }); if (f.f === 'bars') z.set({ n: f.goal }); if (f.f === 'penki') z.set({ k: f.a && f.c }); if (f.f === 'issho' && si) z.set({ m: SN.red([f.y[1], f.y[0]]), op: ` ÷ ${f.y[0]} × ${f.y[1]}` }); if (f.f === 'sets') z.set({ s: 2, o: 3, free: 1 }); if (f.f === 'koma' || f.f === 'nisen') z.set({ i: f.goal }); return z; };
function steps(m, K, s, id) { if (s.si >= K.steps.length) s.si = 0; const q = { ...K.steps[s.si], t: '' };
  m.innerHTML = `<small>${md(`考える ${s.si + 1} / ${K.steps.length}`)}</small><div class="${q.nofig ? 'one' : 'two'}"><div id="z"></div><div id="q"></div></div>`;
  const own = q.fig && !SN.isHs(q), z = q.nofig ? null : own ? SN.zu(m.querySelector('#z'), q.fig) : lessonFig(m.querySelector('#z'), K, s.si);
  if (z && !own && s.si > 0) z.set({ show: true }); if (z && q.fig2 && q.fig2 !== 'none') z.set(q.fig2);
  SN.ask(m.querySelector('#q'), q, { kiku: { kai: id, dan: '考える' }, fig: z, words: K.words, prev: s.w, next: s.si + 1 < K.steps.length ? '次へ' : 'きまりにする', onWrong: w => { s.w = w; save(); },
    onDone: r => { delete s.w; rec('s', id, q, r); s.si++; if (s.si >= K.steps.length) s.st = Math.max(s.st, 3); if (z && q.reveal) z.set({ show: true }); save(); }, onNext: () => { if (s.si >= K.steps.length) { s.si = 0; go('kai', { id, at: 3 }); } else views.kai(); } }); }
const kimH = (K, w) => { const k = K.kimari; return `<div class="kim"><h2>${md(k.title)} ${sp(k.title + '。' + k.lines.join(''))}</h2><ol>${k.lines.map(l => `<li>${md(l, w)}</li>`).join('')}</ol>${k.ex ? `<div class="ex">${md(k.ex)}</div>` : ''}${k.hissan ? hsDone(...k.hissan) : ''}${k.zu ? `<div class="zu">${k.zu}</div>` : ''}${k.memo ? `<p class="note">${md(k.memo)}</p>` : ''}</div>`; };
/* できあがった筆算（動かない見本） */
const hsDone = (A, B) => { const h = SN.hissan(A, B), bl = h.b.ds.length, off = bl + 1; let o = ''; const c = (r, k, t, cl = '') => o += `<span class="${cl}" style="grid-row:${r + 1};grid-column:${k + 1}">${t}</span>`, old = '<i class="dt old"></i>', nw = '<i class="dt mv"></i>';
  h.b.ds.forEach((d, i) => c(1, i, d + (i === h.b.dot - 1 ? old : ''))); c(1, bl, '<svg viewBox="0 0 16 46" preserveAspectRatio="none"><path d="M3 0Q16 23 3 46" fill="none" stroke="#22304A" stroke-width="2.5"/></svg>', 'cv'); for (let i = 0; i < h.shown; i++) c(1, off + i, h.ds[i] + (i === h.a.dot - 1 ? old : '') + (i === h.dot - 1 ? nw : ''), 'top0');
  for (const g of h.g) if (g.cells) for (const x of g.cells) c(x.r, off + x.c, x.v + (x.r === 0 && x.c === h.dot - 1 && h.last >= h.dot ? nw : '')); for (const g of h.g) if (g.k === 'p') for (const x of g.cells) c(x.r + 1, off + x.c, '', 'ln'); return `<div class="tw" style="--cell:34px"><div class="hg" style="grid-template-columns:repeat(${bl},var(--cell)) 16px repeat(${h.ds.length},var(--cell))">${o}</div></div>`; };
function kimari(m, K, s) { const y = K.yosou; m.innerHTML = `<div class="one">${kimH(K, K.words)}<div class="card"><h2>${md('はじめの予想とくらべましょう')}</h2><p>${md('あなたの予想')}：<b>${s.yo == null ? md('なし') : md(y.opts[s.yo])}</b></p><p>${md(y.ato)} ${sp(y.ato)}</p></div><div class="row">${nx('自分の言葉で説明する')}</div></div>`; }
function setsu(m, K, s, id) { const e = K.setsumei; m.innerHTML = `<div class="two"><div id="z"></div><div><p class="lead">${md('紙に書くか、声に出して説明しましょう')}</p>${P(e.q, K.words)}<div id="n"><div class="row"><button class="btn" data-a="ex">${md('説明した。例を見る')}</button></div></div></div></div>`; lessonFig(m.querySelector('#z'), K).set({ show: true }); }
const exH = K => { const e = K.setsumei; return `<div class="note"><b>${md('説明の例')}</b> ${sp(e.ex)}<br>${md(e.ex)}</div><p class="big">${md('自分の説明とくらべましょう。')}</p><ul class="big">${e.pts.map(p => `<li>${md(p)}</li>`).join('')}</ul><p>${md('どうでしたか。')}</p><div class="opts">${['言えた', '少し言えた', 'もう一度考えたい'].map(x => `<button data-a="self" data-x="${x}">${md(x)}</button>`).join('')}</div>`; };
function renshu(m, K, s, id) {
  if (!s.pr) { s.pr = { l: K.renshu.map(t => newQ(id + '/' + t)), i: 0, r: [], again: [] }; for (let i = 1; i < s.pr.l.length; i++) { const x = s.pr.l[i], seen = s.pr.l.slice(0, i).filter(y => y.t === x.t).map(y => SN.qid(SN.make(y.t, y.s))); if (seen.includes(SN.qid(SN.make(x.t, x.s)))) x.s = SN.freshSeed(x.t, seen); } save(); }
  const p = s.pr;
  if (p.i >= p.l.length) { const ok = p.r.filter(x => x === 'ok').length, T = [...new Set(p.l.filter((_, i) => p.r[i] === 'ng').map(x => x.t))]; m.innerHTML = `<div class="one"><p class="lead">${md('練習が終わりました')}</p>${P(`${p.l.length} 問のうち ${ok} 問、1 回で合いました。`)}${T.length ? `<p class="big">${md('次の種類は、あした、数字を変えて復習に出ます。')}</p><ul class="big">${T.map(t => `<li>${md(SN.typeOf(t).name)}</li>`).join('')}</ul>` : ''}<div class="row"><button class="btn" data-a="home">${md('一覧へ')}</button><button class="btn w" data-a="again">${md('数字を変えて、もう一度練習')}</button></div></div>`; return; }
  const x = p.l[p.i], q = SN.make(x.t, x.s);
  m.innerHTML = `<div class="one"><div class="row" style="margin:0;justify-content:space-between"><small>${md(`練習 ${p.i + 1} / ${p.l.length}`)}</small><button data-a="kim" style="color:var(--blue);font-weight:700;font-size:16px">${md('きまりを見る')}</button></div><div id="q"></div></div>`;
  SN.ask(m.querySelector('#q'), q, { kiku: { kai: id, dan: '練習' }, words: K.words, prev: p.w, next: p.i + 1 < p.l.length ? '次の問題' : '次へ', onWrong: w => { p.w = w; save(); },
    onDone: r => { delete p.w; p.r[p.i] = r.res; rec('r', id, q, r); used(x.t, q); doneR(x.t, r, false); if (r.res === 'ng' && p.again.length < 2 && !p.again.includes(x.t)) { p.again.push(x.t); p.l.push(newQ(x.t)); } p.i++; if (p.i >= p.l.length) { s.fin = SN.day(); s.n++; } save(); }, onNext: () => views.kai() }); }

/* ---------- 小5 の確認のしめ ---------- */
function kend() { const K = S.kk, items = SN.kakunin.map((_, i) => { const at = K.list.map((x, j) => x.i === i ? K.res[j] : null).filter(Boolean); return { i, r: at[0] === 'o' ? 'o' : at[1] === 'o' ? 'm' : 'x' }; }); S.kkd = { d: SN.day(), items }; S.kk = null; save(); go('kres'); }

/* ---------- ファイル ---------- */
const file = (name, text, type) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
const MODE = { s: '考える問題', r: '練習', f: '復習', k: '小5の確認', m: '短い復習', e: '説明', n: '返事のあとの問題' }, RES = { ok: '1回で正解', hint: 'ヒントで正解', ng: 'まちがえた' };
const KIND = { keisan: '計算ミス', shiki: '考え方・式', yaku: '約分わすれ' };
SN.csv = (st = S) => '\uFEFF' + [['日づけ', '時刻', '学年', '回', '回の名前', '場面', '問題の種類', '問題', '入れた答え', '正しい答え', '結果', '見たヒント', 'まちがい方']].concat(st.log.map(x => { const [g, n] = x.m === 'm' ? ['', ''] : [x.id.split('-')[0], banOf(x.id)], ty = x.ty && SN.typeOf(x.ty); return [x.d, x.t, g && '小' + g, n, nameX(x), MODE[x.m], ty ? ty.name : '', x.q, x.sk ? '習っていない・分からない' : (x.in || []).join(' → '), x.a, RES[x.res] || '', x.h || '', (x.k || []).map(k => KIND[k] || (k.startsWith('mae:') ? '前の内容：' + (SN.mae[k.slice(4)] || {}).name : k)).join('、')]; }), SN.shiCsv(st).map(({ x, h, s }) => { const g = x.kai.split('-')[0], n = banOf(x.kai); return [x.d, x.t, '小' + g, n, SN.nameOf(x.kai), '質問（' + x.dan + '）', x.kind, x.q, (x.in || []).join(' → '), x.a, s, '', (x.sos ? '★ ' : '') + '質問：' + x.text + (h ? '　返事：' + [h.ok, h.tsu, h.rei, h.mat].join(' ') : '')]; })).map(r => r.map(c => '"' + SN.plain(c).replace(/"/g, '""') + '"').join(',')).join('\r\n');
SN.copyText = (d, st = S) => { const s = summary(d, st); return [`算数ノート ${jd(d)}`, `問題 ${s.n} 問（1 回で正解 ${s.ok}、ヒントで正解 ${s.hint}、まちがえた ${s.ng}）`, ...s.kai.map(k => `・${k.g ? `${k.g} ${k.no} ` : ''}${k.name}：${k.t}`), ...(s.miss.length ? ['', 'まちがえた問題'] : []), ...s.miss.map(x => `・${x.q}　答え ${x.a}（入れた答え ${x.sk ? '分からない' : x.in.join(' → ')}）`), ...(SN.shiText(d, st).length ? ['', '質問', ...SN.shiText(d, st)] : []), ...(s.ask ? ['', `聞いてみる質問：${s.ask.q}`, `答えの例：${s.ask.a}`] : [])].map(SN.plain).join('\n'); };
const tell = t => { const e = $('#msg'); if (e) e.innerHTML = md(t); };

/* ---------- ボタン ---------- */
const A = {
  ...SN.shiA,
  home: () => go('home'), log: () => go('log'), rev: () => go('rev'), kaku: () => go('kaku'), kaku0: () => go('kaku0'), kres: () => go('kres'),
  kai: b => { S = load(); const s = kaiS(b.dataset.id); go('kai', { id: b.dataset.id, at: s.at }); },
  ni: b => go('ni', { id: b.dataset.id }),
  grade: b => { S.set.grade = +b.dataset.g; save(); views.home(); const t = $('.tabs [aria-selected=true]'); if (t) t.focus({ preventScroll: true }); },
  furi: b => { S.set.furi = !S.set.furi; save(); furi(); app.querySelectorAll('[data-a=furi]').forEach(x => { x.setAttribute('aria-pressed', S.set.furi); if (/[ありなし]{2}$/.test(x.textContent)) x.textContent = 'ふりがな ' + (S.set.furi ? 'あり' : 'なし'); }); },
  st: b => go('kai', { id: V.id, at: +b.dataset.i }), nx: () => go('kai', { id: V.id, at: V.at + 1 }),
  yo: b => { const s = kaiS(V.id); s.yo = +b.dataset.i; save(); app.querySelectorAll('[data-a=yo]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#n').innerHTML = yn(); },
  ex: () => { $('#n').innerHTML = exH(SN.kai[V.id]); SN.hold(); },
  self: b => { const e = SN.kai[V.id].setsumei; if (V.self) return; V.self = 1; S.log.push({ d: SN.day(), t: hm(), m: 'e', id: V.id, ty: '', q: e.q, a: b.dataset.x, in: [], res: '' }); save(); go('kai', { id: V.id, at: 5 }); },
  again: () => { const s = kaiS(V.id); delete s.pr; save(); views.kai(); },
  kim: () => { ov.innerHTML = `<div class="ov"><div role="dialog" aria-modal="true" aria-label="きまり">${kimH(SN.kai[V.id])}<div class="row"><button class="btn" data-a="x">${md('閉じる')}</button></div></div></div>`; },
  term: b => { const w = b.dataset.w, i = SN.imi(w, b.dataset.kai); ov.innerHTML = `<div class="ov"><div role="dialog" aria-modal="true" aria-label="言葉の説明"><p class="lead">${md(w)} ${sp(w + '。' + i)}</p><p class="big">${md(i)}</p><div class="row"><button class="btn" data-a="x">${md('閉じる')}</button></div></div></div>`; },
  x: () => { ov.innerHTML = ''; }, say: b => SN.say(b.dataset.t),
  kstart: () => { S.kk = { list: SN.kakunin.map((_, i) => ({ i, s: SN.freshSeed('k5/' + i, []) })), res: [] }; save(); go('kaku'); },
  day: b => { if (b.dataset.d) go('log', { d: b.dataset.d }); },
  copy: async () => { const t = SN.copyText(V.d); try { await navigator.clipboard.writeText(t); tell('コピーしました。'); } catch (e) { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); tell(ok ? 'コピーしました。' : 'コピーできませんでした。'); } },
  csv: () => { file(`算数ノート_記録_${SN.day()}.csv`, SN.csv(), 'text/csv'); tell('表のファイルを保存しました。'); },
  bk: () => { file(`算数ノート_控え_${SN.day()}.json`, JSON.stringify({ ...S, tsu: null }), 'application/json'); tell('控えを保存しました。'); },
  rd: () => { const f = $('#fi'); f.value = ''; f.onchange = async () => { let o = null; try { o = SN.fix(JSON.parse(await f.files[0].text())); } catch (e) { } if (!o) return tell('このファイルは、算数ノートの控えではないようです。今の記録はそのままです。'); V.rd = o; $('#msg').innerHTML = `${md(`控えには ${o.log.length} 件の記録があります。今の記録（${S.log.length} 件）と置きかえますか。`)}<span class="row"><button class="btn" data-a="rdok">${md('置きかえる')}</button><button class="btn w" data-a="log">${md('やめる')}</button></span>`; }; f.click(); },
  rdok: () => { if (!V.rd) return; try { localStorage.setItem(SN.KEY + '-mae', JSON.stringify(S)); } catch (e) { } V.rd.tsu = S.tsu; S = V.rd; save(); go('log'); tell('置きかえました。'); },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled && A[b.dataset.a]) A[b.dataset.a](b); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') ov.innerHTML = ''; });
SN.state = () => S; SN.view = () => V; S = load(); SN.go = go; go('home');
})(typeof globalThis !== 'undefined' ? globalThis : window);
