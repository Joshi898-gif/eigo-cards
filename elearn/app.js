'use strict';
const KEY='elearn-v1',C=window.Core,IX=C.index(window.DD),BY=IX.by,DD=window.DD;
const app=document.getElementById('app'),$=s=>document.querySelector(s);
const today=()=>C.dayOf(new Date());
const NAME={c:'英単語',a:'4択 英単語',g:'英文法',k:'漢字カード',y:'漢字の読み',w:'漢字の書き',m:'算数の言葉',p:'哲学'},GS='cagkywmp',GN=['','小1','小2','小3','小4','小5','小6','中1','中2','中3','高校'];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=s=>esc(s).replace(/\{([^|{}]+)\|([^|{}]+)\}/g,(m,a,b)=>D.set.ruby?`<ruby>${a}<rt>${b}</rt></ruby>`:a);
const F=s=>R(s).replace(/%\{([^/}]+)\/([^}]+)\}/g,'<span class="frac"><i>$1</i><i>$2</i></span>'); // 算数の言葉の例に出る分数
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

/* 1 問ずつの記録（本人「いつ、どの問題をといて、正解、間違い、を記録しておいて。それをもとに、進捗の分析をしたい」12/27）
   月ごとのキー elearn-v1-h-2026-12 に 1 行ずつ足す：秒の時刻(36進)|問題|n はじめて r 復習 a もう一度 v 動画を見た|1 正解 0 まちがい|かかった秒|まちがえて選んだ答え */
const HK=KEY+'-h-',hkeys=()=>{try{return Object.keys(localStorage).filter(k=>k.startsWith(HK)).sort()}catch(e){return []}};
function hadd(i,m,ok,sec,c){try{const k=HK+today().slice(0,7);localStorage.setItem(k,(localStorage.getItem(k)||'')+[Math.floor(Date.now()/1000).toString(36),i,m[0],+ok,Math.round(sec),ok?'':String(c||'').replace(/[|\n]/g,' ')].join('|')+'\n')}catch(e){broken=true}}
function hundo(i){try{const k=HK+today().slice(0,7),l=(localStorage.getItem(k)||'').split('\n');if((l[l.length-2]||'').split('|')[1]===i){l.splice(-2,1);localStorage.setItem(k,l.join('\n'))}}catch(e){}}
const hall=()=>hkeys().flatMap(k=>localStorage.getItem(k).split('\n').filter(Boolean).map(s=>{const a=s.split('|');return {t:new Date(parseInt(a[0],36)*1000),i:a[1],m:a[2],ok:a[3]==='1',s:+a[4],c:a[5]||''}}));

/* 10 問で 1 回。その日に答えた数（もう一度も入れる）から数えるので、とちゅうでやめても続きから 10 問になる */
const SET=10,cntOf=(L,g)=>L&&L[g]?L[g][0]+L[g][2]:0,cnt=()=>cntOf(D.u.log[today()],only),kaiOf=(L,g)=>g==='p'?(L&&L.tv||[]).length:Math.floor(cntOf(L,g)/SET),kaiAll=L=>[...GS].reduce((s,g)=>s+kaiOf(L,g),0);
function road(n){return `<div class="road" aria-hidden="true">${[0,1,2,3,4,5,6,7,8,9].map(x=>`<i class="${x<n?'d':''}"></i>`).join('')}</div>`}
const waDid=()=>IX.lv['p'+lvl].filter(x=>D.u.st[x.i]).length;
const barTxt=()=>only==='p'?R(motoT()||(FK()?`{復習|ふくしゅう}　${Math.min(fk.n,fk.s.size+(P&&P.ans!==null?0:1))}／${fk.n}`:`${WN(lvl)}　${Math.min(5,waDid()+(P&&P.ans!==null?0:1))}／5`)):(lvl!==null?R(short[only])+' '+R(lvName(lvl))+'　':only?R(nameOf(only))+'　':'')+R(P&&P.ans!==null?`${Math.ceil(cnt()/SET)}{回目|かいめ} ${(cnt()-1)%SET+1}／${SET}`:`${Math.floor(cnt()/SET)+1}{回目|かいめ} ${cnt()%SET+1}／${SET}`);
const strip=at=>`<div class="strip">
 <div class="bar"><button data-a="${only==='p'?FK()?'tetsu':'wa':lvl!==null||only==='m'?'levels':'home'}">やめる</button><span>${barTxt()}</span></div>${road(at!==undefined?at:only==='p'?FK()?Math.round(fk.s.size/fk.n*10):waDid()*2:cnt()%SET)}</div>`;
let shownAt=0,lockT=0;
/* マウスなしの操作（12/28 本人「問題を解くときとか、マウスを頻繁に動かす場面で、マウスなしがいい」）。しるし data-key のあるボタンだけ、そのキーで押せる */
function keys(){const s=(q,k)=>{const e=[...document.querySelectorAll(q)].find(e=>!e.disabled);if(e)e.dataset.key=k},x=P&&P.x,q=x&&P.ans===null;document.querySelectorAll('[data-key]').forEach(e=>e.removeAttribute('data-key'));
  if(q){s('.dk.wk','5');s('[data-a=see],.yf button','Enter');s('.maru [data-k="0"]','1');s('.maru [data-k="1"]','2')}
  s('.mz','Enter');s('.next [data-a=next],.next [data-a=yomeru][data-k="1"],.next [data-a=step]:only-child,.next [data-a=go]:only-child,.rest .start:not([data-a=home])','Enter');s('.next [data-a=yomeru][data-k="-1"]','←');
  s(document.querySelector('.ex .say')?'.ex .say':x||document.querySelector('main.jq')?'main .say':'.yomu .say','スペース');s('[data-a=hide]','K');
  s(['.rest [data-a=home]','.modoru','main>.btn[data-a=home],main>.btn[data-a=tetsu],main>.btn[data-a=levels]','.bar button'].find(q=>document.querySelector(q))||'.modoru','Esc');[...document.querySelectorAll('.lvs button')].slice(0,10).forEach((e,n)=>e.dataset.key=(n+1)%10);   // 戻る・やめる・おわる＝Esc、レベルは上から 1〜9・0（12/28 本人「ここもショートカットつけて、戻るも」）
  s('.yomu .say[data-k^=B],.yomu .say[data-k=m1]','J');
  /* 59 番の直し（2027/1/1）：日本語の ことば クイズ（1〜4・5・Enter・Q）と、つながる話（上から 1〜4） */
  if(document.querySelector('main.jq .opts button:enabled'))s('.dk.wk','5');s('.next [data-a=jnext]','Enter');s('[data-a=jq]','Q');if(!q)[...document.querySelectorAll('.musubi button')].slice(0,4).forEach((e,n)=>e.dataset.key=n+1);
  /* 59 番の残り：ディベートの練習（R。中は 1〜3・5・Enter）、つづきから（T）、はじめの 10 の つぎ（H）、ひらく・たたむ（O）、きみは どっち？（A・B・C） */
  s('.next [data-a=gnext]','Enter');s('[data-a=gw]','R');s('[data-a=tsuzuki]','T');s('.hnx','H');s('[data-a^=akeru]','O');[...document.querySelectorAll('.dotchi .dl button')].forEach((e,n)=>e.dataset.key='ABC'[n])}
/* 教科の色（12/29 本人「色がなくなった。なぜ？」「Sophisticated をネットで調べて、かえて」）：くすんだ深い色を 1 教科に 1 つ。問題・一覧の画面は、その教科の色 1 つでまとめる */
const usu=(c,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(c.slice(i,i+2),16)*t+255*(1-t)).toString(16).padStart(2,'0')).join(''),iro=c=>`--c:${c};--ct:${usu(c,.09)};--cl:${usu(c,.34)}`;
function somaru(name){const a=['q','levels','tetsu','wa','mi'].includes(name)&&only&&APPS.find(a=>a[2].some(x=>only.includes(x[0]))),b=document.body.style;for(const [k,v] of [['--pri',a&&a[1]],['--bg',a&&usu(a[1],.09)],['--cl',a&&usu(a[1],.34)]])v?b.setProperty(k,v):b.removeProperty(k)}
function show(h,name){somaru(name);app.innerHTML=(broken?'<p class="warn">この画面では、記録を残せません（プライベートモードなど）。</p>':'')+h;scrollTo(0,0);shownAt=Date.now();lockT=shownAt+400;keys();
  if(name!=='home'&&show.k==='home')history.pushState({k:1},'');show.k=name}
addEventListener('popstate',()=>{const k=show.k;if(k==='q'&&only==='p'){show.k='home';lvl===null||!P?tetsu():wa()}else if(k==='wa'){show.k='home';tetsu()}else if(k==='mi'||k==='q'&&(lvl!==null||only==='m')){show.k='home';levels()}else if(show.k!=='home')home()});

/* ── はじめの画面 ── 本人の決めた形（12/27）：えいご と 漢字 の大枠、下に 哲学。おまかせは「いらない」、「アプリを選ぶ」の見出しは「不要」 */
let only='',lvl=null;const LEVELED=['c','a','g','k','y','w','m'],EN='cag',short={a:'4{択|たく} {英単語|えいたんご}',g:'4{択|たく} {英文法|えいぶんぽう}',c:'{英単語|えいたんご}',k:'{漢字|かんじ}',y:'{漢字|かんじ} {読|よ}み',w:'{漢字|かんじ} {書|か}き',m:'{算数|さんすう}の {言葉|ことば}：'},lvOf=(g,v)=>g==='m'?DD.mg[v]:EN.includes(g)?g==='a'&&v===7?'ICU・東大':DD.EL[v]:GN[v],lvName=v=>lvOf(only,v);
const APPS=[['{英語|えいご}','#2B5488',[['c','{英単語|えいたんご}メモリーカード'],['a','4{択|たく} {英単語|えいたんご}'],['g','4{択|たく} {英文法|えいぶんぽう}']]],['{漢字|かんじ}','#8A3B52',[['k','メモリーカード'],['y','{読|よ}み'],['w','{書|か}き'],['m','{算数|さんすう}の {言葉|ことば}']]],['ゲーム','#67467F',[['p','{哲学|てつがく}']]]];
const nameOf=g=>{for(const [t,,l] of APPS)for(const [k,s] of l)if(k===g)return 'kyw'.includes(g)?t+' '+s:s||t;return ''};
/* ── 毎日の最低限 ── 本人（12/28）「毎日、勉強させたいので、毎日の最低限のノルマを作って、まだ未達の場合、教えてあげるように見せて。哲学は省く」
   回数は本人の案（12/28「毎日の回数の案で行きます。無理そうなら、変更します」）：英単語 5・4択 3（英単語と英文法を合わせて）・漢字カード 10・読み 10・書き 3。1 回＝10 問。KAISU の数を変えれば変わる。算数の言葉は数えない。算数と暗算は、本人が口頭で伝える（12/28「九九と暗算は口頭」）ので、画面に回数を出さず（KUCHI）、10 問で ✓。もう一度も数える（10 問で 1 回と同じ数え方）。算数は 算数ノートと九九ノートの記録を読むだけで、書かない */
const KAISU={cag:[['c',5],['ag',3]],kywm:[['k',10],['y',10],['w',3]],s:[['sq',1]],z:[['z',1]]},KUCHI='sz',NORMA=[['{英語|えいご}','cag'],['{漢字|かんじ}','kywm'],['{算数|さんすう}','s'],['{暗算|あんざん}','z']]; // 暗算（四則計算）は 12/28 本人「毎日やって、暗算を得意にしたい。中学生向け」
const yomu=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return {}}},arr=x=>Array.isArray(x)?x:[];
function sansuBy(dore=0){ // dore：0＝両方　1＝算数ノートだけ　2＝九九ノートだけ
  const o={},add=(d,n)=>{if(isDay(d)&&n>0)o[d]=(o[d]||0)+n};
  if(dore!==2)for(const x of arr(yomu('elim-sansu-v1').log))if(x&&'srfkmn'.includes(x.m)&&!x.sk)add(x.d,1);
  if(dore!==1)for(const x of arr(yomu('kuku-v1').r))if(x)add(x.d,+x.n);return o}
/* 暗算（イーリン_暗算）の記録も読むだけ。終わった回の問題数 */
const anzanN=t=>arr(yomu('anzan-v1').r).reduce((s,x)=>s+(x&&x.d===t&&+x.n>0?+x.n:0),0);
const monN=(k,t,S)=>k==='z'?anzanN(t):k==='sq'?(S||sansuBy())[t]||0:[...k].reduce((s,x)=>s+cntOf(D.u.log[t],x),0);
/* c：できた問題数（決めた数まで）　ato：あと何回 */
const norma=(t,S=sansuBy())=>NORMA.map(([na,g])=>{const l=KAISU[g].map(([k,n])=>[monN(k,t,S),n]),c=l.reduce((s,[m,n])=>s+Math.min(m,n*SET),0),n=l.reduce((s,x)=>s+x[1]*SET,0);return {na,g,n,c,ok:c>=n,ato:l.reduce((s,[m,k])=>s+Math.max(0,k-Math.floor(m/SET)),0)}});
/* 本人（12/28）「ノルマは大項目だけまず表示…タップすることによって、より詳細なページに」「今日はこの4つをしようだと、これだけやればいいように見える」「月火水木金土日は必要ない」「面積を小さく」 */
/* 声のしるし（絵文字のかわり） */
const SPK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500ZM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/></svg>';
const KANARAZU='{進捗|しんちょく}{状況|じょうきょう}（{最低限|さいていげん}）',DEKITA='{最低限|さいていげん}は できました';
const atoH=x=>R(x.ok?'できた':KUCHI.includes(x.g)?'':`あと <${x.ato}>{回|かい}`).replace('&lt;','<strong>').replace('&gt;','</strong>');
/* はじめの画面：大項目だけ。数は出さない（12/28 本人「あと10問とかは必要ない…終わってるか終わってないかが分かればいい」） */
/* まだ＝白い丸、できた＝緑の丸に ✓（12/29 本人「案1 丸」） */
function normaH(){const z=norma(today()),all=z.every(x=>x.ok);
  return `<section class="norma${all?' owa':''}"><h2>${R(all?'✓ '+DEKITA:KANARAZU)}</h2><div>${z.map(x=>`<button data-a="norma" data-k="${x.g}" class="${x.ok?'ok':''}"><i role="img" aria-label="${x.ok?'できた':'まだ'}">${x.ok?'✓':''}</i><b>${R(x.na)}</b></button>`).join('')}</div></section>`}
/* 詳しいページ：大項目と、各アプリの今日の問題数。アプリの行を押すと、そのアプリへ */
function normaP(g){stop();P=null;if(!broken)D=load();normaP.g=g;const z=norma(today()),all=z.every(x=>x.ok);
  show(`<div class="home"><div class="inner"><button class="modoru" data-a="home">← ${R('{戻|もど}る')}</button>
   <section class="shosai${all?' owa':''}"><h1>${R(KANARAZU)}</h1><p>${R(all?`✓ ${DEKITA}。もっと しても いいです。`:'{毎日|まいにち}、この{回数|かいすう}は かならず します。もっと しても いいです。1{回|かい}は 10{問|もん}です。')}</p>
   ${z.map(x=>`<div class="${x.ok?'ok':''}${x.g===g?' ima':''}" data-g="${x.g}"><h2><i aria-hidden="true">${x.ok?'✓':''}</i><b>${R(x.na)}</b><u><s style="width:${Math.min(100,x.c/x.n*100)}%"></s></u><span>${atoH(x)}</span></h2>${uchi(x.g)}</div>`).join('')}</section></div></div>`,'norma');
  const e=$(`[data-g="${g}"]`);if(e&&e.getBoundingClientRect().bottom>innerHeight)e.scrollIntoView({block:'center'})}
