'use strict';
/* 漢字アプリの「漢検」。記録のキーは kanji-app-kentei-v1 だけ。
   奥さまの kanji-cards-v1、メモリーカードの kanji-app-card-v1、読み書きの kanji-yomikaki-v1 は、読まない・書かない・消さない */
const KEY='kanji-app-kentei-v1',TAG='kanji-app-kentei',C=window.Core,D=window.KENTEI,QS=D.q,BY=Object.fromEntries(QS.map(q=>[q.i,q]));
const LV={'4':'4級','3':'3級','j2':'準2級'},LK=['4','3','j2'];
const FN={y:'{読|よ}み',u:'{音|おん}と{訓|くん}の{読|よ}み',d:'{同音|どうおん}・{同訓異字|どうくんいじ}',k:'{共通|きょうつう}の{漢字|かんじ}',s:'{熟語|じゅくご}の{構成|こうせい}',b:'{部首|ぶしゅ}',t:'{対義語|たいぎご}・{類義語|るいぎご}',o:'{送|おく}りがな',j:'{四字熟語|よじじゅくご}',m:'{四字熟語|よじじゅくご}の{意味|いみ}',g:'{誤字訂正|ごじていせい}',w:'{書|か}き{取|と}り'};
/* 本番と同じ数と配点（2026 年度 第 1 回）。合わせて 200 点 */
const PLAN={'4':[['y',30,1],['d',15,2,3],['k',5,2],['s',10,2],['b',10,1],['t',10,2],['o',5,2],['j',10,2],['g',5,2],['w',20,2]],
 'j2':[['y',30,1],['u',10,1,2],['s',10,2],['j',10,2],['m',5,2],['t',10,2],['d',10,2,2],['g',5,2],['o',5,2],['w',25,2]]};
PLAN['3']=PLAN['4'];
const plan=lv=>PLAN[lv].map(([f,n,p,group])=>({f,n,p,group}));
const app=document.getElementById('app'),ov=document.getElementById('ov'),ts=document.getElementById('ts');
const today=()=>C.dayOf(new Date());
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=s=>esc(s).replace(/\{([^|{}]+)\|([^|{}]+)\}/g,'<ruby>$1<rt>$2</rt></ruby>');
const plain=s=>String(s||'').replace(/\{([^|{}]+)\|([^|{}]+)\}/g,'$1');
const md=d=>{const p=d.split('-').map(Number);return p[1]+'/'+p[2]};
const kata=s=>String(s).replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96));

/* ── 記録 ── 書くたびに新しく読んでから直す（別のタブと上書きし合わない） */
let broken=false,SID=null,S=null;
function fix(d){
  if(!d||typeof d!=='object'||!Array.isArray(d.users))d={app:TAG,v:1,users:[],cur:0};
  d.app=TAG;
  d.users=d.users.filter(u=>u&&typeof u==='object'&&u.id!=null).map(u=>Object.assign({name:'?',lv:'4',n:10},u,{lv:LV[u.lv]?u.lv:'4',st:u.st||{},log:u.log||{},tests:Array.isArray(u.tests)?u.tests:[],ext:Array.isArray(u.ext)?u.ext:[]}));
  return d;
}
function load(){try{const s=localStorage.getItem(KEY);return fix(s?JSON.parse(s):null)}catch(e){broken=true;return fix(null)}}
let DB=load();
function mutate(fn){const d=load(),r=fn(d);try{localStorage.setItem(KEY,JSON.stringify(d));broken=false}catch(e){broken=true;toast('{記録|きろく}できませんでした。')}DB=d;return r}
const me=(d=DB)=>d.users.find(u=>u.id===(SID==null?d.cur:SID))||d.users.find(u=>u.id===d.cur)||d.users[0];
const mutMe=fn=>mutate(d=>{const u=me(d);return u&&fn(u)});
window.addEventListener('storage',e=>{if(e.key===KEY)DB=load()});
/* 1 問の結果を入れる。h＝やり直しの印（出直しは記録に入れない） */
function rec(q,f,ok,day=today()){mutMe(u=>{u.st[q.i]=C.next(u.st[q.i],ok,day);(u.log[day]=u.log[day]||[]).push([q.i,ok?1:0,f])})}
function flip(q,day=today()){   // 打ちまちがい：直前の × を ○ にする
  mutMe(u=>{const l=u.log[day]||[];for(let k=l.length-1;k>=0;k--)if(l[k][0]===q.i){l[k][1]=1;break}u.st[q.i]=S.before?C.next(S.before,true,day):C.next(undefined,true,day)});
}

/* ── 部品 ── */
let lockT=0,tt=0;const lock=()=>{lockT=Date.now()+350};
function show(h,name){app.innerHTML=(broken?'<p class="msg">'+R('この{画面|がめん}では {記録|きろく}を のこせません（プライベートモードなど）。')+'</p>':'')+h;lock();window.scrollTo(0,0);if(name!==show.n){if(name!=='home'&&show.n==='home')history.pushState({k:1},'');show.n=name}}
window.addEventListener('popstate',()=>{ov.innerHTML='';if(show.n!=='home'){show.n='home';home()}});
function toast(s){ts.innerHTML='<div class="toast">'+R(s)+'</div>';clearTimeout(tt);tt=setTimeout(()=>ts.innerHTML='',3500)}
function ask(msg,yes,fn,no='やめる'){ov.innerHTML='<div class="dlg" role="dialog" aria-modal="true"><div class="box"><p>'+R(msg)+'</p><div class="rows"><button class="go sec" data-a="dlgno">'+R(no)+'</button><button class="go" data-a="dlgyes">'+R(yes)+'</button></div></div></div>';ask.fn=fn;lock()}
const top_=(x='')=>'<div class="top"><button class="nav" data-a="home">← もどる</button><span class="sp"></span>'+x+'</div>';
const go=(a,t,cls='',d='')=>`<button class="go ${cls}" data-a="${a}" ${d}>${R(t)}</button>`;
const WEB=/^https?:$/.test(location.protocol)&&!/漢字アプリ_漢検/.test(decodeURIComponent(location.pathname));
const sw=()=>`<nav class="sw" aria-label="漢字アプリ"><a href="${WEB?'../yomikaki/':'../漢字よみかき/index.html'}">${R('{読|よ}み{書|か}き')}</a><a href="${WEB?'../kanji-card/':'../漢字アプリ_メモリーカード/index.html'}">メモリーカード</a><span class="on" aria-current="page">${R('{漢検|かんけん}')}</span></nav>`;

