'use strict';
const KEY='elearn-v1',C=window.Core,IX=C.index(window.DD),BY=IX.by,DD=window.DD;
const app=document.getElementById('app'),$=s=>document.querySelector(s);
const today=()=>C.dayOf(new Date());
const NAME={c:'英単語',a:'英文',g:'英文法',k:'漢字カード',y:'漢字の読み',w:'漢字の書き',p:'哲学'},GS='cagkywp',GN=['','小1','小2','小3','小4','小5','小6','中1','中2','中3','高校'];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=s=>esc(s).replace(/\{([^|{}]+)\|([^|{}]+)\}/g,(m,a,b)=>D.set.ruby?`<ruby>${a}<rt>${b}</rt></ruby>`:a);
const H=s=>R(s).replace('[','<span class="hit">').replace(']','</span>');

/* ── 記録 ── 自分のキーだけに書く。書く前に読み直す（ほかのタブの記録を消さないため） */
let broken=false;
const isDay=t=>/^\d{4}-\d\d-\d\d$/.test(t);
function fix(d){
  d=d&&typeof d==='object'&&d.u?d:{u:{}};const b=C.blank(),u=Object.assign(b,d.u);
  for(const k of ['st','log','t'])if(!u[k]||typeof u[k]!=='object')u[k]={};
  for(const i in u.st){const s=u.st[i];if(!s||!(s.b in C.STEP)||!isDay(s.due))delete u.st[i]}
  for(const t in u.log)if(!isDay(t)||!Array.isArray(u.log[t].ng))delete u.log[t];
  for(const k of ['lv','run'])u[k]=Object.assign(C.blank()[k],u[k]);
  for(const k of ['rq','last','bag'])if(!Array.isArray(u[k]))u[k]=[];
  u.last=u.last.filter(i=>BY[i]);
  if(u.cur&&!BY[u.cur.i])u.cur=null;
  return {v:1,u,set:Object.assign({ruby:true},d.set)}}
function load(){try{const s=localStorage.getItem(KEY);return fix(s?JSON.parse(s):null)}catch(e){broken=true;return fix(null)}}
let D=load();
function save(f){D=broken?D:load();f(D.u,D);try{localStorage.setItem(KEY,JSON.stringify(D));broken=false}catch(e){broken=true}}

/* ── 絵 ── 100 歩ごとに けしきが変わる */
const LAND=[['野原','#BFE3EC','#F9D77E','#A9D18E','#7DB66B','#4F9250'],['森','#CBE6D8','#FFF0B5','#8FC0A0','#5B9A78','#2F6F54'],['海','#BDE0F5','#FFE08A','#8CC6E0','#4E9FC9','#E9D29A'],['山','#D5DDF2','#FFFFFF','#B3BEDC','#8494C2','#6FA07C'],['夕やけ','#FBD3B0','#F2784B','#E3A284','#B9747A','#7E5570'],['雪の道','#DCEBF5','#FFFFFF','#C4DBEA','#F4FAFD','#DDEBF3'],['花ばたけ','#D9ECFA','#FFE48A','#F2B8C6','#E88FA8','#7CB572']];
const land=n=>LAND[Math.floor(n/100)%LAND.length];
const hills=(l,w,h)=>`<rect width="${w}" height="${h}" fill="${l[1]}"/><circle cx="${w*.78}" cy="${h*.24}" r="${h*.1}" fill="${l[2]}"/>
 <path d="M0 ${h*.5}Q${w*.2} ${h*.3} ${w*.45} ${h*.48}T${w} ${h*.4}V${h}H0Z" fill="${l[3]}"/><path d="M0 ${h*.64}Q${w*.3} ${h*.5} ${w*.6} ${h*.62}T${w} ${h*.55}V${h}H0Z" fill="${l[4]}"/><path d="M0 ${h*.8}Q${w*.35} ${h*.68} ${w*.7} ${h*.76}T${w} ${h*.72}V${h}H0Z" fill="${l[5]}"/>`;
const MAN='<g fill="none" stroke="#17332E" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M17 27l-6 9-1 8M17 27l7 8 1 9M17 17l-7 7M17 18l8 5"/></g><path d="M12 14h10l2 14H11Z" fill="#D9442B"/><path d="M8 14h5v11H8Z" fill="#F2B632"/><circle cx="17" cy="8" r="6.4" fill="#F6CDA8"/><path d="M10.5 8a6.5 6.5 0 0 1 13-1c-4 0-6-1-8-3-1 2-3 3-5 4Z" fill="#3A2A22"/>';
/* 10 問で 1 回。その日に答えた数（もう一度も入れる）から数えるので、とちゅうでやめても続きから 10 問になる */
const SET=10,cntOf=(L,g)=>L&&L[g]?L[g][0]+L[g][2]:0,cnt=()=>cntOf(D.u.log[today()],only),kaiOf=(L,g)=>g==='p'?(L&&L.tv||[]).length:Math.floor(cntOf(L,g)/SET),kaiAll=L=>[...GS].reduce((s,g)=>s+kaiOf(L,g),0);
function road(n){return `<div class="road">${[0,1,2,3,4,5,6,7,8,9].map(x=>`<i class="${x<=n?'d':''}" style="left:${x*10}%"></i>`).join('')}
 <svg class="flag" viewBox="0 0 26 44" aria-hidden="true"><path d="M4 44V3" stroke="#17332E" stroke-width="3"/><path d="M5 4l18 7-18 8Z" fill="#D9442B"/></svg><svg class="me" style="left:${n*10}%" viewBox="0 0 34 46" aria-hidden="true">${MAN}</svg></div>`}
