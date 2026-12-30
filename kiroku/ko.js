/* 「ホームスクール みな」「ホームスクール まな」の 中で 開いた アプリを、その子に 固定する（2026-12-30 保護者「ホームスクール　みな」「もうひとつは、ホームスクール　まな。アプリは同じで」）。
   各アプリの <head> の いちばん はじめに 読む。わく（mina/ mana/ の ko-waku.js）の 中で ない ときは、今までと 同じ。
   ・名前の ある アプリ：開く たびに、えらんで いる 子を この子に する（読む ときに 差しかえる。ほかの 子の 記録は さわらない）
   ・名前の ない アプリ（さんすう など）：保存の 名前の うしろに「@みな」を つけて、子どもごとに 分ける
   ・「きろくしないで あそぶ」：保存は この 画面の 中だけ。表にも 送らない */
(function(){
'use strict';
let K=null;try{if(window.top!==window)K=window.top.KO||null}catch(e){}
const P=location.pathname.replace(/index\.html$/,''),dir=(P.match(/([^/]+)\/[^/]*$/)||[])[1]||'',top_=!!document.currentScript.dataset.top;
const SP=Storage.prototype,G=SP.getItem,S=SP.setItem,D=SP.removeItem,L=window.localStorage,raw=k=>G.call(L,k);
if(!K){   // わくの 外。この 機械で ひみつの絵を きめて あれば、入口へ 案内する（わざと ふつうの ほうから 入って、みな で やらない ように）
  let on=0;try{on=raw('kiroku-himitsu-v1')&&!sessionStorage.getItem('kiroku-oya')}catch(e){}
  if(on&&!top_)document.addEventListener('DOMContentLoaded',()=>{
    const d=document.createElement('div');d.id='koDore';d.style.cssText='position:fixed;inset:0;z-index:2147483000;background:#FFF8E7;color:#27304A;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;font-family:"Hiragino Maru Gothic ProN","Meiryo",sans-serif';
    const b=(h,t,c)=>`<a href="../${h}/" target="_top" style="display:block;width:min(320px,80vw);padding:26px 0;border-radius:24px;background:${c};color:#fff;font-size:34px;font-weight:700;text-align:center;text-decoration:none">${t}</a>`;
    d.innerHTML='<div style="font-size:26px;font-weight:700">だれが やる？</div>'+b('mina','みな','#D9538A')+b('mana','まな','#2F7FC4')+'<button id="koOya" style="margin-top:40px;border:0;background:none;color:#8a8f9e;font-size:14px;padding:12px">おうちの人</button>';
    for(const e of ['keydown','keyup'])addEventListener(e,x=>{if(d.isConnected&&!d.contains(x.target))x.stopImmediatePropagation()},true);
    document.body.append(d);d.querySelector('#koOya').onclick=async()=>{const v=prompt('おうちの人の 番号（4 けた）');if(v==null)return;
      const h=JSON.parse(raw('kiroku-himitsu-v1')),x=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(h.s+'|'+v));
      if(Array.from(new Uint8Array(x),n=>n.toString(16).padStart(2,'0')).join('')===h.pin){sessionStorage.setItem('kiroku-oya','1');d.remove()}else alert('番号が ちがいます')}});
  return}
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
for(const e of ['pointerdown','keydown'])addEventListener(e,()=>K.touch(),true);
if(top_){document.addEventListener('DOMContentLoaded',()=>K.home(document));return}
const {who,free}=K.enter(/goodnight/.test(P)?'catch':dir),NS=['sansu','hantai','debate','hyogen','muaythai'].includes(dir);
window.KO_WHO=who;window.KO_FREE=free;
const id='k-'+(who==='みな'?'mina':'mana'),js=s=>{try{return JSON.parse(s)}catch(e){return null}};
// 読む ときの 差しかえ
const quiz=s=>{let d=js(s);if(!d||!d.children||!d.active)d={children:[],active:'',settings:{per:10},progress:{},sessions:{},days:{}};
  let c=d.children.find(x=>x.name===who);
  if(!c){const o=d.children[0];   // はじめから ある「こども」に 記録が なければ、その子に する
    if(d.children.length===1&&o.name==='こども'&&!Object.keys((d.progress||{})[o.id]||{}).length&&!((d.sessions||{})[o.id]||[]).length){c=o;c.name=who}else{c={id,name:who};d.children.push(c)}
    for(const [k,v] of [['progress',{}],['sessions',[]],['days',{}]]){d[k]=d[k]||{};d[k][c.id]=d[k][c.id]||v}}
  d.active=c.id;return JSON.stringify(d)};
const PATCH={'eigo-quiz300-v1':quiz,'francais-quiz-v1':quiz,
  'eigo-goodnight-v1':s=>{const d=js(s)||{};d.active=who;return JSON.stringify(d)},
  'oyako-eigo-v1':s=>{let d=js(s);if(!d||!d.users)d={users:[],cur:null,slow:false};let u=d.users.find(x=>x.name===who);
    if(!u){u={id:'u'+id,name:who,lv:1,pos:{},srs:{},days:{},sess:null};d.users.push(u)}d.cur=u.id;return JSON.stringify(d)}};
const mem=new Map(),key=k=>NS&&!String(k).startsWith('kiroku-')?k+'@'+who:String(k);
SP.getItem=function(k){if(this!==L)return G.call(this,k);k=key(k);const v=free&&mem.has(k)?mem.get(k):G.call(L,k);return PATCH[k]?PATCH[k](v):v};
SP.setItem=function(k,v){if(this!==L)return S.call(this,k,v);k=key(k);if(free)mem.set(k,String(v));else S.call(L,k,v)};
SP.removeItem=function(k){if(this!==L)return D.call(this,k);k=key(k);if(free)mem.set(k,null);else D.call(L,k)};
if(free&&window.IDBFactory)IDBFactory.prototype.open=function(){throw new Error('きろくしない')};
if(dir==='phonics'){const n=js(L.getItem('phonics_names'))||['1 ばん','2 ばん','3 ばん'];let i=n.indexOf(who);
  if(i<0){const log=js(L.getItem('phonics_log'))||[];   // まだ だれも つかって いない「1 ばん」などが あれば、その子に する
    i=n.findIndex((x,k)=>/^\d ばん$/.test(x)&&!L.getItem('phonics_done_'+k)&&!log.some(r=>r.child===k||typeof r.child!=='number'&&r.name===x));if(i<0)i=n.length;n[i]=who;L.setItem('phonics_names',JSON.stringify(n))}
  const g=SP.getItem;SP.getItem=function(k){return this===L&&k==='phonics_child'?String(i):g.call(this,k)}}
// ほかの 子に かえる ボタンは 出さない
const st=document.createElement('style');st.textContent='#names,#stNames,#childSel,#newChild,#addChild,#renameChild,#delChild,#delChildConfirm,#usr,header>.who,.chip#who,.pbtn[data-u],.pbtn[data-u]~*,#nn,#na{display:none!important}';
document.head.append(st);
})();
