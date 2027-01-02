/* フランス語の作文（紙に書いて くり返す）。記録はこの端末に残し、つないだ端末だけ「理奈の記録」の表にも送る（送る部品は ../rina-manabi/kiroku.js） */
const KEY='rina-delf-sakubun-v1',$=document.getElementById('app'),BY=Object.fromEntries(OTEHON.map(x=>[x.id,x]));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const R=s=>esc(s).replace(/\{([^|}]+)\|([^}]+)\}/g,'<ruby>$1<rt>$2</rt></ruby>'),bare=s=>s.replace(/\{([^|}]+)\|[^}]+\}/g,'$1');
const accent=s=>esc(s).replace(/[àâçéèêëîïôûùœÀÂÇÉÈÊÎÔŒ]/g,'<u>$&</u>');
const day=(d=new Date())=>Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))/864e5);
const EXAM=day(new Date(2027,2,21)),GAP=[3,7,14,30];
const STEP=['{読|よ}む・{聞|き}く','{見|み}て うつす','ヒントで {書|か}く','{訳|やく}だけで {書|か}く','ぜんぶ {書|か}く'];
let S=load(),open=0;
function load(){let o={};try{o=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}return{L:{},B:{},log:{},me:null,cur:null,wait:null,W:[],tsu:null,...o}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast('{記録|きろく}が できませんでした')}}
const L=id=>S.L[id]||(S.L[id]={st:0,due:0,box:0});
const me=()=>S.me||(typeof WATASHI!=='undefined'?WATASHI:null);
/* 8 番の署名の名字は、この端末に入れた「わたしのこと」から出す（公開するファイルには入れない） */
for(const x of OTEHON)for(const s of x.s)s.g=s.f.replace(/\n/g,' ');  /* 表に送るのは、名字を足す前の文 */
{const s=BY[8].s.at(-1),n=(me()||{}).nom;if(n)s.f+=' '+n[0].toUpperCase()+n.slice(1).toLowerCase()}
const go=(a,t,c='')=>`<button class="go ${c}" data-a="${a}">${R(t)}</button>`;
const say=a=>`<button class="say" data-a="say:${a}" aria-label="声を聞く">🔊</button>`;
/* ── 理奈の記録（表）へ。「わたしのこと」の中身は送らない。ok が null のものは、正解の割合に数えない ── */
const rk=(id,q,mo,ok=null,c='',i='')=>{if(window.RK)RK.log('フランス語の作文',id?id+'. '+BY[id].t:'まとめ',q,mo,ok,c,'sakubun-'+(id||0)+(i===''?'':'-'+(i+1)))};
/* 進み具合は、前に送ったときから変わっていたら 1 行送る（今までに進んだ分も、これで届く） */
function susumi(){if(!window.RK)return;const t=OTEHON.filter(x=>S.L[x.id]&&(S.L[x.id].st||S.L[x.id].box)).map(x=>x.id+'='+(S.L[x.id].box?'5/5':S.L[x.id].st+'/5')).join(' ');if(!t)return;
  const q=t+'、やりなおす文 '+Object.keys(S.B).length+'、写真のチェックまち '+S.W.filter(w=>!w.r).length,k=day()+q;if(S.su===k)return;S.su=k;save();rk(0,q,'進み具合')}
