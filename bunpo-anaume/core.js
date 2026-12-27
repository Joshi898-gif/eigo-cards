'use strict';
/* 画面に関係しない計算（復習の間隔・出す順番・正解の場所）。漢字よみかきと同じ間隔。tools/test_core.js で試験する */
(function(root){
  // 箱 0〜6。まちがい＝箱 0（あした）。正解で 1 つ上がる。はじめての正解は箱 2（7 日）から
  const STEP=[1,3,7,14,30,60,120], MASTER=4;
  const pad=n=>String(n).padStart(2,'0');
  const dayOf=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
  const addDays=(day,n)=>{const [y,m,d]=day.split('-').map(Number);return dayOf(new Date(y,m-1,d+n,12))};
  function next(st,ok,day){
    const b=!ok?0:!st?2:Math.min(st.b+1,STEP.length-1);
    return {b,due:addDays(day,STEP[b]),n:(st?st.n:0)+1,x:(st?st.x:0)+(ok?0:1),l:day};
  }
  const shuf=(a,rnd)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor((rnd||Math.random)()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  // 出す問題：復習の日が来たもの（どの級でも。まちがえたものを先に）＋えらんだ級の新しいもの。新しいものがあれば 3 割はあけておく。
  // lv＝級（-1 は全部）、k＝文法の項目（-1 は全部）。項目をえらんだときは、復習もその項目だけ
  const inK=(q,k)=>k<0||q.k===k, inL=(q,lv)=>lv<0||q.l===lv;
  function split(Q,state,lv,k,day){
    const due=[],fresh=[];
    for(const q of Q){if(!inK(q,k))continue;const s=state[q.i];if(s){if(s.due<=day)due.push(q)}else if(inL(q,lv))fresh.push(q)}
    return {due,fresh};
  }
  function pick(Q,state,lv,k,n,day,rnd){
    const {due,fresh}=split(Q,state,lv,k,day);
    due.sort((a,b)=>{const p=state[a.i],q=state[b.i];return (p.b>0)-(q.b>0)||(p.due<q.due?-1:p.due>q.due?1:0)});
    const d=due.slice(0,Math.max(0,n-Math.min(fresh.length,Math.ceil(n*.3))));
    return shuf(d.concat(shuf(fresh,rnd).slice(0,n-d.length)),rnd);
  }
  // 項目ごとの成績（はじめの答えだけ。もう一度の分は記録に入っていない）。苦手＝3 問以上やって正解が 7 割より下
  function score(Q,log,kn){
    const by=Object.fromEntries(Q.map(q=>[q.i,q])),r=Array.from({length:kn},()=>({n:0,ok:0}));
    for(const d in log)for(const x of log[d]){const q=by[x[0]];if(q){r[q.k].n++;if(x[1])r[q.k].ok++}}
    r.forEach(x=>{x.p=x.n?Math.round(x.ok/x.n*100):null;x.weak=x.n>=3&&x.ok/x.n<.7});return r;
  }
  // 正解の場所：8 問ごとに 4 つの場所を 2 回ずつ
  function placer(rnd){let bag=[];return ()=>{if(!bag.length)bag=shuf([0,1,2,3,0,1,2,3],rnd);return bag.pop()}}
  function arrange(at,rnd){const r=shuf([1,2,3],rnd);r.splice(at,0,0);return r} // 選択肢の番号の並び。0 が正解
  const csvCell=v=>{let s=String(v==null?'':v);if(/^[=+\-@]/.test(s))s="'"+s;return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s};
  root.Core={STEP,MASTER,dayOf,addDays,next,split,pick,score,placer,arrange,shuf,csvCell};
})(typeof window==='undefined'?module.exports:window);