/* ── ホーム ── */
const pool=(lv,f)=>QS.filter(q=>q.l===lv&&(!f||q.f.includes(f)));
const stat=(u,qs)=>{const t=today();let s=0,m=0,due=0;for(const q of qs){const x=u.st[q.i];if(!x)continue;s++;if(x.b>=C.MASTER)m++;if(x.due<=t)due++}return {all:qs.length,s,m,due}};
function home(){
  DB=load();S=null;const u=me();if(!u)return welcome();SID=u.id;
  const all=pool(u.lv),a=stat(u,all),n=(u.log[today()]||[]).length,un=u.mock;
  show(`<div class="top"><a class="nav" href="${WEB?'../rina-home/':'../理奈の入口/index.html'}">← 理奈の勉強</a><span class="sp"></span><button class="nav" data-a="users">👤 ${esc(u.name)}</button></div>${sw()}
  <h1>${R('{漢検|かんけん}の {練習|れんしゅう}')}</h1>
  <div class="lv">${LK.map(k=>`<button data-a="lv" data-k="${k}" class="${k===u.lv?'on':''}" aria-pressed="${k===u.lv}">${LV[k]}</button>`).join('')}</div>
  <div class="box"><div class="st">${R('きょう')} <b>${n}</b>${R('{問|もん}')}　${R('ふくしゅう')} <b>${a.due}</b>${R('{問|もん}')}　${LV[u.lv]}：${a.all}${R('{問|もん}の うち やった')} ${a.s}・${R('おぼえた')} ${a.m}</div><div class="bar"><i style="width:${a.all?a.s/a.all*100:0}%"></i></div>
  ${go('mix','いろいろ まぜて '+u.n+'{問|もん}')}</div>
  ${un?`<div class="box wait"><b>${R('{模擬|もぎ}テストの とちゅうです')}</b>（${LV[un.lv]}・${Object.keys(un.a).length}/${un.q.length}）<div class="rows">${go('mockgo','つづきを やる')}${go('mockdrop','やめる','sec')}</div></div>`:`<div class="box"><b>${R('{模擬|もぎ}テスト')}</b>　${R('{本番|ほんばん}と {同|おな}じ {問題数|もんだいすう}（120{問|もん}・200{点|てん}・60{分|ぷん}）。{合格|ごうかく}の めやすは 140{点|てん}。')}${go('mockask','{模擬|もぎ}テストを はじめる','sec')}</div>`}
  <h2>${R('{分野|ぶんや}を えらぶ')}</h2><div class="fl">${plan(u.lv).map(p=>{const s=stat(u,pool(u.lv,p.f)),l=lately(u,u.lv,p.f);return `<button data-a="field" data-k="${p.f}"><b>${R(FN[p.f])}</b><small>${s.s}/${s.all}${R('{問|もん}')}${s.due?'・'+R('ふくしゅう')+' '+s.due:''}${l==null?'':'・'+R('{正解|せいかい}')+' '+l+'%'}</small></button>`}).join('')}</div>
  <div class="rows">${go('hist','{毎日|まいにち}の きろく','sec')}${go('weak','まちがえた {問題|もんだい}','sec')}${go('ext','{本物|ほんもの}の {過去問|かこもん}','sec')}</div>`,'home');
}
const lately=(u,lv,f)=>{const a=[];for(const d of Object.keys(u.log).sort().reverse()){for(const x of u.log[d].slice().reverse())if(x[2]===f&&BY[x[0]]&&BY[x[0]].l===lv)a.push(x[1]);if(a.length>=30)break}return a.length?Math.round(a.slice(0,30).reduce((p,c)=>p+c,0)/Math.min(30,a.length)*100):null};
function welcome(){SID=null;show(`${sw()}<h1>${R('{漢検|かんけん}の {練習|れんしゅう}')}</h1><p class="sub">${R('だれが つかいますか？')}</p>${uform()}`,'home')}
const uform=()=>`<form class="box" data-f="add"><div class="f"><span>${R('{名前|なまえ}')}</span><input type="text" id="un" maxlength="12" autocomplete="off" aria-label="名前"></div><div class="f"><span>${R('{級|きゅう}')}</span><select id="ul" aria-label="級">${LK.map(k=>`<option value="${k}">${LV[k]}</option>`).join('')}</select></div><button class="go">はじめる</button></form>`;
function users(){
  show(top_()+`<h1>${R('つかう {人|ひと}')}</h1>${DB.users.map(u=>`<div class="rows">${go('use','{使|つか}う：'+u.name.replace(/[{}|]/g,''),u.id===me().id?'':'sec','data-k="'+u.id+'"')}</div>`).join('')}
  <h2>${R('1{回|かい}の {問題数|もんだいすう}')}</h2><div class="lv">${[5,10,15,20].map(n=>`<button data-a="num" data-k="${n}" class="${n===me().n?'on':''}">${n}</button>`).join('')}</div>
  <h2>${R('{人|ひと}を ふやす')}</h2>${uform()}
  <h2>${R('{記録|きろく}の {控|ひか}え')}</h2><div class="rows">${go('bak','{控|ひか}えを {出|だ}す','sec')}${go('rest','{控|ひか}えから もどす','sec')}</div><input type="file" id="rf" accept=".json,application/json" hidden>
  <div class="rows">${go('del','「'+me().name.replace(/[{}|]/g,'')+'」の {記録|きろく}を {消|け}す','sec')}</div>`,'users');
}