const wrote=n=>{S.log[day()]=(S.log[day()]||0)+n};
const top_=(b='home',t='もどる',r='')=>`<div class="top"><button class="nav" data-a="${b}">← ${R(t)}</button><span class="r">${r}</span></div>`;
let atHome=false;
function show(h){atHome=false;$.innerHTML=h;scrollTo(0,0)}
function toast(t){const e=document.getElementById('toast');e.innerHTML=R(t);e.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',3200)}
const P=new Audio();function speak(a){P.src='audio/'+a+'.mp3';P.play().catch(()=>{})}

const matsu=id=>S.wait&&S.wait.id===id||S.W.some(w=>w.id===id);
/* ── きょう やること ── */
const badDue=()=>Object.keys(S.B).filter(k=>S.B[k]<=day());
function nextLetter(){
  const t=day(),on=OTEHON.filter(x=>S.L[x.id]&&S.L[x.id].st>0&&!matsu(x.id)),due=on.filter(x=>L(x.id).due<=t).sort((a,b)=>L(a.id).due-L(b.id).due||b.star-a.star)[0];
  return due||OTEHON.filter(x=>!matsu(x.id)&&(!S.L[x.id]||!S.L[x.id].st)).sort((a,b)=>b.star-a.star||a.id-b.id)[0]||null;
}
function home(){
  const G=S.W.filter(w=>w.r),M=S.W.filter(w=>!w.r), b=badDue(),n=nextLetter(),d=EXAM-day(),c=S.cur;
  show(`<div class="top"><a class="nav" href="../rina-home/">← ${R('{理奈|りな}の{勉強|べんきょう}')}</a></div>
  <h1>${R('フランス{語|ご}の {作文|さくぶん}')}</h1><p class="sub">${R('{紙|かみ}に {書|か}いて、くり{返|かえ}して おぼえます。{紙|かみ}と えんぴつを {用意|ようい}しよう。')}</p>
  <div class="box stat"><span>${R('きょう {紙|かみ}に {書|か}いた')}<b>${S.log[day()]||0}</b>${R('{文|ぶん}')}</span>${d>0?`<span>${R('{試験|しけん}まで あと')}<b>${d}</b>${R('{日|にち}')}</span>`:''}</div>
  ${G.map(w=>`<div class="box hi"><b>${R('{作文|さくぶん}の {結果|けっか}が とどきました')}</b><div class="rows">${go('kekka:'+w.rid,BY[w.id].t+'の {結果|けっか}を {見|み}る')}</div></div>`).join('')}
  ${M.length?`<div class="box"><b>${R('{写真|しゃしん}の チェックまち')}</b>：${M.map(w=>R(BY[w.id].t)).join('、')}<button class="lk" data-a="mite">${R('{結果|けっか}が とどいたか {見|み}る')}</button></div>`:''}
  ${c?go('resume','つづきから（'+(c.bad?'まちがえた {文|ぶん}':BY[c.id].t)+'）'):''}
  ${S.wait?`<div class="box hi"><b>${R('{写真|しゃしん}の チェックまち')}</b>：${R(BY[S.wait.id].t)}<div class="rows">${go('photo','{結果|けっか}を {入|い}れる','sec')}</div></div>`:''}
  ${b.length?`<div class="rows">${go('bad','まえに まちがえた {文|ぶん}（'+b.length+'）',c?'sec':'')}</div>`:''}
  ${n?`<div class="rows">${go('start:'+n.id,'つぎの {練習|れんしゅう}：'+n.t+'（'+STEP[L(n.id).st]+'）',c||b.length||G.length?'sec':'')}</div>`:''}
  <h2>${R('お{手本|てほん}（★は {先|さき}に おぼえる）')}</h2><div class="ls">${[...OTEHON].sort((a,b)=>b.star-a.star||a.id-b.id).map(x=>{const r=S.L[x.id]||{st:0,box:0},k=r.box?5:r.st;return`<button data-a="letter:${x.id}"><b>${x.star?'★ ':''}${x.id}. ${R(x.t)}</b><small>${k===5?R('{最後|さいご}まで {書|か}けた'):R('つぎ：'+STEP[r.st])}</small><div class="dots">${[0,1,2,3,4].map(i=>`<i class="${i<k?'d':''}"></i>`).join('')}</div></button>`}).join('')}</div>
  <h2>${R('{問題|もんだい}1の {練習|れんしゅう}')}</h2><div class="rows">${go('form','{用紙|ようし}に {自分|じぶん}の ことを {書|か}く','sec')}</div>
  <p class="sub" style="text-align:center"><button class="lk" data-a="set">${R('おうちの {人|ひと}むけ（わたしのこと・{記録|きろく}）')}</button></p>`);
  atHome=true;susumi()}
function letter(id){const x=BY[id],r=S.L[id]||{st:0};
  show(top_()+`<h1>${x.star?'★ ':''}${R(x.t)}</h1><p>${R(x.sc)}</p><p class="sub">${x.w}${R('{語|ご}')}</p>
  <div class="ls" style="margin-top:12px">${STEP.map((s,i)=>`<button data-a="step:${id}:${i}" ${i===r.st?'style="border:2px solid var(--main)"':''}><b>${i+1}. ${R(s)}</b><small>${R(['{声|こえ}と いっしょに {読|よ}む','{見|み}ながら {紙|かみ}に 1{文|ぶん}ずつ {書|か}く','{頭|あたま}の {文字|もじ}だけ {見|み}て {書|か}く','{日本語|にほんご}だけ {見|み}て {書|か}く','{本番|ほんばん}の ように、{手紙|てがみ}を まるごと {書|か}く'][i])}</small></button>`).join('')}</div>
  <div class="rows">${go('print:'+id,'{練習|れんしゅう}の {紙|かみ}を {印刷|いんさつ}する','sec')}</div>`)}

/* ── 1 文ずつ（うつす・ヒント・訳だけ・まちがえた文） ── q の 1 つ：[手紙, 文の番号] */
function start(id,st){
  if(st===0)return read(id);
  S.cur=st===4?{id,st,t0:Date.now(),m:{}}:{id,st,q:BY[id].s.map((_,i)=>[id,i]),n:BY[id].s.length,miss:[],done:0};
  save();resume()}
function startBad(){const q=badDue().slice(0,12).map(k=>k.split('-').map(Number));if(!q.length)return home();S.cur={bad:1,st:3,q,n:q.length,miss:[],done:0};save();resume()}
function resume(){open=0;const c=S.cur;if(!c)return home();c.st===4?(c.seen?check():whole()):ask()}
function read(id){const x=BY[id];show(top_('letter:'+id)+`<h1>${R(x.t)}</h1><p class="sub">${R('🔊を おして、{声|こえ}の あとに つづけて {読|よ}もう。{色|いろ}の ついた {文字|もじ}は、{点|てん}や {形|かたち}に {気|き}を つける。')}</p><div class="box">${x.s.map((s,i)=>`<div class="sen"><span class="no">${i+1}</span><div><div class="fr" lang="fr">${accent(s.f)}</div><div class="ja">${R(s.j)}</div>${s.m?`<div class="memo">💡 ${R(s.m)}</div>`:''}</div>${say(s.a)}</div>`).join('')}</div><div class="rows">${go('readok:'+id,'{読|よ}めた。つぎは {紙|かみ}に うつす')}</div>`)}
const hint=f=>f.replace(/[A-Za-zÀ-ÿŒœ]+/g,(w,i)=>w.length<2?w:w[0]+'_'.repeat(w.length-1));
let at=0;
function ask(){
  const c=S.cur;if(!c.q.length)return end();const [id,i]=c.q[0],s=BY[id].s[i],cp=c.st===1;at=Date.now();
  show(top_('quit','やめる',R(c.bad?'まちがえた {文|ぶん}':STEP[c.st]))+`<div class="prog"><i style="width:${c.done/c.n*100}%"></i></div>
  <div class="box"><p class="ja">${R(s.j)}</p>${cp?`<p class="fr" lang="fr">${accent(s.f)}</p>${s.m?`<p class="memo">💡 ${R(s.m)}</p>`:''}<p>${say(s.a)}</p>`:c.st===2?`<p class="fr" lang="fr" style="letter-spacing:.08em">${esc(hint(s.f))}</p>`:''}${c.bad?`<p class="sub">${R(BY[id].t)}</p>`:''}</div>
  <p>✏️ ${R(cp?'{紙|かみ}に うつして、{声|こえ}に {出|だ}して {読|よ}もう。':'フランス{語|ご}で {紙|かみ}に {書|か}こう。')}</p>
  <div class="rows">${cp?go('ok','{書|か}けた'):go('ans','{書|か}いた。{答|こた}えを {見|み}る')}</div>${S.undo?`<button class="lk" data-a="undo">${R('1つ {前|まえ}に もどる')}</button>`:''}`);
  if(cp)speak(s.a)}
function ans(){const c=S.cur,[id,i]=c.q[0],s=BY[id].s[i];at=Date.now();
  show(top_('quit','やめる')+`<div class="prog"><i style="width:${c.done/c.n*100}%"></i></div><div class="box"><p class="fr" lang="fr">${accent(s.f)}</p><p class="ja" style="font-size:18px">${R(s.j)}</p>${s.m?`<p class="memo">💡 ${R(s.m)}</p>`:''}<p>${say(s.a)}</p></div>
  <p>${R('{紙|かみ}と くらべよう。つづり、é や ç の {点|てん}、コンマも {見|み}る。1つでも ちがったら ×。')}</p><div class="rows">${go('mk:1','○ ぜんぶ おなじ','o')}${go('mk:0','× ちがった','x')}</div><p class="sub">${R('×の ときは、{正|ただ}しい {文|ぶん}を {紙|かみ}に 1{回|かい} {書|か}いてから おしてね。この {回|かい}の {最後|さいご}に もう{一度|いちど} {出|で}ます。')}</p>`);speak(s.a)}
function mark(ok){if(Date.now()-at<400)return;const u=JSON.stringify({B:S.B,cur:S.cur,log:S.log}),c=S.cur,e=c.q.shift(),k=e.join('-');
  wrote(1);rk(e[0],BY[e[0]].s[e[1]].g,c.bad?'まちがえた文のやりなおし':STEP[c.st],c.st===1?null:!!ok,'',e[1]);
  if(c.st!==1){if(ok){if(!c.miss.includes(k)&&S.B[k]<=day())delete S.B[k]}else{if(!c.miss.includes(k))c.miss.push(k);S.B[k]=day()+2;c.q.push(e)}}
  if(ok)c.done++;S.undo=u;save();ask()}
function end(){const c=S.cur,n=c.miss.length;S.cur=null;S.undo=null;
  if(!c.bad){const r=L(c.id);if(c.st===r.st){if(!n){r.st++;r.due=day()+(c.st===1?0:1)}else r.due=day()+2}}
  rk(c.bad?0:c.id,'おわり。はじめに ちがった文 '+n+' / '+c.n,c.bad?'まちがえた文のやりなおし':STEP[c.st]);
  save();show(`<h1>${R('{最後|さいご}まで {書|か}けました')}</h1><div class="box"><p class="ja">${n?R('はじめに ちがった {文|ぶん}：')+n+R('。2{日後|ふつかご}に もう{一度|いちど} {出|で}ます。'):R('ぜんぶ 1{回|かい}で {合|あ}いました。')}</p>${n?c.miss.map(k=>{const[a,i]=k.split('-');return`<p class="fr" lang="fr" style="font-size:20px">${accent(BY[a].s[i].f)}</p>`}).join(''):''}</div>
  <p>${R('きょう {紙|かみ}に {書|か}いた {文|ぶん}：')}<b>${S.log[day()]||0}</b></p><div class="rows">${!c.bad&&!n?go('step:'+c.id+':'+L(c.id).st,'つぎへ：'+STEP[L(c.id).st]):''}${go('home','{最初|さいしょ}の {画面|がめん}へ','sec')}</div>`)}

/* ── 手紙をまるごと ── */
const code=id=>'作文'+id;
function whole(){const c=S.cur,x=BY[c.id];
  show(top_('quit','やめる',R('ぜんぶ {書|か}く'))+`<h1>${R(x.t)}</h1><div class="box"><p class="ja">${R(x.sc)}</p><ul class="pt">${x.pt.map(p=>`<li>${R(p)}</li>`).join('')}</ul></div>
  <div class="box hi"><p>${R('{紙|かみ}の {上|うえ}に「<>」と {書|か}く。').replace('&lt;&gt;','<b>'+R('{作文|さくぶん}'+c.id)+'</b>')}</p><p>${R('はじめの あいさつから、{最後|さいご}の {名前|なまえ}まで。{40|よんじゅう}{語|ご}より {多|おお}く {書|か}こう。')}</p></div>
  <div class="rows">${go('send','📷 {書|か}きおわった。{写真|しゃしん}で チェックして もらう')}${go('seen','{自分|じぶん}で お{手本|てほん}と くらべる','sec')}</div>`)}
function check(){const c=S.cur,x=BY[c.id],m=Math.max(1,Math.round(((c.t1||Date.now())-c.t0)/6e4)),n=Object.keys(c.m).length;
  show(top_('quit','やめる')+`<h1>${R('お{手本|てほん}と くらべる')}</h1><p class="sub">${R('お{手本|てほん}は ')}${x.w}${R('{語|ご}')}${m<=90?'・'+R('かかった {時間|じかん} {約|やく}')+m+R(/[013468]$/.test(m)?'{分|ぷん}':'{分|ふん}'):''}</p>
  <h2>${R('{自分|じぶん}で {丸|まる}つけする')}</h2><div class="box">${x.s.map((s,i)=>`<div class="sen"><span class="no">${i+1}</span><div><div class="fr" lang="fr">${accent(s.f)}</div><div class="ja">${R(s.j)}</div></div><div class="ox"><button class="a ${c.m[i]===1?'on':''}" data-a="ox:${i}:1" aria-label="${i+1} まる">○</button><button class="b ${c.m[i]===0?'on':''}" data-a="ox:${i}:0" aria-label="${i+1} ばつ">×</button></div></div>`).join('')}</div>
  <div class="rows">${go('rec','{記録|きろく}する（'+n+' / '+x.s.length+'）')}</div>`)}
function record(id,m,w){ /* m：文の番号(0から)→1/0 */
  const r=L(id),x=BY[id];let ng=0;for(let i=0;i<x.s.length;i++){const k=id+'-'+i;if(m[i]===0){S.B[k]=day()+2;ng++}else if(m[i]===1)delete S.B[k];
    if(m[i]===0||m[i]===1){const d=w&&w.r&&(w.r.naosu||[]).find(d=>d.n===i+1);rk(id,x.s[i].g,'ぜんぶ書く（'+(w?'写真でチェック':'自分で丸つけ')+'）',!!m[i],d?d.kaita:'',i)}}
  rk(id,'おわり。× の文 '+ng+' / '+x.s.length,'ぜんぶ書く（'+(w?'写真でチェック':'自分で丸つけ')+'）');
  r.st=4;if(!ng){r.due=day()+GAP[Math.min(r.box,3)];r.box++}else{r.due=day()+2}
  save();show(`<h1>${R('{記録|きろく}しました')}</h1><div class="box"><p class="ja">${ng?R('×の {文|ぶん}：')+ng+R('。2{日後|ふつかご}に もう{一度|いちど} {出|で}ます。'):R('ぜんぶ ○です。')+(r.due-day())+R('{日後|にちご}に もう{一度|いちど} {書|か}こう。')}</p></div><div class="rows">${go('home','{最初|さいしょ}の {画面|がめん}へ')}</div>`)}
/* ── 写真のチェック ── */
function ask_text(id){const x=BY[id];return`フランス語の作文（DELF Prim A1、紙に手書き）のチェックをおねがいします。写真の紙は「${code(id)}：${bare(x.t)}」です。
お題：${bare(x.sc)}
書くこと：${x.pt.map(bare).join('／')}
お手本：
${x.s.map((s,i)=>(i+1)+'. '+s.f.replace(/\n/g,' ')+'（'+bare(s.j).replace(/\n/g,' ')+'）').join('\n')}
やり方：
・まず、書いてあるとおりに書き写してください。読めない字は勝手に直さず「?」にしてください。
・お手本とちがっても、意味が伝わり、フランス語として正しければ ○。つづり・アクセント記号・動詞の形・男女や数の一致がまちがっていたら ×。文がないときも ×。
・× の文は「書いた文 → 正しい文」と、理由を小学生にも分かる日本語で 1 行。
・語数（40 語以上か）、書くことが全部入っているか、あいさつと名前があるかも見てください。
・よくできた所を 1 つ。
・最後に、次の形で 1 行だけ書いてください（アプリに入れます）。読めない文は「3?」とします。
採点 ${code(id)} ${x.s.map((_,i)=>(i+1)+'○').slice(0,3).join(' ')} …（${x.s.length} まで）`}
function photo(){const w=S.wait;if(!w)return home();
  show(top_()+`<h1>📷 ${R('{写真|しゃしん}で チェック')}</h1><p>${R(BY[w.id].t)}</p><div class="box"><p><b>1.</b> ${R('{紙|かみ}を {明|あか}るい {所|ところ}で、{真上|まうえ}から とる。')}</p><p><b>2.</b> ${R('{写真|しゃしん}を Claude に {送|おく}る。いっしょに {送|おく}る {文|ぶん}は、この ボタンで コピー。')}</p><div class="rows">${go('copy','{頼|たの}む {文|ぶん}を コピー','sec')}</div>
  <p><b>3.</b> ${R('{返事|へんじ}の {最後|さいご}の「{採点|さいてん}」の {行|ぎょう}を、ここに はる。')}</p><textarea id="pin" rows="3" aria-label="採点の行" placeholder="採点 ${code(w.id)} 1○ 2× 3○ …"></textarea><div class="rows">${go('paste','{記録|きろく}する')}</div></div>
  <button class="lk" data-a="self">${R('やっぱり {自分|じぶん}で {丸|まる}つけする')}</button>`)}
/* タブレットから写真を送る（つないだ端末だけ。つないでいないときは、上の コピーの やり方） */
const okUrl=u=>/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(u)||/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&/^http:\/\/127\.0\.0\.1:\d+\/$/.test(u);
async function post(o,ms=25000){const c=new AbortController(),w=setTimeout(()=>c.abort(),ms);try{return await(await fetch(S.tsu.u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({k:S.tsu.k,...o}),signal:c.signal})).json()}finally{clearTimeout(w)}}
let PH=[],rid='',busy=false;
function cam(){const c=S.cur;if(!c||c.st!==4)return home();
  show(top_('camback','もどる')+`<h1>📷 ${R('{写真|しゃしん}を {送|おく}る')}</h1><p>${R(BY[c.id].t)}</p><p class="sub">${R('{紙|かみ}を {明|あか}るい {所|ところ}に おいて、{真上|まうえ}から とる。{字|じ}が ぜんぶ {入|はい}るように。3{枚|まい}まで。')}</p>
  ${PH.length?`<div class="ph">${PH.map((p,i)=>`<figure><img src="data:image/jpeg;base64,${p}" alt="${i+1}まい目"><button class="lk" data-a="phx:${i}">${R('{消|け}す')}</button></figure>`).join('')}</div><p>${R('{字|じ}は {読|よ}めますか。ぼやけて いたら、{消|け}して とりなおそう。')}</p>`:''}
  ${PH.length<3?`<div class="rows"><label class="go ${PH.length?'sec':''}">📷 ${R(PH.length?'もう1{枚|まい} とる':'{写真|しゃしん}を とる')}<input type="file" accept="image/*" capture="environment" data-ph></label><label class="go sec">${R('とってある {写真|しゃしん}から えらぶ')}<input type="file" accept="image/*" multiple data-ph></label></div>`:''}
  ${PH.length?`<div class="rows">${go('okuru','この {写真|しゃしん}を {送|おく}る')}</div>`:''}<p id="om" role="status"></p>`)}
