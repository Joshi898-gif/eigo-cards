'use strict';
const C=window.Core,KEY='eibunpo-anaume-v1',BY=Object.fromEntries(Q.map(q=>[q.i,q]));
const app=document.getElementById('app'),$=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const today=()=>C.dayOf(new Date());
const TG=q=>LV[q.l]+'　'+KT[q.k];

/* ── 記録 ── */
const BASE={rina:{name:'理奈',lv:0,ruby:true},otona:{name:'大人',lv:4,ruby:false}};
let broken=false,bad=false; // broken＝残せない、bad＝前の記録が読めない
function fix(d){
  d=d&&typeof d==='object'?d:{};const o={cur:BASE[d.cur]?d.cur:'rina',u:{}};
  for(const k in BASE){const u=(d.u||{})[k]||{},st={},log={};
    for(const i in u.st||{}){const s=u.st[i];if(BY[i]&&s&&C.STEP[s.b]&&/^\d{4}-\d\d-\d\d$/.test(s.due))st[i]=s}
    for(const t in u.log||{})if(/^\d{4}-\d\d-\d\d$/.test(t)&&Array.isArray(u.log[t]))log[t]=u.log[t].filter(Array.isArray);
    o.u[k]={lv:u.lv===-1||LV[u.lv]?u.lv:BASE[k].lv,k:KT[u.k]?u.k:-1,n:[5,10,20].includes(u.n)?u.n:10,ruby:typeof u.ruby==='boolean'?u.ruby:BASE[k].ruby,snd:u.snd!==false,st,log}}
  return o}
function load(){let s=null;try{s=localStorage.getItem(KEY)}catch(e){broken=true}try{return fix(s?JSON.parse(s):null)}catch(e){bad=true;return fix(null)}}
let D=load();
// 書く前に毎回読み直す（ほかのタブの記録を消さないため）
function save(f,who){D=load();f(D.u[who||D.cur],D);try{localStorage.setItem(KEY,JSON.stringify(D));broken=bad=false}catch(e){broken=true}}
const me=()=>D.u[S?S.who:D.cur]; // 問題のとちゅうは、始めた人のまま（ほかのタブで人を替えても変わらない）

