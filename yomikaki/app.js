'use strict';
const KEY='kanji-yomikaki-v1', C=window.Core, ALL=window.KDATA, CARDS=ALL.filter(c=>!c.z), BY=Object.fromEntries(ALL.map(c=>[c.i,c]));   // z：元の漢字カードから消えた言葉（もう出さない。記録では読める）
const WCARDS=CARDS.filter(c=>c.g<10);
const GN=['','小1','小2','小3','小4','小5','小6','中1','中2','中3','高校'];
const app=document.getElementById('app'), ov=document.getElementById('ov'), ts=document.getElementById('ts');
const today=()=>C.dayOf(new Date());
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* {漢字|よみ} → ruby */
const R=s=>esc(s).replace(/\{([^|{}]+)\|([^|{}]+)\}/g,'<ruby>$1<rt>$2</rt></ruby>');
const plain=s=>s.replace(/\{([^|{}]+)\|([^|{}]+)\}/g,'$1');
const KJ=/[㐀-鿿々]|[\uD840-\uD87F][\uDC00-\uDFFF]/g;
/* 答えの漢字が入っている言葉は、かなにして見せる（答えが見えないように） */
const hideK=(s,c)=>{const ks=c.w.match(KJ)||[];return s.replace(/\{([^|{}]+)\|([^|{}]+)\}/g,(m,a,b)=>ks.some(k=>a.includes(k))?b:m)};
/* 読みの問題：ほかの漢字にふりがな。答えと同じ漢字の言葉には付けない */
const readRuby=(s,c,on)=>{const ks=c.w.match(KJ)||[];return s.replace(/\{([^|{}]+)\|([^|{}]+)\}/g,(m,a)=>!on||ks.some(k=>a.includes(k))?a:m)};
const wday=d=>{const [y,m,n]=d.split('-').map(Number);return '日月火水木金土'[new Date(y,m-1,n).getDay()]};
const md=d=>{const p=d.split('-').map(Number);return p[1]+'/'+p[2]};
const mdw=d=>md(d)+'（'+wday(d)+'）';

/* ── 記録 ── 書くたびに新しく読んでから直す（別のタブと上書きし合わないように） */
let broken=false;
function fix(d){
  if(!d||typeof d!=='object'||!Array.isArray(d.users))d={v:1,users:[],cur:0};
  d.users=d.users.filter(u=>u&&typeof u==='object'&&u.id!=null).map(u=>Object.assign({name:'?',gr:1,gw:1,n:10,ruby:true},u,{r:u.r||{},w:u.w||{},log:u.log||{},W:Array.isArray(u.W)?u.W:[]}));
  return d;
}
function load(){try{const s=localStorage.getItem(KEY);return fix(s?JSON.parse(s):null)}catch(e){broken=true;return fix(null)}}
let DB=load();
function mutate(fn){
  const d=load();const r=fn(d);
  try{localStorage.setItem(KEY,JSON.stringify(d));broken=false}catch(e){broken=true;toast('{記録|きろく}できませんでした。')}
  DB=d;return r;
}
const me=(d=DB)=>d.users.find(u=>u.id===d.cur)||d.users[0];
const mutMe=fn=>mutate(d=>{const u=d.users.find(x=>x.id===SID)||me(d);return u&&fn(u)});
let SID=null;   // いま使っている人。別のタブで人を切りかえても、記録がまざらないように
window.addEventListener('storage',e=>{if(e.key===KEY)DB=load()});

/* ── 小さい部品 ── */
let lockT=0,tt=0;
const lock=()=>{lockT=Date.now()+400};
function show(h,name){stopPlay();app.innerHTML=(broken?'<p class="msg">'+R('この{画面|がめん}では {記録|きろく}を のこせません（プライベートモードなど）。')+'</p>':'')+h;lock();window.scrollTo(0,0);if(name!==show.name_){if(name!=='home'&&show.name_==='home')history.pushState({k:1},'');show.name_=name}}
window.addEventListener('popstate',()=>{ov.innerHTML='';if(show.name_!=='home'){show.name_='home';home()}});
function toast(s){ts.innerHTML='<div class="toast">'+R(s)+'</div>';clearTimeout(tt);tt=setTimeout(()=>ts.innerHTML='',3500)}
function ask(msg,yes,fn,no='やめる'){
  ov.innerHTML='<div class="dlg" role="dialog" aria-modal="true"><div class="box"><p>'+R(msg)+'</p><div class="rows"><button class="go sec" data-a="dlgno">'+R(no)+'</button><button class="go" data-a="dlgyes">'+R(yes)+'</button></div></div></div>';
  ask.fn=fn;lock();
}
const top_=(extra='')=>'<div class="top"><button class="nav" data-a="home">← {もどる}</button>'.replace('{もどる}','もどる')+'<span class="sp"></span>'+extra+'</div>';
const go=(a,t,cls='',d='')=>`<button class="go ${cls}" data-a="${a}" ${d}>${R(t)}</button>`;

