'use strict';
const KEY='elearn-v1',C=window.Core,IX=C.index(window.DD),BY=IX.by,DD=window.DD;
const app=document.getElementById('app'),$=s=>document.querySelector(s);
const today=()=>C.dayOf(new Date());
const NAME={c:'英単語',a:'英文あなうめ',g:'英文法',k:'漢字',p:'哲学'},GN=['','小1','小2','小3','小4','小5','小6','中1','中2','中3','高校'];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=s=>esc(s).replace(/\{([^|{}]+)\|([^|{}]+)\}/g,(m,a,b)=>D.set.ruby?`<ruby>${a}<rt>${b}</rt></ruby>`:a);
const H=s=>R(s).replace('[','<span class="hit">').replace(']','</span>');

/* ── 記録 ── 自分のキーだけに書く。書く前に読み直す（ほかのタブの記録を消さないため） */
let broken=false;
const isDay=t=>/^\d{4}-\d\d-\d\d$/.test(t);
function fix(d){
  d=d&&typeof d==='object'&&d.u?d:{u:{}};const b=C.blank(),u=Object.assign(b,d.u);
  for(const k of ['st','log'])if(!u[k]||typeof u[k]!=='object')u[k]={};
  for(const i in u.st){const s=u.st[i];if(!s||!(s.b in C.STEP)||!isDay(s.due))delete u.st[i]}
  for(const t in u.log)if(!isDay(t)||!Array.isArray(u.log[t].ng))delete u.log[t];
  for(const k of ['rq','last','bag'])if(!Array.isArray(u[k]))u[k]=[];
  u.last=u.last.filter(i=>BY[i]);
  if(u.cur&&!BY[u.cur.i])u.cur=null;
  return {v:1,u,set:Object.assign({ruby:true,snd:true},d.set)}}
function load(){try{const s=localStorage.getItem(KEY);return fix(s?JSON.parse(s):null)}catch(e){broken=true;return fix(null)}}
let D=load();
function save(f){D=broken?D:load();f(D.u,D);try{localStorage.setItem(KEY,JSON.stringify(D));broken=false}catch(e){broken=true}}

/* ── 絵 ── 100 歩ごとに けしきが変わる */
const LAND=[['野原','#BFE3EC','#F9D77E','#A9D18E','#7DB66B','#4F9250'],['森','#CBE6D8','#FFF0B5','#8FC0A0','#5B9A78','#2F6F54'],['海','#BDE0F5','#FFE08A','#8CC6E0','#4E9FC9','#E9D29A'],['山','#D5DDF2','#FFFFFF','#B3BEDC','#8494C2','#6FA07C'],['夕やけ','#FBD3B0','#F2784B','#E3A284','#B9747A','#7E5570'],['雪の道','#DCEBF5','#FFFFFF','#C4DBEA','#F4FAFD','#DDEBF3'],['花ばたけ','#D9ECFA','#FFE48A','#F2B8C6','#E88FA8','#7CB572']];
const land=n=>LAND[Math.floor(n/100)%LAND.length];
const hills=(l,w,h)=>`<rect width="${w}" height="${h}" fill="${l[1]}"/><circle cx="${w*.78}" cy="${h*.24}" r="${h*.1}" fill="${l[2]}"/>
 <path d="M0 ${h*.5}Q${w*.2} ${h*.3} ${w*.45} ${h*.48}T${w} ${h*.4}V${h}H0Z" fill="${l[3]}"/><path d="M0 ${h*.64}Q${w*.3} ${h*.5} ${w*.6} ${h*.62}T${w} ${h*.55}V${h}H0Z" fill="${l[4]}"/><path d="M0 ${h*.8}Q${w*.35} ${h*.68} ${w*.7} ${h*.76}T${w} ${h*.72}V${h}H0Z" fill="${l[5]}"/>`;