/* 科目の下に、各アプリで今日した問題数。本人（12/28）「ノルマのところも直して。書く（各）アプリの進捗が見えるようにしたい」。数は 回（10 問で 1 回）、決めた回数があるものは「できた回／決めた回」。英文と英文法は合わせて数えるので、上に合計の行を出す */
const SOTO={s:'sansu/?e',q:'sansu/kuku/?e',z:'anzan/',r:'rika/',j:'shakai/',cm:'catch/',ke:'kanken/',ha:'hantai/',sh:'shinkei/'},UCHI={s:[['s','{小|しょう}5・{小|しょう}6'],['q','{九九|くく}']],z:[['z','{暗算|あんざん}']]};
function uchi(g){const t=today(),L=D.u.log[t],l=UCHI[g]?UCHI[g].map(([k,na])=>['soto',k,na,k==='z'?anzanN(t):sansuBy(k==='s'?1:2)[t]||0]):[...g].map(k=>['go',k,APPS.flatMap(a=>a[2]).find(a=>a[0]===k)[1],cntOf(L,k)]);
  const kz=(c,n)=>`${n?`<u><s style="width:${Math.min(100,c/n/SET*100)}%"></s></u>`:'<u class="nai"></u>'}<span><strong>${Math.floor(c/SET)}</strong>${n?'／'+n:''}${R('{回|かい}')}</span>`,sumi=(c,n)=>(c?'on':'')+(n&&c>=n*SET?' sumi':''),aw=!KUCHI.includes(g)&&KAISU[g].find(x=>x[0].length>1);
  return `<div class="uchi">${l.map(([a,k,na,c])=>{const n=KUCHI.includes(g)?0:(KAISU[g].find(x=>x[0]===k)||[])[1],m=aw&&aw[0].includes(k),s=aw?monN(aw[0],t):0;
    return `${aw&&aw[0][0]===k?`<div class="awa ${sumi(s,aw[1])}"><b>${R('4{択|たく}（{合|あ}わせて）')}</b>${kz(s,aw[1])}</div>`:''}<button data-a="${a}" data-k="${k}" class="${sumi(c,n)}${m?' naka':''}"><b>${R(na)}</b>${kz(c,n)}<em aria-hidden="true">›</em></button>`}).join('')}</div>`}
/* 10 問おわりの画面：最低限が全部おわったときだけ「できた」を出す。まだのものは出さない（12/28 本人「まだの最低限はけして」） */
const normaO=()=>norma(today()).some(x=>!x.ok)?'':`<p class="ato zen">✓ ${R(DEKITA)}</p>`;
function home(){
  setTimeout(okuru,300);
  stop();P=null;if(!broken)D=load();const n=D.u.n,L=D.u.log[today()],all=kaiAll(L),kazu=g=>`<span class="kai${kaiOf(L,g)?' on':''}"><small>${R('{今日|きょう}')}</small><strong>${kaiOf(L,g)}</strong>${R('{回|かい}')}</span>`;
  const san=`<section class="kumi" style="${iro('#2A6A55')}"><h2>${R('{算数|さんすう}')}</h2><div>${[...UCHI.s,...UCHI.z].map(([g,na])=>{const k=Math.floor((g==='z'?anzanN(today()):sansuBy(g==='s'?1:2)[today()]||0)/SET);return `<button data-a="soto" data-k="${g}"><b>${R(na)}</b><span class="kai${k?' on':''}"><small>${R('{今日|きょう}')}</small><strong>${k}</strong>${R('{回|かい}')}</span></button>`}).join('')}</div></section>`;
  // 理科ノート（12/28）と 社会ノート（12/30 本人「社会の項目に社会を作って」「スペースを作るため、理科、社会を並べる」）。記録 rika-v1・shakai-v1 は読むだけ。ノルマには入れていない
  const note=(k,key,na,c)=>{const n=arr(yomu(key).r).filter(x=>x&&x.d===today()).length;return `<button class="kumi" style="${iro(c)}" data-a="soto" data-k="${k}"><b>${R(na)}</b><span class="kai${n?' on':''}"><small>${R('{今日|きょう}')}</small><strong>${n}</strong>${R('{回|かい}')}</span></button>`};
  const rika=`<div class="futa">${note('r','rika-v1','{理科|りか}','#1F6A7C')}${note('j','shakai-v1','{社会|しゃかい}','#7A5426')}</div>`;
  // 漢検（12/29 本人「漢検⇒イーリンに追加して」）。記録 elim-kentei-v1 は回数を読むだけ。ノルマには入れていない
  const ku=arr(yomu('elim-kentei-v1').users)[0],kn=Math.floor(arr(ku&&ku.log&&ku.log[today()]).length/SET),ken=`<button data-a="soto" data-k="ke"><b>${R('{漢検|かんけん}')}</b><span class="kai${kn?' on':''}"><small>${R('{今日|きょう}')}</small><strong>${kn}</strong>${R('{回|かい}')}</span></button>`;
  // ゲーム：Catch Me（12/28 本人「独立して。場所は、ゲームというくくりで哲学の下」）。記録 elim-catch-v1 は回数を読むだけ。ノルマには入れていない
  // 反対言葉（12/30 本人「イーリンは、ゲームのところ」）。記録 elim-hantai-v1 は回数を読むだけ
  const ha=+(yomu('elim-hantai-v1').hi||{})[today()]||0;
  // 漢字の神経衰弱（2027/1/2 本人「漢字、英語でつくって、それぞれのアプリにたして」）。記録 elim-shinkei-v1 は回数を読むだけ。ノルマには入れていない
  const sh=+(yomu('elim-shinkei-v1').hi||{})[today()]||0;
  const cm=+(yomu('elim-catch-v1').hi||{})[today()]||0,game=`<section class="kumi" style="${iro('#67467F')}"><h2>ゲーム</h2><div><button data-a="soto" data-k="cm"><b lang="en">Catch me if you can</b><span class="kai${cm?' on':''}"><small>${R('{今日|きょう}')}</small><strong>${cm}</strong>${R('{回|かい}')}</span></button><button data-a="soto" data-k="ha"><b>${R('{反対|はんたい}{言葉|ことば}')}</b><span class="kai${ha?' on':''}"><small>${R('{今日|きょう}')}</small><strong>${ha}</strong>${R('{回|かい}')}</span></button><button data-a="soto" data-k="sh"><b>${R('{神経衰弱|しんけいすいじゃく}')}</b><span class="kai${sh?' on':''}"><small>${R('{今日|きょう}')}</small><strong>${sh}</strong>${R('{回|かい}')}</span></button>${/* 12/30 本人「哲学、ディベートはゲームに入れる」 */[[0,'{哲学|てつがく}'],[1,'ディベートの {理論|りろん}']].map(([k,na])=>{const m=mitaN(k);return `<button data-a="tetsuk" data-k="${k}"><b>${R(na)}</b><span class="kai${m?' on':''}"><small>${R('{今日|きょう}')}</small><strong>${m}</strong>${R('{回|かい}')}</span></button>`}).join('')}</div></section>`;
  show(`<div class="home hyo"><div class="inner"><header><h1>イーリン</h1>${all?`<p>${R(`{今日|きょう}は ぜんぶで ${all}{回|かい}`)}</p>`:''}</header>
   ${normaH()}
   ${APPS.filter(a=>a[2].length>1).map(([t,c,l])=>`<section class="kumi" style="${iro(c)}"><h2>${R(t)}</h2><div>${l.map(([k,s])=>`<button data-a="go" data-k="${k}"><b>${R(s)}</b>${kazu(k)}</button>`).join('')}${l.some(x=>x[0]==='k')?ken:''}</div></section>`).join('')}
   ${san}${rika}${game}
   <button class="kumi dekib" data-a="deki"><b>できるように なったこと</b><span><strong>${dekiru().flip.length}</strong>こ</span></button>
   <button class="quiet" data-a="rec">${R('{記録|きろく}と{設定|せってい}')}</button></div></div>`,'home')}

/* レベルを選ぶ：英単語メモリーカード・漢字カード・読み書き */
function levels(){
  stop();P=null;if(!broken)D=load();const t=today(),l=(only==='m'?DD.mg:EN.includes(only)?DD.EL:GN).map((_,n)=>n).filter(v=>IX.lv[only+v]);
  show(`<div class="home"><div class="inner"><button class="modoru" data-a="home">← ${R('{戻|もど}る')}</button><h1 class="lt">${R(nameOf(only))}<small>${R(`{今日|きょう} ${kaiOf(D.u.log[t],only)}{回|かい}`)}</small></h1>
   ${/* 12/29 本人「問題ボタンを作って。間違えたら、また出る」：8 つのまとまりをまぜて 10 問。まちがえた言葉は 4 問あとと、次の日から また出る */only==='m'?`<button class="start mz" data-a="mz">${R('{問題|もんだい}')}</button><p class="mzs">${R('{全部|ぜんぶ}の まとまりから 10{問|もん}。まちがえた {言葉|ことば}は、また {出|で}ます。')}</p>`:''}<div class="lvs${only==='m'?' naga':''}">${l.map(v=>{const a=[...only].flatMap(g=>IX.lv[g+v]||[]),did=a.filter(x=>D.u.st[x.i]),due=did.filter(x=>D.u.st[x.i].due<=t).length;
     return `<button data-a="lv" data-k="${v}"><b>${R(lvName(v))}</b><u><i style="width:${a.length?did.length/a.length*100:0}%"></i></u><span>${did.length}／${a.length}</span><small>${due?R(`{復習|ふくしゅう} ${due}`):''}</small></button>`}).join('')}</div></div></div>`,'levels')}

/* ── 哲学 ── 話を選ぶ → 単語 → YouTube → 音読 → まとめ（問題は おまけ）。本人の決めた順（12/27「単語の次にYoutubeにして、その後、音読。まとめ」） */
/* ディベートの理論 23（12/28 本人「ワードのやつ」「イーリンのアプリ」）：ご本人の教材。番号は 101〜123、画面では D1〜D23。順は 単語 → 理論 → 賛成と反対 → 音読（問題は おまけ） */
let rr=0;const RI=n=>n>100,WN=n=>RI(n)?`D${narabi(DD.G,1).findIndex(e=>e.n===n)+1}`:`{第|だい}${n}{話|わ}`,mitaN=k=>(((D.u.log[today()]||{}).tv)||[]).filter(n=>+RI(n)===+k).length;
const EP=n=>(RI(n)?DD.G:DD.T).find(e=>e.n===n),GSTEPS=[['w','{単語|たんご}'],['s','{理論|りろん}'],['v','{賛成|さんせい}と{反対|はんたい}'],['y','{音読|おんどく}'],['q','{問題|もんだい}']],STEPS=[['w','{単語|たんご}'],['v','YouTube'],['y','{音読|おんどく}'],['s','まとめ'],['q','{問題|もんだい}']];
let st='w',yi=0;const bunOf=e=>[...e.k.map((x,n)=>[x[0],x[1],`${e.n}k${n}`]),...e.s.map((x,n)=>[x[0],x[1],`${e.n}s${n}`]),...(e.vs||[]).map((x,n)=>[x[0],x[1],`${e.n}v${n}`])];
/* 題名は English（日本語）の形（12/28 本人「無理に日本語にしないで。英語（日本語）の形式。でいい」） */
const DAIM=e=>`<span lang="en">${esc(e.en)}</span><small class="daij">${R(`（${e.ja}）`)}</small>`;
const tnow=n=>D.u.t[n]||{};
function tset(n,f){tick();save(u=>{const d=today(),L=u.log[d]=u.log[d]||{s:0,ng:[]};L.s=Math.round((L.s+spent)*10)/10;f(u.t[n]=u.t[n]||{},L)});spent=0}
/* ディベートの理論のならび：おすすめを上に（12/28 本人「順番変えたい。おすすめ：D4、D5、D6、D8、D9、D10、D22、D23」）。
   12/29 本人「D24は最初にもっていって。そのうえで、番号をふりなおす」：画面の D の番号は、このならびの上からの順（WN）。中の番号 101〜124（記録・声）は変えない */
const OSU=[124,104,105,106,108,109,110,122,123],narabi=(T,g=rr)=>g?[...OSU.map(EP),...T.filter(e=>!OSU.includes(e.n))]:T;
/* ── 59 番の直し（2027/1/1。Fable精査の報告 59 の 3 の 6・9・10・11・12・13・15）── データ（tetsu.js）と記録の形は変えない。足した記録は D.u.t[番号].jq だけ */
const TNA=n=>R(`${RI(n)?'ディベート':'{哲学|てつがく}'}　${WN(n)}`);
/* 13 つながる話：哲学の話（1〜46）→ ディベートの理論（中の番号 101〜124）。題と中身で、はっきり つながるものだけ（R10 の表から。第44話↔120、第45話↔124・105、第41話↔110、第3・8話は 外した）。理論 → 話 は musubi() が逆に引く */
const MUSUBI={2:[103],14:[101,102],28:[104],36:[106],37:[112],39:[108],40:[109,108,107,116],41:[107],42:[111]};
const musubi=n=>(RI(n)?Object.keys(MUSUBI).map(Number).filter(k=>MUSUBI[k].includes(n)):MUSUBI[n]||[]).filter(EP);
const musubiH=n=>{const l=musubi(n);return (l.length?`<div class="musubi"><p class="kind">${R('つながる {話|はなし}')}</p>${l.map(m=>`<button class="btn" data-a="musubi" data-k="${m}"><b>${TNA(m)}</b>　<span lang="en">${esc(EP(m).en)}</span><small>${R(`（${EP(m).ja}）`)}</small></button>`).join('')}</div>`:'')+mottoH(n)};
/* 6 英語の言葉の ★：その話の まとめ（短い・くわしい）に出る言葉。語のおわりを切って くらべる（大文字・小文字は区別しない）。ならび・数は変えない */
const kuki=w=>w.toLowerCase().split(/[^a-z]+/).filter(Boolean).map(t=>{const s=t.replace(/(?:ies|ied|ing|ed|es|is|s|e|y)$/,'');return t.length<5||s.length<4?t+'(?:s|es|d|ed|ing)?':s+'[a-z]*'}).join('[^a-z]+');
const deru=e=>{const t=[...e.k,...e.s].map(x=>x[0]).join(' ').toLowerCase();return e.w.map(x=>new RegExp('(?:^|[^a-z])'+kuki(x.w)+'(?![a-z])').test(t))};
/* 9 重い話の注意：はじめの段（単語）にも出す。やめてよい、と一言 */
const chuiH=e=>e.c?`<p class="chui">⚠ ${R(e.c[1])}<br>${R(`つらく なったら、とちゅうで やめて いいよ。ほかの ${RI(e.n)?'{理論|りろん}':'{話|はなし}'}を {先|さき}に しても いいよ。`)}</p>`:'';
/* 10 復習：まちがえた問題は 次の日から出す記録になっているが、その話の「問題」を開かないと出なかった。一覧の上に「復習 ○問」（出す日が来た問題があるときだけ）。話をまたいで、その分だけ出す。
   出し方・記録は ふだんと同じ C.pick・C.answer。新しい問題が まざらないよう、その種類（哲学／理論）の問題だけの索引 FIX をわたす。表紙には数を出さない（本人「最初の画面に数を出さない」） */