/* ── 声 ── 日本語の言葉 w・文 s と 英語の意味 e は漢字カードの音声、英語の文 E は audio/。英語の意味を こちらで直した語（v）だけ audio/ の _me */
const AUDIO_V=2,KAUD=/github\.io$/.test(location.hostname)?'../kanji/audio/':'../漢字カード/audio/';
const aud=(i,k)=>k==='E'||(k==='e'&&BY[i]&&BY[i].v)?'audio/'+i+(k==='E'?'_e':'_me')+'.mp3?v='+AUDIO_V:KAUD+(BY[i]&&BY[i].a||i)+'_'+k+'.mp3?v='+((window.KMOTO||{}).v||1);
const player=new Audio();let seq=0;
function stopPlay(){seq++;try{player.pause()}catch(e){}document.querySelectorAll('.say.on').forEach(b=>b.classList.remove('on'))}
/* 何本か続けて読む。画面が変わるか、ほかのボタンで止まる */
function playSeq(i,ks){
  stopPlay();const my=seq;let n=0,warn=0;
  const step=()=>{
    if(my!==seq||n>=ks.length)return;
    const k=ks[n++],b=app.querySelector(`.say[data-i="${i}"][data-k="${k}"]`),off=()=>b&&b.classList.remove('on');
    if(b)b.classList.add('on');
    player.onended=()=>{off();setTimeout(step,300)};
    player.onerror=()=>{off();if(my!==seq)return;if(!warn++)toast('{声|こえ}を {読|よ}みこめませんでした。');step()};
    player.src=aud(i,k);const p=player.play();if(p&&p.catch)p.catch(off);
  };step();
}
const SAY={w:['{言葉|ことば}','言葉を日本語で聞く'],s:['{文|ぶん}','文を日本語で聞く'],e:['English','言葉の意味を英語で聞く'],E:['English','文を英語で聞く']};
const say=(c,k,t)=>`<button type="button" class="say" data-a="say" data-i="${c.i}" data-k="${k}" aria-label="${SAY[k][1]}">🔊 ${R(t||SAY[k][0])}</button>`;

/* 言葉と文の説明（日本語はふりがなつき・英語） */
function explain(c){
  const full=c.s.replace(/\[([^\]]+)\]/,(m,w)=>'<b class="tg">'+w+'</b>');
  const sent=full.split(/(<b class="tg">.*?<\/b>)/).map(p=>p.startsWith('<b')?'<b class="tg">'+wordRuby(c)+'</b>':R(p)).join('');
  return `<dl class="ex"><dt>${R('{言葉|ことば}の いみ')}</dt><dd><span class="wd">${wordRuby(c)}</span><br>${R(c.m)}<span class="en" lang="en">${esc(c.me)}</span><span class="says">${say(c,'w','{日本語|にほんご}')}${say(c,'e')}</span></dd>
  <dt>${R('{文|ぶん}の いみ')}</dt><dd><span class="sent" style="font-size:22px">${sent}</span><br>${R(c.b)}<span class="en" lang="en">${esc(c.e)}</span><span class="says">${say(c,'s','{日本語|にほんご}')}${say(c,'E')}</span></dd></dl>`;
}
const wordRuby=c=>c.p.map(p=>typeof p==='string'?esc(p):`<ruby>${esc(p[0])}<rt>${esc(p[1])}</rt></ruby>`).join('');
const blank=c=>c.p.map(p=>typeof p==='string'?esc(p):`<ruby class="bl">${[...p[2]].map(x=>x==='□'?'<span class="sq"></span>':esc(x)).join('')}<rt>${esc(p[1])}</rt></ruby>`).join('');
const sentWith=(c,f,mid)=>{const [a,b]=c.s.split(/\[[^\]]+\]/);return R(f(a))+mid+R(f(b))};
const blankText=c=>c.p.map(p=>typeof p==='string'?p:p[2]+'（'+p[1]+'）').join('');

/* ── ホーム ── */
const doneR=(u,d)=>(u.log[d]||[]).length;
const pend=u=>new Set(u.W.filter(x=>x.st<2).map(x=>x.i));
const dueN=(st,skip)=>{const t=today();return Object.keys(st).filter(i=>BY[i]&&!BY[i].z&&st[i].due<=t&&!(skip&&skip.has(i))).length};
function prog(cards,st,g){const a=cards.filter(c=>c.g===g),s=a.filter(c=>st[c.i]).length,m=a.filter(c=>st[c.i]&&st[c.i].b>=C.MASTER).length;return {all:a.length,s,m}}
/* 上の切りかえ「読み書き ｜ メモリーカード」。メモリーカードは別のアプリ（漢字アプリ_メモリーカード、公開先 kanji-card/）。
   あちらが公開されたら CARD_OPEN を true にして、こちらも公開しなおす。それまで公開版では何も出さない（切れたリンクにしない） */
