'use strict';
/* 画面に関係しない計算。tools/test_core.js で試験する */
(function(root){
  const STEP=[1,3,7,14,30,60,120],MASTER=4;
  const pad=n=>String(n).padStart(2,'0');
  const dayOf=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
  const addDays=(day,n)=>{const [y,m,d]=day.split('-').map(Number);return dayOf(new Date(y,m-1,d+n,12))};
  // 箱：まちがい＝0（あした）。はじめての正解は 2（7 日後）。続けて正解で 14・30・60・120 日
  function next(st,ok,day){
    const b=!ok?0:!st?2:Math.min(st.b+1,STEP.length-1);
    return {b,due:addDays(day,STEP[b]),n:(st?st.n:0)+1,x:(st?st.x:0)+(ok?0:1),l:day};
  }
  const shuffle=(a,rnd=Math.random)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  // 復習（まちがえたものが先）7 割まで＋新しいもの
  function pick(qs,state,n,day,rnd){
    const due=qs.filter(q=>state[q.i]&&state[q.i].due<=day),fresh=shuffle(qs.filter(q=>!state[q.i]),rnd);
    due.sort((a,b)=>{const p=state[a.i],q=state[b.i];return (p.b>0)-(q.b>0)||(p.due<q.due?-1:p.due>q.due?1:0)});
    const room=Math.min(fresh.length,Math.ceil(n*.3)),d=due.slice(0,Math.max(0,n-room)),o=d.concat(fresh.slice(0,n-d.length));
    if(o.length<n){const h=new Set(o.map(q=>q.i));const rest=qs.filter(q=>!h.has(q.i)).sort((a,b)=>state[a.i].due<state[b.i].due?-1:1);o.push(...rest.slice(0,n-o.length))}
    return o;
  }
  // まぜて出すとき：分野のかたよりが出ないように、分野ごとの点の重みで選ぶ
  function mix(qs,state,n,day,plan,rnd){
    const due=qs.filter(q=>state[q.i]&&state[q.i].due<=day).sort((a,b)=>(state[a.i].b>0)-(state[b.i].b>0)||(state[a.i].due<state[b.i].due?-1:1));
    const o=due.slice(0,Math.floor(n*.7)),h=new Set(o.map(q=>q.i));
    let fs=shuffle(plan.map(p=>p.f),rnd),k=0,guard=0;
    const pool={};for(const f of fs)pool[f]=shuffle(qs.filter(q=>q.f.includes(f)&&!state[q.i]),rnd);
    while(o.length<n&&guard++<n*20){const f=fs[k++%fs.length],q=(pool[f]||[]).pop();if(q&&!h.has(q.i)){h.add(q.i);o.push(Object.assign({},q,{as:f}))}}
    if(o.length<n)for(const q of pick(qs,state,n,day,rnd))if(o.length<n&&!h.has(q.i)){h.add(q.i);o.push(q)}
    return shuffle(o,rnd);
  }
  // 模擬テスト：分野ごとに決まった数。まだ出ていない問題を先に。同じ言葉は 1 回に 1 度だけ。
  // 同音は同じ組（g）から続けて出す
  function mock(qs,plan,seen,rnd){
    const out=[],used=new Set();
    for(const p of plan){
      let c=shuffle(qs.filter(q=>q.f.includes(p.f)),rnd).sort((a,b)=>(seen[a.i]?1:0)-(seen[b.i]?1:0)),t=[];
      if(p.group){const gs=[...new Set(c.map(q=>q.g).filter(g=>g!=null))];for(const g of gs){const m=qs.filter(q=>q.g===g&&q.f.includes(p.f)).slice(0,p.group);if(m.length===p.group&&t.length+m.length<=p.n&&!m.some(q=>used.has(q.w))){t.push(...m);m.forEach(q=>used.add(q.w))}if(t.length>=p.n)break}}
      else for(const q of c){if(t.length>=p.n)break;if(used.has(q.w))continue;used.add(q.w);t.push(q)}
      for(const q of t)out.push({i:q.i,f:p.f});
    }
    return out;
  }
  const hira=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
  const norm=s=>hira(String(s||'').normalize('NFKC')).replace(/[\s　。、.,「」]/g,'');
  function judge(q,input){
    const a=norm(input);
    if(!a)return 'empty';
    if([q.r].concat(q.ar||[]).some(r=>norm(r)===a))return 'ok';
    if(/[㐀-鿿々]|[\uD840-\uD87F]/.test(a))return 'kanji';
    if(/[a-z]/i.test(a))return 'roma';
    // 「揺れる」の「ゆ」だけでよい所に「ゆれる」と、送りがなまで入れた
    if(q.ok2)for(const r of [q.r].concat(q.ar||[]))if(a.startsWith(norm(r))&&norm(r+q.ok2).startsWith(a))return 'ok';
    return 'ng';
  }
  const csvCell=v=>{let s=String(v==null?'':v);if(/^[=+\-@]/.test(s))s="'"+s;return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s};
  // 「漢検 3級 過去問 2026-12-29 152/200 まちがい：愛憎、惜別」を読む
  function parseResult(t){
    t=String(t||'').normalize('NFKC');const o={};
    const l=t.match(/(準2|3|4)級/),d=t.match(/(\d{4})[-\/.年](\d{1,2})[-\/.月](\d{1,2})/),m=t.match(/まちがい\s*[::]?\s*([^\n]+)/);
    if(l)o.lv={'準2':'j2','3':'3','4':'4'}[l[1]];
    // 点数は 日付を取ってから読む（「2026/12/30 160点中200」の 12/30 を点数にしない）。「200点中160」「200分の160」は 小さいほうが点
    const u=d?t.replace(d[0],' '):t,s=u.match(/(\d{1,3})\s*点?\s*(?:満点中|点中|分の)\s*(\d{1,3})/),s2=u.match(/(\d{1,3})\s*点?\s*\/\s*(\d{1,3})/);
    if(s){o.score=Math.min(+s[1],+s[2]);o.max=Math.max(+s[1],+s[2])}
    else if(s2){o.score=+s2[1];o.max=+s2[2]}
    if(d)o.d=d[1]+'-'+pad(+d[2])+'-'+pad(+d[3]);
    if(m)o.miss=m[1].split(/[、,・\s]+/).filter(Boolean);
    return o;
  }
  root.Core={STEP,MASTER,dayOf,addDays,next,pick,mix,mock,norm,judge,csvCell,shuffle,parseResult};
})(typeof window==='undefined'?module.exports:window);
