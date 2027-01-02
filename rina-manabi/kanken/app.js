'use strict';
/* イーリンの「漢検」。記録のキーは rinam-kentei-v1 だけ。ほかのアプリの記録（理奈さんの kanji-app-kentei-v1 も）は 読まない・書かない・消さない。
   もとは 漢字アプリ_漢検/app.js（12/29 に分けた。1 人用・5 つの級・キー操作） */
const KEY='rinam-kentei-v1',TAG='rinam-kentei',C=window.Core,D=window.KENTEI,QS=D.q,BY=Object.fromEntries(QS.map(q=>[q.i,q]));
const LV={'5':'5級','4':'4級','3':'3級','j2':'準2級','2':'2級'},LK=['5','4','3','j2','2'],SET=10,PASS=lv=>lv==='2'?160:140;
const FN={y:'{読|よ}み',u:'{音|おん}と{訓|くん}の{読|よ}み',d:'{同音|どうおん}・{同訓異字|どうくんいじ}',k:'{共通|きょうつう}の{漢字|かんじ}',s:'{熟語|じゅくご}の{構成|こうせい}',b:'{部首|ぶしゅ}',t:'{対義語|たいぎご}・{類義語|るいぎご}',o:'{送|おく}りがな',j:'{四字熟語|よじじゅくご}',m:'{四字熟語|よじじゅくご}の{意味|いみ}',g:'{誤字訂正|ごじていせい}',w:'{書|か}き{取|と}り',n:'{部首|ぶしゅ}の {名前|なまえ}',c:'{画数|かくすう}',p:'{音|おん}と {訓|くん}',h:'{熟語|じゅくご}{作|づく}り'};
/* 5級だけ 言い方が ちがう もの */
const FN5={d:'{同|おな}じ {読|よ}みの {漢字|かんじ}',j:'{四字|よじ}の {熟語|じゅくご}'},fn=(lv,f)=>lv==='5'&&FN5[f]||FN[f];
/* 本番と同じ数と配点（2026 年度 第 1 回）。合わせて 200 点 */
const PLAN={'4':[['y',30,1],['d',15,2,3],['k',5,2],['s',10,2],['b',10,1],['t',10,2],['o',5,2],['j',10,2],['g',5,2],['w',20,2]],
 'j2':[['y',30,1],['u',10,1,2],['s',10,2],['j',10,2],['m',5,2],['t',10,2],['d',10,2,2],['g',5,2],['o',5,2],['w',25,2]]};
PLAN['3']=PLAN['4'];PLAN['2']=PLAN['j2'];
PLAN['5']=[['y',20,1],['b',5,1],['n',5,1],['c',10,1],['o',5,2],['p',10,2],['j',10,2],['t',10,2],['h',5,2],['s',10,2],['d',10,2,2],['w',20,2]];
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
  if(!d||typeof d!=='object'||!Array.isArray(d.users))d={app:TAG,v:1,users:[],cur:1};
  d.app=TAG;
  d.users=d.users.filter(u=>u&&typeof u==='object'&&u.id!=null).map(u=>Object.assign({name:'理奈',lv:'5'},u,{n:SET,lv:LV[u.lv]?u.lv:'5',st:u.st||{},log:u.log||{},tests:Array.isArray(u.tests)?u.tests:[],ext:Array.isArray(u.ext)?u.ext:[]}));
  if(!d.users.length){d.users=[{id:1,name:'理奈',lv:'5',n:SET,st:{},log:{},tests:[],ext:[]}];d.cur=1}
  return d;
}
function load(){try{const s=localStorage.getItem(KEY);return fix(s?JSON.parse(s):null)}catch(e){broken=true;return fix(null)}}
let DB=load();
function mutate(fn){const d=load(),r=fn(d);try{localStorage.setItem(KEY,JSON.stringify(d));broken=false}catch(e){broken=true;toast('{記録|きろく}できませんでした。')}DB=d;return r}
const me=(d=DB)=>d.users.find(u=>u.id===(SID==null?d.cur:SID))||d.users.find(u=>u.id===d.cur)||d.users[0];
const mutMe=fn=>mutate(d=>{const u=me(d);return u&&fn(u)});
window.addEventListener('storage',e=>{if(e.key===KEY)DB=load()});
/* 1 問の結果を入れる。h＝やり直しの印（出直しは記録に入れない） */
const RKL=(q,f,ok,mo,a)=>window.RK&&RK.log('漢検',LV[q.l]||'',q.w||q.q||q.t||q.i,(FN[f]||'')+(mo||''),ok,a,q.i);
function rec(q,f,ok,day=today()){RKL(q,f,ok);mutMe(u=>{u.st[q.i]=C.next(u.st[q.i],ok,day);(u.log[day]=u.log[day]||[]).push([q.i,ok?1:0,f])})}
function flip(q,day=today()){   // 打ちまちがい：直前の × を ○ にする
  mutMe(u=>{const l=u.log[day]||[];for(let k=l.length-1;k>=0;k--)if(l[k][0]===q.i){l[k][1]=1;break}u.st[q.i]=S.before?C.next(S.before,true,day):C.next(undefined,true,day)});
}

