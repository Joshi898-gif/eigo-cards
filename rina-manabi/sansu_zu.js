/* 算数の言葉の図。赤い所が、その言葉のさすもの。200×120 */
(function(){
const W=s=>`<svg class="zu" viewBox="0 0 200 120" role="img" aria-label="図"><g fill="none" stroke="#17332E" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${s}</g></svg>`;
const L=(a,r)=>`<path d="M${a}"${r?' stroke="#D9442B" stroke-width="4.5"':''}/>`,P=(a,f)=>`<path d="M${a}Z" fill="${f||'#E2F3EA'}"/>`,D=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r?5.5:3}" fill="${r?'#D9442B':'#17332E'}" stroke="none"/>`,T=(x,y,t,r,s=17)=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" stroke="none" fill="${r?'#D9442B':'#17332E'}" font-weight="700" font-family="sans-serif">${t}</text>`;
const C=(f='#E2F3EA')=>`<circle cx="100" cy="60" r="48" fill="${f}"/>`,ngon=(n,x,y,r)=>Array.from({length:n},(_,k)=>{const a=-Math.PI/2+k*2*Math.PI/n;return (x+r*Math.cos(a)).toFixed(1)+' '+(y+r*Math.sin(a)).toFixed(1)}).join('L');
const sq=(x,y,a=10,b=-10)=>L(`${x} ${y+b}h${a}v${-b}`,1);
window.DD.mz={
bun:W(P('10 40h45v40h-45','#F2B632')+P('55 40h45v40h-45','#F2B632')+P('100 40h45v40h-45','#F2B632')+P('145 40h45v40h-45','#fff')+T(77,30,'3 つ分',0)+T(100,104,'4 つに 分けた',0)),
suchoku:W(L('10 60H188M180 53l8 7l-8 7')+[0,1,2,3,4,5].map(n=>L(`${20+n*30} 52v16`)+T(20+n*30,90,n)).join('')),
hissan:W(T(112,34,'2 3',0,24)+T(98,64,'×　 4',0,24)+L('64 74H138')+T(112,102,'9 2',1,24)),
heikin:W([[20,20],[60,40],[100,60]].map(([x,h],n)=>`<rect x="${x-10}" y="${90-h}" width="24" height="${h}" fill="#C9D6D1"/>`+T(x+2,110,[2,4,6][n])).join('')+L('4 50H122',1)+L('130 60h14M139 54l6 6l-6 6')+[160,186].map(()=>'').join('')+T(170,57,'平均 4',1,16)),
michi:W(L('20 95C40 20 80 20 90 60S140 110 180 30',1)+D(20,95)+D(180,30)+T(22,117,'家',0,15)+T(180,20,'店',0,15)),
hen:W(P('60 100L100 20L160 100')+L('60 100L100 20',1)+T(62,54,'辺',1)),
choten:W(P('50 100L100 25L160 100')+D(50,100,1)+D(100,25,1)+D(160,100,1)),
kaku:W(L('40 100L130 20M40 100H165')+`<path d="M78 100A38 38 0 0 0 68.4 74.8" stroke="#D9442B" stroke-width="4.5"/>`+T(100,86,'角',1)),
chokkaku:W(L('60 20V100H160')+sq(60,100,20,-20)+T(104,74,'90°',1)),
heiko:W(L('20 40H180',1)+L('20 80H180',1)),
suichoku:W(L('20 75H180',1)+L('95 10V112',1)+L('95 60h15v15')),
taikaku:W(P('40 25H160V100H40')+L('40 25L160 100',1)),
teihen:W(P('40 95L90 25L165 95')+L('40 95H165',1)+T(102,116,'底辺',1,16)),
takasa:W(P('20 105L80 15L180 105')+L('80 15V105',1)+L('80 95h10v10')+T(112,76,'高さ',1,15)),
chushin:W(C()+D(100,60,1)),
hankei:W(C()+L('100 60H148',1)+D(100,60)),
chokkei:W(C()+L('52 60H148',1)+D(100,60)),
enshu:W(C()+'<circle cx="100" cy="60" r="48" stroke="#D9442B" stroke-width="4.5"/>'),
en:W(C()+D(100,60)),
menseki:W(P('55 25H145V85H55','#F6B9A8')+L('85 25V85M115 25V85M55 55H145')+T(100,108,'6 こ分 ＝ 6 cm²',0,15)),
godo:W(P('20 95L45 30L90 95')+P('110 95L135 30L180 95')),
sentaisho:W(P('100 20L150 50L125 105H75L50 50')+`<path d="M100 6V116" stroke="#D9442B" stroke-width="3.5" stroke-dasharray="7 6"/>`),
t3:W(P('45 100L80 20L165 100')),
t33:W(P('54 100L100 20.3L146 100')+L('73 57l8 5M119 62l8-5M100 95v10')),
t32:W(P('70 105L100 15L130 105')+L('80 58l9 3M111 61l9-3')),
t3r:W(P('50 20V100H160')+sq(50,100,14,-14)),
q4:W(P('40 35L120 20L165 75L60 105')),
sq:W(P('62 22H138V98H62')+L('62 33h11V22M127 22v11h11M138 87h-11v11M62 87h11v11')),
rect:W(P('35 30H165V95H35')+L('35 41h11V30M154 30v11h11M165 84h-11v11M46 95V84H35')),
para:W(P('60 30H175L140 95H25')),
dai:W(P('70 30H130L170 95H30')+L('70 30H130',1)+L('30 95H170',1)),
hishi:W(P('100 12L160 60L100 108L40 60')),
poly:W(P('15 90L35 40L62 90')+P('75 90L82 48H115L122 78')+P(ngon(5,162,70,28))),
seipoly:W(P(ngon(3,32,72,28))+P(ngon(5,95,66,28))+P(ngon(6,162,66,28)))};
})();