let fk=null;   // 復習の間だけ {g:0 哲学・1 理論, n:はじめの数, s:答えた問題}
const FK=()=>only==='p'&&lvl===null?fk:null;
const FIX=[0,1].map(g=>({DD:{p:[]},lv:IX.lv,by:Object.fromEntries(DD.p.filter(x=>+RI(x.n)===g).map(x=>[x.i,x]))}));
const fukuL=g=>{const t=today();return Object.keys(FIX[g].by).filter(i=>D.u.st[i]&&D.u.st[i].due<=t)};
const fukuH=()=>{const n=fukuL(rr).length;return n?`<button class="start mz" data-a="fuku">${R(`{復習|ふくしゅう} ${n}{問|もん}`)}</button><p class="mzs">${R('{前|まえ}に {答|こた}えた {問題|もんだい}を、もう{一度|いちど} たしかめよう。')}</p>`:''};
function fuku(){stop();if(!broken)D=load();const n=fukuL(rr).length;if(!n)return tetsu();only='p';lvl=null;fk={g:rr,n,s:new Set()};go()}
function tetsu(){
  stop();P=null;lvl=null;fk=null;JQ=null;GW=null;if(!broken)D=load();const T=rr?DD.G:DD.T;
  show(`<div class="home"><div class="inner"><button class="modoru" data-a="home">← ${R('{戻|もど}る')}</button><h1 class="lt">${R(rr?'ディベートの {理論|りろん}':'{哲学|てつがく}')}<small>${R(`{今日|きょう} ${mitaN(rr)}{回|かい}`)}</small></h1>
   <p class="hito">${R(`{興味|きょうみ}のある ${rr?'{理論|りろん}':'{話|はなし}'}から、`+'{自由|じゆう}に はじめよう。{順番|じゅんばん}どおりで なくて いいよ。')}</p><p class="mitan">${R(`${rr?'{読|よ}んだ {理論|りろん}':'{見|み}た {話|はなし}'}　<${T.filter(e=>tnow(e.n).c).length}>／${T.length}${rr?'':'{話|わ}'}`).replace('&lt;','<strong>').replace('&gt;','</strong>')}${shuH()}</p>${kyuH()}${fukuH()}${tsuzukiH()}${hajimeH()}
   ${narabi(T).map(e=>{const t=tnow(e.n),y=(t[YK(e)]||[]).length;return `${rr&&e.n===OSU[0]?'<h2 class="osu">おすすめ</h2>':rr&&e===narabi(T)[OSU.length]?`<h2 class="osu">${R('ほかの {理論|りろん}')}</h2>`:''}<button class="wa${t.c?' mi':''}" data-a="wa" data-k="${e.n}"><b>${R(WN(e.n))}</b><span><span lang="en">${esc(e.en)}</span><small>${R(`（${e.ja}）`)}</small></span><u>${t.c?`<strong>✓ ${R(`${t.c}{回|かい} ${rr?'{読|よ}んだ':'{見|み}た'}`)}</strong>`:`<i>${R('0{回|かい}')}</i>`}${y?`<small>${R(`{音読|おんどく} ${y}／${YL(e).length}`)}${y>=YL(e).length?' ✓':''}</small>`:''}${t.jq?`<small>${R('ことば ✓')}</small>`:''}${monH(e.n)}${t.gw?`<small>${R('{練習|れんしゅう} ✓')}</small>`:''}</u>${tzH(e.n)}${e.c?`<em>⚠ ${R(e.c[1])}</em>`:''}</button>`}).join('')}${kangaeH()}</div></div>`,'tetsu')}
function wa(k){if(k!==undefined){lvl=+k;st='w'}only='p';P=null;step(st==='q'?RI(lvl)?'y':'s':st)}
const tb=(k,t)=>`<button class="say" data-a="ts" data-k="${k}">${SPK}${t}</button>`;
function step(k){
  stop();tkSet(k);if(k==='q')return go();P=null;if(!broken)D=load();st=k;const e=EP(lvl),B=bunOf(e),G=RI(lvl),SS=G?GSTEPS:STEPS,i=SS.findIndex(x=>x[0]===k);let h='',f=`<div class="next"><button data-a="step" data-k="${(SS[i+1]||SS[0])[0]}">${R('つぎへ：')}${R(SS[Math.min(i+1,4)][1])}</button></div>`;
  if(k==='w'){const ho=G?[]:deru(e),tj=tnow(lvl).jq,ak=D.set.ake?' open':'',rb=R('{例文|れいぶん}');   // a10：言葉と意味だけ見せて、例文は 押すと ひらく（「全部 ひらく」は おぼえておく）。言葉の順・数は変えない
   h=`${chuiH(e)}<p class="akeb"><button class="btn" data-a="akeru">${R(D.set.ake?'{例文|れいぶん}を たたむ':'{例文|れいぶん}を {全部|ぜんぶ} ひらく')}</button><small>${R(`{英語|えいご} ${e.w.length}・{日本語|にほんご} ${e.jw.length}`)}</small></p><p class="kind">${R(G?'{英語|えいご}の {言葉|ことば}':'{動画|どうが}に {出|で}てくる {英語|えいご}')}</p>${ho.some(Boolean)?`<p class="hanrei2">${R('★＝まとめに {出|で}る {言葉|ことば}。ほかは {動画|どうが}で {聞|き}く {言葉|ことば}')}</p>`:''}${e.w.map((x,n)=>`<div class="tan"><p><span class="t" lang="en">${esc(x.w)}</span>${ho[n]?'<span class="hoshi" role="img" aria-label="まとめに 出る 言葉">★</span>':''} <small>${esc(x.ip)}　${esc(x.p)}</small></p><p>${R(x.m)}</p>${tb('w'+n,'単語')}<details class="rb"${ak}><summary>${rb}</summary><p class="e" lang="en">${esc(x.d)}</p><p lang="en">${esc(x.e)}</p><p>${R(x.j)}</p>${tb('e'+n,'文')}</details>${x.at?`<small>${R(`{動画|どうが}の ${x.at}`)}</small>`:''}${deaiH(e,'w',x)}</div>`).join('')}
   <p class="kind" style="margin-top:26px">${R('{日本語|にほんご}の {言葉|ことば}')}</p>${e.jw.map((x,n)=>`<div class="tan"><p><span class="t">${esc(x.w)}</span>（${esc(x.y)}）　<span lang="en">${esc(x.m)}</span></p><p>${R(x.dj)}</p>${tb('J'+n,'ことば')}<details class="rb"${ak}><summary>${rb}</summary><p>${R(x.e)}</p><p class="e" lang="en">${esc(x.j)}</p>${tb('j'+n,'文')}</details>${deaiH(e,'j',x)}</div>`).join('')}<p class="jqb"><button class="btn" data-a="jq">${R('{日本語|にほんご}の ことば クイズ')}</button><small>${R(tj?`✓ {前|まえ}は ${e.jw.length}{問|もん}{中|ちゅう} ${tj[1]}{問|もん} できた`:'おまけ。しなくても {進|すす}めるよ')}</small></p>`}
  const gl=(a,o)=>a.map((x,n)=>`${(x[2]||[]).map(([d,en,ja])=>`<h${d+1} class="dh">${R(ja)}<small lang="en">${esc(en)}</small></h${d+1}>`).join('')}<div class="bun"><p lang="en">${esc(x[0])}</p><p>${R(x[1])}</p>${tb('b'+(n+o),'英語')}${tb('B'+(n+o),'日本語')}</div>`).join('');
  if(G&&k==='s')h=gl(e.s,0)+`<p class="hanrei2 kugi">${R('ここまでを 1{日|にち}めに しても いいよ。つづき（{賛成|さんせい}と{反対|はんたい}・{音読|おんどく}・{問題|もんだい}）は、あしたでも だいじょうぶ。')}</p>`;
  if(G&&k==='v'){const t=tnow(lvl);h=`<p>${R('{賛成|さんせい}と{反対|はんたい}の {両方|りょうほう}を {読|よ}んで、{自分|じぶん}なら どう {言|い}うか {考|かんが}えよう。{例|れい}は 2026{年|ねん}12{月|がつ}の ものです。')}</p>${e.vs.length>20?glO(e.vs,e.s.length,tb):gl(e.vs,e.s.length)}${e.note?`<h2 class="dh">おぎない<small lang="en">Notes</small></h2>${e.note.map(x=>`<div class="bun"><p>${R(x[1])}</p><p lang="en">${esc(x[0])}</p></div>`).join('')}`:''}<p class="siryo">${R('{資料|しりょう}')}：${e.ref.map(x=>`<a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a>`).join('、')}</p>${gwB()}${musubiH(lvl)}`;
    f=`<div class="next"><button data-a="mita">${R(t.c?'もう{一度|いちど} {読|よ}んだ':'{読|よ}みおわった')}</button></div>`}
  if(!G&&k==='s'){const l=(a,o)=>a.map((x,n)=>`<div class="bun"><p lang="en">${esc(x[0])}</p><p>${R(x[1])}</p>${tb('b'+(n+o),'英語')}${tb('B'+(n+o),'日本語')}</div>`).join('');h=`<p class="hanrei2 onaji">${R('{音読|おんどく}と {同|おな}じ {文|ぶん}です。{目|め}で {読|よ}みなおして、{問題|もんだい}へ。')}</p><p class="kind">${R('{短|みじか}い まとめ')}</p>${l(e.k,0)}<p class="kind" style="margin-top:26px">くわしい まとめ</p>${l(e.s,3)}${musubiH(lvl)}`;f=`<div class="next two"><button data-a="step" data-k="q">${R('{問題|もんだい}')}</button><button data-a="tetsu">${R('{次|つぎ}の {話|はなし}を {選|えら}ぶ')}</button></div>`}
  if(k==='y'){const o=tnow(lvl)[YK(e)]||[];if(!step.keep){yi=YL(e).findIndex((_,n)=>!o.includes(n));if(yi<0)yi=0}step.keep=false;const x=B[yi];h=e.y?yomuH(e,o):`<div class="yomu"><p class="kind">${R('{声|こえ}に {出|だ}して {読|よ}もう')}　${yi+1}／${B.length}　${atoY(B.length,0)}${o.includes(yi)?R('✓ {読|よ}めた'):''}</p><p lang="en">${esc(x[0])}</p>${tb('b'+yi,'英語')}<p class="nj">${R(x[1])}</p>${tb('B'+yi,'日本語')}</div>`;
    f=`<div class="next two"><button data-a="yomeru" data-k="-1" ${yi?'':'disabled style="visibility:hidden"'}>${R('{前|まえ}')}</button><button data-a="yomeru" data-k="1">${R('{読|よ}めた')}</button></div>`}
  if(!G&&k==='v'){const t=tnow(lvl);h=`<div style="text-align:center"><p>${R('{単語|たんご}が {分|わ}かったら、{動画|どうが}を {見|み}よう。')}</p>${chuiH(e)}${sagasuH(e)}<a class="yt" href="https://www.youtube.com/watch?v=${esc(e.v)}" target="_blank" rel="noopener">▶ YouTube で {MIRU}</a><p><small>Crash Course Philosophy ${e.n}<br>${esc(e.en)}</small></p><p>${t.c?R(`✓ {見|み}た（${t.c}{回|かい}）`):''}</p></div>`.replace('{MIRU}',R('{見|み}る'));
    f=`<div class="next"><button data-a="mita">${R(t.c?'もう{一度|いちど} {見|み}た':'{動画|どうが}を {見|み}た')}</button></div>`}
  show(`<main><button class="btn" style="margin:0 0 10px" data-a="tetsu">← ${R('{戻|もど}る')}</button><p class="kind">${R(`${rr?'ディベート':'{哲学|てつがく}'}　${WN(lvl)}`)}</p><h1 class="th">${DAIM(e)}</h1><div class="steps" style="margin-top:12px">${SS.map(([a,b])=>`<button data-a="step" data-k="${a}" ${a===k?'aria-current="step"':''}>${R(b)}</button>`).join('')}</div>${h}</main>${f}`,'wa');}
function tsay(k,btn){if(k[0]==='m')return msay(+k[1],btn);const e=EP(lvl),n=+k.slice(1),B=bunOf(e),c=k[0];
  return c==='b'?say({f:B[n][2],t:B[n][0]},['f'],btn):c==='B'?say({t:B[n][1]},['ja'],btn):c==='w'?say({f:`${e.n}w${n}`,t:e.w[n].w},['f'],btn):c==='e'?say({f:`${e.n}e${n}`,t:e.w[n].e},['f'],btn):say({t:c==='J'?e.jw[n].y:e.jw[n].e},['ja'],btn)}
/* 音読（ディベートの理論）：1 文ずつでなく、意味のまとまり 3 つ（12/28 本人「こんなに長くなくていい。意味の分かるまとまりにして。読んで理解する練習なので」）。e.y＝[見出し, 英語, 文の番号]、読めたしるしは t.y（t.o は動画の 1 文ずつ） */
const YL=e=>e.y||bunOf(e),YK=e=>e.y?'y':'o';
/* 59 番の 15（2027/1/1）：まとまりの中で 小見出し（2 段めより下）が変わる所に、その見出しを小さく出す（D1 の 1 つめ：Harm Principle の 2 文と Paternalism の 2 文）。文は変えない。見出しは 理論の画面と同じ（e.s・e.vs の 3 つめ） */
const midaOf=e=>{const m=[];for(const a of [e.k,e.s,e.vs||[]]){let h=null;for(const x of a){if(x[2]&&x[2].length)h=x[2][x[2].length-1];m.push(h)}}return m};
function yomuH(e,o){const [ja,en,l]=e.y[yi],B=bunOf(e),M=midaOf(e),hs=l.map(i=>M[i]&&M[i][0]>1?M[i]:null),kiri=new Set(hs).size>1,p=n=>l.map((i,j)=>(kiri&&hs[j]&&hs[j]!==hs[j-1]?`<b class="kire">${n?R(hs[j][2]):esc(hs[j][1])}</b>`:'')+`<span>${n?R(B[i][1]):esc(B[i][0])}</span>`);
  return `<div class="yomu mato"><p class="kind">${R('{声|こえ}に {出|だ}して {読|よ}もう')}　${yi+1}／${e.y.length}　${atoY(e.y.length,1)}${o.includes(yi)?R('✓ {読|よ}めた'):''}</p><h2 class="dh">${R(ja)}<small lang="en">${esc(en)}</small></h2><p lang="en">${p(0).join(' ')}</p>${tb('m0','英語')}<p class="nj">${p(1).join('')}</p>${tb('m1','日本語')}</div>`}
/* まとまりを続けて読む。もう一度おすと止まる */
async function msay(j,btn){if(btn.dataset.on){stop();btn.dataset.on='';return}const e=EP(lvl),B=bunOf(e);document.querySelectorAll('.mato .say').forEach(b=>b.dataset.on='');btn.dataset.on='1';
  for(const i of e.y[yi][2]){const p=j?say({t:B[i][1]},['ja'],btn):say({f:B[i][2],t:B[i][0]},['f'],btn),my=seq;await p;if(my!==seq||!btn.isConnected)return}
  btn.dataset.on=''}
function yomeru(d){if(Date.now()<lockT)return;const N=YL(EP(lvl)).length;if(d<0){yi=Math.max(0,yi-1);step.keep=true;return step('y')}
  {const k=YK(EP(lvl));tset(lvl,t=>{t[k]=t[k]||[];if(!t[k].includes(yi))t[k].push(yi)})}if(yi===N-1){yi=0;return step(RI(lvl)?'q':'s')}yi++;step.keep=true;step('y')}
function mita(){if(Date.now()<lockT)return;stop();tset(lvl,(t,L)=>{t.c=(t.c||0)+1;t.d=today();t.o=[];t.y=[];(L.tv=L.tv||[]).push(lvl)});hadd('p:'+lvl,'v',true,0);tkSet('y');
  show(`<main class="rest"><p class="kind">${R(`${rr?'ディベート':'{哲学|てつがく}'}　${WN(lvl)}`)}</p><h2>${DAIM(EP(lvl))}</h2><p class="kaime">${R(`{今日|きょう}`)} <strong>${mitaN(+RI(lvl))}</strong>${R(RI(lvl)?'つめ':'{話|わ}め')}</p>${nokoriH()}<button class="start" data-a="step" data-k="y">${R('つぎへ：{音読|おんどく}')}</button><button class="quiet" data-a="tetsu">${R(RI(lvl)?'{次|つぎ}の {理論|りろん}を {選|えら}ぶ':'{次|つぎ}の {話|はなし}を {選|えら}ぶ')}</button><button class="quiet" data-a="home">おわる</button></main>`,'wa')}

/* 59 番の 12（2027/1/1）日本語の ことば クイズ：その話の 日本語の言葉（8 つ）。言葉 → やさしい説明（dj）の 4 択。ほかの 3 つは 同じ話の言葉から、足りなければ となりの話から
   （同じ漢字が入る言葉・説明の中に その言葉が出るもの・英語の意味が重なるものは ならべない）。おまけ：しなくても進める。
   記録は D.u.t[番号].jq＝[日, できた数] だけ（一覧の「ことば ✓」）。復習の記録（st）・1 問ずつの記録・毎日の最低限には入れない */