const MAN='<g fill="none" stroke="#17332E" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M17 27l-6 9-1 8M17 27l7 8 1 9M17 17l-7 7M17 18l8 5"/></g><path d="M12 14h10l2 14H11Z" fill="#D9442B"/><path d="M8 14h5v11H8Z" fill="#F2B632"/><circle cx="17" cy="8" r="6.4" fill="#F6CDA8"/><path d="M10.5 8a6.5 6.5 0 0 1 13-1c-4 0-6-1-8-3-1 2-3 3-5 4Z" fill="#3A2A22"/>';
function road(pos){const n=pos%10;return `<div class="road">${[0,1,2,3,4,5,6,7,8,9].map(x=>`<i class="${x<=n?'d':''}" style="left:${x*10}%"></i>`).join('')}
 <svg class="flag" viewBox="0 0 26 44" aria-hidden="true"><path d="M4 44V3" stroke="#17332E" stroke-width="3"/><path d="M5 4l18 7-18 8Z" fill="#D9442B"/></svg><svg class="me" style="left:${n*10}%" viewBox="0 0 34 46" aria-hidden="true">${MAN}</svg></div>`}
const strip=()=>{const n=D.u.n;return `<div class="strip"><svg class="bg" viewBox="0 0 900 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${hills(land(n),900,130)}</svg>
 <div class="bar"><button data-a="home">やめる</button><span>${R('{今日|きょう}')} ${doneToday()}${R('{歩|ぽ}')}</span></div>${road(n)}</div>`};
const doneOf=L=>L?'cagkp'.split('').reduce((s,g)=>s+(L[g]?L[g][0]+L[g][2]:0),0):0,doneToday=()=>doneOf(D.u.log[today()]);
let shownAt=0,lockT=0;
function show(h,name){app.innerHTML=(broken?'<p class="warn">この画面では、記録を残せません（プライベートモードなど）。</p>':'')+h;scrollTo(0,0);shownAt=Date.now();lockT=shownAt+400;
  if(name!=='home'&&show.k==='home')history.pushState({k:1},'');show.k=name}
addEventListener('popstate',()=>{if(show.k!=='home')home()});

/* ── はじめの画面 ── */
function home(){
  stop();P=null;if(!broken)D=load();const n=D.u.n,l=land(n),to=10-n%10,pts=[[120,560],[215,528],[290,486],[262,440],[176,416],[128,378],[180,342],[250,322],[262,288],[212,264],[196,236]],p=pts[n%10];
  show(`<div class="home"><svg viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect x="-1000" width="2400" height="700" fill="${l[1]}"/><circle cx="318" cy="172" r="30" fill="${l[2]}"/>
   <path d="M-1000 250Q-700 170-400 240T60 230T400 214T800 240T1400 210V700H-1000Z" fill="${l[3]}"/><path d="M-1000 350Q-600 270-200 340T230 322T500 300T900 340T1400 300V700H-1000Z" fill="${l[4]}"/><path d="M-1000 470Q-500 390-100 450T300 420T700 450T1400 410V700H-1000Z" fill="${l[5]}"/>
   </svg><div class="path"><svg viewBox="80 180 240 400" aria-hidden="true">
   <path d="M${pts.map((q,i)=>i?`${q[0]} ${q[1]}`:q.join(' ')+'L').join(' ')}" fill="none" stroke="#fff" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/>
   ${pts.slice(0,10).map((q,i)=>`<circle cx="${q[0]}" cy="${q[1]}" r="${8-i*.35}" fill="${i<=n%10?'#17332E':'#fff'}" stroke="#17332E" stroke-width="2.5"/>`).join('')}
   <path d="M196 238v-38" stroke="#17332E" stroke-width="3"/><path d="M197 201l22 8-22 9Z" fill="#D9442B"/>
   <g transform="translate(${p[0]-17-(n%10)*-.5} ${p[1]-50})">${MAN}</g></svg></div>
   <a class="back" href="../">← えいごカード</a><header><h1>イーリン</h1><p>${n?`${R('ここまで')} ${n}${R('{歩|ぽ}')}　${R('{今日|きょう}')} ${doneToday()}${R('{歩|ぽ}')}`:R('1{問|もん}で {1歩|いっぽ} {進|すす}む')}</p></header>
   <footer><button class="start" data-a="go">${n?'つづきから':'はじめる'}</button><p>${n?R(`{次|つぎ}の{旗|はた}まで あと${to}{歩|ぽ}`):'&nbsp;'}</p><button class="quiet" data-a="rec">${R('{記録|きろく}と{設定|せってい}')}</button></footer></div>`,'home')}

