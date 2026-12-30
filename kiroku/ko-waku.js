/* 「ホームスクール みな」「ホームスクール まな」の わく。この わくの 中で トップと アプリを 開くので、だれの 記録かは 住所（mina/ mana/）だけで きまる。
   ひみつの絵（2 つを 順番に）は、12/30 保護者「みな、ひみつのえはいらない」で 使って いない。また 使う ときは、mina/index.html の body に data-lock を つける。「きろくしないで あそぶ」は 下に 小さく、はじめは かならず OFF（どこにも 保存しない）。
   ひみつの絵と 番号は、この 機械の 中だけ（混ぜて 読めない 形で 保存） */
(function(){
'use strict';
const WHO=document.body.dataset.who,LOCK=document.body.hasAttribute('data-lock'),HK='kiroku-himitsu-v1',C=WHO==='みな'?'#D9538A':'#2F7FC4',IDLE=600000;
const E=['🐱','⭐','🍓','🚗','🌈','🐟','🎈','🍩','🌻'],mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
document.head.insertAdjacentHTML('beforeend',`<style>html,body{margin:0;height:100%;overflow:hidden;background:#FFF8E7;color:#27304A;font-family:"M PLUS Rounded 1c","Hiragino Maru Gothic ProN","Meiryo",sans-serif}
#kw{height:100%;display:flex;flex-direction:column}#bar{display:flex;align-items:center;gap:10px;padding:5px 12px;background:${C};color:#fff;font-weight:700;font-size:18px}#bar.f{background:#5b6270}#bar span{flex:1}#bar button{border:0;border-radius:999px;padding:8px 16px;background:rgba(255,255,255,.25);color:#fff;font:700 15px/1.2 inherit;font-family:inherit}
iframe{flex:1;width:100%;border:0;min-height:0}#lk{position:fixed;inset:0;background:#FFF1F6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;overflow:auto;padding:16px;box-sizing:border-box;text-align:center}#lk[hidden]{display:none}
#lk h1{font-size:30px;margin:0;color:${C}}#lk p{margin:0;font-size:17px;line-height:1.7}.gr{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.gr button{width:88px;height:88px;font-size:46px;border:3px solid #f3c6d8;border-radius:22px;background:#fff;padding:0}.gr button.on{border-color:${C};background:#ffe3ee}
.dots{font-size:28px;min-height:38px;letter-spacing:8px}.big{border:0;border-radius:16px;background:${C};color:#fff;font:700 20px/1.2 inherit;font-family:inherit;padding:14px 34px}.big:disabled{opacity:.4}.sm{border:0;background:none;color:#8a8f9e;font:14px/1.4 inherit;font-family:inherit;padding:12px}#lk input{font-size:22px;padding:10px;width:240px;max-width:90%;text-align:center;border:2px solid #f3c6d8;border-radius:12px}#lk .m{color:#c0392b;font-weight:700;min-height:1.6em}.dn{margin-top:26px;display:flex;gap:20px}</style>`);
document.body.innerHTML=`<div id="kw"><div id="bar"><span></span><button id="end">おわり</button></div><iframe id="fr" title="ホームスクール ${WHO}" allow="autoplay"></iframe></div><div id="lk" hidden></div>`;
const $=i=>document.getElementById(i),lk=$('lk'),fr=$('fr'),rd=()=>{try{return JSON.parse(localStorage.getItem(HK))}catch(e){return null}};
const h=async(s,v)=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s+'|'+v))),x=>x.toString(16).padStart(2,'0')).join('');
let open=!LOCK,free=false,fapp='',last=Date.now(),miss=0,till=0;
function bar(){$('bar').className=free?'f':'';$('bar').firstChild.textContent=free?'いまは きろくして いません':WHO;$('end').hidden=!LOCK&&!free;$('end').textContent=free?'やめる':'おわり'}
function load(){fr.src='../?ko='+Date.now();bar();setTimeout(()=>fr.focus(),50)}
function cover(on){lk.hidden=!on;fr.inert=on;fr.style.visibility=on?'hidden':'';if(on&&document.activeElement)document.activeElement.blur()}
function unlock(){open=true;last=Date.now();cover(false);bar();if(!fr.src||fr.src==='about:blank'||kara)load();kara=false;fr.focus()}
let kara=true;
function setFree(v){free=v;fapp='';if(v){last=Date.now();cover(false);kara=false;load()}else if(LOCK&&!open)lock(true);else load()}
function lock(clear){open=false;free=false;fapp='';bar();if(clear){kara=true;fr.src='about:blank'}cover(true);rd()?ask():setup()}
const foot='<div class="dn"><button class="sm" id="fre">きろくしないで あそぶ</button><button class="sm" id="oya">おうちの人</button></div>';
function ask(){let a=[];lk.innerHTML=`<h1>${WHO}</h1><p>ひみつの えを 2つ おしてね</p><div class="dots" id="dt">・・</div><div class="gr">${mix(E).map(x=>`<button data-e="${x}">${x}</button>`).join('')}</div><p class="m" id="ms"></p>${foot}`;
  $('fre').onclick=()=>setFree(true);$('oya').onclick=parent_;
  const show=()=>$('dt').textContent='●'.repeat(a.length)+'・'.repeat(2-a.length);
  const wait=()=>{const n=Math.ceil((till-Date.now())/1000);if(!$('ms')||!$('fre'))return;if(n>0){$('ms').textContent=`${n} びょう まってね`;setTimeout(wait,500)}else $('ms').textContent=''};if(till>Date.now())wait();
  lk.querySelector('.gr').onclick=async e=>{const b=e.target.closest('button');if(!b||a.length>1||Date.now()<till)return;a.push(b.dataset.e);show();if(a.length<2)return;
    const z=rd(),ok=await h(z.s,a.join(''))===z.e;if(ok){miss=0;return unlock()}
    if(++miss>=3){miss=0;till=Date.now()+30000}ask();if(Date.now()>=till)$('ms').textContent='ちがうよ。もういちど'}}
