/* 返事の形。アプリ（見せる）と PC の道具（入れる前の検査）の両方で使う。文字としてだけ使い、HTML としては動かさない */
(function (G) {
const SN = G.SN, int = x => Number.isInteger(x) && x >= 0 && x <= 99, tan = s => s === undefined || typeof s === 'string' && /^[^<>&"'`]{1,8}$/.test(s), fr = a => Array.isArray(a) && a.length === 2 && a.every(x => int(x) && x > 0);
/* 図は決まったものだけ。知らない指定は使わない */
const ZU = { rods: z => [z.A, z.B].every(s => typeof s === 'string' && /^\d{1,2}(\.\d{1,2})?$/.test(s) && +s > 0), bars: z => [z.a, z.b, z.c, z.d].every(x => int(x) && x > 0) && z.a < z.b && z.c < z.d, penki: z => [z.a, z.b, z.c, z.d].every(x => int(x) && x > 0) && z.c < z.d && z.d < 13 && z.b < 13 && z.a * Math.ceil(z.d / z.c) <= z.b * 3, issho: z => fr(z.x) && fr(z.y) && [z.ux, z.uy, z.nx, z.ny].every(tan) && z.ux && z.uy, sets: z => [z.p, z.q, z.s, z.o].every(int) && z.p > 0 && z.q > 0 && z.p < 10 && z.q < 10 && z.s <= z.p * 5 && z.o <= z.q * 5 && z.la && z.lb && tan(z.la) && tan(z.lb) };
const KEY = { rods: 'A B', bars: 'a b c d', penki: 'a b c d', issho: 'x y ux uy nx ny', sets: 'p q s o la lb free' };
/* body: { ok 合っている所, tsu つまずいた所, zu 図, rei 小さい数の例, q [[小さい質問, 答え]…2〜3], mat まとめ, zh [[言葉, 中国語]…], sim 似た問題の種類 } */
SN.henji = b => { if (typeof b === 'string') try { b = JSON.parse(b); } catch (e) { return null; } const s = (x, m = 400) => typeof x === 'string' && x.trim() && x.length <= m;
  if (b && s(b.hanashi, 600)) return { hanashi: b.hanashi, ok: '', tsu: '', zu: null, rei: '', q: [], mat: '', zh: [], sim: '' }; /* 困りごとへの返事は、文だけ */
  if (!b || ![b.ok, b.tsu, b.mat].every(x => s(x)) || !(s(b.rei) || b.zu) || !Array.isArray(b.q) || b.q.length < 2 || b.q.length > 3 || !b.q.every(q => Array.isArray(q) && s(q[0], 200) && s(q[1], 200))) return null;
  if (b.zh && !(Array.isArray(b.zh) && b.zh.length < 9 && b.zh.every(z => Array.isArray(z) && s(z[0], 20) && s(z[1], 40)))) return null; if (!b.sim || !/^[56]-\d+\/[a-z]$/.test(b.sim) || !SN.typeOf(b.sim)) return null;
  let zu = null; if (b.zu) { const f = b.zu.f; if (!Object.hasOwn(ZU, f) || !ZU[f](b.zu)) return null; zu = { f }; KEY[f].split(' ').forEach(k => { if (b.zu[k] !== undefined) zu[k] = b.zu[k]; }); if (f === 'sets') zu.free = 1; }
  return { ok: b.ok, tsu: b.tsu, zu, rei: b.rei || '', q: b.q.map(q => [q[0], q[1]]), mat: b.mat, zh: b.zh || [], sim: b.sim }; };
/* 困りごと・つらい話かもしれない言葉（日本語・中国語） */
SN.sos = t => /死にたい|しにたい|消えたい|きえたい|自殺|いじめ|なぐ[らっる]|殴|たたかれ|叩かれ|けられ|つらい|辛い|助けて|たすけて|こわい目|さわられ|触られ|家に帰りたくない|食べてない|想死|不想活|自杀|自殺|打我|欺负|害怕|救命|救我|难受|痛苦/.test(t);
/* 電話番号・メール・住所らしい文字は、送る前に消す */
SN.kesu = t => String(t).normalize('NFC').replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '（消しました）').replace(/[0-9０-９](?:[-ー−‐ ]?[0-9０-９]){8,}/g, m => { const n = m.replace(/[^0-9０-９]/g, '').normalize('NFKC'); return n.length >= 10 || /^0/.test(n) ? '（消しました）' : m; }).replace(/〒?\s?\d{3}-\d{4}/g, '（消しました）').slice(0, 300);
})(typeof globalThis !== 'undefined' ? globalThis : window);