/* ── 声 ── もとのアプリの録音を使う。ないときだけ、機械の声 */
const FILE=location.protocol==='file:',DIR=FILE?{a:'../英単語あなうめ/audio/',k:'../漢字カード/audio/',p:'audio/',g:'../英文法あなうめ/audio/',r:null}:{a:'../anaume/audio/',k:'../kanji/audio/',p:'audio/',g:'../bunpo-anaume/audio/',r:'../rina/audio/'};
const au=new Audio();let seq=0;const J={};
const js=f=>J[f]=J[f]||fetch(DIR.r+f).then(r=>{if(!r.ok)throw 0;return r.json()}).catch(()=>{delete J[f];return null});
async function rina(kind,id){if(!DIR.r)return null;const ix=await js(kind==='w'?'windex.json':'index.json');if(!ix||!ix[id])return null;const p=await js(`${kind==='w'?'words':'sents'}-${ix[id]}.json`);return p&&p[id]||null}
function stop(){seq++;try{au.pause()}catch(e){}try{speechSynthesis.cancel()}catch(e){}}
function tts(t){try{const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.92;const v=speechSynthesis.getVoices().find(v=>/^en/i.test(v.lang));if(v){u.voice=v;speechSynthesis.speak(u)}}catch(e){}}
const src={
  cw:x=>x.mp?DIR.a+'w/'+x.i.slice(2)+'.mp3':rina('w',x.i.slice(2)),cs:x=>rina('s',x.x),as:x=>DIR[x.g]+x.i.slice(2)+'.mp3',
  kw:x=>DIR.k+(x.a||x.i.slice(2))+'_w.mp3',ks:x=>DIR.k+(x.a||x.i.slice(2))+'_s.mp3',pq:()=>null,...Object.fromEntries([0,1,2,3,4,5,6].map(n=>['s'+n,x=>x.si.length>n?`${DIR.p}${x.n}s${x.si[n]}.mp3`:null]))};
const txt={cw:x=>x.w,cs:x=>x.e,as:x=>x.e.replace('___',x.o[0]),pq:x=>x.q+' '+x.o[0][0]};
async function say(x,ks){
  stop();const my=seq;
  for(const k of ks){let s=null;try{s=await src[k](x)}catch(e){}if(my!==seq)return;
    if(!s){if(txt[k]&&ks.length===1)tts(txt[k](x));continue}
    await new Promise(done=>{let t=0;const end=()=>{clearTimeout(t);au.onended=au.onerror=null;done()};au.onended=au.onerror=end;t=setTimeout(end,20000);au.src=s;au.play().catch(end)});
    if(my!==seq)return}
}
// iPad・iPhone は、指でさわったときに一度鳴らした再生機だけ、あとから自動で鳴らせる
document.addEventListener('click',()=>{try{au.src='data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQIAAAAAAA==';au.play().catch(()=>{})}catch(e){}},{capture:true,once:true});

/* ── 問題 ── */
let P=null,active=0,spent=0;const REST=20*60;
function go(){
  stop();if(!broken)D=load();
  if(!D.u.cur){let c=null;save(u=>{c=C.pick(IX,u,today());if(c)u.cur={i:c.i,m:c.m,o:C.shuf(C.options(IX,BY[c.i]).map((y,n)=>[n,y.t,y.w||'']))}});if(!c)return empty()}
  const c=D.u.cur,x=BY[c.i];P={i:c.i,m:c.m,x,o:c.o,ans:null,read:x.g!=='p'};draw()}
