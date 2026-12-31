/* ほかの アプリの 記録を、Google の 表に「ためるだけ」の 部品（2026-12-30 保護者「ほかのアプリの記録も、Google の表にためるようにします」）。
   つかい方：アプリの さいごに <script src="../kiroku/kiroku.js"></script><script src="../kiroku/okuri.js" data-app="sansu"></script>
   アプリの 中身は かえない。「答えた」ときに 動く 関数を 外から 見て、1 行 送るだけ。続きは そろえない（そろえるのは おやこ えいご と Catch だけ）。
   つないで いない 機械では 何も 送らない。漢字メモリーカード（奥さまも 使う）と 隼図の復習カード（大人用）には 入れない。イーリンの アプリは 別の 表 */
(function(){
'use strict';
const app=document.currentScript.dataset.app,DARE='kiroku-dare-v1',NK='kiroku-n-'+app,HK='kiroku-mae-'+app,NAMES=['みな','まな','りな'];
if(!window.KR)return;
const get=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const json=(k,d)=>{try{return JSON.parse(get(k,''))||d}catch(e){return d}};
const $=s=>document.querySelector(s),nashi='（だれか）',onn=()=>{const c=KR.conn();return !!c&&!c.off},tame=()=>!!KR.conn();   // tame＝「この 機械では やめる」の 間も ためて おく（また つないだ ときに 送る。Catch・おやこ えいごと 同じ。12/31）
let n=0,tm=0,last=null;
const row=(t,o)=>({id:o.id||[app,KR.dev().id,t,n++].join('|'),t,who:o.who||window.KO_WHO||get(DARE,'')||nashi,k:o.k||'',q:String(o.q==null?'':o.q),a:String(o.a==null?'':o.a),c:String(o.c==null?'':o.c),ok:o.ok==null?'':o.ok?1:0,res:o.res||''});
// 1 つの 答え。15 びょう あいたら 送る（画面を とじる・かくす ときは すぐ）
function log(o){if(!tame())return;last=row(Date.now(),o);KR.add(app,last);clearTimeout(tm);tm=setTimeout(KR.sync,15000)}
// 「おしまちがえた」：まだ 送って いなければ 消す。もう 送った あとなら、取り消しの 行を 足す
function undo(){if(!last)return;const k='kiroku-out-'+app,q=json(k,[]),i=q.findIndex(x=>x.id===last.id);
  if(i>=0&&!KR.busy()){q.splice(i,1);set(k,JSON.stringify(q))}else log({k:last.k,q:last.q,res:'ひとつ前は おしまちがい',who:last.who});last=null}
// アプリの 関数 f を、前（b）と 後（a）で 見る
function see(f,b,a){const g=window[f];if(typeof g!=='function'){console.warn('kiroku: '+f+' が ない');return}
  window[f]=function(...x){let s;try{s=b&&b(...x)}catch(e){console.warn('kiroku',e)}const r=g.apply(this,x);try{if(a)a(s,...x)}catch(e){console.warn('kiroku',e)}return r}}
const re=x=>x?'（やりなおし）':'';

/* アプリごと：at＝「だれが やる？」を 出す 所（最初の 画面だけ）、own＝名前は アプリの ものを 使う、start＝見る 所、mae＝つなぐ 前の 記録 */
const QZ={own:1,at:()=>[$('#childSel')&&$('#childSel').closest('.topbar'),'afterend'],
  start(){see('answer',o=>({it:SES.q[SES.i],o}),s=>{const w=s.it.w;log({who:child().name,k:CATS[w.cat-1][0]+re(s.it.retry),q:w.en+'（'+w.ja+'）',a:s.o?s.o.en:'わからない',c:w.en,ok:!!s.o&&s.o.id===w.id})});
    see('finish',()=>log({who:child().name,k:'1 かい',res:`${SES.total}問中 ${SES.correct}`}))},
  mae:()=>DB.children.flatMap(c=>(DB.sessions[c.id]||[]).map(s=>({t:s.t,who:c.name,k:'1 かい',res:`${s.n}問中 ${s.c}`,id:c.id})))};
const FOE={go:'ダイナモ',nam:'カラミティ',mask:'マスク',titan:'タイタン',boss:'うちゅうの ボス',puppet:'あやつり人形',axo:'うちゅうの りょうり',cinder:'ダンス',store:'コンビニ',fund:'ファンド',alien:'うちゅうじん',micro:'アメーバ'};
const APPS={
  sansu:{at:()=>[$('#app>h1'),'afterend'],start(){
    const nm=()=>MODES.find(m=>m.id===G.id).name;
    see('answer',()=>{if(!G||G.lock||!G.inp)return;const q=G.qs[G.i];log({k:nm()+re(G.i>=N),q:q.slice(0,3).join(' ')+(q.includes('□')?' = 10':''),a:G.inp,c:q[3],ok:Number(G.inp)===q[3]})});
    see('finish',()=>log({k:nm(),res:`${N}問中 ${G.ok}・${sec(Date.now()-G.t0-G.off)}びょう`}))}},
  hantai:{at:()=>[$('#reset')&&$('#app>h1'),'afterend'],start(){
    const w=(p,s)=>{const x=p[1+s];return lang==='ryo'?x[0]+' '+x[2]:x[lang==='ja'?0:2]},nm=()=>({ja:'にほんご',en:'えいご',ryo:'にほんごと えいご'})[lang];
    see('judge',g=>log({k:nm()+re(cur.miss),q:w(cur.p,cur.f),a:g?'せいかい':'まちがい',c:w(cur.p,1-cur.f),ok:g}));
    see('back',()=>{if(undoOk())undo()});const undoOk=()=>{const b=document.getElementById('undo');return !!b&&!b.disabled}}},
  debate:{at:()=>[$('#main>.prog'),'afterend'],start(){
    let mae;document.addEventListener('click',()=>{mae=DB.done[DB.last]},true);   // アプリの 2 度押しよけで 変わらなかった ときは、行を 足さない（12/31）
    document.addEventListener('click',e=>{if(!e.target.closest||!e.target.closest('#done')||DB.done[DB.last]===mae)return;const i=DB.last,t=TOPICS.find(x=>x.n===i);
      if(DB.done[i])log({k:'お題 '+i,q:t.ja.replace(/\{([^|{}]+)\|[^{}]+\}/g,'$1'),a:'できた',ok:1});else if(last)undo();else log({k:'お題 '+i,res:'「できた」を けした'})})},
    mae:()=>Object.keys(DB.done).filter(i=>DB.done[i]>1e12).map(i=>({t:DB.done[i],k:'お題 '+i,q:(TOPICS.find(x=>x.n===+i)||{ja:''}).ja.replace(/\{([^|{}]+)\|[^{}]+\}/g,'$1'),a:'できた',ok:1,id:i}))},
  hyogen:{at:()=>[$('#qz')&&$('#qz').closest('.bar'),'afterend'],start(){
    let s=null,done=null;const of=id=>C.find(c=>c.id===id)||{title:id};
    document.addEventListener('click',e=>{s=e.target.closest&&e.target.closest('.ch')&&Q&&Q.list.length?{id:Q.list[0],again:!!Q.again[Q.list[0]]}:null},true);
    document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.ch'),r=$('#rs');if(!b||!s||!r||!r.textContent||r===done)return;done=r;const y=$('.ch.ok');
      log({k:'クイズ'+re(s.again),q:of(s.id).title,a:b.dataset.o,c:y?y.dataset.o:'',ok:!!y&&y===b})});
    see('show',null,(_,i)=>log({k:'まんが',q:C[i].title,res:'よんだ'}))},
    mae:()=>Object.keys(rec).flatMap(i=>(rec[i].log||[]).map(x=>({t:x[0],k:'クイズ',q:(C.find(c=>c.id===i)||{title:i}).title,ok:x[1],id:i})))},
  quiz300:QZ,french:QZ,
  phonics:{own:1,at:()=>[$('.links'),'beforebegin'],start(){see('logAnswer',null,(_,l,p,q,a,c)=>{const z=/^(ことば|おわり)/.test(p);log({who:childName(),k:l+' '+p,q,a:z?'':a,c:z?'':c,ok:z?null:a===c,res:z?a:''})})},
    mae:()=>{const m={};return json('phonics_log',[]).map(r=>{const t=+new Date(r.time),z=/^(ことば|おわり)/.test(r.part),i=(r.child||0)+'-'+t;m[i]=(m[i]||0)+1;return {t,who:r.name,k:r.lesson+' '+r.part,q:r.question,a:z?'':r.answer,c:z?'':r.correct,ok:z?null:r.answer===r.correct,res:z?r.answer:'',id:(r.child||0)+'-'+m[i]}})}},
  muaythai:{at:()=>[mode==='moves'&&$('main>.tabs'),'afterend'],start(){let f=null;
    see('answer',()=>{const q=quiz&&quiz.cur;return q&&{q,qz:quiz}},(s,ok)=>{if(!s)return;const m=s.q.part||s.q.mv;log({k:s.q.part?'クイズ（からだ）':'クイズ（わざ）',q:m.en+'（'+m.ja+'）',ok});
      if(s.qz.i>=s.qz.qs.length)log({k:'クイズ',res:`${s.qz.qs.length}問中 ${s.qz.res.filter(Boolean).length}`})});
    see('win',()=>log({k:'たたかう',q:FOE[fight.foe]||fight.foe,res:'かった'}));see('lose',()=>log({k:'たたかう',q:FOE[fight.foe]||fight.foe,res:'まけた'}));
    setInterval(()=>{const x=fight&&fight.foe;if(x&&x!==f)log({k:'ぼうけん',q:FOE[x]||x,res:'ここまで きた'});f=x},1000)}}};