let JQ=null;
const kanjiOf=s=>s.match(/[㐀-鿿]/g)||[],eigoOf=s=>s.toLowerCase().split(/[,;]/).map(t=>t.trim()).filter(Boolean);
const niru=(x,y)=>y.w.includes(x.w)||x.w.includes(y.w)||y.dj===x.dj||kanjiOf(x.w).some(c=>y.w.includes(c))||C.plain(y.dj).includes(x.w)||C.plain(x.dj).includes(y.w)||eigoOf(x.m).some(t=>eigoOf(y.m).includes(t));
function jqO(e,x){const T=RI(e.n)?DD.G:DD.T,i=T.indexOf(e),out=[],add=l=>{for(const y of C.shuf(l)){if(out.length>2)return;if(!niru(x,y)&&!out.some(z=>niru(z,y)))out.push(y)}};
  add(e.jw);for(const d of [1,2,3])add([T[i-d],T[i+d]].filter(Boolean).flatMap(u=>u.jw));return C.shuf([x,...out].map(y=>[+(y!==x),y.dj]))}
const jqW=x=>/[㐀-鿿]/.test(x.w)&&!/[|{}]/.test(x.w+x.y)?R(`{${x.w}|${x.y}}`):esc(x.w);
const jqS=()=>`<div class="strip"><div class="bar"><button data-a="${JQ.b}">やめる</button><span>${R(`${WN(lvl)}　{言葉|ことば} ${Math.min(JQ.l.length,JQ.k+1)}／${JQ.l.length}`)}</span></div>${road(Math.round(JQ.k/JQ.l.length*10))}</div>`;
function jq(k){stop();P=null;const e=EP(lvl);if(!e||!e.jw.length)return;JQ={b:k==='e'?'tetsu':'wa',l:C.shuf(e.jw.map((_,n)=>n)),k:0,ok:0,ng:[],o:null,ans:null};jqD()}
function jqD(){const e=EP(lvl),n=JQ.l[JQ.k],x=e.jw[n];JQ.o=jqO(e,x);JQ.ans=null;
  show(jqS()+`<main class="jq"><p class="kind">${R('この{言葉|ことば}の{意味|いみ}は？')}</p><p class="q word mk">${jqW(x)}</p><p class="koe">${tb('J'+n,'ことば')}</p>
   <div class="opts">${JQ.o.map((o,i)=>`<button data-a="jans" data-k="${i}"><b>${i+1}</b><span>${R(o[1])}</span></button>`).join('')}</div>
   <div id="res"><button class="dk wk" data-a="jans" data-k="-1">わからない</button></div></main>`,'wa')}
function jans(k){if(!JQ||JQ.ans!==null||k>=JQ.o.length||Date.now()<lockT)return;stop();const e=EP(lvl),n=JQ.l[JQ.k],x=e.jw[n],ok=k>=0&&JQ.o[k][0]===0;JQ.ans=k;if(ok)JQ.ok++;else JQ.ng.push(n);
  document.querySelectorAll('.opts button').forEach((b,i)=>{b.disabled=true;const m=JQ.o[i][0]===0?'o':i===k?'x':'';if(m){b.className=m;b.firstChild.textContent=m==='o'?'○':'×'}});
  $('#res').innerHTML=`<p class="fb ${ok?'ok':'ng'}" role="status">${R(ok?'{正解|せいかい}':'{答|こた}えは これ')}</p><div class="ex">${tb('J'+n,'ことば')}${tb('j'+n,'文')}<p><b>${esc(x.w)}</b>（${esc(x.y)}）　<span lang="en">${esc(x.m)}</span></p><p>${R(x.e)}</p><p class="e" lang="en">${esc(x.j)}</p></div>`;
  document.querySelector('main').insertAdjacentHTML('afterend',`<div class="next"><button data-a="jnext">つぎへ</button></div>`);lockT=Date.now()+400;keys();
  const r=$('#res').getBoundingClientRect();if(r.top>innerHeight-230)scrollTo({top:scrollY+r.top-innerHeight*.35,behavior:'smooth'})}
function jnext(){if(!JQ||JQ.ans===null||Date.now()<lockT)return;stop();JQ.k++;if(JQ.k<JQ.l.length)return jqD();
  const e=EP(lvl),n=JQ.l.length,ok=JQ.ok,b=JQ.b;tset(lvl,t=>{t.jq=[today(),ok]});
  show(jqS()+`<main class="rest"><p class="kind">${TNA(lvl)}　${R('{日本語|にほんご}の {言葉|ことば}')}</p><h2>${R(`${n}{問|もん}{中|ちゅう} ${ok}{問|もん} できた。`)}</h2>
   ${JQ.ng.length?`<div class="jqm"><p class="kind">${R('もう{一度|いちど} {見|み}て おこう')}</p>${JQ.ng.map(i=>{const x=e.jw[i];return `<div class="tan"><p><span class="t">${esc(x.w)}</span>（${esc(x.y)}）　<span lang="en">${esc(x.m)}</span></p><p>${R(x.dj)}</p></div>`}).join('')}</div>`:''}
   <button class="start" data-a="${b}">${R(b==='wa'?'{戻|もど}る':'{一覧|いちらん}へ {戻|もど}る')}</button><button class="quiet" data-a="jq" data-k="${b==='wa'?'':'e'}">${R('もう{一度|いちど}')}</button></main>`,'wa');JQ.ans=0}

/* ── 59 番の残り（2027/1/1 本人「残りも全部直す」。R9 の a5〜a11・b3〜b11、R1〜R8・R10 の「ゲーム設計」「順番・量」のうち、今あるデータだけで作れるもの）──
   くわしくは Fable精査の報告/検査の道具/59_対話10回/残り_画面.md。データ（tetsu.js）・問題の id・記録の形は変えない。足した記録は、どれも なくてもよいもの：
   D.u.t[番号].gw＝[日, できた数, 問題の数]（ディベートの練習）／D.u.t[番号].ik＝[日, 0・1・2, 1 行]（きみは どっち？）／D.u.tk＝{0・1:[番号, 段, 日]}（つづきから）／D.u.kq＝いちばん上まで行った級／D.set.ake＝例文を ひらいたままにするか
   どれも おまけ：しなくても進める。表紙には何も出さない。毎日の最低限・先生の表には入れない */
/* a5 問題の右上：もう一度（出し直し）と、話の中の復習は「あと ○問」。一覧の「復習」ボタンからの復習は 前のまま「復習 1／2」 */
const pMine=i=>!!BY[i]&&BY[i].g==='p'&&(lvl===null?!!(fk&&FIX[fk.g].by[i]):BY[i].n===lvl);
const rqN=()=>D.u.rq.filter(r=>pMine(r.i)).length,dueN=()=>{const t=today();return Object.keys(D.u.st).filter(i=>pMine(i)&&D.u.st[i].due<=t&&!D.u.rq.some(r=>r.i===i)).length};
const motoT=()=>{if(!P||only!=='p')return '';const a=P.m==='again',v=P.m==='rev'&&lvl!==null;if(!a&&!v)return '';const n=a?rqN():dueN(),h=(lvl!==null?WN(lvl)+'　':'')+(a?'もう{一度|いちど}':'{復習|ふくしゅう}');return n?`${h}　あと ${n}{問|もん}`:`${h}　おわり`};
/* a6・b3 一覧のしるしと、級と段：★＝その話・理論の問題が 5 問とも「できる」（さいごの答えが正解）。級は ★ の数で 10級 → 1級 → 初段 → 3段（字だけ。絵・作品の名前は使わない）。
   まちがえて ★ が へっても、級は下げない（D.u.kq に いちばん上を残す） */
const qst=n=>IX.lv['p'+n]||[],dekiN=n=>qst(n).filter(x=>(D.u.st[x.i]||{}).b>0).length,hoshi=n=>qst(n).length>0&&dekiN(n)===qst(n).length;
const monH=n=>qst(n).some(x=>D.u.st[x.i])?`<small>${R(`{問題|もんだい} ${hoshi(n)?'★':`${dekiN(n)}／${qst(n).length}`}`)}</small>`:'';
const KYU=[1,2,4,6,9,12,16,20,25,30,40,55,70],KYUN=r=>r<=10?`${11-r}{級|きゅう}`:r===11?'{初段|しょだん}':`${r-10}{段|だん}`;
const hoshiN=()=>DD.T.concat(DD.G).filter(e=>hoshi(e.n)).length,kyuOf=n=>KYU.filter(k=>n>=k).length,kyuNow=()=>Math.max(kyuOf(hoshiN()),Math.min(KYU.length,+D.u.kq||0));
function kyuH(){const n=hoshiN(),r=kyuNow(),nx=KYU[r];
  return `<p class="kyu">${r?`<b>${R(KYUN(r))}</b>　`:''}★ <strong>${n}</strong>${nx?`<small>${R(`あと ${Math.max(1,nx-n)}こで ${KYUN(r+1)}`)}</small>`:''}${n<3?`<small class="setsu">${R('★＝{問題|もんだい}が 5{問|もん}とも できた {話|はなし}・{理論|りろん}')}</small>`:''}</p>`}
function kyuUp(){const r=kyuOf(hoshiN());if(r<=(+D.u.kq||0))return '';save(u=>{u.kq=r});return `<p class="tsuita">${R(`★が ${hoshiN()}こに なった。${KYUN(r)}に {上|あ}がった。`)}</p>`}
/* b8 今週 ○話：月曜からの、見た話（読んだ理論）の数。休んでも責めない（つづいた日数は出さない） */
const shuN=g=>{const t=today(),w=(new Date(t+'T12:00').getDay()+6)%7,s=new Set();for(let i=0;i<=w;i++)for(const n of (D.u.log[C.addDays(t,-i)]||{}).tv||[])if(+RI(n)===g)s.add(n);return s.size};
const shuH=()=>{const n=shuN(rr);return n?`<small class="shu">${R(`{今週|こんしゅう} ${n}${rr?'つ':'{話|わ}'}`)}</small>`:''};
/* b7 つづきから：さいごに開いた話と段。1 話は 30 分ほどなので、2 日に分けても迷わないように。問題の終わりまで行ったら消す */
const tkSet=k=>{if(lvl!==null&&EP(lvl))save(u=>{if(!u.tk||typeof u.tk!=='object'||Array.isArray(u.tk))u.tk={};u.tk[+RI(lvl)]=[lvl,k,today()]})};
const tkDel=()=>{const g=+RI(lvl);if(D.u.tk&&D.u.tk[g]&&D.u.tk[g][0]===lvl)save(u=>{if(u.tk)delete u.tk[g]})};
const tkOf=()=>{const z=D.u.tk&&D.u.tk[rr],e=Array.isArray(z)&&EP(z[0]),S=e&&(RI(e.n)?GSTEPS:STEPS).find(x=>x[0]===z[1]);return S&&+RI(e.n)===rr&&z[1]!=='w'?[e,S]:null};
const tsuzukiH=()=>{const z=tkOf();return z?`<p class="tsu"><button class="btn" data-a="tsuzuki">${R(`つづきから：${WN(z[0].n)}　${z[1][1]}`)}</button></p>`:''};
function tsuzuki(){const z=tkOf();if(!z)return;lvl=z[0].n;only='p';st=z[1][0];step(st)}
/* R10 の 6「はじめの 10」：入口の道。哲学と理論が まざるので、行き先に「哲学／ディベート」を書く。一覧の ならび・おすすめは 変えない。見た（読んだ）ものに ✓、つぎの 1 つを 上に出す */
const HAJIME=[101,1,4,124,40,107,44,106,36,19];
const hajiB=(n,c)=>`<button class="btn${c||''}" data-a="musubi" data-k="${n}">${tnow(n).c?'✓ ':''}<b>${TNA(n)}</b>　<span lang="en">${esc(EP(n).en)}</span><small>${R(`（${EP(n).ja}）`)}</small></button>`;
function hajimeH(){const l=HAJIME.filter(EP),d=l.filter(n=>tnow(n).c).length,nx=l.find(n=>!tnow(n).c);if(!l.length)return '';
  return `<div class="haji"><p class="kind">${R(`はじめの 10（まよったら、この {順|じゅん}に）　${d}／${l.length}${nx?'':' ✓'}`)}</p>${nx?`<p class="kind hsub">${R('つぎの おすすめ')}</p>${hajiB(nx,' hnx')}`:''}<details><summary>${R('10この {順|じゅん}を {見|み}る')}</summary><ol>${l.map(n=>`<li>${hajiB(n)}</li>`).join('')}</ol></details></div>`}
/* R10 の 4：D1・D2・D3 は 同じ話の つづき。一覧に小さく書き、つながる話の下から行き来できる */
const TSUZUKI={104:[124,'Harm Principle を くわしく'],105:[124,'Paternalism を くわしく']};
const tzH=n=>TSUZUKI[n]&&EP(TSUZUKI[n][0])?`<em class="tz">${R(`${WN(TSUZUKI[n][0])} の つづき：${TSUZUKI[n][1]}`)}</em>`:'';
const mottoH=n=>{const l=TSUZUKI[n]?[TSUZUKI[n][0]]:Object.keys(TSUZUKI).map(Number).filter(k=>TSUZUKI[k][0]===n);return l.filter(EP).length?`<div class="musubi"><p class="kind">${R(TSUZUKI[n]?'もとの {理論|りろん}':'もっと {知|し}りたい {人|ひと}は')}</p>${l.filter(EP).map(m=>`<button class="btn" data-a="musubi" data-k="${m}"><b>${TNA(m)}</b>　<span lang="en">${esc(EP(m).en)}</span><small>${R(`（${EP(m).ja}）`)}</small></button>`).join('')}</div>`:''};
/* R5 の 24・R6 の 6・R10 の 24：2 つ以上の話に出る言葉に、小さく「第○話にも 出る」。見た話なら「前に 第○話で 見た」 */
const DEAI=(()=>{const m={};for(const e of DD.T.concat(DD.G))for(const [k,l] of [['w',e.w],['j',e.jw]])for(const x of l||[]){const i=k+String(x.w).toLowerCase();(m[i]=m[i]||[]).push(e.n)}return m})();
const deaiH=(e,k,x)=>{const l=(DEAI[k+String(x.w).toLowerCase()]||[]).filter(n=>n!==e.n),s=l.filter(n=>tnow(n).c),u=(s.length?s:l).slice(0,2).map(n=>RI(n)?'ディベート '+WN(n):WN(n)).join('・');return l.length?`<small class="deai">${R(s.length?`{前|まえ}に ${u}で {見|み}た {言葉|ことば}`:`${u}にも {出|で}る {言葉|ことば}`)}</small>`:''};
/* a11・R1 の 25：動画を見る前に、短いまとめ 3 つと、時刻のわかる言葉 3 つ（★ を先に）。今あるデータだけ */
const byo=t=>{const a=String(t).split(':').map(Number);return a.length===2&&a.every(x=>x>=0)?a[0]*60+a[1]:1e9};
function sagasuH(e){const ho=deru(e),w=e.w.map((x,n)=>[x,ho[n]]).filter(a=>a[0].at).sort((a,b)=>b[1]-a[1]).slice(0,3).sort((a,b)=>byo(a[0].at)-byo(b[0].at));if(!e.k.length)return '';
  return `<div class="sagasu"><p class="kind">${R('{見|み}る {前|まえ}に：この 3つを さがそう')}</p><ol>${e.k.map(x=>`<li>${R(x[1])}<br><small lang="en">${esc(x[0])}</small></li>`).join('')}</ol>${w.length?`<p class="kind">${R('この {言葉|ことば}が {聞|き}こえたら ○')}</p><p class="kiku">${w.map(([x])=>`<span>${esc(x.at)}　<b lang="en">${esc(x.w)}</b></span>`).join('')}</p>`:''}<p class="hanrei2">${R('{全部|ぜんぶ} {分|わ}からなくて いいよ。')}</p></div>`}