const R=s=>esc(s).replace(/\{([^|{}]+)\|([^|{}]+)\}/g,(m,a,b)=>me().ruby?`<ruby>${a}<rt>${b}</rt></ruby>`:a);
const J=s=>R(s).replace('[','<b class="hit">').replace(']','</b>');
const plain=s=>s.replace(/\{([^|{}]+)\|[^|{}]+\}/g,'$1').replace(/[\[\]]/g,'');
const full=q=>esc(q.e).replace('___',()=>`<b class="hit">${esc(q.o[0])}</b>`);
const md=d=>{const x=new Date(d+'T12:00');return `${x.getMonth()+1}月${x.getDate()}日（${'日月火水木金土'[x.getDay()]}）`};
/* 画面の決まった言葉のふりがな（訳・説明・Tips は data.js に付いている）。タグと、もう付いている所は飛ばす */
const FU=Object.fromEntries(`英文法 えいぶんぽう|英文 えいぶん|英語 えいご|文法 ぶんぽう|正しい ただ|形 かたち|選ぶ えら|選び方 えら,かた|選んだ えら|選ぶと えら|使う つか|人 ひと|理奈 りな|大人 おとな|勉強 べんきょう|今日 きょう|今の いま|正解 せいかい|一度 いちど|出す だ|出る で|出ます で|出しておくと だ|出し だ|問題数 もんだいすう|問題 もんだい|問 もん|全部 ぜんぶ|準 じゅん|級 きゅう|項目 こうもく|下で した|別の べつ|新しい あたら|次は つぎ|次へ つぎ|時制 じせい|完了形 かんりょうけい|助動詞 じょどうし|受け身 う,み|不定詞 ふていし|動名詞 どうめいし|分詞 ぶんし|関係詞 かんけいし|比較 ひかく|仮定法 かていほう|前置詞 ぜんちし|接続詞 せつぞくし|名詞 めいし|代名詞 だいめいし|疑問文 ぎもんぶん|文の ぶん|倒置 とうち|強調 きょうちょう|一致 いっち|苦手 にがて|毎日 まいにち|日ごと ひ|記録 きろく|成績 せいせき|設定 せってい|日本語 にほんご|答えたあと こた|答えは こた|答え こた|読み上げる よ,あ|最初 さいしょ|画面 がめん|明日 あした|説明 せつめい|覚える おぼ|聞く き|入る はい|出ません で|電波 でんぱ|確かめて たし|入れません い|入れかえ い|押しまちがえた お|取り消して と,け|少ない すく|割 わり|以上 いじょう|付きます つ|機械 きかい|中だけ なか|中 ちゅう|安心 あんしん|分 ぶん|保存 ほぞん|残せません のこ|回 かい|前の まえ|読めませんでした よ|用 よう|見る み|日 ひ|音 おと|行 ぎょう`.split('|').map(x=>x.split(' ')));
const rb=(a,b)=>`<ruby>${a}<rt>${b}</rt></ruby>`,KAN=/[一-龥々]+/g;
const FR=new RegExp(Object.keys(FU).sort((a,b)=>b.length-a.length).join('|'),'g');
const DAY={1:'ついたち',2:'ふつか',3:'みっか',4:'よっか',5:'いつか',6:'むいか',7:'なのか',8:'ようか',9:'ここのか',10:'とおか',14:'じゅうよっか',20:'はつか',24:'にじゅうよっか'},WD={日:'にち',月:'げつ',火:'か',水:'すい',木:'もく',金:'きん',土:'ど'};
const fuT=t=>t.split(/(\d+月\d+日（.）|\d+日分)/).map((x,i)=>{let m;
  if(i%2)return (m=x.match(/^(\d+)月(\d+)日（(.)）$/))?m[1]+rb('月','がつ')+(DAY[m[2]]?rb(m[2]+'日',DAY[m[2]]):m[2]+rb('日','にち'))+'（'+rb(m[3],WD[m[3]])+'）':x.replace('日分','')+rb('日分','にちぶん');
  return x.replace(FR,w=>{const y=FU[w].split(',');let n=0;return w.replace(KAN,k=>rb(k,y[n++]))})}).join('');
const U=h=>me().ruby?h.split(/(<ruby>[^]*?<\/ruby>|<[^>]+>)/).map((x,i)=>i%2?x:fuT(x)).join(''):h;
function show(h){app.innerHTML=U((broken?'<p class="warn">この画面では、記録を残せません（プライベートモードなど）。</p>':bad?'<p class="warn">前の記録を読めませんでした。答えると、新しい記録になります。</p>':'')+h);scrollTo(0,0)}
const nav=(t,a)=>`<div class="top"><button class="nav" data-a="${a}">← ${t}</button></div>`;