/* ── 部品 ── */
let lockT=0,tt=0;const lock=()=>{lockT=Date.now()+350};
function show(h,name){app.innerHTML=(broken?'<p class="msg">'+R('この{画面|がめん}では {記録|きろく}を のこせません（プライベートモードなど）。')+'</p>':'')+h;lock();window.scrollTo(0,0);if(name!==show.n){if(name!=='home'&&show.n==='home')history.pushState({k:1},'');show.n=name}}
window.addEventListener('popstate',()=>{ov.innerHTML='';if(show.n!=='home'){show.n='home';home()}});
function toast(s){ts.innerHTML='<div class="toast">'+R(s)+'</div>';clearTimeout(tt);tt=setTimeout(()=>ts.innerHTML='',3500)}
function ask(msg,yes,fn,no='やめる'){ov.innerHTML='<div class="dlg" role="dialog" aria-modal="true"><div class="box"><p>'+R(msg)+'</p><div class="rows"><button class="go sec" data-a="dlgno">'+R(no)+'</button><button class="go" data-a="dlgyes">'+R(yes)+'</button></div></div></div>';ask.fn=fn;lock()}
const top_=(x='')=>'<div class="top"><button class="nav" data-a="home" data-key="Esc">← '+R('{戻|もど}る')+'</button><span class="sp"></span>'+x+'</div>';
const go=(a,t,cls='',d='')=>`<button class="go ${cls}" data-a="${a}" ${d}>${R(t)}</button>`;
const WEB=/^https?:$/.test(location.protocol)&&!/イーリン_漢検/.test(decodeURIComponent(location.pathname));

/* ── ホーム ── */
const pool=(lv,f)=>QS.filter(q=>q.l===lv&&(!f||q.f.includes(f)));
const stat=(u,qs)=>{const t=today();let s=0,m=0,due=0;for(const q of qs){const x=u.st[q.i];if(!x)continue;s++;if(x.b>=C.MASTER)m++;if(x.due<=t)due++}return {all:qs.length,s,m,due}};
function home(){
  DB=load();S=null;const u=me();SID=u.id;
  const all=pool(u.lv),a=stat(u,all),n=(u.log[today()]||[]).length,un=u.mock;
  show(`<div class="top"><a class="nav" id="omote" href="../../rina-home/#kanji" data-key="Esc">← もどる</a></div>
  <h1>${R('{漢検|かんけん}の {練習|れんしゅう}')}</h1>
  <div class="lv">${LK.map(k=>`<button data-a="lv" data-k="${k}" class="${k===u.lv?'on':''}" aria-pressed="${k===u.lv}">${LV[k]}</button>`).join('')}</div>
  <div class="box"><div class="st">${R('{今日|きょう}')} <b>${Math.floor(n/SET)}</b>${R('{回|かい}')}（${n}${R('{問|もん}')}）　${R('{復習|ふくしゅう}')} <b>${a.due}</b>${R('{問|もん}')}　${LV[u.lv]}：${a.all}${R('{問|もん}の うち やった')} ${a.s}・${R('おぼえた')} ${a.m}</div><div class="bar"><i style="width:${a.all?a.s/a.all*100:0}%"></i></div>
  ${go('mix','いろいろ まぜて '+u.n+'{問|もん}','','data-key="Enter"')}</div>
  ${un?`<div class="box wait"><b>${R('{模擬|もぎ}テストの とちゅうです')}</b>（${LV[un.lv]}・${Object.keys(un.a).length}/${un.q.length}）<div class="rows">${go('mockgo','つづきを やる')}${go('mockdrop','やめる','sec')}</div></div>`:`<div class="box"><b>${R('{模擬|もぎ}テスト')}</b>　${R('{本番|ほんばん}と {同|おな}じ {問題数|もんだいすう}（120{問|もん}・200{点|てん}・60{分|ぷん}）。{合格|ごうかく}の めやすは '+PASS(u.lv)+'{点|てん}。')}${go('mockask','{模擬|もぎ}テストを はじめる','sec')}</div>`}
  <h2>${R('{分野|ぶんや}を えらぶ')}</h2>${u.lv==='5'?'<p class="sub">'+R('はじめは「{画数|かくすう}」と「{部首|ぶしゅ}」から やると いいよ。')+'</p>':''}<div class="fl">${plan(u.lv).map(p=>{const s=stat(u,pool(u.lv,p.f)),l=lately(u,u.lv,p.f);return `<button data-a="field" data-k="${p.f}"><b>${R(fn(u.lv,p.f))}</b><small>${s.s}/${s.all}${R('{問|もん}')}${s.due?'・'+R('ふくしゅう')+' '+s.due:''}${l==null?'':'・'+R('{正解|せいかい}')+' '+l+'%'}</small></button>`}).join('')}</div>
  <div class="rows">${go('hist','{毎日|まいにち}の きろく','sec')}${go('weak','まちがえた {問題|もんだい}','sec')}${go('ext','{本物|ほんもの}の {過去問|かこもん}','sec')}${go('users','{設定|せってい}','sec')}</div>`,'home');
}
const lately=(u,lv,f)=>{const a=[];for(const d of Object.keys(u.log).sort().reverse()){for(const x of u.log[d].slice().reverse())if(x[2]===f&&BY[x[0]]&&BY[x[0]].l===lv)a.push(x[1]);if(a.length>=30)break}return a.length?Math.round(a.slice(0,30).reduce((p,c)=>p+c,0)/Math.min(30,a.length)*100):null};
function users(){
  show(top_()+`<h1>${R('{設定|せってい}')}</h1><h2>${R('{記録|きろく}の {控|ひか}え')}</h2><div class="rows">${go('bak','{控|ひか}えを {出|だ}す','sec')}${go('rest','{控|ひか}えから {戻|もど}す','sec')}</div><input type="file" id="rf" accept=".json,application/json" hidden>
  <h2>${R('{記録|きろく}を {消|け}す')}</h2><div class="rows">${go('del','{漢検|かんけん}の {記録|きろく}を ぜんぶ {消|け}す','sec')}</div>`,'users');
}