const CARD_OPEN=true, WEB=/github\.io$/.test(location.hostname);
const sw=()=>WEB&&!CARD_OPEN?'':`<nav class="sw" aria-label="漢字アプリ"><span class="on" aria-current="page">${R('{読|よ}み{書|か}き')}</span><a href="${WEB?'../kanji-card/':'../漢字アプリ_メモリーカード/index.html'}">メモリーカード</a><a class="ken" href="${FILE?'../漢字アプリ_漢検/index.html':'../kanji-kentei/'}" ${KEN?'':'hidden'}>${R('{漢検|かんけん}')}</a></nav>`;
/* 「漢検」（漢字アプリ_漢検、公開先 kanji-kentei/）は、相手があるときだけ出す */
const FILE=location.protocol==='file:';let KEN=FILE;
if(!FILE)fetch('../kanji-kentei/',{method:'HEAD'}).then(r=>{if(r.ok){KEN=true;document.querySelectorAll('.sw .ken').forEach(a=>{a.hidden=false})}}).catch(()=>{});
function home(){
  DB=load();S=null;
  const u=me();if(!u)return welcome();SID=u.id;
  const t=today(),pr=prog(CARDS,u.r,u.gr),pw=prog(WCARDS,u.w,u.gw),dr=doneR(u,t),left=Math.max(0,u.n-dr);
  const w0=u.W.filter(x=>x.st===0),w1=u.W.filter(x=>x.st===1),tw=u.W.filter(x=>x.d===t);
  const old=w0.filter(x=>x.d!==t);
  let h=`<div class="top"><a class="nav" href="../rina-home/">← 理奈の勉強</a><span class="sp"></span><button class="nav" data-a="users">👤 ${esc(u.name)}</button><button class="nav" data-a="setting">${R('せってい')}</button></div>${sw()}
  <h1>${R('{漢字|かんじ} よみかき')}</h1><p class="sub">${mdw(t)}</p>`;
  if(w1.length)h+=`<div class="box wait"><b>${R('{採点|さいてん}まち')} ${w1.length}${R('{問|もん}')}</b>（${[...new Set(w1.map(x=>x.d))].map(md).join('、')}）${go('grade','{書|か}いた {漢字|かんじ}を {採点|さいてん}する')}</div>`;
  h+=`<div class="two"><div class="box"><div class="big">${R('よみ')} <small>${GN[u.gr]}</small></div>
   <div class="st">${R('きょう')} <b>${dr}</b>${R('{問|もん}')}　${R('ふくしゅう')} <b>${dueN(u.r)}</b>${R('{問|もん}')}<div class="bar"><i style="width:${pr.s/pr.all*100}%"></i></div>${GN[u.gr]}：${pr.all}${R('{語|ご}の うち やった')} ${pr.s}・${R('おぼえた')} ${pr.m}</div>
   ${left?go('read',dr?'つづきを やる（あと '+left+'{問|もん}）':'{今日|きょう}の よみ '+left+'{問|もん}'):go('read','もっと やる '+u.n+'{問|もん}','sec')}</div>
  <div class="box"><div class="big">${R('かき')} <small>${GN[u.gw]}</small></div>
   <div class="st">${R('きょう')} <b>${tw.length}</b>${R('{問|もん}')}　${R('ふくしゅう')} <b>${dueN(u.w,pend(u))}</b>${R('{問|もん}')}<div class="bar"><i style="width:${pw.s/pw.all*100}%"></i></div>${GN[u.gw]}：${pw.all}${R('{語|ご}の うち やった')} ${pw.s}・${R('おぼえた')} ${pw.m}</div>
   ${w0.some(x=>x.d===t)?go('write','つづきを {書|か}く'):tw.length?go('wnew','もっと {書|か}く '+u.n+'{問|もん}','sec'):go('wnew','{今日|きょう}の かき '+u.n+'{問|もん}')}</div></div>`;
  for(const d of [...new Set(old.map(x=>x.d))])h+=`<div class="box">${mdw(d)} ${R('の かきが、まだ {書|か}きおわって いません')}（${old.filter(x=>x.d===d).length}${R('{問|もん}')}）<div class="rows">${go('write','つづきを {書|か}く','sec','data-d="'+d+'"')}${go('wdrop','やめる','sec','data-d="'+d+'"')}</div></div>`;
  h+=`<div class="rows">${go('hist','{毎日|まいにち}の きろく','sec')}${go('weak','にがてな {漢字|かんじ}','sec')}</div>`;
  show(h,'home');
}
const gsel=(id,v,max)=>`<select id="${id}">${GN.slice(1,max+1).map((g,i)=>`<option value="${i+1}" ${i+1===v?'selected':''}>${g}</option>`).join('')}</select>`;
function welcome(){
  show(`<div class="top"><a class="nav" href="../rina-home/">← 理奈の勉強</a></div><h1>${R('{漢字|かんじ} よみかき')}</h1><p class="sub">${R('だれが つかいますか？')}</p><form class="box" data-f="adduser">${userForm()}${go('','はじめる')}</form>`,'home');
}
const userForm=()=>`<label class="f"><span>${R('なまえ')}</span><input type="text" id="nm" maxlength="12" autocomplete="off"></label><label class="f"><span>${R('よみの {学年|がくねん}')}</span>${gsel('gr',1,10)}</label><label class="f"><span>${R('かきの {学年|がくねん}')}</span>${gsel('gw',1,9)}</label>`;
function users(){
  let h=top_()+`<h1>${R('つかう{人|ひと}')}</h1>`;
  for(const u of DB.users)h+=go('pick',(u.id===me().id?'✓ ':'')+u.name.replace(/[{}|]/g,''),u.id===me().id?'':'sec',`data-u="${esc(u.id)}" style="margin:10px 0"`);
  h+=`<details><summary>${R('つかう{人|ひと}を ふやす')}</summary><form class="box" data-f="adduser">${userForm()}${go('','ふやす')}</form></details>`;
  show(h,'users');
}
function setting(){
  const u=me();
  show(top_()+`<h1>${R('せってい')}</h1><div class="box">
  <label class="f"><span>${R('なまえ')}</span><input type="text" id="s_name" maxlength="12" value="${esc(u.name)}"></label>
  <label class="f"><span>${R('よみの {学年|がくねん}')}</span>${gsel('s_gr',u.gr,10)}</label>
  <label class="f"><span>${R('かきの {学年|がくねん}')}</span>${gsel('s_gw',u.gw,9)}</label>
  <label class="f"><span>${R('1{回|かい}の {数|かず}')}</span><select id="s_n">${[5,10,15,20].map(n=>`<option ${n===u.n?'selected':''}>${n}</option>`).join('')}</select></label>
  <label class="f"><input type="checkbox" id="s_ruby" ${u.ruby?'checked':''} style="width:26px;height:26px"> ${R('{問題|もんだい}の {文|ぶん}の、ほかの {漢字|かんじ}に ふりがなを つける')}</label>
  <label class="f"><input type="checkbox" id="s_say" ${u.say!==false?'checked':''} style="width:26px;height:26px"> ${R('よみの {答|こた}えの あと、{声|こえ}で {読|よ}む（{言葉|ことば} → English → {文|ぶん} → English）')}</label>
  <p class="nx">${R('{学年|がくねん}を かえても、まえに やった {漢字|かんじ}の ふくしゅうは つづきます。')}</p></div>
  <h2>${R('{記録|きろく}の {保管|ほかん}（おうちの {人|ひと}むけ）')}</h2><div class="box"><p>${R('{記録|きろく}は この{機械|きかい}の {中|なか}だけに あります。ときどき ファイルに {出|だ}して おくと {安心|あんしん}です。')}</p>
  <div class="rows">${go('backup','ぜんぶの {記録|きろく}を ファイルに {出|だ}す','sec')}${go('restore','ファイルから もどす','sec')}</div><input type="file" id="rf" accept=".json,application/json" hidden>
  ${go('deluser','「'+u.name.replace(/[{}|]/g,'')+'」を {消|け}す','sec')}</div>`,'setting');
}