/* ── 最初の画面 ── */
function home(){
  S=null;D=load();const u=me(),t=today(),l=u.log[t]||[],ok=l.filter(x=>x[1]).length;
  const sp=C.split(Q,u.st,u.lv,u.k,t),due=sp.due.length,fresh=sp.fresh.length,sc=C.score(Q,u.log,KT.length);
  const n=Math.min(u.n,due+fresh),nextDue=Q.filter(q=>u.st[q.i]&&(u.k<0||q.k===u.k)).map(q=>u.st[q.i].due).filter(x=>x>t).sort()[0];
  show(`<div class="top"><a class="nav" href="../rina-home/">← 理奈の勉強</a></div>
  <h1>英文法 あなうめ</h1><p class="sub">英文の（　）に入る正しい形を、4つから選ぶ</p>
  <div class="seg" role="group" aria-label="使う人">${Object.keys(BASE).map(k=>`<button data-a="user" data-k="${k}" aria-pressed="${k===D.cur}">${BASE[k].name}</button>`).join('')}</div>
  <div class="box"><div class="stat"><span>今日 <b>${l.length}</b>問</span><span>正解 <b>${ok}</b>問</span><span>もう一度出す <b>${due}</b>問</span></div>
   ${n?`<button class="go" data-a="start">${n}問 はじめる</button>`:`<p>ここで選んだ級と項目の問題は、今日はもうありません。${nextDue?`次は ${md(nextDue)} に出ます。`:''}下で別の級や項目を選ぶと、新しい問題ができます。</p>`}<p class="sub now">今の選び方：${u.lv<0?'全部の級':LV[u.lv]}・${u.k<0?'全部の項目':KT[u.k]}</p></div>
  <h2>級を選ぶ</h2><div class="lvs">${[-1,...LV.keys()].map(i=>{const a=Q.filter(q=>i<0||q.l===i),s=a.filter(q=>u.st[q.i]),m=s.filter(q=>u.st[q.i].b>=C.MASTER).length;
    return `<button data-a="lv" data-k="${i}" aria-pressed="${i===u.lv}"><b>${i<0?'全部の級':LV[i]}</b><span class="bar"><i class="m" style="width:${m/a.length*100}%"></i><i style="width:${(s.length-m)/a.length*100}%"></i></span><small>やった ${s.length}／${a.length}　おぼえた ${m}</small></button>`}).join('')}</div>
  <h2>文法の項目を選ぶ</h2><div class="kts">${[-1,...KT.keys()].map(k=>{const p=C.split(Q,u.st,u.lv,k,t),c=p.due.length+p.fresh.length;
    return `<button data-a="kt" data-k="${k}" aria-pressed="${k===u.k}"${c||k===u.k?'':' class="non"'}><b>${k<0?'全部の項目':KT[k]}</b><small>${k>=0&&sc[k].weak?'<em>苦手</em>':''}${c?c+'問':'今日はなし'}</small></button>`}).join('')}</div>
  <div class="rows"><button class="go sec" data-a="hist">毎日の記録</button><button class="go sec" data-a="kinds">項目ごとの成績</button><button class="go sec" data-a="weak">まちがえた問題</button></div>
  <h2>設定</h2><div class="box set">
   <div><span>1回の問題数</span><span class="seg s">${[5,10,20].map(x=>`<button data-a="n" data-k="${x}" aria-pressed="${x===u.n}">${x}</button>`).join('')}</span></div>
   <div><span>日本語のふりがな</span><span class="seg s"><button data-a="ruby" data-k="1" aria-pressed="${u.ruby}">あり</button><button data-a="ruby" data-k="0" aria-pressed="${!u.ruby}">なし</button></span></div>
   <div><span>答えたあと英文を読み上げる</span><span class="seg s"><button data-a="snd" data-k="1" aria-pressed="${u.snd}">はい</button><button data-a="snd" data-k="0" aria-pressed="${!u.snd}">いいえ</button></span></div></div>`)}

/* ── 問題 ── */
let S=null,place=C.placer();
const au=new Audio();
const ER=document.createElement('p');ER.className='toast';ER.setAttribute('role','status');ER.hidden=true;document.body.append(ER);let erT;
function noSnd(){ER.innerHTML=U('音が出ません。電波を確かめてください。');ER.hidden=false;clearTimeout(erT);erT=setTimeout(()=>ER.hidden=true,3500)}
function snd(f){au.pause();ER.hidden=true;au.src='audio/'+f+'.mp3';au.play().catch(e=>{if(e.name!=='AbortError')noSnd()})} // AbortError は、次へ進んで止めたとき
const say=q=>snd(q.i);
function start(who){D=load();const w=BASE[who]?who:D.cur,u=D.u[w],l=C.pick(Q,u.st,u.lv,u.k,u.n,today());if(!l.length)return home();
  S={who:w,list:l.map(q=>({q})),at:0,total:l.length,done:0,ok:0,ng:[]};ask()}
