'use strict';
/* 画面に関係しない計算（復習の間隔・出す順番・答えの判定・採点の読みこみ）。tools/test_core.js で試験する */
(function(root){
  // 箱 0〜6。まちがい＝箱 0（あした）。正解で 1 つ上がる。はじめての正解は箱 2（7 日）から
  const STEP=[1,3,7,14,30,60,120], MASTER=4;
  const pad=n=>String(n).padStart(2,'0');
  const dayOf=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
  const addDays=(day,n)=>{const [y,m,d]=day.split('-').map(Number);return dayOf(new Date(y,m-1,d+n,12))};
  function next(st,ok,day){
    const b=!ok?0:!st?2:Math.min(st.b+1,STEP.length-1);
    return {b,due:addDays(day,STEP[b]),n:(st?st.n:0)+1,x:(st?st.x:0)+(ok?0:1),l:day};
  }
  // 出す問題：復習の日が来たもの（まちがえたものを先に）＋新しいもの。新しいものがあれば 3 割はあけておく
  function pick(cards,state,grade,n,day,skip){
    const due=[],fresh=[];
    for(const c of cards){
      if(skip&&skip.has(c.i))continue;
      const s=state[c.i];
      if(s){if(s.due<=day)due.push(c)}
      else if(c.g===grade)fresh.push(c);
    }
    due.sort((a,b)=>{const p=state[a.i],q=state[b.i];return (p.b>0)-(q.b>0)||(p.due<q.due?-1:p.due>q.due?1:0)});
    const room=Math.min(fresh.length,Math.ceil(n*.3));
    const d=due.slice(0,Math.max(0,n-room));
    return d.concat(fresh.slice(0,n-d.length));
  }
  const hira=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
  const norm=s=>hira(String(s||'').normalize('NFKC')).replace(/[\s　。、.,「」]/g,'');
  // 答えの判定：ok / ng / stem（送りがながない）/ kanji（漢字のまま）/ roma（ローマ字がのこっている）/ empty
  function judge(c,input){
    const a=norm(input);
    if(!a)return 'empty';
    if([c.r].concat(c.ar||[]).some(r=>norm(r)===a))return 'ok';
    if(/[㐀-鿿々]|[\uD840-\uD87F]/.test(a))return 'kanji';
    if(/[a-z]/i.test(a))return 'roma';
    const m=c.w.match(/[ぁ-んァ-ヶ]+$/);
    if(m)for(const r of [c.r].concat(c.ar||[])){const k=norm(r),o=norm(m[0]);if(k.endsWith(o)&&k.length>o.length&&k.slice(0,-o.length)===a)return 'stem'}
    return 'ng';
  }
  // 採点の文を読む。「採点 なまえ 2026-12-27 123○ 45× 6?」。番号は漢字ごとに決まった番号。
  // 「採点」で始まる行があれば、その行だけを読む。others（ほかの人の名前）の行は読まない。
  // 返り値 {'日付#番号':1|0}。日付のない行は '*#番号'
  function parseMarks(text,others){
    const out={};
    const t=String(text||'').normalize('NFKC').replace(/不正解/g,'×').replace(/まる|マル|正解/g,'○').replace(/ばつ|バツ|ペケ/g,'×');
    let ls=t.split(/\n/).map(x=>x.replace(/^[\s>・*]+/,''));
    if(ls.some(x=>/^採点/.test(x)))ls=ls.filter(x=>/^採点/.test(x));
    let day='*';
    for(let line of ls){
      if(/^採点/.test(line)){day='*';const nm=line.replace(/^採点[\s:]*/,'');if((others||[]).some(o=>{o=o.normalize('NFKC');return nm.startsWith(o)&&!/^[^\s\d]/.test(nm.slice(o.length))}))continue}
      const d=line.match(/(\d{4})[-\/.年](\d{1,2})[-\/.月](\d{1,2})日?/);
      if(d){day=d[1]+'-'+pad(+d[2])+'-'+pad(+d[3]);line=line.replace(d[0],' ')}
      const re=/(\d{1,4})\s*(?:番|問)?\s*[.:)、|]*\s*([○◯〇⭕oO✓✔]|[×✕✖❌xX✗])/g;let m;
      while((m=re.exec(line)))out[day+'#'+(+m[1])]=/[○◯〇⭕oO✓✔]/.test(m[2])?1:0;
    }
    return out;
  }
  const csvCell=v=>{let s=String(v==null?'':v);if(/^[=+\-@]/.test(s))s="'"+s;return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s};
  root.Core={STEP,MASTER,dayOf,addDays,next,pick,norm,judge,parseMarks,csvCell};
})(typeof window==='undefined'?module.exports:window);