/* b9・R10 の 23：「見た」のあとに のこりを見せる。ここが 2 日に分ける切れ目（理論は「理論」の段のあと） */
const nokoriH=()=>{const SS=RI(lvl)?GSTEPS:STEPS,l=SS.slice(SS.findIndex(x=>x[0]==='v')+1);return `<p class="nokori">${R('のこり：'+l.map(x=>x[0]==='q'?x[1]+' 5{問|もん}':x[1]).join(' → '))}</p><p class="hanrei2">${R('ここで やめて、つづきは あしたでも いいよ。{一覧|いちらん}の「つづきから」で {戻|もど}れます。')}</p>`};
const atoY=(N,g)=>yi<N-1?R(`（あと ${N-1-yi}${g?'つ':'{文|ぶん}'}）`)+'　':'';
/* ディベートの練習（R7 の 24・R8 の 25・R9 の b6）：今ある「賛成と反対」の文だけで作る。①どっちの 側？（例の 2 つの立場の理由を、1 文ずつ どちらの側か）②この批判への答えは どれ？（批判 n ↔ 答え n）。
   作れる形のときだけ出す：①は「批判 1」より前に 2 段めの見出しが ちょうど 2 つ、②は「批判 n」「答え n」の見出しが 2 組以上。D1（124）は形がちがうので、文の番号で決める（GAWA：[側A のはじめ, 側B のはじめ, おわり, 見出しの段]）。
   日本語と英語の文の数が合わないときは、分けずに 1 まいにする */
