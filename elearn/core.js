'use strict';
/* 画面に関係しない計算（次に何を出すか・復習の間隔・むずかしさ・4 択）。tools/test_core.js で試験する */
(function(root){
  const STEP=[1,3,7,14,30,60,120],MASTER=4;           // もとのアプリ（あなうめ・漢字よみかき）と同じ間隔
  const BAG=['c','c','c','c','a','a','a','g','g','k','k','k','k','p']; // 新しいものの混ぜ方：14 問に 英単語 4・あなうめ 3・英文法 2・漢字 4・哲学 1
  const LAD={c:'en',a:'en',g:'en',k:'kj',y:'yo',w:'ka'},MIN={en:0,kj:1,yo:1,ka:1},MAX={en:7,kj:10,yo:10,ka:9},BASE={en:2,kj:6,yo:6,ka:4}; // y：漢字の読み（入力） w：漢字の書き（紙）
  const AGAIN=4;                                      // まちがえたら、4 問はさんで もう一度
  const TRIES=2;
  const pad=n=>String(n).padStart(2,'0');
  const dayOf=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
  const addDays=(day,n)=>{const [y,m,d]=day.split('-').map(Number);return dayOf(new Date(y,m-1,d+n,12))};
  const shuf=(a,rnd=Math.random)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const plain=s=>String(s).replace(/\{([^|{}]+)\|[^|{}]+\}/g,'$1').replace(/[\[\]]/g,'');
  function next(st,ok,day){
    const b=!ok?0:!st?2:Math.min(st.b+1,STEP.length-1);
    return {b,due:addDays(day,STEP[b]),n:(st?st.n:0)+1,x:(st?st.x:0)+(ok?0:1),l:day};
  }
  const TODAI=8,has=(x,l)=>x.v===l||l===TODAI&&!!x.to; // m：算数の言葉（まとまり 1〜8 を v に入れる）
  function index(DD){
    const by={},lv={};
    if(DD.T)DD.p=DD.T.concat(DD.G||[]).flatMap(e=>e.q.map((q,n)=>({i:`p:${e.n}q-${n}`,v:e.n,n:e.n,...q})));   // 哲学の問題：46 話ぜんぶ
    for(const g of 'cagkpm')for(const x of DD[g]||[]){by[x.i]=x;x.g=g;(lv[g+x.v]=lv[g+x.v]||[]).push(x)}
    if(DD.to){for(const x of DD.c)if(DD.to[x.i.slice(2)])x.to=DD.to[x.i.slice(2)];lv['c'+TODAI]=DD.c.filter(x=>x.to).sort((a,b)=>b.to-a.to)}   // 東大：過去問に多く出た順。元の級のカードと同じもの（記録も 1 つ）
    if(DD.yk)for(const x of DD.k){const z=DD.yk[x.i.slice(2)];if(!z)continue;   // 読み書きは、漢字の問題から作る
      for(const g of x.v<10?'yw':'y'){const o={...x,...z,g,i:g+x.i.slice(1)};by[o.i]=o;(lv[g+o.v]=lv[g+o.v]||[]).push(o)}}
    return {DD,by,lv};
  }
  const blank=()=>({st:{},lv:{...BASE},run:{en:[],kj:[],yo:[],ka:[]},rq:[],cur:null,last:[],bag:[],rr:0,n:0,log:{},t:{}});
  const wordOf=x=>x.g==='c'?x.i.slice(2):x.g==='a'?x.w[0]:'kyw'.includes(x.g)?x.i.slice(2):x.i;
  // まだ出していないもの。今のむずかしさを中心に、4 回に 1 回は、とばした下の段から
  function fresh(IX,U,g,rnd,lvl=null,loose=false){
    const ok=x=>!U.st[x.i]&&(loose||!U.last.some(i=>IX.by[i]&&wordOf(IX.by[i])===wordOf(x)));
    if(g==='p')return IX.DD.p.find(x=>ok(x)&&(lvl===null||x.v===lvl))||null;        // 哲学は順番どおり
    const k=LAD[g],at=U.lv[k],get=v=>{const l=[];for(const x of IX.lv[g+v]||[])if(ok(x)&&l.push(x)>=8)break;return l.length?l[Math.floor(rnd()*l.length)]:null};
    if(lvl!==null)return get(lvl);                    // レベルを選んでいるときは、そのレベルだけ
    if(g==='m'){const l=(IX.DD.m||[]).filter(ok);return l.length?l[Math.floor(rnd()*l.length)]:null} // 算数の言葉の「問題」ボタン：8 つのまとまりを、まぜて
    const base=BASE[k],skip=[];for(let v=base;v<at;v++)skip.push(v);
    if(skip.length&&rnd()<.25){const x=get(skip[Math.floor(rnd()*skip.length)]);if(x)return x}
    for(let v=at;v<=MAX[k];v++){const x=get(v);if(x)return x}
    for(let v=at-1;v>=MIN[k];v--){const x=get(v);if(x)return x}
    return null;
  }
  /* 次に出すもの {i, m}。m：again＝まちがえた分をもう一度 / rev＝復習の日 / new＝新しい。U.bag と U.rr を進める */
  /* only に 'c' や 'yw' を入れると、その種類だけを出す（復習と、もう一度も）。2 つのときは、かわるがわる。lvl を入れると、そのレベルだけ */
  function pick(IX,U,day,rnd=Math.random,only='',lvl=null){
    const mine=i=>(!only||only.includes(i[0]))&&(lvl===null||IX.by[i]&&has(IX.by[i],lvl)),alive=U.rq.filter(r=>IX.by[r.i]&&mine(r.i));
    const r=alive.find(r=>r.at<=U.n);
    if(r)return {i:r.i,m:'again'};
    const wait=new Set(alive.map(r=>r.i)),due=[];
    for(const i in U.st)if(mine(i)&&U.st[i].due<=day&&IX.by[i]&&!wait.has(i)&&!U.last.slice(-4).includes(i))due.push(i);
    const g2=U.last.slice(-2).map(i=>i[0]),tired=only.length!==1&&g2.length===2&&g2[0]===g2[1]?g2[0]:'';  // 同じ種類が 2 つ続いたら、次はちがう種類
    const review=()=>{
      due.sort((a,b)=>{const p=U.st[a],q=U.st[b];return (p.b>0)-(q.b>0)||(p.due<q.due?-1:p.due>q.due?1:0)});
      U.rr++;return {i:due.find(i=>i[0]!==tired)||due[0],m:'rev'}};
    if(due.length&&U.rr<(due.length>30?6:3))return review(); // 復習を先に。3 つに 1 つは新しいものもはさむ
    if(only){const l=(U.last[U.last.length-1]||'')[0];for(const g of [...only].sort((a,b)=>(a===l)-(b===l))){const x=fresh(IX,U,g,rnd,lvl);if(x){U.rr=0;return {i:x.i,m:'new'}}}}
    else for(const pass of [g=>g!==tired,()=>true]){          // まず続いていない種類から。袋にそれがなければ、次の袋を足す
      const tried=new Set();
      for(let t=0;t<2;t++){
        for(let j=0;j<U.bag.length;j++){
          const g=U.bag[j];if(!pass(g)||tried.has(g))continue;
          const x=fresh(IX,U,g,rnd);if(x){U.bag.splice(j,1);U.rr=0;return {i:x.i,m:'new'}}
          tried.add(g)}
        if(!t)U.bag=(U.bag.length>36?[]:U.bag).concat(shuf(BAG,rnd));
      }
    }
    if(due.length)return review();
    if(alive.length)return {i:alive[0].i,m:'again'};
    for(const i in U.st)if(mine(i)&&U.st[i].due<=day&&IX.by[i]){U.rr++;return {i,m:'rev'}}                          // 残りが、いま出たばかりの復習だけのとき
    for(const g of only){const x=fresh(IX,U,g,rnd,lvl,true);if(x)return {i:x.i,m:'new'}} // 残りが、いま出たばかりの言葉だけのとき
    return null;
  }
  /* 答えを記録する。m が again のときは、復習の間隔は変えない。keep：レベルを自分で選んでいるときは、むずかしさを動かさない */
  function answer(IX,U,i,m,ok,chosen,day,sec,keep){
    const g=i[0],L=U.log[day]=U.log[day]||{s:0,ng:[]};
    const c=L[g]=L[g]||[0,0,0];                         // [問題数, 正解, もう一度の数]
    L.s=Math.round((L.s+(sec||0))*10)/10;U.n++;U.cur=null;
    const tries=(U.rq.find(r=>r.i===i)||{t:0}).t||0;
    U.rq=U.rq.filter(r=>r.i!==i);
    if(m==='again')c[2]++;
    else{
      U.st[i]=next(U.st[i],ok,day);c[0]++;if(ok)c[1]++;else L.ng.push([i,chosen]);
      const k=LAD[g];
      if(m==='new'&&k&&!keep){                                 // むずかしさ：まちがいが続いたら下へ、10 問のうち 9 問 正解なら上へ
        const r=U.run[k];r.push(ok?1:0);if(r.length>10)r.shift();
        const l5=r.slice(-5);
        if(l5.filter(x=>!x).length>=3){U.lv[k]=Math.max(MIN[k],U.lv[k]-1);U.run[k]=[]}
        else if(r.length===10&&r.filter(x=>x).length>=9){U.lv[k]=Math.min(MAX[k],U.lv[k]+1);U.run[k]=[]}
      }
    }
    if(!ok&&tries<TRIES)U.rq.push({i,at:U.n+AGAIN,t:tries+1}); // 2 回出し直してもまちがえたら、今日はそこまで。あした復習に出る
    U.last.push(i);if(U.last.length>12)U.last.shift();
  }
  /* かんたんすぎる問題は、もう出さない（本人 12/27）。off に元の復習の日をしまい、復習の日を来ない日にする。もう一度呼ぶと元にもどる */
  const NEVER='9999-12-31';
  function hide(U,i){const s=U.st[i];if(!s)return;if(s.off){s.due=s.off;delete s.off}else{s.off=s.due;s.due=NEVER;U.rq=U.rq.filter(r=>r.i!==i);if(U.cur&&U.cur.i===i)U.cur=null}}
  /* 4 択。先頭が正解。{t: 見せる文字, w: 元の語} */
  const kanOf=x=>plain(x.j).match(/[㐀-鿿々]/g)||[];
  function options(IX,x,rnd=Math.random){
    if('yw'.includes(x.g))return [];
    if(x.g==='a')return x.o.map((t,n)=>({t,w:x.w[n]}));
    if(x.g==='g')return x.o.map(t=>({t}));
    if(x.g==='p')return x.o.map(o=>({t:o[1],w:o[0]}));
    if(x.g==='m'){                                  // 算数の言葉：同じまとまりの意味から。足りなければ、ほかのまとまりから。どちらも正しくなる言葉は並べない
      const ok=y=>y.i!==x.i&&!(x.av||[]).includes(y.w)&&!(y.av||[]).includes(x.w),l=shuf(IX.lv['m'+x.v].filter(ok),rnd);
      if(l.length<3)l.push(...shuf(IX.DD.m.filter(y=>y.v!==x.v&&ok(y)),rnd));
      return [x,...l.slice(0,3)].map(y=>({t:y.m,w:y.w}))}
    if(x.g==='k')return [x.r,...x.x].map(t=>({t}));
    // 英単語：同じ品詞・近い級から。意味が近い語（av）と、同じ訳が入る語は並べない
    const sp=y=>plain(y.j).replace(/（[^）]*）/g,'').split(/[、,]/).map(s=>s.trim()).filter(Boolean),used=new Set(sp(x)),out=[{t:x.j,w:x.w}],pos=x.p.split('・')[0];
    const take=l=>{for(const y of shuf(l,rnd)){if(out.length>3)return;const m=sp(y);
      if(y.i===x.i||y.w===x.w||x.av.includes(y.w)||y.av.includes(x.w)||x.av.includes(y.i.slice(2))||y.av.includes(x.i.slice(2))||m.some(s=>used.has(s))||(x.own||y.own)&&kanOf(x).some(k=>y.j.includes(k)))continue;   // 新しい東大の語は、同じ漢字の入る訳も並べない
      m.forEach(s=>used.add(s));out.push({t:y.j,w:y.w})}};
    const near=[x.v,x.v-1,x.v+1].flatMap(v=>IX.lv['c'+v]||[]);
    take(near.filter(y=>y.p.split('・')[0]===pos));take(IX.DD.c.filter(y=>y.p.split('・')[0]===pos));take(near);
    return out;
  }
  /* 入力した読みの判定（漢字よみかき と同じ）：ok / ng / stem（送りがながない）/ kanji / roma / empty */
  const norm=s=>String(s||'').normalize('NFKC').replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[\s　。、.,「」]/g,'');
  function judge(x,input){
    const a=norm(input),rs=[x.r].concat(x.ar||[]).map(norm);
    if(!a)return 'empty';if(rs.includes(a))return 'ok';
    if(/[㐀-鿿々]|[\uD840-\uD87F]/.test(a))return 'kanji';if(/[a-z]/i.test(a))return 'roma';
    const m=x.w.match(/[ぁ-んァ-ヶ]+$/),o=m?norm(m[0]):'';
    return o&&rs.some(k=>k.endsWith(o)&&k.length>o.length&&k.slice(0,-o.length)===a)?'stem':'ng';
  }
  /* できるようになったこと（本人「過去できなかったけど、いまこんなにできます、が分かるもの」12/27）。rows は古い順の {d 日, i, m, ok}。
     数えるのは「はじめて」と「復習」だけ（答えを見た直後の「もう一度」は入れない）。できる＝いちばん新しい答えが正解。
     flip：前の日までに まちがえたことがあり、そのあとの復習で正解して、今もできるもの（新しい順）。prac：いちばん新しい答えが まちがい。
     mae：くらべる日（4 週間前。まだなら 1 週間前。それもまだなら なし）と、その日に できていた数 */
  function dekita(rows,day){
    const s={},l=rows.filter(r=>r.m==='n'||r.m==='r'),first=l.length?l[0].d:null,mae=first?[28,7].map(n=>[n,addDays(day,-n)]).find(([,d])=>d>=first)||null:null,ima={},was={};let prac=0;
    for(const r of l){const x=s[r.i]=s[r.i]||{i:r.i,ng:null,ok:null,old:false};if(r.ok){if(!x.now&&x.ng&&r.d>x.last)x.ok=r.d;if(!x.now)x.d0=r.d;else if(r.d>x.d0)x.ob=true;x.now=true}else{x.ng=x.ng||r.d;x.last=r.d;x.now=false;x.ok=null;x.ob=false}if(mae&&r.d<=mae[1])x.old=x.now}
    const flip=[],obo={};for(const i in s){const x=s[i],g=i[0];if(x.now)ima[g]=(ima[g]||0)+1;else prac++;if(x.now&&x.ob)obo[g]=(obo[g]||0)+1;if(x.old)was[g]=(was[g]||0)+1;if(x.now&&x.ok)flip.push({i,from:x.ng,to:x.ok})}
    flip.sort((a,b)=>a.to<b.to?1:a.to>b.to?-1:0);return {flip,prac,ima,obo,was,mae:mae&&mae[0],first};
  }
  /* 時系列の棒（本人「棒グラフもつくって、時系列でふえていく」12/27）。その日の終わりに できていた問題の数。始めて 2 週間までは 1 日ごと、12 週間までは 1 週間ごと、そのあとは 4 週間ごと。いちばん右が今日 */
  function suii(rows,day){
    const l=rows.filter(r=>r.m==='n'||r.m==='r');if(!l.length)return {step:1,p:[]};
    const n=d=>{const [y,m,x]=d.split('-').map(Number);return Math.round(Date.UTC(y,m-1,x)/864e5)},span=Math.max(0,n(day)-n(l[0].d)),step=span<14?1:span<84?7:28,ds=[];
    for(let k=0;k<=span&&ds.length<14;k+=step)ds.unshift(addDays(day,-k));
    const now={};let c=0,o=0,j=0;return {step,p:ds.map(d=>{for(;j<l.length&&l[j].d<=d;j++)[c,o]=fumu(now,l[j],c,o);return [d,c,o]})};
  }
  /* おぼえた（本人「２，３，をやって」2027/1/1）：つづけて正解していて、その正解が 2 日より多くの日に またがっているもの。まちがえると 「できる」からも「おぼえた」からも はずれる。
     fumu は 1 行すすめて [できる数, おぼえた数] を返す。now[i]＝{d0:つづきの はじめの日, ob:おぼえたか} */
  function fumu(now,r,c,o){const x=now[r.i];
    if(r.ok){if(!x){now[r.i]={d0:r.d,ob:false};c++}else if(!x.ob&&r.d>x.d0){x.ob=true;o++}}
    else if(x){c--;if(x.ob)o--;delete now[r.i]}
    return [c,o]}
  /* ゴールまでの道のり（先生・お母さん用）。meta(i)＝{g:種類, v:級や学年}（数えないものは null）、tot＝{種類+級: 全部の数}。
     返すもの：種類ごとに lv＝[{v, n 全部, c できる, o おぼえた}]（手をつけた級だけ、下の級から）、pace＝{v いちばん進めている級, w 1 週間に ふえた数, left その級の残り, weeks 終わるまでの週, days 数えた日数}。
     pace は 14 日分たまってから。この 28 日（まだなら はじめの日から）の ふえ方で出す。ふえていなければ weeks は null */
  function michi(rows,day,meta,tot){
    const l=rows.filter(r=>(r.m==='n'||r.m==='r')&&meta(r.i)),out={};if(!l.length)return out;
    const n=d=>{const [y,m,x]=d.split('-').map(Number);return Math.round(Date.UTC(y,m-1,x)/864e5)},span=n(day)-n(l[0].d),days=Math.min(28,span+1),now={},was={};   // 始めて 28 日たつまでは、はじめの日から数える（その日の分も ふえた数に入れる）
    let j=0;if(span>=28){const from=addDays(day,-28);for(;j<l.length&&l[j].d<=from;j++)fumu(now,l[j],0,0);for(const i in now)was[i]=1}for(;j<l.length;j++)fumu(now,l[j],0,0);
    const add=(i,k)=>{const m=meta(i),g=out[m.g]=out[m.g]||{lv:{},gain:{},pace:null},z=g.lv[m.v]=g.lv[m.v]||{v:m.v,n:tot[m.g+m.v]||0,c:0,o:0};if(k==='w')g.gain[m.v]=(g.gain[m.v]||0)-1;else{z.c++;if(now[i].ob)z.o++;g.gain[m.v]=(g.gain[m.v]||0)+1}};
    for(const i in now)add(i);for(const i in was)add(i,'w');
    for(const g in out){const o=out[g];o.lv=Object.values(o.lv).filter(z=>z.c).sort((a,b)=>a.v-b.v);
      if(span>=14){const v=Object.keys(o.gain).map(Number).sort((a,b)=>o.gain[b]-o.gain[a]||a-b)[0],z=o.lv.find(z=>z.v===v);
        if(z){const w=o.gain[v]/days*7,left=Math.max(0,z.n-z.c);o.pace={v,w,left,weeks:w>0&&left?left/w:left?null:0,days}}}
      delete o.gain}
    return out}
  /* 先生用の 2 つの一覧（本人 2027/1/1「何度もまちがえる言葉と、読めるけど書けない漢字を作って」）。どちらも「はじめて」と「復習」だけ数える（答えを見た直後の「もう一度」は入れない）。
     nigate：2 回以上 まちがえた問題。{i, x まちがえた数, n 出した数, ok いちばん新しい答え, d いちばん新しい日}。まちがいの多い順、同じなら新しい順
     yomekaki：同じ漢字の言葉で、読み（y:）は いちばん新しい答えが正解、書き（w:）は まちがい。{id, y 読みの日, w 書きの日, x 書きを まちがえた数}。書きの新しい順 */
  function nigate(rows,keep=()=>true){const s={};
    for(const r of rows)if((r.m==='n'||r.m==='r')&&keep(r.i)){const x=s[r.i]=s[r.i]||{i:r.i,x:0,n:0};x.n++;if(!r.ok)x.x++;x.ok=!!r.ok;x.d=r.d}
    return Object.values(s).filter(x=>x.x>=2).sort((a,b)=>b.x-a.x||(a.d<b.d?1:a.d>b.d?-1:0)||(a.i<b.i?-1:1))}
  function yomekaki(rows){const s={};
    for(const r of rows)if((r.m==='n'||r.m==='r')&&(r.i[0]==='y'||r.i[0]==='w')){const x=s[r.i.slice(2)]=s[r.i.slice(2)]||{id:r.i.slice(2),x:0},g=r.i[0];x[g]=r.d;x[g+'ok']=!!r.ok;if(g==='w'&&!r.ok)x.x++}
    return Object.values(s).filter(x=>x.yok&&x.wok===false).map(({id,y,w,x})=>({id,y,w,x})).sort((a,b)=>a.w<b.w?1:a.w>b.w?-1:a.id<b.id?-1:1)}
  const csvCell=v=>{let s=String(v==null?'':v);if(/^[=+\-@]/.test(s))s="'"+s;return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s};
  root.Core={has,STEP,MASTER,MIN,MAX,LAD,dayOf,addDays,shuf,plain,next,index,blank,pick,answer,hide,options,judge,dekita,suii,michi,nigate,yomekaki,csvCell};
})(typeof window==='undefined'?module.exports:window);
