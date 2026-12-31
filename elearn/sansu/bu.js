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
/* まちがいの返事をえらぶ。順だけ・マスだけが反対のときは、どの回でも同じ返事にする（合っている考えをすてないように） */
SN.kaesu = (q, j) => { const u = j.u, a = q.ans, na = q.inp.t;
  if (na === 'fill' && a.length > 1 && !q.ratio) { const V = x => x[0] / x[1], s = [...u].sort((x, y) => V(x) - V(y)), b = a.map(SN.num).sort((x, y) => V(x) - V(y)), jun = s.every((x, i) => SN.eq(x, b[i])), T = q.text + q.inp.tpl;
    if (jun && /以上[^□]*□.*未満/.test(q.inp.tpl)) return SN.shiki(`${/階級/.test(T) ? '階級' : '数'}は合っています。小さい数を先に書きましょう。`);
    if (jun && /小さい(順|ほうから)/.test(q.text) && b.every((x, i) => SN.eq(x, SN.num(a[i])))) return SN.shiki('数は全部合っています。小さい順に書きましょう。'); }
  const d = q.diag ? q.diag(u, j) : na === 'pick' ? { k: 'shiki', msg: 'もう一度、問題の文と図を見くらべましょう。ヒントも使えます。' } : { k: 'keisan', msg: '計算をたしかめましょう。ヒントも使えます。' };
  return na === 'frac' && d.k !== 'shiki' && !j.w && a[1] > 1 && a[0] !== a[1] && SN.eq(u, [a[1], a[0]]) && !/÷|逆数|倍|わる/.test(q.text + (q.inp.pre || '')) ? SN.shiki('分子と分母のマスが反対です。下のマスが分母です。') : d; };
/* 整数 n を 10^k でわった小数の文字 */
SN.D = (n, d = 10) => SN.dec([n, d]);
/* 小数どうしの計算（文字 → 文字）。誤差が出ない */
SN.S = { mul: (a, b) => SN.dec(SN.mul(SN.num(a), SN.num(b))), div: (a, b) => SN.dec(SN.div(SN.num(a), SN.num(b))), add: (a, b) => SN.dec(SN.add(SN.num(a), SN.num(b))), sub: (a, b) => SN.dec(SN.sub(SN.num(a), SN.num(b))) };
/* じゅんばんをまぜる */
SN.maze = (r, xs) => { const a = [...xs]; for (let i = a.length - 1; i; i--) { const j = r.int(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
})(typeof globalThis !== 'undefined' ? globalThis : window);