/* ── 問題の見せ方 ── kind：in（かなを入れる）／ch（えらぶ）／pa（紙に書く） */
const kind=(q,f)=>f==='y'||f==='u'?'in':f==='s'||f==='m'||(q.c&&f!=='j')?'ch':'pa';
const KOU=[['ア','{同|おな}じような {意味|いみ}の {漢字|かんじ}を {重|かさ}ねた もの（{岩石|がんせき}）'],['イ','{反対|はんたい}・{対応|たいおう}の {意味|いみ}の {字|じ}を {重|かさ}ねた もの（{高低|こうてい}）'],['ウ','{上|うえ}の {字|じ}が {下|した}の {字|じ}を {修飾|しゅうしょく}して いる もの（{洋画|ようが}）'],['エ','{下|した}の {字|じ}が {上|うえ}の {字|じ}の {目的語|もくてきご}・{補語|ほご}に なって いる もの（{着席|ちゃくせき}）'],['オ','{上|うえ}の {字|じ}が {下|した}の {字|じ}の {意味|いみ}を {打|う}ち{消|け}して いる もの（{非常|ひじょう}）']];
const ORD={y:'{赤|あか}い {字|じ}の {読|よ}みを ひらがなで。',u:'{赤|あか}い {字|じ}の {読|よ}みを ひらがなで。',d:'カタカナに あてはまる {漢字|かんじ}は？',k:'3つの □に {共通|きょうつう}して {入|はい}る {漢字|かんじ}は？',s:'この {熟語|じゅくご}の {組|く}み{立|た}ては？',b:'この {漢字|かんじ}の {部首|ぶしゅ}は？',t:'□に {入|はい}る {漢字|かんじ}を {書|か}こう。',o:'カタカナを {漢字|かんじ}1{字|じ}と {送|おく}りがなに。',j:'カタカナを {漢字|かんじ}に {直|なお}そう。',m:'この {意味|いみ}の {四字熟語|よじじゅくご}は？',g:'まちがって {使|つか}われて いる {漢字|かんじ}1{字|じ}を さがして、{正|ただ}しく {直|なお}そう。',w:'カタカナを {漢字|かんじ}に {直|なお}そう。'};
const cut=q=>{const m=q.s.match(/^(.*?)\[(.+?)\](.*)$/);return m?[m[1],m[2],m[3]]:[q.s,'','']};
/* 問題の文（ふりがなは付けない。本番と同じ） */
function body(q,f){
  const tg=s=>'<b class="tg">'+esc(s)+'</b>',pl=s=>esc(plain(s));
  if(f==='u')return `<div class="sent">${q.h[0].map(p=>p[1]?tg(p[0]):esc(p[0])).join('')}</div>`;
  if(f==='k')return `<div class="bigk">${q.h.map(esc).join('　')}</div>`;
  if(f==='s'||f==='b')return `<div class="bigk sent">${esc(q.w)}</div>`;
  if(f==='t')return `<div class="ask">${R(q.k==='対'?'{対義語|たいぎご}（{反対|はんたい}の {意味|いみ}）':'{類義語|るいぎご}（{似|に}た {意味|いみ}）')}</div><div class="bigk">${esc(q.a)} — ${esc(q.h)}</div><div class="ask">${R(q.rw?'{言葉|ことば}の {読|よ}み':'□の {読|よ}み')}：${esc(q.r)}</div>`;
  if(f==='m')return `<div class="sent" style="font-size:24px">${R(q.m)}</div>`;
  if(f==='j')return `<div class="sent">${pl(cut(q)[0])}${tg(q.h)}${pl(cut(q)[2])}</div>`;
  if(f==='g')return `<div class="sent">${pl(cut(q)[0])}${esc(q.x)}${pl(cut(q)[2])}</div>`;
  const [a,w,b]=cut(q);
  return `<div class="sent">${pl(a)}${tg(f==='y'?w:kata(q.r))}${pl(b)}</div>`;
}
const choices=(q,f)=>f==='s'?KOU.map(k=>[k[0],k[0]+'　'+k[1]]):q.c?q.c.map(x=>[x,x]):[];
const answer=(q,f)=>f==='y'||f==='u'?q.r:f==='s'?q.a:f==='g'?q.x+' → '+q.w:f==='t'?q.w:f==='m'||f==='j'?q.y:q.w;
/* 答えのあとの説明（ふりがなつき） */
function expl(q,f,pr){   // pr＝練習のとき（模擬テストの画面は 変えない）
  const full=q.sf?`<dt>${R('{文|ぶん}')}</dt><dd>${R(q.sf).replace(/\[(.+?)\]/,'<b class="tg">$1</b>')}</dd>`:'';
  let h='';
  if(f==='j'||f==='m')h=`<dt>${esc(q.y)}（${esc([q.r].concat(q.ar||[]).join('・'))}）</dt><dd>${R(q.m)}</dd>`;
  else if(f==='s')h=`<dt>${esc(q.w)}（${esc(q.r)}）</dt><dd>${R(q.m)}</dd>`;
  else if(f==='b')h=`<dt>${R('{部首|ぶしゅ}の {名前|なまえ}')}</dt><dd>${esc(q.a)}：${esc(q.m)}</dd>`;
  else if(f==='k')h=`<dd>${q.h.map(x=>esc(x.replace('□',q.w))).join('、')}</dd>`;
  else if(f==='t')h=`<dd>${R(q.m)}</dd>`;
  else if(f==='g')h=`<dt>${R('{正|ただ}しい {言葉|ことば}')}</dt><dd>${R(q.m)}</dd>`;
  else if(f==='u')h=`<dd>${R(q.m)}</dd>`;
  if(pr&&q.ow&&'wdojt'.includes(f))h+=`<dt>${R('ほかの {書|か}き{方|かた}')}</dt><dd>${R('「'+q.ow+'」と {書|か}いても {正|ただ}しい。')}</dd>`;
  return `<dl class="ex">${h}${full}</dl>`;
}

