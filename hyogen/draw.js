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
};
const ITEMS = ['book','tissue','pizza','cake','pencil','present','icecream','cookie','redpen','strawberry','spider','juice','phone','deck','fan','fan7','balloon','joker','card1','thermo','stopwatch','clay','piece','teddy','rock','paper','scissors','none'];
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
};
function person(who, x, f, pose, extra) {
  const p = PEOPLE[who];
  const flip = extra.includes('flip');
  const it = extra.find((e) => ITEMS.includes(e));
  const wet = extra.includes('wet');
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
  // 腕
  let [hr, hl] = POSE[pose] || POSE.stand;
  if (pose === 'hold' && it === 'none') { hr = [9, -56]; hl = [-9, -58]; }
  const arm = p.kind === 'mom' ? p.dress : SKIN;
  g += limb(-12, -62, hl[0], hl[1], arm, 5) + limb(12, -62, hr[0], hr[1], arm, 5);
  // 頭
  let hg = head(p, f);
  g += hg;
  g += circ(hl[0], hl[1], 4, SKIN, 1.6) + circ(hr[0], hr[1], 4, SKIN, 1.6);
  // もちもの
  if (it && it !== 'none') {
    const at = pose === 'hold' ? [0, -52] : hr;
    g += `<g transform="translate(${at[0]},${at[1]})${flip ? ' scale(-1,1)' : ''}">${item(it)}</g>`;   // 左右を かえした 人でも 文字は 読める むきに
  }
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
    case 'bench': return g(`<rect x="-60" y="-32" width="120" height="8" rx="3" fill="#a0703c" stroke="${O}" stroke-width="2"/><rect x="-60" y="-62" width="120" height="8" rx="3" fill="#a0703c" stroke="${O}" stroke-width="2"/><line x1="-50" y1="-62" x2="-50" y2="0" stroke="${O}" stroke-width="4"/><line x1="50" y1="-62" x2="50" y2="0" stroke="${O}" stroke-width="4"/>`);
    default: return '';
  }
}

// 1 コマを描く。tip には 吹き出しの しっぽの 先（話す人の 頭）を 返す
function drawPanel(panel) {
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
