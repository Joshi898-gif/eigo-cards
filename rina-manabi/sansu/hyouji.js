/* 文の見せ方：%{分子/分母}・{漢字|かんじ}・ふりがな・読み上げ用の文・ファイル用の文 */
(function (G) {
const SN = G.SN;
const esc = SN.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KAN = /[\u4E00-\u9FFF々]/, Y = SN.yomi; let MAX = 0; const maxY = () => MAX = Math.max(...Object.keys(Y).map(k => k.length)); maxY();
/* 回ごとの言葉の説明と、ふりがなを足す */
SN.kaburi = [];
/* 言葉の説明は回ごとに持つ（あとの回の文が、前の回に出ないように）。SN.tango で足した言葉は、次に SN.kai[番号] に入る回のもの */
let tame = {}; const MOTO = { ...SN.kotoba }, KJ = [];   // KJ：回の順
SN.kai = new Proxy(SN.kai, { set(o, id, K) { K.imi = { ...K.imi, ...tame }; tame = {}; if (K.words) K.words.kai = id; if (!KJ.includes(id)) KJ.push(id); o[id] = K; return true; } });
/* その回の説明 → もとの説明 → いちばん近い前の回の説明 → あとの回 */
SN.imi = (w, id) => { const at = KJ.indexOf(id), J = [id, ...KJ.slice(0, Math.max(at, 0)).reverse()], g = i => SN.kai[i] && SN.kai[i].imi && SN.kai[i].imi[w]; return g(id) || MOTO[w] || J.map(g).find(Boolean) || SN.kotoba[w]; };
SN.tango = (w, y = '') => { Object.assign(tame, w); for (const k in w) if (!(k in SN.kotoba)) SN.kotoba[k] = w[k]; y.split(/[|\n]/).map(x => x.trim()).filter(Boolean).forEach(x => { const i = x.lastIndexOf(' '), k = x.slice(0, i), y = x.slice(i + 1); if (Y[k] && Y[k] !== y) SN.kaburi.push(`${k}：${Y[k]} と ${y}`); Y[k] = y; }); maxY(); };
/* 「短く／みじかく」→ 短(みじか)く。前後の同じ文字には、ふりがなを付けない */
const rb = (k, y) => { let a = 0, z = 0; while (a < k.length - 1 && k[a] === y[a] && !KAN.test(k[a])) a++; while (z < k.length - a - 1 && k[k.length - 1 - z] === y[y.length - 1 - z] && !KAN.test(k[k.length - 1 - z])) z++;
  return `${esc(k.slice(0, a))}<ruby>${esc(k.slice(a, k.length - z))}<rt>${esc(y.slice(a, y.length - z))}</rt></ruby>${esc(z ? k.slice(-z) : '')}`; };
/* 数のあとの「本・分・人」は、数で読みが変わる */
const kazu = (n, u) => { const e = +n.slice(-1); return u === '本' ? (e === 3 ? 'ぼん' : [1, 6, 8, 0].includes(e) ? 'ぽん' : 'ほん') : u === '分' ? ([1, 3, 4, 6, 8, 0].includes(e) ? 'ぷん' : 'ふん') : n === '1' ? 'ひとり' : n === '2' ? 'ふたり' : 'にん'; };
SN.miss = new Set();   // 辞書にない漢字（検査で見る）
const HI = { 2: 'ふつか', 3: 'みっか', 4: 'よっか', 5: 'いつか', 6: 'むいか', 7: 'なのか', 8: 'ようか', 9: 'ここのか', 10: 'とおか', 14: 'じゅうよっか', 20: 'はつか', 24: 'にじゅうよっか' };
const ruby = (s, terms) => { let o = '';
  for (let i = 0; i < s.length;) {
    if (terms) { const w = [...terms].filter(w => s.startsWith(w, i)).sort((a, b) => b.length - a.length)[0]; if (w) { terms.delete(w); o += `<button class="term" data-a="term" data-w="${esc(w)}" data-kai="${terms.kai || ''}">${ruby(w)}</button>`; i += w.length; continue; } }
    const m = s.slice(i).match(/^(\d+)( ?)(本|分|人)/);
    if (m && !/^\d/.test(s[i - 1] || '') && s[i - 1] !== '.') { const y = kazu(m[1], m[3]); o += m[3] === '人' && +m[1] < 3 ? `<ruby>${m[1]}${m[2]}人<rt>${y}</rt></ruby>` : `${m[1]}${m[2]}<ruby>${m[3]}<rt>${y}</rt></ruby>`; i += m[0].length; continue; }
    const md2 = s.slice(i).match(/^(\d+)( ?)(日間?)/); if (md2 && HI[md2[1]] && !/[\d.]/.test(s[i - 1] || '')) { o += `<ruby>${md2[0]}<rt>${HI[md2[1]]}${md2[3] === '日間' ? 'かん' : ''}</rt></ruby>`; i += md2[0].length; continue; }
    const de = s.slice(i).match(/^(\d+\.\d+)( ?)(人|分)/); if (de) { o += `${de[1]}${de[2]}<ruby>${de[3]}<rt>${de[3] === '人' ? 'にん' : 'ふん'}</rt></ruby>`; i += de[0].length; continue; }
    let k = ''; for (let l = Math.min(MAX, s.length - i); l; l--) if (Object.hasOwn(Y, s.substr(i, l)) && !(/\d/.test(s[i]) && /[\d.]/.test(s[i - 1] || ''))) { k = s.substr(i, l); break; }
    if (k === '日') { o += rb(k, /[\d□何] ?$/.test(s.slice(0, i)) ? 'にち' : 'ひ'); i++; continue; }
    if (k) { o += k === Y[k] ? esc(k) : rb(k, Y[k]); i += k.length; continue; }
    const mo = /[A-Za-z]/.test(s[i - 1] || '') ? null : s.slice(i).match(/^[xyab]{1,2}(?![A-Za-z])/); if (mo) { o += `<i class="mo">${mo[0]}</i>`; i += mo[0].length; continue; }
    if (KAN.test(s[i])) SN.miss.add(s.slice(Math.max(0, i - 4), i) + '【' + s[i] + '】' + s.slice(i + 1, i + 4));
    o += esc(s[i++]);
  } return o; };
const TOK = /%\{([^{}\/]*)\/([^{}]*)\}|\{([^|{}]+)\|([^{}]+)\}/g;
const mj = v => esc(v).replace(/[xyab]/g, '<i class="mo">$&</i>');
SN.frac = (n, d) => `<span class="fr"${/□/.test(n + d) ? '' : ` role="img" aria-label="${esc(d)}ぶんの${esc(n)}"`}><span>${mj(n)}</span><span>${mj(d)}</span></span>`;
SN.md = (t, words) => { t = String(t); const terms = words ? new Set(words) : null; if (terms) terms.kai = words.kai; let o = '', p = 0; for (const m of t.matchAll(TOK)) { o += ruby(t.slice(p, m.index), terms) + (m[1] !== undefined ? SN.frac(m[1], m[2]) : rb(m[3], m[4])); p = m.index + m[0].length; if (m[1] !== undefined && /[。、）」]/.test(t[p] || '')) { const f = SN.frac(m[1], m[2]); o = o.slice(0, -f.length) + `<span style="white-space:nowrap">${f}${t[p++]}</span>`; } } return o + ruby(t.slice(p), terms); };
const flat = (t, f) => String(t).replace(/(\d)?%\{([^{}\/]*)\/([^{}]*)\}/g, (_, w, n, d) => (w ? w + 'と' : '') + f(n, d)).replace(/\{([^|{}]+)\|([^{}]+)\}/g, '$1');
/* ファイル・コピー用（表計算ソフトで日づけや時刻に変わらない書き方） */
SN.plain = t => flat(t, (n, d) => `${d}分の${n}`).replace(/(\d)：(\d)/g, '$1 対 $2');
/* 読みを書いてある所（{分|ぶ} など）は、その読みで話す */
SN.speech = t => flat(String(t).replace(/\{([^|{}]+)\|([^{}]+)\}/g, '$2'), (n, d) => ` ${d}ぶんの${n} `).replace(/（−(?=[\d ])/g, '、マイナス').replace(/（|）|「|」|　/g, '、').replace(/([xyab])²/g, '$1の2じょう').replace(/km²/g, '平方キロメートル').replace(/cm²/g, '平方センチメートル').replace(/m²/g, '平方メートル')
  .replace(/km/g, 'キロメートル').replace(/cm/g, 'センチメートル').replace(/kg/g, 'キログラム').replace(/mL/g, 'ミリリットル').replace(/dL/g, 'デシリットル').replace(/(\d) ?m(?![a-zA-Z])/g, '$1メートル').replace(/(\d) ?L/g, '$1リットル').replace(/(\d) ?g(?![a-zA-Z])/g, '$1グラム').replace(/\bcm\b/g, 'センチメートル').replace(/\bL\b/g, 'リットル').replace(/\bm\b/g, 'メートル')
  .replace(/＋/g, 'たす').replace(/−(?=[\d])/g, 'マイナス').replace(/[−－]/g, 'ひく').replace(/×/g, 'かける').replace(/÷/g, 'わる').replace(/＝/g, 'は、').replace(/(\d) ?： ?(\d)/g, '$1たい$2').replace(/：/g, '、').replace(/□/g, 'しかく').replace(/°/g, '度');
})(typeof globalThis !== 'undefined' ? globalThis : window);