const waDid=()=>IX.lv['p'+lvl].filter(x=>D.u.st[x.i]).length;
const barTxt=()=>only==='p'?R(`{第|だい}${lvl}{話|わ}　${Math.min(5,waDid()+(P&&P.ans!==null?0:1))}／5`):(lvl!==null?R(short[only])+' '+esc(lvName(lvl))+'　':only?R(nameOf(only))+'　':'')+R(P&&P.ans!==null?`${Math.ceil(cnt()/SET)}{回目|かいめ} ${(cnt()-1)%SET+1}／${SET}`:`${Math.floor(cnt()/SET)+1}{回目|かいめ} ${cnt()%SET+1}／${SET}`);
const strip=at=>{const n=D.u.n;return `<div class="strip"><svg class="bg" viewBox="0 0 900 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${hills(land(n),900,130)}</svg>
 <div class="bar"><button data-a="${only==='p'?'wa':lvl!==null?'levels':'home'}">やめる</button><span>${barTxt()}</span></div>${road(at!==undefined?at:only==='p'?waDid()*2:cnt()%SET)}</div>`};
let shownAt=0,lockT=0;
function show(h,name){app.innerHTML=(broken?'<p class="warn">この画面では、記録を残せません（プライベートモードなど）。</p>':'')+h;scrollTo(0,0);shownAt=Date.now();lockT=shownAt+400;
  if(name!=='home'&&show.k==='home')history.pushState({k:1},'');show.k=name}
addEventListener('popstate',()=>{const k=show.k;if(k==='q'&&only==='p'){show.k='home';wa()}else if(k==='wa'){show.k='home';tetsu()}else if(k==='q'&&lvl!==null){show.k='home';levels()}else if(show.k!=='home')home()});

/* ── はじめの画面 ── 本人の決めた形（12/27）：えいご と 漢字 の大枠、下に 哲学。おまかせは「いらない」、「アプリを選ぶ」の見出しは「不要」 */
let only='',lvl=null;const LEVELED=['c','k','y','w'],short={c:'{英単語|えいたんご}',k:'{漢字|かんじ}',y:'{漢字|かんじ} {読|よ}み',w:'{漢字|かんじ} {書|か}き'},lvName=v=>only==='c'?DD.EL[v]:GN[v];
const APPS=[['A','えいご','#2A5DA8',[['c','{英単語|えいたんご}メモリーカード'],['a','4{択|たく} {英文|えいぶん}'],['g','4{択|たく} {英文法|えいぶんぽう}']]],['字','{漢字|かんじ}','#B0471F',[['k','メモリーカード'],['y','{読|よ}み'],['w','{書|か}き']]],['？','{哲学|てつがく}','#7A5A12',[['p','']]]];
const nameOf=g=>{for(const [,t,,l] of APPS)for(const [k,s] of l)if(k===g)return 'kyw'.includes(g)?t+' '+s:s||t;return ''};
function home(){
  stop();P=null;if(!broken)D=load();const n=D.u.n,L=D.u.log[today()],all=kaiAll(L),kazu=g=>`<span class="kai${kaiOf(L,g)?' on':''}"><small>${R('{今日|きょう}')}</small><strong>${kaiOf(L,g)}</strong>${R('{回|かい}')}</span>`;
  show(`<div class="home"><svg viewBox="0 0 900 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${hills(land(n),900,900)}</svg>
   <div class="inner"><header><h1>イーリン</h1>${all?`<p>${R(`{今日|きょう}は ぜんぶで ${all}{回|かい}`)}</p>`:''}</header>
   ${APPS.map(([m,t,c,l])=>{const h=`<i aria-hidden="true">${m}</i>`;return l.length===1?`<button class="kumi" style="--c:${c}" data-a="go" data-k="${l[0][0]}">${h}<b>${R(t)}</b>${kazu(l[0][0])}</button>`
    :`<section class="kumi" style="--c:${c}">${h}<h2>${R(t)}</h2><div>${l.map(([k,s])=>`<button data-a="go" data-k="${k}"><b>${R(s)}</b>${kazu(k)}</button>`).join('')}</div></section>`}).join('')}
   <button class="quiet" data-a="rec">${R('{記録|きろく}と{設定|せってい}')}</button></div></div>`,'home')}

/* レベルを選ぶ：英単語メモリーカード・漢字カード・読み書き */
function levels(){
  stop();P=null;if(!broken)D=load();const t=today(),l=only==='c'?DD.EL.map((_,n)=>n):GN.map((_,n)=>n).slice(1).filter(v=>IX.lv[only+v]);
  show(`<div class="home"><svg viewBox="0 0 900 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${hills(land(D.u.n),900,900)}</svg><div class="inner"><button class="modoru" data-a="home">← ${R('{戻|もど}る')}</button><h1 class="lt">${R(nameOf(only))}<small>${R(`{今日|きょう} ${kaiOf(D.u.log[t],only)}{回|かい}`)}</small></h1>
   <div class="lvs">${l.map(v=>{const a=[...only].flatMap(g=>IX.lv[g+v]||[]),did=a.filter(x=>D.u.st[x.i]),due=did.filter(x=>D.u.st[x.i].due<=t).length;
     return `<button data-a="lv" data-k="${v}"><b>${esc(lvName(v))}</b><u><i style="width:${a.length?did.length/a.length*100:0}%"></i></u><span>${did.length}／${a.length}</span><small>${due?R(`{復習|ふくしゅう} ${due}`):''}</small></button>`}).join('')}</div></div></div>`,'levels')}

