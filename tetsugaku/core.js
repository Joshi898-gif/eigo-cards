'use strict';
/* 画面に関係しない計算（復習の間隔・4 択づくり・出す順番）。英単語あなうめ と同じ間隔。tools/test_core.js で試験する */
(function(root){
  // 箱 0〜6。まちがい＝箱 0（あした）。正解で 1 つ上がる。はじめての正解は箱 2（7 日）から
  const STEP=[1,3,7,14,30,60,120],MASTER=4;
  const pad=n=>String(n).padStart(2,'0');
  const dayOf=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
  const addDays=(day,n)=>{const [y,m,d]=day.split('-').map(Number);return dayOf(new Date(y,m-1,d+n,12))};
  function next(st,ok,day){
    const b=!ok?0:!st?2:Math.min(st.b+1,STEP.length-1);
    return {b,due:addDays(day,STEP[b]),n:(st?st.n:0)+1,x:(st?st.x:0)+(ok?0:1),l:day};
  }
  const shuf=(a,rnd)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor((rnd||Math.random)()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  // 意味が近くて、同じ 4 択に並べない組
  const NEAR=[['rational','valid','sound','plausible','deductive','righteous'],['flawed','preposterous'],['rule out','eliminate'],['induction','abduction','inquiry'],['paradox','fallacy'],['assumption','premise'],['resemble','entail'],['推論','帰納','予想'],['論証','結論','前提'],['妥当','健全'],['理性','論証'],['演繹','論証'],['証拠','真理'],['真理','現実'],['対話','反論'],['倫理','公平','価値']];
  // それ以外の組は、各回の [X]（data.js の near）
  const near=(a,b,x)=>NEAR.concat(x||[]).some(g=>g.includes(a)&&g.includes(b));
  const kind=p=>p==='句'?'動':p;
  // 全部の問題。番号：1w-inquiry（英語の言葉）・1j-哲学（日本語の言葉）・1q-0（内容）。c は 4 択のもと（先頭が正解）
  function items(E){
    const eps=E.filter(e=>e.w),out=[];
    for(const e of eps){
      e.q.forEach((x,i)=>out.push({i:e.n+'q-'+i,n:e.n,k:'q',x}));
      e.w.forEach((x,i)=>out.push({i:e.n+'w-'+x.w,n:e.n,k:'w',x,at:i,near:e.near,pool:e.w.filter(y=>y.w!==x.w&&kind(y.p)===kind(x.p)&&!near(x.w,y.w,e.near))}));
      e.j.forEach((x,i)=>out.push({i:e.n+'j-'+x.w,n:e.n,k:'j',x,at:i,near:e.near,pool:e.j.filter(y=>y.w!==x.w&&!near(x.w,y.w,e.near))}));
    }
    return out;
  }
  // まちがいの 3 つ：書いてあればそれ（[D]）。なければ同じ回の、同じ品詞で、意味の遠い言葉から
  function options(it,rnd){
    if(it.k==='q')return it.x.o;
    if(it.x.o)return [it.x.m,...it.x.o];
    const l=shuf(it.pool,rnd),pick=[];
    for(const y of l){if(pick.length<3&&!pick.some(z=>z.m===y.m))pick.push(y)}
    return [it.x,...pick].map(y=>y.m);
  }
  const wants=(it,learn)=>it.k==='q'||learn==='both'||(learn==='en'?it.k==='w':it.k==='j');
  const due=(Q,st,learn,day)=>Q.filter(q=>wants(q,learn)&&st[q.i]&&st[q.i].due<=day).sort((a,b)=>{const p=st[a.i],q=st[b.i];return (p.b>0)-(q.b>0)||(p.due<q.due?-1:p.due>q.due?1:0)});
  const fresh=(Q,st,learn,n)=>Q.filter(q=>q.n===n&&wants(q,learn)&&!st[q.i]);
  function placer(rnd){let bag=[];return ()=>{if(!bag.length)bag=shuf([0,1,2,3,0,1,2,3],rnd);return bag.pop()}}
  function arrange(at,rnd){const r=shuf([1,2,3],rnd);r.splice(at,0,0);return r} // 選択肢の番号の並び。0 が正解
  const csvCell=v=>{let s=String(v==null?'':v);if(/^[=+\-@]/.test(s))s="'"+s;return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s};
  root.Core={STEP,MASTER,dayOf,addDays,next,items,options,due,fresh,wants,placer,arrange,shuf,csvCell};
})(typeof window==='undefined'?module.exports:window);
