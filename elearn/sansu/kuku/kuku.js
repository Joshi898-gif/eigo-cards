/* 九九ノート。記録は localStorage の kuku-v1 だけ。声はボタンを押したときだけ */
(() => { 'use strict';
const YOMI = ['いんいち いんに いんさん いんし いんご いんろく いんしち いんはち いんく', 'にいち ににん にさん にし にご にろく にしち にはち にく', 'さんいち さんに さざん さんし さんご さぶろく さんしち さんぱ さんく', 'しいち しに しさん しし しご しろく ししち しは しく', 'ごいち ごに ごさん ごし ごご ごろく ごしち ごは ごっく', 'ろくいち ろくに ろくさん ろくし ろくご ろくろく ろくしち ろくは ろっく', 'しちいち しちに しちさん しちし しちご しちろく しちしち しちは しちく', 'はちいち はちに はちさん はちし はちご はちろく はちしち はっぱ はっく', 'くいち くに くさん くし くご くろく くしち くは くく'].map(s => s.split(' '));
const KZ = ['', 'いち', 'に', 'さん', 'し', 'ご', 'ろく', 'しち', 'はち', 'く'];
/* 40 台・70 台は「よんじゅう」「ななじゅう」（12/28 本人「ごはよんじゅう、他もなおして」）。学校では「しじゅう」「しちじゅう」と習うことが多い。もどすなら JU を消して KZ を使う */
const JU = { 4: 'よん', 7: 'なな' };
const kazu = n => (n > 9 ? (n > 19 ? JU[n / 10 | 0] || KZ[n / 10 | 0] : '') + 'じゅう' : '') + KZ[n % 10];
const yomi = (a, b) => [YOMI[a - 1][b - 1] + (a * b < 10 ? 'が' : ''), kazu(a * b)];
/* 2 けたの読み（2027/1/2 本人「ふりがな。11 のにじょうは。すべてにふって」）。同じ数どうしは「じゅういちの にじょうは」、ほかは「じゅうご かける には」 */
const SU = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう'], HY = { 1: 'ひゃく', 3: 'さんびゃく', 6: 'ろっぴゃく', 8: 'はっぴゃく' };
const suu = n => { const h = n / 100 | 0, t = (n % 100) / 10 | 0; return (h ? HY[h] || SU[h] + 'ひゃく' : '') + (t ? (t > 1 ? SU[t] : '') + 'じゅう' : '') + SU[n % 10]; };
/* 問題の読みと、答えの読み */
const yomu = (a, b) => a < 10 ? [yomi(a, b)[0], yomi(a, b)[1]] : [a === b ? `${suu(a)}の にじょうは` : `${suu(a)} かける ${suu(b)}は`, suu(a * b)];
const yf = (a, b) => `<span class="yf">${yomu(a, b)[0]} <b>${yomu(a, b)[1]}</b></span>`;
/* 式。2 けたの同じ数どうしは、下に (11²) を付ける（2027/1/2 本人） */
const sk = (a, b) => a > 9 && a === b ? `<span class="jo">${a} × ${b}<small>(${a}<sup>2</sup>)</small></span>` : `${a} × ${b}`;
const JUN = [1, 2, 3, 4, 5, 6, 7, 8, 9], AIDA = [0, 1, 2, 4, 7, 14, 30], KEY = 'kuku-v1';
const $ = s => document.querySelector(s), app = $('#app'), r = (k, y) => `<ruby>${k}<rt>${y}</rt></ruby>`;
const DAN = r('段', 'だん'), MON = r('問', 'もん'), OBO = r('覚', 'おぼ'), KOTAE = r('答', 'こた') + 'え';
/* 2 けた：覚えると べんりなものだけ。[名前, ひとこと, 組] */
const NI = { g1: [`${r('同', 'おな')}じ ${r('数', 'かず')}どうし`, `${r('正方形', 'せいほうけい')}の ${r('面積', 'めんせき')}で、よく ${r('出', 'で')}ます。${r('同', 'おな')}じ ${r('数', 'かず')}を 2 つ かけることを、「2 ${r('乗', 'じょう')}」と いいます。`, '11x11 12x12 13x13 14x14 15x15 16x16 17x17 18x18 19x19 25x25'],
  g3: [`15 の${DAN}`, `15 ${r('分', 'ふん')}が 4 つで 60 ${r('分', 'ぷん')}です。`, '15x2 15x3 15x4 15x5 15x6 15x8'],
  g4: ['25 と 75', '25 × 4 ＝ 100 を もとに します。', '25x2 25x3 25x4 25x6 25x8 25x12 75x2 75x4'] }; // 12 の段と約分で使う数は、本人（12/28）「いらない」で外した
const G = Object.keys(NI), nl = g => NI[g][2].split(' '), KUKUL = KZ.slice(1).flatMap((_, a) => KZ.slice(1).map((_, b) => (a + 1) + 'x' + (b + 1))), NIL = G.flatMap(nl), ALL = [...KUKUL, ...NIL];
const ab = k => k.split('x').map(Number);
/* 2 けたの思い出し方 */
const KOTU = { '15x4': '30 × 2', '15x6': '30 × 3', '15x8': '30 × 4', '25x4': '50 × 2', '25x6': '100 ＋ 50', '25x8': '100 × 2', '25x12': '100 × 3', '75x4': '150 × 2', '19x19': '380 − 19', '25x25': '500 ＋ 125' };
const kotu = (a, b) => KOTU[a + 'x' + b] || (b > 10 ? `${a * 10} ＋ ${a * (b - 10)}` : `${(a - a % 10) * b} ＋ ${a % 10 * b}`);
/* 計算のわけ。考え方は 4 つ：引く（19 は 20 より 1 小さい）、組にする、25 が 4 つで 100、分けてたす */
const ko = n => n < 10 ? `${n} つ` : `${n} こ`, HIKU = `${r('引', 'ひ')}き`, KUMI = r('組', 'くみ');
const wake = (a, b) => { const n = a * b, owari = `${kotu(a, b)} ＝ ${n}`;
  if (a === 19 && b === 19) return [`19 が 20 こなら、19 × 20 ＝ 380`, `ほしいのは 19 こです。1 こ ${r('多', 'おお')}いので、19 を 1 ${r('回', 'かい')} ${HIKU}ます。`, owari];
  if (a === 25 && b % 4 === 0 && b > 4) return ['25 × 4 ＝ 100 を 使います。'.replace('使', r('使', 'つか')), `${ko(b)}は、4 つの ${KUMI}が ${b / 4} つです。`, owari];
  if (a === 25 && b === 6) return ['25 が 4 つで、25 × 4 ＝ 100', 'あと 2 つで、25 × 2 ＝ 50', owari];
  if (/^\d+ × \d+$/.test(kotu(a, b))) return [`${a} を 2 つずつ ${KUMI}に します。${a} ＋ ${a} ＝ ${2 * a}`, `${ko(b)}は、2 つの ${KUMI}が ${b / 2} つです。`, owari];
  const [p, q] = b > 10 ? [b - b % 10, b % 10] : [a - a % 10, a % 10], w = `を、${p} と ${q} に ${r('分', 'わ')}けます。`;
  return b > 10 ? [`かける ${b} ${w}`, `${a} が ${p} こで、${a} × ${p} ＝ ${a * p}`, `${a} が あと ${ko(q)}で、${a} × ${q} ＝ ${a * q}`, `たします。${owari}`] : [`${a} ${w}`, `${p} が ${ko(b)}で、${p} × ${b} ＝ ${p * b}`, `${q} が ${ko(b)}で、${q} × ${b} ＝ ${q * b}`, `たします。${owari}`]; };
const wl = (a, b) => `<ol class="wk">${wake(a, b).map(x => `<li>${x}</li>`).join('')}</ol>`;
const hi = (n = 0) => { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const load = () => { const o = {}; try { const x = JSON.parse(localStorage.getItem(KEY)); for (const k of ALL) { const c = x && x.f && x.f[k]; if (c && Number.isInteger(c.lv) && c.lv >= 0 && c.lv < 7 && /^\d{4}-\d\d-\d\d$/.test(c.due)) o[k] = { lv: c.lv, due: c.due, ok: +c.ok || 0, ng: +c.ng || 0 }; } } catch { } return o; };
/* 終わった回の結果：k＝ran・o（おさらい）・段の数、n＝問題、g＝1 回でできた数、s＝秒。新しい 100 回分 */
const loadR = () => { try { const x = JSON.parse(localStorage.getItem(KEY)); return (Array.isArray(x.r) ? x.r : []).filter(c => c && /^\d{4}-\d\d-\d\d$/.test(c.d) && /^(ran2?|o|g?[1-9])$/.test(c.k) && [c.n, c.g, c.s].every(Number.isInteger) && c.n > 0 && c.g >= 0 && c.g <= c.n && c.s >= 0); } catch { return []; } };
const nokosu = (f, r) => { try { localStorage.setItem(KEY, JSON.stringify({ f, r })); } catch { } };
const ritu = c => Math.round(c.g / c.n * 100) + ' %', jikan = s => (s > 59 ? (s / 60 | 0) + ' 分 ' : '') + s % 60 + ' 秒';
let F = load();
/* 合っていた：出す日が来ていたときだけ 1 つ進む（同じ日に何回やっても進まない）。まちがい・わからない：次の日にまた出す */
const kiroku = (k, good) => { F = load(); const c = F[k] || { lv: 0, due: hi(), ok: 0, ng: 0 }; if (good) { c.ok++; if (c.due <= hi()) { c.lv = Math.min(6, c.lv + 1); c.due = hi(AIDA[c.lv]); } } else { c.ng++; c.lv = 0; c.due = hi(1); } F[k] = c; nokosu(F, loadR()); };
const iro = k => F[k] ? F[k].lv > 1 ? 'k' : 'm' : '', maze = l => { l = [...l]; for (let i = l.length; i > 1;) { const j = Math.random() * i-- | 0; [l[i], l[j]] = [l[j], l[i]]; } return l; };
const due = () => Object.keys(F).filter(k => F[k].due <= hi()).sort((x, y) => F[x].due < F[y].due ? -1 : 1);
/* l：[[a, b]…] を続けて読む。唱え方は切らずに「ニイチガニ」と渡す */
const say = (l, el, each = () => {}) => { const s = window.speechSynthesis, v = s ? s.getVoices() : [], j = v.find(x => /^ja/i.test(x.lang)); if (!s || v.length && !j) { if (el) el.textContent = 'この きかいには、日本語の 声が ありません。'; return false; } s.cancel();
  l.forEach(([a, b], i) => { const u = new SpeechSynthesisUtterance(a > 9 ? (a === b ? `${a} の にじょうは ${a * b}` : `${a} かける ${b} は ${a * b}`) : yomi(a, b).join('').replace(/[ぁ-ん]/g, c => String.fromCharCode(c.charCodeAt(0) + 96))); u.lang = 'ja-JP'; if (j) u.voice = j; u.rate = .9; u.onstart = () => each(i); u.onend = () => { if (i === l.length - 1) each(-1); }; u.onerror = () => each(-1); s.speak(u); }); return true; };
/* 段を通して聞く。読んでいる行に色が付く。もう 1 度おすと止まる */
const TOSU = `${r('通', 'とお')}して ${r('聞', 'き')}く`;
const tosu = t => { const on = i => document.querySelectorAll('#l .ln').forEach((e, n) => e.classList.toggle('ima', n === i)), owari = () => { t.dataset.on = ''; t.innerHTML = TOSU; on(-1); };
  if (t.dataset.on) { speechSynthesis.cancel(); return owari(); }
  if (say([...document.querySelectorAll('#l .ln')].map(e => ab(e.dataset.k)), $('#koe'), i => { if (!t.isConnected || !t.dataset.on) return; i < 0 ? owari() : on(i); })) { t.dataset.on = '1'; t.innerHTML = 'とめる'; } };
const SP = (a, b) => `<button class="sp" data-say="${a}x${b}" aria-label="声を聞く"><svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>`;
const yo = (a, b) => { if (a > 9) return `<b class="ko">${kotu(a, b)}</b>`; const y = yomi(a, b); return `${y[0]}<b>${y[1]}</b>`; };
/* 行の読み。2 けたは、おすと計算のわけが出る */
const yl = (a, b) => a > 9 ? `<button class="why" data-wake="${a}x${b}" aria-expanded="false">${yo(a, b)}<small>なぜ？</small></button>` : yo(a, b);
const top = t => `<div class="top"><button class="back" data-go="home">← もどる</button><h1>${t}</h1></div>`;
const show = h => { if (window.speechSynthesis) speechSynthesis.cancel(); app.innerHTML = h; scrollTo(0, 0); };
let S = null;
const narabi = id => NI[id] ? nl(id) : KZ.slice(1).map((_, i) => id + 'x' + (i + 1)), na = id => NI[id] ? NI[id][0] : `${id} の${DAN}`;
const gyo = k => { const [a, b] = ab(k); return `<div class="ln${a > 9 ? ' l2' : ''}" data-k="${k}" data-b="${b}">${a > 9 ? yf(a, b) : ''}<button class="q" data-op>${sk(a, b)} ＝ <u>${a * b}</u></button><span class="yo">${yl(a, b)}</span>${SP(a, b)}</div>`; };
/* 段の行を、ばらばら・じゅんばんに切りかえる。おすたびに、ならびが変わる */
const BARA = 'ランダムに する', narabe = (t, a) => { const m = $('[data-tosu]'); if (m.dataset.on) tosu(m); const b = !t.dataset.on, L = narabi(a), l = L.map((_, i) => i); let n = l; if (b) while (n.some((x, i) => i && x === n[i - 1] + 1)) n = maze(l); t.dataset.on = b ? '1' : ''; t.innerHTML = b ? `${r('順番', 'じゅんばん')}に する` : BARA; $('#l').innerHTML = n.map(x => gyo(L[x])).join(''); };
const V = {
  home() { S = null; F = load(); const d = due().length;
    show(`<div class="hero"><h1>${r('九九', 'くく')}ノート</h1><a href="../${location.protocol === 'file:' ? 'index.html' : ''}${location.search === '?e' ? '?e' : ''}">← ${r('算数', 'さんすう')}ノート</a></div><div class="wrap">${d ? `<button class="now o" data-go="osarai"><span>おさらい（${Math.min(d, 20)} ${MON}）</span></button>` : ''}<button class="now b" data-go="ran"><span>ランダム（20 ${MON}）</span></button><h2>${DAN}を えらぶ</h2><div class="dans">${JUN.map(a => `<button data-dan="${a}"><span><b>${a} の${DAN}</b></span><span class="dots">${KZ.slice(1).map((_, i) => `<i class="${iro(a + 'x' + (i + 1))}"></i>`).join('')}</span></button>`).join('')}</div><h2>2 けたの かけ${r('算', 'ざん')}（${OBO}えると べんり）</h2><button class="now b" data-go="ran2"><span>2 けた ランダム（20 ${MON}）</span></button><div class="dans ni">${G.map(g => `<button data-dan="${g}"><span><b>${NI[g][0]}</b></span><span class="dots">${nl(g).map(k => `<i class="${iro(k)}"></i>`).join('')}</span></button>`).join('')}</div><h2>${r('表', 'ひょう')}と ${r('紙', 'かみ')}</h2><button class="now" data-go="hyo"><span>${r('九九', 'くく')}の ${r('表', 'ひょう')}</span></button><div class="row"><button class="btn w" data-pr="hyo">${r('表', 'ひょう')}を ${r('印刷', 'いんさつ')}</button><button class="btn w" data-pr="ren">れんしゅうの ${r('紙', 'かみ')}を ${r('印刷', 'いんさつ')}</button><button class="btn w" data-pr="hyo2">2 けたの ${r('表', 'ひょう')}を ${r('印刷', 'いんさつ')}</button><button class="btn w" data-pr="ren2">2 けたの れんしゅうを ${r('印刷', 'いんさつ')}</button></div></div>`); },
  dan(id) { const g = NI[id], l = narabi(id);
    show(`<div class="wrap">${top(na(id))}<p>${g ? g[1] : (id === '1' ? 'かける ' + r('数', 'かず') + 'が、そのまま ' + KOTAE + 'です。' : `${KOTAE}は ${id} ずつ ふえます。`) + r('声', 'こえ') + 'に ' + r('出', 'だ') + 'して ' + r('読', 'よ') + 'みます。'}</p><p id="koe" role="status"></p><div class="row"><button class="btn w" data-tosu="1">${TOSU}</button><button class="btn w" data-bara="${id}">${BARA}</button><button class="btn w" data-hide aria-pressed="false">${KOTAE}を かくす</button><button class="btn" data-test="${id}">ためす（${l.length} ${MON}）</button></div><div id="l">${l.map(gyo).join('')}</div></div>`); },
  hyo() { show(`<div class="wrap">${top(r('九九', 'くく') + 'の ' + r('表', 'ひょう'))}<div class="say" id="say">${r('数', 'かず')}を おすと、${r('読', 'よ')}み${r('方', 'かた')}が ${r('出', 'で')}ます。</div><table class="hyo"><tr><th>×</th>${KZ.slice(1).map((_, i) => `<th>${i + 1}</th>`).join('')}</tr>${KZ.slice(1).map((_, a) => `<tr><th>${++a}</th>${KZ.slice(1).map((_, b) => `<td><button class="${iro(a + 'x' + ++b)}" data-cell="${a}x${b}" aria-label="${a} かける ${b}" aria-pressed="false">${a * b}</button></td>`).join('')}</tr>`).join('')}</table><p style="margin-top:12px">${r('白', 'しろ')}：まだ　うすい${r('青', 'あお')}：れんしゅう${r('中', 'ちゅう')}　こい${r('青', 'あお')}：${OBO}えた</p></div>`); },
  osarai() { start('おさらい', maze(due().slice(0, 20)), 'home'); },
  /* 81 個から、同じものが出ないように 20 個 */
  ran() { start('ランダム', maze(KUKUL).slice(0, 20), 'ran'); },
  ran2() { start('2 けた ランダム', maze(NIL).slice(0, 20), 'ran2'); }
};
/* 時間：画面を閉じている・ほかを見ている間は数えない */
const toki = () => { if (S && S.at) { S.ms += Date.now() - S.at; S.at = 0; } };
document.addEventListener('visibilitychange', () => { if (document.hidden) toki(); else if (S && !(S.st === 'o' && S.l.length === 1)) S.at = Date.now(); });
const start = (t, l, a, re) => { if (!l.length) return V.home(); S = { t, l, all: l.length, i: 0, a, v: '', st: 'q', ng: [], again: new Set(), re, ms: 0, at: document.hidden ? 0 : Date.now() }; mon(); };
/* st：q＝答える　n＝まちがえたので正しい答えを入れる　o＝次へ */
const mon = () => { const [a, b] = S.l[0].split('x').map(Number); S.x = a; S.y = b; S.v = ''; S.st = 'q'; const nk = S.l.length;
  show(`<div class="wrap">${top(`${S.t}　のこり ${nk} ${MON}`)}<div class="ask"><p class="yq">${yomu(a, b)[0]}</p><div class="f${a > 9 ? ' f2' : ''}">${sk(a, b)} ＝ <u id="v"></u></div><div class="msg" id="m" role="status"></div><div class="pad">${[7, 8, 9, 4, 5, 6, 1, 2, 3].map(n => `<button data-n="${n}">${n}</button>`).join('')}<button data-n="c" data-key="⌫"><small>けす</small></button><button data-n="0">0</button><button class="btn" data-n="ok" data-key="Enter">OK</button></div><div class="row" style="justify-content:center"><button class="btn w" data-n="wk" data-key="W">わからない</button></div></div></div>`); };
const oshie = head => { const { x: a, y: b } = S; S.st = 'n'; S.v = ''; $('#v').textContent = ''; const m = $('#m'); m.className = 'msg n';
  m.innerHTML = `<div>${head}<strong>${sk(a, b)} ＝ ${a * b}</strong> ${SP(a, b)}${a > 9 ? yf(a, b) + wl(a, b) : '<br>' + yo(a, b)}${b > 1 && a > 1 && a < 10 ? `<br><small>${a} × ${b - 1} ＝ ${a * (b - 1)} に ${a} を たすと ${a * b}</small>` : ''}${a > 9 ? '' : '<br>'}${KOTAE}を ${r('入', 'い')}れて、つぎへ</div>`; $('[data-n=wk]').style.visibility = 'hidden'; };
const osu = n => { if (!S || !$('#v')) return; const k = S.l[0], good = +S.v === S.x * S.y;
  if (S.st === 'o') { if (n === 'ok' && Date.now() - S.t0 > 250) tsugi(); return; }
  if (n === 'c') S.v = ''; else if (/^\d$/.test(n)) { if (S.v.length < (S.x > 9 ? 3 : 2)) S.v = S.v === '0' ? n : S.v + n; }
  else if (n === 'wk') { if (S.st === 'q') { ng(k); oshie(''); } return; }
  else if (n === 'ok') { if (!S.v) return;
    if (S.st === 'q') { if (good) { if (!S.again.has(k)) kiroku(k, true); return maru(); } ng(k); return oshie(`${S.v} では ありません。<br>`); }
    if (good) { const [q] = S.l.splice(0, 1); S.l.splice(Math.min(3, S.l.length), 0, q); return mon(); } S.v = ''; }
  $('#v').textContent = S.v; };
/* 1 回のれんしゅうで、記録に付けるのは 1 問につき 1 回だけ */
const ng = k => { if (!S.again.has(k)) { S.again.add(k); S.ng.push(k); kiroku(k, false); } };
const maru = () => { const { x: a, y: b } = S; S.st = 'o'; S.t0 = Date.now(); if (S.l.length === 1) toki(); const m = $('#m'); m.className = 'msg o'; m.innerHTML = `<div><strong>○ ${r('正', 'ただ')}しいです</strong> ${SP(a, b)}<br>${a > 9 ? yf(a, b) : ''}${yo(a, b)}${a !== b ? `<br><small>${b} × ${a} も ${a * b}</small>` : ''}</div>`; $('[data-n=ok]').textContent = 'つぎへ'; $('[data-n=wk]').style.visibility = 'hidden'; };
const tsugi = () => { S.l.shift(); if (S.l.length) return mon(); const s = S; S = null; const d = /^g?[1-9]$/.test(s.a), c = { d: hi(), k: s.a === 'home' ? 'o' : String(s.a), n: s.all, g: s.all - s.ng.length, s: Math.max(1, Math.round(s.ms / 1000)) }, R0 = loadR(), mae = R0.filter(x => x.k === c.k).slice(-5).reverse(); if (!s.re) nokosu(load(), [...R0, c].slice(-100));
  show(`<div class="wrap">${top(s.t)}<div class="kek"><div>${r('正答率', 'せいとうりつ')}<b>${ritu(c)}</b><small>${c.n} ${MON}の うち ${c.g} ${MON}</small></div><div>${r('時間', 'じかん')}<b>${jikan(c.s)}</b><small>1 ${MON} ${(c.s / c.n).toFixed(1)} ${r('秒', 'びょう')}</small></div></div>${mae.length && !s.re ? `<h2>${r('前', 'まえ')}の ${r('結果', 'けっか')}</h2><table class="mae">${mae.map(x => `<tr><td>${+x.d.slice(5, 7)}/${+x.d.slice(8)}</td><td>${ritu(x)}</td><td>${jikan(x.s)}</td>${c.k === 'o' ? `<td>${x.n} ${MON}</td>` : ''}</tr>`).join('')}</table>` : ''}${s.ng.length ? `<h2>もう 1 ${r('度', 'ど')} ${OBO}える ${r('九九', 'くく')}</h2>${s.ng.map(k => { const [a, b] = k.split('x').map(Number); return `<div class="ln${a > 9 ? ' l2' : ''}">${a > 9 ? yf(a, b) : ''}<span class="q" style="line-height:56px">${sk(a, b)} ＝ <u>${a * b}</u></span><span class="yo">${yl(a, b)}</span>${SP(a, b)}</div>`; }).join('')}<p>${r('明日', 'あした')}から、おさらいに ${r('出', 'で')}ます。</p>` : ''}<div class="row">${s.ng.length ? `<button class="btn" id="mo">まちがえた ${s.ng.length} ${MON}を もう 1 ${r('度', 'ど')}</button>` : ''}${/^ran/.test(s.a) ? `<button class="btn${s.ng.length ? ' w' : ''}" data-go="${s.a}">もう 20 ${MON}</button>` : ''}${d ? `<button class="btn w" data-dan="${s.a}">${na(s.a)}を ${r('見', 'み')}る</button>` : ''}<button class="btn w" data-go="home">はじめの ${r('画面', 'がめん')}へ</button></div></div>`);
  if (s.ng.length) $('#mo').onclick = () => start(s.t, maze(s.ng), s.a, 1); };
const kami = w => { const t = /2$/.test(w), kaku = (h, l) => `<section><h2>${h}</h2>${l.map(k => { const [a, b] = ab(k); return `<p${t ? ' class="p2"' : ''}>${t ? yf(a, b) : ''}<span>${sk(a, b)} ＝ ${a * b}</span><small>${t ? kotu(a, b) : yomi(a, b).join('')}</small></p>`; }).join('')}</section>`, D = t ? NIL : KUKUL, nm = t ? `2 けたの かけ${r('算', 'ざん')}` : r('九九', 'くく');
  $('#sheet').innerHTML = /^hyo/.test(w) ? `<h1>${nm}の ${r('表', 'ひょう')}</h1><div class="g3">${t ? G.map(g => kaku(NI[g][0], nl(g))).join('') : KZ.slice(1).map((_, a) => kaku(na(String(a + 1)), narabi(String(a + 1)))).join('')}</div>${t ? `<div class="g2">${[[13, 13], [19, 19], [15, 4], [25, 8]].map(([a, b]) => `<section><h2>なぜ？　${a} × ${b} ＝ ${kotu(a, b)}</h2>${wl(a, b)}</section>`).join('')}</div>` : ''}` : `<h1>${nm}の れんしゅう（${D.length} ${MON}）</h1><div class="g4" style="--n:${Math.ceil(D.length / 3)};--h:${t ? 13 : 8.8}mm">${maze(D).map((k, i) => `<p><i>${i + 1}</i>${ab(k).join(' × ')} ＝<u></u></p>`).join('')}</div>`; };
app.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
  if (d.go) V[d.go](); else if (d.dan) V.dan(d.dan); else if (d.test) start(na(d.test), maze(narabi(d.test)), d.test);
  else if (d.say) { const m = $('[data-tosu]'); if (m && m.dataset.on) tosu(m); say([d.say.split('x').map(Number)], t.parentElement.querySelector('.yo')); }
  else if (d.wake) { const l = t.closest('.ln'), o = l.querySelector('.wk'); if (o) o.remove(); else l.insertAdjacentHTML('beforeend', wl(...ab(d.wake))); t.setAttribute('aria-expanded', !o); }
  else if (d.tosu) tosu(t); else if (d.bara) narabe(t, d.bara);
  else if ('hide' in d) { const h = $('#l').classList.toggle('hide'); t.innerHTML = h ? `${KOTAE}を ${r('出', 'だ')}す` : `${KOTAE}を かくす`; t.setAttribute('aria-pressed', h); document.querySelectorAll('.op').forEach(x => x.classList.remove('op')); }
  else if ('op' in d) t.parentElement.classList.toggle('op');
  else if (d.cell) { const [a, b] = d.cell.split('x').map(Number); document.querySelectorAll('[data-cell]').forEach(x => x.setAttribute('aria-pressed', x === t)); $('#say').innerHTML = `<b>${a} × ${b} ＝ ${a * b}</b><span class="yo">${yo(a, b)}</span>${SP(a, b)}`; }
  else if (d.pr) { kami(d.pr); print(); } else if (d.n) osu(d.n); });
addEventListener('keydown', e => { if (!S || e.repeat || e.ctrlKey || e.altKey || e.metaKey) return; if (/^\d$/.test(e.key)) osu(e.key); else if (e.key === 'Enter') { e.preventDefault(); osu('ok'); } else if (e.key === 'Backspace') { e.preventDefault(); osu('c'); } else if (e.code === 'KeyW' || e.key === 'w') { e.preventDefault(); osu('wk'); } });
/* マウスなしの操作（12/28 本人「問題を解くときとか、マウスを頻繁に動かす場面で、マウスなしがいい」）。わからない＝W */
document.addEventListener('click',e=>{const a=document.activeElement;if(e.detail>0&&a&&a.matches('button'))a.blur()});
window.KUKU = { yomi, yomu, kotu, wake, NIL, G, nl, kami, get S() { return S; } }; V.home();
})();