const tick=()=>{const s=Math.min(120,Math.max(0,(Date.now()-shownAt)/1000));shownAt=Date.now();spent+=s;active+=s}   // 1 画面 2 分まで。席をはなれた時間を数えすぎないため;
function draw(){
  const x=P.x;if(!P.read)return reading();
  const ask={c:'この{英語|えいご}の{意味|いみ}は？',a:'（　）に{入|はい}る{単語|たんご}は？',g:'（　）に{入|はい}る、{正|ただ}しい{形|かたち}は？',k:'{赤|あか}い{漢字|かんじ}の{読|よ}み{方|かた}は？',p:'{読|よ}んだことから{答|こた}えよう'}[x.g];
  const q=x.g==='c'?`<p class="q word" lang="en">${esc(x.w)}</p>`:x.g==='a'||x.g==='g'?`<p class="q en" lang="en">${esc(x.e).replace('___','<span class="gap" id="gap">&nbsp;</span>')}</p>`:x.g==='k'?`<p class="q">${kq(x)}</p>`:`<p class="q" style="margin-bottom:4px">${R(x.qj)}</p><p class="e" lang="en">${esc(x.q)}</p>`;
  show(strip()+`<main><p class="kind">${P.m==='again'?'もう{一度|いちど}　':''}${ask}</p>`.replace(/\{([^|{}]+)\|([^|{}]+)\}/g,(m)=>R(m))+q+
   `<div class="opts" ${x.g==='a'||x.g==='g'?'lang="en"':''}>${P.o.map((o,n)=>`<button data-a="ans" data-k="${n}"><b>${n+1}</b><span>${R(o[1])}${x.g==='p'?`<br><small lang="en">${esc(o[2])}</small>`:''}</span></button>`).join('')}</div>
   <div id="res"><button class="dk" data-a="ans" data-k="-1">わからない</button>${x.g==='p'?'<button class="dk" data-a="reread">'+R('もう{一度|いちど}{読|よ}む')+'</button>':''}</div></main>`,'q')}
/* 漢字の文：答えの漢字には ふりがなを付けない。同じ漢字が入る、ほかの言葉にも付けない */
function kq(x){const ks=x.w.match(/[㐀-鿿々]/g)||[];return H(x.s.replace(/\{([^|{}]+)\|([^|{}]+)\}/g,(m,a)=>ks.some(k=>a.includes(k))?a:m))}
function reading(){const x=P.x,ep=DD.eps.find(e=>e.n===x.n);
  show(strip()+`<main><p class="kind">${R('{哲学|てつがく}')}　${R(ep.ja)}　${x.c+1}／${x.of}</p>${b('all','英語で聞く')}<div class="read" style="margin-top:14px">${x.s.map(s=>`<p>${R(s[1])}<span lang="en">${esc(s[0])}</span></p>`).join('')}</div><small>もとの動画：Crash Course Philosophy ${x.n}（${esc(ep.en)}）</small></main><div class="next"><button data-a="read">${R('{読|よ}んだ')}</button></div>`,'q')}
function answer(k){
  if(!P||P.ans!==null||Date.now()<lockT)return;                  // 連打よけ
  const o=k<0?null:P.o[k],ok=!!o&&o[0]===0,day=today();
  tick();P.ans=k;P.ok=ok;let dup=false;
  save(u=>{if(!u.cur||u.cur.i!==P.i){dup=true;return}            // ほかのタブで もう答えている
    P.undo=JSON.stringify(u);C.answer(IX,u,P.i,P.m,ok,o?C.plain(o[1]):'わからない',day,spent)});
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
   :x.g==='k'?`${b('kw','ことば')}${b('ks','文')}<p><b>${esc(x.w)}</b>（${esc(x.r)}）　${R(x.m)}</p><p class="e" lang="en">${esc(x.me)}. ${esc(x.e)}</p><p>${R(x.cj)}</p><p class="e" lang="en">${esc(x.ce)}</p>`
   :`${b('pq','英語')}<p>${R(x.xj)}</p><p class="e" lang="en">${esc(x.x)}</p>`;
  $('#res').innerHTML=`<p class="fb ${P.ok?'ok':'ng'}" role="status">${P.ok?R('{正解|せいかい}'):x.g==='c'||x.g==='p'?R('{答|こた}えは これ'):R('{答|こた}えは ')+esc(P.o.find(o=>o[0]===0)[1])}<small>${R(nx)}</small></p><div class="ex">${ex}</div>${!P.ok&&P.ans>=0?`<button class="dk" data-a="slip">${R('{押|お}しまちがえた（{取|と}り{消|け}す）')}</button>`:''}`;
  $('.opts').insertAdjacentHTML('afterend','');document.querySelector('main').insertAdjacentHTML('afterend',`<div class="next"><button data-a="next">つぎへ</button></div>`);
  const n=D.u.n,me=$('.road .me'),d=document.querySelectorAll('.road i')[n%10];
  if(me)me.style.left=(n%10||10)*10+'%';if(d&&n%10)d.className='d';$('.bar span').innerHTML=R(`{今日|きょう} ${doneToday()}{歩|ぽ}`);
  const r=$('#res').getBoundingClientRect();if(r.top>innerHeight-230)scrollTo({top:scrollY+r.top-innerHeight*.35,behavior:'smooth'});
  if(D.set.snd)say(x,{c:['cw','cs'],a:['as'],g:['as'],k:['kw','ks'],p:[]}[x.g])}
