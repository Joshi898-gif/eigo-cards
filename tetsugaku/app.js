'use strict';
const C=window.Core,KEY='tetsugaku-note-v1',Q=C.items(E.concat(G)),BY=Object.fromEntries(Q.map(q=>[q.i,q])),EP=n=>n>100?G[n-101]:E[n-1],LIVE=E.filter(e=>e.w),GL=G.filter(e=>e.w); // G＝ディベートの理論（番号は 101〜123、画面では D1〜D23）
const no=n=>n>100?'D'+(n-100):'#'+n;
const app=document.getElementById('app'),app2=document.getElementById('app2'),dlg=document.getElementById('dlg'),$=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const today=()=>C.dayOf(new Date()),DAY=/^\d{4}-\d\d-\d\d$/,ROUND=10;
const POS={名:'名詞 noun',動:'動詞 verb',形:'形容詞 adjective',副:'副詞 adverb',句:'句 phrase'};
const STEPS=[['w','ことば','Words'],['s','まとめ','Summary'],['v','動画','Video'],['q','クイズ','Quiz'],['t','考える','Think']],GSTEPS=[['w','ことば','Words'],['s','理論','Theory'],['v','賛成と反対','Both sides'],['q','クイズ','Quiz'],['t','考える','Think']],stepsOf=n=>n>100?GSTEPS:STEPS,MUST=['w','s','v'],EXTRA={q:1,t:1}; // クイズと考えるは、おまけ（やらなくても 1 話おわり）

/* ── 記録 ── */
const BASE={otona:1}; // 使う人は 1 人（12/27 に切りかえを外した）
let broken=false;
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
function fix(d){d=obj(d);const o={cur:'otona',u:{...obj(d.u)}}; // 前の版のもう 1 人の記録は、消さずに持っておく
  for(const k in BASE){const u=obj(obj(d.u)[k]),st={},log={},step={},es={};
    for(const i in obj(u.st)){const s=u.st[i];if(BY[i]&&s&&C.STEP[s.b]&&DAY.test(s.due))st[i]=s}
    for(const t in obj(u.log))if(DAY.test(t)&&Array.isArray(u.log[t]))log[t]=u.log[t].filter(Array.isArray);
    for(const e of LIVE.concat(GL)){const p=obj(obj(u.step)[e.n]),q={};for(const [s] of STEPS)if(DAY.test(p[s]))q[s]=p[s];if(Object.keys(q).length)step[e.n]=q;
      const w=obj(obj(u.es)[e.n]);if(w.en||w.ja)es[e.n]={en:String(w.en||''),ja:String(w.ja||''),d:DAY.test(w.d)?w.d:today()}}
    o.u[k]={learn:['en','ja','both'].includes(u.learn)?u.learn:'both',ruby:u.ruby!==false,snd:u.snd!==false,view:['both','en','ja'].includes(u.view)?u.view:'both',st,log,step,es}}
  return o}
function load(){try{const s=localStorage.getItem(KEY);return fix(s?JSON.parse(s):null)}catch(e){broken=true;return fix(null)}}
let D=load();
// 書く前に毎回読み直す（ほかのタブの記録を消さないため）
function save(f,who){D=load();f(D.u[who||D.cur],D);try{localStorage.setItem(KEY,JSON.stringify(D));broken=false}catch(e){broken=true}}
const me=()=>D.u[D.cur];

/* ── 文字 ── */
// {漢字|よみ} はふりがな、<…> は押すと説明が出る日本語の言葉
const rub=s=>s.replace(/\{([^|{}]+)\|([^|{}]+)\}/g,(m,a,b)=>me().ruby?`<ruby>${a}<rt>${b}</rt></ruby>`:a);
const J=(s,n)=>String(s).split(/(<[^<>]+>)/).map(p=>{if(!/^<.+>$/.test(p))return rub(esc(p));const t=p.slice(1,-1);return n?`<button class="kw" data-a="kw" data-k="${n}|${esc(plain(t))}">${rub(esc(t))}</button>`:rub(esc(t))}).join('');
const plain=s=>String(s).replace(/<([^<>]+)>/g,'$1').replace(/\{([^|{}]+)\|[^|{}]+\}/g,'$1');
const jw=x=>me().ruby?`<ruby>${x.w}<rt>${x.y}</rt></ruby>`:x.w;
const md=d=>{const [,m,a]=d.split('-').map(Number);return `${m}月${a}日`};
const two=(j,e)=>`${j}<small lang="en">${e}</small>`;
function show(h,h2,ep){au.pause();playing=null;app.parentNode.className=me().ruby?'':'norub';vid(ep);app2.innerHTML=h2||'';app.innerHTML=(broken?'<p class="warn">この画面では、記録を残せません（プライベートモードなど）。Your progress cannot be saved in this window.</p>':'')+h;scrollTo(0,0)}
const back=(t,e,a,k)=>`<div class="top"><button class="nav" data-a="${a}" data-k="${k||''}">← ${two(t,e)}</button></div>`;

/* ── 音（英語だけ） ── */
const au=new Audio();let playing=null;
function snd(f){playing=null;mark(-1);au.onended=null;au.src='audio/'+f+'.mp3';au.play().catch(()=>{})}
const mark=i=>document.querySelectorAll('.ln').forEach(x=>x.classList.toggle('on',x.firstChild.dataset.k===i));
function playAll(){if(playing!==null){au.pause();playing=null;mark(-1);return btnAll()}
  const n=V.n,go=i=>{if(i>=EP(n).s.length){playing=null;mark(-1);return btnAll()}playing=i;mark('s'+i);au.src=`audio/${n}s${i}.mp3`;au.onended=()=>go(i+1);au.play().catch(()=>{playing=null;mark(-1);btnAll()})};go(0);btnAll()}