async function small(f){const u=URL.createObjectURL(f);try{const im=new Image();im.src=u;await im.decode();let w=im.naturalWidth,h=im.naturalHeight,z=Math.min(1,1700/Math.max(w,h));const c=document.createElement('canvas');c.width=Math.round(w*z);c.height=Math.round(h*z);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);for(const q of[.8,.65,.5,.35]){const d=c.toDataURL('image/jpeg',q).split(',')[1];if(d.length<9e5)return d}throw 0}finally{URL.revokeObjectURL(u)}}
document.addEventListener('change',async e=>{if(!e.target.matches('[data-ph]'))return;const F=[...e.target.files].slice(0,3-PH.length);for(const f of F)try{PH.push(await small(f));rid=''}catch(x){toast('この {写真|しゃしん}は {読|よ}めませんでした。もう{一度|いちど} とってね')}cam()});
async function okuru(){if(busy||!PH.length||!S.cur)return;busy=true;const c=S.cur,m=document.getElementById('om');m.innerHTML=R('{送|おく}っています…');rid=rid||'s'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8);let e='net';
  try{const r=await post({a:'s',id:rid,no:c.id,p:PH},90000);e=r.ok?'':r.e}catch(x){}busy=false;
  if(e){const t=R(e==='key'?'つながりません。おうちの {人|ひと}に {知|し}らせてね。':e==='full'?'チェックまちが いっぱいです。おうちの {人|ひと}に {知|し}らせてね。':'{送|おく}れませんでした。もう{一度|いちど}「{送|おく}る」を おしてね。'),q=document.getElementById('om');if(q)q.innerHTML=t;else toast('{送|おく}れませんでした');return}
  if(!c.seen)wrote(BY[c.id].s.length);S.W=S.W.filter(w=>w.id!==c.id);S.W.push({id:c.id,rid,t:Date.now(),r:null});if(S.cur===c||S.cur&&S.cur.id===c.id&&S.cur.st===4)S.cur=null;PH=[];rid='';save();rk(c.id,'手紙を書いて、写真を送った','ぜんぶ書く（写真でチェック）');
  show(`<h1>${R('{送|おく}りました')}</h1><div class="box"><p class="ja">${R('{結果|けっか}が とどいたら、{最初|さいしょ}の {画面|がめん}に {出|で}ます。{待|ま}たないで、つぎの {練習|れんしゅう}を しても いいよ。')}</p></div><div class="rows">${go('home','{最初|さいしょ}の {画面|がめん}へ')}</div>`)}
