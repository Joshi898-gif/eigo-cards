/* 記録を Google の表に ためて、PC と iPhone の 続きを そろえる 部品（2026-12-29 保護者の指定「案1で作る」）。
   おやこ えいご（oyako）と Catch Me If You Can（quiz300/goodnight.html）が 読む。つなぐ ページは kiroku/index.html。
   つないだ 機械だけが 送る・受け取る。つなぐ先と 合い言葉は この機械の 中だけ（公開する ファイルには 書かない）。
   使い方：KR.start({app, all(), state(first), from(), apply(rows,states,n)})、答えるたびに KR.add(...)、くぎりで KR.sync()
     all()   つなぐ 前からの 記録（はじめの 1 回だけ 送る）
     state() この機械の「続き」。{名前: 文字} で返す。変わったときだけ 送る
     apply() ほかの 機械の 記録を 合わせる。n（どこまで 受け取ったか）も いっしょに 保存すること */
window.KR=(function(){
'use strict';
const CK='kiroku-tsunagi-v1',DK='kiroku-kikai-v1',OUT=a=>'kiroku-out-'+a;
const rd=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const okUrl=u=>/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(u)||location.hostname==='localhost'&&/^http:\/\/localhost:\d+\//.test(u);
const conn=()=>{const c=rd(CK,null);return c&&c.k&&okUrl(c.u)?c:null};
const upd=f=>{const c=rd(CK,null);if(c){f(c);wr(CK,c)}};
const guess=()=>{const u=navigator.userAgent;return /iPhone/.test(u)?'iPhone':/iPad/.test(u)||/Macintosh/.test(u)&&navigator.maxTouchPoints>1?'iPad':/Android/.test(u)?'Android':'パソコン'};
function dev(){let d=rd(DK,null);if(!d||!d.id){d={id:Array.from(crypto.getRandomValues(new Uint8Array(8)),x=>'abcdefghijkmnpqrstuvwxyz23456789'[x%32]).join(''),n:guess()};wr(DK,d)}return d}
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return s.length+':'+h};
let A=null,run=null,last=0;
async function post(c,b){const body=JSON.stringify(b),ab=new AbortController(),tm=setTimeout(()=>ab.abort(),45000);
  try{return await (await fetch(c.u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body,keepalive:new Blob([body]).size<60000,signal:ab.signal})).json()}catch(e){return {ok:false,e:'net'}}finally{clearTimeout(tm)}}
async function go(){
  const c0=conn(),app=A&&A.app;if(!c0||!app||c0.off)return;
  const D=dev();let hist=[],first=(c0.first||{})[app]!==2;
  if(first){upd(c=>{(c.first=c.first||{})[app]=1});hist=await A.all()}   // 1＝はじめの 送りの とちゅう。ここから あとの 答えは add で たまる
  for(let i=0;i<500;i++){
    const c=conn();if(!c||c.off||c.k!==c0.k)return;
    const end=hist.length<=200,h=hist.slice(0,200),q=rd(OUT(app),[]).slice(0,200),add=h.length?h:q,put={},hs={};
    if(end){const s=A.state(first)||{};for(const w in s){const x=hash(s[w]);if(((c.put||{})[app+'|'+w])!==x){put[w]=s[w];hs[app+'|'+w]=x}}}
    const from=A.from(),z=await post(c,{k:c.k,dev:D.id,dn:D.n,app,add,put,from});
    if(!z||!z.ok){upd(c=>{(c.err=c.err||{})[app]=z&&z.e||'net'});return}
    if(z.r.length||z.st.length||z.n!==from)await A.apply(z.r.map(x=>({who:x[0],d:JSON.parse(x[1])})),z.st,z.n);
    if(h.length)hist=hist.slice(200);
    else if(add.length){const s=new Set(add.map(x=>x.id));wr(OUT(app),rd(OUT(app),[]).filter(x=>!s.has(x.id)))}
    if(first&&end){first=false;upd(c=>{c.first[app]=2})}
    upd(c=>{c.put=Object.assign(c.put||{},hs);(c.at=c.at||{})[app]=Date.now();(c.err=c.err||{})[app]=''});
    if(!hist.length&&!first&&!z.more&&!rd(OUT(app),[]).length)return}}
function sync(){if(!A||!conn())return Promise.resolve();last=Date.now();return run=run||go().catch(e=>{console.warn('kiroku',e)}).finally(()=>{run=null;if(A&&A.done)A.done()})}
function start(a){A=a;setTimeout(sync,300);
  addEventListener('online',sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden||Date.now()-last>20000)sync()})}
// 1 つの 答え。つないで いない 機械では 何もしない（つないだ とき all() で まとめて 送る）
function add(app,row){const c=rd(CK,null);if(!c||!(c.first||{})[app])return;const q=rd(OUT(app),[]);q.push(row);wr(OUT(app),q)}
function read(s){try{const b=(String(s).split('#t=')[1]||'').trim().replace(/-/g,'+').replace(/_/g,'/'),z=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(b),x=>x.charCodeAt(0))));return z&&z.k&&okUrl(z.u)?{u:z.u,k:String(z.k)}:null}catch(e){return null}}
function connect(z,name){const o=rd(CK,null),d=dev();d.n=String(name||d.n).slice(0,20);wr(DK,d);
  if(o&&o.k===z.k){o.u=z.u;delete o.off;wr(CK,o)}else wr(CK,{u:z.u,k:z.k,first:{},put:{},at:{},err:{}})}
const link=()=>{const c=conn();if(!c)return '';return location.origin+location.pathname.replace(/[^/]*\/[^/]*$/,'')+'kiroku/?openExternalBrowser=1#t='+btoa(JSON.stringify({u:c.u,k:c.k})).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const E={key:'合い言葉が ちがいます。つなぐ リンクを もう一度 開いて ください',busy:'こんで います。あとで 自動で 送ります',net:'いまは 送れませんでした。あとで 自動で 送ります',data:'送れない 記録が ありました',big:'記録が 大きすぎて 送れません'};
function status(app){const c=conn();if(!c||c.off)return {on:false,t:'つないで いません（記録は この機械の 中だけ）'};
  const at=(c.at||{})[app],er=(c.err||{})[app],n=rd(OUT(app),[]).length,d=at&&new Date(at),z=x=>String(x).padStart(2,'0');
  return {on:true,err:er||'',t:er?(E[er]||E.net):at?'つながって います（さいごに そろえた：'+(d.getMonth()+1)+'/'+d.getDate()+' '+d.getHours()+':'+z(d.getMinutes())+(n?'、まだ 送って いない 記録 '+n+' 件':'')+'）':'つながって います（これから 送ります）'}}
return {start,add,sync,read,connect,conn,dev,link,status,off:v=>upd(c=>{if(v)c.off=1;else delete c.off}),busy:()=>!!run}})();