/* ── 哲学 ── YouTube を見る前の準備：話を選ぶ → 単語 → まとめ → 音読 → YouTube（問題は おまけ）。本人の決めた形（12/27） */
const EP=n=>DD.T.find(e=>e.n===n),STEPS=[['w','{単語|たんご}'],['s','まとめ'],['y','{音読|おんどく}'],['v','YouTube'],['q','{問題|もんだい}']];
let st='w',yi=0;const bunOf=e=>[...e.k.map((x,n)=>[x[0],x[1],`${e.n}k${n}`]),...e.s.map((x,n)=>[x[0],x[1],`${e.n}s${n}`])];
const tnow=n=>D.u.t[n]||{};
function tset(n,f){tick();save(u=>{const d=today(),L=u.log[d]=u.log[d]||{s:0,ng:[]};L.s=Math.round((L.s+spent)*10)/10;f(u.t[n]=u.t[n]||{},L)});spent=0}
function tetsu(){
  stop();P=null;lvl=null;if(!broken)D=load();
  show(`<div class="home"><svg viewBox="0 0 900 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${hills(land(D.u.n),900,900)}</svg><div class="inner"><button class="modoru" data-a="home">← ${R('{戻|もど}る')}</button><h1 class="lt">${R('{哲学|てつがく}')}<small>${R(`{今日|きょう} ${kaiOf(D.u.log[today()],'p')}{回|かい}`)}</small></h1>
   ${DD.T.map(e=>{const t=tnow(e.n),y=(t.o||[]).length;return `<button class="wa" data-a="wa" data-k="${e.n}"><b>${R(`{第|だい}${e.n}{話|わ}`)}</b><span>${R(e.ja)}<small lang="en">${esc(e.en)}</small></span><u>${t.c?R(`✓ {見|み}た`)+(t.c>1?` ×${t.c}`:''):y?R(`{音読|おんどく} ${y}／21`):''}</u>${e.c?`<em>⚠ ${R(e.c[1])}</em>`:''}</button>`}).join('')}</div></div>`,'tetsu')}
function wa(k){if(k!==undefined){lvl=+k;st='w'}only='p';P=null;step(st==='q'?'v':st)}
const tb=(k,t)=>`<button class="say" data-a="ts" data-k="${k}">🔊 ${t}</button>`;
function step(k){
  stop();if(k==='q')return go();P=null;if(!broken)D=load();st=k;const e=EP(lvl),B=bunOf(e),i=STEPS.findIndex(x=>x[0]===k);let h='',f=`<div class="next"><button data-a="step" data-k="${(STEPS[i+1]||STEPS[0])[0]}">${R('つぎへ：')}${R(STEPS[Math.min(i+1,4)][1])}</button></div>`;
  if(k==='w')h=`<p class="kind">${R('{動画|どうが}に {出|で}てくる {英語|えいご}')}</p>${e.w.map((x,n)=>`<div class="tan"><p><span class="t" lang="en">${esc(x.w)}</span> <small>${esc(x.ip)}　${esc(x.p)}</small></p><p>${R(x.m)}</p><p class="e" lang="en">${esc(x.d)}</p><p lang="en">${esc(x.e)}</p><p>${R(x.j)}</p>${tb('w'+n,'単語')}${tb('e'+n,'文')}${x.at?`<small>${R(`{動画|どうが}の ${x.at}`)}</small>`:''}</div>`).join('')}
   <p class="kind" style="margin-top:26px">${R('{日本語|にほんご}の {言葉|ことば}')}</p>${e.jw.map((x,n)=>`<div class="tan"><p><span class="t">${esc(x.w)}</span>（${esc(x.y)}）　<span lang="en">${esc(x.m)}</span></p><p>${R(x.dj)}</p><p>${R(x.e)}</p><p class="e" lang="en">${esc(x.j)}</p>${tb('J'+n,'ことば')}${tb('j'+n,'文')}</div>`).join('')}`;
  if(k==='s'){const l=(a,o)=>a.map((x,n)=>`<div class="bun"><p lang="en">${esc(x[0])}</p><p>${R(x[1])}</p>${tb('b'+(n+o),'英語')}${tb('B'+(n+o),'日本語')}</div>`).join('');h=`<p class="kind">${R('{短|みじか}い まとめ')}</p>${l(e.k,0)}<p class="kind" style="margin-top:26px">くわしい まとめ</p>${l(e.s,3)}`}
  if(k==='y'){const o=tnow(lvl).o||[];if(!step.keep){yi=B.findIndex((_,n)=>!o.includes(n));if(yi<0)yi=0}step.keep=false;const x=B[yi];h=`<div class="yomu"><p class="kind">${R('{声|こえ}に {出|だ}して {読|よ}もう')}　${yi+1}／${B.length}　${o.includes(yi)?R('✓ {読|よ}めた'):''}</p><p lang="en">${esc(x[0])}</p>${tb('b'+yi,'英語')}<p class="nj">${R(x[1])}</p>${tb('B'+yi,'日本語')}</div>`;
    f=`<div class="next two"><button data-a="yomeru" data-k="-1" ${yi?'':'disabled style="visibility:hidden"'}>${R('{前|まえ}')}</button><button data-a="yomeru" data-k="1">${R('{読|よ}めた')}</button></div>`}
  if(k==='v'){const t=tnow(lvl);h=`<div style="text-align:center"><p>${R('{単語|たんご}と まとめが {分|わ}かったら、{動画|どうが}を {見|み}よう。')}</p>${e.c?`<p class="chui">⚠ ${R(e.c[1])}</p>`:''}<a class="yt" href="https://www.youtube.com/watch?v=${esc(e.v)}" target="_blank" rel="noopener">▶ YouTube で {MIRU}</a><p><small>Crash Course Philosophy ${e.n}<br>${esc(e.en)}</small></p><p>${t.c?R(`✓ {見|み}た（${t.c}{回|かい}）`):''}</p></div>`.replace('{MIRU}',R('{見|み}る'));
    f=`<div class="next"><button data-a="mita">${R(t.c?'もう{一度|いちど} {見|み}た':'{動画|どうが}を {見|み}た')}</button></div>`}
  show(`<main><button class="btn" style="margin:0 0 10px" data-a="tetsu">← ${R('{戻|もど}る')}</button><p class="kind">${R(`{哲学|てつがく}　{第|だい}${lvl}{話|わ}`)}</p><h1 class="th">${R(e.ja)}</h1><div class="steps" style="margin-top:12px">${STEPS.map(([a,b])=>`<button data-a="step" data-k="${a}" ${a===k?'aria-current="step"':''}>${R(b)}</button>`).join('')}</div>${h}</main>${f}`,'wa');}