let GW=null;
const hOf=x=>x[2]&&x[2].length?x[2][x[2].length-1]:null,hP=h=>h?C.plain(h[2]):'';
const bunJ=s=>s.match(/[^。？！]+[。？！]+[」）]*/g)||[s],bunE=s=>(s.match(/[^.?!]+[.?!]+["”’)]*\s*/g)||[s]).map(t=>t.trim());
const GAWA={124:[[1,8,16,2],[16,18,21,3],[22,24,26,2]]};
function gawaOf(e){const V=e.vs||[],out=[];let L=GAWA[e.n],rei=[];
  if(!L){const c=V.findIndex(x=>/^批判/.test(hP(hOf(x)))),z=c<0?V.length:c,s=V.map((x,i)=>i).filter(i=>i<z&&(V[i][2]||[]).some(h=>h[0]===2));L=s.length===2?[[s[0],s[1],z,2]]:[];if(s.length===2)for(let i=0;i<s[0];i++)rei.push([V[i][0],V[i][1]])}
  for(const [a,b,z,d] of L){if(!(a<b&&b<z&&z<=V.length))continue;const h=[a,b].map(i=>(V[i][2]||[]).find(x=>x[0]===d));if(!h[0]||!h[1])continue;
    const cut=(s,t,sd)=>{const ix=[];for(let i=s;i<t;i++)ix.push(i);const deep=i=>(V[i][2]||[]).some(x=>x[0]>d);let gs;
      if(ix.some(deep)){gs=[];for(const i of ix){if(i===s||deep(i))gs.push([]);gs[gs.length-1].push([V[i][0],V[i][1]])}}
      else if(ix.length>1)gs=ix.map(i=>[[V[i][0],V[i][1]]]);
      else{const en=bunE(V[s][0]),ja=bunJ(V[s][1]);gs=en.length===ja.length&&ja.length>1?ja.map((j,k)=>[[en[k],j]]):[[[V[s][0],V[s][1]]]]}
      return gs.map(l=>({sd,l}))};
    out.push({h,rei,c:[...cut(a,b,0),...cut(b,z,1)]})}
  return out}
function hihanOf(e){const m={};let cur=null;for(const x of e.vs||[]){const h=hOf(x);if(h){const r=/^(批判|答え)\s*(\d+)$/.exec(hP(h));cur=r?[m[r[2]]=m[r[2]]||{},r[1]==='批判'?'h':'k']:null}if(cur)(cur[0][cur[1]]=cur[0][cur[1]]||[]).push([x[0],x[1]])}
  return Object.values(m).filter(p=>p.h&&p.k)}
function gwQ(e){const G=gawaOf(e).filter(g=>g.c.length>1),H=hihanOf(e);let a=C.shuf(G.flatMap(g=>g.c.map(c=>({t:0,g,c})))).slice(0,8).sort((x,y)=>G.indexOf(x.g)-G.indexOf(y.g));
  if(H.length>1)a=a.concat(C.shuf(H).map(p=>({t:1,p,H})));return a}
const gwOk=n=>{const e=EP(n);return !!e&&RI(n)&&gwQ(e).length>1};
const gwB=()=>{if(!gwOk(lvl))return '';const t=tnow(lvl).gw;return `<p class="jqb"><button class="btn" data-a="gw">${R('ディベートの {練習|れんしゅう}')}</button><small>${R(t?`✓ {前|まえ}は ${t[2]||''}{問|もん}{中|ちゅう} ${t[1]}{問|もん} できた`:'おまけ。どっちの {側|がわ}？・{批判|ひはん}と {答|こた}え。しなくても {進|すす}めるよ')}</small></p>`};
const ejH=l=>l.map(([en,ja])=>`<p class="q">${R(ja)}</p><p class="e" lang="en">${esc(en)}</p>`).join('');
const gwS=()=>`<div class="strip"><div class="bar"><button data-a="${GW.b}">やめる</button><span>${R(`${WN(lvl)}　{練習|れんしゅう} ${Math.min(GW.qs.length,GW.k+1)}／${GW.qs.length}`)}</span></div>${road(Math.round(GW.k/GW.qs.length*10))}</div>`;
function gw(k){stop();P=null;JQ=null;const e=EP(lvl),qs=e&&RI(lvl)?gwQ(e):[];if(qs.length<2)return;GW={b:k==='e'?'tetsu':'wa',qs,k:0,ok:0,ng:[],o:null,ans:null};gwD()}
function gwD(){const q=GW.qs[GW.k];GW.ans=null;GW.o=q.t?C.shuf(q.H.map(p=>[+(p!==q.p),p.k])):[0,1].map(i=>[+(i!==q.c.sd),q.g.h[i]]);
  show(gwS()+`<main class="jq gw"><p class="kind">${R(q.t?'この {批判|ひはん}への {答|こた}えは どれ？':'どっちの {側|がわ}の {考|かんが}え？')}</p>
   ${!q.t&&q.g.rei.length?`<details class="rei"><summary>${R('{例|れい}を {見|み}る')}</summary>${q.g.rei.map(([en,ja])=>`<p>${R(ja)}</p><p class="e" lang="en">${esc(en)}</p>`).join('')}</details>`:''}
   <div class="gwq">${ejH(q.t?q.p.h:q.c.l)}</div>
   <div class="opts">${GW.o.map((o,i)=>`<button data-a="gans" data-k="${i}"><b>${i+1}</b><span>${q.t?o[1].map(([en,ja])=>`${R(ja)}<br><small lang="en">${esc(en)}</small>`).join('<br>'):`${R(o[1][2])}<br><small lang="en">${esc(o[1][1])}</small>`}</span></button>`).join('')}</div>
   <div id="res"><button class="dk wk" data-a="gans" data-k="-1">わからない</button></div></main>`,'wa')}
function gans(k){if(!GW||GW.ans!==null||k>=GW.o.length||Date.now()<lockT)return;stop();const q=GW.qs[GW.k],ok=k>=0&&GW.o[k][0]===0;GW.ans=k;if(ok)GW.ok++;else GW.ng.push(q);
  document.querySelectorAll('.opts button').forEach((b,i)=>{b.disabled=true;const m=GW.o[i][0]===0?'o':i===k?'x':'';if(m){b.className=m;b.firstChild.textContent=m==='o'?'○':'×'}});
  $('#res').innerHTML=`<p class="fb ${ok?'ok':'ng'}" role="status">${R(ok?'{正解|せいかい}':'{答|こた}えは これ')}</p>`;
  document.querySelector('main').insertAdjacentHTML('afterend',`<div class="next"><button data-a="gnext">つぎへ</button></div>`);lockT=Date.now()+400;keys();
  const r=$('#res').getBoundingClientRect();if(r.top>innerHeight-230)scrollTo({top:scrollY+r.top-innerHeight*.35,behavior:'smooth'})}
function gnext(){if(!GW||GW.ans===null||Date.now()<lockT)return;stop();GW.k++;if(GW.k<GW.qs.length)return gwD();
  const n=GW.qs.length,ok=GW.ok,b=GW.b;tset(lvl,t=>{t.gw=[today(),ok,n]});
  show(gwS()+`<main class="rest"><p class="kind">${TNA(lvl)}　${R('ディベートの {練習|れんしゅう}')}</p><h2>${R(`${n}{問|もん}{中|ちゅう} ${ok}{問|もん} できた。`)}</h2>
   ${GW.ng.length?`<div class="jqm"><p class="kind">${R('もう{一度|いちど} {見|み}て おこう')}</p>${GW.ng.map(q=>`<div class="tan">${(q.t?q.p.h:q.c.l).map(x=>`<p>${R(x[1])}</p>`).join('')}<p class="ya">→ ${q.t?q.p.k.map(x=>R(x[1])).join(''):R(q.g.h[q.c.sd][2])}</p></div>`).join('')}</div>`:''}
   <button class="start" data-a="${b}">${R(b==='wa'?'{戻|もど}る':'{一覧|いちらん}へ {戻|もど}る')}</button><button class="quiet" data-a="gw" data-k="${b==='wa'?'':'e'}">${R('もう{一度|いちど}')}</button>${dotchiH(lvl)}</main>`,'wa');GW.ans=0}
/* b5 きみは どっち？（理論だけ。問題・練習の終わりに）：例の 2 つの立場と「まだ 決められない」。正解・点は付けない。1 行は 書かなくてもよい。選んだものと 1 行は 一覧のいちばん下「きみの 考え」に ならぶ（b11） */
const mijika=s=>s.replace(/(?:する|な)?\{理由\|りゆう\}$/,'');
const ikL=e=>{const G=gawaOf(e),g=G[G.length-1];return g?[mijika(g.h[0][2]),mijika(g.h[1][2]),'まだ {決|き}められない']:null};
function dotchiH(n){const e=EP(n),L=e&&RI(n)?ikL(e):null;if(!L)return '';const ik=tnow(n).ik,c=Array.isArray(ik)?ik[1]:-1;
  return `<div class="dotchi" id="dotchi"><p class="kind">${R('きみは どっち？')}<small>${R('　{正解|せいかい}は ないよ')}</small></p><div class="dl">${L.map((t,i)=>`<button class="btn" data-a="ik" data-k="${i}" aria-pressed="${c===i}">${R(t)}</button>`).join('')}</div>
   ${c>=0?`<form id="ikf" class="ikf"><label for="iki">${R('{理由|りゆう}を 1{行|ぎょう}で（{書|か}かなくても いいよ）')}</label><div><input id="iki" type="text" lang="ja" maxlength="80" autocomplete="off" placeholder="なぜなら…" value="${esc(ik[2]||'')}"><button>${R('{残|のこ}す')}</button></div></form><p class="ikp" role="status">${ik[2]?R('✓ {残|のこ}した。{一覧|いちらん}の {下|した}の「きみの {考|かんが}え」で {見|み}られます。'):''}</p>`:''}</div>`}
const dotchiR=()=>{const d=$('#dotchi');if(d){d.outerHTML=dotchiH(lvl);keys()}};
function ikSet(k){if(lvl===null||Date.now()<lockT)return;tset(lvl,t=>{t.ik=[today(),k,String((t.ik||[])[2]||'')]});dotchiR()}
document.addEventListener('submit',e=>{if(e.target.id!=='ikf'||lvl===null)return;const v=$('#iki').value.trim().slice(0,80);tset(lvl,t=>{t.ik=[today(),(t.ik||[0,2])[1],v]});dotchiR()});
function kangaeH(){const l=narabi(rr?DD.G:DD.T).filter(e=>Array.isArray(tnow(e.n).ik)&&ikL(e));if(!l.length)return '';
  return `<details class="kangae"><summary>${R(`きみの {考|かんが}え（${l.length}）`)}</summary>${l.map(e=>{const ik=tnow(e.n).ik;return `<div class="tan"><p><b>${R(WN(e.n))}</b>　<span lang="en">${esc(e.en)}</span>　<small>${isDay(ik[0])?hi(ik[0]):''}</small></p><p>${R(ikL(e)[ik[1]]||'')}</p>${ik[2]?`<p class="ya">${esc(ik[2])}</p>`:''}</div>`}).join('')}</details>`}
/* a8 長い「賛成と反対」（D1 だけ：文が 20 より多いとき）：例ごとに たたむ。はじめの 1 つだけ ひらいておく。読まなくても「読みおわった」は押せる（進むのを止めない） */
function glO(a,o,tb){let h='',op=false,n1=true;a.forEach((x,n)=>{const hs=x[2]||[];if(hs.length){if(op){h+='</details>';op=false}const z=hs[hs.length-1],hd=([d,en,ja])=>`<h${d+1} class="dh">${R(ja)}<small lang="en">${esc(en)}</small></h${d+1}>`;
    h+=hs.slice(0,z[0]>1?-1:hs.length).map(hd).join('');if(z[0]>1){h+=`<details class="ori"${n1?' open':''}><summary>${hd(z)}</summary>`;op=true;n1=false}}
    h+=`<div class="bun"><p lang="en">${esc(x[0])}</p><p>${R(x[1])}</p>${tb('b'+(n+o),'英語')}${tb('B'+(n+o),'日本語')}</div>`});
  return `<p class="akeb"><button class="btn" data-a="akeru2">${R('{全部|ぜんぶ} ひらく')}</button><small>${R('{見出|みだ}しを {押|お}すと、ひらくよ。')}</small></p>`+h+(op?'</details>':'')}
function akeru2(b){const l=[...document.querySelectorAll('details.ori')],o=l.some(d=>!d.open);l.forEach(d=>d.open=o);b.innerHTML=R(o?'たたむ':'{全部|ぜんぶ} ひらく')}

/* ── 算数の言葉 ── 本人（12/28）「漢字のところに、算数の言葉を追加。まず、日本語の意味を理解させたい」「英語はできるので、英語の説明も」。まとまりを選ぶ → 意味を見る → 問題 */
const zuH=x=>x.z?DD.mz[x.z]:'',tango=(x,ks)=>`${zuH(x)}<p class="im">${F(x.m)}</p>${x.e?`<p class="re"><b>${R('{例|れい}')}</b>${F(x.e)}</p>`:''}<p class="e" lang="en"><b>${esc(x.me)}</b>${ks?'':': '+esc(x.d)}</p>`;
function imi(){stop();P=null;if(!broken)D=load();const l=IX.lv['m'+lvl];
  show(`<main class="imi"><button class="btn" style="margin:0 0 10px" data-a="levels">← ${R('{戻|もど}る')}</button><h1 class="th">${R(lvName(lvl))}</h1><p class="kind">${R('{先|さき}に {意味|いみ}を {見|み}てから、{問題|もんだい}を しよう。')}</p>
   ${l.map(x=>`<div class="tan"><p><span class="t">${R(x.wr)}</span></p>${tango(x)}<button class="say" data-a="ms" data-k="${esc(x.i)}">${SPK}${R('{言葉|ことば}と {意味|いみ}')}</button></div>`).join('')}</main><div class="next"><button data-a="go">${R('{問題|もんだい}を する')}</button></div>`,'mi')}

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
const src={mw:x=>`audio/m-${DD.m.indexOf(x)}.mp3`,cw:x=>x.own?`audio/w-${x.w}.mp3`:x.mp?DIR.a+'w/'+x.i.slice(2)+'.mp3':rina('w',x.i.slice(2)),cs:x=>x.own?`audio/s-${x.w}.mp3`:rina('s',x.x),as:x=>DIR[x.g]+x.i.slice(2)+'.mp3',kw:x=>DIR.k+kid(x)+'_w.mp3',ks:x=>DIR.k+kid(x)+'_s.mp3',f:x=>DIR.p+x.f+'.mp3',bq:x=>`audio/${x.g}-${x.i.slice(2)}.mp3`,pq:x=>`audio/p-${x.i.slice(2).replace('q-','q')}.mp3`,px:x=>`audio/p-${x.i.slice(2).replace('q-','x')}.mp3`};
/* 答えの漢字（と、同じ漢字の入るほかの言葉）は読まない */
const nuku=x=>x.s.replace(/\{([^|{}]+)\|([^|{}]+)\}/g,(m,a)=>kjs(x).some(k=>a.includes(k))?'\n':a).replace(/\[[^\]]*\]/g,'\n').split('\n');
const txt={mw:x=>[[x.r,C.plain(x.m)],'ja'],mk:x=>[[x.r],'ja'],cw:x=>[[x.w],'en'],cs:x=>[[x.e],'en'],as:x=>[[x.e.replace('___',x.o[0])],'en'],bq:x=>[x.e.split('___'),'en'],bj:x=>[nuku(x),'ja'],pq:x=>[[x.q],'en'],px:x=>[[x.o[0][0],x.x],'en'],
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
let P=null,active=0,spent=0;const PRE={c:['cw'],a:['bq'],g:['bq'],k:['bj'],y:['bj'],w:['kw','ks'],m:['mk'],p:['pq']}; // 問題の画面の 🔊。声は、押したときだけ（本人「音声を出したいときはボタンをおします」12/27）
const REST=20*60;
function go(){
  stop();if(!broken)D=load();
  if(only&&D.u.cur&&(!only.includes(D.u.cur.i[0])||lvl!==null&&!C.has(BY[D.u.cur.i],lvl)||FK()&&!(FIX[fk.g].by[D.u.cur.i]&&D.u.cur.m!=='new')))save(u=>{u.cur=null}); // ちがうアプリの、まだ答えていない問題は、しまう（あとでまた出る）
  if(!D.u.cur){let c=null;save(u=>{c=C.pick(FK()?FIX[fk.g]:IX,u,today(),Math.random,only,lvl);if(c)u.cur={i:c.i,m:c.m,o:C.shuf(C.options(IX,BY[c.i]).map((y,n)=>[n,y.t,y.w||'']))}});if(!c)return empty()}
  const c=D.u.cur,x=BY[c.i];P={i:c.i,m:c.m,x,o:c.o,ans:null};draw();if(x.g==='c'){src.cw(x);src.cs(x)}}   // 英単語の声は大きいまとまりなので、読みこみだけ先に
const tick=()=>{const s=Math.min(120,Math.max(0,(Date.now()-shownAt)/1000));shownAt=Date.now();spent+=s;active+=s}   // 1 画面 2 分まで。席をはなれた時間を数えすぎないため;
function draw(){
  const x=P.x;if(x.g==='y')return yomi();if(x.g==='w')return kaki();
  const ask={m:'この{言葉|ことば}の{意味|いみ}は？',c:'この{英語|えいご}の{意味|いみ}は？',a:'（　）に{入|はい}る{単語|たんご}は？',g:'（　）に{入|はい}る、{正|ただ}しい{形|かたち}は？',k:'{赤|あか}い{漢字|かんじ}の{読|よ}み{方|かた}は？',p:RI(x.n)?'{理論|りろん}の {文|ぶん}から {答|こた}えよう':'まとめと {動画|どうが}から {答|こた}えよう'}[x.g];   // 理論には動画がない（59 番の 11）
  const q=x.g==='m'?`<p class="q word mk">${R(x.wr)}</p>`:x.g==='c'?`<p class="q word" lang="en">${esc(x.w)}</p>`:x.g==='a'||x.g==='g'?`<p class="q en" lang="en">${esc(x.e).replace('___','<span class="gap" id="gap">&nbsp;</span>')}</p>`:x.g==='k'?`<p class="q">${kq(x)}</p>`:`<p class="q" style="margin-bottom:4px">${R(x.qj)}</p><p class="e" lang="en">${esc(x.q)}</p>`,koe=`<p class="koe">${b(PRE[x.g][0],{c:'単語',a:'英文',g:'英文',k:'文',m:'ことば',p:'英語'}[x.g])}</p>`;
  show(strip()+`<main><p class="kind">${P.m==='again'?'もう{一度|いちど}　':''}${FK()?WN(x.n)+'　':''}${ask}</p>`.replace(/\{([^|{}]+)\|([^|{}]+)\}/g,(m)=>R(m))+q+koe+
   `<div class="opts" ${x.g==='a'||x.g==='g'?'lang="en"':''}>${P.o.map((o,n)=>`<button data-a="ans" data-k="${n}"><b>${n+1}</b><span>${R(o[1])}${x.g==='p'?`<br><small lang="en">${esc(o[2])}</small>`:''}</span></button>`).join('')}</div>
   <div id="res"><button class="dk wk" data-a="ans" data-k="-1">わからない</button></div></main>`,'q');const m=document.querySelector('main');if(innerWidth>innerHeight&&innerHeight<=500&&Math.max(m.querySelector('.opts').getBoundingClientRect().bottom,$('#res').getBoundingClientRect().bottom)>innerHeight)m.classList.add('hoso')}   // 横向きのスマホで下に出る長い問題だけ、文字を小さくする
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
  hadd(P.i,P.m,ok,spent,o?C.plain(o[1]):'わからない');if(FK()&&P.m!=='again')fk.s.add(P.i);
  spent=0;
  lockT=Date.now()+400;shownAt=Date.now();result();keys()}
function b(k,t){return `<button class="say" data-a="say" data-k="${k}">${SPK}${t}</button>`}
function result(){
  const x=P.x,st=D.u.st[P.i];
  document.querySelectorAll('.opts button').forEach((e,n)=>{e.disabled=true;const o=P.o[n],m=o[0]===0?'o':n===P.ans?'x':'';if(m){e.className=m;e.firstChild.textContent=m==='o'?'○':'×'}
    if('cam'.includes(x.g)&&(m||x.g==='a'))e.lastElementChild.insertAdjacentHTML('beforeend',x.g==='c'?`<small lang="en">${esc(o[2])}</small>`:x.g==='m'?`<small>（${esc(o[2])}）</small>`:`<small>${R(x.m[o[0]])}</small>`)});
  const g=$('#gap');if(g)g.outerHTML=`<span class="hit">${esc(x.o[0])}</span>`;
  /* 文の訳は、文のすぐ下（12/28 本人「やくが離れすぎ」） */
  const yk='ag'.includes(x.g)?H(x.j):'kyw'.includes(x.g)&&x.e?`<span lang="en">${esc(x.e)}</span>`:'',qe=document.querySelector('main>.q');if(yk&&qe)qe.insertAdjacentHTML('afterend',`<p class="yaku">${yk}</p>`);
  const day=t=>{const a=t.split('-').map(Number);return `${a[1]}月${a[2]}日`};
  const nx=P.m==='again'?(P.ok?'おぼえなおした。':D.u.rq.some(r=>r.i===P.i)?'すこし あとで、また{出|で}ます。':'また あした {出|で}ます。'):P.ok?`つぎは ${day(st.due)}に たしかめます。`:'すこし あとで、もう{一度|いちど}{出|で}ます。';
  P.nx=nx;
  const ex=x.g==='m'?`${b('mw','ことばと いみ')}<p><b>${R(x.wr)}</b></p>${tango(x,1)}`:x.g==='c'?`${b('cw','単語')}${x.e?b('cs','文'):''}<p><b lang="en">${esc(x.w)}</b> <small>${esc(x.ip)}</small>　${R(x.j)}</p>${x.d?`<p class="e" lang="en">${esc(x.d)}</p>`:''}${x.e?`<p lang="en">${esc(x.e)}</p><p class="e">${R(x.ej)}</p>`:''}${x.t?`<p>${R(x.t)}</p>`:''}`
   :x.g==='a'?`${b('as','文')}<p class="e" lang="en"><b>${esc(x.w[0])}</b>: ${esc(x.d)}</p><p>${R(x.t)}</p>`
   :x.g==='g'?`${b('as','文')}<p>${R(x.w)}</p>${!P.ok&&P.ans>=0?`<p><b lang="en">${esc(P.o[P.ans][1])}</b> は：${R(x.x[P.o[P.ans][0]-1])}</p>`:''}<p>${R(x.t)}</p>`
   :'kyw'.includes(x.g)?`${b('kw','ことば')}${b('ks','文')}<p><b>${esc(x.w)}</b>（${esc(x.r)}）　${R(x.m)}</p><p class="e" lang="en">${esc(x.me)}</p><p>${R(x.cj)}</p>`   // 解説の英語訳（ce・英文法の d・算数の言葉の d）は出さない（12/28 本人「ここの訳は不要」「他の問題も同じ形式にして」）
   
   :`${b('px','英語')}<p>${R(x.xj)}</p><p class="e" lang="en">${esc(x.x)}</p>`;
  $('#res').innerHTML=`<p class="fb ${P.ok?'ok':'ng'}" role="status">${P.ok?R('{正解|せいかい}'):'cmp'.includes(x.g)?R('{答|こた}えは これ'):R('{答|こた}えは ')+esc(x.g==='y'?[x.r,...(x.ar||[])].join('・'):x.g==='w'?x.w:P.o.find(o=>o[0]===0)[1])}<small id="nx">${R(nx)}</small></p>${P.ok?`<button class="dk mo" data-a="hide">${MO[0]}</button>`:''}<div class="ex">${ex}</div>${!P.ok&&P.ans>=0?`<button class="dk" data-a="slip">${R('{押|お}しまちがえた（{取|と}り{消|け}す）')}</button>`:''}`;
  document.querySelectorAll('.maru button').forEach((e,n)=>{e.disabled=true;if(n===P.ans)e.className='on'});const yi=$('#yi');if(yi){yi.disabled=true;yi.form.lastElementChild.disabled=true;$('#ym').textContent=''}
  document.querySelector('main').insertAdjacentHTML('afterend',`<div class="next"><button data-a="next">つぎへ</button></div>`);
  const f=FK(),n=f?Math.round(fk.s.size/fk.n*10):only==='p'?waDid()*2%SET:cnt()%SET,m=f?n:n||SET;
  document.querySelectorAll('.road i').forEach((e,k)=>e.classList.toggle('d',k<m));$('.bar span').innerHTML=barTxt();
  const r=$('#res').getBoundingClientRect();if(r.top>innerHeight-230){let dy=r.top-innerHeight*.35;const y=yk&&qe?qe.getBoundingClientRect().top-10:dy;if(y<dy&&r.top-y<innerHeight-150)dy=y;scrollTo({top:scrollY+dy,behavior:'smooth'})}   // できるだけ、文と訳も画面に残す
  }
/* かんたんすぎる問題：正解したあとに押すと、もう出さない。もう一度押すと取り消し */
const MO=[R('かんたん。もう {出|だ}さない'),R('{取|と}り{消|け}す')];
function hide(e){if(!P||!P.ok||Date.now()<lockT)return;save(u=>C.hide(u,P.i));const off=!!(D.u.st[P.i]||{}).off;e.innerHTML=MO[+off];$('#nx').innerHTML=R(off?'この{問題|もんだい}は、もう {出|で}ません。':P.nx)}
/* 押しまちがい：答える前の記録にもどして、同じ問題をもう一度 */
function slip(){if(!P||!P.undo||P.ok||Date.now()<lockT)return;const z=P.undo;P.undo=null;let done=false;save((u,d)=>{if(u.n===JSON.parse(z).n+1){d.u=JSON.parse(z);done=true}});if(done){hundo(P.i);if(fk)fk.s.delete(P.i)}go()}
function next(){
  if(!P||P.ans===null||Date.now()<lockT)return;tick();const n=D.u.n;if(only!=='p'&&cnt()&&cnt()%SET===0)return owari();   // cnt() が 0 は、答えたあとに日づけが変わったとき
 
  if(active>=REST){active=0;stop();P=null;return show(strip()+`<main class="rest"><h2>${R('20{分|ぷん} {続|つづ}けました。<br>{水|みず}を{飲|の}んで、{遠|とお}くを{見|み}よう').replace('&lt;br&gt;','<br>')}</h2><p>${R('ここでやめても、{次|つぎ}は{続|つづ}きから{始|はじ}まります。')}</p><button class="start" data-a="home">${R('{休|やす}む')}</button><button class="quiet" data-a="go">${R('もう{少|すこ}し{続|つづ}ける')}</button></main>`,'q')}
  if(n%100===0){stop();P=null;return show(strip()+`<main class="rest"><h2>${n}${R('{問|もん} {解|と}きました。')}</h2><button class="start" data-a="go">${R('{進|すす}む')}</button><button class="quiet" data-a="home">${R('{今日|きょう}は ここまで')}</button></main>`,'q')}
  go()}
/* ── 記録を、先生の Google の表に送る ── 本人の決定（12/27「案1 YES」）。つないだ端末だけ。つなぐ先と合い言葉は、この端末の elearn-okuri だけに置く（公開ページ・控えには入れない）
   10 問おわり・最初の画面・ネットにつながったとき・画面を閉じるときに、まだの分だけ送る。表の側で、同じ送り番号は 1 回だけ */
const OK='elearn-okuri',okLoad=()=>{try{return JSON.parse(localStorage.getItem(OK))}catch(e){return null}},okSave=o=>{try{o?localStorage.setItem(OK,JSON.stringify(o)):localStorage.removeItem(OK)}catch(e){}};
const okUrl=u=>/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(u)||location.hostname==='localhost'&&/^http:\/\/localhost:\d+\//.test(u);
function mada(o){const l=[];for(const k of hkeys()){const m=k.slice(HK.length),a=localStorage.getItem(k).split('\n').filter(Boolean);
    if(P&&P.ans!==null&&P.undo&&!P.ok&&m===today().slice(0,7))a.pop();                 // 「押しまちがえた」で消せる間は、まだ送らない
    for(let n=o.done[m]||0;n<a.length;n++)l.push([m,n,a[n]])}return l}
let okuri=null;
async function okPost(o,r){let e='net';const body=JSON.stringify({k:o.k,n:o.n,r});try{const z=await (await fetch(o.u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body,keepalive:body.length<20000})).json();e=z.ok?'':z.e||'net'}catch(x){}return e}
/* 算数ノート・九九・暗算・理科・社会の記録も、同じ表に送る（12/28 本人「毎週月曜日に先週の成果をまとめて」）。ほかのアプリの記録は読むだけ。
   送ったしるしは elearn-okuri の so：s＝算数の記録を送った数、q・z＝送った九九・暗算の回、f＝おぼえた九九（lv 2 以上）、r・j＝理科・社会の問題ごとの日と結果。九九の「おぼえた」の日は、この画面で気づいた日 */
function sotoMada(o){
  const so=o.so||{},rows=[],n={s:0,q:[],z:[],f:{...so.f},r:{...so.r},j:{...so.j}},t=today(),add=(d,h,k,lv,q,m,res,sec,c,id,i)=>rows.push([d,h||'',k,lv,q,m,res,sec,c||'',o.id+'-'+id,i]);
  const lg=arr(yomu('elim-sansu-v1').log);let j=so.s<=lg.length?so.s:0;
  for(;j<lg.length&&rows.length<100;j++){const x=lg[j];if(!x||!isDay(x.d)||!x.m||!'srfkmn'.includes(x.m)||x.sk)continue;
    add(x.d,x.t,'算数',x.m==='m'?'前の学年':/^\d-/.test(x.id)?'小'+x.id[0]:'小5',x.q,x.m==='f'?'復習':'はじめて',x.res==='ok'?'正解':x.res==='hint'?'ヒントで正解':'まちがい','',x.res==='ok'?'':arr(x.in).join('、'),`s|${x.d}|${x.t}|${j}`,`s:${x.id}:${x.ty}`)}
  n.s=j;if(j<lg.length)return {rows,n:{...so,s:j}};
  const kai=(key,g,na)=>{const c={};for(const x of arr(yomu(key).r)){if(!x||!isDay(x.d)||!(x.n>0))continue;const b=[g,x.d,x.k,x.n,x.g,x.s].join('|'),id=b+'|'+(c[b]=(c[b]||0)+1);n[g].push(id);if(!arr(so[g]).includes(id))add(x.d,'',na,'',String(x.k),'まとめ',`${x.g}／${x.n}`,+x.s||'','',id,`${g}:${x.k}`)}};
  kai('kuku-v1','q','九九（回）');kai('anzan-v1','z','暗算（回）');
  const f=yomu('kuku-v1').f||{};for(const k in f){const on=f[k]&&f[k].lv>1?1:0;if(on===(n.f[k]||0))continue;n.f[k]=on;const [a,b]=k.split('x');add(t,'','九九','',`${a} × ${b} ＝ ${a*b}`,'おぼえた',on?'正解':'まちがい','','',`f|${k}|${t}|${on}`,'q:'+k)}
  for(const [key,g,na] of [['rika-v1','r','理科'],['shakai-v1','j','社会']]){const q=yomu(key).q||{};for(const k in q){const x=q[k],v=x&&isDay(x.d)?x.d+'|'+(x.o?1:0):'';if(!v||n[g][k]===v)continue;const [a,b]=k.split(':');add(x.d,'',na,a[0]<'7'?'小'+a[0]:'中'+(a[0]-6),`${a} の ${+b+1}問目`,n[g][k]?'復習':'はじめて',x.o?'正解':'まちがい','','',`${g}|${k}|${v}`,g+':'+k);n[g][k]=v}}
  return {rows,n}}
async function sotoOkuru(){for(let t=0;t<50;t++){const o=okLoad();if(!o)return;const {rows,n}=sotoMada(o);
    for(let k=0;k<rows.length;k+=100){const e=await okPost(o,rows.slice(k,k+100)),c=okLoad();if(!c||c.id!==o.id||c.k!==o.k)return;if(e){c.err=e;okSave(c);return}}
    const c=okLoad();if(!c||c.id!==o.id||c.k!==o.k)return;const nx=JSON.stringify(n);if(rows.length||JSON.stringify(c.so)!==nx){c.so=n;c.err='';if(rows.length)c.at=Date.now();okSave(c)}
    if(rows.length<100)return}}
function okuru(){return okuri=okuri||(async()=>{
  for(let t=0;t<200;t++){const o=okLoad();if(!o)return;const l=mada(o).slice(0,100);if(!l.length)return sotoOkuru();
    const r=l.map(([,,s])=>{const a=s.split('|'),d=new Date(parseInt(a[0],36)*1000),v=a[2]==='v';return [C.dayOf(d),`${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(d.getSeconds())}`,NAME[a[1][0]],kyu(a[1]),label(a[1]),MODE[a[2]],v?'動画を見た':a[3]==='1'?'正解':'まちがい',v?'':+a[4],a[5]||'',o.id+'-'+a.slice(0,3).join('|'),a[1]]});
    const e=await okPost(o,r);
    const c=okLoad();if(!c||c.id!==o.id||c.k!==o.k)return;if(e){c.err=e;okSave(c);return}
    for(const [m,n] of l)c.done[m]=Math.max(c.done[m]||0,n+1);c.err='';c.at=Date.now();okSave(c)}
})().finally(()=>{okuri=null;const e=$('#okst');if(e)e.innerHTML=okst()})}
const okst=()=>{const o=okLoad();if(!o)return '';const n=mada(o).length+sotoMada(o).rows.length;return `「${esc(o.n)}」の記録を送っています。${o.at?`<br>最後に送った時刻：${jikan(new Date(o.at))}`:''}<br>${n?`まだ送っていない記録：${n}件`:'全部 送ってあります。'}${o.err&&n?`<br><b class="bt">${o.err==='key'?'合い言葉が合いません。つなぐリンクを作り直してください。':'今は送れませんでした。あとで自動で送ります。'}</b>`:''}`};
const okRow=()=>okLoad()?`<p id="okst">${okst()}</p><button class="btn" data-a="oknow">今すぐ送る</button><button class="btn" data-a="okoff">送るのをやめる</button>`:`<p><small>先生からもらった「つなぐリンク」を貼ると、記録が先生の表に送られます。つないでいない間は、どこにも送りません。</small></p><input id="okin" class="okin" type="text" autocomplete="off" aria-label="つなぐリンク" placeholder="つなぐリンク"><button class="btn" data-a="okin">つなぐ</button>`;
function tsunagu(s){let z=null;try{const b=(s.split('#tsunagu=')[1]||'').trim().replace(/-/g,'+').replace(/_/g,'/');z=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(b),c=>c.charCodeAt(0))))}catch(e){}
  if(!z||!okUrl(z.u)||!z.k||!z.n)return show(`<main class="rest"><h2>つなぐリンクが 正しくないようです</h2><button class="start" data-a="home">${R('{戻|もど}る')}</button></main>`,'rec');
  tsunagu.z=z;stop();P=null;show(`<main class="rest"><h2>${R('{学習|がくしゅう}の{記録|きろく}を {送|おく}ります')}</h2><p>${R('この{端末|たんまつ}の{記録|きろく}を、')}<b>「${esc(String(z.n))}」</b>${R('として、{先生|せんせい}の {表|ひょう}に {送|おく}ります。')}</p><p><small>${R('{送|おく}るもの：いつ、どの{問題|もんだい}をといたか、{正解|せいかい}か まちがいか、かかった{秒|びょう}。')}</small></p><button class="start" data-a="okyes">つなぐ</button><button class="quiet" data-a="home">やめる</button></main>`,'rec')}