const A=APPS[app];if(!A)return;
A.start();

/* ---- 「だれが やる？」と、つなぐ 入口（最初の 画面にだけ 出す） ---- */
const bar=document.createElement('div');bar.id='krBar';bar.style.cssText='margin:10px 0;padding:8px 12px;font-size:15px;line-height:1.6;text-align:left;color:#4b5563;background:rgba(255,255,255,.75);border-radius:12px';
bar.addEventListener('click',e=>{if(!e.target.closest('a'))e.stopPropagation();const b=e.target.closest('button[data-dare]');if(b){set(DARE,b.dataset.dare);draw(1)}});
let shown='';
function draw(force){const on=onn(),w=get(DARE,''),s=KR.status(app),v=[on,tame(),w,s.t].join();if(v===shown&&!force)return;shown=v;
  let h='';if(tame()&&!A.own&&!window.KO_WHO)h='<span style="font-weight:700">だれが やる？</span> '+NAMES.map(x=>`<button data-dare="${x}" aria-pressed="${x===w}" style="display:inline-block;width:auto;min-height:0;margin:2px 4px;padding:8px 16px;border-radius:999px;border:2px solid ${x===w?'#2f7de1':'#cbd5e1'};background:${x===w?'#2f7de1':'#fff'};color:${x===w?'#fff':'#1f2933'};font-weight:700;font-size:16px;line-height:1.3;font-family:inherit;box-shadow:none">${x}</button>`).join('')+'<br>';
  const f=document.getElementById('krForm');if(f&&bar.contains(f)&&!force&&!on)return;
  bar.innerHTML=h+`<a href="../kiroku/" style="font-size:12px;color:#6b7280">☁️ きろく（おうちの人）：${on?(s.err?s.t:'おうちの 表に ためて います'):'つないで いません'}</a>`;if(f&&on)bar.append(f)}
function place(){const [e,p]=A.at();if(!e){if(bar.isConnected)bar.remove();return}
  if(p==='afterend'?e.nextElementSibling!==bar:e.previousElementSibling!==bar){draw();e.insertAdjacentElement(p,bar)}}
place();new MutationObserver(place).observe(document.body,{childList:true,subtree:true});

KR.start({app,
  // つなぐ 前の 記録（ある アプリだけ）。はじめて つないだ 時より 前の 分だけ（後の 分は log で 送る。とちゅうで 切れて やり直しても、同じ 番号に なる）
  async all(){let t0=+get(HK,0);if(!t0){t0=Date.now();set(HK,t0)}const s=Math.floor(t0/1000)*1000;
    return (A.mae?A.mae():[]).filter(o=>o.t>1e12&&o.t<s).sort((a,b)=>a.t-b.t).map(o=>row(o.t,Object.assign({},o,{who:o.who||nashi,id:[app,KR.dev().id,'m',o.id,o.t].join('|')})))},
  state:()=>null,from:()=>+get(NK,0),apply(r,s,k){set(NK,k)},done:()=>draw()});
window.OKR={log,undo};
})();
