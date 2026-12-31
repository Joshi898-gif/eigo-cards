/* パソコンの キーボードで すすめる（2026-12-29 保護者の指定）。index.html と eiken.html の 両方で 使う。
   画面の ボタンを 代わりに 押すだけで、答えや 記録の しくみには さわらない。
   1〜4 えらぶ ／ 5 わからない（0 でも よい） ／ スペース おと ／ ↓ ゆっくり ／ Enter 青い ボタン（つぎへ・できた など）
   かいて くらべる ところ：1 あってた・2 ちがった ／ もじの ならべかえ：その 文字の キー、BackSpace で 1 つ もどす
   ことばの ならべかえ：1〜9・0（10 こめ） ／ ← → きく・よむ・かくの 移動 ／ Esc ✕（とじる・もどる） */
(function(){
const css=document.createElement('style');css.textContent=
'.kb [data-k]{position:relative}'+
'.kb [data-k]::after{content:attr(data-k);position:absolute;left:-6px;top:-8px;z-index:2;min-width:22px;height:22px;padding:0 6px;border-radius:7px;background:#3d4660;color:#fff;font:700 13px/22px system-ui,sans-serif;text-align:center;white-space:nowrap;letter-spacing:0;pointer-events:none}'+
'.kb .ch[data-k]::after{left:8px;top:8px;min-width:28px;height:28px;font-size:17px;line-height:28px}'+
'.kb .ch.num[data-k]::after{display:none}'+
'.keys{display:none}.kb .keys{display:block;flex:none;text-align:center;font-size:14px;color:#6E7690;padding-top:8px}';
document.head.appendChild(css);
const app=document.getElementById('app'),$=id=>document.getElementById(id),all=s=>[...app.querySelectorAll(s)];
const enter=()=>['nx','see','chk','hm','go'].map($).find(b=>b&&!b.disabled);
const bank=()=>$('bank')?[...$('bank').querySelectorAll('.tile')]:[];
const spell=t=>t.length>0&&t.every(b=>b.textContent.length===1);
const mark=(b,k)=>{if(b&&b.dataset.k!==k)b.dataset.k=k};
function label(){
  all('#g .ch').forEach((b,i)=>mark(b,String(i+1)));
  mark($('dk'),'5');mark($('sp'),'スペース');mark($('sl'),'↓');mark($('y'),'1');mark($('n'),'2');
  ['nx','see','chk','hm','go'].forEach(id=>mark($(id),'Enter'));
  all('.pl .spk').forEach((b,i)=>{if(i<9)mark(b,String(i+1))});
  const t=bank(),sp=spell(t);if(!sp)t.forEach((b,i)=>{if(i<10)mark(b,String((i+1)%10))});
  if($('quit')){let k=app.querySelector('.keys');if(!k){k=document.createElement('div');k.className='keys';app.appendChild(k)}
    const s='⌨️ '+(t.length?(sp?'もじの キーを おす　':'')+'BackSpace 1つ もどす　':'')+(app.querySelector('.phases')?'← → きく・よむ・かく　':'')+'Esc とじる';
    if(k.textContent!==s)k.textContent=s}}
new MutationObserver(label).observe(app,{childList:true,subtree:true});label();
if(matchMedia('(hover:hover) and (pointer:fine)').matches)document.body.classList.add('kb');
// マウスで 押した ボタンに 枠が のこると、Enter や スペースで もう 1 度 押して しまうので はずす
document.addEventListener('click',e=>{const a=document.activeElement;if(e.detail>0&&a&&a.tagName==='BUTTON')a.blur()});
function pick(k){
  if(k==='Escape'){const s=document.querySelector('.sheet');return s?s.querySelector('#cl'):($('quit')||$('bk'))}
  if(document.querySelector('.sheet'))return null;
  const ft=app.querySelector('.foot'),wait=ft&&ft.style.pointerEvents==='none';   // 画面が かわった すぐ あとは、下の ボタンを 押さない（指の ときと 同じ）
  if(k==='Enter')return wait?null:enter();
  if(k===' ')return $('sp');
  if(k==='ArrowDown')return $('sl');
  if(k==='ArrowLeft'||k==='ArrowRight'){const p=all('.phases .ph'),d=k==='ArrowLeft'?-1:1;let i=p.findIndex(b=>b.classList.contains('on'));if(i<0)return null;
    for(i+=d;p[i];i+=d)if(!p[i].disabled)return p[i];return null}
  const t=bank();
  if(k==='Backspace'){const a=$('ans');return t.length&&a?a.lastElementChild:null}
  if(t.length){const free=b=>!b.classList.contains('used');
    if(spell(t))return t.find(b=>free(b)&&b.textContent===k)||t.find(b=>free(b)&&b.textContent.toLowerCase()===k.toLowerCase());
    const b=/^[0-9]$/.test(k)&&t[(+k+9)%10];return b&&free(b)?b:null}
  if((k==='5'||k==='0')&&$('dk'))return wait?null:$('dk');   // 5 は イーリンの アプリと 同じ
  if(/^[1-9]$/.test(k)){if($('y'))return wait?null:(k==='1'?$('y'):k==='2'?$('n'):null);
    const g=$('g');if(g&&g.style.pointerEvents==='none')return null;return all('#g .ch')[k-1]||all('.pl .spk')[k-1]||null}
  return null}
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return;
  const a=document.activeElement;
  if(a&&/^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName)&&e.key!=='Escape')return;
  let k=e.key;                                                   // 日本語入力が オンでも、キーの 場所で わかる
  if(k==='Process'||k==='Unidentified'||/^[０-９ａ-ｚＡ-Ｚ　]$/.test(k)){const m=/^(?:Digit|Numpad|Key)([0-9A-Z])$/.exec(e.code);k=m?m[1].toLowerCase():(e.code==='Space'?' ':e.code==='NumpadEnter'?'Enter':e.code)}
  if((k==='Enter'||k===' ')&&a&&/^(BUTTON|A|SUMMARY)$/.test(a.tagName)&&a.matches(':focus-visible'))return;   // Tab で えらんだ ボタンは そのまま
  const b=pick(k);if(!b)return;
  e.preventDefault();if(e.repeat)return;                         // 押しっぱなしで すすまない
  document.body.classList.add('kb');b.click()});
})();