/* ── 問題の見せ方 ── kind：in（かなを入れる）／nu（数字を入れる）／ch（えらぶ）／p2（2 字えらぶ）／pa（紙に書く） */
const kind=(q,f)=>f==='y'||f==='u'?'in':f==='c'?'nu':f==='h'?'p2':'smnpb'.includes(f)||(q.c&&f!=='j')?'ch':'pa';
const OKU=[['ア','{音|おん}と {音|おん}'],['イ','{音|おん}と {訓|くん}'],['ウ','{訓|くん}と {訓|くん}'],['エ','{訓|くん}と {音|おん}']];
const KOU5=[['ア','{反対|はんたい}や {対|つい}に なる {意味|いみ}の {字|じ}を {組|く}み{合|あ}わせた もの（{強弱|きょうじゃく}）'],['イ','{同|おな}じような {意味|いみ}の {字|じ}を {組|く}み{合|あ}わせた もの（{進行|しんこう}）'],['ウ','{上|うえ}の {字|じ}が {下|した}の {字|じ}の {意味|いみ}を {説明|せつめい}して いる もの（{国旗|こっき}）'],['エ','{下|した}の {字|じ}から {上|うえ}の {字|じ}へ {返|かえ}って {読|よ}むと {意味|いみ}が よく わかる もの（{消火|しょうか}）']];
/* えらぶ問題の 正しい 答え（えらんだものと くらべる値） */
const right=(q,f)=>f==='m'?q.y:f==='n'?q.nm:'sbpc'.includes(f)?q.a:q.w;
const good=(q,f,v)=>f==='c'?String(v||'').normalize('NFKC').replace(/[^0-9]/g,'')===q.a:kind(q,f)==='in'?C.judge(q,v||'')==='ok':v===right(q,f);
const KOU=[['ア','{同|おな}じような {意味|いみ}の {漢字|かんじ}を {重|かさ}ねた もの（{岩石|がんせき}）'],['イ','{反対|はんたい}・{対応|たいおう}の {意味|いみ}の {字|じ}を {重|かさ}ねた もの（{高低|こうてい}）'],['ウ','{上|うえ}の {字|じ}が {下|した}の {字|じ}を {修飾|しゅうしょく}して いる もの（{洋画|ようが}）'],['エ','{下|した}の {字|じ}が {上|うえ}の {字|じ}の {目的語|もくてきご}・{補語|ほご}に なって いる もの（{着席|ちゃくせき}）'],['オ','{上|うえ}の {字|じ}が {下|した}の {字|じ}の {意味|いみ}を {打|う}ち{消|け}して いる もの（{非常|ひじょう}）']];
const ORD={y:'{赤|あか}い {字|じ}の {読|よ}みを ひらがなで。',u:'{赤|あか}い {字|じ}の {読|よ}みを ひらがなで。',d:'カタカナに あてはまる {漢字|かんじ}は？',k:'3つの □に {共通|きょうつう}して {入|はい}る {漢字|かんじ}は？',s:'この {熟語|じゅくご}の {組|く}み{立|た}ては？',b:'この {漢字|かんじ}の {部首|ぶしゅ}は？',t:'□に {入|はい}る {漢字|かんじ}を {書|か}こう。',o:'カタカナを {漢字|かんじ}1{字|じ}と {送|おく}りがなに。',j:'カタカナを {漢字|かんじ}に {直|なお}そう。',m:'この {意味|いみ}の {四字熟語|よじじゅくご}は？',g:'まちがって {使|つか}われて いる {漢字|かんじ}1{字|じ}を さがして、{正|ただ}しく {直|なお}そう。',w:'カタカナを {漢字|かんじ}に {直|なお}そう。',n:'この {漢字|かんじ}の {部首|ぶしゅ}の {名前|なまえ}は？',c:'この {漢字|かんじ}は、ぜんぶで {何画|なんかく}？（{総画数|そうかくすう}）',p:'この {熟語|じゅくご}の {読|よ}みの {組|く}み{合|あ}わせは？',h:'この {意味|いみ}の {熟語|じゅくご}に なるように、{漢字|かんじ}を 2{字|じ} {順番|じゅんばん}に えらぼう。'};
const cut=q=>{const m=q.s.match(/^(.*?)\[(.+?)\](.*)$/);return m?[m[1],m[2],m[3]]:[q.s,'','']};
/* 問題の文（ふりがなは付けない。本番と同じ） */
function body(q,f){
  const tg=s=>'<b class="tg">'+esc(s)+'</b>',pl=s=>esc(plain(s));
  if(f==='u')return `<div class="sent">${q.h[0].map(p=>p[1]?tg(p[0]):esc(p[0])).join('')}</div>`;
  if(f==='k')return `<div class="bigk">${q.h.map(esc).join('　')}</div>`;
  if('sbncp'.includes(f))return `<div class="bigk sent">${esc(q.w)}</div>`;
  if(f==='t')return `<div class="ask">${R(q.k==='対'?'{対義語|たいぎご}（{反対|はんたい}の {意味|いみ}）':'{類義語|るいぎご}（{似|に}た {意味|いみ}）')}</div><div class="bigk">${esc(q.a)} — ${esc(q.h)}</div><div class="ask">${R(q.rw?'{言葉|ことば}の {読|よ}み':'□の {読|よ}み')}：${esc(q.r)}</div>`;
  if(f==='m'||f==='h')return `<div class="sent" style="font-size:24px">${R(q.m)}</div>`;
  if(f==='j')return `<div class="sent">${pl(cut(q)[0])}${tg(q.h)}${pl(cut(q)[2])}</div>`;
  if(f==='g')return `<div class="sent">${pl(cut(q)[0])}${esc(q.x)}${pl(cut(q)[2])}</div>`;
  const [a,w,b]=cut(q);
  return `<div class="sent">${pl(a)}${tg(f==='y'?w:kata(q.r))}${pl(b)}</div>`;
}
const choices=(q,f)=>f==='s'?(q.l==='5'?KOU5:KOU).map(k=>[k[0],k[0]+'　'+k[1]]):f==='p'?OKU.map(k=>[k[0],k[0]+'　'+k[1]]):f==='n'?q.nc.map(x=>[x,x]):q.c?q.c.map(x=>[x,x]):[];
const answer=(q,f)=>f==='y'||f==='u'?q.r:f==='c'?q.a+'画':'sbp'.includes(f)?q.a:f==='n'?q.nm:f==='g'?q.x+' → '+q.w:f==='t'?q.w:f==='m'||f==='j'?q.y:q.w;
/* 音と訓：「ザン（音）＋だか（訓）」と 分けて出す。音は カタカナ、訓は ひらがな */
const ONKUN=q=>q.ps.map((x,k)=>{const on={ア:'11',イ:'10',ウ:'00',エ:'01'}[q.a][k]==='1';return '<b>'+esc(on?kata(x):x)+'</b>'+R(on?'（{音|おん}）':'（{訓|くん}）')}).join(' ＋ ');
/* 「ふりがなを見る」（練習だけ）。聞いている言葉のほかに ふりがなを付けた 問題の文。付けられない問題は '' */
function furi(q,f){
  const tg=s=>'<b class="tg">'+esc(s)+'</b>';
  if(f==='t'){const a=q.m.split(/ [⇔＝] /)[0];return a.includes('|')?body(q,f).replace(esc(q.a),R(a)):''}
  if(!'ywdojg'.includes(f)||!q.sf)return '';
  const m=q.sf.match(/^(.*?)\[(.+?)\](.*)$/),p=m&&plain(m[2]);if(!m||!/\|/.test(m[1]+m[3]))return '';
  let c;
  if(f==='j')c=tg(q.h);
  else if(f==='g'){if(p.split(q.w).length!==2)return '';c=R(m[2].replace(q.w,q.x))}
  else{const w=cut(q)[1],x=p.split(w);if(x.length!==2)return '';c=esc(x[0])+tg(f==='y'?w:kata(q.r))+esc(x[1])}
  return `<div class="sent">${R(m[1])}${c}${R(m[3])}</div>`;
}
const bodyF=(q,f)=>{const x=furi(q,f);return (x&&S.furi?x:body(q,f))+(x?`<button class="nav fr" data-a="furi" data-key="F" aria-pressed="${!!S.furi}">${R(S.furi?'ふりがなを かくす':'ふりがなを {見|み}る')}</button>`:'')};
/* 答えのあとの説明（ふりがなつき） */
function expl(q,f,pr){   // pr＝練習のとき（模擬テストの画面は 変えない）
  const full=q.sf?`<dt>${R('{文|ぶん}')}</dt><dd>${R(q.sf).replace(/\[(.+?)\]/,'<b class="tg">$1</b>')}</dd>`:'';
  let h='';
  if(f==='j'||f==='m')h=`<dt>${esc(q.y)}（${esc([q.r].concat(q.ar||[]).join('・'))}）</dt><dd>${R(q.m)}</dd>`;
  else if(f==='s')h=`<dt>${esc(q.w)}（${esc(q.r)}）</dt><dd>${R(q.m)}</dd>`;
  else if(f==='c')h=`<dt>${esc(q.w)}</dt><dd>${R('{総画数|そうかくすう}')} ${q.a}${R('{画|かく}')}</dd>`;
  else if(f==='p')h=`<dt>${esc(q.w)}（${esc(q.r)}）</dt><dd>${q.ps?ONKUN(q)+'<br>':''}${R(OKU.find(k=>k[0]===q.a)[1])}</dd>`;
  else if(f==='h')h=`<dt>${esc(q.w)}（${esc(q.r)}）</dt><dd>${R(q.m)}</dd>`;
  else if(f==='b'||f==='n')h=`<dt>${R('{部首|ぶしゅ}の {名前|なまえ}')}</dt><dd>${esc(q.a)}：${esc(q.m)}</dd>`;
  else if(f==='k')h=`<dd>${q.h.map(x=>esc(x.replace('□',q.w))).join('、')}</dd>`;
  else if(f==='t')h=`<dd>${R(q.m)}</dd>`;
  else if(f==='g')h=`<dt>${R('{正|ただ}しい {言葉|ことば}')}</dt><dd>${R(q.m)}</dd>`;
  else if(f==='u')h=`<dd>${R(q.m)}</dd>`;
  if(pr&&q.ow&&'wdojt'.includes(f))h+=`<dt>${R('ほかの {書|か}き{方|かた}')}</dt><dd>${R('「'+q.ow+'」と {書|か}いても {正|ただ}しい。')}</dd>`;
  if(pr&&q.im)h+=q.im.map((m,k)=>`<dt>${R('{意味|いみ}')}${f==='t'?'：'+R(q.m.split(/ [⇔＝] /)[k]):''}</dt><dd>${R(m[0])}<span class="en" lang="en">${esc(m[1])}</span></dd>`).join('');
  return `<dl class="ex">${h}${full}</dl>`;
}