/* ── よみ ── */
let S=null;
function startRead(){
  const u=me(),t=today(),dr=doneR(u,t),n=dr<u.n?u.n-dr:u.n;
  const doneT=new Set((u.log[t]||[]).map(x=>x[0]));
  const q=C.pick(CARDS,u.r,u.gr,n,t,doneT);
  if(!q.length)return empty('よみ',u.gr,'gr');
  S={q:q.map(c=>({c})),k:0,ok:0,ng:[],n:q.length,ph:'q'};readQ();
}
function empty(nm,g,f){
  const max=f==='gr'?10:9;
  show(top_()+`<h1>${R('いまは ぜんぶ おわりです')}</h1><div class="box"><p>${GN[g]} ${R('の '+nm+'は、ぜんぶ やりました。ふくしゅうは {日|ひ}が {来|き}たら また {出|で}ます。')}</p>${g<max?go('nextg','つぎの {学年|がくねん}（'+GN[g+1]+'）に すすむ','','data-f="'+f+'"'):''}</div>`,'empty');
}
function readQ(msg,val){
  const it=S.q[S.k],c=it.c,u=me();S.ph='q';
  const okuri=/[ぁ-ん]$/.test(c.w);
  show(top_(`<span>${it.re?R('もういちど'):(S.k+1)+' / '+S.n}</span>`)+`<div class="bar"><i style="width:${S.k/S.q.length*100}%"></i></div>
  <div class="box"><div class="sent">${sentWith(c,s=>readRuby(s,c,u.ruby),'<span class="tg">'+esc(c.w)+'</span>')}</div>
  <p class="ask">${R('{線|せん}の ところ')}「<b>${esc(c.w)}</b>」${R(okuri?'の よみを、おくりがなまで ぜんぶ {入|い}れましょう。':'の よみを {入|い}れましょう。')}</p></div>
  ${msg?'<p class="msg" role="alert">'+R(msg)+'</p>':''}
  <form data-f="read"><input class="in" id="ans" type="text" lang="ja" aria-label="よみ" placeholder="ひらがなで" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="40"><div class="rows">${go('dunno','わからない','sec','type="button"')}${go('','こたえる')}</div></form>`,'read');
  const i=document.getElementById('ans');if(val)i.value=val;i.focus({preventScroll:true});
}
const NUDGE={empty:'よみを {入|い}れてね。',stem:'{送|おく}りがなも {入|い}れてね。（まだ まちがいに なっていません）',kanji:'{漢字|かんじ}では なく、ひらがなで {入|い}れてね。（まだ まちがいに なっていません）',roma:'ローマ{字|じ}が のこっています。ひらがなで {入|い}れてね。（まだ まちがいに なっていません）'};
function answer(v,dunno){
  if(!S||S.ph!=='q')return;
  const it=S.q[S.k],c=it.c,j=dunno?'ng':C.judge(c,v);
  if(NUDGE[j])return readQ(NUDGE[j],v);
  S.ph='a';const ok=j==='ok';it.ok=ok;it.v=dunno?'':String(v).trim().slice(0,40);
  if(!it.re){
    const t=today();
    mutMe(u=>{it.prev=u.r[c.i]||null;it.day=t;u.r[c.i]=C.next(it.prev,ok,t);(u.log[t]=u.log[t]||[]).push([c.i,ok?1:0,it.v])});
    if(ok)S.ok++;else S.q.push({c,re:1,src:it});
  }
  readA();
}
function readA(quiet){
  const it=S.q[S.k],c=it.c,st=me().r[c.i];
  const last=S.k+1>=S.q.length;
  show(top_(`<span>${it.re?R('もういちど'):(S.k+1)+' / '+S.n}</span>`)+`<div class="fb ${it.ok?'ok':'ng'}" role="status"><div class="hd">${it.ok?'○ せいかい！':'× ざんねん'}</div>
  <div class="an">${esc(c.w)}　→　<b>${esc(c.r)}</b>${c.ar?'<span class="nx">（'+c.ar.map(esc).join('・')+R(' でも {正解|せいかい}')+'）</span>':''}</div>${!it.ok&&it.v?'<div>'+R('{入|い}れた こたえ')+'：'+esc(it.v)+'</div>':''}
  ${it.re?'':'<div class="nx">'+R(it.ok?'つぎに {出|で}るのは '+mdw(st.due).replace(/（(.)）/,'（{$1|'+YB[wday(st.due)]+'}）')+' ごろ':'この あと もういちど。あしたも また {出|で}ます。')+'</div>'}</div>
  <div class="box">${explain(c)}</div><div class="stick"><div class="rows" style="margin:0">${!it.ok&&!it.re&&it.v?go('typo','{打|う}ちまちがい（○に する）','sec'):''}${go('rnext',last?'おわり':'つぎへ')}</div></div>`,'read');
  app.querySelector('[data-a=rnext]').focus({preventScroll:true});
  if(me().say!==false&&!quiet)playSeq(c.i,['w','e','s','E']);
}
const YB={日:'にち',月:'げつ',火:'か',水:'すい',木:'もく',金:'きん',土:'ど'};
function typo(){
  const it=S.q[S.k];if(S.ph!=='a'||it.ok||it.re)return;
  mutMe(u=>{u.r[it.c.i]=C.next(it.prev,true,it.day);const l=u.log[it.day]||[];for(let k=l.length-1;k>=0;k--)if(l[k][0]===it.c.i){l[k][1]=1;break}});
  it.ok=true;S.ok++;S.q=S.q.filter(x=>x.src!==it);readA(true);
}
function rnext(){
  if(!S||S.ph!=='a')return;
  if(++S.k<S.q.length)return readQ();
  const ng=S.q.filter(x=>!x.re&&!x.ok).map(x=>x.c);
  show(top_()+`<h1>${R('よみ、おわり！')}</h1><div class="box"><p style="font-size:26px;margin:0"><b>${S.n}</b>${R('{問|もん}の うち')} <b>${S.ok}</b>${R('{問|もん} せいかい')}</p>${ng.length?'<p>'+R('まちがえた {漢字|かんじ}（また {出|で}ます）')+'：</p><p class="sent" style="font-size:24px">'+ng.map(wordRuby).join('　')+'</p>':''}</div><div class="rows">${go('read','もっと やる','sec')}${go('home','ホームへ')}</div>`,'readend');
  S=null;
}