function tsay(k,btn){const e=EP(lvl),n=+k.slice(1),B=bunOf(e),c=k[0];
  return c==='b'?say({f:B[n][2],t:B[n][0]},['f'],btn):c==='B'?say({t:B[n][1]},['ja'],btn):c==='w'?say({f:`${e.n}w${n}`,t:e.w[n].w},['f'],btn):c==='e'?say({f:`${e.n}e${n}`,t:e.w[n].e},['f'],btn):say({t:c==='J'?e.jw[n].y:e.jw[n].e},['ja'],btn)}
function yomeru(d){if(Date.now()<lockT)return;const N=bunOf(EP(lvl)).length;if(d<0){yi=Math.max(0,yi-1);step.keep=true;return step('y')}
  tset(lvl,t=>{t.o=t.o||[];if(!t.o.includes(yi))t.o.push(yi)});if(yi===N-1){yi=0;return step('v')}yi++;step.keep=true;step('y')}
function mita(){if(Date.now()<lockT)return;stop();tset(lvl,(t,L)=>{t.c=(t.c||0)+1;t.d=today();t.o=[];(L.tv=L.tv||[]).push(lvl)});
  show(`<main class="rest"><p class="kind">${R(`{哲学|てつがく}　{第|だい}${lvl}{話|わ}`)}</p><h2>${R(EP(lvl).ja)}</h2><p class="kaime">${R(`{今日|きょう}`)} <strong>${kaiOf(D.u.log[today()],'p')}</strong>${R('{話|わ}め')}</p><button class="start" data-a="tetsu">${R('{次|つぎ}の {話|はなし}を {選|えら}ぶ')}</button><button class="quiet" data-a="step" data-k="q">${R('おまけの {問題|もんだい}')}（5${R('{問|もん}')}）</button><button class="quiet" data-a="home">おわる</button></main>`,'wa')}

/* ── 声 ── もとのアプリの録音を使う。ないときだけ、機械の声 */
const FILE=location.protocol==='file:',DIR=FILE?{a:'../英単語あなうめ/audio/',k:'../漢字カード/audio/',p:'../哲学アプリ/audio/',g:'../英文法あなうめ/audio/',r:null}:{a:'../anaume/audio/',k:'../kanji/audio/',p:'../tetsugaku/audio/',g:'../bunpo-anaume/audio/',r:'../rina/audio/'};
const au=new Audio();let seq=0;const J={};
const js=f=>J[f]=J[f]||fetch(DIR.r+f).then(r=>{if(!r.ok)throw 0;return r.json()}).catch(()=>{delete J[f];return null});
async function rina(kind,id){if(!DIR.r)return null;const ix=await js(kind==='w'?'windex.json':'index.json');if(!ix||!ix[id])return null;const p=await js(`${kind==='w'?'words':'sents'}-${ix[id]}.json`);return p&&p[id]||null}
function stop(){seq++;try{au.pause()}catch(e){}try{speechSynthesis.cancel()}catch(e){}}
/* 録音がないものは、端末に入っている声で読む。空の所（答え）は、読まずに間をあける */
const voices=async()=>{let v=speechSynthesis.getVoices();for(let n=0;n<10&&!v.length;n++){await new Promise(r=>setTimeout(r,100));v=speechSynthesis.getVoices()}return v};
async function tts(parts,lang,my){
  if(!window.speechSynthesis)return false;const v=(await voices()).filter(v=>v.lang.replace('_','-').toLowerCase().startsWith(lang));if(!v.length)return false;
  const vo=v.find(x=>/natural|online|premium|enhanced/i.test(x.name))||v.find(x=>x.default)||v[0];
  for(let n=0;n<parts.length;n++){if(my!==seq)return true;if(n)await new Promise(r=>setTimeout(r,900));if(my!==seq)return true;if(!/[\p{L}\p{N}]/u.test(parts[n]))continue;
    await new Promise(done=>{const u=tts.u=new SpeechSynthesisUtterance(parts[n]),t=setTimeout(done,30000);u.voice=vo;u.lang=vo.lang;u.rate=lang==='en'?.9:.95;u.onend=u.onerror=()=>{clearTimeout(t);done()};speechSynthesis.speak(u)})}
  return true}
const kid=x=>x.a||x.i.slice(2);
const src={cw:x=>x.mp?DIR.a+'w/'+x.i.slice(2)+'.mp3':rina('w',x.i.slice(2)),cs:x=>rina('s',x.x),as:x=>DIR[x.g]+x.i.slice(2)+'.mp3',kw:x=>DIR.k+kid(x)+'_w.mp3',ks:x=>DIR.k+kid(x)+'_s.mp3',f:x=>DIR.p+x.f+'.mp3',bq:x=>`audio/${x.g}-${x.i.slice(2)}.mp3`,pq:x=>`audio/p-${x.i.slice(2).replace('q-','q')}.mp3`,px:x=>`audio/p-${x.i.slice(2).replace('q-','x')}.mp3`};
/* 答えの漢字（と、同じ漢字の入るほかの言葉）は読まない */
const nuku=x=>x.s.replace(/\{([^|{}]+)\|([^|{}]+)\}/g,(m,a)=>kjs(x).some(k=>a.includes(k))?'\n':a).replace(/\[[^\]]*\]/g,'\n').split('\n');
const txt={cw:x=>[[x.w],'en'],cs:x=>[[x.e],'en'],as:x=>[[x.e.replace('___',x.o[0])],'en'],bq:x=>[x.e.split('___'),'en'],bj:x=>[nuku(x),'ja'],pq:x=>[[x.q],'en'],px:x=>[[x.o[0][0],x.x],'en'],
  kw:x=>[[x.w],'ja'],ks:x=>[[C.plain(x.s)],'ja'],f:x=>[[x.t],'en'],ja:x=>[[C.plain(x.t)],'ja']};