/* 10 問おわり */
function owari(){
  okuru();
  const k=Math.floor(cnt()/SET),rest=active>=REST;if(rest)active=0;stop();P=null;
  show(strip(SET).replace(/<span>.*?<\/span>/,'<span></span>')+`<main class="rest"><p class="kind">${only?R(nameOf(only))+(lvl!==null?' '+R(lvName(lvl)):''):''}</p><h2>${R(`${SET}{問|もん} おわり！`)}</h2><p class="kaime">${R(`{今日|きょう} <${k}>{回目|かいめ}`).replace('&lt;','<strong>').replace('&gt;','</strong>')}</p>
   ${rest?`<p>${R('20{分|ぷん} {続|つづ}けました。{水|みず}を{飲|の}んで、{遠|とお}くを{見|み}よう。')}</p>`:''}${normaO()}
   <button class="start" data-a="go">${R('もう 1{回|かい}')}</button><button class="quiet" data-a="home">${R('おわる')}</button></main>`,'q')}
/* 59 番の 11（2027/1/1）哲学・理論の 問題の終わり：何問できたかを出す。「戻る」は一覧へ。数えるのは、今日 答えた分（その話の問題、復習なら この回の分）。
   まちがえた問題は 次の日が 出す日になる（C.next）ので、あしたから 一覧の「復習」に出る */
function owaP(){P=null;if(!FK())tkDel();const t=today(),f=FK(),ids=f?[...f.s]:IX.lv['p'+lvl].map(x=>x.i).filter(i=>(D.u.st[i]||{}).l===t),n=ids.length,ng=ids.filter(i=>(D.u.st[i]||{}).b===0).length;
  show(strip().replace('data-a="wa"','data-a="tetsu"')+`<main class="rest"><p class="kind">${f?R(`${f.g?'ディベートの {理論|りろん}':'{哲学|てつがく}'}　{復習|ふくしゅう}`):TNA(lvl)}</p><h2>${R(n?`${n}{問|もん}{中|ちゅう} ${n-ng}{問|もん} できた。`:'{今日|きょう} {出|だ}せる {問題|もんだい}は、{全部|ぜんぶ} おわりました。')}</h2>${ng?`<p class="kekka">${R(`まちがえた ${ng}{問|もん}は、あしたから {一覧|いちらん}の「{復習|ふくしゅう}」に {出|で}ます。`)}</p>`:''}${!f&&n&&hoshi(lvl)?`<p class="tsuita">${R('★が ついた（5{問|もん}とも できた）。')}</p>`:''}${kyuUp()}
   <button class="start" data-a="tetsu">${R('{一覧|いちらん}へ {戻|もど}る')}</button>${f?'':`<button class="quiet" data-a="jq" data-k="e">${R('{日本語|にほんご}の ことば クイズ')}</button>${gwOk(lvl)?`<button class="quiet" data-a="gw" data-k="e">${R('ディベートの {練習|れんしゅう}')}</button>`:''}${dotchiH(lvl)}${musubiH(lvl)}`}</main>`,'q')}
function empty(){if(only==='p')return owaP();P=null;show(strip()+`<main class="rest"><h2>${only?R(nameOf(only))+(lvl!==null?' '+(only==='p'?R(WN(lvl)):R(lvName(lvl))):'')+'<br>':''}${R('{今日|きょう}{出|だ}せる{問題|もんだい}は、{全部|ぜんぶ}おわりました')}</h2><button class="start" data-a="${only==='p'?'wa':lvl!==null||only==='m'?'levels':'home'}">${R('{戻|もど}る')}</button></main>`,'q')}

/* ── できるようになったこと ── 本人とお母さんに見せる 1 枚。前は × → 今は ○ */
const rowsOf=()=>hall().filter(h=>BY[h.i]).map(h=>({d:C.dayOf(h.t),i:h.i,m:h.m,ok:h.ok})),dekiru=()=>C.dekita(rowsOf(),today());
const midashi=i=>{const x=BY[i];return x.g==='c'?[x.w,C.plain(x.j)]:x.g==='a'?[x.w[0],x.e.replace('___',x.o[0])]:x.g==='g'?[x.o[0],x.e.replace('___',x.o[0])]:'kywm'.includes(x.g)?[x.w,x.r]:[C.plain(x.qj),'']};
function tate(){const {step,p}=C.suii(rowsOf(),today()),m=Math.max(1,...p.map(x=>x[1]));if(!p.length)return '';
  const [,c1,o1]=p[p.length-1];return `<figure class="tate"><figcaption>${R(step===1?'1{日|にち}ごと':step===7?'1{週間|しゅうかん}ごと':'4{週間|しゅうかん}ごと')}</figcaption><div>${p.map(([d,c,o],n)=>`<span class="${n===p.length-1?'ima':''}"><b>${c}</b><i style="height:${c/m*170}px"><u style="height:${c?o/c*100:0}%"></u></i><small>${n===p.length-1?R('{今日|きょう}'):p.length>8&&(p.length-1-n)%2?'':hi(d)}</small></span>`).join('')}</div></figure><p class="hanrei"><span><i class="o"></i>${R('おぼえた')} <b>${o1}</b></span><span><i class="c"></i>${R('1{回|かい} できた')} <b>${c1-o1}</b></span></p>`}
const hi=t=>+t.slice(5,7)+'/'+ +t.slice(8);
function deki(all){
  stop();P=null;if(!broken)D=load();const z=dekiru(),f=z.flip,gs=[...GS].filter(g=>z.ima[g]||z.was[g]),max=Math.max(1,...gs.map(g=>Math.max(z.ima[g]||0,z.was[g]||0))),mae=z.mae===28?'4{週間|しゅうかん}{前|まえ}':'1{週間|しゅうかん}{前|まえ}',sum=o=>Object.values(o).reduce((a,b)=>a+b,0),bar=(n,c,o=0)=>`<i class="${c}" style="width:calc((100% - 164px)*${(c==='n'?o:n)/max})"></i>${c==='n'&&n>o?`<i class="h" style="width:calc((100% - 164px)*${(n-o)/max})"></i>`:''}<b>${n}</b>`;
  show(`<main class="deki"><button class="btn" data-a="home">← ${R('{戻|もど}る')}</button><h1>できるように なったこと</h1>
  ${f.length?`<p class="dk1">${R('{前|まえ}は まちがえた。{今|いま}は できる。')}</p><p class="dk2"><strong>${f.length}</strong>こ</p>
   <ul>${f.slice(0,all?undefined:10).map(x=>{const [a,b]=midashi(x.i);return `<li><div><b>${esc(a)}</b><small>${esc(b)}</small></div><span class="ng">${hi(x.from)}<em>×</em></span><span class="ya">→</span><span class="ok">${hi(x.to)}<em>○</em></span></li>`}).join('')}</ul>${f.length>10&&!all?`<button class="btn" data-a="deki" data-k="1">${R('{全部|ぜんぶ} {見|み}る')}</button>`:''}`
   :`<p class="dk3">${R('まちがえた{問題|もんだい}が、{次|つぎ}の{日|ひ}からの {復習|ふくしゅう}で できると、ここに ならびます。')}</p>`}
  ${gs.length?`<h2>${R('できる {問題|もんだい}の {数|かず}')}</h2>${z.mae?`<p class="dk4">${R(mae)} <b>${sum(z.was)}</b> → ${R('{今|いま}')} <strong>${sum(z.ima)}</strong></p>`:`<p class="dk4">${R('{今|いま}')} <strong>${sum(z.ima)}</strong></p>`}
   ${tate()}
   ${gs.map(g=>`<div class="nobi"><h3>${R(nameOf(g))}</h3>${z.mae?`<p><span>${R(mae)}</span>${bar(z.was[g]||0,'m')}</p>`:''}<p><span>${R('{今|いま}')}</span>${bar(z.ima[g]||0,'n',z.obo[g]||0)}</p></div>`).join('')}
   ${z.prac?`<p class="dk5">${R(`{今|いま} {練習中|れんしゅうちゅう}：${z.prac}{問|もん}`)}</p>`:''}
   <p><small>${R('「できる」は、いちばん {新|あたら}しい {答|こた}えが {正解|せいかい}だった{問題|もんだい}です。こい {色|いろ}の「おぼえた」は、{日|ひ}を あけて もう{一度|いちど} {正解|せいかい}した{問題|もんだい}です。まちがえた すぐあとの「もう{一度|いちど}」は {数|かぞ}えません。4{択|たく}なので、たまたま {当|あ}たった{分|ぶん}も {少|すこ}し {入|はい}ります。')}</small></p>`:''}</main>`,'rec')}

/* ── 進み方（先生・お母さん用）── 本人（2027/1/1）「２，３，をやって。まず国語、英語、に力を入れたい」。級・学年ごとに、全部のうち どこまで来たか。ペースから、今の級が終わる見こみ。
   記録と設定から開く（子ども向けの「できるようになったこと」には、先の見こみは出さない） */
