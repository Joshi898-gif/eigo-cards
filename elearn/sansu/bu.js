/* 回を書くための部品（kai/*.js が使う） */
(function (G) {
const SN = G.SN;
/* マスをうめる問題。tpl の □ と ans の数を合わせる */
SN.fillQ = (text, tpl, ans, hints, x) => ({ text, inp: { t: 'fill', tpl }, ans: [].concat(ans).map(String), hints, ...x });
/* 負の数を入れてよい問題（− のボタンが出る）。ans は '-3' の形 */
SN.negQ = (text, tpl, ans, hints, x) => ({ text, inp: { t: 'fill', tpl, neg: 1 }, ans: [].concat(ans).map(String), hints, ...x });
/* 分数で答える問題。ans [分子, 分母]（約分していなくてもよい） */
SN.fracQ = (text, pre, ans, hints, x = {}) => { const { unit, plain, ...y } = x; return { text, inp: { t: 'frac', pre, unit, plain }, ans: SN.red(ans), hints, ...y }; };
/* えらぶ問題。ans は 0 から数えた番号 */
SN.pickQ = (text, opts, ans, hints, x) => ({ text, inp: { t: 'pick', opts }, ans, hints, ...x });
/* 1 マスずつの筆算：わり算（keta 小数点より右のけた数、amari あまりを出す）と、かけ算 */
SN.wariQ = (text, A, B, hints, x = {}) => { const { keta, amari, ...y } = x, inp = { t: 'hissan', A, B, ...(keta == null ? {} : { keta }), ...(amari ? { amari: 1 } : {}) }; return { text, inp, ans: SN.hissan(A, B, inp).ans, hints, ...y }; };
SN.kakeQ = (text, A, B, hints, x) => ({ text, inp: { t: 'kake', A, B }, ans: SN.kake(A, B).ans, hints, ...x });
/* まちがい方の返事 */
SN.shiki = (msg, x) => ({ k: 'shiki', msg, ...x }); SN.keisan = (msg, sub) => ({ k: 'keisan', msg, ...(sub ? { sub } : {}) }); SN.maeD = (mae, msg) => ({ k: 'mae', mae, msg });
/* 答え u の i 番目が、数 v（'2.5' や 3）と等しいか */
SN.is = (u, i, v) => !!u[i] && SN.eq(u[i], SN.num(String(v)));
/* 整数 n を 10^k でわった小数の文字 */
SN.D = (n, d = 10) => SN.dec([n, d]);
/* 小数どうしの計算（文字 → 文字）。誤差が出ない */
SN.S = { mul: (a, b) => SN.dec(SN.mul(SN.num(a), SN.num(b))), div: (a, b) => SN.dec(SN.div(SN.num(a), SN.num(b))), add: (a, b) => SN.dec(SN.add(SN.num(a), SN.num(b))), sub: (a, b) => SN.dec(SN.sub(SN.num(a), SN.num(b))) };
/* じゅんばんをまぜる */
SN.maze = (r, xs) => { const a = [...xs]; for (let i = a.length - 1; i; i--) { const j = r.int(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
})(typeof globalThis !== 'undefined' ? globalThis : window);