async function say(x,ks,btn){
  stop();const my=seq;
  for(const k of ks){let s=null;try{s=src[k]?await src[k](x):null}catch(e){}if(my!==seq)return;let ok=false;
    if(s)ok=await new Promise(done=>{let t=0,go=false;const end=r=>{clearTimeout(t);au.onended=au.onerror=null;done(r)};au.onended=()=>end(true);au.onerror=()=>end(false);t=setTimeout(()=>end(true),30000);au.src=s;au.play().catch(e=>end(e.name!=='NotSupportedError'))});
    if(my!==seq)return;
    if(!ok&&txt[k]){const [p,l]=txt[k](x);ok=await tts(p,l,my);if(my!==seq)return}
    if(!ok&&btn&&!document.querySelector('.warn2'))btn.insertAdjacentHTML('afterend','<span class="warn2">この端末では、この声が出せません</span>')}
}
// iPad・iPhone は、指でさわったときに一度鳴らした再生機だけ、あとから自動で鳴らせる
document.addEventListener('click',()=>{try{au.src='data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQIAAAAAAA==';au.play().catch(()=>{});const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch(e){}},{capture:true,once:true});

/* ── 問題 ── */
let P=null,active=0,spent=0;const PRE={c:['cw'],a:['bq'],g:['bq'],k:['bj'],y:['bj'],w:['kw','ks'],p:['pq']}; // 問題の画面の 🔊。声は、押したときだけ（本人「音声を出したいときはボタンをおします」12/27）
const REST=20*60;
function go(){
  stop();if(!broken)D=load();
  if(only&&D.u.cur&&(!only.includes(D.u.cur.i[0])||lvl!==null&&BY[D.u.cur.i].v!==lvl))save(u=>{u.cur=null}); // ちがうアプリの、まだ答えていない問題は、しまう（あとでまた出る）
  if(!D.u.cur){let c=null;save(u=>{c=C.pick(IX,u,today(),Math.random,only,lvl);if(c)u.cur={i:c.i,m:c.m,o:C.shuf(C.options(IX,BY[c.i]).map((y,n)=>[n,y.t,y.w||'']))}});if(!c)return empty()}
  const c=D.u.cur,x=BY[c.i];P={i:c.i,m:c.m,x,o:c.o,ans:null};draw();if(x.g==='c'){src.cw(x);src.cs(x)}}   // 英単語の声は大きいまとまりなので、読みこみだけ先に
const tick=()=>{const s=Math.min(120,Math.max(0,(Date.now()-shownAt)/1000));shownAt=Date.now();spent+=s;active+=s}   // 1 画面 2 分まで。席をはなれた時間を数えすぎないため;
function draw(){
  const x=P.x;if(x.g==='y')return yomi();if(x.g==='w')return kaki();
  const ask={c:'この{英語|えいご}の{意味|いみ}は？',a:'（　）に{入|はい}る{単語|たんご}は？',g:'（　）に{入|はい}る、{正|ただ}しい{形|かたち}は？',k:'{赤|あか}い{漢字|かんじ}の{読|よ}み{方|かた}は？',p:'まとめと {動画|どうが}から {答|こた}えよう'}[x.g];
  const q=x.g==='c'?`<p class="q word" lang="en">${esc(x.w)}</p>`:x.g==='a'||x.g==='g'?`<p class="q en" lang="en">${esc(x.e).replace('___','<span class="gap" id="gap">&nbsp;</span>')}</p>`:x.g==='k'?`<p class="q">${kq(x)}</p>`:`<p class="q" style="margin-bottom:4px">${R(x.qj)}</p><p class="e" lang="en">${esc(x.q)}</p>`,koe=`<p class="koe">${b(PRE[x.g][0],{c:'単語',a:'英文',g:'英文',k:'文',p:'英語'}[x.g])}</p>`;
  show(strip()+`<main><p class="kind">${P.m==='again'?'もう{一度|いちど}　':''}${ask}</p>`.replace(/\{([^|{}]+)\|([^|{}]+)\}/g,(m)=>R(m))+q+koe+
   `<div class="opts" ${x.g==='a'||x.g==='g'?'lang="en"':''}>${P.o.map((o,n)=>`<button data-a="ans" data-k="${n}"><b>${n+1}</b><span>${R(o[1])}${x.g==='p'?`<br><small lang="en">${esc(o[2])}</small>`:''}</span></button>`).join('')}</div>
   <div id="res"><button class="dk wk" data-a="ans" data-k="-1">わからない</button></div></main>`,'q')}
/* 漢字の文：答えの漢字には ふりがなを付けない。同じ漢字が入る、ほかの言葉にも付けない */
function kq(x){const ks=x.w.match(/[㐀-鿿々]/g)||[];return H(x.s.replace(/\{([^|{}]+)\|([^|{}]+)\}/g,(m,a)=>ks.some(k=>a.includes(k))?a:m))}
/* 漢字の読み：ひらがなで入力 */
function yomi(){const x=P.x;
  show(strip()+`<main><p class="kind">${R((P.m==='again'?'もう{一度|いちど}　':'')+'{赤|あか}い{漢字|かんじ}の{読|よ}み{方|かた}は？（ひらがな）')}</p><p class="q">${kq(x)}</p><p class="koe">${b('bj','文')}</p>
   <form id="yf" class="yf"><input id="yi" type="text" lang="ja" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="読み方"><button>${R('{決|き}める')}</button></form><p id="ym" class="ym" role="status"></p>
   <div id="res"><button class="dk wk" data-a="ans" data-k="-1">わからない</button></div></main>`,'q');if(matchMedia('(hover:hover)').matches)$('#yi').focus()}
const AGAIN={empty:'ひらがなで {入|い}れてね。',kanji:'{漢字|かんじ}ではなく、ひらがなで {入|い}れてね。',roma:'ローマ{字|じ}が のこっています。ひらがなで {入|い}れてね。',stem:'おくりがなまで {全部|ぜんぶ} {入|い}れてね。'};
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id!=='yf'||!P||P.ans!==null||Date.now()<lockT)return;
  const v=$('#yi').value.trim(),j=C.judge(P.x,v);if(AGAIN[j]){$('#ym').innerHTML=R(AGAIN[j]);return}
  P.o=[[j==='ok'?0:1,v]];answer(0)});