function ask(){
  au.pause();
  if(S.at>=S.list.length)return end();
  const it=S.list[S.at],q=it.q;S.cur=it;S.ord=C.arrange(place());S.ans=null;S.t=Date.now();
  show(`<div class="top"><button class="nav" data-a="quit">やめる</button><span class="cnt">${it.again?'もう一度':`${S.done+1}／${S.total}`}</span><span class="lvl">${TG(q)}</span></div>
  <div class="prog"><i style="width:${S.done/S.total*100}%"></i></div>
  <p class="en" lang="en">${esc(q.e).replace('___','<span class="gap" id="gap">（　　　）</span>')}</p>
  <div class="opts" lang="en">${S.ord.map((o,i)=>`<button data-a="ans" data-k="${o}"><small>${i+1}</small>${esc(q.o[o])}</button>`).join('')}</div>
  <div id="res"><button class="lk" data-a="ans" data-k="-1"><small>5</small>わからない</button></div>`)}
function put(it){S.list.splice(Math.min(S.at+4,S.list.length),0,it)} // 3 問はさんで、また出す
function answer(k){
  if(!S||S.ans!==null||Date.now()-S.t<400)return; // 連打よけ
  const it=S.cur,q=it.q,ok=k===0,t=today();S.ans=k;S.t=Date.now();
  if(!it.again){
    save(u=>{it.prev=u.st[q.i]||null;it.day=t;u.st[q.i]=C.next(it.prev,ok,t);(u.log[t]=u.log[t]||[]).push([q.i,ok?1:0,k<0?'わからない':q.o[k]])},S.who);
    S.done++;if(ok)S.ok++;else S.ng.push(q)}
  if(!ok)put({q,again:true});
  if(me().snd)say(q);result()}
function lastLog(u,it){const l=u.log[it.day]||[];for(let i=l.length-1;i>=0;i--)if(l[i][0]===it.q.i)return [l,i];return [l,-1]}
function result(){
  const it=S.cur,q=it.q,k=S.ans,ok=k===0,st=me().st[q.i];
  document.querySelectorAll('.opts button').forEach(b=>{b.disabled=true;const o=+b.dataset.k;if(o===0){b.classList.add('o');b.firstChild.textContent='○'}else if(o===k){b.classList.add('x');b.firstChild.textContent='×'}});
  $('#gap').outerHTML=`<b class="hit">${esc(q.o[0])}</b>`;
  $('#res').innerHTML=U(`<div class="fb ${ok?'ok':'ng'}" role="status"><b>${ok?'正解':k<0?'答えは '+esc(q.o[0]):'まちがい。答えは '+esc(q.o[0])}</b><small>${it.again?'もう一度の分は、記録に入れません':'次は '+md(st.due)+(ok?'':'。この回でも、もう一度出ます')}</small></div>
  <div class="box"><p class="ja">${J(q.j)}</p><button class="nav" data-a="say">🔊 英文を聞く</button>
  <div class="ex"><h3>どうしてこの形？</h3><p><b class="hit" lang="en">${esc(q.o[0])}</b>　${R(q.w)}</p></div>
  <div class="ex"><h3>ほかの3つは、どうしてだめ？</h3><dl>${S.ord.filter(o=>o).map(o=>`<div class="${o===k?'my':''}"><dt lang="en">${esc(q.o[o])}</dt><dd>${o===k?'<small>あなたの答え</small>':''}${R(q.x[o-1])}</dd></div>`).join('')}</dl></div>
  <div class="ex"><h3>英語で説明</h3><p lang="en">${esc(q.d)}</p><h3>覚える Tips</h3><p>${R(q.t)}</p></div></div>
  <div class="stick"><button class="go" data-a="next">次へ</button></div>
  ${it.again||k<0?'':`<button class="lk" data-a="${ok?'luck':'slip'}">${ok?'まぐれだった（まちがいにする）':'押しまちがえた（取り消して、もう一度出す）'}</button>`}`)}