async function uke(say){const M=S.W.filter(w=>!w.r);if(!S.tsu||!M.length)return;let n=0;
  try{const r=await post({a:'get',ids:M.map(w=>w.rid)});if(!r.ok)throw 0;for(const x of r.r){const w=S.W.find(w=>w.rid===x.id);try{const b=JSON.parse(x.body);if(w&&!w.r&&b.saiten){w.r=b;n++}}catch(z){}}if(n){save();if(atHome)home()}else if(say)toast('まだ とどいて いません')}catch(z){if(say)toast('つながりませんでした。{後|あと}で もう{一度|いちど} {見|み}てね')}}
addEventListener('online',()=>uke());document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')uke()});setInterval(()=>{if(atHome&&document.visibilityState==='visible')uke()},60000);
function kekka(k){const w=S.W.find(w=>w.rid===k);if(!w||!w.r)return home();const b=w.r,x=BY[w.id],m=w.m||(w.m=parse('採点 作文'+w.id+' '+b.saiten,w.id)||{}),D=Object.fromEntries((b.naosu||[]).map(d=>[d.n-1,d])),no=Object.values(m).filter(v=>v===1).length,miss=x.s.map((_,i)=>i).filter(i=>m[i]===undefined||w.q&&w.q.includes(i));w.q=miss;
  show(top_()+`<h1>${R('{結果|けっか}')}：${R(x.t)}</h1><div class="box hi"><p class="ja">⭐ ${R(b.yokatta||'')}</p></div><p>○ <b>${no}</b> ／ ${x.s.length}</p>${b.hitokoto?`<div class="box"><p>${R(b.hitokoto)}</p></div>`:''}
  <div class="box">${x.s.map((s,i)=>{const d=D[i];return miss.includes(i)?`<div class="sen"><span class="no">${i+1}</span><div><div class="memo">${R('{写真|しゃしん}で {字|じ}が {読|よ}めませんでした。{紙|かみ}と くらべて、○か × を おしてね。')}</div><div class="fr" lang="fr">${accent(s.f)}</div></div><div class="ox"><button class="a ${m[i]===1?'on':''}" data-a="kox:${k}:${i}:1" aria-label="${i+1} まる">○</button><button class="b ${m[i]===0?'on':''}" data-a="kox:${k}:${i}:0" aria-label="${i+1} ばつ">×</button></div></div>`:`<div class="sen"><span class="no">${i+1}</span><div>${d?`<div class="ja">× ${R('{書|か}いた {文|ぶん}')}</div><div class="fr" lang="fr" style="color:var(--ng)">${esc(d.kaita)}</div><div class="ja">${R('{正|ただ}しい {文|ぶん}')}</div><div class="fr" lang="fr" style="color:var(--ok)">${accent(d.tadashii)}</div><div class="memo">💡 ${R(d.wake)}</div>`:`<div class="fr" lang="fr">○ ${accent(s.f)}</div>`}</div>${say(s.a)}</div>`}).join('')}</div>
  <p>${R((b.naosu||[]).length?'× の {文|ぶん}を、{正|ただ}しい {形|かたち}で {紙|かみ}に 1{回|かい}ずつ {書|か}こう。':'')}</p><div class="rows">${go('krec:'+k,(b.naosu||[]).length?'{書|か}いた。{記録|きろく}する':'{記録|きろく}する')}</div>`);save()}
{const m=location.hash.match(/^#tsunagu=([\w-]+)$/);if(m){history.replaceState(null,'',location.pathname+location.search);tsunagu(m[1])}}
function tsunagu(c){let z=null;try{z=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(c.replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0))))}catch(e){}if(!z||!okUrl(z.u)||!z.k)return toast('つなぐ リンクが {正|ただ}しくないようです'),false;
  if(z.n){try{const o=JSON.parse(localStorage.getItem('rinam-okuri'))||{};localStorage.setItem('rinam-okuri',JSON.stringify({id:Math.random().toString(36).slice(2,8),done:{},at:0,err:'',...(o.k===z.k?o:{}),u:z.u,k:String(z.k),n:String(z.n)}))}catch(e){return toast('つながりませんでした'),false}if(window.RK)RK.sync();setTimeout(()=>toast('つながりました。{記録|きろく}が {表|ひょう}に とどきます'),50);return true}  /* 「理奈の記録」のリンク（名前つき）は、写真の つなぎ先と 別 */
  S.tsu={u:z.u,k:String(z.k)};save();setTimeout(()=>toast('つながりました。{写真|しゃしん}を {送|おく}れます'),50);return true}
