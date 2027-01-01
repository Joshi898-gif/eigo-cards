/* 小5 の確認（20 問）。どの回が抜けていそうかを見る。入れない回（体積・合同・正多角形・角柱円柱）は出さない */
(function (G) {
const SN = G.SN, { F, dec, gcd, lcm } = SN;
const D = (n, d) => dec([n, d]);
const f = (text, tpl, ans, x) => ({ text, inp: { t: 'fill', tpl }, ans: ans.map(String), hints: [], ...x });
const fr = (text, ans, pre, unit) => ({ text, inp: { t: 'frac', pre, unit }, ans, hints: [] });
const svg = (h, s) => `<svg viewBox="0 0 320 ${h}" xmlns="http://www.w3.org/2000/svg" role="img"><g stroke="#22304A" stroke-width="2.5" fill="none" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
const tx = (x, y, t, c = '#22304A') => `<text x="${x}" y="${y}" font-size="17" text-anchor="middle" fill="${c}">${t}</text>`;
const U = SN.until;
SN.kakunin = [
{ kai: '5-2', name: '10 倍・100 倍した数', make: r => { const n = U(r, r => { const x = r.int(102, 989); return x % 10 && x; }), k = r.pick([10, 100]); return f('計算しましょう。', `${D(n, 100)} × ${k} ＝ □`, [D(n * k, 100)]); } },
{ kai: '5-3', name: '%{1/10}・%{1/100} にした数', make: r => { const n = U(r, r => { const x = r.int(12, 989); return x % 10 && x; }), k = r.pick([10, 100]); return f(`${n} を ${F(1, k)} にした数を書きましょう。`, '□', [D(n, k)]); } },
{ kai: '5-10', name: '比例', make: r => { const p = r.int(3, 9) * 10, a = r.int(2, 4), k = r.int(2, 4); return f(`リボンの代金は、長さに比例します。${a} m で ${p * a} 円のとき、${a * k} m では何円ですか。`, '□ 円', [p * a * k]); } },
{ kai: '5-13', name: '小数のかけ算', make: r => { const [a, b] = U(r, r => { const a = r.int(12, 89), b = r.int(12, 49); return a % 10 && b % 10 && [a, b]; }); return f('計算しましょう。紙で筆算をしてもよいです。', `${D(a, 10)} × ${D(b, 10)} ＝ □`, [D(a * b, 100)]); } },
{ kai: '5-17', name: '小数のわり算の筆算', make: r => { const [a, b] = U(r, r => { const b = r.int(12, 49), q = r.int(12, 49); return b % 10 && q % 10 && b * q % 10 && [b * q, b]; }); return f('計算しましょう。紙で筆算をしてもよいです。', `${D(a, 100)} ÷ ${D(b, 10)} ＝ □`, [D(a * 10, 100 * b)]); } },
{ kai: '5-18', name: 'あまりのあるわり算', make: r => { const [n, v, q, m] = U(r, r => { const v = r.int(6, 18), q = r.int(3, 9), m = r.int(1, v - 1), n = v * q + m; return v % 10 && n % 10 && [n, v, q, m]; }); return f(`${D(n, 10)} m のひもを、${D(v, 10)} m ずつ切ります。何本とれて、何 m あまりますか。`, '□ 本とれて、□ m あまる', [q, D(m, 10)]); } },
{ kai: '5-20', name: '小数の倍', make: r => { const a = r.pick([20, 40, 50, 60, 80]), k = U(r, r => { const x = r.int(11, 29); return x % 10 && a * x % 10 === 0 && x; }); return f(`赤いリボンは ${a} cm、青いリボンは ${a * k / 10} cm です。青いリボンは、赤いリボンの何倍ですか。`, '□ 倍', [D(k, 10)]); } },
{ kai: '5-24', name: '三角形の角の和', make: r => { const [a, b] = U(r, r => { const a = r.int(8, 15) * 5, b = r.int(7, 14) * 5; return a + b < 145 && a + b > 85 && a !== b && [a, b]; });
  const ra = a * Math.PI / 180, rb = b * Math.PI / 180, w = 230, x = w * Math.tan(rb) / (Math.tan(ra) + Math.tan(rb)), X = a === 90 ? 0 : x; const ok = Math.abs(Math.cos(ra)) > .01 && Math.abs(Math.cos(rb)) > .01; const px = ok ? X : (Math.abs(Math.cos(ra)) < .01 ? 0 : w), h = Math.abs(Math.cos(ra)) < .01 ? w * Math.tan(rb) : px * Math.tan(ra), k = Math.min(1, 150 / h), ox = 160 - w * k / 2, y = 175;
  return f('あ の角の大きさは何度ですか。', '□ 度', [180 - a - b], { svg: svg(200, `<path d="M${ox} ${y}L${ox + w * k} ${y}L${ox + px * k} ${y - h * k}Z"/></g>${tx(ox + 25 / Math.tan(ra) + 19, y - 8, a + '°')}${tx(ox + w * k - 25 / Math.tan(rb) - 19, y - 8, b + '°')}${tx(ox + px * k + (px < w / 2 ? 12 : -12) * (h * k > 100 ? .3 : 0), y - h * k + 34, 'あ', '#C43D26')}`), key: a + ',' + b }); } },
{ kai: '5-29', name: '最小公倍数を使う問題', make: r => { const [a, b] = U(r, r => { const a = r.int(4, 12), b = r.int(6, 15); return a < b && b % a && gcd(a, b) > 1 && [a, b]; }); return f(`赤いランプは ${a} 秒ごと、青いランプは ${b} 秒ごとに光ります。今、同時に光りました。次に同時に光るのは、何秒後ですか。`, '□ 秒後', [lcm(a, b)]); } },
{ kai: '5-31', name: '最大公約数を使う問題', make: r => { const g = r.pick([4, 6, 8, 9, 12]), [x, y] = r.pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5]]); return f(`あめ ${g * x} こと、ガム ${g * y} こを、それぞれ同じ数ずつ、あまりなく、できるだけ多くの子どもに分けます。何人に分けられますか。`, '□ 人', [g]); } },
{ kai: '5-33', name: '分数と小数', make: r => { const [n, d] = r.pick([[3, 4], [1, 4], [2, 5], [3, 5], [4, 5], [3, 8], [5, 8], [7, 8], [7, 20], [9, 20]]); return f('分数を小数になおしましょう。', `${F(n, d)} ＝ □`, [D(n, d)]); } },
{ kai: '5-36', name: '約分', make: r => { const [n, d] = SN.pf(r, 3, 9), k = r.int(3, 6); return fr(`${F(n * k, d * k)} を約分しましょう。`, [n, d]); }, yaku: 1 },
{ kai: '5-38', name: '分母のちがう分数のたし算', make: r => { const [a, b, c, d] = U(r, r => { const [a, b] = SN.pf(r, 2, 8), [c, d] = SN.pf(r, 2, 8), L = lcm(b, d); return b !== d && L <= 24 && L !== b && L !== d && a / b + c / d < 1 && [a, b, c, d]; }); return fr('計算しましょう。', SN.add([a, b], [c, d]), `${F(a, b)} ＋ ${F(c, d)} ＝`); } },
{ kai: '5-39', name: '分母のちがう分数のひき算', make: r => { const [a, b, c, d] = U(r, r => { const [a, b] = SN.pf(r, 2, 8), [c, d] = SN.pf(r, 2, 8), L = lcm(b, d); return b !== d && L <= 24 && L !== b && L !== d && a / b > c / d && [a, b, c, d]; }); return fr('計算しましょう。', SN.sub([a, b], [c, d]), `${F(a, b)} − ${F(c, d)} ＝`); } },
{ kai: '5-42', name: '平均', make: r => { const xs = U(r, r => { const x = [0, 0, 0, 0, 0].map(() => r.int(3, 12)); return x.reduce((a, b) => a + b) % 5 && new Set(x).size > 3 && x; }); return f(`5 日間に読んだ本のページ数は、${xs.join('、')} でした。1 日平均何ページですか。`, '□ ページ', [D(xs.reduce((a, b) => a + b), 5)]); } },
{ kai: '5-44', name: '単位量あたりの大きさ', make: r => { const [a, b, p, q] = U(r, r => { const a = r.int(4, 9), b = r.int(4, 9), p = r.int(5, 12), q = p + r.pick([-1, 1, 2, -2]); return a !== b && (a * p - b * q) * (a - b) !== 0 && [a, b, p, q]; }); return f(`北の畑は ${a} m² で ${a * p} kg、南の畑は ${b} m² で ${b * q} kg のいもがとれました。1 m² あたり何 kg とれましたか。`, '北の畑 □ kg、南の畑 □ kg', [p, q]); } },
{ kai: '5-49', name: '速さと道のり', make: r => { const v = r.int(6, 14) * 5, t = U(r, r => { const x = r.int(2, 5); return x; }); return f(`時速 ${v} km で走る車が、${t} 時間に進む道のりは何 km ですか。`, '□ km', [v * t]); } },
{ kai: '5-52', name: '三角形の面積', make: r => { const [b, h] = U(r, r => { const b = r.int(9, 15), h = r.int(4, 9); return b * h % 2 === 0 && [b, h]; }), k = 12, x = 160 - b * k / 2, p = x + b * k * .35, y = h * k + 24;
  return f('この三角形の面積は何 cm² ですか。', '□ cm²', [b * h / 2], { svg: svg(y + 34, `<path d="M${x} ${y}L${x + b * k} ${y}L${p} 24Z"/><path stroke-dasharray="5 5" d="M${p} 24V${y}"/><path stroke-width="1.5" d="M${p} ${y - 9}h9v9"/></g>${tx(160, y + 24, b + ' cm')}${tx(p + 27, y - h * k * .3, h + ' cm')}`), key: b + ',' + h }); } },
{ kai: '5-60', name: '割合と百分率', make: r => { const a = r.int(4, 18) * 50, p = r.pick([10, 20, 30, 40, 60, 70, 80, 90]); return f(`${a} 人の ${p} ％ は何人ですか。`, '□ 人', [a * p / 100]); } },
{ kai: '5-67', name: '円周の長さ', make: r => { const d = r.int(3, 15), h = r.int(0, 1); return f(`${h ? `半径 ${d} cm` : `直径 ${d} cm`} の円の、円周の長さは何 cm ですか。円周率は 3.14 とします。`, '□ cm', [D(314 * d * (h ? 2 : 1), 100)]); } },
];
})(typeof globalThis !== 'undefined' ? globalThis : window);