function luck(){const it=S.cur;save(u=>{u.st[it.q.i]=C.next(it.prev,false,it.day);const [l,i]=lastLog(u,it);if(i>=0){l[i][1]=0;l[i][2]='まぐれ'}},S.who);
  S.ok--;S.ng.push(it.q);put({q:it.q,again:true});S.at++;ask()}
function slip(){const it=S.cur;save(u=>{if(it.prev)u.st[it.q.i]=it.prev;else delete u.st[it.q.i];const [l,i]=lastLog(u,it);if(i>=0)l.splice(i,1);if(!l.length)delete u.log[it.day]},S.who);
  S.list=S.list.filter((x,i)=>i<=S.at||x.q!==it.q);S.ng=S.ng.filter(x=>x!==it.q);S.done--;put({q:it.q});S.at++;ask()}
const li=(q,mark,sub)=>`<li>${mark||''}<div><p lang="en">${full(q)}</p><p class="ja2">${J(q.j)}</p>${sub?`<small>${sub}</small>`:''}</div><button class="nav" data-a="play" data-k="${q.i}" aria-label="英文を聞く">🔊</button></li>`;
function end(){const s=S; // S を消すのは、画面を出したあと（ふりがなを、やった人の設定で出すため）
  show(`<h1>おわり</h1><div class="box"><p class="big">${s.total}問のうち <b>${s.ok}</b>問 正解</p></div>
  ${s.ng.length?`<h2>まちがえた問題</h2><p class="sub">明日、また出ます</p><ul class="lst">${s.ng.map(q=>li(q)).join('')}</ul>`:''}
  <div class="rows"><button class="go" data-a="start" data-k="${s.who}">つづけてやる</button><button class="go sec" data-a="home">最初の画面へ</button></div>`);S=null}

/* ── 記録を見る ── */
const LG=u=>Object.keys(u.log).sort().reverse().map(d=>[d,u.log[d].filter(x=>BY[x[0]])]).filter(x=>x[1].length);
function hist(){const u=me(),l=LG(u);
  show(nav('もどる','home')+`<h1>毎日の記録</h1><p class="sub">${BASE[D.cur].name}　${l.length}日分</p>
  ${l.length?`<table><tr><th>日</th><th>問題</th><th>正解</th><th></th></tr>${l.map(([d,a])=>{const o=a.filter(x=>x[1]).length;return `<tr><td>${md(d)}</td><td>${a.length}</td><td>${o}（${Math.round(o/a.length*100)}%）</td><td><button class="lk" data-a="day" data-k="${d}">見る</button></td></tr>`}).join('')}</table>`:'<div class="box">まだ記録がありません。</div>'}
  <h2>記録をファイルに出す</h2><p class="sub">記録は、この機械のこのブラウザの中だけにあります。ときどきファイルに出しておくと安心です。</p>
  <div class="rows"><button class="go sec" data-a="csv">エクセル用（1問1行）</button><button class="go sec" data-a="backup">2人分をまるごと保存</button><button class="go sec" data-a="restore">保存したファイルからもどす</button></div><input type="file" id="rf" accept=".json,application/json" hidden>`);
  $('#rf').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{let d;try{d=JSON.parse(t)}catch(x){}if(!d||d.app!==KEY)return alert('このアプリの記録のファイルではありません。');
    if(confirm('今の2人分の記録を消して、ファイルの記録と入れかえます。よいですか。')){save((u,all)=>Object.assign(all,fix(d.data)));home()}})}}