function parse(t,id){const n=BY[id].s.length,l=t.normalize('NFKC').split('\n').map(x=>x.match(/採点\s*作文\s*(\d+)[\s::]+(.*)/)).filter(x=>x&&+x[1]===id).pop();if(!l)return null;
  const m={};for(const[,a,b]of l[2].matchAll(/(\d+)\s*([○〇◯oO×✕✖xX?])/g))if(+a>=1&&+a<=n&&b!=='?')m[a-1]=/[○〇◯oO]/.test(b)?1:0;return Object.keys(m).length?m:null}

/* ── 問題1 ── */
const F=[['Nom','nom','{名字|みょうじ}','{大文字|おおもじ}で'],['Prénom','prenom','{名前|なまえ}',''],['Date de naissance','naissance','{生年月日|せいねんがっぴ}','{日|ひ}／{月|つき}／{年|とし} の {順|じゅん}'],['Nationalité','nationalite','{国籍|こくせき}','{女|おんな}の {子|こ}なので japonaise'],['Adresse','adresse','{住所|じゅうしょ}',''],['Ville','ville','{町|まち}',''],['Pays','pays','{国|くに}',''],['Langue parlée','langue','{話|はな}す {言葉|ことば}',''],['Sport préféré','sport','{好|す}きな スポーツ',''],['Couleur préférée','couleur','{好|す}きな {色|いろ}',''],['Animal préféré','animal','{好|す}きな {動物|どうぶつ}','']];
const DEF={nationalite:'japonaise',pays:'Japon',langue:'le japonais',sport:'le tennis',couleur:'le bleu',animal:'le chat'};
function form(a){const w=me(),v=k=>(w&&w[k])||DEF[k]||'';
  show(top_()+`<h1>${R('{用紙|ようし}に {書|か}く')}</h1><p class="sub">${R('フランス{語|ご}を {見|み}て、{自分|じぶん}の ことを {紙|かみ}に {書|か}こう。')}</p>${w?'':`<div class="box hi">${R('{名前|なまえ}や {生年月日|せいねんがっぴ}が まだ ありません。おうちの {人|ひと}に {入|い}れて もらってね。')}<div class="rows">${go('set','{入|い}れる','sec')}</div></div>`}
  <div class="box">${F.map(([f,k,j,m])=>`<div class="sen"><div><div class="fr" lang="fr">${f} :</div>${a?`<div class="ja">${R(j)}${m?'（'+R(m)+'）':''}</div><div class="fr" style="color:var(--ok)">${esc(v(k))||'—'}</div>`:''}</div></div>`).join('')}</div>
  <div class="rows">${a?go('formok','{書|か}けた')+go('form','もう{一度|いちど}','sec'):go('formans','{書|か}いた。{答|こた}えを {見|み}る')}</div>`)}