function parent_(){lk.innerHTML=`<h1>おうちの人</h1><p>4 けたの 番号を いれて ください。<br><small>わすれた ときは、LINE の「つなぐ リンク」を 貼っても 開きます。</small></p><input id="pn" autocomplete="off" inputmode="text"><button class="big" id="ok">つぎへ</button><p class="m" id="ms"></p><button class="sm" id="bk">もどる</button>`;
  $('bk').onclick=()=>rd()?ask():setup();$('ok').onclick=async()=>{if(Date.now()<till){$('ms').textContent='すこし まって ください';return}const v=$('pn').value.trim(),z=rd(),c=window.KR&&KR.conn(),r=window.KR&&v.includes('#t=')&&KR.read(v);
    if(r&&c&&r.k===c.k||await h(z.s,v)===z.pin){miss=0;return setup(1)}if(++miss>=3){miss=0;till=Date.now()+30000}$('ms').textContent='ちがいます'}}
function setup(again){let a=[];lk.innerHTML=`<h1>ひみつの えを きめる</h1><p>おうちの人が きめて ください。<br>① おうちの人の 番号（4 けた。子どもには ないしょ）</p><input id="pn" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="4 けた"><p>② ${WHO}の えを 2つ、じゅんばんに おす</p><div class="dots" id="dt"></div><div class="gr">${E.map(x=>`<button data-e="${x}">${x}</button>`).join('')}</div><button class="big" id="ok" disabled>きめる</button><p class="m" id="ms"></p>${again?'<button class="sm" id="bk">やめる</button>':''}`;
  const show=()=>{$('dt').textContent=a.join(' → ');lk.querySelectorAll('.gr button').forEach(b=>b.classList.toggle('on',a.includes(b.dataset.e)));$('ok').disabled=!(a.length===2&&/^\d{4}$/.test($('pn').value))};
  $('pn').oninput=show;if(again)$('bk').onclick=ask;
  lk.querySelector('.gr').onclick=e=>{const b=e.target.closest('button');if(!b)return;const x=b.dataset.e;a=a.includes(x)?a.filter(y=>y!==x):a.length>1?[x]:a.concat(x);show()};
  $('ok').onclick=async()=>{const s=Array.from(crypto.getRandomValues(new Uint8Array(12)),x=>x.toString(16).padStart(2,'0')).join('');
    try{localStorage.setItem(HK,JSON.stringify({s,pin:await h(s,$('pn').value),e:await h(s,a.join(''))}))}catch(e){$('ms').textContent='この 機械では 保存できませんでした';return}
    ask();$('ms').style.color='#1b7f3b';$('ms').textContent='きまりました。いま きめた えを おして ください'}}
// 10 分 あいたら、もういちど えを きく（途中の 画面は のこす）。「きろくしない」も OFF に もどる
function idle(){if(!lk.hidden||Date.now()-last<IDLE)return false;if(free){free=false;if(LOCK)lock(true);else{last=Date.now();load()}return true}if(LOCK){lock(false);return true}last=Date.now();return false}
setInterval(idle,5000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)idle()});addEventListener('pointerdown',()=>KO.touch(),true);
$('end').onclick=()=>free?setFree(false):lock(true);
window.KO={who:WHO,touch(){if(!idle())last=Date.now()},state:()=>({open,free}),
  // アプリが 開く とき。「きろくしない」は、えらんだ あと さいしょに 開いた 1 つの アプリの 中だけ
  enter(app){let f=free;if(free){if(!fapp)fapp=app;else if(fapp!==app){f=free=false;fapp='';bar();if(LOCK&&!open)lock(false)}}return {who:WHO,free:f}},
  home(d){if(free&&fapp){free=false;fapp='';bar();if(LOCK&&!open){lock(true);return}}
    const t=d.querySelector('h1');if(t){t.textContent='ホームスクール '+WHO;t.style.color=C}
    d.body.insertAdjacentHTML('beforeend',`<p style="text-align:center;margin:60px 0 10px"><button id="koFree" style="border:0;background:none;color:#8a8f9e;font:14px/1.4 inherit;font-family:inherit;padding:12px">${free?'きろくする に もどす':'きろくしないで あそぶ'}</button></p>`);
    d.getElementById('koFree').onclick=()=>setFree(!free)}};
bar();if(!LOCK&&WHO==='みな')try{localStorage.removeItem(HK)}catch(e){}
if(LOCK)lock(true);else{kara=false;load()}
})();