function btnAll(){const b=$('#all');if(b)b.innerHTML=playing===null?'🔊 '+two('英語を通して聞く','Play all'):'■ '+two('止める','Stop')}

/* ── 進み具合 ── */
const stepOf=n=>me().step[n]||{};
const doneDay=n=>{const p=stepOf(n);return MUST.every(s=>p[s])?MUST.map(s=>p[s]).sort().pop():null};
const did=(n,s)=>{if(!stepOf(n)[s])save(u=>{(u.step[n]=u.step[n]||{})[s]=today()})};
let V=null,S=null; // V＝見ている回、S＝クイズ

const item=(e,t)=>{const p=stepOf(e.n),d=e.w&&doneDay(e.n),c=STEPS.filter(([s])=>p[s]).length,x=`<b class="n">${t}</b><span class="x"><span lang="en">${esc(e.en)}</span><small class="ja">${J(e.ja)}${e.c?'　<span class="tag">見る前に注意 See note</span>':''}</small></span>`;
    return `<li>${e.w?`<button data-a="open" data-k="${e.n}">${x}<span class="m ${d?'d':''}">${d?'✓ '+md(d):c?`${c}／5`:'まだ new'}</span></button>`:`<div class="off">${x}<span class="m">準備中 soon</span></div>`}</li>`};