function set(){const w=me()||{};
  show(top_()+`<h1>${R('わたしのこと')}</h1><p class="sub">${R('この {端末|たんまつ}の {中|なか}だけに {残|のこ}ります。ほかの {人|ひと}には {見|み}えません。')}</p><div class="box">${F.map(([f,k,j])=>`<label>${f}（${R(j)}）<input id="w_${k}" value="${esc(w[k]||DEF[k]||'')}" autocomplete="off" ${k==='naissance'?'placeholder="日/月/年"':''}></label>`).join('')}<div class="rows">${go('saveme','{保存|ほぞん}する')}</div></div>
  <h2>${R('{写真|しゃしん}を {送|おく}る ための せってい')}</h2><div class="box"><p>${R(S.tsu?'この {端末|たんまつ}は つながっています。':'まだ つながっていません。「つなぐ リンク」を ここに はってください。')}</p><label><input id="tl" autocomplete="off" aria-label="つなぐリンク" placeholder="https://…#tsunagu=…"></label><div class="rows">${go('tl',S.tsu?'つなぎなおす':'つなぐ','sec')}</div></div>
  <h2>${R('{記録|きろく}')}</h2><div class="box"><p>${R(window.RK&&RK.con()?'{記録|きろく}は {表|ひょう}にも とどいています。'+(RK.mada()?'（まだ {送|おく}って いない {分|ぶん} '+RK.mada()+'）':''):'{記録|きろく}は、この {端末|たんまつ}の {中|なか}だけに あります。{記録|きろく}の「つなぐ リンク」も、{上|うえ}の らんに はれます。')}</p><p>${R('{最近|さいきん}7{日|にち}に {紙|かみ}に {書|か}いた {文|ぶん}')}</p>${[6,5,4,3,2,1,0].map(i=>{const d=new Date((day()-i)*864e5);return`<p>${d.getUTCMonth()+1}/${d.getUTCDate()}　<b>${S.log[day()-i]||0}</b></p>`}).join('')}</div>`)}