/* 漢字の書き：紙に書く → 答えを見る → 自分で ○× */
const kjs=x=>x.w.match(/[㐀-鿿々]|[\uD840-\uD87F][\uDC00-\uDFFF]/g)||[];
const hideK=(s,x)=>s.replace(/\{([^|{}]+)\|([^|{}]+)\}/g,(m,a,b)=>kjs(x).some(k=>a.includes(k))?b:m);
const masu=x=>x.p.map(p=>typeof p==='string'?esc(p):`<ruby class="bl">${[...p[2]].map(c=>c==='□'?'<span class="sq"></span>':esc(c)).join('')}<rt>${esc(p[1])}</rt></ruby>`).join('');
function kaki(){const x=P.x,[a,z]=x.s.split(/\[[^\]]*\]/),m=P.see;
  show(strip()+`<main><p class="kind">${R((P.m==='again'?'もう{一度|いちど}　':'')+'□に {入|はい}る {漢字|かんじ}を、{紙|かみ}に {書|か}こう')}</p><p class="q">${R(hideK(a,x))}${m?`<span class="hit">${esc(x.w)}</span>`:masu(x)}${R(hideK(z,x))}</p>${x.an&&!m?`<p>${x.an.map(w=>`「${esc(w)}」`).join('')}${R('ではない {漢字|かんじ}で {書|か}きます。')}</p>`:''}
   ${m?`<p class="koe" style="text-align:center">${b('kw','ことば')}${b('ks','文')}</p><p class="big">${esc(x.w)}</p>${x.ak?`<p style="text-align:center">${x.ak.map(w=>`「${esc(w)}」`).join('')}${R('でも {正解|せいかい}')}</p>`:''}<p class="kind">${R('{紙|かみ}に {書|か}いた {字|じ}と くらべよう')}</p><div class="maru"><button data-a="ans" data-k="0"><b>○</b>${R('{書|か}けた')}</button><button data-a="ans" data-k="1"><b>×</b>${R('まちがえた')}</button></div><div id="res"></div>`
    :`${b('kw','ことば')}${b('ks','文')}<details class="hint"><summary>${R('ヒント：{言葉|ことば}の {意味|いみ}')}</summary><p>${R(hideK(x.m,x))}<br><span lang="en">${esc(x.me)}</span></p></details><div style="text-align:center;margin-top:18px"><button class="start" data-a="see">${R('{答|こた}えを {見|み}る')}</button></div><div id="res"><button class="dk wk" data-a="ans" data-k="-1">わからない</button></div>`}</main>`,'q')}
function answer(k){
  if(!P||P.ans!==null||Date.now()<lockT)return;                  // 連打よけ
  const o=k<0?null:P.o[k],ok=!!o&&o[0]===0,day=today();
  stop();tick();P.ans=k;P.ok=ok;let dup=false;
  save(u=>{if(!u.cur||u.cur.i!==P.i){dup=true;return}            // ほかのタブで もう答えている
    P.undo=JSON.stringify(u);C.answer(IX,u,P.i,P.m,ok,o?C.plain(o[1]):'わからない',day,spent,lvl!==null)});
  if(dup)return go();
  spent=0;
  lockT=Date.now()+400;shownAt=Date.now();result()}
function b(k,t){return `<button class="say" data-a="say" data-k="${k}">🔊 ${t}</button>`}
function result(){
  const x=P.x,st=D.u.st[P.i];
  document.querySelectorAll('.opts button').forEach((e,n)=>{e.disabled=true;const o=P.o[n],m=o[0]===0?'o':n===P.ans?'x':'';if(m){e.className=m;e.firstChild.textContent=m==='o'?'○':'×'}
    if((x.g==='c'||x.g==='a')&&(m||x.g==='a'))e.lastElementChild.insertAdjacentHTML('beforeend',x.g==='c'?`<small lang="en">${esc(o[2])}</small>`:`<small>${R(x.m[o[0]])}</small>`)});
  const g=$('#gap');if(g)g.outerHTML=`<span class="hit">${esc(x.o[0])}</span>`;
  const day=t=>{const a=t.split('-').map(Number);return `${a[1]}月${a[2]}日`};
  const nx=P.m==='again'?(P.ok?'おぼえなおした。':D.u.rq.some(r=>r.i===P.i)?'すこし あとで、また{出|で}ます。':'また あした {出|で}ます。'):P.ok?`つぎは ${day(st.due)}に たしかめます。`:'すこし あとで、もう{一度|いちど}{出|で}ます。';
  const ex=x.g==='c'?`${b('cw','単語')}${x.e?b('cs','文'):''}<p><b lang="en">${esc(x.w)}</b> <small>${esc(x.ip)}</small>　${R(x.j)}</p>${x.d?`<p class="e" lang="en">${esc(x.d)}</p>`:''}${x.e?`<p lang="en">${esc(x.e)}</p><p class="e">${R(x.ej)}</p>`:''}${x.t?`<p>${R(x.t)}</p>`:''}`
   :x.g==='a'?`${b('as','文')}<p>${H(x.j)}</p><p class="e" lang="en"><b>${esc(x.w[0])}</b>: ${esc(x.d)}</p><p>${R(x.t)}</p>`
   :x.g==='g'?`${b('as','文')}<p>${H(x.j)}</p><p>${R(x.w)}</p>${!P.ok&&P.ans>=0?`<p><b lang="en">${esc(P.o[P.ans][1])}</b> は：${R(x.x[P.o[P.ans][0]-1])}</p>`:''}<p class="e" lang="en">${esc(x.d)}</p><p>${R(x.t)}</p>`
   :'kyw'.includes(x.g)?`${b('kw','ことば')}${b('ks','文')}<p><b>${esc(x.w)}</b>（${esc(x.r)}）　${R(x.m)}</p><p class="e" lang="en">${esc(x.me)}. ${esc(x.e)}</p><p>${R(x.cj)}</p><p class="e" lang="en">${esc(x.ce)}</p>`
   :`${b('px','英語')}<p>${R(x.xj)}</p><p class="e" lang="en">${esc(x.x)}</p>`;
  $('#res').innerHTML=`<p class="fb ${P.ok?'ok':'ng'}" role="status">${P.ok?R('{正解|せいかい}'):x.g==='c'||x.g==='p'?R('{答|こた}えは これ'):R('{答|こた}えは ')+esc(x.g==='y'?[x.r,...(x.ar||[])].join('・'):x.g==='w'?x.w:P.o.find(o=>o[0]===0)[1])}<small>${R(nx)}</small></p><div class="ex">${ex}</div>${!P.ok&&P.ans>=0?`<button class="dk" data-a="slip">${R('{押|お}しまちがえた（{取|と}り{消|け}す）')}</button>`:''}`;
  document.querySelectorAll('.maru button').forEach((e,n)=>{e.disabled=true;if(n===P.ans)e.className='on'});const yi=$('#yi');if(yi){yi.disabled=true;yi.form.lastElementChild.disabled=true;$('#ym').textContent=''}
  document.querySelector('main').insertAdjacentHTML('afterend',`<div class="next"><button data-a="next">つぎへ</button></div>`);
  const n=only==='p'?waDid()*2%SET:cnt()%SET,me=$('.road .me'),d=document.querySelectorAll('.road i')[n];
  if(me)me.style.left=(n||SET)*10+'%';if(d&&n)d.className='d';$('.bar span').innerHTML=barTxt();
  const r=$('#res').getBoundingClientRect();if(r.top>innerHeight-230)scrollTo({top:scrollY+r.top-innerHeight*.35,behavior:'smooth'});}