/* 押しまちがい：答える前の記録にもどして、同じ問題をもう一度 */
function slip(){if(!P||!P.undo||P.ok||Date.now()<lockT)return;const z=P.undo;P.undo=null;save((u,d)=>{if(u.n===JSON.parse(z).n+1)d.u=JSON.parse(z)});go()}
function next(){
  if(!P||P.ans===null||Date.now()<lockT)return;tick();const n=D.u.n;
  if(active>=REST){active=0;stop();P=null;return show(strip()+`<main class="rest"><h2>${R('20{分|ぷん} {続|つづ}けました。<br>{水|みず}を{飲|の}んで、{遠|とお}くを{見|み}よう').replace('&lt;br&gt;','<br>')}</h2><p>${R('ここでやめても、{次|つぎ}は{続|つづ}きから{始|はじ}まります。')}</p><button class="start" data-a="home">${R('{休|やす}む')}</button><button class="quiet" data-a="go">${R('もう{少|すこ}し{続|つづ}ける')}</button></main>`,'q')}
  if(n%100===0){stop();P=null;return show(strip()+`<main class="rest"><h2>${n}${R('{歩|ぽ} {歩|ある}いた。')}<br>${R('ここからは')}「${esc(land(n)[0])}」</h2><button class="start" data-a="go">${R('{進|すす}む')}</button><button class="quiet" data-a="home">${R('{今日|きょう}は ここまで')}</button></main>`,'q')}
  go()}
function empty(){show(strip()+`<main class="rest"><h2>${R('{今日|きょう}{出|だ}せる{問題|もんだい}は、{全部|ぜんぶ}おわりました')}</h2><button class="start" data-a="home">もどる</button></main>`,'q')}