/* ── 印刷 ── */
function print_(id){const x=BY[id],h=`<h1>${code(id)}　${R(x.t)}</h1>`;
  document.getElementById('print').innerHTML=`<section>${h}<p>${R('{日|ひ}づけ')}　　／　　　　${R('フランス{語|ご}で {書|か}きましょう。')}</p>${x.s.map((s,i)=>`<div class="q"><p>${i+1}. ${R(s.j.replace(/\n/g,' '))}</p><i></i>${s.f.length>62?'<i></i>':''}</div>`).join('')}</section><section>${h}<p>${R('{答|こた}え')}</p>${x.s.map((s,i)=>`<div class="q"><p class="fr" lang="fr">${i+1}. ${esc(s.f.replace(/\n/g,' '))}</p></div>`).join('')}</section>`;window.print()}

const A={home,letter:i=>letter(+i),start:i=>start(+i,L(+i).st),step:(i,s)=>start(+i,+s),readok:i=>{rk(+i,'読めた',STEP[0]);const r=L(+i);if(r.st===0){r.st=1;r.due=day()}start(+i,1)},
 ok:()=>mark(1),ans:()=>{if(Date.now()-at>400)ans()},mk:v=>mark(+v),undo:()=>{if(S.undo){Object.assign(S,JSON.parse(S.undo));S.undo=null;save();const e=S.cur.q[0];rk(e[0],BY[e[0]].s[e[1]].g,'1つ前にもどした（前の答えは取り消し）',null,'',e[1]);ask()}},
 quit:()=>{save();home()},resume,bad:startBad,say:speak,
 seen:()=>{const c=S.cur;c.seen=1;c.t1=Date.now();wrote(BY[c.id].s.length);save();check()},ox:(i,v)=>{const y=scrollY;S.cur.m[i]=+v;save();check();scrollTo(0,y)},
 rec:()=>{const c=S.cur,n=BY[c.id].s.length-Object.keys(c.m).length;if(n)return toast('あと '+n+'つ、○か ×を つけてね');S.cur=null;record(c.id,c.m)},
 camback:()=>{resume()},phx:i=>{PH.splice(+i,1);rid='';cam()},okuru,mite:()=>uke(1),kekka,kox:(k,i,v)=>{const w=S.W.find(w=>w.rid===k),y=scrollY;w.m[i]=+v;kekka(k);scrollTo(0,y)},
 krec:k=>{const w=S.W.find(w=>w.rid===k),n=BY[w.id].s.length-Object.keys(w.m).length;if(n)return toast('あと '+n+'つ、○か ×を つけてね');S.W=S.W.filter(y=>y!==w);record(w.id,w.m,w)},
 tl:()=>{const m=document.getElementById('tl').value.trim().match(/(?:#tsunagu=)?([\w-]{40,})$/);if(!m)return toast('つなぐ リンクを はってください');if(tsunagu(m[1]))home()},
 send:()=>{const c=S.cur;if(S.tsu){if(PH.o!==c.id){PH=[];PH.o=c.id;rid=''}return cam()}if(S.wait&&S.wait.id!==c.id)return toast('まえの {写真|しゃしん}の チェックを {先|さき}に {終|お}わらせてね');if(!c.seen)wrote(BY[c.id].s.length);S.wait={id:c.id,t:Date.now()};S.cur=null;save();photo()},photo,
 self:()=>{const w=S.wait;S.cur={id:w.id,st:4,t0:0,t1:1e9,m:{},seen:1};S.wait=null;save();check()},
 copy:async()=>{const t=ask_text(S.wait.id);try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();document.execCommand('copy');a.remove()}toast('コピーしました')},
 paste:()=>{const id=S.wait.id,m=parse(document.getElementById('pin').value,id);if(!m)return toast('「{採点|さいてん} {作文|さくぶん}'+id+'」の {行|ぎょう}が {見|み}つかりません');const n=BY[id].s.length-Object.keys(m).length;if(n)return toast('あと '+n+'つの ○×が ありません（?の {文|ぶん}は、{紙|かみ}を {見|み}て ○か ×に {直|なお}してね）');S.wait=null;record(id,m,{})},
 form:()=>form(0),formans:()=>form(1),formok:()=>{wrote(F.length);save();rk(0,'用紙に自分のことを書いた','問題1の練習');home()},set,saveme:()=>{S.me=Object.fromEntries(F.map(([,k])=>[k,document.getElementById('w_'+k).value.trim()]));save();toast('{保存|ほぞん}しました');home()},print:i=>print_(+i)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const[a,...p]=b.dataset.a.split(':');A[a](...p)});
home();uke();