/* ── 練習 ── */
function start(list,f){
  if(!list.length)return toast('{問題|もんだい}が ありません。');
  S={mode:'p',q:list.map(q=>({q:BY[q.i],f:f||q.as||defF(q)})),k:0,ok:0,done:0,first:list.length};ques();
}
const defF=q=>{const u=me(),l=[];for(const d of Object.keys(u.log).sort())for(const x of u.log[d])if(x[0]===q.i)l.push(x[2]);return l.length&&q.f.includes(l[l.length-1])?l[l.length-1]:q.f[Math.floor(Math.random()*q.f.length)]};
function ques(){
  const {q,f,again}=S.q[S.k],kd=kind(q,f);S.ans=false;S.niji='';S.before=me().st[q.i];
  show(top_(`<span class="sub" style="margin:0">${S.k+1} / ${S.q.length}</span>`)+`<div class="bar"><i style="width:${S.k/S.q.length*100}%"></i></div>
  <div class="box"><div class="kd">${LV[q.l]}　${R(fn(q.l,f))}${again?'　'+R('（もう{一度|いちど}）'):''}</div><p class="ask">${R(ORD[f])}${f==='u'&&q.yk?'　'+R(q.yk==='音'?'（{音読|おんよ}みで）':'（{訓読|くんよ}みで）'):''}</p><div id="bd">${bodyF(q,f)}</div></div>
  <div id="an">${kd==='in'||kd==='nu'?`<form data-f="ans">${inp(kd)}<div id="ms"></div><div class="rows"><button class="go" data-key="Enter">${R('{答|こた}える')}</button>${`<button type="button" class="go sec" data-a="dunno">わからない</button>`}</div></form>`
   :kd==='ch'||kd==='p2'?opts(q,f)+`<div class="rows">${go('dunno','わからない','sec','data-key="W"')}</div>`
   :`<p class="ask">${R('{紙|かみ}に {書|か}いてから、{答|こた}えを {見|み}よう。')}</p>${go('open','{答|こた}えを {見|み}る','','data-key="Enter"')}`}</div>`,'play');
  const i=document.getElementById('in');if(i)i.focus({preventScroll:true});
}
const inp=(kd,v='')=>`<input class="in" id="in" autocomplete="off" autocapitalize="off" spellcheck="false" ${kd==='nu'?'inputmode="numeric" maxlength="3" aria-label="画数" placeholder="数字"':'lang="ja" aria-label="読み" placeholder="ひらがな"'} value="${esc(v)}">`;
/* 2 字えらぶ（熟語作り）。押した順に入り、もう一度押すと取れる */
const niji=(q,sel='')=>`<div class="niji" aria-live="polite">${[0,1].map(i=>`<span>${esc(sel[i]||'')}</span>`).join('')}</div><div class="opts c">${q.c.map((x,i)=>`<button class="opt ${sel.includes(x)?'sel':''}" data-a="opt" data-k="${esc(x)}" data-key="${i+1}">${esc(x)}</button>`).join('')}</div>`;
const opts=(q,f,sel)=>{if(f==='h')return '<div id="nj">'+niji(q,sel)+'</div>';const c=choices(q,f);return `<div class="opts ${c.every(x=>x[1].length<4)?'c':''}">${c.map((x,i)=>`<button class="opt ${sel===x[0]?'sel':''}" data-a="opt" data-k="${esc(x[0])}" data-key="${i+1}">${R(x[1])}</button>`).join('')}</div>`};
function result(ok,mine){
  if(S.ans)return;S.ans=true;const {q,f,again}=S.q[S.k];
  if(!again){rec(q,f,ok);S.done++;if(ok)S.ok++}
  if(!ok&&!again)S.q.push({q,f,again:1});   // 出直しは 1 回だけ。つぎは あした
  S.last={ok,again};
  const an=document.getElementById('an');
  const era='ch p2'.includes(kind(q,f));if(era)an.querySelectorAll('.opt').forEach(b=>{b.disabled=true;if(f==='h'?q.w.includes(b.dataset.k):b.dataset.k===right(q,f))b.classList.add('ok');else if(f==='h'?(mine||'').includes(b.dataset.k):b.dataset.k===mine)b.classList.add('ng')});
  const keep=era?an.querySelector('.opts').outerHTML:'';
  const due=again?'':R('つぎは ')+md(me().st[q.i].due)+R(' から');
  an.innerHTML=keep+`<div class="fb ${ok?'ok':'ng'}" role="status"><div class="hd">${ok?'○ '+R('{正解|せいかい}'):'× '+R('ざんねん')}</div><div class="an">${R('{答|こた}え')}：<b>${esc(answer(q,f))}</b>${mine&&!ok&&kind(q,f)!=='ch'?'　（'+esc(mine)+'）':''}</div><div class="nx">${due}</div></div><div class="box">${expl(q,f,1)}</div>
  <div class="stick rows">${!ok&&(kind(q,f)==='in'||kind(q,f)==='nu')&&mine&&!again?go('typo','{打|う}ちまちがい（○にする）','sec'):''}${go('next',S.k+1<S.q.length?'つぎへ':'おわり','','data-key="Enter"')}</div>`;
  lock();an.scrollIntoView({block:'nearest'});const n=an.querySelector('[data-a=next]');if(n)n.focus({preventScroll:true});
}
function openAns(){
  const {q,f}=S.q[S.k];
  document.getElementById('an').innerHTML=`<div class="box"><div class="ask">${R('{答|こた}え')}</div><div class="ans sent">${esc(answer(q,f))}</div>${expl(q,f,1)}</div><p class="ask">${R('とめ・はね・はらいも {見|み}て、{自分|じぶん}で {丸|まる}つけを しよう。')}</p><div class="rows">${go('self','○ {書|か}けた','','data-k="1" data-key="1"')}${go('self','× まちがえた','sec','data-k="0" data-key="2"')}</div>`;lock();
}
function selfMark(ok){
  if(S.ans)return;S.ans=true;const {q,f,again}=S.q[S.k];
  if(!again){rec(q,f,ok);S.done++;if(ok)S.ok++}if(!ok&&!again)S.q.push({q,f,again:1});nextQ();
}
function nextQ(){if(++S.k<S.q.length)return ques();
  show(top_()+`<h1>おしまい</h1><div class="box"><div class="score">${S.ok} / ${S.done}</div><p>${R('{最初|さいしょ}に {正解|せいかい}した {数|かず}です。まちがえた {問題|もんだい}は、あした また {出|で}ます。')}</p></div><div class="rows">${go('mix','もっと やる','sec')}${go('home','おわる','','data-key="Enter"')}</div>`,'end')}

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
  show(`<div class="top"><button class="nav" data-a="mockout" data-key="Esc">← ${R('とちゅうで やめる')}</button><span class="sp"></span><b id="tm">${clock()}</b></div><div class="bar"><i style="width:${(S.k+1)/S.m.q.length*100}%"></i></div>
  <div class="box"><div class="kd">${R('{問|とい}')} ${S.k+1} / ${S.m.q.length}　${R(fn(q.l,f))}</div><p class="ask">${R(ORD[f])}</p>${body(q,f)}</div>
  ${kd==='in'||kd==='nu'?`<form data-f="mans">${inp(kd,a||'')}</form>`:kd==='ch'||kd==='p2'?opts(q,f,a):`<p class="ask">${R('{紙|かみ}に ')}<b>${S.k+1}</b>${R(' と {番号|ばんごう}を {書|か}いて、{答|こた}えを {書|か}こう。{丸|まる}つけは さいごに します。')}</p><label class="f"><input type="checkbox" id="wr" ${a?'checked':''} style="width:28px;height:28px"> ${R('{書|か}いた')}</label>`}
  <div class="stick rows">${S.k?go('mprev','まえへ','sec'):''}${S.k+1<S.m.q.length?go('mnext','つぎへ','','data-key="Enter"'):go('mfin','{終|お}わる')}</div>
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
  const res=S.m.q.map((x,k)=>{const q=BY[x.i],f=x.f,kd=kind(q,f),a=S.m.a[k],ok=kd==='pa'?S.m.p[k]===1:good(q,f,a);F[f]=F[f]||[0,0];F[f][1]+=pt[f];mx+=pt[f];if(ok){F[f][0]+=pt[f];sc+=pt[f]}else miss.push({q,f,a:kd==='pa'?'':a||'',k});return ok});
  const t={d:today(),lv:S.m.lv,s:sc,x:mx,F,min:Math.round(S.m.used/60000),miss:miss.map(m=>[m.q.i,m.f])};
  S.m.q.forEach((x,k)=>RKL(BY[x.i],x.f,res[k],'（模擬テスト）',S.m.a[k]));
  mutMe(u=>{if(!u.mock)return;const day=today();S.m.q.forEach((x,k)=>{u.st[x.i]=C.next(u.st[x.i],res[k],day);(u.log[day]=u.log[day]||[]).push([x.i,res[k]?1:0,x.f])});u.tests.push(t);delete u.mock});
  S=null;testView(t,miss);
}
function testView(t,miss){
  miss=miss||t.miss.filter(m=>BY[m[0]]).map(m=>({q:BY[m[0]],f:m[1],a:''}));
  show(top_()+`<h1>${LV[t.lv]} ${R('{模擬|もぎ}テスト')}</h1><p class="sub">${t.d}・${t.min}${R('{分|ぷん}')}</p><div class="box"><div class="score">${t.s} <small>/ ${t.x}${R('{点|てん}')}</small></div><p>${R(t.s>=PASS(t.lv)?'{合格|ごうかく}の めやす（'+PASS(t.lv)+'{点|てん}）を こえました。':'{合格|ごうかく}の めやす（'+PASS(t.lv)+'{点|てん}）まで、あと '+(PASS(t.lv)-t.s)+'{点|てん}。')}</p></div>
  <div class="tw"><table><tr><th>${R('{分野|ぶんや}')}</th><th>${R('{点|てん}')}</th></tr>${Object.keys(t.F).map(f=>`<tr><td>${R(fn(t.lv,f))}</td><td class="n">${t.F[f][0]} / ${t.F[f][1]}</td></tr>`).join('')}</table></div>
  <h2>${R('まちがえた {問題|もんだい}')}（${miss.length}）</h2>${miss.map(m=>`<div class="box"><div class="kd">${m.k!=null?m.k+1+'　':''}${R(fn(m.q.l,m.f))}</div>${body(m.q,m.f)}<div class="ans">${esc(answer(m.q,m.f))}${m.a?`<small style="color:var(--mute)">　（${esc(m.a)}）</small>`:''}</div>${expl(m.q,m.f)}</div>`).join('')}`,'test');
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
  show(top_()+`<h1>${R('まちがえた {問題|もんだい}')} ${LV[u.lv]}（${a.length}）</h1>${a.length?go('weakgo','この {中|なか}から '+Math.min(u.n,a.length)+'{問|もん} やる'):''}<div class="tw" style="margin-top:12px"><table><tr><th>${R('{言葉|ことば}')}</th><th>${R('{分野|ぶんや}')}</th><th>×</th><th>${R('つぎ')}</th></tr>${a.slice(0,200).map(q=>`<tr><td>${esc(word(q))}</td><td>${R(fn(q.l,q.f[0]))}</td><td>${u.st[q.i].x}</td><td class="n">${md(u.st[q.i].due)}</td></tr>`).join('')}</table></div>`,'weak');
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
function csvText(){const u=me(),r=[['日づけ','級','分野','言葉','結果']];
  for(const d of Object.keys(u.log).sort())for(const [i,o,f] of u.log[d]){const q=BY[i];r.push([d,q?LV[q.l]:'',plain(q?fn(q.l,f):FN[f]||''),q?word(q):i,o?'○':'×'])}
  for(const t of u.tests)r.push([t.d,LV[t.lv],'模擬テスト','',t.s+'点（'+t.x+'点満点）']);
  for(const e of u.ext)r.push([e.d,LV[e.lv],'本物の過去問',e.miss.join('、'),e.score+'点（'+e.max+'点満点）']);
  return '\ufeff'+r.map(x=>x.map(C.csvCell).join(',')).join('\r\n')+'\r\n'}

/* ── 押したとき ── */
const ACT={
  home:()=>{if(S&&S.mode==='m'){mockSave()}home()},
  lv:k=>{mutMe(u=>{u.lv=k});home()},mix:()=>{const u=me();start(C.mix(pool(u.lv),u.st,u.n,today(),plan(u.lv)))},
  field:k=>{const u=me();start(C.pick(pool(u.lv,k),u.st,u.n,today()),k)},
  furi:()=>{S.furi=!S.furi;const {q,f}=S.q[S.k],d=document.getElementById("bd");d.innerHTML=bodyF(q,f);const i=document.getElementById("in")||d.querySelector("[data-a=furi]");if(i)i.focus({preventScroll:true})},
  open:openAns,self:k=>selfMark(k==='1'),dunno:()=>result(false,''),next:nextQ,
  opt:(k,b)=>{const it=S.mode==='m'?{q:BY[S.m.q[S.k].i],f:S.m.q[S.k].f}:S.q[S.k];if(it.f==='h'){const m=S.mode==='m';let v=(m?S.m.a[S.k]:S.niji)||'';v=v.includes(k)?v.replace(k,''):v.length>1?k:v+k;document.getElementById('nj').innerHTML=niji(it.q,v);if(m){if(v)S.m.a[S.k]=v;else delete S.m.a[S.k];mockSave()}else{S.niji=v;if(v.length>1)result(v===it.q.w,v)}return}if(S.mode==='m'){S.m.a[S.k]=k;mockSave();document.querySelectorAll('.opt').forEach(x=>x.classList.toggle('sel',x===b))}else{const {q,f}=S.q[S.k];result(k===right(q,f),k)}},
  typo:()=>{const {q}=S.q[S.k];if(S.last.ok)return;flip(q);S.last.ok=true;S.ok++;S.q.pop();nextQ()},
  mockask:()=>ask('{紙|かみ}と えんぴつを {用意|ようい}しよう。とちゅうで やめても、つづきから できます。','はじめる',mockNew),mockgo:()=>{const m=me().mock;mockGo();if(m&&m.fin)mockMark()},
  mockdrop:()=>ask('とちゅうの {模擬|もぎ}テストを {消|け}しますか？','{消|け}す',()=>{mutMe(u=>{delete u.mock});home()}),
  mockout:()=>{mTake();mockSave();home()},mprev:()=>mMove(S.k-1),mnext:()=>mMove(S.k+1),mjump:k=>mMove(+k),mfin:mFinAsk,mscore:mockScore,
  pm:(k,b)=>{S.m.p[k]=+b.dataset.v;mockSave();b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))},
  hist,weak,ext,weakgo:()=>{const u=me(),a=pool(u.lv).filter(q=>u.st[q.i]&&u.st[q.i].x&&u.st[q.i].b<C.MASTER);start(C.shuffle(a).slice(0,u.n))},
  tview:k=>testView(me().tests[+k]),extdel:k=>ask('この {記録|きろく}を {消|け}しますか？','{消|け}す',()=>{mutMe(u=>{u.ext.splice(+k,1)});ext()}),
  csv:()=>save('漢検の記録_'+today()+'.csv',csvText(),'text/csv'),
  users,
  bak:()=>save('漢検の控え_'+today()+'.json',JSON.stringify(load()),'application/json'),rest:()=>document.getElementById('rf').click(),
  del:()=>ask('{漢検|かんけん}の {記録|きろく}を ぜんぶ {消|け}します。{戻|もど}せません。','{消|け}す',()=>{mutate(d=>{const f=fix(null);d.users=f.users;d.cur=f.cur});SID=null;home()}),
  dlgno:()=>{ov.innerHTML=''},dlgyes:()=>{ov.innerHTML='';const f=ask.fn;ask.fn=null;if(f)f()}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;if(Date.now()<lockT)return;if(ov.innerHTML&&!ov.contains(b))return;const f=ACT[b.dataset.a];if(f)f(b.dataset.k,b)});
document.addEventListener('change',e=>{
  if(e.target.id==='rf'&&e.target.files[0]){const r=new FileReader();r.onload=()=>{let d;try{d=JSON.parse(r.result)}catch(x){}if(!d||d.app!==TAG||!Array.isArray(d.users))return toast('この アプリの {控|ひか}えでは ありません。');ask('いまの {記録|きろく}を、{控|ひか}えの {中身|なかみ}に {入|い}れかえます。','もどす',()=>{mutate(o=>{const n=fix(d);o.users=n.users;o.cur=n.cur});SID=null;home()})};r.readAsText(e.target.files[0]);e.target.value=''}
});
document.addEventListener('submit',e=>{e.preventDefault();if(Date.now()<lockT)return;const f=e.target.dataset.f;
  if(f==='ans'){const v=document.getElementById('in').value,{q,f:fl}=S.q[S.k],r=fl==='c'?(!v.trim()?'emptyn':/^\d+画?$/.test(v.normalize('NFKC').trim())?good(q,'c',v)?'ok':'ng':'num'):C.judge(q,v),ms=t=>{document.getElementById('ms').innerHTML='<p class="msg">'+R(t)+'</p>'};
    if(r==='num'||r==='emptyn')return ms('{数字|すうじ}で {入|い}れてください。');if(r==='empty')return ms('{読|よ}みを {入|い}れてください。');if(r==='kanji')return ms('ひらがなで {入|い}れてください。');if(r==='roma')return ms('ローマ{字|じ}が のこって います。');result(r==='ok',v.trim())}
  if(f==='mans'){if(S.k+1<S.m.q.length)mMove(S.k+1);else mFinAsk()}
  if(f==='ext')extAdd();
});
/* マウスなしの操作（12/28 本人）。しるし data-key のある ボタンだけ。字を入れている間は Esc だけ */
document.addEventListener('click',e=>{const a=document.activeElement;if(e.detail>0&&a&&a.matches('button'))a.blur()});
addEventListener('keydown',e=>{if(e.repeat||e.isComposing||e.ctrlKey||e.altKey||e.metaKey||Date.now()<lockT)return;const k=e.key==='Escape'?'Esc':e.key.length===1?e.key.toUpperCase():e.key,t=e.target;if(k!=='Esc'&&t.matches&&t.matches('input,textarea,select'))return;
  if(ov.innerHTML){if(k==='Esc'){e.preventDefault();ACT.dlgno()}return}
  if(k==='Enter'&&t.matches&&t.matches('button,a,summary'))return;const b=[...app.querySelectorAll('[data-key]')].find(b=>!b.disabled&&b.dataset.key===k);if(!b)return;e.preventDefault();b.click()});
home();