function home(){flush();V=S=null;D=load();const u=me(),t=today(),nx=LIVE.find(e=>!doneDay(e.n)),td=LIVE.filter(e=>doneDay(e.n)===t),due=C.due(Q,u.st,u.learn,t).length;
  const card=nx?`<p class="no">${td.length?two('次の1話','Next episode'):two('今日の1話','Today’s episode')}　#${nx.n}</p><p class="t" lang="en">${esc(nx.en)}</p><p class="ja">${J(nx.ja)}</p>
    <p class="sub" style="margin:6px 0 12px">${STEPS.map(([s,j])=>(stepOf(nx.n)[s]?'✓':'・')+j+(EXTRA[s]?'（おまけ）':'')).join('　')}</p>
    ${td.length?`<p class="warn" style="margin-bottom:12px">今日の1話（#${td[td.length-1].n}）は終わりました。続きは明日でだいじょうぶです。<br><span lang="en">You finished today’s episode. The next one can wait until tomorrow.</span></p>`:''}
    <button class="go ${td.length?'sec':''}" data-a="open" data-k="${nx.n}">${Object.keys(stepOf(nx.n)).length?two('つづきから','Continue'):two('はじめる','Start')}</button>`
    :`<p class="t">${two('用意した回は、全部終わりました','All done')}</p>`;
  show(`
  <h1>てつがくノート <small lang="en">Philosophy Notebook</small></h1>
  <p class="sub">1日1話。ことば → まとめ → 動画 の順に。<br><span lang="en">One episode a day: words, then the summary, then the video.</span></p>
  <div class="box today">${card}</div>
  <button class="go sec" style="margin-bottom:12px;border-color:var(--main)" data-a="debate">${two('ディベートの理論 23','Debate theories')} ↓</button>
  <button class="go sec" data-a="review" ${due?'':'disabled style="opacity:.6"'}>${due?two(`復習する　${due}問`,`Review ${due}`):two('今日の復習はありません','No review today')}</button>
  <h2>${two('設定','Settings')}</h2><div class="box set">
   <div><span>${two('学ぶ言葉','I’m learning')}</span><span class="seg">${[['en','英語','English'],['ja','日本語','Japanese'],['both','両方','Both']].map(([k,j,e])=>`<button data-a="learn" data-k="${k}" aria-pressed="${k===u.learn}">${two(j,e)}</button>`).join('')}</span></div>
   <div><span>${two('ふりがな','Furigana')}</span><span class="seg"><button data-a="ruby" data-k="1" aria-pressed="${u.ruby}">${two('あり','On')}</button><button data-a="ruby" data-k="0" aria-pressed="${!u.ruby}">${two('なし','Off')}</button></span></div>
   <div><span>${two('クイズの英語の音','Quiz sound')}</span><span class="seg"><button data-a="snd" data-k="1" aria-pressed="${u.snd}">${two('あり','On')}</button><button data-a="snd" data-k="0" aria-pressed="${!u.snd}">${two('なし','Off')}</button></span></div></div>
  <h2>${two('46話の一覧','All 46 episodes')}</h2><ul class="eps">${E.map(e=>item(e,e.n)).join('')}</ul>
  <h2 id="dt">${two('ディベートの理論 23','Debate theories')}</h2><p class="sub" style="margin-bottom:8px">議論で使う考え方です。動画はありません。好きなものから読めます。<br><span lang="en">Ideas to use in debate. No videos. Start with any topic.</span></p>
  <ul class="eps" id="gl">${G.map(e=>item(e,no(e.n))).join('')}</ul>
  <div class="rows"><button class="go sec" data-a="hist">${two('毎日の記録','My record')}</button><button class="go sec" data-a="weak">${two('まちがえた問題','My mistakes')}</button></div>
  <div class="foot"><p>「Crash Course Philosophy」を見ながら使う、個人が作った学習用アプリです。Crash Course の公式のアプリではありません。動画は、公式の YouTube をそのまま表示しています。まとめ・例文・クイズは、このアプリのために書いたものです。「ディベートの理論」は、Crash Course とは別の教材です。</p>
  <p lang="en">A personal study app to use along with Crash Course Philosophy. It is not an official Crash Course app. Videos are shown from the official YouTube channel. The summaries, example sentences, and quizzes were written for this app. “Debate theories” is separate material, not part of Crash Course.</p>
  <p><a href="https://thecrashcourse.com/topic/philosophy/" target="_blank" rel="noopener">公式ページ Official page</a>　© Crash Course</p></div>`)}

/* ── 1 話分 ── */
function open(n,s){flush();S=null;D=load();const p=stepOf(n);V={n,s:s||(STEPS.find(([k])=>!p[k])||['w'])[0]};page()}
function page(){const e=EP(V.n),p=stepOf(V.n);
  const head=`<div class="top"><button class="nav" data-a="home">← ${two('一覧','Home')}</button><span class="sub">${no(e.n)}</span></div><h1 lang="en" style="font-size:24px">${esc(e.en)}</h1><p class="ja sub">${J(e.ja)}</p>
  <div class="steps">${stepsOf(e.n).map(([k,j,en],i)=>`<button data-a="step" data-k="${k}" aria-pressed="${k===V.s}" class="${p[k]?'d':''}">${p[k]?'✓':EXTRA[k]?'':i+1} ${j}<small lang="en">${EXTRA[k]?'おまけ extra':en}</small></button>`).join('')}</div>`;
  const chui=e.c?`<div class="warn chui"><p class="ja"><b>${two('見る前に','Before you watch')}</b>　${J(e.c[1])}</p><p class="sub" lang="en">${esc(e.c[0])}</p>${/:/.test(e.c[2])&&V.s==='v'?`<button class="nav" data-a="from" data-k="${e.c[2]}">▶ ${two(e.c[2]+' から見る','Start at '+e.c[2])}</button>`:''}</div>`:'';
  if(V.s==='v'&&e.n<101)show(head+chui,video(e),noEmbed(e)?0:V.n);else show(head+(V.s==='w'||V.s==='s'?chui:'')+({w:words,s:e.n>100?theory:summary,v:sides,q:quizTop,t:think}[V.s])(e));if(V.s==='t')wire()}
const nextBtn=(s,j,e)=>`<div class="stick"><button class="go" data-a="fin" data-k="${s}">${two(j,e)}</button></div>`;
function words(e){const l=me().learn,en=l!=='ja',ja=l!=='en';
  const W=e.w.map((x,i)=>`<div class="card"><div class="hd"><span class="wd" lang="en">${esc(x.w)}</span><button class="sp" data-a="snd1" data-k="${e.n}w${i}" aria-label="${esc(x.w)} の発音">🔊</button><span class="ip">/${x.ip}/</span>${x.at?`<span class="tm">🎬 ${x.at}</span>`:''}</div>
   <p class="sn" lang="en">${esc(x.e)} <button class="sp" style="width:38px;height:38px;font-size:15px" data-a="snd1" data-k="${e.n}e${i}" aria-label="例文を聞く">🔊</button></p>
   <button class="op" data-a="mean">${two('意味を見る','Show meaning')}</button>
   <div class="mean" hidden><p class="ja"><span class="tag">${POS[x.p]}</span><span class="big">${J(x.m)}</span></p><p lang="en">${esc(x.d)}</p><p class="ja">${J(x.j)}</p><p class="ja"><b>覚える Tips</b>　${J(x.t)}</p></div></div>`).join('');
  const K=e.j.map(x=>`<div class="card"><div class="hd"><span class="wd" lang="ja">${jw(x)}</span><span class="ip">${x.y}・${x.r}</span></div><p class="sn ja" lang="ja">${J(x.e)}</p>
   <button class="op" data-a="mean">Show meaning<small style="margin-left:6px;font-weight:500">意味を見る</small></button><div class="mean" hidden>${jm(x)}</div></div>`).join('');
  return `<p class="sub">${e.n>100?'このトピックの':'動画に出てくる、'}むずかしい言葉です。文を読んで意味を考えてから、「意味を見る」を押してください。<br><span lang="en">Read the sentence, guess the meaning, and then check it.</span></p>
  <button class="lk" style="margin:0 0 6px" data-a="allmean">全部の意味を見る Show all</button>
  ${en?`<h2>${two('英語の言葉','English words')}　${e.w.length}</h2><p class="sub" style="margin-bottom:8px">${e.n>100?'':'🎬 は、動画に出てくる時間です。'}例文は、このアプリのために書きました。</p>${W}`:''}
  ${ja?`<h2>${two('日本語の言葉','Japanese words')}　${e.j.length}</h2><p class="sub" style="margin-bottom:8px" lang="en">These words are in the Japanese text. Read them aloud.</p>${K}`:''}
  ${e.n>100?nextBtn('w','つぎへ：理論','Next: Theory'):nextBtn('w','つぎへ：まとめ','Next: Summary')}`}
const jm=x=>`<p class="big" lang="en">${esc(x.m)}</p><p lang="en">${esc(x.d)}</p><p lang="en">${esc(x.j)}</p><p class="ja"><span class="tag">やさしい日本語</span>${J(x.dj)}</p>`;
const lines=(l,c,n)=>l.map((x,i)=>`${(x[2]||[]).map(([k,a,b])=>`<h${k+1}>${J(b)}<small lang="en">${esc(a)}</small></h${k+1}>`).join('')}<div class="ln"><button class="sp" data-a="line" data-k="${c}${i}" aria-label="英語を聞く">🔊</button><div><p class="en" lang="en">${esc(x[0])}</p><p class="ja">${J(x[1],n)}</p></div></div>`).join('');
function summary(e){const v=me().view;
  return `<p class="sub">動画の流れにそって、自分の言葉で書いたまとめです。動画のセリフそのものではありません。日本語は、声に出して読んでみましょう。<br><span lang="en">This summary follows the video in our own words. It is not the script. Try reading the Japanese aloud. Tap a dotted word for help.</span></p>
  <div class="seg" style="margin:12px 0">${[['both','両方','Both'],['en','英語だけ','English'],['ja','日本語だけ','Japanese']].map(([k,j,x])=>`<button data-a="view" data-k="${k}" aria-pressed="${k===v}">${two(j,x)}</button>`).join('')}</div>
  <div class="${v==='both'?'':'only-'+v}" id="wrap"><h2>${two('短いまとめ','In short')}</h2><div class="box">${lines(e.k,'k',e.n)}</div>
  <h2>${two('くわしいまとめ','In detail')}</h2>
  <button class="nav" id="all" data-a="all">🔊 ${two('英語を通して聞く','Play all')}</button>
  <div class="box" id="sum">${lines(e.s,'s',e.n)}</div></div>
  ${nextBtn('s','つぎへ：動画','Next: Video')}`}
const views=()=>`<div class="seg" style="margin:12px 0">${[['both','両方','Both'],['en','英語だけ','English'],['ja','日本語だけ','Japanese']].map(([k,j,x])=>`<button data-a="view" data-k="${k}" aria-pressed="${k===me().view}">${two(j,x)}</button>`).join('')}</div>`;
const wrap=h=>`<div class="${me().view==='both'?'':'only-'+me().view}" id="wrap">${h}</div>`;
function theory(e){return `<p class="sub">日本語は、声に出して読んでみましょう。点線の言葉を押すと、説明が出ます。<br><span lang="en">Try reading the Japanese aloud. Tap a dotted word for help.</span></p>${views()}
  <button class="nav" id="all" data-a="all">🔊 ${two('英語を通して聞く','Play all')}</button>
  ${wrap(`<div class="box th">${lines(e.s,'s',e.n)}</div>`)}
  ${e.rel.length?`<h2>${two('つながる動画の回','Related episodes')}</h2><div class="rows">${e.rel.map(n=>`<button class="go sec" data-a="open" data-k="${n}">#${n} <span lang="en">${esc(EP(n).en)}</span></button>`).join('')}</div>`:''}
  ${nextBtn('s','つぎへ：賛成と反対','Next: Both sides')}`}
function sides(e){return `<p class="sub">賛成と反対の両方の理由を読んで、自分ならどう言うかを考えましょう。例は、2026年12月の時点のものです。<br><span lang="en">Read the reasons on both sides. The example is as of December 2026.</span></p>${views()}
  ${wrap(`<div class="box th">${lines(e.vs,'v',e.n)}</div>`)}
  <p class="sub">資料 Sources：${e.ref.map(x=>`<a href="${x[1]}" target="_blank" rel="noopener">${esc(x[0])}</a>`).join('、')}</p>
  ${e.note?`<div class="note"><h2>${two('おぎない','Notes')}</h2><ul>${e.note.map(x=>`<li><p class="ja">${J(x[1])}</p><p class="sub" lang="en">${esc(x[0])}</p></li>`).join('')}</ul></div>`:''}
  ${nextBtn('v','読みおわった','I read it')}`}
const yt=(e,s)=>`https://www.youtube.com/watch?v=${e.v}${s?'&t='+s+'s':''}`;
// 動画の枠は 1 つだけ作って使い回す（作り直すと黒くなることがあった）。回をかえるときは YouTube の正式な命令で入れかえる
const YT={o:'https://www.youtube-nocookie.com',f:null,v:'',ready:false,want:null};
const ytDo=(f,...a)=>YT.f&&YT.f.contentWindow.postMessage(JSON.stringify({event:'command',func:f,args:a}),YT.o);
function vid(ep){const b=$('#vbox');if(!ep||location.protocol==='file:'){if(!b.hidden){b.hidden=true;YT.want=null;ytDo('pauseVideo')}return}
  b.hidden=false;const e=EP(ep);
  if(!YT.f){b.innerHTML=`<iframe title="Crash Course Philosophy" src="${YT.o}/embed/${e.v}?cc_load_policy=1&cc_lang_pref=en&hl=ja&playsinline=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    YT.f=b.firstChild;YT.v=e.v;const t=setInterval(()=>{if(YT.ready)return clearInterval(t);YT.f.contentWindow.postMessage(JSON.stringify({event:'listening',id:1}),YT.o)},400)}
  else if(YT.v!==e.v)ytGo(e.v,null)}
function ytGo(v,t){if(!YT.ready){YT.want=[v,t];return}
  if(t==null)ytDo('cueVideoById',v);else if(YT.v===v){ytDo('seekTo',t,true);ytDo('playVideo')}else ytDo('loadVideoById',v,t);YT.v=v}
addEventListener('message',e=>{if(e.origin!==YT.o||!YT.f||e.source!==YT.f.contentWindow||YT.ready)return;let d;try{d=JSON.parse(e.data)}catch(x){return}
  if(d.event==='onReady'||d.event==='initialDelivery'||d.event==='infoDelivery'){YT.ready=true;if(YT.want){const w=YT.want;YT.want=null;ytGo(...w)}}});
// 「見る前に」の回：とばす所の言葉は、そこへ飛ぶボタンを出さない
const sec=t=>{const [m,s]=t.split(':').map(Number);return m*60+s},hearable=(e,t)=>!e.c||!/:/.test(e.c[2])||(sec(t)>=sec(e.c[2])&&!e.c.slice(3).includes(t));
const noEmbed=e=>!!e.c&&e.c[2]==='YouTube'; // 年齢などの注意で、YouTube のサイトでしか流れない回
function video(e){const file=location.protocol==='file:';
  return `${file?`<p class="warn">ファイルを直接開いているので、ここには動画を出せません。下のボタンで YouTube を開いてください。</p>`:''}
  <div class="rows"><a class="nav" style="justify-content:center" href="${yt(e)}" target="_blank" rel="noopener">${two('YouTube で開く','Open on YouTube')}</a><a class="nav" style="justify-content:center" href="https://thecrashcourse.com/courses/${e.u}/" target="_blank" rel="noopener">${two('公式ページ','Official page')}</a></div>
  ${me().learn!=='ja'?`<h2>${two('言葉をさがしながら聞く','Listen for these words')}</h2><p class="sub" style="margin-bottom:8px">押すと、その言葉が出る少し前から聞けます。</p><div class="chips" lang="en">${e.w.filter(x=>hearable(e,x.at)).map(x=>`<button data-a="jump" data-k="${x.at}">${esc(x.w)}<small>${x.at}</small></button>`).join('')}</div>`:''}
  <details class="box"><summary><b>${two('英語の全文を見るには','Full transcript')}</b></summary><p style="margin-top:8px">「YouTube で開く」を押し、動画の下の説明文の「…もっと見る」→「文字起こしを表示」を押すと、英語の全文が出ます。全文は Crash Course の著作物なので、このアプリにはのせていません。</p><p lang="en">On YouTube, open the description under the video and choose “Show transcript.” The full script belongs to Crash Course, so it is not copied here.</p></details>
  <div class="note"><h2>${two('動画を見たあとに読むこと','After the video')}</h2><p class="sub">動画の説明と、哲学の資料とで、ちがう所やおぎなう所です。</p><ul>${e.note.map(x=>`<li><p class="ja">${J(x[1])}</p><p class="sub" lang="en">${esc(x[0])}</p></li>`).join('')}</ul>
  <p class="sub">調べた資料 Sources（英語）：${e.ref.map(x=>`<a href="${x[1]}" target="_blank" rel="noopener">${esc(x[0])}</a>`).join('、')}</p></div>
  ${nextBtn('v','見おわった','I watched it')}`}
function quizTop(e){const f=C.fresh(Q,me().st,me().learn,e.n),n=Math.min(ROUND,f.length);
  return `<div class="box"><p>${f.length?`内容と言葉の4択です。残り <b>${f.length}</b>問。${f.length>ROUND?`1回 ${ROUND}問ずつ進みます。`:''}<br><span class="sub" lang="en">Questions about the content and the words. ${f.length} left.</span>`:`この回の問題は、全部答えました。これからは「復習」に、日をあけて出ます。<br><span class="sub" lang="en">You have answered all of them. They will come back in Review.</span>`}</p>
  <p class="sub" style="margin-top:8px">まちがえた問題は、すぐあとと翌日に、また出ます。正解した問題は、7日後・14日後・30日後…と、間をあけて出ます。<br><span lang="en">Mistakes come back soon and again tomorrow. Correct answers come back after 7, 14, 30 days, and so on.</span></p></div>
  ${f.length?`<button class="go" data-a="quiz">${two(`${n}問 はじめる`,'Start')}</button>`:nextBtn('q','つぎへ：考える','Next: Think')}`}
function think(e){const w=me().es[e.n]||{en:'',ja:''};
  return `<p class="sub">答えは1つではありません。どちらの立場でも、理由を書くことが大切です。<br><span lang="en">There is no single right answer. Give your reasons.</span></p>
  <div class="box"><p lang="en" style="font-size:21px;font-weight:600;line-height:1.5">${esc(e.t[0][0])}</p><p class="ja">${J(e.t[0][1],e.n)}</p></div>
  <details class="box"><summary><b>${two('考える手がかり（両方の立場）','Hints for both sides')}</b></summary>${e.t.slice(1).map(x=>`<p lang="en" style="margin-top:10px">${esc(x[0])}</p><p class="ja sub">${J(x[1],e.n)}</p>`).join('')}</details>
  <label for="ten">English <span class="sub" id="cnt"></span></label><textarea id="ten" lang="en" placeholder="I think … because …">${esc(w.en)}</textarea>
  <label for="tja">日本語</label><textarea id="tja" lang="ja" placeholder="私は … と思います。なぜなら …">${esc(w.ja)}</textarea>
  <p class="sub" id="svd" role="status">書いたものは、自動で残ります。Saved automatically.</p>
  ${nextBtn('t','この回をおわる','Finish')}`}
let tmr=null,pend=null;
function flush(){if(!pend)return;const p=pend;pend=null;clearTimeout(tmr);save(u=>{if(p.en.trim()||p.ja.trim())u.es[p.n]={en:p.en,ja:p.ja,d:today()};else delete u.es[p.n]},p.who)}
function wire(){const a=$('#ten'),b=$('#tja'),c=()=>{const n=(a.value.match(/[A-Za-z0-9’'-]+/g)||[]).length;$('#cnt').textContent=n+' words'};c();
  const f=()=>{c();pend={who:D.cur,n:V.n,en:a.value,ja:b.value};clearTimeout(tmr);tmr=setTimeout(()=>{flush();const s=$('#svd');if(s)s.textContent=broken?'残せませんでした。Not saved.':'残しました。Saved.'},600)};a.oninput=b.oninput=f}
addEventListener('pagehide',flush);document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
function fin(s){flush();did(V.n,s);const i=STEPS.findIndex(x=>x[0]===s);if(s==='t'||s==='v')return doneV(s);V.s=STEPS[i+1][0];page()}

// 動画まで見たら 1 話おわり。クイズと考えるは、やりたいときだけ
function doneV(s){if(s==='t')return home();const n=V.n;show(back('一覧','Home','home')+`<h1>${two(doneDay(n)?n>100?`${no(n)} おわり`:`#${n} 今日の1話、おわり`:n>100?`${no(n)} 賛成と反対を読みました`:`#${n} 動画を見ました`,'Well done')}</h1>
  ${doneDay(n)?'':'<p class="box">ことばと'+(n>100?'理論':'まとめ')+'も見ると、おわりになります。<br><span lang="en">Finish the first two steps to complete it.</span></p>'}
  <h2>${two('おまけ','Extra')}</h2><p class="sub">やりたいときだけで、だいじょうぶです。<span lang="en"> Only if you feel like it.</span></p>
  <div class="rows"><button class="go sec" data-a="step" data-k="q">${two('クイズ','Quiz')}</button><button class="go sec" data-a="step" data-k="t">${two('考える','Think')}</button></div><button class="go" data-a="home">${two('今日はここまで','Done for today')}</button>`)}

/* ── クイズ ── */
const place=C.placer();
function start(list,from){S={who:D.cur,list:list.map(q=>({q})),at:0,total:list.length,done:0,ok:0,ng:[],from};ask()}
function quiz(){const f=C.fresh(Q,me().st,me().learn,V.n);if(!f.length)return page();const q=f.filter(x=>x.k==='q'),r=C.shuf(f.filter(x=>x.k!=='q')),k=Math.min(q.length,3);start(C.shuf(q.slice(0,k).concat(r,q.slice(k)).slice(0,ROUND)),V.n)}
function review(){D=load();const l=C.due(Q,me().st,me().learn,today()).slice(0,ROUND);if(!l.length)return home();start(C.shuf(l),0)}
const opt=o=>Array.isArray(o)?`<span><span class="en" lang="en">${esc(o[0])}</span><span class="ja">${J(o[1])}</span></span>`:`<span class="ja">${J(o)}</span>`;
function ask(){
  if(S.at>=S.list.length)return end();
  const it=S.list[S.at],q=it.q,x=q.x;S.cur=it;S.o=C.options(q);S.ord=C.arrange(place());S.ans=null;S.t=Date.now();
  const h=q.k==='q'?`<p class="en" lang="en">${esc(x.q)}</p><p class="ja">${J(x.qj)}</p>`
   :q.k==='w'?`<p class="sub">この言葉の意味は？ What does this word mean?</p><p class="wd" lang="en">${esc(x.w)}</p><p lang="en" style="font-size:19px">${esc(x.e)}</p>`
   :`<p class="sub" lang="en">What does this Japanese word mean? この言葉の意味は？</p><p class="wd" lang="ja">${jw(x)}</p><p class="ja" lang="ja" style="font-size:19px">${J(x.e)}</p>`;
  show(`<div class="top"><button class="nav" data-a="quit">${two('やめる','Quit')}</button><b>${it.again?two('もう一度','Again'):`${S.done+1}／${S.total}`}</b><span class="sub" style="margin-left:auto">${no(q.n)}</span></div>
  <div class="prog"><i style="width:${S.done/S.total*100}%"></i></div><div class="ask">${h}</div>
  <div class="opts ${q.k==='q'?'long':''}">${S.ord.map((o,i)=>`<button data-a="ans" data-k="${o}"><i>${i+1}</i>${opt(S.o[o])}</button>`).join('')}</div>
  <div id="res"><button class="lk" data-a="ans" data-k="-1">わからない I don’t know</button></div>`);
  if(q.k==='w'&&me().snd)snd(`${q.n}w${q.at}`)}
const put=it=>S.list.splice(Math.min(S.at+4,S.list.length),0,it); // 3 問はさんで、また出す
const txt=o=>Array.isArray(o)?o[0]:plain(o);
function answer(k){
  if(!S||S.ans!==null||Date.now()-S.t<400)return; // 連打よけ
  const it=S.cur,q=it.q,ok=k===0,t=today();S.ans=k;S.t=Date.now();
  if(!it.again){save(u=>{it.prev=u.st[q.i]||null;it.day=t;u.st[q.i]=C.next(it.prev,ok,t);(u.log[t]=u.log[t]||[]).push([q.i,ok?1:0,k<0?'わからない':txt(S.o[k])])},S.who);
    S.done++;if(ok)S.ok++;else S.ng.push(q)}
  if(!ok)put({q,again:true});result()}
function lastLog(u,it){const l=u.log[it.day]||[];for(let i=l.length-1;i>=0;i--)if(l[i][0]===it.q.i)return [l,i];return [l,-1]}
const why=q=>{const x=q.x;return q.k==='q'?`<p lang="en">${esc(x.x)}</p><p class="ja">${J(x.xj)}</p>`
  :q.k==='w'?`<p class="ja"><span class="tag">${POS[x.p]}</span><b>${J(x.m)}</b></p><p lang="en"><b>${esc(x.w)}</b>: ${esc(x.d)}</p><p class="ja">${J(x.j)}</p><p class="ja"><b>覚える Tips</b>　${J(x.t)}</p><button class="nav" style="margin-top:8px" data-a="snd1" data-k="${q.n}e${q.at}">🔊 ${two('例文を聞く','Listen')}</button>`
  :`<p><b>${x.w}</b>　${x.y}・${x.r}</p>${jm(x)}`};
function result(){const it=S.cur,q=it.q,k=S.ans,ok=k===0,st=me().st[q.i];
  document.querySelectorAll('.opts button').forEach(b=>{b.disabled=true;const o=+b.dataset.k;if(o===0){b.classList.add('o');b.firstChild.textContent='○'}else if(o===k){b.classList.add('x');b.firstChild.textContent='×'}});
  $('#res').innerHTML=`<div class="fb ${ok?'ok':'ng'}" role="status"><b>${ok?two('正解','Correct'):k<0?two('答えは ○ の所','See the ○'):two('まちがい','Not quite')}</b><small>${it.again?'もう一度の分は、記録に入れません。Not recorded.':`次は ${md(st.due)} に出ます。Next: ${+st.due.slice(5,7)}/${+st.due.slice(8)}${ok?'':'（この回でも、もう一度）'}`}</small></div>
  <div class="box">${why(q)}</div>
  ${it.again||k<0?'':`<button class="lk" data-a="${ok?'luck':'slip'}">${ok?'まぐれだった（まちがいにする） Lucky guess':'押しまちがえた（取り消して、もう一度出す） Wrong tap'}</button>`}
  <div class="stick"><button class="go" data-a="next">${two('次へ','Next')}</button></div>`}
function luck(){const it=S.cur;save(u=>{u.st[it.q.i]=C.next(it.prev,false,it.day);const [l,i]=lastLog(u,it);if(i>=0){l[i][1]=0;l[i][2]='まぐれ'}},S.who);S.ok--;S.ng.push(it.q);put({q:it.q,again:true});S.at++;ask()}
function slip(){const it=S.cur;save(u=>{if(it.prev)u.st[it.q.i]=it.prev;else delete u.st[it.q.i];const [l,i]=lastLog(u,it);if(i>=0)l.splice(i,1);if(!l.length)delete u.log[it.day]},S.who);
  S.list=S.list.filter((x,i)=>i<=S.at||x.q!==it.q);S.ng=S.ng.filter(x=>x!==it.q);S.done--;put({q:it.q});S.at++;ask()}
const name=q=>q.k==='q'?q.x.q:q.x.w;
const row=(q,m,sub)=>`<div class="card"><div class="hd">${m||''}<b lang="${q.k==='j'?'ja':'en'}" style="font-size:19px">${q.k==='j'?jw(q.x):esc(name(q))}</b><span class="tm">${no(q.n)}</span></div><p class="ja">${q.k==='q'?opt(q.x.o[0]):J(q.x.m)}</p>${sub?`<p class="sub">${sub}</p>`:''}</div>`;
function end(){const s=S;S=null;let left=0,done=false;
  if(s.from){left=C.fresh(Q,me().st,me().learn,s.from).length;if(!left){did(s.from,'q');done=true}}
  show(`<h1>${two('おわり','Finished')}</h1><div class="box"><p style="font-size:22px">${s.total}問のうち <b style="font-size:32px;color:var(--main)">${s.ok}</b>問 正解</p><p class="sub" lang="en">${s.ok} of ${s.total} correct</p></div>
  ${s.ng.length?`<h2>${two('まちがえた問題','Mistakes')}</h2><p class="sub" style="margin-bottom:8px">明日、また出ます。They will come back tomorrow.</p>${s.ng.map(q=>row(q)).join('')}`:''}
  <div class="rows">${s.from?(done?`<button class="go" data-a="step" data-k="t">${two('つぎへ：考える','Next: Think')}</button>`:`<button class="go" data-a="quiz">${two(`のこり ${left}問を つづける`,'Continue')}</button>`):''}<button class="go sec" data-a="home">${two('最初の画面へ','Home')}</button></div>`)}

/* ── 記録を見る ── */
function days(u){const o={};const g=d=>o[d]=o[d]||{st:[],q:0,ok:0};
  for(const n in u.step)for(const [s,j] of stepsOf(+n))if(u.step[n][s])g(u.step[n][s]).st.push([+n,j]);
  for(const d in u.log)for(const x of u.log[d])if(BY[x[0]]){const r=g(d);r.q++;if(x[1])r.ok++}
  return Object.entries(o).sort((a,b)=>a[0]<b[0]?1:-1)}
const stTxt=l=>{const m={};l.forEach(([n,j])=>(m[n]=m[n]||[]).push(j));return Object.entries(m).map(([n,a])=>`${no(+n)} ${a.join('・')}`).join(' ／ ')};
function hist(){const u=me(),l=days(u),w=Object.entries(u.es);
  show(back('もどる','Back','home')+`<h1>${two('毎日の記録','My record')}</h1><p class="sub">${l.length}日分</p>
  ${l.length?`<table><tr><th>日 Date</th><th>やったこと Steps</th><th>クイズ Quiz</th></tr>${l.map(([d,r])=>`<tr><td>${md(d)}</td><td>${stTxt(r.st)||'復習など'}</td><td>${r.q?`${r.q}問中 ${r.ok}問 正解`:'—'}</td></tr>`).join('')}</table>`:'<div class="box">まだ記録がありません。No record yet.</div>'}
  <h2>${two('書いた意見','What I wrote')}</h2>${w.length?w.map(([n,x])=>`<div class="card"><div class="hd"><b>${no(+n)}</b><span class="tm">${md(x.d)}</span></div><p class="sub" lang="en">${esc(EP(n).t[0][0])}</p>${x.en?`<p lang="en" style="white-space:pre-wrap;margin-top:6px">${esc(x.en)}</p>`:''}${x.ja?`<p style="white-space:pre-wrap;margin-top:6px">${esc(x.ja)}</p>`:''}</div>`).join(''):'<div class="box">まだありません。Nothing yet.</div>'}
  <h2>${two('記録をファイルに出す','Export')}</h2><p class="sub">記録は、この機械のこのブラウザの中だけにあります。ときどきファイルに出しておくと安心です。</p>
  <div class="rows"><button class="go sec" data-a="csv">${two('エクセル用','CSV')}</button><button class="go sec" data-a="backup">${two('全部を保存','Backup')}</button><button class="go sec" data-a="restore">${two('ファイルからもどす','Restore')}</button></div><input type="file" id="rf" accept=".json,application/json" hidden>`);
  $('#rf').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)f.text().then(t=>{let d;try{d=JSON.parse(t)}catch(x){}if(!d||d.app!==KEY)return alert('このアプリの記録のファイルではありません。');
    if(confirm('今の記録を消して、ファイルの記録と入れかえます。よいですか。')){save((u,all)=>Object.assign(all,fix(d.data)));home()}})}}
function weak(){const u=me(),a=Q.filter(q=>u.st[q.i]&&u.st[q.i].x>0).sort((p,q)=>u.st[p.i].b-u.st[q.i].b||u.st[q.i].x-u.st[p.i].x);
  show(back('もどる','Back','home')+`<h1>${two('まちがえた問題','My mistakes')}</h1><p class="sub" style="margin-bottom:10px">${a.length}問</p>${a.map(q=>{const s=u.st[q.i];return row(q,'',`${s.n}回中 まちがい ${s.x}回　次は ${md(s.due)}${s.b>=C.MASTER?'　おぼえた':''}`)}).join('')||'<div class="box">まだありません。Nothing yet.</div>'}`)}
function file(n,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function csv(){const u=me(),r=[['日','回','種類','問題','正解','選んだ答え']];for(const d of Object.keys(u.log).sort())for(const x of u.log[d]){const q=BY[x[0]];if(q)r.push([d,no(q.n),{q:'内容',w:'英語の言葉',j:'日本語の言葉'}[q.k],name(q),x[1]?'○':'×',x[2]])}
  for(const n in u.es)r.push([u.es[n].d,no(+n),'意見',EP(n).t[0][0],'',[u.es[n].en,u.es[n].ja].filter(Boolean).join('\n')]);
  return '\ufeff'+r.map(x=>x.map(C.csvCell).join(',')).join('\r\n')+'\r\n'}

/* ── ボタン ── */
const reveal=b=>{const m=b.nextElementSibling;m.hidden=false;b.hidden=true};
const set=(k,v)=>{save(u=>{u[k]=v});home()};
const A={debate:()=>$('#dt').scrollIntoView(),home,review,quiz,hist,weak,luck,slip,next:()=>{S.at++;ask()},
  open:k=>open(+k),step:k=>{flush();S=null;V.s=k;page()},fin,learn:k=>set('learn',k),ruby:k=>set('ruby',k==='1'),snd:k=>set('snd',k==='1'),
  view:k=>{save(u=>{u.view=k});$('#wrap').className=k==='both'?'':'only-'+k;document.querySelectorAll('[data-a=view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k))},
  mean:(k,b)=>reveal(b),allmean:(k,b)=>{document.querySelectorAll('.op').forEach(reveal);b.hidden=true},
  snd1:k=>snd(k),line:k=>{snd(V.n+k);btnAll();mark(k);au.onended=()=>mark(-1)},all:playAll,
  kw:k=>{const [n,w]=k.split('|'),x=EP(+n).j.find(y=>y.w===w);dlg.innerHTML=`<p><span class="wd">${x.w}</span>　${x.y}・${x.r}</p>${jm(x)}<button class="go" style="margin-top:14px" data-a="shut">${two('とじる','Close')}</button>`;dlg.showModal()},shut:()=>dlg.close(),
  from:k=>A.jump(k,null,0),
  jump:(k,b,back=3)=>{const e=EP(V.n),[m,s]=k.split(':').map(Number),t=Math.max(0,m*60+s-back),v=$('#vbox');if(!v.hidden){ytGo(e.v,t);v.scrollIntoView({block:'center'})}else window.open(yt(e,t),'_blank','noopener')},
  ans:k=>answer(+k),quit:()=>{const n=S.from;S=null;n?open(n,'q'):home()},
  csv:()=>file(`てつがくノート_${today()}.csv`,csv(),'text/csv'),backup:()=>file(`てつがくノート_記録_${today()}.json`,JSON.stringify({app:KEY,data:load()}),'application/json'),restore:()=>$('#rf').click()};
function hit(e){const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a;
  if(['next','luck','slip'].includes(a)&&(!S||S.ans===null||Date.now()-S.t<400))return; // 答えてすぐの 2 回目は受けない
  A[a](b.dataset.k,b)}
app.parentNode.addEventListener('click',hit);dlg.addEventListener('click',e=>e.target===dlg?dlg.close():hit(e));
addEventListener('keydown',e=>{if(!S||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;
  if(S.ans===null&&/^[1-4]$/.test(e.key))answer(S.ord[e.key-1]);
  else if(S.ans!==null&&e.key==='Enter'&&!(document.activeElement&&document.activeElement.dataset.a)){e.preventDefault();if(Date.now()-S.t>=400)A.next()}});
home();