/* 押しまちがい：答える前の記録にもどして、同じ問題をもう一度 */
function slip(){if(!P||!P.undo||P.ok||Date.now()<lockT)return;const z=P.undo;P.undo=null;save((u,d)=>{if(u.n===JSON.parse(z).n+1)d.u=JSON.parse(z)});go()}
function next(){
  if(!P||P.ans===null||Date.now()<lockT)return;tick();const n=D.u.n;if(only!=='p'&&cnt()%SET===0)return owari();
  if(active>=REST){active=0;stop();P=null;return show(strip()+`<main class="rest"><h2>${R('20{分|ぷん} {続|つづ}けました。<br>{水|みず}を{飲|の}んで、{遠|とお}くを{見|み}よう').replace('&lt;br&gt;','<br>')}</h2><p>${R('ここでやめても、{次|つぎ}は{続|つづ}きから{始|はじ}まります。')}</p><button class="start" data-a="home">${R('{休|やす}む')}</button><button class="quiet" data-a="go">${R('もう{少|すこ}し{続|つづ}ける')}</button></main>`,'q')}
  if(n%100===0){stop();P=null;return show(strip()+`<main class="rest"><h2>${n}${R('{歩|ぽ} {歩|ある}いた。')}<br>${R('ここからは')}「${esc(land(n)[0])}」</h2><button class="start" data-a="go">${R('{進|すす}む')}</button><button class="quiet" data-a="home">${R('{今日|きょう}は ここまで')}</button></main>`,'q')}
  go()}
/* 10 問おわり */
function owari(){
  const k=Math.floor(cnt()/SET),rest=active>=REST,chg=D.u.n%100===0;if(rest)active=0;stop();P=null;
  show(strip(SET).replace(/<span>.*?<\/span>/,'<span></span>')+`<main class="rest"><p class="kind">${only?R(nameOf(only))+(lvl!==null?' '+esc(lvName(lvl)):''):''}</p><h2>${R(`${SET}{問|もん} おわり！`)}</h2><p class="kaime">${R(`{今日|きょう} <${k}>{回目|かいめ}`).replace('&lt;','<strong>').replace('&gt;','</strong>')}</p>
   ${rest?`<p>${R('20{分|ぷん} {続|つづ}けました。{水|みず}を{飲|の}んで、{遠|とお}くを{見|み}よう。')}</p>`:''}${chg?`<p>${R('けしきが かわるよ：')}${esc(land(D.u.n)[0])}</p>`:''}
   <button class="start" data-a="go">${R('もう 1{回|かい}')}</button><button class="quiet" data-a="home">${R('おわる')}</button></main>`,'q')}
function empty(){P=null;show(strip()+`<main class="rest"><h2>${only?R(nameOf(only))+(lvl!==null?' '+(only==='p'?R(`{第|だい}${lvl}{話|わ}`):esc(lvName(lvl))):'')+'<br>':''}${R('{今日|きょう}{出|だ}せる{問題|もんだい}は、{全部|ぜんぶ}おわりました')}</h2><button class="start" data-a="${only==='p'?'wa':lvl!==null?'levels':'home'}">${R('{戻|もど}る')}</button></main>`,'q')}

