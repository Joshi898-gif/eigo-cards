// 4 コマの絵を SVG で描く。 drawPanel(panel) -> '<svg ...>'
// 絵は 320x280。地面は y=265。
(function () {
const W = 320, H = 280, G = 265, O = '#3a3a3a';
const SKIN = '#ffd9b8';
const PEOPLE = {
  g: { s: 1.0, dress: '#ff7aa8', hair: '#7a4a2a', kind: 'girl' },
  b: { s: 1.0, shirt: '#4a90e2', pants: '#2e5c8a', hair: '#2d2d2d', kind: 'boy' },
  m: { s: 1.28, dress: '#5cb85c', skirt: '#f3e3c3', hair: '#6b4226', kind: 'mom' },
  d: { s: 1.32, shirt: '#f0a030', pants: '#5a5f6a', hair: '#3b2a1a', kind: 'dad' },
  s: { s: 0.8, dress: '#ffc928', hair: '#7a4a2a', kind: 'girl' },   // 妹
  f: { s: 1.0, dress: '#9b7bd4', hair: '#2d2d2d', kind: 'girl' },   // 学校の 友だち
  o: { s: 1.2, dress: '#9575cd', skirt: '#ece4f5', hair: '#c9c9c9', kind: 'mom' },   // きんじょの おばあさん
};
const ITEMS = ['book','tissue','pizza','cake','pencil','present','icecream','cookie','redpen','strawberry','spider','juice','phone','deck','fan','fan7','balloon','joker','card1','thermo','stopwatch','clay','piece','teddy','rock','paper','scissors','remote','bottle','bottleopen','randoseru','bucket','bucketpour','snowball','swimbag','pajamas','apple','tooth','coin500','four','fork','skates','none'];
// トランプ 1 まい（中心 x,y）。f='back' は うら、それ以外は 数字（赤いハート）
function card(x, y, rot, f) {
  const base = `<rect x="-8" y="-11" width="16" height="22" rx="2.5" fill="#fff" stroke="#3a3a3a" stroke-width="1.5"/>`;
  let body;
  if (f === 'back') body = base + `<rect x="-5.5" y="-8.5" width="11" height="17" rx="1.5" fill="#4a7fd9"/><path d="M-5.5,-3 L5.5,3 M-5.5,3 L5.5,-3" stroke="#9cc0ff" stroke-width="1"/>`;
  else if (f === 'JK') body = base + `<text x="0" y="-2" font-size="8" font-weight="900" text-anchor="middle" fill="#7b1fa2" font-family="sans-serif">J</text><path d="M0,-0.5 l1.5,3 3.3,.5 -2.4,2.3 .6,3.3 -3,-1.6 -3,1.6 .6,-3.3 -2.4,-2.3 3.3,-.5 Z" fill="#7b1fa2"/>`;
  else if (f[0] === 'b') body = base + `<text x="0" y="-1" font-size="9" font-weight="900" text-anchor="middle" fill="#222" font-family="sans-serif">${f.slice(1)}</text><path d="M0,1 C7,6 4,10 0,7 C-4,10 -7,6 0,1 Z M-1.6,9.5 L0,6 L1.6,9.5 Z" fill="#222"/>`;
  else body = base + `<text x="0" y="-1" font-size="9" font-weight="900" text-anchor="middle" fill="#d32f2f" font-family="sans-serif">${f}</text><path d="M0,8 C-6,3 -3,-1 0,2 C3,-1 6,3 0,8 Z" fill="#d32f2f"/>`;
  return `<g transform="translate(${x},${y}) rotate(${rot || 0})">${body}</g>`;
}

const r = (n) => Math.round(n * 10) / 10;
function limb(x1, y1, x2, y2, col, w) {
  w = w || 6;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${O}" stroke-width="${w + 3}" stroke-linecap="round"/>` +
         `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
}
const circ = (x, y, rr, f, sw) => `<circle cx="${x}" cy="${y}" r="${rr}" fill="${f}" stroke="${O}" stroke-width="${sw == null ? 2 : sw}"/>`;

// ---------- 顔 ----------
function face(f) {
  const ey = -93, my = -80;
  const dot = (x) => `<ellipse cx="${x}" cy="${ey}" rx="2.6" ry="3.4" fill="${O}"/>`;
  const arcUp = (x) => `<path d="M${x - 4},${ey + 1} Q${x},${ey - 5} ${x + 4},${ey + 1}" fill="none" stroke="${O}" stroke-width="2.2" stroke-linecap="round"/>`;
  const arcDn = (x) => `<path d="M${x - 4},${ey - 1} Q${x},${ey + 4} ${x + 4},${ey - 1}" fill="none" stroke="${O}" stroke-width="2.2" stroke-linecap="round"/>`;
  const big = (x) => `<circle cx="${x}" cy="${ey}" r="5" fill="#fff" stroke="${O}" stroke-width="1.6"/><circle cx="${x}" cy="${ey + 0.5}" r="2.3" fill="${O}"/>`;
  const line = (x) => `<line x1="${x - 4}" y1="${ey}" x2="${x + 4}" y2="${ey}" stroke="${O}" stroke-width="2.2" stroke-linecap="round"/>`;
  const blush = `<ellipse cx="-14" cy="-84" rx="4.5" ry="2.6" fill="#ff9aa8" opacity=".7"/><ellipse cx="14" cy="-84" rx="4.5" ry="2.6" fill="#ff9aa8" opacity=".7"/>`;
  const brows = (a) => `<path d="M-13,${-101 - a} L-5,${-101 + a}" stroke="${O}" stroke-width="2" stroke-linecap="round"/><path d="M13,${-101 - a} L5,${-101 + a}" stroke="${O}" stroke-width="2" stroke-linecap="round"/>`;
  const m = {
    smile: `<path d="M-6,${my - 1} Q0,${my + 5} 6,${my - 1}" fill="none" stroke="${O}" stroke-width="2.2" stroke-linecap="round"/>`,
    open: `<path d="M-7,${my - 2} Q0,${my + 9} 7,${my - 2} Z" fill="#c0392b" stroke="${O}" stroke-width="1.8"/>`,
    laugh: `<path d="M-9,${my - 3} Q0,${my + 11} 9,${my - 3} Z" fill="#c0392b" stroke="${O}" stroke-width="1.8"/><path d="M-4,${my + 3} Q0,${my + 1} 4,${my + 3} Q0,${my + 6} -4,${my + 3}" fill="#ff8c8c"/>`,
    frown: `<path d="M-6,${my + 3} Q0,${my - 3} 6,${my + 3}" fill="none" stroke="${O}" stroke-width="2.2" stroke-linecap="round"/>`,
    o: `<ellipse cx="0" cy="${my + 1}" rx="4" ry="5" fill="#c0392b" stroke="${O}" stroke-width="1.8"/>`,
    small: `<ellipse cx="0" cy="${my + 1}" rx="2.2" ry="2.6" fill="#c0392b"/>`,
    wavy: `<path d="M-7,${my + 1} q2.3,-3 4.6,0 t4.6,0 t4.6,0" fill="none" stroke="${O}" stroke-width="2" stroke-linecap="round"/>`,
    flat: `<line x1="-5" y1="${my + 1}" x2="5" y2="${my + 1}" stroke="${O}" stroke-width="2.2" stroke-linecap="round"/>`,
  };
  switch (f) {
    case 'happy': return arcUp(-9) + arcUp(9) + m.open + blush;
    case 'laugh': return arcUp(-9) + arcUp(9) + m.laugh + blush;
    case 'smile': return dot(-9) + dot(9) + m.smile + blush;
    case 'sad': return dot(-9) + dot(9) + brows(-3) + m.frown;
    case 'cry': return arcDn(-9) + arcDn(9) + brows(-3) + m.open +
      `<path d="M-10,-89 q-3,10 -1,20" stroke="#5aa9ff" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M10,-89 q3,10 1,20" stroke="#5aa9ff" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    case 'surprised': return big(-9) + big(9) + brows(-2) + m.o;
    case 'angry': return dot(-9) + dot(9) + brows(3) + m.frown +
      `<path d="M16,-112 l5,0 m-2.5,-2.5 l0,5 M20,-116 l4,4" stroke="#e74c3c" stroke-width="2.4" stroke-linecap="round"/>`;
    case 'tired': return line(-9) + line(9) + m.wavy;
    case 'sleepy': return line(-9) + line(9) + m.small;
    case 'sleep': return arcDn(-9) + arcDn(9) + m.small + blush;
    case 'worried': return dot(-9) + dot(9) + brows(-3) + m.wavy;
    case 'scared': return big(-9) + big(9) + brows(-3) + m.wavy +
      `<path d="M-12,-108 v6 M-6,-110 v6 M0,-110 v6" stroke="#6b8cff" stroke-width="2" stroke-linecap="round"/>`;
    case 'sneeze': return `<path d="M-13,-96 l7,3 l-7,3 M13,-96 l-7,3 l7,3" fill="none" stroke="${O}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` + m.laugh;
    case 'cold': return dot(-9) + dot(9) + brows(-3) + m.wavy +
      `<path d="M-12,-108 v6 M-6,-110 v6 M0,-110 v6" stroke="#6b8cff" stroke-width="2" stroke-linecap="round"/>`;
    case 'strain': return `<path d="M-13,-96 l7,3 l-7,3 M13,-96 l-7,3 l7,3" fill="none" stroke="${O}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<rect x="-7" y="${my - 3}" width="14" height="7" rx="2" fill="#fff" stroke="${O}" stroke-width="1.6"/><path d="M-2.4,${my - 3} v7 M2.4,${my - 3} v7" stroke="${O}" stroke-width="1.2"/>` +
      `<ellipse cx="-15" cy="-85" rx="5" ry="3" fill="#ff5a5a" opacity=".6"/><ellipse cx="15" cy="-85" rx="5" ry="3" fill="#ff5a5a" opacity=".6"/>`;
    case 'aah': return dot(-9) + dot(9) + `<ellipse cx="0" cy="${my + 1}" rx="8.5" ry="9" fill="#b03a3a" stroke="${O}" stroke-width="1.8"/><rect x="-5.5" y="${my - 7}" width="11" height="4" rx="1.2" fill="#fff"/><ellipse cx="0" cy="${my + 6}" rx="4.5" ry="2.6" fill="#ff8c8c"/>`;
    case 'gap': return arcUp(-9) + arcUp(9) + `<path d="M-9,${my - 3} Q0,${my + 11} 9,${my - 3} Z" fill="#b03a3a" stroke="${O}" stroke-width="1.8"/><path d="M-8,${my - 2.4} H-1.8 V${my + 1.6} H-6.6 Z M1.8,${my - 2.4} H8 L6.6,${my + 1.6} H1.8 Z" fill="#fff"/>` + blush;
    default: return dot(-9) + dot(9) + m.smile;
  }
}

// ---------- 髪 ----------
function hairBack(p) {
  const c = p.hair;
  if (p.kind === 'girl') return circ(-30, -97, 10, c) + circ(30, -97, 10, c);
  if (p.kind === 'mom') return `<path d="M0,-123 C-25,-123 -33,-106 -32,-88 C-32,-76 -35,-68 -30,-62 C-25,-57 -15,-58 -12,-62 L12,-62 C15,-58 25,-57 30,-62 C35,-68 32,-76 32,-88 C33,-106 25,-123 0,-123 Z" fill="${c}" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>`;
  return '';
}
function hairFront(p) {
  const c = p.hair;
  if (p.kind === 'girl') return `<path d="M-25,-91 Q-27,-122 0,-119 Q27,-122 25,-91 Q19,-104 7,-103 Q0,-110 -7,-103 Q-19,-104 -25,-91 Z" fill="${c}" stroke="${O}" stroke-width="2"/>` +
    `<path d="M-23,-108 l-8,-6 l2,10 Z M23,-108 l8,-6 l-2,10 Z" fill="#ff4f8b" stroke="${O}" stroke-width="1.5"/>`;
  if (p.kind === 'boy') return `<path d="M-25,-89 Q-28,-121 0,-120 Q28,-121 25,-89 L21,-100 L15,-94 L9,-104 L1,-97 L-7,-104 L-14,-96 L-20,-102 Z" fill="${c}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>`;
  if (p.kind === 'mom') return `<path d="M-9,-118 C-22,-116 -29,-104 -26,-86 C-25,-97 -18,-105 -8,-110 C4,-106 23,-106 26,-86 C29,-104 20,-119 2,-119 Z" fill="${c}"/>` +
    `<path d="M-26,-86 C-25,-97 -18,-105 -8,-110 C4,-106 23,-106 26,-86 M-8,-110 Q-8,-115 -5,-119" fill="none" stroke="${O}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M-11,-94.5 l-2.8,-0.8 M11,-94.5 l2.8,-0.8" stroke="${O}" stroke-width="1.8" stroke-linecap="round"/>` +
    `<circle cx="-24" cy="-77" r="2.4" fill="#ffd34d" stroke="${O}" stroke-width="1.2"/><circle cx="24" cy="-77" r="2.4" fill="#ffd34d" stroke="${O}" stroke-width="1.2"/>`;
  if (p.kind === 'dad') return `<path d="M-25,-92 Q-26,-122 0,-121 Q26,-122 25,-92 Q21,-107 0,-108 Q-21,-107 -25,-92 Z" fill="${c}" stroke="${O}" stroke-width="2"/>` +
    `<path d="M-8,-85 Q-4,-88 0,-85 Q4,-88 8,-85 Q4,-82 0,-84 Q-4,-82 -8,-85 Z" fill="${c}"/>`;
  return '';
}
function head(p, f) {
  let s = hairBack(p);
  if (p.kind === 'boy' || p.kind === 'dad') s += circ(-25, -90, 5, SKIN) + circ(25, -90, 5, SKIN);
  s += circ(0, -92, 25, SKIN);
  s += hairFront(p);
  s += face(f);
  if (p.kind === 'mom') return `<g transform="translate(0,-67) scale(0.86) translate(0,67)">${s}</g>`;
  return s;
}

// ---------- もちもの（手の位置 0,0 に描く） ----------
function item(n) {
  switch (n) {
    case 'book': return `<rect x="-17" y="-12" width="34" height="23" rx="2" fill="#3f7fd9" stroke="${O}" stroke-width="2"/><line x1="0" y1="-12" x2="0" y2="11" stroke="#fff" stroke-width="2"/><rect x="-12" y="-6" width="8" height="2" fill="#fff"/>`;
    case 'present': return `<rect x="-17" y="-14" width="34" height="27" fill="#e74c3c" stroke="${O}" stroke-width="2"/><rect x="-3" y="-14" width="6" height="27" fill="#ffd34d"/><path d="M0,-14 q-10,-10 -12,-2 q4,4 12,2 q10,-10 12,-2 q-4,4 -12,2" fill="#ffd34d" stroke="${O}" stroke-width="1.5"/>`;
    case 'juice': return `<path d="M-8,-12 L8,-12 L6,10 L-6,10 Z" fill="#ffa726" stroke="${O}" stroke-width="2"/><rect x="-8" y="-12" width="16" height="4" fill="#fff" opacity=".6"/>`;
    case 'tissue': return `<path d="M-6,-12 q6,-4 12,0 l2,18 q-8,3 -16,0 Z" fill="#fff" stroke="${O}" stroke-width="1.8"/>`;
    case 'pizza': return `<path d="M-4,8 L-14,-16 Q0,-22 12,-16 Z" fill="#ffd36b" stroke="${O}" stroke-width="2"/><circle cx="-5" cy="-10" r="2.6" fill="#d9442b"/><circle cx="4" cy="-12" r="2.6" fill="#d9442b"/><circle cx="-2" cy="-3" r="2.4" fill="#d9442b"/>`;
    case 'cake': return `<ellipse cx="0" cy="8" rx="17" ry="4" fill="#fff" stroke="${O}" stroke-width="1.8"/><path d="M-12,6 L12,6 L12,-8 L-12,-2 Z" fill="#ffe6b0" stroke="${O}" stroke-width="1.8"/><path d="M-12,-2 L12,-8 L12,-12 L-12,-6 Z" fill="#fff" stroke="${O}" stroke-width="1.5"/><circle cx="6" cy="-14" r="3.5" fill="#e74c3c"/>`;
    case 'pencil': return `<rect x="-3" y="-20" width="6" height="30" fill="#ffd34d" stroke="${O}" stroke-width="1.6"/><path d="M-3,-20 L0,-28 L3,-20 Z" fill="#f2c79a" stroke="${O}" stroke-width="1.4"/><rect x="-3" y="10" width="6" height="4" fill="#ff8fa3" stroke="${O}" stroke-width="1.4"/>`;
    case 'redpen': return `<rect x="-3" y="-20" width="6" height="30" rx="2" fill="#e53935" stroke="${O}" stroke-width="1.6"/><path d="M-3,-20 L0,-27 L3,-20 Z" fill="#555"/>`;
    case 'icecream': return `<path d="M-8,-4 L0,18 L8,-4 Z" fill="#e2a86a" stroke="${O}" stroke-width="1.8"/><circle cx="0" cy="-10" r="10" fill="#ffb3c7" stroke="${O}" stroke-width="1.8"/><circle cx="-3" cy="-14" r="2" fill="#fff"/>`;
    case 'cookie': return `<circle cx="0" cy="-4" r="9" fill="#d9a066" stroke="${O}" stroke-width="1.8"/><circle cx="-3" cy="-6" r="1.6" fill="#5b3a1e"/><circle cx="3" cy="-2" r="1.6" fill="#5b3a1e"/><circle cx="2" cy="-8" r="1.4" fill="#5b3a1e"/>`;
    case 'strawberry': return `<path d="M0,10 Q-11,0 -9,-7 Q0,-11 9,-7 Q11,0 0,10 Z" fill="#e53935" stroke="${O}" stroke-width="1.8"/><path d="M-6,-8 l6,-5 l6,5 l-6,2 Z" fill="#43a047"/><circle cx="-3" cy="-2" r="1" fill="#ffe082"/><circle cx="3" cy="1" r="1" fill="#ffe082"/>`;
    case 'spider': return `<line x1="0" y1="0" x2="0" y2="18" stroke="#888" stroke-width="1.2"/><g transform="translate(0,26)">${[-1, 1].map((sg) => [-6, -2, 2, 6].map((yy) => `<path d="M0,0 L${sg * 9},${yy - 3} L${sg * 13},${yy + 4}" fill="none" stroke="#222" stroke-width="2"/>`).join('')).join('')}<circle cx="0" cy="0" r="7" fill="#222"/><circle cx="-2.5" cy="-2" r="1.6" fill="#fff"/><circle cx="2.5" cy="-2" r="1.6" fill="#fff"/></g>`;
    case 'phone': return `<rect x="-6" y="-11" width="12" height="21" rx="3" fill="#37474f" stroke="${O}" stroke-width="1.6"/><rect x="-4" y="-8" width="8" height="13" rx="1" fill="#90caf9"/>`;
    case 'deck': return [0, 1, 2, 3].map((i) => card(-i * 0.8, -4 - i * 1.6, 0, 'back')).join('');
    case 'fan': return [-30, -10, 10, 30].map((a, i) => `<g transform="rotate(${a})">${card(0, -16, 0, ['3', '5', '9', 'K'][i])}</g>`).join('');
    case 'balloon': return `<ellipse cx="2" cy="-22" rx="15" ry="18" fill="#ff5252" stroke="${O}" stroke-width="2"/><path d="M-2,-5 L6,-5 L3,1 L1,1 Z" fill="#ff5252" stroke="${O}" stroke-width="1.5"/><ellipse cx="-3" cy="-29" rx="3" ry="5" fill="#fff" opacity=".6"/>`;   // 口を つまんで もつ（ひもは ない）
    case 'joker': return `<g transform="scale(1.6)">${card(0, -8, 8, 'JK')}</g>`;
    case 'card1': return `<g transform="scale(1.5)">${card(0, -8, 8, '7')}</g>`;
    case 'thermo': return `<g transform="rotate(20)"><rect x="-4.5" y="-24" width="9" height="30" rx="4.5" fill="#fff" stroke="${O}" stroke-width="1.8"/><rect x="-2.5" y="-19" width="5" height="10" rx="1" fill="#a5d6a7" stroke="${O}" stroke-width="1"/><rect x="-1.6" y="6" width="3.2" height="9" rx="1.6" fill="#b0bec5" stroke="${O}" stroke-width="1.2"/></g>`;
    case 'stopwatch': return stopwatch(0, -12, 0.55, '');
    case 'clay': return `<path d="M-15,-3 Q-18,-18 -3,-19 Q13,-24 16,-9 Q20,4 3,5 Q-12,7 -15,-3 Z" fill="#8bc34a" stroke="${O}" stroke-width="2"/><path d="M-7,-12 q4,-3 8,0" stroke="#6a9a35" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    case 'piece': return piece(0, -8, '#42a5f5', 1.2);
    case 'teddy': return `<g transform="translate(0,-14)">${teddy()}</g>`;
    case 'rock': return circ(0, -3, 8, SKIN, 1.8) + `<path d="M-5,-5 h10 M-5,-1 h10" stroke="${O}" stroke-width="1.2" opacity=".5"/>`;
    case 'paper': return [-34, -17, 0, 17, 34].map((a) => `<line x1="0" y1="0" x2="0" y2="-15" stroke="${O}" stroke-width="6.5" stroke-linecap="round" transform="rotate(${a})"/><line x1="0" y1="0" x2="0" y2="-15" stroke="${SKIN}" stroke-width="4" stroke-linecap="round" transform="rotate(${a})"/>`).join('') + circ(0, 0, 6.5, SKIN, 1.6);
    case 'scissors': return [-16, 16].map((a) => `<line x1="0" y1="0" x2="0" y2="-17" stroke="${O}" stroke-width="6.5" stroke-linecap="round" transform="rotate(${a})"/><line x1="0" y1="0" x2="0" y2="-17" stroke="${SKIN}" stroke-width="4" stroke-linecap="round" transform="rotate(${a})"/>`).join('') + circ(0, 0, 6.5, SKIN, 1.6);
    case 'remote': return `<rect x="-5.5" y="-24" width="11" height="28" rx="3" fill="#eceff1" stroke="${O}" stroke-width="1.8"/><circle cx="0" cy="-18" r="2.4" fill="#e53935"/><rect x="-3" y="-12" width="6" height="3" rx="1" fill="#90a4ae"/><rect x="-3" y="-6" width="6" height="3" rx="1" fill="#90a4ae"/>`;
    case 'bottle': case 'bottleopen': return `<g transform="translate(0,12) scale(1.25)"><rect x="-8" y="-14" width="16" height="30" rx="4" fill="#b3e5fc" stroke="${O}" stroke-width="1.6"/><rect x="-4" y="-21" width="8" height="8" fill="#b3e5fc" stroke="${O}" stroke-width="1.6"/><rect x="-8" y="-4" width="16" height="9" fill="#66bb6a"/><rect x="-8" y="-14" width="16" height="30" rx="4" fill="none" stroke="${O}" stroke-width="1.6"/>` +
      (n === 'bottle' ? `<rect x="-5.5" y="-27" width="11" height="7" rx="1.5" fill="#1e88e5" stroke="${O}" stroke-width="1.5"/>` : '') + '</g>';
    case 'fork': return `<path d="M0,14 V-6" stroke="${O}" stroke-width="5" stroke-linecap="round"/><path d="M0,14 V-6" stroke="#cfd8dc" stroke-width="3" stroke-linecap="round"/><path d="M-5,-22 V-12 Q-5,-6 0,-6 Q5,-6 5,-12 V-22 M0,-22 V-8" fill="none" stroke="${O}" stroke-width="3.4" stroke-linecap="round"/><path d="M-5,-22 V-12 Q-5,-6 0,-6 Q5,-6 5,-12 V-22 M0,-22 V-8" fill="none" stroke="#cfd8dc" stroke-width="1.6" stroke-linecap="round"/>`;
    case 'skates': return [[-11, 0], [11, 3]].map(([sx, sy]) => `<g transform="translate(${sx},${sy})"><path d="M-7,-16 h8 v9 h8 q3,0 3,4 v4 h-19 Z" fill="#fff" stroke="${O}" stroke-width="1.8" stroke-linejoin="round"/><path d="M-7,-12 h8 M-7,-8 h8" stroke="#ec407a" stroke-width="1.6"/><circle cx="-3" cy="5" r="4" fill="#ec407a" stroke="${O}" stroke-width="1.5"/><circle cx="8" cy="5" r="4" fill="#ec407a" stroke="${O}" stroke-width="1.5"/></g>`).join('');
    case 'randoseru': return `<rect x="-18" y="-22" width="36" height="40" rx="7" fill="#d32f2f" stroke="${O}" stroke-width="2"/><path d="M-18,-15 Q0,-28 18,-15 L18,4 Q0,11 -18,4 Z" fill="#ef5350" stroke="${O}" stroke-width="2" stroke-linejoin="round"/><rect x="-3.5" y="5" width="7" height="9" rx="1.5" fill="#ffd54f" stroke="${O}" stroke-width="1.5"/><path d="M-12,-22 q0,-7 5,-7 M12,-22 q0,-7 -5,-7" fill="none" stroke="${O}" stroke-width="2"/>`;
    case 'bucket': return `<path d="M-13,-10 Q0,-30 13,-10" fill="none" stroke="${O}" stroke-width="2"/><path d="M-14,-10 L14,-10 L10,12 L-10,12 Z" fill="#42a5f5" stroke="${O}" stroke-width="2" stroke-linejoin="round"/><ellipse cx="0" cy="-10" rx="14" ry="3.5" fill="#bfe6ff" stroke="${O}" stroke-width="1.6"/>`;
    case 'bucketpour': return `<path d="M12,-4 Q34,-2 40,26" fill="none" stroke="#1e88e5" stroke-width="12" stroke-linecap="round"/><path d="M12,-4 Q34,-2 40,26" fill="none" stroke="#6ec6ff" stroke-width="8" stroke-linecap="round"/><g transform="rotate(100)"><path d="M-14,-10 L14,-10 L10,12 L-10,12 Z" fill="#42a5f5" stroke="${O}" stroke-width="2" stroke-linejoin="round"/><ellipse cx="0" cy="-10" rx="14" ry="3.5" fill="#bfe6ff" stroke="${O}" stroke-width="1.6"/></g>`;
    case 'snowball': return `<circle cx="0" cy="-5" r="10" fill="#fff" stroke="${O}" stroke-width="2"/><path d="M-4,-1 q4,3 8,0" stroke="#c4d3e3" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    case 'swimbag': return `<path d="M-8,6 Q0,-8 8,6" fill="none" stroke="${O}" stroke-width="2.2"/><rect x="-15" y="6" width="30" height="27" rx="5" fill="#b3e5fc" fill-opacity=".85" stroke="${O}" stroke-width="2"/><rect x="-10" y="18" width="20" height="10" rx="2" fill="#ffca28" stroke="${O}" stroke-width="1.3"/><path d="M-9,12 h7 m4,0 h7" stroke="#e91e63" stroke-width="4" stroke-linecap="round"/>`;
    case 'pajamas': return `<rect x="-17" y="-10" width="34" height="20" rx="3" fill="#90caf9" stroke="${O}" stroke-width="2"/><path d="M-11,-10 v20 M-4,-10 v20 M4,-10 v20 M11,-10 v20" stroke="#fff" stroke-width="2" opacity=".8"/><path d="M-6,-10 L0,-3 L6,-10" fill="#fff" stroke="${O}" stroke-width="1.6" stroke-linejoin="round"/>`;
    case 'apple': return `<path d="M0,-12 q-2,-6 3,-8" stroke="#6d4c41" stroke-width="2" fill="none"/><path d="M0,-11 C-13,-17 -15,3 -6,9 Q0,12 6,9 C15,3 13,-17 0,-11 Z" fill="#e53935" stroke="${O}" stroke-width="1.8"/><path d="M3,-17 q7,-5 9,1 q-6,3 -9,-1 Z" fill="#43a047"/>`;
    case 'tooth': return `<g transform="translate(0,-4) scale(1.15)"><path d="M-7,-9 Q0,-13 7,-9 Q10,-2 6,2 L4,10 L1,3 L-1,3 L-4,10 L-6,2 Q-10,-2 -7,-9 Z" fill="#fff" stroke="${O}" stroke-width="1.8" stroke-linejoin="round"/></g>`;
    case 'coin500': return `<circle cx="0" cy="-5" r="12" fill="#ffd54f" stroke="${O}" stroke-width="2"/><circle cx="0" cy="-5" r="9" fill="none" stroke="#f9a825" stroke-width="1.4"/><text x="0" y="-1.5" font-size="9" font-weight="900" text-anchor="middle" fill="#8d6e00" font-family="sans-serif">500</text>`;
    case 'four': return [-27, -9, 9, 27].map((a) => `<line x1="0" y1="0" x2="0" y2="-16" stroke="${O}" stroke-width="6.5" stroke-linecap="round" transform="rotate(${a})"/><line x1="0" y1="0" x2="0" y2="-16" stroke="${SKIN}" stroke-width="4" stroke-linecap="round" transform="rotate(${a})"/>`).join('') + circ(0, 1, 6, SKIN, 1.6);
    case 'fan7': return [-30, -10, 10, 30].map((a, i) => `<g transform="rotate(${a})">${card(0, -16, 0, ['7', '2', '7', 'Q'][i])}</g>`).join('');
    default: return '';
  }
}

// ---------- 人 ----------
const POSE = { // 右手, 左手（ローカル座標）
  stand: [[18, -40], [-18, -40]], wave: [[28, -92], [-18, -40]], cheer: [[27, -94], [-27, -94]],
  point: [[42, -66], [-18, -40]], give: [[36, -58], [-18, -40]], hold: [[12, -52], [-12, -52]],
  run: [[30, -54], [-26, -46]], walk: [[22, -44], [-20, -42]], sit: [[20, -42], [-20, -42]],
  cry: [[8, -88], [-8, -88]], duck: [[14, -114], [-14, -114]], trip: [[30, -88], [-22, -92]],
  carry: [[18, -50], [-18, -50]], carried: [[22, -56], [-14, -60]],
  shrug: [[28, -66], [-28, -66]], ride: [[34, -52], [30, -55]],
  underarm: [[9, -50], [-18, -40]],   // わきに はさむ
  mouth: [[12, -70], [-18, -40]],     // 口に 手を あてる
  pour: [[40, -100], [-18, -40]],     // バケツを 高く 上げる
  wash: [[40, -84], [34, -76]],       // 手を あらう
};
function person(who, x, f, pose, extra) {
  const p = PEOPLE[who];
  const flip = extra.includes('flip');
  const it = extra.find((e) => ITEMS.includes(e));
  const wet = extra.includes('wet');
  const rs = extra.includes('rs');   // ローラースケートを はいて いる
  const coat = extra.includes('coat'), wrap = extra.includes('wrap'), longS = extra.includes('long'), rolled = extra.includes('rolled'), towel = extra.includes('towel');
  const COAT = p.kind === 'boy' ? '#2e7d6b' : '#5c6bc0';
  if (pose === 'bed') { // ふとんの 中: 頭だけ
    const hx = x - 46, hy = G - 63;
    return `<g transform="translate(${hx},${hy + 92 * 0.9}) scale(0.9)">${head(p, f)}</g>` +
      `<path d="M${x - 30},${G - 72} Q${x + 20},${G - 82} ${x + 72},${G - 72} L${x + 76},${G - 40} L${x - 34},${G - 40} Z" fill="#8ecae6" stroke="${O}" stroke-width="2"/>` +
      `<path d="M${x - 10},${G - 70} l0,28 M${x + 20},${G - 74} l0,32 M${x + 50},${G - 73} l0,31" stroke="#fff" stroke-width="3" opacity=".7"/>`;
  }
  const s = p.s;
  let dy = 0;
  if (pose === 'sit' || pose === 'duck') dy = 9;
  if (pose === 'ride') dy = -18;
  if (pose === 'carried') dy = -52;
  const rootY = G + dy * s;
  let g = '';
  const isDress = p.kind === 'girl' || p.kind === 'mom';
  const hem = p.kind === 'mom' ? (pose === 'sit' || pose === 'duck' || pose === 'carried' ? -24 : -17) : isDress ? -30 : (p.kind === 'boy' ? -30 : -38);
  const legCol = p.kind === 'dad' ? p.pants : SKIN;
  const lw = p.kind === 'dad' ? 9 : 6;
  // 足
  let L = [-8, -3], R = [8, -3];
  if (pose === 'run') { L = [-20, -6]; R = [17, -12]; }
  if (pose === 'walk') { L = [-13, -3]; R = [12, -3]; }
  if (pose === 'sit' || pose === 'duck') { L = [-10, -13]; R = [10, -13]; }
  if (pose === 'ride') { L = [2, -8]; R = [14, -16]; }
  if (pose === 'carried') { L = [-12, -10]; R = [10, -8]; }
  if (pose === 'trip') { L = [-22, -14]; R = [8, -3]; }
  const hipY = hem - 2;
  g += limb(-7, hipY, L[0], L[1], legCol, lw) + limb(7, hipY, R[0], R[1], legCol, lw);
  const shoe = p.kind === 'girl' ? '#e0457b' : p.kind === 'boy' ? '#333' : p.kind === 'mom' ? '#7b4b2a' : '#2b2b2b';
  g += `<ellipse cx="${L[0] - 1}" cy="${L[1] + 1}" rx="7" ry="4" fill="${shoe}" stroke="${O}" stroke-width="1.6"/><ellipse cx="${R[0] + 1}" cy="${R[1] + 1}" rx="7" ry="4" fill="${shoe}" stroke="${O}" stroke-width="1.6"/>`;
  if (rs) g += [L, R].map(([fx, fy]) => `<rect x="${fx - 8}" y="${fy - 5}" width="16" height="8" rx="3" fill="#fff" stroke="${O}" stroke-width="1.6"/><circle cx="${fx - 5}" cy="${fy + 6}" r="3.6" fill="#ec407a" stroke="${O}" stroke-width="1.4"/><circle cx="${fx + 5}" cy="${fy + 6}" r="3.6" fill="#ec407a" stroke="${O}" stroke-width="1.4"/>`).join('');
  // いす（大人が すわる とき）
  if (pose === 'sit' && (p.kind === 'dad' || p.kind === 'mom')) {
    g = `<rect x="-24" y="-34" width="48" height="7" fill="#a0703c" stroke="${O}" stroke-width="2"/><rect x="-22" y="-80" width="8" height="48" fill="#a0703c" stroke="${O}" stroke-width="2"/><line x1="-20" y1="-27" x2="-20" y2="-9" stroke="${O}" stroke-width="4"/><line x1="20" y1="-27" x2="20" y2="-9" stroke="${O}" stroke-width="4"/>` + g;
  }
  // からだ
  if (p.kind === 'mom') {
    g += `<path d="M-11,-45 L11,-45 Q17,${(hem - 45) / 2} 21,${hem} Q0,${hem + 5} -21,${hem} Q-17,${(hem - 45) / 2} -11,-45 Z" fill="${p.skirt}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>` +
         `<path d="M-6,-38 L-9,${hem - 2} M6,-38 L9,${hem - 2}" stroke="#d8c094" stroke-width="1.6" stroke-linecap="round"/>` +
         `<path d="M-13,-66 Q0,-70 13,-66 L11,-43 L-11,-43 Z" fill="${p.dress}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>` +
         `<path d="M-6,-67 L0,-59 L6,-67 Z" fill="${SKIN}" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/>`;
  } else if (isDress) {
    g += `<path d="M-12,-67 L12,-67 L21,${hem} L-21,${hem} Z" fill="${p.dress}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>` +
         `<path d="M-6,-67 L0,-61 L6,-67" fill="none" stroke="#fff" stroke-width="2"/>`;
  } else {
    if (p.kind === 'boy') g += `<rect x="-14" y="-44" width="28" height="15" rx="2" fill="${p.pants}" stroke="${O}" stroke-width="2"/><rect x="-15" y="-67" width="30" height="25" rx="5" fill="${p.shirt}" stroke="${O}" stroke-width="2"/>`;
    else g += `<rect x="-15" y="-67" width="30" height="31" rx="5" fill="${p.shirt}" stroke="${O}" stroke-width="2"/><line x1="0" y1="-64" x2="0" y2="-38" stroke="${O}" stroke-width="1.2" opacity=".5"/>`;
  }
  if (coat) g += `<path d="M-15,-68 L15,-68 L23,${hem + 6} L-23,${hem + 6} Z" fill="${COAT}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/><line x1="0" y1="-62" x2="0" y2="${hem + 5}" stroke="${O}" stroke-width="1.4" opacity=".6"/><circle cx="5" cy="-52" r="2" fill="#ffd54f"/><circle cx="5" cy="-41" r="2" fill="#ffd54f"/>`;
  if (wrap) g += `<path d="M-15,-66 L15,-66 L23,${hem + 5} L-23,${hem + 5} Z" fill="#fff" stroke="${O}" stroke-width="2" stroke-linejoin="round"/><path d="M-15,-57 H15" stroke="#9fd0f5" stroke-width="3"/><path d="M4,-66 L-8,${hem + 5}" stroke="${O}" stroke-width="1.4" opacity=".5"/>`;
  // 腕
  let [hr, hl] = POSE[pose] || POSE.stand;
  if (pose === 'hold' && it === 'none') { hr = [9, -56]; hl = [-9, -58]; }
  const cloth = p.dress || p.shirt;
  const arm = coat ? COAT : longS ? cloth : p.kind === 'mom' ? p.dress : SKIN;
  g += limb(-12, -62, hl[0], hl[1], arm, 5) + limb(12, -62, hr[0], hr[1], arm, 5);
  if (rolled) { // そでを ひじまで まくった
    const mid = (sx, h) => [r(sx + (h[0] - sx) * 0.45), r(-62 + (h[1] + 62) * 0.45)];
    const a = mid(-12, hl), b = mid(12, hr);
    g += limb(-12, -62, a[0], a[1], cloth, 6) + limb(12, -62, b[0], b[1], cloth, 6) + circ(a[0], a[1], 4.2, '#fff', 1.6) + circ(b[0], b[1], 4.2, '#fff', 1.6);
  }
  if (coat) g += `<path d="M-13,-67 Q0,-59 13,-67" stroke="${O}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-13,-67 Q0,-59 13,-67" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  // 頭
  let hg = head(p, f);
  g += hg;
  g += circ(hl[0], hl[1], 4, SKIN, 1.6) + circ(hr[0], hr[1], 4, SKIN, 1.6);
  // もちもの
  if (it && it !== 'none') {
    const at = pose === 'hold' ? [0, -52] : hr;
    g += `<g transform="translate(${at[0]},${at[1]})${flip ? ' scale(-1,1)' : ''}">${item(it)}</g>`;   // 左右を かえした 人でも 文字は 読める むきに
  }
  if (towel) g += `<path d="M-15,-69 Q0,-58 15,-69 L18,-42 L9,-42 L8,-60 Q0,-55 -8,-60 L-9,-42 L-18,-42 Z" fill="#fff59d" stroke="${O}" stroke-width="1.8" stroke-linejoin="round"/><path d="M-17,-47 h8 M9,-47 h8" stroke="#f9a825" stroke-width="2"/>` +
    `<path d="M-31,-78 q-4,6 0,9 q4,-3 0,-9 Z M31,-84 q-4,6 0,9 q4,-3 0,-9 Z" fill="#7cc4ff" stroke="#3d8fd6" stroke-width="1.2"/>`;
  if (wet) { // ジュースを かぶった
    g += `<g transform="translate(0,-121) rotate(180)"><path d="M-10,-12 L10,-12 L7,10 L-7,10 Z" fill="#fff" fill-opacity=".7" stroke="${O}" stroke-width="2"/></g>` +
      `<path d="M-22,-112 Q-28,-90 -24,-70 M22,-112 Q28,-92 25,-74" stroke="#ffa726" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/>` +
      `<ellipse cx="-26" cy="-64" rx="2.5" ry="4" fill="#ffa726"/><ellipse cx="28" cy="-68" rx="2.5" ry="4" fill="#ffa726"/>`;
  }
  const rot = pose === 'trip' ? ' rotate(28)' : '';
  return `<g transform="translate(${x},${r(rootY)}) scale(${flip ? -s : s},${s})${rot}">${g}</g>`;
}
function headTop(who, x, pose) {
  const p = PEOPLE[who];
  if (pose === 'bed') return [x - 46, G - 63 - 27];
  let dy = 0;
  if (pose === 'sit' || pose === 'duck') dy = 9;
  if (pose === 'ride') dy = -18;
  if (pose === 'carried') dy = -52;
  if (pose === 'trip') return [x + 50 * p.s, G - 108 * p.s];
  return [x, G + dy * p.s - (p.kind === 'mom' ? 115 : 120) * p.s];
}

// ---------- 犬 ----------
function dog(x, y, cap) {
  let s = `<g transform="translate(${x},${y})">` +
    `<path d="M24,-30 q14,-10 10,-22" stroke="${O}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M24,-30 q14,-10 10,-22" stroke="#c98b4f" stroke-width="3" fill="none" stroke-linecap="round"/>` +
    `<ellipse cx="6" cy="-24" rx="24" ry="14" fill="#c98b4f" stroke="${O}" stroke-width="2"/>` +
    [-10, 0, 14, 22].map((lx) => `<rect x="${lx - 3}" y="-14" width="7" height="14" rx="3" fill="#c98b4f" stroke="${O}" stroke-width="1.8"/>`).join('') +
    circ(-18, -40, 16, '#c98b4f') +
    `<ellipse cx="-31" cy="-42" rx="6" ry="11" fill="#8a5a33" stroke="${O}" stroke-width="1.8"/><ellipse cx="-5" cy="-42" rx="6" ry="11" fill="#8a5a33" stroke="${O}" stroke-width="1.8" transform="rotate(-10 -5 -42)"/>` +
    `<circle cx="-23" cy="-43" r="2.4" fill="${O}"/><circle cx="-13" cy="-43" r="2.4" fill="${O}"/><ellipse cx="-18" cy="-35" rx="4" ry="3" fill="${O}"/><path d="M-18,-32 q0,5 4,6" stroke="#e55" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  if (cap) s += `<path d="M-33,-52 Q-18,-70 -3,-52 Z" fill="#e53935" stroke="${O}" stroke-width="2"/><path d="M-3,-52 l12,2 l-12,2 Z" fill="#c62828" stroke="${O}" stroke-width="1.5"/>`;
  return s + '</g>';
}

// ---------- 背景 ----------
function background(name) {
  const rect = (y, h, c) => `<rect x="0" y="${y}" width="${W}" height="${h}" fill="${c}"/>`;
  switch (name) {
    case 'park': return rect(0, H, '#cdeeff') + `<ellipse cx="80" cy="215" rx="140" ry="40" fill="#b7e39b"/><ellipse cx="270" cy="220" rx="120" ry="34" fill="#b7e39b"/>` + rect(222, 58, '#9bd77a') +
      `<circle cx="60" cy="40" r="0" fill="none"/>` + cloud(230, 40, 1);
    case 'outside': return rect(0, H, '#cdeeff') + rect(205, 30, '#9bd77a') + rect(235, 45, '#b9b9c0') + `<path d="M0,258 H${W}" stroke="#fff" stroke-width="3" stroke-dasharray="18 14"/>` + cloud(80, 45, 0.9);
    case 'kitchen': return rect(0, H, '#fff3d6') + rect(215, 65, '#e2c29b') + `<path d="M0,215 H${W}" stroke="#c9a679" stroke-width="3"/>` +
      `<rect x="16" y="28" width="70" height="44" rx="4" fill="#ffe7b3" stroke="#d8b77a" stroke-width="2"/><line x1="51" y1="28" x2="51" y2="72" stroke="#d8b77a" stroke-width="2"/>`;
    case 'room': return rect(0, H, '#fde8ef') + rect(215, 65, '#d9b38c') + `<path d="M0,215 H${W}" stroke="#bf946a" stroke-width="3"/>` +
      [40, 120, 200, 280].map((xx) => `<circle cx="${xx}" cy="60" r="3" fill="#f7c6d6"/><circle cx="${xx + 40}" cy="140" r="3" fill="#f7c6d6"/>`).join('');
    case 'store': return rect(0, H, '#eef3f8') + rect(215, 65, '#cfd4da') + `<path d="M0,215 H${W}" stroke="#aab2bb" stroke-width="3"/>` +
      [10, 170].map((sx) => `<rect x="${sx}" y="70" width="140" height="145" fill="#fff" stroke="#8d99a6" stroke-width="3"/><line x1="${sx}" y1="118" x2="${sx + 140}" y2="118" stroke="#8d99a6" stroke-width="3"/><line x1="${sx}" y1="166" x2="${sx + 140}" y2="166" stroke="#8d99a6" stroke-width="3"/>` +
        [0, 1, 2].map((row) => [0, 1, 2, 3].map((i) => (row + i + (sx > 100 ? 1 : 0)) % 3 === 0
          ? `<circle cx="${sx + 20 + i * 33}" cy="${105 + row * 48}" r="11" fill="${['#ff8a65', '#4fc3f7', '#aed581', '#ffd54f'][(i + row) % 4]}" stroke="#3a3a3a" stroke-width="1.6"/>`
          : `<rect x="${sx + 9 + i * 33}" y="${92 + row * 48}" width="22" height="24" rx="2" fill="${['#ffd54f', '#ff8a65', '#4fc3f7', '#aed581'][(i + row) % 4]}" stroke="#3a3a3a" stroke-width="1.6"/>`).join('')).join('')).join('') +
      `<rect x="100" y="18" width="120" height="34" rx="6" fill="#ef5350" stroke="#3a3a3a" stroke-width="2"/><text x="160" y="42" font-size="20" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">SPORTS</text>`;
    case 'school': return rect(0, H, '#eaf4e3') + rect(215, 65, '#cfb08a') + `<path d="M0,215 H${W}" stroke="#b08e66" stroke-width="3"/>` +
      `<rect x="250" y="40" width="58" height="40" fill="#2f5d46" stroke="#8a6a44" stroke-width="4"/><path d="M258,52 h20 M258,62 h34" stroke="#fff" stroke-width="2" opacity=".7"/>`;
    case 'night': return rect(0, H, '#2f3b6b') + rect(215, 65, '#4a4f7a') +
      `<rect x="232" y="26" width="72" height="62" rx="4" fill="#16204a" stroke="#c9b48a" stroke-width="4"/><circle cx="282" cy="46" r="10" fill="#fff4b0"/><circle cx="287" cy="42" r="9" fill="#16204a"/>` +
      [[245, 40], [258, 70], [292, 74], [270, 58]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="1.6" fill="#fff"/>`).join('');
    case 'snow': return rect(0, H, '#dfe8f2') + rect(210, 70, '#ffffff') + `<path d="M0,212 Q80,200 160,212 T320,210" stroke="#cfdbe8" stroke-width="3" fill="none"/>` +
      Array.from({ length: 26 }, (_, i) => `<circle cx="${(i * 53) % 320 + 6}" cy="${(i * 37) % 200 + 8}" r="${2 + (i % 3)}" fill="#fff" stroke="#c4d3e3" stroke-width=".8"/>`).join('');
    case 'bath': return rect(0, H, '#dff3f7') + [50, 84, 118, 152, 186].map((yy) => `<path d="M0,${yy} H${W}" stroke="#c2e3ea" stroke-width="2"/>`).join('') +
      [40, 80, 120, 160, 200, 240, 280].map((xx) => `<path d="M${xx},0 V215" stroke="#c2e3ea" stroke-width="2"/>`).join('') + rect(215, 65, '#b7d9e2') + `<path d="M0,215 H${W}" stroke="#8fbac6" stroke-width="3"/>`;
    case 'pool': return rect(0, H, '#cdeeff') + cloud(70, 110, 0.8) + cloud(250, 120, 0.7) + rect(150, 22, '#f3e7c6') + `<path d="M0,150 H${W}" stroke="#d9c79c" stroke-width="3"/>` + rect(172, 108, '#5cc8f2') +
      `<path d="M0,172 H${W}" stroke="#2f9fd0" stroke-width="3"/>` + [190, 206].map((yy, i) => `<path d="M${i * 20},${yy} q10,-5 20,0 t20,0 M${120 + i * 30},${yy} q10,-5 20,0 t20,0 M${230 - i * 10},${yy} q10,-5 20,0 t20,0" stroke="#d7f3ff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`).join('');
    default: return rect(0, H, '#f4f4f4');
  }
}
function balloon(x, y, col) {
  return `<g transform="translate(${x},${y})"><path d="M0,0 Q5,-13 0,-25" stroke="${O}" stroke-width="1.6" fill="none"/><ellipse cx="0" cy="-43" rx="15" ry="18" fill="${col || '#ff5252'}" stroke="${O}" stroke-width="2"/><path d="M-3,-25 L3,-25 L0,-29 Z" fill="${col || '#ff5252'}" stroke="${O}" stroke-width="1.5"/><ellipse cx="-5" cy="-50" rx="3" ry="5" fill="#fff" opacity=".6"/></g>`;
}
function stopwatch(x, y, sc, txt) {
  return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="-5" y="-31" width="10" height="9" rx="2" fill="#90a4ae" stroke="${O}" stroke-width="2"/><circle r="22" fill="#fff" stroke="${O}" stroke-width="3"/><circle r="17" fill="#e3f2fd"/>` +
    (txt ? `<text x="0" y="6" font-size="15" font-weight="900" text-anchor="middle" fill="#d32f2f" font-family="sans-serif">${txt}</text>` : `<line x1="0" y1="0" x2="0" y2="-13" stroke="#d32f2f" stroke-width="3" stroke-linecap="round"/><circle r="2.5" fill="${O}"/>`) + '</g>';
}
function piece(x, y, col, sc) {
  return `<g transform="translate(${x},${y}) scale(${sc || 1})"><path d="M-7,-7 H-2.5 A3,3 0 1 1 2.5,-7 H7 V-2.5 A3,3 0 1 1 7,2.5 V7 H-7 Z" fill="${col}" stroke="${O}" stroke-width="1.6" stroke-linejoin="round"/></g>`;
}
function treadmill() {
  return `<rect x="-44" y="-12" width="88" height="12" rx="6" fill="#555" stroke="${O}" stroke-width="2.5"/><rect x="-36" y="-9" width="64" height="5" rx="2.5" fill="#9e9e9e"/><line x1="30" y1="-12" x2="40" y2="-66" stroke="${O}" stroke-width="6" stroke-linecap="round"/><rect x="24" y="-80" width="32" height="15" rx="4" fill="#90caf9" stroke="${O}" stroke-width="2.5"/><line x1="24" y1="-62" x2="2" y2="-56" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`;
}
function teddy() {
  return `${circ(-9, -26, 5, '#a1774f', 1.5)}${circ(9, -26, 5, '#a1774f', 1.5)}${circ(0, -18, 11, '#c49a6c', 1.8)}<ellipse cx="0" cy="2" rx="12" ry="11" fill="#c49a6c" stroke="#3a3a3a" stroke-width="1.8"/><circle cx="-4" cy="-20" r="1.6" fill="#3a3a3a"/><circle cx="4" cy="-20" r="1.6" fill="#3a3a3a"/><ellipse cx="0" cy="-14" rx="3" ry="2.2" fill="#3a3a3a"/>`;
}
function cloud(x, y, s) {
  return `<g transform="translate(${x},${y}) scale(${s})" fill="#fff"><circle cx="-18" cy="4" r="13"/><circle cx="0" cy="-4" r="17"/><circle cx="20" cy="4" r="13"/><rect x="-18" y="4" width="38" height="13"/></g>`;
}

// ---------- 部品 ----------
// かんがえの ふきだし（中身を 入れる）
function thinkb(inner) {
  return `<circle cx="-50" cy="52" r="5" fill="#fff" stroke="${O}" stroke-width="1.8"/><circle cx="-38" cy="38" r="8" fill="#fff" stroke="${O}" stroke-width="1.8"/><ellipse cx="0" cy="0" rx="50" ry="36" fill="#fff" stroke="${O}" stroke-width="2"/>` + inner;
}
function snowman() {
  return `<path d="M-22,-44 l-18,-12 m6,-2 l-2,8 M22,-44 l18,-12 m-6,-2 l2,8" stroke="#6d4c41" stroke-width="3.5" fill="none" stroke-linecap="round"/>` +
    circ(0, -26, 27, '#fff') + circ(0, -68, 19, '#fff') +
    `<path d="M-14,-84 L14,-84 L11,-104 L-11,-104 Z" fill="#42a5f5" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>` +
    `<circle cx="-7" cy="-72" r="2.4" fill="${O}"/><circle cx="7" cy="-72" r="2.4" fill="${O}"/><path d="M0,-67 l14,3 l-14,3 Z" fill="#ff8f00" stroke="${O}" stroke-width="1.4"/>` +
    `<circle cx="0" cy="-36" r="2.6" fill="${O}"/><circle cx="0" cy="-24" r="2.6" fill="${O}"/><circle cx="0" cy="-12" r="2.6" fill="${O}"/>`;
}
// ふろおけ。lv = 水の 高さ（0〜1）
function tub(lv) {
  const top = -58 + (1 - lv) * 46;
  return `<path d="M-70,-62 H70 L62,-8 Q60,0 52,0 H-52 Q-60,0 -62,-8 Z" fill="#fff" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M${-68 + (top + 62) * 0.15},${top} H${68 - (top + 62) * 0.15} L60,-9 Q59,-3 52,-3 H-52 Q-59,-3 -60,-9 Z" fill="#7fd0f5" opacity=".8"/>` +
    `<path d="M${-56},${top} q8,-4 16,0 t16,0 t16,0 t16,0 t16,0 t16,0 t16,0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".9"/>` +
    `<rect x="-78" y="-70" width="156" height="11" rx="5.5" fill="#f5f5f5" stroke="${O}" stroke-width="2.5"/>`;
}
function faucet(run, len, base) {
  return (run ? `<line x1="0" y1="2" x2="0" y2="${len}" stroke="#1e88e5" stroke-width="9" stroke-linecap="round"/><line x1="0" y1="2" x2="0" y2="${len}" stroke="#6ec6ff" stroke-width="5.5" stroke-linecap="round"/>` : '') +
    `<path d="M-26,${base} V-18 Q-26,-30 -14,-30 H-10 Q0,-30 0,-20 V-4" fill="none" stroke="${O}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M-26,${base} V-18 Q-26,-30 -14,-30 H-10 Q0,-30 0,-20 V-4" fill="none" stroke="#b0bec5" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M-32,-36 h12" stroke="${O}" stroke-width="7" stroke-linecap="round"/><path d="M-32,-36 h12" stroke="#ef5350" stroke-width="4" stroke-linecap="round"/>`;
}
// 口の 中を 大きく 見せる まる。mode: wiggle（1本 ぐらぐら）, 4（4本）, hang（ぬけそう）
function toothzoom(mode) {
  const tw = 15, xs = [-32, -16, 0, 16, 32];
  const wig = (x, y) => `<path d="M${x - 12},${y - 6} q-5,6 0,12 M${x + 12},${y - 6} q5,6 0,12" stroke="#ffee58" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
  let t = '';
  xs.forEach((x, i) => {
    let rot = 0, dy = 0, mark = false;
    if (mode === 'wiggle' && i === 2) { rot = 16; mark = true; }
    if (mode === 'hang' && i === 2) { rot = 38; dy = 8; mark = true; }
    if (mode === '4' && i !== 2) { rot = i % 2 ? -15 : 15; mark = true; }
    t += `<g transform="translate(${x},${-14 + dy}) rotate(${rot})"><rect x="${-tw / 2}" y="-2" width="${tw}" height="21" rx="4.5" fill="#fff" stroke="${O}" stroke-width="1.8"/></g>`;
    if (mark && mode !== '4') t += wig(x + (rot ? 3 : 0), 0 + dy);
    if (mark && mode === '4') t += `<path d="M${x - 5},14 q5,6 10,0" stroke="#ffee58" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  });
  return `<circle r="46" fill="#a83232" stroke="${O}" stroke-width="3"/><path d="M-44,-14 A46,46 0 0 1 44,-14 Z" fill="#ff9aa8"/><path d="M-37,27 A46,46 0 0 0 37,27 Q0,12 -37,27 Z" fill="#ff7f8f"/>` + t +
    `<circle r="46" fill="none" stroke="${O}" stroke-width="3"/>`;
}
function fairy() {
  return `<ellipse cx="-13" cy="-24" rx="13" ry="8" fill="#e1f5fe" stroke="#81d4fa" stroke-width="1.6" transform="rotate(28 -13 -24)"/><ellipse cx="13" cy="-24" rx="13" ry="8" fill="#e1f5fe" stroke="#81d4fa" stroke-width="1.6" transform="rotate(-28 13 -24)"/>` +
    `<path d="M-4,-6 l-2,10 M4,-6 l2,10" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/>` +
    `<path d="M-6,-26 L6,-26 L11,-6 L-11,-6 Z" fill="#ce93d8" stroke="${O}" stroke-width="1.8" stroke-linejoin="round"/>` +
    `<path d="M6,-22 L20,-32" stroke="${O}" stroke-width="2" stroke-linecap="round"/><path transform="translate(22,-35) scale(.55)" d="M0,-14 L4,-4 L14,0 L4,4 L0,14 L-4,4 L-14,0 L-4,-4 Z" fill="#ffd54f" stroke="#f9a825" stroke-width="2"/>` +
    circ(0, -35, 10, SKIN, 1.8) + `<path d="M-10,-37 Q-9,-48 0,-47 Q9,-48 10,-37 Q4,-42 0,-41 Q-4,-42 -10,-37 Z" fill="#ffcc80" stroke="${O}" stroke-width="1.4"/>` +
    `<circle cx="-3.5" cy="-34" r="1.3" fill="${O}"/><circle cx="3.5" cy="-34" r="1.3" fill="${O}"/><path d="M-3,-30 q3,3 6,0" stroke="${O}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;
}
function prop(n, x, y, a) {
  const g = (s) => `<g transform="translate(${x},${y})">${s}</g>`;
  switch (n) {
    case 'sun': return g(`${Array.from({ length: 8 }, (_, i) => `<line x1="0" y1="0" x2="0" y2="-30" stroke="#ffb300" stroke-width="3" stroke-linecap="round" transform="rotate(${i * 45})"/>`).join('')}<circle r="18" fill="#ffd54f" stroke="#ffb300" stroke-width="2"/>`);
    case 'tree': return g(`<rect x="-8" y="-70" width="16" height="70" fill="#a0703c" stroke="${O}" stroke-width="2"/><circle cx="0" cy="-95" r="34" fill="#5cb85c" stroke="${O}" stroke-width="2"/><circle cx="-22" cy="-80" r="20" fill="#5cb85c" stroke="${O}" stroke-width="2"/><circle cx="22" cy="-80" r="20" fill="#5cb85c" stroke="${O}" stroke-width="2"/><circle cx="0" cy="-82" r="22" fill="#5cb85c"/>`);
    case 'ball': return g(`${circ(0, 0, 12, '#ff5252')}<path d="M-12,0 Q0,7 12,0" stroke="#fff" stroke-width="3" fill="none"/>`);
    case 'speed': return g(`<path d="M0,-12 h28 M6,0 h34 M0,12 h28" stroke="${O}" stroke-width="2.4" stroke-linecap="round" opacity=".6"/>`);
    case 'sweat': return g(`<path d="M0,-10 Q7,0 0,5 Q-7,0 0,-10 Z" fill="#7cc4ff" stroke="#3d8fd6" stroke-width="1.5"/>`);
    case 'growl': return g(`<text x="0" y="0" font-size="20" font-weight="900" fill="#ff7043" stroke="#fff" stroke-width="4" paint-order="stroke" transform="rotate(-12)" font-family="sans-serif">GROWL~</text>`);
    case 'pot': return g(`<path d="M-26,-30 L26,-30 L22,0 L-22,0 Z" fill="#9aa5b1" stroke="${O}" stroke-width="2"/><rect x="-30" y="-36" width="60" height="7" rx="3" fill="#7d8894" stroke="${O}" stroke-width="2"/><path d="M-10,-44 q-6,-10 0,-20 M4,-44 q-6,-10 0,-20 M18,-44 q-6,-10 0,-20" stroke="#bbb" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="-40" y="0" width="80" height="${G - y}" fill="#ddd" stroke="${O}" stroke-width="2"/>`);
    case 'house': return g(`<rect x="-45" y="-70" width="90" height="70" fill="#ffcc80" stroke="${O}" stroke-width="2"/><path d="M-55,-68 L0,-115 L55,-68 Z" fill="#e57373" stroke="${O}" stroke-width="2"/><rect x="-12" y="-38" width="24" height="38" fill="#8d6e63" stroke="${O}" stroke-width="2"/><rect x="20" y="-55" width="18" height="16" fill="#bbdefb" stroke="${O}" stroke-width="2"/>`);
    case 'achoo': return g(`<path d="M0,0 l26,-14 M0,4 l30,2 M0,8 l24,16" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/><circle cx="34" cy="-16" r="3" fill="#bfe3ff"/><circle cx="38" cy="6" r="3" fill="#bfe3ff"/><circle cx="30" cy="26" r="3" fill="#bfe3ff"/>`);
    case 'window': return g(`<rect x="-46" y="-36" width="92" height="72" fill="#bfe6ff" stroke="#c9a679" stroke-width="5"/><line x1="0" y1="-36" x2="0" y2="36" stroke="#c9a679" stroke-width="4"/><line x1="-46" y1="0" x2="46" y2="0" stroke="#c9a679" stroke-width="4"/>`);
    case 'rain': return g(`<rect x="-44" y="-34" width="88" height="68" fill="#6f7f95" opacity=".85"/>${Array.from({ length: 16 }, (_, i) => `<line x1="${-40 + (i * 23) % 82}" y1="${-32 + (i * 17) % 50}" x2="${-46 + (i * 23) % 82}" y2="${-16 + (i * 17) % 50}" stroke="#d6ecff" stroke-width="2.4" stroke-linecap="round"/>`).join('')}<line x1="0" y1="-36" x2="0" y2="36" stroke="#c9a679" stroke-width="4"/><line x1="-46" y1="0" x2="46" y2="0" stroke="#c9a679" stroke-width="4"/>`);
    case 'bus': {
      const sc = a === 'big' ? 1.4 : 0.45;
      return g(`<g transform="scale(${sc})"><rect x="-70" y="-62" width="140" height="52" rx="10" fill="#ffca28" stroke="${O}" stroke-width="2.5"/>${[-52, -24, 4, 32].map((wx) => `<rect x="${wx}" y="-54" width="22" height="18" rx="3" fill="#bfe6ff" stroke="${O}" stroke-width="2"/>`).join('')}${circ(-40, -10, 11, '#444', 2.5)}${circ(40, -10, 11, '#444', 2.5)}<text x="0" y="-22" font-size="12" text-anchor="middle" font-weight="900" fill="${O}" font-family="sans-serif">BUS</text></g>`);
    }
    case 'swing': return g(`<path d="M-60,0 L-45,-150 L45,-150 L60,0 M-45,-150 L-30,0 M45,-150 L30,0" stroke="#e57373" stroke-width="6" fill="none" stroke-linejoin="round"/><line x1="-20" y1="-150" x2="-20" y2="-25" stroke="${O}" stroke-width="2"/><line x1="20" y1="-150" x2="20" y2="-25" stroke="${O}" stroke-width="2"/><rect x="-26" y="-27" width="52" height="7" rx="3" fill="#8d6e63" stroke="${O}" stroke-width="2"/>`);
    case 'door': return g(`<rect x="-30" y="-130" width="60" height="130" fill="#b07a45" stroke="${O}" stroke-width="2.5"/><rect x="-22" y="-120" width="44" height="50" fill="none" stroke="#8a5a2b" stroke-width="2"/><circle cx="-18" cy="-60" r="4" fill="#ffd54f" stroke="${O}" stroke-width="1.5"/>`);
    case 'shoes': return g(`<path d="M-22,0 q0,-10 10,-10 q8,0 10,6 l0,4 Z M2,0 q0,-10 10,-10 q8,0 10,6 l0,4 Z" fill="#e0457b" stroke="${O}" stroke-width="1.8"/><path d="M-14,-8 l6,4 M10,-8 l6,4" stroke="#fff" stroke-width="1.5"/>`);
    case 'blocks': {
      const n = +a || 3, col = ['#ef5350', '#42a5f5', '#ffca28', '#66bb6a', '#ab47bc', '#ff7043'];
      return g(Array.from({ length: n }, (_, i) => `<rect x="${-15 + (i % 2 ? 3 : -2)}" y="${-20 * (i + 1)}" width="30" height="20" fill="${col[i % 6]}" stroke="${O}" stroke-width="2"/>`).join(''));
    }
    case 'sparkle': return g([[0, 0, 1], [-30, 18, .6], [28, 16, .7]].map(([a1, b1, s1]) => `<path transform="translate(${a1},${b1}) scale(${s1})" d="M0,-14 L4,-4 L14,0 L4,4 L0,14 L-4,4 L-14,0 L-4,-4 Z" fill="#ffd54f" stroke="#f9a825" stroke-width="1.5"/>`).join(''));
    case 'clock': return g(`${circ(0, 0, 20, '#fff', 3)}<line x1="0" y1="0" x2="0" y2="-13" stroke="${O}" stroke-width="3" stroke-linecap="round"/><line x1="0" y1="0" x2="-9" y2="5" stroke="${O}" stroke-width="3" stroke-linecap="round"/>`);
    case 'table': return g(`<rect x="-72" y="-62" width="144" height="10" rx="3" fill="#a0703c" stroke="${O}" stroke-width="2"/><rect x="-64" y="-52" width="8" height="52" fill="#a0703c" stroke="${O}" stroke-width="2"/><rect x="56" y="-52" width="8" height="52" fill="#a0703c" stroke="${O}" stroke-width="2"/>`);
    case 'desk': return g(`<rect x="-46" y="-62" width="92" height="9" rx="2" fill="#d7b98e" stroke="${O}" stroke-width="2"/><rect x="-40" y="-53" width="80" height="14" fill="#b0905f" stroke="${O}" stroke-width="2"/><line x1="-38" y1="-39" x2="-38" y2="0" stroke="#888" stroke-width="5"/><line x1="38" y1="-39" x2="38" y2="0" stroke="#888" stroke-width="5"/>`);
    case 'toast': return g(`<ellipse cx="0" cy="0" rx="18" ry="4" fill="#fff" stroke="${O}" stroke-width="1.6"/><path d="M-12,-2 L-12,-14 Q-12,-22 0,-22 Q12,-22 12,-14 L12,-2 Z" fill="#e6a85c" stroke="${O}" stroke-width="1.8"/><rect x="-8" y="-16" width="16" height="11" fill="#ffe7a8"/>`);
    case 'pizza': return g(`<ellipse cx="0" cy="-3" rx="34" ry="9" fill="#ffd36b" stroke="${O}" stroke-width="2"/><ellipse cx="0" cy="-5" rx="28" ry="6" fill="#f4a43a"/>${[-16, -4, 8, 18].map((px, i) => `<ellipse cx="${px}" cy="${-5 + (i % 2) * 2}" rx="3.5" ry="2" fill="#c62828"/>`).join('')}`);
    case 'plate': return g(`<ellipse cx="0" cy="-2" rx="26" ry="6" fill="#fff" stroke="${O}" stroke-width="2"/><ellipse cx="0" cy="-3" rx="16" ry="3" fill="#eee"/>`);
    case 'cookies': return g(`<ellipse cx="0" cy="-2" rx="30" ry="7" fill="#fff" stroke="${O}" stroke-width="2"/>${[-14, 0, 14, -7, 7].map((cx, i) => `<circle cx="${cx}" cy="${i < 3 ? -8 : -16}" r="8" fill="#d9a066" stroke="${O}" stroke-width="1.6"/><circle cx="${cx - 2}" cy="${(i < 3 ? -8 : -16) - 1}" r="1.4" fill="#5b3a1e"/><circle cx="${cx + 2}" cy="${(i < 3 ? -8 : -16) + 2}" r="1.4" fill="#5b3a1e"/>`).join('')}`);
    case 'broken': return g(`<g transform="rotate(-20)"><rect x="-22" y="-4" width="18" height="6" fill="#ffd34d" stroke="${O}" stroke-width="1.5"/><path d="M-4,-4 l3,2 l-3,2 l3,2" stroke="${O}" fill="none" stroke-width="1.5"/></g><g transform="translate(14,-4) rotate(25)"><rect x="0" y="-3" width="12" height="6" fill="#ffd34d" stroke="${O}" stroke-width="1.5"/><path d="M12,-3 L18,0 L12,3 Z" fill="#f2c79a" stroke="${O}" stroke-width="1.3"/></g><path d="M-2,-14 l4,-6 M6,-14 l6,-4" stroke="${O}" stroke-width="2"/>`);
    case 'heart': return g(`<path d="M0,10 C-22,-6 -10,-22 0,-10 C10,-22 22,-6 0,10 Z" fill="#ff6b8b" stroke="#d6336c" stroke-width="2"/>`);
    case 'present': {
      const sc = a === 'big' ? 1.8 : 1;
      return g(`<g transform="scale(${sc}) translate(0,-14)">${item('present')}</g>`);
    }
    case 'openbox': return g(`<rect x="-32" y="-46" width="64" height="46" fill="#e74c3c" stroke="${O}" stroke-width="2"/><rect x="-5" y="-46" width="10" height="46" fill="#ffd34d"/><g transform="translate(52,-70) rotate(30)"><rect x="-36" y="-10" width="72" height="12" fill="#e74c3c" stroke="${O}" stroke-width="2"/></g>` + prop('sparkle', 0, -95));
    case 'question': return g(`<text x="0" y="0" font-size="44" font-weight="900" fill="#ff7043" stroke="#fff" stroke-width="5" paint-order="stroke" text-anchor="middle" font-family="sans-serif">?</text>`);
    case 'bike': case 'ridebike': return g(`${circ(-38, -22, 22, 'none', 4)}${circ(38, -22, 22, 'none', 4)}<path d="M-38,-22 L-8,-22 L20,-52 L-14,-52 Z M-8,-22 L-20,-62 M20,-52 L38,-22 M20,-52 L24,-68" stroke="#e53935" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="M-30,-63 h18" stroke="${O}" stroke-width="5" stroke-linecap="round"/><path d="M18,-70 h14" stroke="${O}" stroke-width="4" stroke-linecap="round"/>`);
    case 'giraffe': return g(`<g transform="scale(.8)"><path d="M-30,0 L-26,-50 M-10,0 L-12,-50 M14,0 L12,-50 M30,0 L28,-50" stroke="#e8b04b" stroke-width="8" stroke-linecap="round"/><ellipse cx="0" cy="-60" rx="38" ry="18" fill="#f5c45e" stroke="${O}" stroke-width="2"/><path d="M-26,-64 L-36,-150 L-22,-150 L-14,-66 Z" fill="#f5c45e" stroke="${O}" stroke-width="2"/><ellipse cx="-36" cy="-156" rx="18" ry="11" fill="#f5c45e" stroke="${O}" stroke-width="2"/><circle cx="-40" cy="-159" r="2.5" fill="${O}"/><path d="M-30,-166 l-2,-10 M-22,-164 l2,-10" stroke="${O}" stroke-width="3" stroke-linecap="round"/>${[[-6, -62], [12, -56], [-20, -100], [-28, -126], [20, -66]].map(([sx, sy]) => `<circle cx="${sx}" cy="${sy}" r="4.5" fill="#b9792b"/>`).join('')}</g>`);
    case 'bed': return g(`<rect x="-90" y="-110" width="12" height="110" rx="3" fill="#a0703c" stroke="${O}" stroke-width="2"/><rect x="-80" y="-48" width="162" height="32" rx="4" fill="#c9905a" stroke="${O}" stroke-width="2"/><rect x="-78" y="-16" width="8" height="16" fill="#a0703c"/><rect x="72" y="-16" width="8" height="16" fill="#a0703c"/><ellipse cx="-48" cy="-56" rx="26" ry="11" fill="#fff" stroke="${O}" stroke-width="2"/>`);
    case 'think': return g(`<circle cx="-56" cy="58" r="5" fill="#fff" stroke="${O}" stroke-width="1.8"/><circle cx="-44" cy="44" r="8" fill="#fff" stroke="${O}" stroke-width="1.8"/><ellipse cx="0" cy="0" rx="56" ry="40" fill="#fff" stroke="${O}" stroke-width="2"/>` + `<g transform="translate(20,34) scale(.42)">${prop('giraffe', 0, 0)}</g>` + `<g transform="translate(-20,30) scale(.5)">${'<ellipse cx="0" cy="-30" rx="30" ry="22" fill="#b0bec5" stroke="#3a3a3a" stroke-width="3"/><circle cx="-28" cy="-38" r="16" fill="#b0bec5" stroke="#3a3a3a" stroke-width="3"/><path d="M-40,-30 q-8,20 4,30" stroke="#3a3a3a" stroke-width="6" fill="none"/><circle cx="-32" cy="-42" r="3" fill="#3a3a3a"/>'}</g>`);
    case 'thinkcats': return g(`<circle cx="-80" cy="90" r="6" fill="#fff" stroke="${O}" stroke-width="1.8"/><circle cx="-66" cy="74" r="9" fill="#fff" stroke="${O}" stroke-width="1.8"/><ellipse cx="0" cy="20" rx="80" ry="54" fill="#6f7f95" stroke="${O}" stroke-width="2"/>` +
      Array.from({ length: 10 }, (_, i) => `<line x1="${-60 + i * 13}" y1="${-15 + (i % 3) * 10}" x2="${-64 + i * 13}" y2="${-2 + (i % 3) * 10}" stroke="#d6ecff" stroke-width="2.2" stroke-linecap="round"/>`).join('') +
      [[-38, 6, 'c'], [6, 32, 'd'], [40, 4, 'c'], [-10, -10, 'd'], [-50, 40, 'd'], [44, 44, 'c']].map(([cx, cy, k]) => k === 'c'
        ? `<g transform="translate(${cx},${cy}) rotate(${cx % 30})"><circle r="10" fill="#ffb74d" stroke="${O}" stroke-width="1.6"/><path d="M-9,-5 L-8,-15 L-2,-9 M9,-5 L8,-15 L2,-9" fill="#ffb74d" stroke="${O}" stroke-width="1.6"/><circle cx="-3.5" cy="-1" r="1.4" fill="${O}"/><circle cx="3.5" cy="-1" r="1.4" fill="${O}"/><path d="M-2,3 q2,2 4,0" stroke="${O}" fill="none" stroke-width="1.2"/></g>`
        : `<g transform="translate(${cx},${cy}) rotate(${-cx % 25})"><circle r="10" fill="#c98b4f" stroke="${O}" stroke-width="1.6"/><ellipse cx="-10" cy="0" rx="4" ry="8" fill="#8a5a33" stroke="${O}" stroke-width="1.4"/><ellipse cx="10" cy="0" rx="4" ry="8" fill="#8a5a33" stroke="${O}" stroke-width="1.4"/><circle cx="-3.5" cy="-2" r="1.4" fill="${O}"/><circle cx="3.5" cy="-2" r="1.4" fill="${O}"/><ellipse cx="0" cy="3" rx="2.4" ry="1.8" fill="${O}"/></g>`).join(''));
    case 'dropped': return g(`<ellipse cx="0" cy="-3" rx="20" ry="6" fill="#ffb3c7" stroke="${O}" stroke-width="1.8"/><path d="M-6,-6 L4,-30 L12,-6 Z" fill="#e2a86a" stroke="${O}" stroke-width="1.8" transform="rotate(20 4 -18)"/>`);
    case 'flyjuice': return g(`<g transform="rotate(-50)">${item('juice')}</g><path d="M14,-16 q20,-10 34,6" stroke="#ffa726" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="50" cy="0" r="4" fill="#ffa726"/><circle cx="40" cy="-24" r="3.5" fill="#ffa726"/><circle cx="56" cy="-14" r="3" fill="#ffa726"/>`);
    case 'yawn': return g(`<path d="M0,0 q8,-6 16,0 q8,6 16,0 M4,12 q8,-6 16,0 q8,6 16,0" stroke="#c7cff7" stroke-width="2.6" fill="none" stroke-linecap="round"/>`);
    case 'zzz': return g(`<text font-family="sans-serif" font-weight="900" fill="#c7cff7"><tspan x="0" y="0" font-size="16">z</tspan><tspan x="14" y="-16" font-size="22">z</tspan><tspan x="32" y="-36" font-size="28">Z</tspan></text>`);
    case 'shuffle': return g(`${[-26, -14, 0, 14, 26].map((cx, i) => card(cx, -Math.sqrt(900 - cx * cx) + 10, cx * 1.5, 'back')).join('')}<path d="M-34,-8 Q0,-48 34,-8" stroke="${O}" stroke-width="1.6" fill="none" stroke-dasharray="4 4" opacity=".5"/>`);
    case 'flycards': return g(`${card(0, 0, -20, 'back')}${card(34, 8, 15, 'back')}${card(70, 2, -10, 'back')}<path d="M-14,-12 h-16 M-12,-2 h-20 M-14,8 h-16" stroke="${O}" stroke-width="2" stroke-linecap="round" opacity=".5"/>`);
    case 'cardpile': return g(`${card(-10, -4, -12, '7')}${card(8, -4, 10, '7')}${a === '2' ? card(-36, -4, -8, '4') + card(-22, -2, 14, '4') : ''}`);
    case 'decktable': return g([0, 1, 2, 3, 4].map((i) => card(0, -4 - i * 1.6, 90, 'back')).join(''));
    case 'toybox': return g(`<rect x="-34" y="-40" width="68" height="40" rx="3" fill="#ffb74d" stroke="${O}" stroke-width="2"/><rect x="-34" y="-40" width="68" height="8" fill="#ffa726" stroke="${O}" stroke-width="2"/>${circ(-14, -48, 10, '#ff5252')}<rect x="2" y="-58" width="18" height="18" fill="#42a5f5" stroke="${O}" stroke-width="2"/><g transform="translate(-24,-62)">${teddy()}</g>`);
    case 'mess': return g(`<rect x="-120" y="-14" width="20" height="14" fill="#ef5350" stroke="${O}" stroke-width="2" transform="rotate(-15 -110 -7)"/><rect x="-60" y="-12" width="18" height="12" fill="#66bb6a" stroke="${O}" stroke-width="2" transform="rotate(20 -51 -6)"/>${circ(-84, -10, 9, '#ffca28')}<rect x="40" y="-16" width="20" height="16" fill="#42a5f5" stroke="${O}" stroke-width="2" transform="rotate(10 50 -8)"/><g transform="translate(90,-2) rotate(-70)">${teddy()}</g>${card(-20, -6, 70, 'back')}${card(10, -4, -30, '7')}<path d="M70,-4 l14,-2 l-2,6 Z" fill="#ab47bc" stroke="${O}" stroke-width="1.5"/><g transform="translate(-140,-8) rotate(-20)"><rect x="-10" y="-6" width="20" height="12" rx="2" fill="#3f7fd9" stroke="${O}" stroke-width="1.6"/></g>`);
    case 'balloon': return balloon(x, y, a === 'blue' ? '#42a5f5' : null);
    case 'zoomballoon': return g(`<path d="M-130,30 C-90,-70 -40,70 0,-10 C25,-60 60,30 95,-35" stroke="#7a7a7a" stroke-width="2.6" stroke-dasharray="7 6" fill="none" stroke-linecap="round"/><g transform="translate(108,-48) rotate(55)"><ellipse cx="0" cy="0" rx="10" ry="13" fill="#ff5252" stroke="${O}" stroke-width="2"/><path d="M-3,13 L3,13 L0,18 Z" fill="#ff5252" stroke="${O}" stroke-width="1.5"/><path d="M-5,22 l-2,7 M0,23 l0,8 M5,22 l2,7" stroke="#7cc4ff" stroke-width="2" stroke-linecap="round"/></g>`);
    case 'shoecabinet': return g(`<rect x="-42" y="-78" width="84" height="78" rx="3" fill="#c49a6c" stroke="${O}" stroke-width="2.5"/><rect x="-36" y="-72" width="72" height="30" fill="#8d6e4b" stroke="${O}" stroke-width="1.8"/><rect x="-36" y="-36" width="72" height="30" fill="#8d6e4b" stroke="${O}" stroke-width="1.8"/><g transform="translate(-16,-43) scale(.55)"><path d="M-22,0 q0,-10 10,-10 q8,0 10,6 l0,4 Z M2,0 q0,-10 10,-10 q8,0 10,6 l0,4 Z" fill="#3f7fd9" stroke="${O}" stroke-width="2.5"/></g>` +
      (a === 'full' ? `<g transform="translate(12,-7) scale(.6)"><path d="M-22,0 q0,-10 10,-10 q8,0 10,6 l0,4 Z M2,0 q0,-10 10,-10 q8,0 10,6 l0,4 Z" fill="#e0457b" stroke="${O}" stroke-width="2.5"/></g>` : ''));
    case 'puzzle': {
      const cols = ['#ef5350', '#42a5f5', '#ffca28', '#66bb6a', '#ab47bc', '#ff7043'];
      const n = a === 'done' ? 6 : a === 'half' ? 4 : 2;
      return g(`<rect x="-30" y="-24" width="60" height="24" rx="2" fill="#fff" stroke="${O}" stroke-width="2" transform="skewX(-12)"/>` +
        Array.from({ length: n }, (_, i) => `<rect x="${-25 + (i % 3) * 17 - (i < 3 ? -3 : 0)}" y="${i < 3 ? -22 : -11}" width="16" height="10" fill="${cols[i]}" stroke="${O}" stroke-width="1.3"/>`).join('') +
        (a === 'done' ? '' : piece(44, -8, cols[5], 0.9) + piece(-46, -7, cols[4], 0.9)));
    }
    case 'timer': return stopwatch(x, y, 1.25, (a || '0') + ':00');
    case 'beep': return g(`<text x="0" y="0" font-size="18" font-weight="900" fill="#29b6f6" stroke="#fff" stroke-width="4" paint-order="stroke" transform="rotate(-10)" font-family="sans-serif">BEEP!</text>`);
    case 'cards4': return g([-33, -11, 11, 33].map((cx, i) => `<g transform="translate(${cx},-10) scale(1.25)">${card(0, 0, 0, ['3', '9', '6', 'K'][i])}</g>`).join(''));   // 6 の となりに 7（1 つ 上）を 出す
    case 'redblack': return g(`<g transform="translate(-16,-10) scale(1.3)">${card(0, 0, -6, 'A')}</g><g transform="translate(16,-10) scale(1.3)">${card(0, 0, 6, 'bA')}</g>`);
    case 'marble': return g(`${circ(0, 0, 7, '#29b6f6', 1.8)}<circle cx="-2" cy="-2" r="2" fill="#fff" opacity=".8"/>`);
    case 'blush': return g(`<ellipse cx="-13" cy="0" rx="7" ry="4" fill="#ff5a5a" opacity=".55"/><ellipse cx="13" cy="0" rx="7" ry="4" fill="#ff5a5a" opacity=".55"/>`);
    case 'treadmill': return g(treadmill());
    case 'thinktread': return g(`<circle cx="-50" cy="56" r="5" fill="#fff" stroke="${O}" stroke-width="1.8"/><circle cx="-38" cy="42" r="8" fill="#fff" stroke="${O}" stroke-width="1.8"/><ellipse cx="0" cy="0" rx="54" ry="38" fill="#fff" stroke="${O}" stroke-width="2"/><g transform="translate(-4,26) scale(.62)">${treadmill()}</g>`);
    case 'blockmess': return g([[-70, 0, -18, '#ef5350'], [-36, 0, 25, '#42a5f5'], [-4, -18, -40, '#ffca28'], [4, 0, 8, '#66bb6a'], [42, 0, -12, '#ab47bc'], [78, 0, 30, '#ff7043']].map(([bx, by, rt, col]) => `<rect x="-15" y="-20" width="30" height="20" fill="${col}" stroke="${O}" stroke-width="2" transform="translate(${bx},${by}) rotate(${rt} 0 -10)"/>`).join(''));
    case 'chair': return g(`<rect x="-20" y="-70" width="7" height="70" fill="#a0703c" stroke="${O}" stroke-width="2"/><rect x="-20" y="-30" width="40" height="7" fill="#a0703c" stroke="${O}" stroke-width="2"/><rect x="13" y="-23" width="7" height="23" fill="#a0703c" stroke="${O}" stroke-width="2"/>`);
    case 'aircon': return g(`<rect x="-46" y="-15" width="92" height="30" rx="6" fill="#fff" stroke="${O}" stroke-width="2.2"/><path d="M-38,7 H38" stroke="#90a4ae" stroke-width="3.5" stroke-linecap="round"/><circle cx="35" cy="-5" r="3" fill="${a ? '#ff7043' : '#b0bec5'}"/>` +
      (a ? (a === 'on' ? [-28, 0, 28] : [0]).map((wx) => `<path d="M${wx},22 q-6,7 0,14 q6,7 0,14" stroke="#ff8a65" stroke-width="${a === 'on' ? 4 : 3}" fill="none" stroke-linecap="round"/>`).join('') : ''));
    case 'shiver': return g(`<path d="M-36,-12 l-6,5 l6,5 l-6,5 l6,5 M36,-12 l6,5 l-6,5 l6,5 l-6,5" stroke="#5aa9ff" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
    case 'coathook': return g(`<rect x="-34" y="-8" width="68" height="8" rx="3" fill="#a0703c" stroke="${O}" stroke-width="2"/><path d="M0,0 v6" stroke="${O}" stroke-width="3"/>` +
      `<path d="M-22,10 l-12,34 l10,4 l6,-16 Z M22,10 l12,34 l-10,4 l-6,-16 Z" fill="#5c6bc0" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>` +
      `<path d="M-15,6 L15,6 L22,66 L-22,66 Z" fill="#5c6bc0" stroke="${O}" stroke-width="2" stroke-linejoin="round"/><line x1="0" y1="12" x2="0" y2="65" stroke="${O}" stroke-width="1.4" opacity=".6"/><circle cx="5" cy="24" r="2" fill="#ffd54f"/><circle cx="5" cy="38" r="2" fill="#ffd54f"/>` +
      `<path d="M-13,7 Q0,15 13,7" stroke="${O}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-13,7 Q0,15 13,7" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`);
    case 'peek': { const dx = +a || 40; return g(`<path d="M0,0 L${dx},38" stroke="#e53935" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round"/><path d="M${dx},38 l-10,-3 m10,3 l-3,-10" stroke="#e53935" stroke-width="3" stroke-linecap="round"/>`); }
    case 'sdesk': return g(`<line x1="-24" y1="-50" x2="-24" y2="0" stroke="#78909c" stroke-width="5"/><line x1="24" y1="-50" x2="24" y2="0" stroke="#78909c" stroke-width="5"/><rect x="-28" y="-50" width="56" height="26" fill="#c9a679" stroke="${O}" stroke-width="2"/><rect x="-33" y="-59" width="66" height="9" rx="2" fill="#e3c79b" stroke="${O}" stroke-width="2"/>`);
    case 'rows': return g([0, 1].map((i) => `<g transform="translate(${-94 * i},0)"><path d="M-4,0 Q-47,-34 -90,0" stroke="#e53935" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M-90,0 l3,-11 m-3,11 l11,-2" stroke="#e53935" stroke-width="3.5" stroke-linecap="round"/>` +
      `<circle cx="-47" cy="-19" r="11" fill="#fff" stroke="#e53935" stroke-width="2.5"/><text x="-47" y="-14" font-size="15" font-weight="900" text-anchor="middle" fill="#e53935" font-family="sans-serif">${i + 1}</text></g>`).join(''));
    case 'tv': return g(`<rect x="-34" y="-34" width="68" height="34" fill="#a0703c" stroke="${O}" stroke-width="2"/><rect x="-52" y="-104" width="104" height="70" rx="5" fill="#263238" stroke="${O}" stroke-width="2.5"/><rect x="-46" y="-98" width="92" height="58" fill="#2f3b6b"/>` +
      `<g transform="translate(0,-76) scale(.62)" fill="#eceff1"><circle cx="-18" cy="4" r="13"/><circle cx="0" cy="-4" r="17"/><circle cx="20" cy="4" r="13"/><rect x="-18" y="4" width="38" height="13"/></g>` +
      [[-26, -56], [-10, -50], [6, -57], [22, -50], [-18, -46], [14, -45], [36, -58], [-36, -48]].map(([fx, fy]) => `<circle cx="${fx}" cy="${fy}" r="3" fill="#fff"/>`).join('') +
      `<circle cx="34" cy="-88" r="6" fill="#fff4b0"/><circle cx="37" cy="-90" r="5.5" fill="#2f3b6b"/>`);
    case 'tvsun': return g(`<rect x="-34" y="-34" width="68" height="34" fill="#a0703c" stroke="${O}" stroke-width="2"/><rect x="-52" y="-104" width="104" height="70" rx="5" fill="#263238" stroke="${O}" stroke-width="2.5"/><rect x="-46" y="-98" width="92" height="58" fill="#8fd3ff"/><rect x="-46" y="-52" width="92" height="12" fill="#9bd77a"/>` +
      `<g transform="translate(0,-74)">${Array.from({ length: 8 }, (_, i) => `<line x1="0" y1="-15" x2="0" y2="-21" stroke="#ff9800" stroke-width="3" stroke-linecap="round" transform="rotate(${i * 45})"/>`).join('')}<circle r="12" fill="#ffd54f" stroke="#ff9800" stroke-width="2"/></g>`);
    case 'bang': return g(`<path d="M-22,-6 l-10,-6 M-24,6 h-12 M22,-6 l10,-6 M24,6 h12 M0,-16 v-10" stroke="#ff7043" stroke-width="3" stroke-linecap="round"/><text x="0" y="8" font-size="17" font-weight="900" fill="#ff7043" stroke="#fff" stroke-width="4" paint-order="stroke" text-anchor="middle" transform="rotate(-8)" font-family="sans-serif">BANG!</text>`);
    case 'thinksnow': return g(thinkb(`<g transform="translate(0,26) scale(.52)">${snowman()}</g>`));
    case 'snowman': return g(snowman());
    case 'snowwin': return g(`<rect x="-46" y="-36" width="92" height="72" fill="#16204a" stroke="#c9b48a" stroke-width="5"/>` +
      (a === 'few' ? [[-28, -14], [20, 8], [-8, 22]] : Array.from({ length: 22 }, (_, i) => [-40 + (i * 29) % 80, -30 + (i * 17) % 60])).map(([fx, fy]) => `<circle cx="${fx}" cy="${fy}" r="${a === 'few' ? 2.2 : 3}" fill="#fff"/>`).join('') +
      `<line x1="0" y1="-36" x2="0" y2="36" stroke="#c9b48a" stroke-width="4"/><line x1="-46" y1="0" x2="46" y2="0" stroke="#c9b48a" stroke-width="4"/>`);
    case 'tub': {
      const lv = a === 'run' ? 0.4 : 1;
      return g(tub(lv) + (a === 'run' ? `<g transform="translate(-34,-98)">${faucet(true, 98 - 58 + (1 - lv) * 46, 30)}</g>` : `<g transform="translate(-34,-98)">${faucet(false, 0, 30)}</g>`) +
        (a === 'in' ? [[-40, -66, 7], [-28, -72, 5], [36, -67, 7], [48, -73, 4.5]].map(([bx, by, br]) => `<circle cx="${bx}" cy="${by}" r="${br}" fill="#fff" stroke="#9fd0f5" stroke-width="1.6"/>`).join('') : ''));
    }
    case 'steam': return g([-26, 0, 26].map((wx, i) => `<path d="M${wx},0 q-7,-9 0,-18 q7,-9 0,-18${i === 1 ? ' q-7,-9 0,-18' : ''}" stroke="#8fb3c0" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".85"/>`).join(''));
    case 'thinktub': return g(thinkb(`<g transform="translate(4,14) scale(.5)"><path d="M-30,0 l-16,26 l-12,-2 M24,0 l22,20 l10,-8" stroke="${O}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${tub(1)}<circle cx="-18" cy="-36" r="5" fill="${O}"/><circle cx="14" cy="-36" r="5" fill="${O}"/><path d="M-10,-22 q8,8 16,0" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round"/></g>` +
      `<path d="M-40,-4 h12 M-42,8 h14 M-38,20 h10" stroke="${O}" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>`));
    case 'poolfront': return g(`<rect x="-160" y="-46" width="320" height="66" fill="#4fc3f7" opacity=".82"/><path d="M-160,-46 q10,-6 20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0" stroke="#e1f5fe" stroke-width="3.5" fill="none" stroke-linecap="round"/>` +
      `<path d="M-130,-22 q10,-5 20,0 t20,0 M-20,-14 q10,-5 20,0 t20,0 M80,-24 q10,-5 20,0 t20,0" stroke="#d7f3ff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`);
    case 'splash': return g([[0, 0, 5], [16, -18, 6], [36, -26, 5], [56, -22, 6.5], [74, -8, 5], [28, -4, 4.5], [50, -2, 5.5], [66, 12, 4]].map(([dx, dy, rr]) => `<path transform="translate(${(a === 'l' ? -1 : 1) * dx},${dy}) scale(${rr / 5})" d="M0,-7 Q5,0 0,4 Q-5,0 0,-7 Z" fill="#6ec6ff" stroke="#1e88e5" stroke-width="1.4"/>`).join('') +
      `<path d="M${a === 'l' ? 4 : -4},10 q${a === 'l' ? -36 : 36},-52 ${a === 'l' ? -78 : 78},-6" stroke="#6ec6ff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>`);
    case 'sink': return g(`<rect x="-52" y="-70" width="104" height="70" fill="#eceff1" stroke="${O}" stroke-width="2"/><rect x="-44" y="-54" width="40" height="46" fill="none" stroke="#b0bec5" stroke-width="2"/><rect x="4" y="-54" width="40" height="46" fill="none" stroke="#b0bec5" stroke-width="2"/><rect x="-58" y="-80" width="116" height="11" rx="3" fill="#cfd8dc" stroke="${O}" stroke-width="2"/>` +
      `<g transform="translate(-6,-104) scale(-1,1)">${faucet(a === 'on', 22, 26)}</g>`);
    case 'pop': return g(`<path d="M-16,8 l-8,6 M0,12 v10 M16,8 l8,6 M-20,-6 h-10 M20,-6 h10" stroke="#ff7043" stroke-width="3" stroke-linecap="round"/><g transform="rotate(-25)"><rect x="-8" y="-12" width="16" height="10" rx="2" fill="#1e88e5" stroke="${O}" stroke-width="1.8"/></g>`);
    case 'calendar': return g(`<rect x="-36" y="-46" width="72" height="88" rx="4" fill="#fff" stroke="${O}" stroke-width="2.2"/><path d="M-36,-26 V-42 Q-36,-46 -32,-46 H32 Q36,-46 36,-42 V-26 Z" fill="#ef5350" stroke="${O}" stroke-width="2.2"/><circle cx="-18" cy="-46" r="3.5" fill="#fff" stroke="${O}" stroke-width="1.6"/><circle cx="18" cy="-46" r="3.5" fill="#fff" stroke="${O}" stroke-width="1.6"/>` +
      `<text x="0" y="16" font-size="46" font-weight="900" text-anchor="middle" fill="#3a3a3a" font-family="sans-serif">4</text>` +
      [0, 1, 2, 3, 4].map((i) => `<ellipse cx="0" cy="-5" rx="3.2" ry="5" fill="#ffb7c9" stroke="#f06292" stroke-width=".8" transform="translate(0,31) rotate(${i * 72})"/>`).join('') + `<circle cx="0" cy="31" r="1.8" fill="#ffd54f"/>`);
    case 'sakura': return g(`<path d="M-8,0 L-5,-74 L5,-74 L8,0 Z" fill="#8d6e63" stroke="${O}" stroke-width="2"/>` +
      [[0, -104, 36], [-30, -84, 24], [30, -86, 25]].map(([cx, cy, rr]) => `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="#ffc1d6" stroke="${O}" stroke-width="2"/>`).join('') + `<circle cx="0" cy="-92" r="30" fill="#ffc1d6"/>` +
      [[-16, -108], [12, -112], [-2, -90], [24, -84], [-28, -82]].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="3.2" fill="#ff8fb1"/>`).join('') +
      [[44, -50, 20], [58, -22, -30], [-44, -40, 50], [36, -4, 70]].map(([cx, cy, rt]) => `<ellipse cx="${cx}" cy="${cy}" rx="3" ry="5" fill="#ffb7c9" stroke="#f06292" stroke-width=".8" transform="rotate(${rt} ${cx} ${cy})"/>`).join(''));
    case 'toothzoom': return g(toothzoom(a));
    case 'thinktooth': return g(thinkb(`<path d="M-30,24 Q0,2 30,24 Z" fill="#ff9aa8" stroke="${O}" stroke-width="1.8"/><g transform="translate(0,2) scale(1.25)"><path d="M-7,-9 Q0,-13 7,-9 Q9,-2 7,6 L-7,6 Q-9,-2 -7,-9 Z" fill="#fff" stroke="${O}" stroke-width="1.6" stroke-linejoin="round"/></g>` +
      `<path d="M-28,2 v-16 m-6,6 l6,-7 l6,7 M28,2 v-16 m-6,6 l6,-7 l6,7" stroke="#43a047" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`));
    case 'fairy': return g(fairy());
    case 'itm': return g(item(a));
    case 'bench': return g(`<rect x="-60" y="-32" width="120" height="8" rx="3" fill="#a0703c" stroke="${O}" stroke-width="2"/><rect x="-60" y="-62" width="120" height="8" rx="3" fill="#a0703c" stroke="${O}" stroke-width="2"/><line x1="-50" y1="-62" x2="-50" y2="0" stroke="${O}" stroke-width="4"/><line x1="50" y1="-62" x2="50" y2="0" stroke="${O}" stroke-width="4"/>`);
    default: return '';
  }
}

// 1 コマを描く。tip には 吹き出しの しっぽの 先（話す人の 頭）を 返す
function drawPanel(panel) {
  const A = panel.art && window.ART && window.ART[panel.art];   // 手で描いた絵（art.js）が あれば、それを使う
  if (A) return { svg: `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><g transform="scale(${W / 480},${H / 418})" stroke-linejoin="round" stroke-linecap="round" fill="none">${A.svg}</g></svg>`, heads: A.heads, long: A.long };
  let s = background(panel.bg);
  const heads = {};
  for (const e of panel.els) {
    const f = e.split(':');
    const n = f[0];
    if (PEOPLE[n]) {
      const x = +f[1], fc = f[2], pose = f[3], extra = f.slice(4);
      s += person(n, x, fc, pose, extra);
      if (!heads[n]) heads[n] = headTop(n, x, pose);
    } else if (n === 'dog') {
      s += dog(+f[1], +f[2], f[3] === 'cap');
    } else {
      s += prop(n, +f[1], +f[2], f[3]);
    }
  }
  return { svg: `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">${s}</svg>`, heads };
}
window.drawPanel = drawPanel;
window.PANEL_W = W; window.PANEL_H = H;
})();
