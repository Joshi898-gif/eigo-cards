'use strict';
/* 神経衰弱の本体。英語版（eigo.js）と漢字版（kanji.js）で共通。中身のちがいは window.GAME にまとめる */
const A=window.GAME,T=A.T,app=document.getElementById('app'),$=s=>app.querySelector(s),$$=s=>[...app.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SPK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500ZM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/></svg>';
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},wait=ms=>new Promise(r=>setTimeout(r,ms));
const today=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`};

/* ── 記録 ── この神経衰弱のキーだけに書く。done：この一回りで出した苦手　best：めくった数の少ない記録　hi：その日に終えた回数 */
function load(){let d=null;try{d=JSON.parse(localStorage.getItem(A.key))}catch(e){}d=d&&typeof d==='object'?d:{};
  for(const k of ['done','best','hi','set'])if(!d[k]||typeof d[k]!=='object')d[k]={};
  const s=d.set;if(![6,12,16].includes(s.n))s.n=12;if(s.p!==2)s.p=1;s.oto=A.oto&&!!s.oto;s.koe=s.koe!==false;if(!A.who.includes(s.who))s.who=A.who[0];return d}
let R=load();
function save(f){R=load();f(R);try{localStorage.setItem(A.key,JSON.stringify(R))}catch(e){}}

/* ── 言葉をえらぶ ── 苦手を上から。一回りするまで同じ言葉は出さない。足りなければ 前にまちがえた言葉 → ほかの言葉 */
function pick(who,n,given){
  const t=A.tiers(who),done=new Set(R.done[who]||[]),out=[];let wrap=false;
  const take=l=>{for(const x of l){if(out.length>=n)return;if(!given.concat(out).some(y=>y.id===x.id||A.clash(x,y)))out.push(x)}};
  take(t.weak.filter(x=>!done.has(x.id)));
  if(out.length<n){wrap=true;take(t.weak)}
  take(shuffle(t.back.slice()));take(shuffle(t.other.slice()));
  const weak=new Set(t.weak.map(x=>x.id)),now=out.filter(x=>weak.has(x.id)).map(x=>x.id);
  return {who,out,done:wrap?now:[...done].filter(i=>weak.has(i)).concat(now)}}
function choose(){const {p,n,who}=R.set,k=n/2;
  if(p===1||!A.both)return [pick(who,k,[])];
  const s=Math.random()<.5?[0,1]:[1,0],a=pick(A.pair[s[0]],Math.ceil(k/2),[]);return [a,pick(A.pair[s[1]],k-a.out.length,a.out)]}

/* ── 声 ── 終わるまで待つ。つぎの声や「やめる」で止めたら、そこで終わりにする */
const au=new Audio();let owari=null;
function stop(){const f=owari;owari=null;au.onended=au.onerror=null;try{au.pause()}catch(e){}if(f)f()}
function say(w,force){stop();if(!force&&!R.set.koe)return Promise.resolve();
  return new Promise(done=>{const t=setTimeout(()=>end(),4000),end=()=>{clearTimeout(t);if(owari===end)owari=null;done()};owari=end;au.onended=au.onerror=end;au.src=A.snd(w);au.play().catch(e=>{if(e.name!=='AbortError')end()})})}

/* ── はじめ ── */
let G=null,run=0,view='';
function html(h,c,v){view=v;app.className=c||'';app.innerHTML=h;scrollTo(0,0)}
const seg=(k,l,v)=>`<div class="seg">${l.map(([x,t,s])=>`<button data-set="${k}" data-v="${x}" class="${x===v?'on':''}" aria-pressed="${x===v}">${t}${s?`<small>${s}</small>`:''}</button>`).join('')}</div>`;
const bkey=s=>`${s.who}|${s.n}${s.oto?'|oto':''}`;
function home(){
  stop();run++;G=null;R=load();const s=R.set,who=s.p===2&&A.both?A.pair:[s.who],kazu=who.map(w=>A.tiers(w).weak.length),b=R.best[bkey(s)];
  html(`<a class="back" href="${A.back[0]}"${A.keys?' data-key="Esc"':''}>${A.back[1]}</a><h1>${A.title}</h1><p class="lead">${A.lead}</p>
  <div><div class="l">${T.nin}</div>${seg('p',[[1,T.n1],[2,T.n2]],s.p)}</div>
  ${A.who.length>1&&s.p===1?`<div><div class="l">${T.who}</div>${seg('who',A.who.map(w=>[w,w]),s.who)}</div>`:''}
  <div><div class="l">${T.mai}</div>${seg('n',[6,12,16].map(n=>[n,n+T.m,n/2+' '+T.kumi]),s.n)}</div>
  ${A.oto?`<div><div class="l">${T.kind}</div>${seg('oto',[[false,T.moji],[true,T.otod]],s.oto)}</div>`:''}
  <div class="info">${who.map((w,i)=>`<p>${who.length>1?`${w}：`:''}${kazu[i]?T.weak(kazu[i]):T.none}</p>`).join('')}${s.p===1&&b?`<p>${T.best(b)}</p>`:''}</div>
  <button class="go" data-a="start"${A.keys?' data-key="Enter"':''}>${T.start}</button>`,'','home')}

/* ── あそぶ ── */
function deal(same){
  const s={...R.set},src=same?G.src:choose(),words=src.flatMap(x=>x.out);
  const first=s.p===2?(R.set.first===1?1:0):0;
  G={s,src,words,same,cards:shuffle(words.flatMap(w=>[{w,s:0},{w,s:1}])),open:[],lock:false,turns:0,got:[0,0],at:first,left:words.length};run++;stop();
  if(s.p===2)save(d=>d.set.first=1-first);
  if(A.img)for(const w of words)new Image().src=A.img(w);
  const [cp,rp,cl,rl]={6:[2,3,3,2],12:[3,4,4,3],16:[4,4,4,4]}[s.n];
  html(`<div class="bar"><button data-a="home"${A.keys?' data-key="Esc"':''}>${T.quit}</button><div id="pts"></div><button data-a="koe" aria-pressed="${R.set.koe}"></button></div><div class="msg" id="msg" aria-live="polite"></div>
  <div class="board" style="--cp:${cp};--rp:${rp};--cl:${cl};--rl:${rl};--cs:${s.n/2}">${G.cards.map((c,i)=>`<button class="card" data-c="${i}" aria-label="${i+1}"><span class="ura" aria-hidden="true">?</span><span class="omo" aria-hidden="true"></span></button>`).join('')}</div>`,'play','play');
  pts();koeB();if(A.keys)$('.card').focus({preventScroll:true})}
function koeB(){const b=$('[data-a=koe]');b.innerHTML=R.set.koe?T.on:T.off;b.setAttribute('aria-pressed',R.set.koe)}
function pts(){$('#pts').innerHTML=G.s.p===2?A.pair.map((w,i)=>`<span class="pt${i?' b':''}${i===G.at?' on':''}">${w} <b>${G.got[i]}</b></span>`).join(''):`<span>${T.turns(G.turns)}</span>`;
  $('#msg').innerHTML=G.s.p===2?`${A.pair[G.at]}${T.ban}`:''}
function face(i,up){const c=G.cards[i],e=$(`[data-c="${i}"]`);clearTimeout(c.t);
  if(up)e.querySelector('.omo').innerHTML=c.s&&G.s.oto?SPK:A.face(c.w,c.s,esc);else c.t=setTimeout(()=>{if(!c.up)e.querySelector('.omo').innerHTML=''},300);
  c.up=up;e.classList.toggle('up',up);e.setAttribute('aria-label',up?(c.s?A.msg(c.w,esc).replace(/<[^>]+>/g,' '):String(i+1)):String(i+1))}
async function tap(i){
  const g=G,c=g.cards[i];if(g.lock||c.up)return;const my=run;
  face(i,true);g.open.push(i);const two=g.open.length===2;if(two)g.lock=true;
  const koe=A.silent(c.s,g.s.oto)?(stop(),Promise.resolve()):say(c.w,g.s.oto);   // 「おとだけ」は、音なしにしていても鳴らす（ないと遊べない）
  if(!two)return;
  const [a,b]=g.open;g.turns++;if(g.s.p===1)pts();
  await Promise.all([koe,wait(500)]);if(my!==run)return;
  if(g.cards[a].w===g.cards[b].w){
    g.left--;g.got[g.at]++;pts();
    for(const k of [a,b]){const e=$(`[data-c="${k}"]`);if(g.cards[k].s&&g.s.oto)e.querySelector('.omo').innerHTML=A.face(g.cards[k].w,1,esc);e.classList.add('got','now');if(g.s.p===2)e.classList.add('g'+g.at)}
    $('#msg').innerHTML=A.msg(g.cards[a].w,esc);
    await Promise.all([say(g.cards[a].w),wait(900)]);if(my!==run)return;
    g.open=[];g.lock=false;if(!g.left)finish();
  }else{
    await wait(1100);if(my!==run)return;
    face(a,false);face(b,false);g.open=[];if(g.s.p===2){g.at=1-g.at;pts()}
    await wait(200);if(my!==run)return;g.lock=false}
}

/* ── おわり ── 出た言葉を 声つきで 1 回ずつ */
function finish(){
  const g=G,k=bkey(g.s);let nb=false;
  save(d=>{const t=today();d.hi[t]=(d.hi[t]||0)+1;
    if(!g.same)for(const x of g.src)d.done[x.who]=x.done;
    if(g.s.p===1&&!g.same){nb=!!d.best[k]&&g.turns<d.best[k];if(!d.best[k]||nb)d.best[k]=g.turns}});   // 「同じカードで」は 言葉を知っているので、自己ベストには入れない
  const [x,y]=g.got;
  html(`<div class="res"><h1>${g.s.p===1?T.done:x===y?T.draw:T.win(A.pair[x>y?0:1])}</h1>${g.s.p===1?`<p>${T.turn2(g.turns)}</p>${nb?`<p class="n">${T.newb}</p>`:''}`:`<p>${A.pair.map((w,i)=>`${w} <strong>${g.got[i]}</strong>${T.kumi}`).join('　')}</p>`}</div>
  <div class="l">${T.fuku}</div><div class="list">${g.words.map((w,i)=>`<button data-w="${i}">${A.row(w,esc)}${SPK}</button>`).join('')}</div>
  <button class="sub" data-a="listen"${A.keys?' data-key="スペース"':''}>${T.listen}</button>
  <button class="go" data-a="start"${A.keys?' data-key="Enter"':''}>${T.next}</button><div class="two"><button class="sub" data-a="same">${T.same}</button><button class="sub" data-a="home"${A.keys?' data-key="Esc"':''}>${T.home}</button></div>`,'','end');
  if(R.set.koe)listen()}
async function listen(){const my=++run;await wait(500);
  for(let i=0;i<G.words.length;i++){if(my!==run)return;mark(i);await say(G.words[i],true);if(my!==run)return;await wait(450)}
  if(my===run)mark(-1)}
function mark(i){$$('.list button').forEach((e,n)=>e.classList.toggle('on',n===i))}

app.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.c!==undefined)return void tap(+d.c);
  if(d.set){const v=d.set==='who'?d.v:JSON.parse(d.v);save(r=>r.set[d.set]=v);return home()}
  if(d.w!==undefined){const my=++run;mark(+d.w);return void say(G.words[d.w],true).then(()=>{if(my===run)mark(-1)})}
  if(d.a==='start')deal();else if(d.a==='same')deal(true);else if(d.a==='home')home();else if(d.a==='listen')listen();
  else if(d.a==='koe'){save(r=>r.set.koe=!r.set.koe);if(!R.set.koe&&!G.s.oto)stop();koeB()}});
/* キー：矢印でカードを動かし、Enter・スペースでめくる。Esc で戻る */
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.repeat&&!e.key.startsWith('Arrow'))return;
  if(view==='play'&&e.key.startsWith('Arrow')){const l=$$('.card'),i=l.indexOf(document.activeElement),col=getComputedStyle($('.board')).gridTemplateColumns.split(' ').length,n=i<0?0:i+{ArrowLeft:-1,ArrowRight:1,ArrowUp:-col,ArrowDown:col}[e.key];if(l[n])l[n].focus();return e.preventDefault()}
  if(!A.keys)return;
  if(e.key==='Escape'){e.preventDefault();view==='home'?location.href=A.back[0]:home()}
  else if(view!=='play'&&document.activeElement.tagName!=='BUTTON'&&document.activeElement.tagName!=='A'){if(e.key==='Enter'){e.preventDefault();deal()}else if(e.key===' '&&view==='end'){e.preventDefault();listen()}}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
home();