function day(d){const a=(me().log[d]||[]).filter(x=>BY[x[0]]);show(nav('毎日の記録','hist')+`<h1>${md(d)}</h1><p class="sub">${a.length}問　正解 ${a.filter(x=>x[1]).length}問</p><ul class="lst">${a.map(x=>li(BY[x[0]],`<b class="${x[1]?'mo':'mx'}">${x[1]?'○':'×'}</b>`,x[1]?'':'選んだ答え：'+esc(x[2]))).join('')}</ul>`)}
function kinds(){const u=me(),sc=C.score(Q,u.log,KT.length),l=[...KT.keys()].filter(k=>sc[k].n).sort((a,b)=>sc[a].p-sc[b].p||sc[b].n-sc[a].n),no=[...KT.keys()].filter(k=>!sc[k].n);
  show(nav('もどる','home')+`<h1>項目ごとの成績</h1><p class="sub">${BASE[D.cur].name}　正解が少ない項目から。3問以上やって、正解が7割より少ないと「苦手」が付きます</p>
  ${l.length?`<ul class="lst ks">${l.map(k=>{const x=sc[k];return `<li><div><b>${KT[k]}</b>${x.weak?' <em>苦手</em>':''}<span class="bar"><i class="m" style="width:${x.p}%"></i></span><small>${x.n}問やって ${x.ok}問 正解（${x.p}%）</small></div><button class="nav" data-a="only" data-k="${k}">この項目をやる</button></li>`}).join('')}</ul>`:'<div class="box">まだ記録がありません。</div>'}
  ${no.length&&l.length?`<p class="sub">まだやっていない項目：${no.map(k=>KT[k]).join('、')}</p>`:''}`)}
function weak(){const u=me(),a=Q.filter(q=>u.st[q.i]&&u.st[q.i].x>0).sort((p,q)=>u.st[p.i].b-u.st[q.i].b||u.st[q.i].x-u.st[p.i].x);
  show(nav('もどる','home')+`<h1>まちがえた問題</h1><p class="sub">${BASE[D.cur].name}　${a.length}問。まだおぼえていないものから</p>${a.length?`<ul class="lst">${a.map(q=>{const s=u.st[q.i];return li(q,'',`${TG(q)}　${s.n}回中 まちがい ${s.x}回　次は ${md(s.due)}${s.b>=C.MASTER?'　おぼえた':''}`)}).join('')}</ul>`:'<div class="box">まちがえた問題は、まだありません。</div>'}`)}
function file(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function csv(){const rows=[['日','級','項目','正しい形','正解','選んだ答え','英文','訳']];LG(me()).reverse().forEach(([d,a])=>a.forEach(x=>{const q=BY[x[0]];rows.push([d,LV[q.l],KT[q.k],q.o[0],x[1]?'○':'×',x[2],q.e.replace('___',()=>q.o[0]),plain(q.j)])}));
  return '\ufeff'+rows.map(r=>r.map(C.csvCell).join(',')).join('\r\n')+'\r\n'}

const A={home,start,hist,weak,kinds,luck,slip,
  user:k=>{save((u,d)=>{d.cur=k});home()},lv:k=>{save(u=>{u.lv=+k});home()},kt:k=>{save(u=>{u.k=+k});home()},only:k=>{save(u=>{u.k=+k;u.lv=-1});home()},n:k=>{save(u=>{u.n=+k});home()},ruby:k=>{save(u=>{u.ruby=k==='1'});home()},snd:k=>{save(u=>{u.snd=k==='1'});home()},
  ans:k=>answer(+k),next:()=>{S.at++;ask()},say:()=>say(S.cur.q),play:k=>say(BY[k]),day,quit:()=>{au.pause();home()},
  csv:()=>file(`英文法あなうめ_${BASE[D.cur].name}_${today()}.csv`,csv(),'text/csv'),backup:()=>file(`英文法あなうめ_記録_${today()}.json`,JSON.stringify({app:KEY,data:load()}),'application/json'),restore:()=>$('#rf').click()};
app.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a;
  if(['next','luck','slip'].includes(a)&&(!S||S.ans===null||Date.now()-S.t<400))return; // 答えてすぐの 2 回目は受けない
  A[a](b.dataset.k)});
addEventListener('keydown',e=>{if(!S||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;
  if(S.ans===null&&/^[1-4]$/.test(e.key))answer(S.ord[e.key-1]);
  else if(S.ans===null&&e.key==='5')answer(-1);
  else if(S.ans!==null&&e.key==='Enter'&&!(document.activeElement&&document.activeElement.dataset.a)){e.preventDefault();if(Date.now()-S.t>=400)A.next()}});
home();