/* ── かき ── W の 1 行：{d:書いた日, n:番号, i:言葉, st:0 書く前/1 採点まち/2 採点ずみ, m:1/0, p:前の状態, gd:採点した日} */
function wnew(){
  const t=today();
  const n=mutMe(u=>{
    if(u.W.some(x=>x.d===t&&x.st===0))return -1;         // 連打で 2 つ作らない
    const skip=pend(u);u.W.filter(x=>x.d===t).forEach(x=>skip.add(x.i));
    const q=C.pick(WCARDS,u.w,u.gw,u.n,t,skip);let k=Math.max(0,...u.W.filter(x=>x.d===t).map(x=>x.n));
    q.forEach(c=>u.W.push({d:t,n:++k,i:c.i,st:0}));return q.length;
  });
  if(n===0)return empty('かき',me().gw,'gw');
  write(t);
}
const wItem=(x,c)=>`<div class="box it"><span class="no">${c.k}</span><div class="bd"><div class="sent">${sentWith(c,s=>hideK(s,c),blank(c))}</div>${c.an?'<p class="msg" style="margin:4px 0">'+c.an.map(w=>'「'+esc(w)+'」').join('')+R('では ない {漢字|かんじ}で {書|か}きましょう。')+'</p>':''}<span class="says">${say(c,'w')}${say(c,'s')}</span><details><summary>${R('ヒント：{言葉|ことば}の いみ')}</summary>${R(hideK(c.m,c))}<br><span lang="en">${esc(c.me)}</span></details></div></div>`;
function write(d,st=0){
  const a=me().W.filter(x=>x.d===d&&x.st===st&&BY[x.i]);if(!a.length)return home();
  write.d=d;
  show(top_()+`<h1>${R('かき')} ${mdw(d)}</h1><div class="box wait">${R('{紙|かみ}（ノート）の いちばん {上|うえ}に')}「<b>${md(d)}　${esc(me().name)}</b>」${R('と {書|か}きます。つぎに、まるの {中|なか}の {番号|ばんごう}と、□に {入|はい}る {漢字|かんじ}を、1{行|ぎょう}に 1つずつ {書|か}きましょう。わからない ときは、{番号|ばんごう}と ×。')}<br>${R('れい')}：<b>${a[0]?BY[a[0].i].k:1}　${R('{漢字|かんじ}')}</b></div>`
  +a.map(x=>wItem(x,BY[x.i])).join('')+`<div class="stick">${st===0?go('wdone','ぜんぶ {書|か}いた（ためて おく）'):go('grade','{採点|さいてん}に もどる')}</div>`,'write');
}
function wdone(){
  const d=write.d;mutMe(u=>u.W.forEach(x=>{if(x.d===d&&x.st===0)x.st=1}));
  show(top_()+`<h1>${R('ためて おきました')}</h1><div class="box"><p>${R('いま {採点|さいてん}しても、あとで まとめて {採点|さいてん}しても いいです。{書|か}いた {紙|かみ}は {採点|さいてん}まで とって おきましょう。')}</p></div><div class="rows">${go('home','あとで','sec')}${go('grade','いま {採点|さいてん}する')}</div>`,'wdone');
}
/* 採点：えらんだ ○× は M にためて、「きろくする」で一度に入れる */
let M={};
const wno=x=>BY[x.i].k;   // 紙に書く番号（漢字ごとに決まっている）
const wkey=x=>x.d+'#'+wno(x);
const waiting=u=>u.W.filter(x=>x.st===1&&BY[x.i]).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:a.n-b.n);
function grade(keep){
  if(!keep)M={};
  const a=waiting(me());if(!a.length)return home();
  let h=top_()+`<h1>${R('{採点|さいてん}')}</h1><p class="sub">${R('{紙|かみ}と くらべて、○か × を おします。')}</p>
  <details class="box" ${grade.photo?'open':''}><summary>${R('{写真|しゃしん}で {採点|さいてん}した {結果|けっか}を {入|い}れる（おうちの {人|ひと}むけ）')}</summary>
  <p>${R('メールなどで とどいた「{採点|さいてん}」で {始|はじ}まる {行|ぎょう}を、ここに はりつけて「{読|よ}みこむ」。まだ {記録|きろく}は されません。{下|した}の ○× を たしかめてから {記録|きろく}します。')}</p><textarea id="pin" rows="4" aria-label="採点の結果" placeholder="採点 ${esc(me().name)} ${a[0].d} ${a.slice(0,3).map((x,i)=>wno(x)+'○×○'[i]).join(' ')}"></textarea><div class="rows">${go('pload','{読|よ}みこむ','sec')}</div>
  <details><summary>${R('{写真|しゃしん}を Claude に {自分|じぶん}で {送|おく}る とき')}</summary><p>${R('{紙|かみ}の {写真|しゃしん}と、この {文|ぶん}を {送|おく}ります。')}</p><textarea id="ptxt" rows="6" readonly aria-label="Claude に送る文">${esc(photoText(a))}</textarea><div class="rows">${go('copy','{文|ぶん}を コピーする','sec')}</div></details></details>`;
  let pd='';
  for(const x of a){const c=BY[x.i];
    if(x.d!==pd){pd=x.d;h+=`<h2>${mdw(pd)} <button class="lk" data-a="wview" data-d="${pd}">${R('{問題|もんだい}を {見|み}る')}</button></h2>`}
    h+=`<div class="box it"><span class="no">${c.k}</span><div class="bd"><div class="ans">${wordRuby(c)}${c.ak?'<span class="nx">（'+c.ak.map(esc).join('・')+R(' でも {正解|せいかい}')+'）</span>':''}</div>
    <div class="mk" data-k="${wkey(x)}">${mkBtns(M[wkey(x)])}</div><details><summary>${R('いみの せつめい')}</summary>${explain(c)}</details></div></div>`}
  h+=`<div class="stick"><button class="go" data-a="gsave" id="gs"></button></div><div style="margin-top:8px">${go('gdrop','○× を つけて いない {分|ぶん}は、{書|か}いて いないので やめる','sec')}</div>`;
  show(h,'grade');gcount();
}
const mkBtns=v=>`<button class="o ${v===1?'on':''}" data-a="mk" data-v="1" aria-label="まる" aria-pressed="${v===1}">○</button><button class="x ${v===0?'on':''}" data-a="mk" data-v="0" aria-label="ばつ" aria-pressed="${v===0}">×</button>`;
function gcount(){const n=Object.keys(M).length,t=waiting(me()).length,b=document.getElementById('gs');if(b){b.innerHTML=R('{採点|さいてん}を {記録|きろく}する（'+n+' / '+t+'）');b.disabled=!n}}
function photoText(a){
  const u=me(),ds=[...new Set(a.map(x=>x.d))];
  let s=`漢字の書きの採点をおねがいします。写真は「${u.name}」が紙に書いた漢字です。番号で、下の正解とくらべてください。\n・とめ・はねの細かいちがいは○。線の数や形がちがう、別の漢字、書いていないものは×。読めないものは「?」。\n・×のものは、どこがちがうかを短く教えてください。\n・「○○ではない漢字で」とある問題は、正解の漢字だけを○にしてください。\n・返事の最後に、日付ごとに 1 行、次の形で書いてください（アプリに読みこみます）。\n`;
  for(const d of ds)s+=`採点 ${u.name} ${d} ${a.filter(x=>x.d===d).slice(0,3).map(x=>wno(x)+'○').join(' ')} …\n`;
  for(const d of ds){s+=`\n【${d}（紙には ${md(d)}）】\n`;for(const x of a.filter(x=>x.d===d)){const c=BY[x.i];s+=`${wno(x)}. ${plain(hideK(c.s.split('[')[0],c))}${blankText(c)}${plain(hideK(c.s.split(']')[1],c))}　正解：${c.w}${c.an?'（'+c.an.join('・')+' ではない漢字で）':''}${c.ak?'（'+c.ak.join('・')+' も正解）':''}\n`}}
  return s;
}
function pload(){
  const v=document.getElementById('pin').value,a=waiting(me()),u=me();
  const m=C.parseMarks(v,DB.users.filter(o=>o.id!==u.id&&o.name!==u.name).map(o=>o.name)),ks=new Set(a.map(wkey));let n=0,no=0;
  for(let k in m){const v1=m[k];if(k[0]==='*'){const x=a.find(x=>'*#'+wno(x)===k);k=x?wkey(x):k}if(ks.has(k)){M[k]=v1;n++}else no++}
  if(!n)return toast(no?'{日|ひ}づけか {番号|ばんごう}が あいません。':u.name.replace(/[{}|]/g,'')+' の {採点|さいてん}の {行|ぎょう}が {見|み}つかりません。');
  grade.photo=false;grade(true);toast(n+'{問|もん}を {読|よ}みこみました。'+(no?'（あわない {番号|ばんごう} '+no+'つ）':'')+'たしかめて {記録|きろく}してください。');
}
function gsave(){
  const t=today(),mk=M;M={};
  const r=mutMe(u=>{let n=0,ok=0;const ng=[];for(const x of u.W){const v=mk[wkey(x)];if(x.st!==1||v===undefined)continue;
    x.p=u.w[x.i]||null;u.w[x.i]=C.next(x.p,!!v,t);x.st=2;x.m=v;x.gd=t;n++;if(v)ok++;else ng.push(x.i)}return {n,ok,ng}});
  if(!r||!r.n)return home();
  const left=waiting(me()).length;
  show(top_()+`<h1>${R('{記録|きろく}しました')}</h1><div class="box"><p style="font-size:26px;margin:0"><b>${r.n}</b>${R('{問|もん}の うち')} <b>${r.ok}</b>${R('{問|もん} せいかい')}</p>${r.ng.length?'<p>'+R('まちがえた {漢字|かんじ}は、{紙|かみ}に 3{回|かい} れんしゅうしましょう。あしたから また {出|で}ます。')+'</p>':''}</div>${r.ng.map(i=>'<div class="box">'+explain(BY[i])+'</div>').join('')}<div class="rows">${left?go('grade','のこりを {採点|さいてん}（'+left+'{問|もん}）','sec'):''}${go('home','ホームへ')}</div>`,'graded');
}

