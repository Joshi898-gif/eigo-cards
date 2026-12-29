/* おやこ えいご・えいけんの 記録を 表に ためて、PC と iPhone で 続きから できるように する（2026-12-29）。部品は ../kiroku/kiroku.js。
   人は 名前で 合わせる（PC と iPhone で 同じ 名前に する）。1 問ずつの 記録は つなげる。進み具合は「続き」として 機械ごとに 1 つ 送り、受け取った 側で 合わせる。
     レッスンの 位置：進んでいる ほう。おうちの人が せっていで 変えたら、あとから 変えた ほう（e＝変えた 日時）
     ふくしゅうの 予定：あとから 答えた ほう ／ とちゅうの レッスン：あとから やった ほう（sT）
     日ごとの 星と 時間：機械ごとに 分けて 持ち（u.dm）、見せるときに たす（krDays） */
window.krDays=u=>{const o={};for(const s of [u.days].concat(Object.values(u.dm||{})))for(const k in s||{}){const a=o[k],b=s[k];
  o[k]=a?{n:a.n+b.n,ms:a.ms+b.ms,ok:a.ok+b.ok,ng:a.ng+b.ng,ls:(a.ls||[]).concat(b.ls||[])}:b}return o};
(function(){
if(!window.KR)return;
const row=(r,who)=>{const w=r.a==='かいた',d={...r};delete d.u;delete d.id;return {id:('o|'+who+'|'+r.t+'|'+r.q).slice(0,120),t:r.t,who,k:r.l+'／'+r.sk+(r.kd?'（'+r.kd+'）':''),q:r.q,a:r.a,c:r.c,ok:w?'':r.ok,res:w?'かいた':'',d}};
const nameOf=id=>(S.users.find(u=>u.id===id)||{}).name;
window.KRlog=r=>{const n=nameOf(r.u);if(n)KR.add('oyako',row(r,n))};
function logs(){return new Promise(res=>{if(!db)return res(memLog.slice());try{const q=db.transaction('log').objectStore('log').getAll();q.onsuccess=()=>res(q.result.concat(memLog));q.onerror=()=>res([])}catch(e){res([])}})}
const playing=()=>typeof R!=='undefined'&&!!R;
function user(name){let u=S.users.find(x=>x.name===name);if(!u){u={id:'u'+Date.now().toString(36)+S.users.length,name,lv:1,pos:{},srs:{},days:{},sess:null};S.users.push(u)}return u}
// とちゅうの レッスンが、ほかの 機械で もう 終わって いたら、つづきは 出さずに 次へ 進む（答えた 記録は 残る）。えいけんの 画面には レッスンの 一覧 LV が ないので、おやこ えいごの 画面で 決める
function owari(u){const z=u.sess;if(typeof LV==='undefined'||!z||!z.adv||playing()&&u.id===S.cur)return false;
  if(((LV[z.lv]||{}).lessons||[]).findIndex(l=>l.id===z.lid)<(u.pos[z.lv]||0)){u.sess=null;return true}return false}
if(window.krReady)krReady.then(()=>{if(S.users.map(owari).some(x=>x)){save();if(document.getElementById('go')&&!document.querySelector('.sheet'))home()}});
function merge(u,q,dev){
  if((q.e||0)>(u.e||0)){u.lv=q.lv;u.pos=q.pos;u.e=q.e}
  else if((q.e||0)===(u.e||0)){u.lv=Math.max(u.lv,q.lv);for(const k in q.pos)u.pos[k]=Math.max(u.pos[k]||0,q.pos[k])}
  for(const k in q.srs){const a=u.srs[k],b=q.srs[k];if(!a||(b.t||0)>(a.t||0)||(b.t||0)===(a.t||0)&&b.due<a.due)u.srs[k]=b}
  if((q.sT||0)>(u.sT||0)&&!(playing()&&u.id===S.cur)){u.sess=q.sess;u.sT=q.sT}
  owari(u);
  (u.dm=u.dm||{})[dev]=q.days||{}}
KR.start({app:'oyako',
  async all(){await window.krReady;const o=[];for(const r of await logs()){const n=nameOf(r.u);if(n&&!r.x)o.push(row(r,n))}return o},   // x＝ほかの 機械から 来た 行
  state(){const o={};for(const u of S.users)o[u.name]=JSON.stringify({lv:u.lv,pos:u.pos,e:u.e||0,srs:u.srs,sess:u.sess||null,sT:u.sT||0,days:u.days});return o},
  from:()=>S.kr||0,
  async apply(rows,sts,n){await window.krReady;
    const none=!S.users.length,add=[];
    if(rows.length){const had=new Set((await logs()).map(r=>r.u+'|'+r.t+'|'+r.q));
      for(const {who,d} of rows){if(!who||!d||!d.t)continue;const u=user(who),k=u.id+'|'+d.t+'|'+d.q;if(had.has(k))continue;had.add(k);add.push({...d,u:u.id,x:1})}}
    if(add.length){if(db)await new Promise((ok,ng)=>{const tx=db.transaction('log','readwrite'),st=tx.objectStore('log');add.forEach(r=>st.add(r));tx.oncomplete=ok;tx.onerror=tx.onabort=()=>ng(tx.error)});else memLog.push(...add)}
    for(const x of sts)merge(user(x.who),JSON.parse(x.s),x.dev);
    S.kr=n;save();
    const g=document.getElementById('go'),sh=document.querySelector('.sheet');
    if(typeof startLesson==='function'&&(g&&!sh||none&&S.users.length)){if(sh)sh.remove();home()}},
  done(){const e=document.getElementById('krSt');if(e)e.textContent=KR.status('oyako').t}});
})();