/* ── 練習 ── */
function start(list,f){
  if(!list.length)return toast('{問題|もんだい}が ありません。');
  S={mode:'p',q:list.map(q=>({q:BY[q.i],f:f||q.as||defF(q)})),k:0,ok:0,done:0,first:list.length};ques();
}
const defF=q=>{const u=me(),l=[];for(const d of Object.keys(u.log).sort())for(const x of u.log[d])if(x[0]===q.i)l.push(x[2]);return l.length&&q.f.includes(l[l.length-1])?l[l.length-1]:q.f[Math.floor(Math.random()*q.f.length)]};
function ques(){
  const {q,f,again}=S.q[S.k],kd=kind(q,f);S.ans=false;S.before=me().st[q.i];
  show(top_(`<span class="sub" style="margin:0">${S.k+1} / ${S.q.length}</span>`)+`<div class="bar"><i style="width:${S.k/S.q.length*100}%"></i></div>
  <div class="box"><div class="kd">${LV[q.l]}　${R(FN[f])}${again?'　'+R('（もう{一度|いちど}）'):''}</div><p class="ask">${R(ORD[f])}${f==='u'&&q.yk?'　'+R(q.yk==='音'?'（{音読|おんよ}みで）':'（{訓読|くんよ}みで）'):''}</p>${body(q,f)}</div>
  <div id="an">${kd==='in'?`<form data-f="ans"><input class="in" id="in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="ja" aria-label="読み" placeholder="ひらがな"><div id="ms"></div><div class="rows"><button class="go">${R('{答|こた}える')}</button>${`<button type="button" class="go sec" data-a="dunno">わからない</button>`}</div></form>`
   :kd==='ch'?opts(q,f)+`<div class="rows">${go('dunno','わからない','sec')}</div>`
   :`<p class="ask">${R('{紙|かみ}に {書|か}いてから、{答|こた}えを {見|み}よう。')}</p>${go('open','{答|こた}えを {見|み}る')}`}</div>`,'play');
  const i=document.getElementById('in');if(i)i.focus({preventScroll:true});
}
const opts=(q,f,sel)=>{const c=choices(q,f);return `<div class="opts ${c.every(x=>x[1].length<4)?'c':''}">${c.map(x=>`<button class="opt ${sel===x[0]?'sel':''}" data-a="opt" data-k="${esc(x[0])}">${R(x[1])}</button>`).join('')}</div>`};
function result(ok,mine){
  if(S.ans)return;S.ans=true;const {q,f,again}=S.q[S.k];
  if(!again){rec(q,f,ok);S.done++;if(ok)S.ok++}
  if(!ok)S.q.push({q,f,again:1});
  S.last={ok,again};
  const an=document.getElementById('an');
  if(kind(q,f)==='ch')an.querySelectorAll('.opt').forEach(b=>{b.disabled=true;if(b.dataset.k===(f==='m'?q.y:f==='s'||f==='b'?q.a:q.w))b.classList.add('ok');else if(b.dataset.k===mine)b.classList.add('ng')});
  const keep=kind(q,f)==='ch'?an.querySelector('.opts').outerHTML:'';
  const due=again?'':R('つぎは ')+md(me().st[q.i].due)+R(' から');
  an.innerHTML=keep+`<div class="fb ${ok?'ok':'ng'}" role="status"><div class="hd">${ok?'○ '+R('{正解|せいかい}'):'× '+R('ざんねん')}</div><div class="an">${R('{答|こた}え')}：<b>${esc(f==='b'?q.a:answer(q,f))}</b>${mine&&!ok&&kind(q,f)==='in'?'　（'+esc(mine)+'）':''}</div><div class="nx">${due}</div></div><div class="box">${expl(q,f,1)}</div>
  <div class="stick rows">${!ok&&kind(q,f)==='in'&&mine&&!again?go('typo','{打|う}ちまちがい（○にする）','sec'):''}${go('next',S.k+1<S.q.length?'つぎへ':'おわり')}</div>`;
  lock();an.scrollIntoView({block:'nearest'});const n=an.querySelector('[data-a=next]');if(n)n.focus({preventScroll:true});
}
function openAns(){
  const {q,f}=S.q[S.k];
  document.getElementById('an').innerHTML=`<div class="box"><div class="ask">${R('{答|こた}え')}</div><div class="ans sent">${esc(answer(q,f))}</div>${expl(q,f,1)}</div><p class="ask">${R('とめ・はね・はらいも {見|み}て、{自分|じぶん}で {丸|まる}つけを しよう。')}</p><div class="rows">${go('self','○ {書|か}けた','','data-k="1"')}${go('self','× まちがえた','sec','data-k="0"')}</div>`;lock();
}
function selfMark(ok){
  if(S.ans)return;S.ans=true;const {q,f,again}=S.q[S.k];
  if(!again){rec(q,f,ok);S.done++;if(ok)S.ok++}if(!ok)S.q.push({q,f,again:1});nextQ();
}
function nextQ(){if(++S.k<S.q.length)return ques();
  show(top_()+`<h1>おしまい</h1><div class="box"><div class="score">${S.ok} / ${S.done}</div><p>${R('{最初|さいしょ}に {正解|せいかい}した {数|かず}です。まちがえた {問題|もんだい}は、あした また {出|で}ます。')}</p></div><div class="rows">${go('mix','もっと やる','sec')}${go('home','ホームへ')}</div>`,'end')}

/* ── 模擬テスト ── とちゅうは u.mock に残る。{lv,day,t0,used,q:[{i,f}],a:{番号:答え}} */
let tick=0;
function mockNew(){
  const u=me(),seen=u.st,q=C.mock(pool(u.lv),plan(u.lv),seen);
  mutMe(u=>{u.mock={lv:u.lv,day:today(),used:0,q,a:{},k:0}});mockGo();
}
function mockGo(){DB=load();const m=me().mock;if(!m)return home();if(m.q.some(x=>!BY[x.i])){   // 外した問題を ぬく。答えの番号も いっしょに つめる
    const keep=m.q.map((x,k)=>k).filter(k=>BY[m.q[k].i]),re=o=>o&&Object.fromEntries(keep.map((k,n)=>[n,o[k]]).filter(x=>x[1]!==undefined));
    m.k=keep.filter(k=>k<(m.k||0)).length;m.a=re(m.a)||{};if(m.p)m.p=re(m.p);m.q=keep.map(k=>m.q[k]);
    if(!m.q.length){mutMe(u=>{delete u.mock});return home()}
  }
  S={mode:'m',m,k:Math.min(m.k||0,m.q.length-1),t:Date.now()};clearInterval(tick);tick=setInterval(()=>{if(!S||S.mode!=='m')return clearInterval(tick);const e=document.getElementById('tm');if(e)e.textContent=clock()},1000);mockQ()}
const usedMs=()=>S.m.used+(Date.now()-S.t);
const clock=()=>{const r=3600-Math.floor(usedMs()/1000),a=Math.abs(r);return (r<0?'＋':'')+Math.floor(a/60)+':'+String(a%60).padStart(2,'0')};
function mockSave(){const now=Date.now();S.m.used+=now-S.t;S.t=now;S.m.k=S.k;mutMe(u=>{u.mock=S.m})}
function mockQ(){
  const x=S.m.q[S.k],q=BY[x.i],f=x.f,kd=kind(q,f),a=S.m.a[S.k];
  show(`<div class="top"><button class="nav" data-a="mockout">← ${R('とちゅうで やめる')}</button><span class="sp"></span><b id="tm">${clock()}</b></div><div class="bar"><i style="width:${(S.k+1)/S.m.q.length*100}%"></i></div>
  <div class="box"><div class="kd">${R('{問|とい}')} ${S.k+1} / ${S.m.q.length}　${R(FN[f])}</div><p class="ask">${R(ORD[f])}</p>${body(q,f)}</div>
  ${kd==='in'?`<form data-f="mans"><input class="in" id="in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="ja" aria-label="読み" placeholder="ひらがな" value="${esc(a||'')}"></form>`:kd==='ch'?opts(q,f,a):`<p class="ask">${R('{紙|かみ}に ')}<b>${S.k+1}</b>${R(' と {番号|ばんごう}を {書|か}いて、{答|こた}えを {書|か}こう。{丸|まる}つけは さいごに します。')}</p><label class="f"><input type="checkbox" id="wr" ${a?'checked':''} style="width:28px;height:28px"> ${R('{書|か}いた')}</label>`}
  <div class="stick rows">${S.k?go('mprev','まえへ','sec'):''}${S.k+1<S.m.q.length?go('mnext','つぎへ'):go('mfin','{終|お}わる')}</div>
  <details><summary>${R('{問題|もんだい}の {番号|ばんごう}から えらぶ')}</summary><div class="nums">${S.m.q.map((y,k)=>`<button data-a="mjump" data-k="${k}" class="${S.m.a[k]?'a':''} ${k===S.k?'now':''}">${k+1}</button>`).join('')}</div><div class="rows">${go('mfin','ここで {終|お}わる','sec')}</div></details>`,'mock');
  const i=document.getElementById('in');if(i)i.focus({preventScroll:true});
}
function mTake(){const i=document.getElementById('in'),w=document.getElementById('wr');if(i){const v=i.value.trim();if(v)S.m.a[S.k]=v;else delete S.m.a[S.k]}if(w){if(w.checked)S.m.a[S.k]='紙';else delete S.m.a[S.k]}}
function mMove(k){mTake();S.k=k;mockSave();mockQ()}
function mFinAsk(){mTake();mockSave();const n=S.m.q.length-Object.keys(S.m.a).length;ask((n?'まだの {問題|もんだい}が '+n+'{問|もん} あります。':'')+'{終|お}わって {丸|まる}つけを しますか？','{終|お}わる',()=>{S.m.fin=1;mockSave();mockMark()})}
function mockMark(){
  const w=S.m.q.map((x,k)=>({x,k,q:BY[x.i]})).filter(o=>kind(o.q,o.x.f)==='pa');S.m.p=S.m.p||{};
  show(top_()+`<h1>${R('{紙|かみ}の {丸|まる}つけ')}</h1><p class="sub">${R('{自分|じぶん}の {字|じ}と くらべて、○か ×を おそう。')}</p>${w.map(o=>`<div class="box it"><div class="no">${o.k+1}</div><div class="bd">${body(o.q,o.x.f)}<div class="ans sent">${esc(answer(o.q,o.x.f))}</div><div class="mk" data-k="${o.k}"><button data-a="pm" data-k="${o.k}" data-v="1" class="o ${S.m.p[o.k]===1?'on':''}" aria-label="${o.k+1}番 正解">○</button><button data-a="pm" data-k="${o.k}" data-v="0" class="x ${S.m.p[o.k]===0?'on':''}" aria-label="${o.k+1}番 まちがい">×</button></div></div></div>`).join('')}<div class="stick">${go('mscore','{点数|てんすう}を {出|だ}す')}</div>`,'mark');
}
function mockScore(){
  const left=S.m.q.filter((x,k)=>kind(BY[x.i],x.f)==='pa'&&S.m.p[k]==null&&S.m.a[k]).length;
  if(left&&!mockScore.ok)return ask('まだ {丸|まる}つけを して いない {問題|もんだい}が '+left+'{問|もん} あります。×に して {点数|てんすう}を {出|だ}しますか？','{出|だ}す',()=>{mockScore.ok=1;mockScore();mockScore.ok=0});
  const pt=Object.fromEntries(plan(S.m.lv).map(p=>[p.f,p.p])),F={},miss=[];let sc=0,mx=0;
  const res=S.m.q.map((x,k)=>{const q=BY[x.i],f=x.f,kd=kind(q,f),a=S.m.a[k],ok=kd==='pa'?S.m.p[k]===1:kd==='in'?C.judge(q,a||'')==='ok':a===(f==='m'?q.y:f==='s'||f==='b'?q.a:q.w);F[f]=F[f]||[0,0];F[f][1]+=pt[f];mx+=pt[f];if(ok){F[f][0]+=pt[f];sc+=pt[f]}else miss.push({q,f,a:kd==='pa'?'':a||'',k});return ok});
  const t={d:today(),lv:S.m.lv,s:sc,x:mx,F,min:Math.round(S.m.used/60000),miss:miss.map(m=>[m.q.i,m.f])};
  mutMe(u=>{if(!u.mock)return;const day=today();S.m.q.forEach((x,k)=>{u.st[x.i]=C.next(u.st[x.i],res[k],day);(u.log[day]=u.log[day]||[]).push([x.i,res[k]?1:0,x.f])});u.tests.push(t);delete u.mock});
  S=null;testView(t,miss);
}
function testView(t,miss){
  miss=miss||t.miss.filter(m=>BY[m[0]]).map(m=>({q:BY[m[0]],f:m[1],a:''}));
  show(top_()+`<h1>${LV[t.lv]} ${R('{模擬|もぎ}テスト')}</h1><p class="sub">${t.d}・${t.min}${R('{分|ぷん}')}</p><div class="box"><div class="score">${t.s} <small>/ ${t.x}${R('{点|てん}')}</small></div><p>${R(t.s>=t.x*.7?'{合格|ごうかく}の めやす（140{点|てん}）を こえました。':'{合格|ごうかく}の めやす（140{点|てん}）まで、あと '+Math.ceil(t.x*.7-t.s)+'{点|てん}。')}</p></div>
  <div class="tw"><table><tr><th>${R('{分野|ぶんや}')}</th><th>${R('{点|てん}')}</th></tr>${Object.keys(t.F).map(f=>`<tr><td>${R(FN[f])}</td><td class="n">${t.F[f][0]} / ${t.F[f][1]}</td></tr>`).join('')}</table></div>
  <h2>${R('まちがえた {問題|もんだい}')}（${miss.length}）</h2>${miss.map(m=>`<div class="box"><div class="kd">${m.k!=null?m.k+1+'　':''}${R(FN[m.f])}</div>${body(m.q,m.f)}<div class="ans">${esc(m.f==='b'?m.q.a:answer(m.q,m.f))}${m.a?`<small style="color:var(--mute)">　（${esc(m.a)}）</small>`:''}</div>${expl(m.q,m.f)}</div>`).join('')}`,'test');
}

/* ── きろく・まちがい・本物の過去問 ── */
function hist(){
  const u=me(),ds=Object.keys(u.log).sort().reverse();
  show(top_()+`<h1>${R('{毎日|まいにち}の きろく')}</h1><div class="tw"><table><tr><th>${R('{日|ひ}')}</th><th>${R('{問題|もんだい}')}</th><th>○</th><th>×</th><th>${R('まちがえた {言葉|ことば}')}</th></tr>${ds.map(d=>{const l=u.log[d],o=l.filter(x=>x[1]).length;return `<tr><td class="n">${d}</td><td>${l.length}</td><td>${o}</td><td>${l.length-o}</td><td>${[...new Set(l.filter(x=>!x[1]&&BY[x[0]]).map(x=>esc(word(BY[x[0]]))))].join('、')}</td></tr>`}).join('')||'<tr><td colspan="5">'+R('まだ ありません')+'</td></tr>'}</table></div>
  <h2>${R('テスト')}</h2>${u.tests.length?u.tests.map((t,k)=>`<div class="rows"><button class="go sec" data-a="tview" data-k="${k}">${t.d}　${LV[t.lv]}　${t.s}/${t.x}${R('{点|てん}')}</button></div>`).reverse().join(''):'<p>'+R('まだ ありません')+'</p>'}
  <h2>${R('ファイルに {出|だ}す（エクセルで {開|ひら}けます）')}</h2><div class="rows">${go('csv','{記録|きろく}を {出|だ}す','sec')}</div>`,'hist');
}
const word=q=>q.y||(q.f[0]==='t'?q.a+'―'+q.h.replace('□',q.w).replace(/□/g,''):q.f[0]==='g'?plain(q.m):q.f[0]==='u'?q.h[0].map(p=>p[0]).join(''):q.w);
function weak(){
  const u=me(),a=pool(u.lv).filter(q=>u.st[q.i]&&u.st[q.i].x&&u.st[q.i].b<C.MASTER).sort((p,q)=>u.st[q.i].x-u.st[p.i].x);
  show(top_()+`<h1>${R('まちがえた {問題|もんだい}')} ${LV[u.lv]}（${a.length}）</h1>${a.length?go('weakgo','この {中|なか}から '+Math.min(u.n,a.length)+'{問|もん} やる'):''}<div class="tw" style="margin-top:12px"><table><tr><th>${R('{言葉|ことば}')}</th><th>${R('{分野|ぶんや}')}</th><th>×</th><th>${R('つぎ')}</th></tr>${a.slice(0,200).map(q=>`<tr><td>${esc(word(q))}</td><td>${R(FN[q.f[0]])}</td><td>${u.st[q.i].x}</td><td class="n">${md(u.st[q.i].due)}</td></tr>`).join('')}</table></div>`,'weak');
}
function ext(){
  const u=me();
  show(top_()+`<h1>${R('{本物|ほんもの}の {過去問|かこもん}')}</h1><div class="box"><p>${R('{漢検|かんけん}の {公式|こうしき}サイトに、1{回分|かいぶん}の {問題|もんだい}と {答|こた}え（PDF）が あります。{印刷|いんさつ}して やり、{点数|てんすう}を ここに {残|のこ}そう。')}</p><a class="nav" href="https://www.kanken.or.jp/kanken/grades/sample/" target="_blank" rel="noopener">${R('{公式|こうしき}サイトを {開|ひら}く')} ↗</a></div>
  <form class="box" data-f="ext"><div class="f"><span>${R('{級|きゅう}')}</span><select id="xl" aria-label="級">${LK.map(k=>`<option value="${k}" ${k===u.lv?'selected':''}>${LV[k]}</option>`).join('')}</select></div><div class="f"><span>${R('{点数|てんすう}')}</span><input type="text" id="xs" inputmode="numeric" style="width:90px" aria-label="点数"> / <input type="text" id="xm" inputmode="numeric" value="200" style="width:90px" aria-label="満点"></div><div class="f"><span>${R('まちがえた {言葉|ことば}')}</span><input type="text" id="xw" style="flex:1" aria-label="まちがえた言葉"></div>
  <details><summary>${R('{採点|さいてん}の {結果|けっか}を はりつける')}</summary><textarea id="xp" rows="3" placeholder="漢検 3級 2026-12-29 152/200 まちがい：愛憎、惜別" aria-label="採点の結果"></textarea></details><button class="go">${R('{残|のこ}す')}</button></form>
  <h2>${R('これまで')}</h2>${u.ext.length?u.ext.map((e,k)=>`<div class="box">${e.d}　${LV[e.lv]}　<b>${e.score} / ${e.max}</b>${e.miss.length?'<br>'+esc(e.miss.join('、')):''} <button class="lk" data-a="extdel" data-k="${k}">${R('{消|け}す')}</button></div>`).reverse().join(''):'<p>'+R('まだ ありません')+'</p>'}`,'ext');
}
function extAdd(){
  const v=i=>document.getElementById(i).value.trim(),p=v('xp')?C.parseResult(v('xp')):{};
  const num=s=>/^\d{1,3}$/.test(s.normalize('NFKC'))?+s.normalize('NFKC'):NaN;
  const e={d:p.d||today(),lv:p.lv||v('xl'),score:p.score!=null?p.score:num(v('xs')),max:p.max||num(v('xm')),miss:p.miss||v('xw').split(/[、,\s　]+/).filter(Boolean)};
  if(!(e.score>=0&&e.max>0&&e.score<=e.max))return toast('{点数|てんすう}を {数字|すうじ}で {入|い}れてください。');
  if(me().ext.some(x=>x.d===e.d&&x.lv===e.lv&&x.score===e.score&&x.max===e.max&&x.miss.join()===e.miss.join()))return toast('{同|おな}じ {結果|けっか}が もう あります。');
  mutMe(u=>{u.ext.push(e)});toast('{残|のこ}しました。');ext();
}
function save(name,text,type){const f=new File([text],name,{type});if(/iPad|iPhone|Android/.test(navigator.userAgent)&&navigator.canShare&&navigator.canShare({files:[f]}))return navigator.share({files:[f]}).catch(()=>{});const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function csvText(){const u=me(),r=[['名前','日づけ','級','分野','言葉','結果']];
  for(const d of Object.keys(u.log).sort())for(const [i,o,f] of u.log[d]){const q=BY[i];r.push([u.name,d,q?LV[q.l]:'',plain(FN[f]||''),q?word(q):i,o?'○':'×'])}
  for(const t of u.tests)r.push([u.name,t.d,LV[t.lv],'模擬テスト','',t.s+'点（'+t.x+'点満点）']);
  for(const e of u.ext)r.push([u.name,e.d,LV[e.lv],'本物の過去問',e.miss.join('、'),e.score+'点（'+e.max+'点満点）']);
  return '\ufeff'+r.map(x=>x.map(C.csvCell).join(',')).join('\r\n')+'\r\n'}
const safe=s=>s.replace(/[\\/:*?"<>|]/g,'_');

/* ── 押したとき ── */
const ACT={
  home:()=>{if(S&&S.mode==='m'){mockSave()}home()},
  lv:k=>{mutMe(u=>{u.lv=k});home()},mix:()=>{const u=me();start(C.mix(pool(u.lv),u.st,u.n,today(),plan(u.lv)))},
  field:k=>{const u=me();start(C.pick(pool(u.lv,k),u.st,u.n,today()),k)},
  open:openAns,self:k=>selfMark(k==='1'),dunno:()=>result(false,''),next:nextQ,
  opt:(k,b)=>{if(S.mode==='m'){S.m.a[S.k]=k;mockSave();document.querySelectorAll('.opt').forEach(x=>x.classList.toggle('sel',x===b))}else{const {q,f}=S.q[S.k];result(k===(f==='m'?q.y:f==='s'||f==='b'?q.a:q.w),k)}},
  typo:()=>{const {q}=S.q[S.k];if(S.last.ok)return;flip(q);S.last.ok=true;S.ok++;S.q.pop();nextQ()},
  mockask:()=>ask('{紙|かみ}と えんぴつを {用意|ようい}しよう。とちゅうで やめても、つづきから できます。','はじめる',mockNew),mockgo:()=>{const m=me().mock;mockGo();if(m&&m.fin)mockMark()},
  mockdrop:()=>ask('とちゅうの {模擬|もぎ}テストを {消|け}しますか？','{消|け}す',()=>{mutMe(u=>{delete u.mock});home()}),
  mockout:()=>{mTake();mockSave();home()},mprev:()=>mMove(S.k-1),mnext:()=>mMove(S.k+1),mjump:k=>mMove(+k),mfin:mFinAsk,mscore:mockScore,
  pm:(k,b)=>{S.m.p[k]=+b.dataset.v;mockSave();b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))},
  hist,weak,ext,weakgo:()=>{const u=me(),a=pool(u.lv).filter(q=>u.st[q.i]&&u.st[q.i].x&&u.st[q.i].b<C.MASTER);start(C.shuffle(a).slice(0,u.n))},
  tview:k=>testView(me().tests[+k]),extdel:k=>ask('この {記録|きろく}を {消|け}しますか？','{消|け}す',()=>{mutMe(u=>{u.ext.splice(+k,1)});ext()}),
  csv:()=>save('漢検の記録_'+safe(me().name)+'_'+today()+'.csv',csvText(),'text/csv'),
  users,use:k=>{mutate(d=>{d.cur=+k});SID=+k;home()},num:k=>{mutMe(u=>{u.n=+k});users()},
  bak:()=>save('漢検の控え_'+today()+'.json',JSON.stringify(load()),'application/json'),rest:()=>document.getElementById('rf').click(),
  del:()=>ask('「'+me().name.replace(/[{}|]/g,'')+'」の {漢検|かんけん}の {記録|きろく}を ぜんぶ {消|け}します。もどせません。','{消|け}す',()=>{mutate(d=>{const i=me(d).id;d.users=d.users.filter(u=>u.id!==i);d.cur=d.users[0]?d.users[0].id:0});SID=null;home()}),
  dlgno:()=>{ov.innerHTML=''},dlgyes:()=>{ov.innerHTML='';const f=ask.fn;ask.fn=null;if(f)f()}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;if(Date.now()<lockT)return;if(ov.innerHTML&&!ov.contains(b))return;const f=ACT[b.dataset.a];if(f)f(b.dataset.k,b)});
document.addEventListener('change',e=>{
  if(e.target.id==='rf'&&e.target.files[0]){const r=new FileReader();r.onload=()=>{let d;try{d=JSON.parse(r.result)}catch(x){}if(!d||d.app!==TAG||!Array.isArray(d.users))return toast('この アプリの {控|ひか}えでは ありません。');ask('いまの {記録|きろく}を、{控|ひか}えの {中身|なかみ}に {入|い}れかえます。','もどす',()=>{mutate(o=>{const n=fix(d);o.users=n.users;o.cur=n.cur});SID=null;home()})};r.readAsText(e.target.files[0]);e.target.value=''}
});
document.addEventListener('submit',e=>{e.preventDefault();if(Date.now()<lockT)return;const f=e.target.dataset.f;
  if(f==='add'){const n=document.getElementById('un').value.trim();if(!n)return toast('{名前|なまえ}を {入|い}れてください。');if(DB.users.some(u=>u.name===n))return toast('その {名前|なまえ}は もう あります。');const lv=document.getElementById('ul').value;mutate(d=>{const id=Math.max(0,...d.users.map(u=>+u.id||0))+1;d.users.push({id,name:n,lv,n:10,st:{},log:{},tests:[],ext:[]});d.cur=id;SID=id});home()}
  if(f==='ans'){const v=document.getElementById('in').value,{q}=S.q[S.k],r=C.judge(q,v),ms=t=>{document.getElementById('ms').innerHTML='<p class="msg">'+R(t)+'</p>'};
    if(r==='empty')return ms('{読|よ}みを {入|い}れてください。');if(r==='kanji')return ms('ひらがなで {入|い}れてください。');if(r==='roma')return ms('ローマ{字|じ}が のこって います。');result(r==='ok',v.trim())}
  if(f==='mans'){if(S.k+1<S.m.q.length)mMove(S.k+1);else mFinAsk()}
  if(f==='ext')extAdd();
});
home();