/* ── きろく ── */
function days(u){const m={};const g=d=>m[d]=m[d]||{r:[],w:[]};for(const d in u.log)u.log[d].forEach(x=>{if(BY[x[0]])g(d).r.push(x)});u.W.forEach(x=>{if(x.st>0&&BY[x.i])g(x.d).w.push(x)});return m}
const sum=o=>({rn:o.r.length,rk:o.r.filter(x=>x[1]).length,wn:o.w.length,wk:o.w.filter(x=>x.m===1).length,wq:o.w.filter(x=>x.st===1).length,rx:o.r.filter(x=>!x[1]).map(x=>BY[x[0]]),wx:o.w.filter(x=>x.m===0).map(x=>BY[x.i])});
function hist(){
  const u=me(),m=days(u),ds=Object.keys(m).sort().reverse();
  let h=top_()+`<h1>${R('{毎日|まいにち}の きろく')}</h1><p class="sub">${esc(u.name)}　${ds.length}${R('{日|にち}ぶん')}</p>`;
  if(!ds.length)h+=`<div class="box">${R('まだ {記録|きろく}が ありません。')}</div>`;
  else h+=`<div class="tw"><table><thead><tr><th>${R('{日|ひ}づけ')}</th><th>${R('よみ')}</th><th>${R('かき')}</th><th>${R('まちがえた {漢字|かんじ}')}</th></tr></thead><tbody>${ds.map(d=>{const s=sum(m[d]);const w=[...new Set(s.rx.concat(s.wx))];return `<tr><td class="n"><button class="lk" data-a="day" data-d="${d}">${mdw(d)}</button></td><td class="n">${s.rn?s.rk+' / '+s.rn:'－'}</td><td class="n">${s.wn?s.wk+' / '+(s.wn-s.wq)+(s.wq?'<br><span class="nx">'+R('{採点|さいてん}まち ')+s.wq+'</span>':''):'－'}</td><td>${w.map(wordRuby).join('、')||'－'}</td></tr>`}).join('')}</tbody></table></div>
  <p class="nx">${R('「8 / 10」は、10{問|もん}の うち 8{問|もん} せいかい。かきは {書|か}いた {日|ひ}に {入|はい}ります。{日|ひ}づけを おすと、くわしく {見|み}られます。')}</p>
  <h2>${R('ファイルに {出|だ}す（エクセルで {開|ひら}けます）')}</h2><div class="rows">${go('csv1','1{日|にち} 1{行|ぎょう}','sec')}${go('csv2','1{問|もん} 1{行|ぎょう}（くわしい）','sec')}</div>`;
  show(h,'hist');
}
function day(d){
  const o=days(me())[d];if(!o)return hist();day.d=d;
  let h=`<div class="top"><button class="nav" data-a="hist">← ${R('きろく')}</button></div><h1>${mdw(d)}</h1>`;
  if(o.r.length)h+=`<h2>${R('よみ')}</h2><div class="tw"><table><tbody>${o.r.map(x=>`<tr><td class="n">${x[1]?'○':'<b style="color:var(--red)">×</b>'}</td><td>${wordRuby(BY[x[0]])}</td><td>${x[1]?'':x[2]?R('{入|い}れた こたえ：')+esc(x[2]):R('わからない')}</td></tr>`).join('')}</tbody></table></div>`;
  if(o.w.length)h+=`<h2>${R('かき')}</h2><div class="tw"><table><tbody>${o.w.map(x=>`<tr><td class="n">${wno(x)}</td><td class="n">${x.st===1?'…':x.m?'○':'<b style="color:var(--red)">×</b>'}</td><td>${x.st===1?R('{採点|さいてん}まち'):wordRuby(BY[x.i])}</td><td>${canFix(x)?`<button class="lk" data-a="wfix" data-n="${x.n}">${R(x.m?'× に なおす':'○ に なおす')}</button>`:''}</td></tr>`).join('')}</tbody></table></div>`;
  show(h,'day');
}
/* 採点の直し：そのあとに同じ字をまだ採点していないときだけ、前の状態から計算し直す */
const canFix=x=>x.st===2&&!me().W.some(y=>y!==x&&y.i===x.i&&y.st===2&&(y.d>x.d||(y.d===x.d&&y.n>x.n)));
function wfix(n){const d=day.d;mutMe(u=>{const x=u.W.find(y=>y.d===d&&y.n===n&&y.st===2);if(!x)return;x.m=x.m?0:1;u.w[x.i]=C.next(x.p||null,!!x.m,x.gd)});day(d);toast('なおしました。')}
function weak(){
  const u=me(),f=st=>Object.keys(st).filter(i=>BY[i]&&!BY[i].z&&st[i].x>0&&st[i].b<C.MASTER).sort((a,b)=>st[a].b-st[b].b||st[b].x-st[a].x).slice(0,100);
  const sec=(t,st)=>{const a=f(st);return `<h2>${R(t)}</h2>`+(a.length?a.map(i=>`<details class="box"><summary><span style="font-size:24px">${wordRuby(BY[i])}</span> <span class="nx">${R('まちがい ')+st[i].x+R('{回|かい}・つぎは ')+md(st[i].due)}</span></summary>${explain(BY[i])}</details>`).join(''):`<div class="box">${R('いまは ありません。')}</div>`)};
  show(top_()+`<h1>${R('にがてな {漢字|かんじ}')}</h1><p class="sub">${R('まちがえた ことが あり、まだ おぼえた に なっていない もの')}</p>`+sec('よみ',u.r)+sec('かき',u.w),'weak');
}
function save(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
const safe=s=>s.replace(/[\\/:*?"<>|]/g,'_');
function csvText(kind){
  const u=me(),m=days(u),ds=Object.keys(m).sort(),rows=[];
  if(kind===1){rows.push(['日付','読み 問題数','読み 正解','書き 問題数','書き 正解','書き 採点まち','まちがえた漢字（読み）','まちがえた漢字（書き）']);
    for(const d of ds){const s=sum(m[d]),j=a=>[...new Set(a.map(c=>c.w+'（'+c.r+'）'))].join('、');rows.push([d,s.rn,s.rk,s.wn,s.wk,s.wq,j(s.rx),j(s.wx)])}}
  else{rows.push(['日付','種類','番号','学年','言葉','読み','結果','入れた答え','例文']);const g=c=>[GN[c.g],c.w,c.r],q=c=>plain(c.s).replace(/[\[\]]/g,'');
    for(const d of ds){m[d].r.forEach((x,k)=>{const c=BY[x[0]];rows.push([d,'読み',k+1,...g(c),x[1]?'○':'×',x[2]||'',q(c)])});m[d].w.forEach(x=>{const c=BY[x.i];rows.push([d,'書き',c.k,...g(c),x.st===1?'採点まち':x.m?'○':'×','',q(c)])})}}
  return '\ufeff'+rows.map(r=>r.map(C.csvCell).join(',')).join('\r\n')+'\r\n';
}
function restore(file){
  const f=new FileReader();f.onload=()=>{let d;try{d=JSON.parse(f.result)}catch(e){}
    if(!d||d.app!==KEY||!Array.isArray(d.users)||!d.users.length||d.users.some(u=>!u||u.id==null||typeof u.name!=='string'||typeof u.r!=='object'||!Array.isArray(u.W)))return toast('この ファイルは つかえません。');
    ask('ファイルの {記録|きろく}（'+d.users.map(u=>u.name.replace(/[{}|]/g,'')).join('、')+'）に いれかえます。いまの {記録|きろく}は {消|け}えます。','いれかえる',()=>{mutate(x=>{const y=fix(d);x.users=y.users;x.cur=y.cur;x.v=1});home();toast('もどしました。')});};f.readAsText(file);
}

/* ── ボタン ── */
const ACT={
  home:()=>{if(show.name_!=='home'&&history.state&&history.state.k)history.back();else home()},
  read:startRead,dunno:()=>answer('',true),typo,rnext,wnew,wdone,gsave,pload,hist,weak,users,setting,
  write:b=>write(b.dataset.d||today()),wview:b=>write(b.dataset.d,1),grade:()=>{grade.photo=false;grade(show.name_==='write')},
  wdrop:b=>ask(mdw(b.dataset.d).replace(/（.）/,'')+'の {書|か}いて いない {分|ぶん}を やめますか？（{記録|きろく}には のこりません。{問題|もんだい}は また {出|で}ます）','やめる',()=>{mutMe(u=>{u.W=u.W.filter(x=>!(x.d===b.dataset.d&&x.st===0))});home()},'もどる'),
  gdrop:()=>{const n=waiting(me()).filter(x=>M[wkey(x)]===undefined).length;if(!n)return toast('ぜんぶに ○× が ついて います。');ask('○× を つけて いない '+n+'{問|もん}を やめますか？（{問題|もんだい}は また {出|で}ます）','やめる',()=>{mutMe(u=>{u.W=u.W.filter(x=>x.st!==1||M[wkey(x)]!==undefined)});grade(true)},'もどる')},
  mk:b=>{const p=b.parentNode,k=p.dataset.k,v=+b.dataset.v;if(M[k]===v)delete M[k];else M[k]=v;p.innerHTML=mkBtns(M[k]);gcount()},
  copy:()=>{const t=document.getElementById('ptxt');const ok=()=>toast('コピーしました。');const old=()=>{t.focus();t.select();try{document.execCommand('copy')?ok():toast('{文|ぶん}を えらんで コピーしてください。')}catch(e){}};navigator.clipboard&&window.isSecureContext?navigator.clipboard.writeText(t.value).then(ok,old):old()},
  say:b=>b.classList.contains('on')?stopPlay():playSeq(b.dataset.i,[b.dataset.k]),
  day:b=>day(b.dataset.d),wfix:b=>wfix(+b.dataset.n),
  pick:b=>{mutate(d=>{const u=d.users.find(x=>String(x.id)===b.dataset.u);if(u)d.cur=u.id});ACT.home()},
  nextg:b=>{mutMe(u=>{const f=b.dataset.f;u[f]=Math.min(u[f]+1,f==='gr'?10:9)});ACT.home()},
  csv1:()=>save('漢字の記録_'+safe(me().name)+'_'+today()+'.csv',csvText(1),'text/csv'),csv2:()=>save('漢字の記録_くわしい_'+safe(me().name)+'_'+today()+'.csv',csvText(2),'text/csv'),
  backup:()=>save('漢字よみかき_保管_'+today()+'.json',JSON.stringify(Object.assign({app:KEY},load())),'application/json'),
  restore:()=>document.getElementById('rf').click(),
  deluser:()=>ask('「'+me().name.replace(/[{}|]/g,'')+'」の {記録|きろく}を ぜんぶ {消|け}します。もとに もどせません。','{消|け}す',()=>{mutate(d=>{const i=me(d).id;d.users=d.users.filter(u=>u.id!==i);d.cur=d.users[0]?d.users[0].id:0});ACT.home()}),
  dlgno:()=>{ov.innerHTML=''},dlgyes:()=>{ov.innerHTML='';const f=ask.fn;ask.fn=null;f&&f()}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||!b.dataset.a)return;if(b.type!=='submit'||!b.form)e.preventDefault();else e.preventDefault();if(b.disabled||(Date.now()<lockT&&b.dataset.a!=='mk'))return;ACT[b.dataset.a](b)});
let comp=0;document.addEventListener('compositionend',()=>{comp=Date.now()});
document.addEventListener('submit',e=>{e.preventDefault();if(Date.now()<lockT)return;const f=e.target.dataset.f;
  if(f==='read'){if(Date.now()-comp<30)return;answer(document.getElementById('ans').value)}   // 変換を決める Enter で答えない
  if(f==='adduser'){const q=s=>e.target.querySelector(s),nm=q('#nm').value.trim();if(!nm)return toast('なまえを {入|い}れてね。');
    mutate(d=>{const id='u'+Date.now().toString(36);d.users.push({id,name:nm,gr:+q('#gr').value,gw:+q('#gw').value,n:10,ruby:true,r:{},w:{},log:{},W:[]});d.cur=id});if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});ACT.home()}});
document.addEventListener('change',e=>{const i=e.target.id;
  if(i==='rf'&&e.target.files[0]){restore(e.target.files[0]);e.target.value='';return}
  const f={s_gr:'gr',s_gw:'gw',s_n:'n',s_ruby:'ruby',s_say:'say',s_name:'name'}[i];if(!f)return;
  const v=f==='ruby'||f==='say'?e.target.checked:f==='name'?e.target.value.trim():+e.target.value;if(f==='name'&&!v)return;
  mutMe(u=>{u[f]=v});toast('かえました。')});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPlay();if(!document.hidden&&show.name_==='home'&&!ov.innerHTML)home()});
if(history.state)history.replaceState(null,'');
home();
