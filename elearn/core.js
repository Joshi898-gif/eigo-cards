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
  function index(DD){
    const by={},lv={};
    if(DD.T)DD.p=DD.T.flatMap(e=>e.q.map((q,n)=>({i:`p:${e.n}q-${n}`,v:e.n,n:e.n,...q})));   // 哲学の問題：46 話ぜんぶ
    for(const g of 'cagkp')for(const x of DD[g]){by[x.i]=x;x.g=g;(lv[g+x.v]=lv[g+x.v]||[]).push(x)}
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
    const base=BASE[k],skip=[];for(let v=base;v<at;v++)skip.push(v);
    if(skip.length&&rnd()<.25){const x=get(skip[Math.floor(rnd()*skip.length)]);if(x)return x}
    for(let v=at;v<=MAX[k];v++){const x=get(v);if(x)return x}
    for(let v=at-1;v>=MIN[k];v--){const x=get(v);if(x)return x}
    return null;
  }
  /* 次に出すもの {i, m}。m：again＝まちがえた分をもう一度 / rev＝復習の日 / new＝新しい。U.bag と U.rr を進める */
  /* only に 'c' や 'yw' を入れると、その種類だけを出す（復習と、もう一度も）。2 つのときは、かわるがわる。lvl を入れると、そのレベルだけ */
  function pick(IX,U,day,rnd=Math.random,only='',lvl=null){
    const mine=i=>(!only||only.includes(i[0]))&&(lvl===null||IX.by[i]&&IX.by[i].v===lvl),alive=U.rq.filter(r=>IX.by[r.i]&&mine(r.i));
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
  /* 4 択。先頭が正解。{t: 見せる文字, w: 元の語} */
  function options(IX,x,rnd=Math.random){
    if('yw'.includes(x.g))return [];
    if(x.g==='a')return x.o.map((t,n)=>({t,w:x.w[n]}));
    if(x.g==='g')return x.o.map(t=>({t}));
    if(x.g==='p')return x.o.map(o=>({t:o[1],w:o[0]}));
    if(x.g==='k')return [x.r,...x.x].map(t=>({t}));
    // 英単語：同じ品詞・近い級から。意味が近い語（av）と、同じ訳が入る語は並べない
    const sp=y=>plain(y.j).replace(/（[^）]*）/g,'').split(/[、,]/).map(s=>s.trim()).filter(Boolean),used=new Set(sp(x)),out=[{t:x.j,w:x.w}],pos=x.p.split('・')[0];
    const take=l=>{for(const y of shuf(l,rnd)){if(out.length>3)return;const m=sp(y);
      if(y.i===x.i||y.w===x.w||x.av.includes(y.w)||y.av.includes(x.w)||x.av.includes(y.i.slice(2))||y.av.includes(x.i.slice(2))||m.some(s=>used.has(s)))continue;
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
  const csvCell=v=>{let s=String(v==null?'':v);if(/^[=+\-@]/.test(s))s="'"+s;return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s};
  root.Core={STEP,MASTER,MIN,MAX,LAD,dayOf,addDays,shuf,plain,next,index,blank,pick,answer,options,judge,csvCell};
})(typeof window==='undefined'?module.exports:window);