const MG='cagkyw',goro=w=>{const d=new Date(today()+'T12:00');d.setDate(d.getDate()+Math.ceil(w*7));return `${d.getFullYear()}年${d.getMonth()+1}月ごろ`};
function michi(){
  stop();P=null;if(!broken)D=load();const tot={};for(const k in IX.lv)tot[k]=IX.lv[k].length;
  const z=C.michi(rowsOf(),today(),i=>MG.includes(i[0])?{g:i[0],v:BY[i].v}:null,tot),gs=[...MG].filter(g=>z[g]&&z[g].lv.length),lv=(g,v)=>C.plain(lvOf(g,v)),kazu=w=>w>=10?Math.round(w):Math.round(w*10)/10;
  const pace=(g,p)=>!p?'<p class="mp">ペースは、2週間分の記録がたまると出ます。</p>':p.w<=0?`<p class="mp">この ${p.days}日、「できる」の数は ふえていません（復習が中心でした）。</p>`:`<p class="mp">この ${p.days}日、いちばん進んだのは「${lv(g,p.v)}」。<span>1週間に <b>約 ${kazu(p.w)}こ</b></span> ふえました。<br>${p.weeks===0?`「${lv(g,p.v)}」は、全部「できる」になりました。`:`このペースだと、「${lv(g,p.v)}」の残り ${p.left} が全部「できる」になるのは <b>${p.weeks>104?'2年より先':goro(p.weeks)}</b>。${p.weeks>26?`半年後（${goro(26)}）には、あと 約 ${Math.round(p.w*26)}こ ふえる見こみです。`:''}`}</p>`;
  show(`<main class="rec michi"><button class="btn" data-a="rec">← 戻る</button><h2>進み方（ゴールまで）</h2>
  ${gs.length?`<p class="hanrei"><span><i class="o"></i>おぼえた</span><span><i class="c"></i>1回 できた</span><span><i class="e"></i>まだ</span></p>
   ${gs.map(g=>`<section><h3>${C.plain(nameOf(g))}</h3>${z[g].lv.map(x=>`<div class="mr1"><span>${lv(g,x.v)}</span><u><i class="o" style="width:${x.o/x.n*100}%"></i><i class="c" style="width:${(x.c-x.o)/x.n*100}%"></i></u><b>${x.c}／${x.n}</b><small>おぼえた ${x.o}</small></div>`).join('')}${pace(g,z[g].pace)}</section>`).join('')}
   ${(()=>{const n=C.nigate(rowsOf(),i=>MG.includes(i[0])),y=C.yomekaki(rowsOf()).filter(x=>BY['w:'+x.id]),ls=(a,f)=>`<ul class="ml">${a.slice(0,15).map(f).join('')}</ul>${a.length>15?`<details><summary>のこり ${a.length-15}こ</summary><ul class="ml">${a.slice(15).map(f).join('')}</ul></details>`:''}`;
    return `<h2>何度もまちがえる言葉</h2><p><small>2回以上 まちがえた問題です。まちがいの多い順。</small></p>${n.length?ls(n,x=>{const [a,...b]=label(x.i).split('：');return `<li><div><b>${esc(a)}</b>${b.length?`<small lang="en">${esc(b.join('：'))}</small>`:''}<small>${NAME[x.i[0]]} ${esc(kyu(x.i))}／さいご ${hi(x.d)}</small></div><span class="bt">× ${x.x}回<small>${x.n}回のうち</small></span><span class="${x.ok?'mr':'bt'}">${x.ok?'今は ○':'今も ×'}</span></li>`}):'<p>今は ありません。</p>'}
    <h2>読めるけど 書けない漢字</h2><p><small>「読み」は正解、「書き」は まちがいの言葉です。書けるようになると、ここから消えます。</small></p>${y.length?ls(y,x=>{const k=BY['w:'+x.id];return `<li><div><b>${esc(k.w)}</b><small>${esc(k.r)}／${esc(kyu('w:'+x.id))}</small></div><span class="mr">読み ○<small>${hi(x.y)}</small></span><span class="bt">書き ×<small>${hi(x.w)}${x.x>1?`・${x.x}回`:''}</small></span></li>`}):'<p>今は ありません。</p>'}`})()}
   <p><small>「できる」は、いちばん新しい答えが正解だった問題です（4択は、たまたま当たった分も少し入ります）。「おぼえた」は、日をあけて もう一度 正解した問題で、こちらが本当の力に近い数です。まちがえると、どちらからも外れます。手をつけた級・学年だけを出しています。見こみは、この 4週間（まだなら始めてから）のふえ方が そのまま続いたときの目安です。</small></p>`
  :'<p>まだ記録はありません。英語・漢字の問題をすると、ここに出ます。</p>'}</main>`,'rec')}

/* ── 記録と設定 ── */
const MODE={n:'はじめて',r:'復習',a:'もう一度',v:'哲学'},p2=n=>String(n).padStart(2,'0'),jikan=t=>`${C.dayOf(t)} ${p2(t.getHours())}:${p2(t.getMinutes())}`;
const kyu=i=>{const x=BY[i];return i[0]==='p'?C.plain(WN(+i.slice(2).split('q')[0])):x?C.plain(lvOf(i[0],x.v))+(x.to&&x.v<8?'・東大':''):''};
const label=i=>{const x=BY[i];return /^p:\d+$/.test(i)?(e=>e?`${e.en}（${C.plain(e.ja)}）`:'')(EP(+i.slice(2))):!x?'（今はない問題）':x.g==='c'?`${x.w}（${C.plain(x.j)}）`:x.g==='a'||x.g==='g'?`${x.g==='a'?x.w[0]:x.o[0]}：${x.e.replace('___',x.o[0])}`:'kywm'.includes(x.g)?`${x.w}（${x.r}）`:C.plain(x.qj)};
const mdw=t=>{const d=new Date(t+'T12:00');return `${d.getMonth()+1}/${d.getDate()}（${'日月火水木金土'[d.getDay()]}）`};
function rec(k,e,open=false){
  stop();P=null;if(!broken)D=load();const u=D.u,ds=Object.keys(u.log).sort().reverse(),offs=Object.keys(u.st).filter(i=>u.st[i].off&&BY[i]);
  const cell=v=>v?`${v[1]}／${v[0]}`:'';
  const sw=(k,a,b)=>`<span class="sw"><button data-a="set" data-k="${k}" data-v="1" aria-pressed="${D.set[k]}">${a}</button><button data-a="set" data-k="${k}" data-v="0" aria-pressed="${!D.set[k]}">${b}</button></span>`;
  const hs=hall(),SB=sansuBy();
  show(`<main class="rec"><button class="btn" data-a="home">← 戻る</button><button class="btn" data-a="michi">進み方を見る（ゴールまで）</button><h2>毎日の記録</h2>
  ${ds.length?`<div class="scroll"><table><tr><th>日付</th><th>最低限</th><th>時間</th>${[...GS].map(g=>`<th>${NAME[g]}</th>`).join('')}<th>もう一度</th><th>回数</th></tr>${ds.slice(0,31).map(t=>{const L=u.log[t];return `<tr><td>${mdw(t)}</td><td>${(n=>n===NORMA.length?'✓':`${n}／${NORMA.length}`)(norma(t,SB).filter(x=>x.ok).length)}</td><td>${Math.max(1,Math.round(L.s/60))}分</td>${[...GS].map(g=>`<td>${cell(L[g])}</td>`).join('')}<td>${[...GS].reduce((s,g)=>s+(L[g]?L[g][2]:0),0)||''}</td><td>${kaiAll(L)}回</td></tr>`}).join('')}</table></div><p><small>正解／問題数。「もう一度」は、まちがえたあとの出し直しで、正解の数には入れていません。10問（もう一度も入れて）で 1回です。哲学は、1話を見たら 1回です。「最低限」は、1日に 英単語 5回・4択 3回（英単語と英文法を合わせて）・漢字メモリーカード 10回・読み 10回・書き 3回。算数と暗算は 10問ずつ。英語・漢字・算数・暗算の 4つとも できた日は ✓ です。</small></p>`:'<p>まだ記録はありません。</p>'}
  ${ds.some(t=>u.log[t].ng.length)?`<h2>まちがえたもの</h2>${ds.filter(t=>u.log[t].ng.length).slice(0,31).map((t,n)=>`<details ${n?'':'open'}><summary>${mdw(t)}　${u.log[t].ng.length}問</summary><ul>${u.log[t].ng.map(([i,c])=>`<li>${esc(label(i))}<br><small>${NAME[i[0]]}／えらんだ答え：${esc(c)}</small></li>`).join('')}</ul></details>`).join('')}`:''}
  ${offs.length?`<h2>もう出さない問題</h2><details ${open?'open':''} id="offs"><summary>${offs.length}問</summary><ul class="offs">${offs.map(i=>`<li><span>${esc(label(i))}<br><small>${NAME[i[0]]}</small></span><button class="btn" data-a="back" data-k="${esc(i)}">また出す</button></li>`).join('')}</ul></details>`:''}
  ${hs.length?`<h2>1問ずつの記録</h2><p><small>いつ、どの問題をといて、正解だったかを、${hs.length}件 残しています。下の「1問ずつの記録を表で出す」で、全部を出せます。</small></p><details><summary>新しい 50件</summary><ul>${hs.slice(-50).reverse().map(h=>`<li>${jikan(h.t)}　${h.m==='v'?'動画を見た':h.ok?'<b class="mr">○</b>':'<b class="bt">×</b>'}　${esc(label(h.i))}<br><small>${NAME[h.i[0]]} ${esc(kyu(h.i))}／${MODE[h.m]}${h.m==='v'?'':`／${h.s}秒`}${h.c?'／えらんだ答え：'+esc(h.c):''}</small></li>`).join('')}</ul></details>`:''}
  <h2>記録を先生に送る</h2>${okRow()}
  <h2>記録を取り出す</h2><button class="btn" data-a="csv">毎日の記録を表（CSV）で出す</button><button class="btn" data-a="csv1">1問ずつの記録を表（CSV）で出す</button><button class="btn" data-a="bak">控えを保存</button><button class="btn" data-a="res">控えから戻す</button><input type="file" id="f" accept=".json,application/json" hidden>
  <h2>設定</h2><div class="row"><span>ふりがな</span>${sw('ruby','あり','なし')}</div>
  <p><small>記録は、この端末のブラウザの中にあります。ほかの端末の記録とは いっしょになりません。</small></p></main>`,'rec')}
function dl(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function csv(){const o=[['日付','科目','問題数','正解','もう一度の数','まちがえたもの']];
  for(const t of Object.keys(D.u.log).sort()){if(D.u.log[t].tv)o.push([t,'哲学（見た話）',D.u.log[t].tv.length,'','',D.u.log[t].tv.map(n=>C.plain(WN(n))).join('、')]);for(const g of GS){const L=D.u.log[t],v=L[g];if(v)o.push([t,NAME[g],v[0],v[1],v[2],L.ng.filter(x=>x[0][0]===g).map(x=>`${label(x[0])}→${x[1]}`).join('、')])}}
  return '\ufeff'+o.map(r=>r.map(C.csvCell).join(',')).join('\r\n')}
const csv1=()=>'\ufeff'+[['日時','科目','級','問題','種類','結果','かかった秒','まちがえて選んだ答え','問題の番号']].concat(hall().map(h=>[jikan(h.t),NAME[h.i[0]],kyu(h.i),label(h.i),MODE[h.m],h.m==='v'?'動画を見た':h.ok?'正解':'まちがい',h.m==='v'?'':h.s,h.c,h.i])).map(r=>r.map(C.csvCell).join(',')).join('\r\n');
const hget=()=>Object.fromEntries(hkeys().map(k=>[k,localStorage.getItem(k)])),hset=h=>{for(const k of hkeys())localStorage.removeItem(k);for(const k in h)if(k.startsWith(HK)&&typeof h[k]==='string')localStorage.setItem(k,h[k])};
document.addEventListener('change',e=>{const t=e.target;
  if(t.id==='f'&&t.files[0])t.files[0].text().then(s=>{let d=null;try{d=JSON.parse(s)}catch(e){}if(!d||d.v!==1||!d.u||!d.u.st)return alert('このファイルは、控えではないようです。');
    if(confirm(`控えには ${Object.keys(d.u.st).length}問の記録があります。今の記録と入れかえますか。`)){if(d.h&&typeof d.h==='object'){hset(d.h);const o=okLoad();if(o){o.done={};okSave(o)}}d=fix(d);save((u,x)=>{x.u=d.u;x.set=d.set})}rec()})});
const ACT={home,michi,tetsuk:k=>{rr=+k;only='p';tetsu()},norma:k=>normaP(k),soto:k=>{location.href=SOTO[k]},deki:k=>deki(!!k),okin(){tsunagu($('#okin').value)},okyes(){const z=tsunagu.z;if(!z)return home();okSave({u:z.u,k:String(z.k),n:String(z.n).slice(0,20),id:Math.random().toString(36).slice(2,8),done:{},at:0,err:''});tsunagu.z=null;home()},oknow(){$('#okst').textContent='送っています…';okuru()},okoff(){if(confirm('この端末の記録を、先生の表に送るのを やめますか。（記録は この端末に残ります）')){okSave(null);rec()}},go(k){if(k!==undefined){only=k;lvl=null;if(k==='p')return tetsu();if(LEVELED.includes(k))return levels()}go()},tetsu,fuku,gw:k=>gw(k),gans:k=>gans(+k),gnext,tsuzuki,ik:k=>ikSet(+k),akeru(){save((u,d)=>{d.set.ake=!d.set.ake});step('w')},akeru2:(k,e)=>akeru2(e),jq:k=>jq(k),jans:k=>jans(+k),jnext,musubi:k=>{rr=+RI(+k);only='p';wa(k)},wa:k=>wa(k),step:k=>step(k),ts:(k,e)=>tsay(k,e),yomeru:k=>yomeru(+k),mita,levels,mz(){lvl=null;go()},lv(k){lvl=+k;only==='m'?imi():go()},ms:(k,e)=>say(BY[k],['mw'],e),rec,next,slip,hide:(k,e)=>hide(e),back(k){save(u=>{if(u.st[k]&&u.st[k].off)C.hide(u,k)});const y=scrollY;rec(null,null,true);scrollTo(0,y)},see(){if(!P||Date.now()<lockT)return;tick();stop();P.see=true;P.o=[[0,'書けた'],[1,'書けなかった']];draw()},ans:k=>answer(+k),say:(k,e)=>say(P.x,[k],e),
  set(k,e){save((u,d)=>{d.set[k]=e.dataset.v==='1'});const y=scrollY;rec();scrollTo(0,y)},csv:()=>dl('イーリン_記録_'+today()+'.csv',csv(),'text/csv'),csv1:()=>dl('イーリン_1問ずつの記録_'+today()+'.csv',csv1(),'text/csv'),bak:()=>dl('イーリン_控え_'+today()+'.json',JSON.stringify({...D,h:hget()}),'application/json'),res:()=>$('#f').click()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)ACT[b.dataset.a](b.dataset.k,b)});
document.addEventListener('click',e=>{const a=document.activeElement;if(e.detail>0&&a&&a.matches('button'))a.blur()});
document.addEventListener('keydown',e=>{if(e.repeat||e.isComposing||e.ctrlKey||e.altKey||e.metaKey||Date.now()<lockT)return;const t=e.target,yi=t.id==='yi'&&!t.disabled,go5=/^(Digit|Numpad)5$/.test(e.code)||e.key==='5';
  if(yi&&!(e.key==='Escape'&&!t.value)){if(go5&&!t.value&&P&&P.ans===null){e.preventDefault();answer(-1)}return}                 // 漢字の読み：何も入れていないときの 5 は「わからない」
  if(t.matches&&t.matches('input,textarea,select')&&!t.disabled&&!yi)return;
  if(JQ&&JQ.ans===null&&document.querySelector('main.jq .opts')&&/^[1-5]$/.test(e.key))return jans(e.key==='5'?-1:+e.key-1);
  if(GW&&GW.ans===null&&document.querySelector('main.gw .opts')&&/^[1-5]$/.test(e.key))return gans(e.key==='5'?-1:+e.key-1);
  if(P&&P.ans===null&&!'yw'.includes(P.x.g)&&/^[1-5]$/.test(e.key))return answer(e.key==='5'?-1:+e.key-1);
  const k=e.key===' '?'スペース':e.key==='ArrowLeft'?'←':e.key==='j'||e.code==='KeyJ'?'J':e.key==='k'||e.code==='KeyK'?'K':e.key==='q'||e.code==='KeyQ'?'Q':/^Key[ABCHORT]$/.test(e.code)?e.code[3]:e.key==='Escape'?'Esc':(/^(?:Digit|Numpad)(\d)$/.exec(e.code)||[])[1]||e.key,b=[...document.querySelectorAll('[data-key]')].find(b=>b.dataset.key===k);
  if(!b||(k==='Enter'||k==='スペース')&&t.matches&&t.matches('button,a,summary'))return;e.preventDefault();b.click()});
const normaNaoshi=()=>show.k==='home'?home():show.k==='norma'&&normaP(normaP.g);
addEventListener('online',()=>okuru());document.addEventListener('visibilitychange',()=>{okuru();if(!document.hidden)normaNaoshi()});addEventListener('pageshow',e=>{if(e.persisted)normaNaoshi()}); // 算数から戻ったとき・日が変わったときに、残りを新しくする
const hiraku=()=>{if(!location.hash.startsWith('#tsunagu='))return false;const s=location.hash;history.replaceState(null,'',location.pathname+location.search);tsunagu(s);return true};
addEventListener('hashchange',hiraku);home();hiraku();