/* ── 記録と設定 ── */
const label=i=>{const x=BY[i];return !x?'（今はない問題）':x.g==='c'?`${x.w}（${C.plain(x.j)}）`:x.g==='a'||x.g==='g'?`${x.g==='a'?x.w[0]:x.o[0]}：${x.e.replace('___',x.o[0])}`:'kyw'.includes(x.g)?`${x.w}（${x.r}）`:C.plain(x.qj)};
const mdw=t=>{const d=new Date(t+'T12:00');return `${d.getMonth()+1}/${d.getDate()}（${'日月火水木金土'[d.getDay()]}）`};
function rec(){
  stop();P=null;if(!broken)D=load();const u=D.u,ds=Object.keys(u.log).sort().reverse();
  const cell=v=>v?`${v[1]}／${v[0]}`:'';
  const sw=(k,a,b)=>`<span class="sw"><button data-a="set" data-k="${k}" data-v="1" aria-pressed="${D.set[k]}">${a}</button><button data-a="set" data-k="${k}" data-v="0" aria-pressed="${!D.set[k]}">${b}</button></span>`;
  const sel=(k,l,o)=>`<select data-lv="${k}" aria-label="${l}">${o.map(([v,t])=>`<option value="${v}" ${v===u.lv[k]?'selected':''}>${t}</option>`).join('')}</select>`;
  show(`<main class="rec"><button class="btn" data-a="home">← 戻る</button><h2>毎日の記録</h2>
  ${ds.length?`<div class="scroll"><table><tr><th>日付</th><th>時間</th>${[...GS].map(g=>`<th>${NAME[g]}</th>`).join('')}<th>もう一度</th><th>回数</th></tr>${ds.slice(0,31).map(t=>{const L=u.log[t];return `<tr><td>${mdw(t)}</td><td>${Math.max(1,Math.round(L.s/60))}分</td>${[...GS].map(g=>`<td>${cell(L[g])}</td>`).join('')}<td>${[...GS].reduce((s,g)=>s+(L[g]?L[g][2]:0),0)||''}</td><td>${kaiAll(L)}回</td></tr>`}).join('')}</table></div><p><small>正解／問題数。「もう一度」は、まちがえたあとの出し直しで、正解の数には入れていません。10問（もう一度も入れて）で 1回です。哲学は、1話を見たら 1回です。</small></p>`:'<p>まだ記録はありません。</p>'}
  ${ds.some(t=>u.log[t].ng.length)?`<h2>まちがえたもの</h2>${ds.filter(t=>u.log[t].ng.length).slice(0,31).map((t,n)=>`<details ${n?'':'open'}><summary>${mdw(t)}　${u.log[t].ng.length}問</summary><ul>${u.log[t].ng.map(([i,c])=>`<li>${esc(label(i))}<br><small>${NAME[i[0]]}／えらんだ答え：${esc(c)}</small></li>`).join('')}</ul></details>`).join('')}`:''}
  <button class="btn" data-a="csv">記録を表（CSV）で出す</button><button class="btn" data-a="bak">控えを保存</button><button class="btn" data-a="res">控えから戻す</button><input type="file" id="f" accept=".json,application/json" hidden>
  <h2>設定</h2><div class="row"><span>ふりがな</span>${sw('ruby','あり','なし')}</div>
  <div class="row"><span>4択のむずかしさ<br><small>正解が続くと自動で上がり、まちがいが続くと下がります</small></span>${sel('en','4択のむずかしさ',DD.EL.map((t,n)=>[n,t]))}</div>
  <p><small>記録は、この端末のブラウザの中にあります。ほかの端末とは つながりません。</small></p></main>`,'rec')}
function dl(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function csv(){const o=[['日付','科目','問題数','正解','もう一度の数','まちがえたもの']];
  for(const t of Object.keys(D.u.log).sort()){if(D.u.log[t].tv)o.push([t,'哲学（見た話）',D.u.log[t].tv.length,'','',D.u.log[t].tv.map(n=>`第${n}話`).join('、')]);for(const g of GS){const L=D.u.log[t],v=L[g];if(v)o.push([t,NAME[g],v[0],v[1],v[2],L.ng.filter(x=>x[0][0]===g).map(x=>`${label(x[0])}→${x[1]}`).join('、')])}}
  return '\ufeff'+o.map(r=>r.map(C.csvCell).join(',')).join('\r\n')}
document.addEventListener('change',e=>{const t=e.target;
  if(t.dataset.lv)save(u=>{u.lv[t.dataset.lv]=+t.value;u.run[t.dataset.lv]=[];u.cur=null});
  if(t.id==='f'&&t.files[0])t.files[0].text().then(s=>{let d=null;try{d=JSON.parse(s)}catch(e){}if(!d||d.v!==1||!d.u||!d.u.st)return alert('このファイルは、控えではないようです。');
    if(confirm(`控えには ${Object.keys(d.u.st).length}問の記録があります。今の記録と入れかえますか。`)){d=fix(d);save((u,x)=>{x.u=d.u;x.set=d.set})}rec()})});
const ACT={home,go(k){if(k!==undefined){only=k;lvl=null;if(k==='p')return tetsu();if(LEVELED.includes(k))return levels()}go()},tetsu,wa:k=>wa(k),step:k=>step(k),ts:(k,e)=>tsay(k,e),yomeru:k=>yomeru(+k),mita,levels,lv(k){lvl=+k;go()},rec,next,slip,see(){if(!P||Date.now()<lockT)return;tick();stop();P.see=true;P.o=[[0,'書けた'],[1,'書けなかった']];draw()},ans:k=>answer(+k),say:(k,e)=>say(P.x,[k],e),
  set(k,e){save((u,d)=>{d.set[k]=e.dataset.v==='1'});const y=scrollY;rec();scrollTo(0,y)},csv:()=>dl('イーリン_記録_'+today()+'.csv',csv(),'text/csv'),bak:()=>dl('イーリン_控え_'+today()+'.json',JSON.stringify(D),'application/json'),res:()=>$('#f').click()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)ACT[b.dataset.a](b.dataset.k,b)});
document.addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||!P)return;if(P.ans===null&&!'yw'.includes(P.x.g)&&/^[1-5]$/.test(e.key))answer(e.key==='5'?-1:+e.key-1);
  else if(e.key==='Enter'&&e.target.tagName!=='BUTTON'&&!(e.target.id==='yi'&&P.ans===null)){if(P.ans!==null)next()}});
home();
