/* Catch Me If You Can（goodnight.html）の 記録を 表に ためて、PC と iPhone で 合わせる（2026-12-29）。部品は ../kiroku/kiroku.js。
   合わせ方：1 語ごとに、答えた 日時の 一覧を つなげて 古い順に ならべ、「できた・まちがえた・もう1回」を 決めなおす。何回 合わせても 同じに なる。
   DB.kr = {n: 表の 何番まで 受け取ったか, b: 「つなぐ前の 記録」を もう 合わせた 機械, rs: {名前: 記録を ぜんぶ 消した 日時}} */
(function(){
if(!window.KR)return;
const BASE='kiroku-base-catch',kr=()=>DB.kr??={n:0,b:[],rs:{}};
// 2 つの 機械の 同じ 言葉の 記録（rec の 形）を 1 つに する
function merge(r,q){
  if(!r)return q;
  const L=new Map();for(const x of [...(r[4]||[]),...(q[4]||[])])L.set(x[0],x);
  const log=[...L.values()].sort((a,b)=>a[0]-b[0]),n=(l,v)=>(l||[]).filter(x=>x[1]===v).length;
  // 日時の ない 古い 回数（log に のっていない分）は、たす
  const right=n(log,1)+(r[0]-n(r[4],1))+(q[0]-n(q[4],1)),wrong=n(log,0)+(r[1]-n(r[4],0))+(q[1]-n(q[4],0));
  const run=Math.max(r[7]||0,q[7]||0),A=[r,q].filter(x=>(x[7]||0)===run),z=A.reduce((a,b)=>b[3]>a[3]?b:a),f=A.map(x=>x[8]||0);
  return [right,wrong,z[2],z[3],log.slice(-60),1,A.some(x=>x[6])?1:0,run,f.some(x=>!x)?0:Math.min(...f)]}
function put(kid,w,q){const o=DB.rec[kid];if(!o||q[3]<=(kr().rs[kid]||0))return;o[w]=merge(o[w],q)}
const hist=(kid,x)=>{const h=DB.hist[kid];if(!h)return;h.push(x);h.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);if(h.length>120)h.splice(0,h.length-120)};
const cyc=(kid,g,c)=>{if(DB.cyc[kid]&&c>(DB.cyc[kid][g]||0))DB.cyc[kid][g]=c};
function wipe(kid,t){if(!DB.rec[kid]||t<=(kr().rs[kid]||0))return;kr().rs[kid]=t;const d=new Date(t),p=x=>String(x).padStart(2,'0'),day=`${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`;
  for(const w in DB.rec[kid]){const r=DB.rec[kid][w];if(r[3]<=t){delete DB.rec[kid][w];continue}
    const l=(r[4]||[]).filter(x=>x[0]>t),ok=l.filter(x=>x[1]).length;DB.rec[kid][w]=[ok,l.length-ok,r[2],r[3],l,1,ok<l.length?1:0,0,l.length?l[0][0]:r[3]]}
  DB.hist[kid]=DB.hist[kid].filter(x=>x[0]>day);DB.cyc[kid]={}}
const name=w=>BYID[w]?BYID[w].en+'（'+BYID[w].ja+'）':w,grp=w=>BYID[w]?GROUPS[GRP(BYID[w].cat)][0]:'';
const row=(kid,w,t,ok,d)=>({id:`c|${kid}|${w}|${t}`,t,who:kid,k:grp(w),q:name(w),a:ok?'':'まちがえた・にげられた',c:'',ok:ok?1:0,d});
window.KRL={
  // 1 つの 答え（mark の あと）
  ans(kid,w,ok,t){const r=DB.rec[kid][w];KR.add('catch',row(kid,w,t,ok,{w,q:[ok?1:0,ok?0:1,ok?t:0,t,[[t,ok?1:0]],1,ok?0:1,r[7]||0,t],g:GRP(BYID[w].cat)}))},
  game(kid,h){const t=Date.now();KR.add('catch',{id:`c|${kid}|game|${t}`,t,who:kid,k:'1 ゲーム',q:GROUPS[h[3]||0][0],a:'',c:'',ok:'',res:`${h[2]}問中 ${h[1]}`,d:{h}});KR.sync()},
  reset(kid){const t=Date.now();kr().rs[kid]=t;KR.add('catch',{id:`c|${kid}|reset|${t}`,t,who:kid,k:'きろくを ぜんぶ 消した',q:'',a:'',c:'',ok:'',res:'',d:{x:t}});KR.sync()}};
function line(){const e=document.getElementById('krSt');if(e)e.textContent='☁️ PC と iPhone を そろえる：'+KR.status('catch').t}
let base=null;
function mk(){base=base||localStorage.getItem(BASE);if(!base){base=JSON.stringify({rec:DB.rec,hist:DB.hist,cyc:DB.cyc});try{localStorage.setItem(BASE,base)}catch(e){}}return base}
KR.start({app:'catch',
  // つなぐ 前の 記録。1 問ずつの 行は 見るため だけ（中身なし）。合わせるのは「続き」に 入れる ひとまとめ
  // ひとまとめは、はじめて 送る 前に 1 回だけ 作る（ほかの 機械の 分を 合わせる 前・あとから 答える 前。12/31）。送りなおしも これを 使うので、あとから 答えた 分は「中身つきの 行」で 届く
  async all(fresh){if(fresh){base=null;localStorage.removeItem(BASE)}
    const o=[],r=JSON.parse(mk()).rec;for(const kid of KIDS)for(const w in r[kid])for(const x of r[kid][w][4]||[])o.push(row(kid,w,x[0],x[1],null));return o.sort((a,b)=>a.t-b.t)},
  state(first){if(!first){base=null;localStorage.removeItem(BASE);return null}return {'*':mk()}},
  from:()=>kr().n,
  apply(rows,sts,n){
    for(const x of sts){if(kr().b.includes(x.dev))continue;const b=JSON.parse(x.s);kr().b.push(x.dev);
      for(const kid of KIDS){for(const w in (b.rec||{})[kid]||{})put(kid,w,b.rec[kid][w]);const lim=kr().rs[kid]||0;if(!lim)for(const h of (b.hist||{})[kid]||[])hist(kid,h);if(!lim)for(const g in (b.cyc||{})[kid]||{})cyc(kid,g,b.cyc[kid][g])}}
    for(const {who,d} of rows){if(!KIDS.includes(who)||!d)continue;
      if(d.x)wipe(who,d.x);else if(d.h)hist(who,d.h);else if(d.w&&d.q){put(who,d.w,d.q);cyc(who,d.g||0,d.q[7]||0)}}
    kr().n=n;save();
    if($('#s-start').classList.contains('on'))renderStart();if($('#s-stats').classList.contains('on'))renderStats()},
  done:line});
const a=document.createElement('a');a.href='../kiroku/';a.id='krSt';a.style.cssText='display:block;margin:10px 0;font-size:15px;color:inherit';$('#stCopy').before(a);line();
window.KRLline=line;
})();