/* ── 記録と設定 ── */
const label=i=>{const x=BY[i];return !x?'（今はない問題）':x.g==='c'?`${x.w}（${C.plain(x.j)}）`:x.g==='a'||x.g==='g'?`${x.g==='a'?x.w[0]:x.o[0]}：${x.e.replace('___',x.o[0])}`:x.g==='k'?`${x.w}（${x.r}）`:C.plain(x.qj)};
const mdw=t=>{const d=new Date(t+'T12:00');return `${d.getMonth()+1}/${d.getDate()}（${'日月火水木金土'[d.getDay()]}）`};
function rec(){
  stop();P=null;if(!broken)D=load();const u=D.u,ds=Object.keys(u.log).sort().reverse();
  const cell=v=>v?`${v[1]}／${v[0]}`:'';
  const sw=(k,a,b)=>`<span class="sw"><button data-a="set" data-k="${k}" data-v="1" aria-pressed="${D.set[k]}">${a}</button><button data-a="set" data-k="${k}" data-v="0" aria-pressed="${!D.set[k]}">${b}</button></span>`;
  const sel=(k,l,o)=>`<select data-lv="${k}" aria-label="${l}">${o.map(([v,t])=>`<option value="${v}" ${v===u.lv[k]?'selected':''}>${t}</option>`).join('')}</select>`;
  show(`<main class="rec"><button class="btn" data-a="home">もどる</button><h2>毎日の記録</h2>
  ${ds.length?`<div class="scroll"><table><tr><th>日付</th><th>時間</th>${'cagkp'.split('').map(g=>`<th>${NAME[g]}</th>`).join('')}<th>もう一度</th></tr>${ds.slice(0,31).map(t=>{const L=u.log[t];return `<tr><td>${mdw(t)}</td><td>${Math.max(1,Math.round(L.s/60))}分</td>${'cagkp'.split('').map(g=>`<td>${cell(L[g])}</td>`).join('')}<td>${'cagkp'.split('').reduce((s,g)=>s+(L[g]?L[g][2]:0),0)||''}</td></tr>`}).join('')}</table></div><p><small>正解／問題数。「もう一度」は、まちがえたあとの出し直しで、正解の数には入れていません。</small></p>`:'<p>まだ記録はありません。</p>'}
  ${ds.some(t=>u.log[t].ng.length)?`<h2>まちがえたもの</h2>${ds.filter(t=>u.log[t].ng.length).slice(0,31).map((t,n)=>`<details ${n?'':'open'}><summary>${mdw(t)}　${u.log[t].ng.length}問</summary><ul>${u.log[t].ng.map(([i,c])=>`<li>${esc(label(i))}<br><small>${NAME[i[0]]}／えらんだ答え：${esc(c)}</small></li>`).join('')}</ul></details>`).join('')}`:''}
  <button class="btn" data-a="csv">記録を表（CSV）で出す</button><button class="btn" data-a="bak">控えを保存</button><button class="btn" data-a="res">控えからもどす</button><input type="file" id="f" accept=".json,application/json" hidden>
  <h2>設定</h2><div class="row"><span>ふりがな</span>${sw('ruby','あり','なし')}</div><div class="row"><span>答えたあと、声を流す</span>${sw('snd','はい','いいえ')}</div>
  <div class="row"><span>英語のむずかしさ<br><small>正解が続くと自動で上がり、まちがいが続くと下がります</small></span>${sel('en','英語のむずかしさ',DD.EL.map((t,n)=>[n,t]))}</div>
  <div class="row"><span>漢字のむずかしさ</span>${sel('kj','漢字のむずかしさ',GN.map((t,n)=>[n,t]).slice(1))}</div>
  <p><small>記録は、この端末のブラウザの中にあります。ほかの端末とは つながりません。</small></p></main>`,'rec')}
function dl(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function csv(){const o=[['日付','科目','問題数','正解','もう一度の数','まちがえたもの']];
  for(const t of Object.keys(D.u.log).sort())for(const g of 'cagkp'){const L=D.u.log[t],v=L[g];if(v)o.push([t,NAME[g],v[0],v[1],v[2],L.ng.filter(x=>x[0][0]===g).map(x=>`${label(x[0])}→${x[1]}`).join('、')])}
  return '\ufeff'+o.map(r=>r.map(C.csvCell).join(',')).join('\r\n')}
document.addEventListener('change',e=>{const t=e.target;
  if(t.dataset.lv)save(u=>{u.lv[t.dataset.lv]=+t.value;u.run[t.dataset.lv]=[];u.cur=null});
  if(t.id==='f'&&t.files[0])t.files[0].text().then(s=>{let d=null;try{d=JSON.parse(s)}catch(e){}if(!d||d.v!==1||!d.u||!d.u.st)return alert('このファイルは、控えではないようです。');
    if(confirm(`控えには ${Object.keys(d.u.st).length}問の記録があります。今の記録と入れかえますか。`)){d=fix(d);save((u,x)=>{x.u=d.u;x.set=d.set})}rec()})});
const ACT={home,go,rec,next,slip,reread(){tick();P.read=false;draw()},read(){if(Date.now()<lockT)return;tick();P.read=true;draw()},ans:k=>answer(+k),say:k=>say(P.x,k==='all'?P.x.si.map((_,n)=>'s'+n):[k]),
  set(k,e){save((u,d)=>{d.set[k]=e.dataset.v==='1'});const y=scrollY;rec();scrollTo(0,y)},csv:()=>dl('イーリン_記録_'+today()+'.csv',csv(),'text/csv'),bak:()=>dl('イーリン_控え_'+today()+'.json',JSON.stringify(D),'application/json'),res:()=>$('#f').click()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)ACT[b.dataset.a](b.dataset.k,b)});
document.addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||!P)return;if(P.read&&P.ans===null&&/^[1-5]$/.test(e.key))answer(e.key==='5'?-1:+e.key-1);
  else if(e.key==='Enter'&&e.target.tagName!=='BUTTON'){if(P.ans!==null)next();else if(!P.read)ACT.read()}});
home();
