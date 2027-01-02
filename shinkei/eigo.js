'use strict';
/* 英語版（みな・まな）：絵 と 英語。苦手は Catch Me If You Can の記録（eigo-goodnight-v1）を読むだけ。書かない */
(function(){
const W=RAW.map(r=>({id:r[3],cat:r[0],en:r[1],ja:r[2]})),KIDS=['みな','まな'],NEED=2,REST=4*36e5,Q='../quiz300/';
const dayKey=t=>{const d=new Date(t);return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()};
// Catch Me（goodnight.html）の daysOK・stateOf と同じ決まり。あちらを変えたら、ここも合わせる
function daysOK(r){if(!r[2])return 0;const s=new Set(),log=r[4]||[];let i=log.length-1;if(i<0||!log[i][1])return 1;
  for(;i>=0&&log[i][1];i--)if(!i||log[i][0]-log[i-1][0]>=REST)s.add(dayKey(log[i][0]));return s.size}
const stateOf=(r,c)=>!r||(r[7]||0)!==c?'fresh':!r[2]?'wrong':r[6]&&daysOK(r)<NEED?'again':'clean';
const pic=w=>SAMEPIC[w.id]||w.id;
window.GAME={
  key:'shinkei-eigo-v1',who:window.KO_WHO?[window.KO_WHO]:KIDS,pair:KIDS,both:true,oto:true,keys:false,
  back:['../','← ホームスクール'],title:'しんけいすいじゃく',lead:'え と えいごを そろえよう',
  T:{nin:'なんにんで やる？',n1:'ひとり',n2:'ふたり',who:'だれが やる？',mai:'なんまい？',m:'まい',kumi:'くみ',kind:'えいごの カード',moji:'もじ',otod:'おとだけ',start:'はじめる',quit:'やめる',on:'おと あり',off:'おと なし',ban:'の ばん',
    weak:n=>`にがてな ことば <b>${n}</b> こ から でるよ`,none:'Catch Me で まちがえた ことばが まだ ないので、ほかの ことばが でるよ',best:n=>`いちばん すくない きろく <b>${n}</b> かい`,turns:n=>`めくった かず ${n} かい`,
    done:'ぜんぶ そろった！',turn2:n=>`<strong>${n}</strong>かいで できたよ`,newb:'しんきろく！',win:w=>`${w}の かち！`,draw:'ひきわけ！',fuku:'でてきた ことば',next:'つぎの ことばで',same:'おなじ カードで もういちど',listen:'もういちど きく',home:'おわり'},
  tiers(who){
    let d={};try{d=JSON.parse(localStorage.getItem('eigo-goodnight-v1'))||{}}catch(e){}
    const rec=(d.rec||{})[who]||{},cyc=(d.cyc||{})[who]||{},g={wrong:[],again:[],clean:[],fresh:[]};
    for(const w of W){const r=Array.isArray(rec[w.id])?rec[w.id]:null;g[stateOf(r,cyc[GRP(w.cat)]||0)].push([w,r||[0,0,0,0]])}
    const ooi=(a,b)=>b[1][1]-a[1][1]||b[1][3]-a[1][3],o=l=>l.map(x=>x[0]);   // まちがいの多い順、同じなら最近の順
    return {weak:o(g.wrong.sort(ooi)).concat(o(g.again.sort(ooi))),back:o(g.clean.filter(x=>x[1][1]>0)),other:o(g.clean.filter(x=>!x[1][1]).concat(g.fresh))}},
  // 1 回のゲームに、同じ絵・同じ意味・見まちがえやすい絵を いっしょに出さない
  clash:(a,b)=>pic(a)===pic(b)||a.ja===b.ja||a.en===b.en||!!(AVOID[a.id]&&AVOID[a.id].has(b.id)),
  img:w=>`${Q}img/${w.id}.jpg`,snd:w=>`${Q}audio/${w.id}.mp3`,
  face(w,s,esc){return s===0?`<img src="${this.img(w)}" alt="${esc(w.ja)}">`:`<b lang="en"${/ /.test(w.en)?' class="w"':''} style="--n:${Math.max(4,...w.en.split(' ').map(x=>x.length))}">${esc(w.en)}</b>`},
  silent:(s,oto)=>oto&&s===0,                       // 「おとだけ」のとき、絵は だまっている（音どうしで そろってしまうため）
  msg:(w,esc)=>`<span lang="en">${esc(w.en)}</span><small>${esc(w.ja)}</small>`,
  row(w,esc){return `<img src="${this.img(w)}" alt=""><span><b lang="en">${esc(w.en)}</b><small>${esc(w.ja)}</small></span>`}
};
})();
