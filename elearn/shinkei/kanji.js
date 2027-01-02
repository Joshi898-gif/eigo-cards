'use strict';
/* 漢字版（イーリン）：漢字の言葉 と 読み。苦手は イーリンの記録（elearn-v1 の st）を読むだけ。書かない */
(function(){
const DD=window.DD,YK=DD.yk||{},id=x=>x.i.slice(2);
const W=DD.k.map(x=>({id:id(x),v:x.v,w:x.w,r:x.r,me:x.me,a:x.a,ar:(YK[id(x)]||{}).ar||[]}));
const rb=s=>s.replace(/\{([^|{}]+)\|([^|{}]+)\}/g,'<ruby>$1<rt>$2</rt></ruby>'),yomi=x=>[x.r].concat(x.ar);
const T={nin:'{何人|なんにん}で？',n1:'{一人|ひとり}',n2:'{二人|ふたり}',who:'',mai:'{何枚|なんまい}？',m:'{枚|まい}',kumi:'{組|くみ}',start:'{始|はじ}める',quit:'やめる',on:'{音|おと} あり',off:'{音|おと} なし',ban:'の {番|ばん}',
  none:'{漢字|かんじ}の{問題|もんだい}で まちがえた{言葉|ことば}が まだないので、ほかの{言葉|ことば}が{出|で}ます。',done:'{全部|ぜんぶ} そろいました',newb:'{自己|じこ}ベスト！',draw:'{引|ひ}き{分|わ}け',fuku:'{出|で}てきた{言葉|ことば}',next:'{次|つぎ}の{言葉|ことば}で',same:'{同|おな}じカードで もう{一度|いちど}',listen:'もう{一度|いちど} {聞|き}く',home:'{終|お}わる'};
for(const k in T)T[k]=rb(T[k]);
Object.assign(T,{weak:n=>rb(`{苦手|にがて}な{言葉|ことば} <b>${n}</b> こ の{中|なか}から{出|で}ます。`),best:n=>rb(`{自己|じこ}ベスト <b>${n}</b> {回|かい}`),turns:n=>rb(`めくった{数|かず} ${n} {回|かい}`),turn2:n=>rb(`めくった{数|かず} <strong>${n}</strong>{回|かい}`),win:w=>rb(`${w}の {勝|か}ち`)});
window.GAME={
  key:'elim-shinkei-v1',who:['イーリン'],pair:['イーリン','あいて'],both:false,oto:false,keys:true,
  back:['../',rb('← {戻|もど}る')],title:rb('{漢字|かんじ} {神経衰弱|しんけいすいじゃく}'),lead:rb('{漢字|かんじ}と {読|よ}みを そろえよう'),T,
  tiers(){
    let st={};try{st=(JSON.parse(localStorage.getItem('elearn-v1'))||{u:{}}).u.st||{}}catch(e){}
    // 苦手＝まちがえたことがあり、そのあと 日をあけて 2 回 正解（b が 2）するまで。「もう出さない」(off) にした言葉は入れない
    const a=[],b=[],c=[],back=[],seen=[],lv={};
    for(const x of W){
      const s=['k','y','w'].map(g=>st[g+':'+x.id]||null),any=s.filter(Boolean);if(!any.length)continue;
      lv[x.v]=(lv[x.v]||0)+1;const off=any.some(t=>t.off),miss=t=>t?+t.x||0:0,yw=t=>t&&miss(t)>0&&t.b<2,n=miss(s[0])+miss(s[1]),l=any.map(t=>t.l||'').sort().pop();
      if(off)continue;
      if(yw(s[0])||yw(s[1]))([s[0],s[1]].some(t=>t&&miss(t)&&!t.b)?a:b).push([x,n,l]);   // a：まちがえたまま　b：1 回 正解した
      else if(yw(s[2]))c.push([x,miss(s[2]),l]);                                          // 「書き」だけ まちがえた言葉は あと
      else (n+miss(s[2])?back:seen).push(x)}
    const o=l=>l.sort((p,q)=>q[1]-p[1]||(p[2]<q[2]?1:p[2]>q[2]?-1:0)).map(x=>x[0]);
    const top=+(Object.entries(lv).sort((p,q)=>q[1]-p[1])[0]||[3])[0];                     // 足りないとき：前にやった言葉。なければ、いちばん多く勉強した学年（記録がなければ 小3）
    return {weak:o(a).concat(o(b),o(c)),back,other:seen.length>=16?seen:seen.concat(W.filter(x=>x.v===top&&!['k','y','w'].some(g=>st[g+':'+x.id])))}},
  // 読みが同じ言葉・同じ漢字の言葉を、1 回のゲームに いっしょに出さない
  clash:(a,b)=>a.w===b.w||yomi(a).some(r=>yomi(b).includes(r)),
  snd:x=>`../../kanji/audio/${x.a||x.id}_w.mp3`,
  face:(x,s,esc)=>{const t=s?x.r:x.w,h=t.length>5?Math.ceil(t.length/2):0;   /* 6 文字からは 2 行 */return `<b style="--n:${Math.max(3,h||t.length)}">${h?esc(t.slice(0,h))+'<br>'+esc(t.slice(h)):esc(t)}</b>`},
  silent:s=>s===0,                                   // 漢字のカードは、そろうまで 声を出さない（読みの答えが分かるため）
  msg:(x,esc)=>`<span>${esc(x.w)}</span><span>${esc(x.r)}</span><small lang="en">${esc(x.me)}</small>`,
  row:(x,esc)=>`<span><b>${esc(x.w)}</b>　${esc(x.r)}<small lang="en">${esc(x.me)}</small></span>`
};
})();
