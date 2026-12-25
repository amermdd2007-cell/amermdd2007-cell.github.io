(function () {
// Draws the pet bug on a 2D canvas, in a 500 x 500 box with its feet on y = 442.
// The game has the same code in Dart: lib/widgets/pet/pet_painter.dart.
const C = {
  amber: '#F2A93B', deep: '#D08722', light: '#F9C772', cream: '#F8E3BC', ink: '#17181B', white: '#F6F2E7', red: '#E5534B',
  blue: '#7BA6D6', green: '#5DB97E', gold: '#FFD84D', blush: '#E8863A', dim: '#A19D93', shadow: '#0A0B0C', grey: '#5A5E66',
};
// scale, half width, bottom, limb thickness
const BUGS = {2: [.70, 92, 352, 14], 3: [.80, 88, 392, 14], 4: [.88, 100, 404, 14], 5: [.98, 124, 408, 19], 6: [1, 110, 408, 15]};

const cache = new Map();
const P2 = d => { let p = cache.get(d); if (!p) cache.set(d, p = new Path2D(d)); return p; };
const rad = d => d * Math.PI / 180;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

function circle(c, x, y, r, f) { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, 7); c.fillStyle = f; c.fill(); }
function oval(c, x, y, rx, ry, f) { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, 7); c.fillStyle = f; c.fill(); }
function rrect(c, x, y, w, h, r, f) { c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = f; c.fill(); }
/** A filled shape; [soft] rounds its corners with a stroke of the same colour. */
function shape(c, d, f, soft = 0) { const p = P2(d); c.fillStyle = f; c.fill(p); if (soft) { c.strokeStyle = f; c.lineWidth = soft; c.lineJoin = 'round'; c.stroke(p); } }
function line(c, d, col, w) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.stroke(P2(d)); }
/** Draws [fn] moved, turned and scaled around the pivot (px, py). */
function at(c, px, py, {x = 0, y = 0, r = 0, sx = 1, sy = 1}, fn) {
  c.save(); c.translate(px + x, py + y); if (r) c.rotate(rad(r)); if (sx !== 1 || sy !== 1) c.scale(sx || .001, sy || .001); c.translate(-px, -py); fn(); c.restore();
}
function mirror(c, fn) { c.save(); c.translate(500, 0); c.scale(-1, 1); fn(); c.restore(); }

// ---------------------------------------------------------------- arms
/** Shoulder (in the left arm's space) and the length of each half of the arm. */
function armOf(stage) {
  if (stage === 1) return {x: 164, y: 290, l: 37, th: 13};
  const [, w, , th] = BUGS[stage];
  return {x: 258 - w * .9, y: 262, l: 43 * (.5 + w / 200), th};
}
/** The upper arm at angle [a], the forearm turned [f] more. Left arm's space: 180 = out to the side, 90 = down, 270 = up. */
function arm(c, s, a, f, finger) {
  const ex = s.x + Math.cos(rad(a)) * s.l, ey = s.y + Math.sin(rad(a)) * s.l;
  const dx = Math.cos(rad(a + f)), dy = Math.sin(rad(a + f)), hx = ex + dx * s.l, hy = ey + dy * s.l;
  const draw = (col, w) => {
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(s.x, s.y);
    c.bezierCurveTo(s.x + (ex - s.x) * .75, s.y + (ey - s.y) * .75, hx + (ex - hx) * .75, hy + (ey - hy) * .75, hx, hy); c.stroke();
  };
  const r = s.th * 1.08, px = hx + dx * 5, py = hy + dy * 5, fl = finger * s.th * 1.9;
  const point = (col, w) => { if (finger > .02) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(px, py); c.lineTo(px + dx * fl, py + dy * fl); c.stroke(); } };
  draw(C.deep, s.th + 5); circle(c, px, py, r + 2.5, C.deep); point(C.deep, s.th * .72 + 5);
  draw(C.amber, s.th); circle(c, px, py, r, C.light); point(C.light, s.th * .72);
}

// ---------------------------------------------------------------- face
function eye(c, side, y, p) {
  const s = side === 'L' ? -1 : 1, x = 250 + s * 42, r = 40, arc = side === 'L' ? p.arcL : p.arcR, big = side === 'L' ? p.bigL : p.bigR;
  at(c, x, y, {sx: big, sy: big}, () => {
    circle(c, x, y, r + 8, C.amber);
    if (arc > .5) { line(c, `M${x - 25},${y + 13} Q${x},${y - 25} ${x + 25},${y + 13}`, C.ink, 9); return; }
    if (p.lid > .93) { line(c, `M${x - 24},${y + 6} Q${x},${y + 24} ${x + 24},${y + 6}`, C.ink, 8); return; }
    circle(c, x, y, r, C.white);
    c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip();
    const px = x - s * 7 + p.lx, py = y + 5 + p.ly;
    circle(c, px, py, 21 * p.pup, C.ink); circle(c, px - 7 * p.pup, py - 8 * p.pup, 7 * p.pup, C.white); circle(c, px + 7 * p.pup, py + 7 * p.pup, 3.2 * p.pup, C.white);
    c.restore();
    if (p.lid > .01) {
      c.save(); c.beginPath(); c.arc(x, y, r + 1.5, 0, 7); c.clip();
      at(c, x, y - r - 4, {y: p.lid * 88, r: s * p.tilt}, () => { c.fillStyle = C.amber; c.fillRect(x - 64, y - r - 154, 128, 150); });
      c.restore();
    }
  });
}

const OPEN = 'M219,215 C234,222 266,222 281,215 C281,241 266,254 250,254 C234,254 219,241 219,215 Z';
function mouth(c, y, p) {
  at(c, 250, 226, {y, sx: p.msx, sy: p.msy}, () => {
    switch (p.mouth) {
      case 'happy':
        shape(c, OPEN, C.ink, 5); c.save(); c.clip(P2(OPEN)); oval(c, 252, 253, 20, 13, C.red); c.restore();
        shape(c, 'M233,220 L245,222 L244,230 Q239,234 235,229 Z', C.white); break;
      case 'ok': shape(c, 'M251,231 L269,224 C274,240 256,248 251,231 Z', C.red); line(c, 'M231,226 Q250,236 272,222', C.ink, 7); break;
      case 'smile': line(c, 'M222,220 Q250,246 278,220', C.ink, 7); break;
      case 'sad': line(c, 'M231,238 Q250,217 269,238', C.ink, 7); break;
      case 'flat': line(c, 'M234,230 L267,226', C.ink, 7); break;
      case 'chew': line(c, 'M228,230 Q239,222 250,230 Q261,238 272,229', C.ink, 7); break;
      case 'o': oval(c, 250, 232, 15, 18, C.ink); oval(c, 250, 242, 9, 6, C.red); break;
      default: oval(c, 250, 231, 8, 9, C.ink); // sleepy
    }
  });
}

// ---------------------------------------------------------------- the little screen on its belly
const HEART = 'M0,13 C-24,-2 -14,-19 0,-8 C14,-19 24,-2 0,13 Z';
function belly(c, b, w, h, p, t) {
  const y = b - h - 30, m = y + h / 2, col = p.scrCol;
  rrect(c, 250 - w, y, 2 * w, h, 22, C.ink);
  c.save(); c.translate(250, m);
  switch (p.scr) {
    case 'dots': [-20, 0, 20].forEach((x, i) => circle(c, x, Math.sin(t * 5 - i * .9) * 4, 5.5, Math.sin(t * 5 - i * .9) < -.2 ? C.white : C.grey)); break;
    case 'check': line(c, 'M-17,1 L-5,13 L18,-12', C.green, 8); break;
    case 'cross': line(c, 'M-12,-12 L12,12 M12,-12 L-12,12', C.red, 8); break;
    case 'heart': { const s = 1.05 + Math.max(0, Math.sin(t * 7)) * .22; c.scale(s, s); shape(c, HEART, C.red, 3); break; }
    case 'bang': line(c, 'M0,-15 V3', C.gold, 8); circle(c, 0, 15, 4.6, C.gold); break;
    case 'bars': [-27, -9, 9, 27].forEach((x, i) => { const v = 7 + Math.abs(Math.sin(t * (6 + i * 1.3) + i * 2)) * 15; rrect(c, x - 5, 14 - v * 1.25, 10, v * 1.25, 3, [C.green, C.blue, C.gold, C.red][i]); }); break;
    case 'code': { const q = (t * 1.1) % 1.25; [[-34, -13, 44, C.blue], [-24, 0, 52, C.green], [-34, 13, 34, C.gold]].forEach(([x, yy, len, cc], i) => { const v = clamp(q * 3 - i); if (v > .03) line(c, `M${x},${yy} h${(len * v).toFixed(0)}`, cc, 5.5); }); break; }
    case 'arrow': c.rotate(rad(p.aim)); line(c, 'M-18,0 H16 M4,-12 L17,0 L4,12', C.gold, 7); break;
    default:
      line(c, 'M-24,-11 L-12,0 L-24,11', col, 7);
      if (t % 1.06 < .6 && p.scr !== 'off') rrect(c, 1, -13, 14, 26, 2, col);
  }
  c.restore();
}

// ---------------------------------------------------------------- things it holds
function book(c, p, t) {
  if (p.book < .02) return;
  at(c, 250, 350, {y: (1 - p.book) * 46, sx: .6 + p.book * .4, sy: .6 + p.book * .4}, () => {
    c.globalAlpha *= clamp(p.book * 2);
    shape(c, 'M250,306 C228,294 200,294 180,300 L180,304 L320,304 L320,300 C300,294 272,294 250,306 Z', C.cream, 6);
    const q = p.page; // a page turning over the top edge
    if (q > .02 && q < .98) { const x = Math.cos(q * Math.PI) * 66; shape(c, `M250,308 L${(250 + x).toFixed(1)},${(302 - Math.sin(q * Math.PI) * 26).toFixed(1)} L${(250 + x).toFixed(1)},306 Z`, C.white, 5); }
    rrect(c, 172, 306, 156, 88, 9, C.blue); rrect(c, 246, 306, 8, 88, 0, '#5F8AB9');
    line(c, 'M206,338 L194,350 L206,362 M294,338 L306,350 L294,362', C.white, 7);
  });
}
function laptop(c, p, t) {
  if (p.laptop < .02) return;
  at(c, 250, 380, {y: (1 - p.laptop) * 50, sx: .6 + p.laptop * .4, sy: .6 + p.laptop * .4}, () => {
    c.globalAlpha *= clamp(p.laptop * 2);
    rrect(c, 172, 318, 156, 74, 10, '#3A3E45'); rrect(c, 178, 324, 144, 62, 6, '#2A2D32');
    line(c, 'M240,342 C232,342 235,355 228,355 C235,355 232,368 240,368 M260,342 C268,342 265,355 272,355 C265,355 268,368 260,368', C.amber, 5);
    rrect(c, 158, 388, 184, 13, 6, '#4A4F57');
  });
  const sym = ['{', ';', '}', '<', '='];
  for (let i = 0; i < 4; i++) { const q = ((t * .7 + i / 4) % 1 + 1) % 1, k = Math.floor(t * .7 + i / 4), s = i % 2 ? 1 : -1; if (p.laptop > .9) glyph(c, sym[((k + i * 2) % 5 + 5) % 5], 250 + s * (84 + q * 88), 322 - Math.sin(q * 2.2) * 62, 24, [C.green, C.gold, C.blue, C.red][i], Math.min(1, Math.sin(q * Math.PI) * 1.8), true); }
}
const GLYPH = {
  '{': 'M5,-13 C-4,-13 0,-1 -6,0 C0,1 -4,13 5,13', '}': 'M-5,-13 C4,-13 0,-1 6,0 C0,1 4,13 -5,13', '<': 'M6,-9 L-6,0 L6,9', '=': 'M-8,-5 H8 M-8,5 H8',
  ';': 'M0,-8 v.1 M1,6 C2,10 0,13 -4,15', note: 'M-5,10 V-10 L9,-14 V6', z: 'M-8,-8 H8 L-8,8 H8', '?': 'M-8,-7 C-8,-17 9,-17 9,-6 C9,1 0,1 0,8 M0,17 v.1',
};
function glyph(c, g, x, y, size, col, o = 1, edge = false) {
  if (o < .02) return;
  c.save(); c.globalAlpha *= clamp(o); c.translate(x, y); c.scale(size / 20, size / 20); if (edge) line(c, GLYPH[g], C.ink, 11); line(c, GLYPH[g], col, 5);
  if (g === 'note') { circle(c, -9, 11, 5.5, col); circle(c, 5, 7, 5.5, col); }
  c.restore();
}
function magnifier(c, p, s) { // held in the right hand, so in the mirrored space
  if (p.glass < .02) return;
  const a = rad(p.aR), b = rad(p.aR + p.fR), hx = s.x + Math.cos(a) * s.l + Math.cos(b) * (s.l + 5), hy = s.y + Math.sin(a) * s.l + Math.sin(b) * (s.l + 5);
  c.save(); c.translate(500 - hx, hy); c.scale(p.glass, p.glass); c.rotate(rad(p.glassR));
  line(c, 'M0,14 L0,-26', C.ink, 13); line(c, 'M0,14 L0,-26', C.grey, 8);
  c.beginPath(); c.arc(0, -72, 46, 0, 7); c.fillStyle = 'rgba(123,166,214,.20)'; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 14; c.stroke(); c.strokeStyle = C.blue; c.lineWidth = 8; c.stroke();
  line(c, 'M-24,-92 Q-14,-104 2,-104', 'rgba(255,255,255,.55)', 5);
  c.restore();
}

// ---------------------------------------------------------------- the bug (stages 2 to 6)
function bodyPath(w, b) {
  const h = b - 150, y = f => (150 + h * f).toFixed(0), x = f => (w * f).toFixed(0);
  return `M250,150 C308,150 342,${y(.16)} ${250 + +x(.95)},${y(.42)} C${250 + +x(1.02)},${y(.6)} ${250 + +x(1.06)},${y(.72)} ${250 + w},${y(.83)} C${250 + +x(.88)},${b - 4} ${250 + w / 2},${b} 250,${b} `
    + `C${250 - w / 2},${b} ${250 - +x(.88)},${b - 4} ${250 - w},${y(.83)} C${250 - +x(1.06)},${y(.72)} ${250 - +x(1.02)},${y(.6)} ${250 - +x(.95)},${y(.42)} C158,${y(.16)} 192,150 250,150 Z`;
}
const HORN = 'M194,134 C184,114 186,100 188,92 C179,79 168,74 154,70 C172,66 184,60 187,48 C189,22 206,5 234,3 C216,16 209,32 209,52 C209,66 206,72 205,78 C211,92 215,112 223,134 Z';
const BRACE = 'M231,124 C213,124 207,114 207,101 C207,86 204,80 189,76 C204,72 207,66 207,51 C207,38 213,29 229,29';
function antenna(c, stage, y, r) {
  if (stage === 5) at(c, 208, 132, {r}, () => { shape(c, HORN, C.cream, 5); line(c, 'M191,112 Q203,119 215,111 M190,95 Q200,101 209,94', C.deep, 5); });
  else if (stage <= 2) at(c, 232, y, {r}, () => { line(c, 'M226,124 Q214,104 206,92', C.deep, 11); circle(c, 204, 88, 11, C.amber); });
  else { const dx = stage === 6 ? -30 : 0; at(c, 232, y, {x: dx, r}, () => line(c, BRACE, C.amber, 12)); }
}
const both = (c, fn) => { fn('L'); mirror(c, () => fn('R')); };

/** Its back, while it spins: the shell closed over the body, and the wings on top. */
function behind(c, stage, w, b, p) {
  c.save(); c.clip(P2(bodyPath(w, b))); c.fillStyle = C.deep; c.fillRect(250 - w * 1.2, 206, w * 2.4, b); line(c, `M250,208 V${b}`, C.amber, 7); c.restore();
  circle(c, 208, 160, 48, C.amber); circle(c, 292, 160, 48, C.amber);
  if (stage === 3) line(c, 'M154,196 C150,60 350,60 346,196', C.blue, 13);
  if (stage === 4 || stage === 6) both(c, () => at(c, 212, 236, {r: p.wing}, () => shape(c, 'M240,214 C170,196 100,240 106,300 C112,340 190,340 246,262 Z', stage === 4 ? '#C3CFDD' : '#FFE9A6')));
  if (stage === 6) { shape(c, 'M196,214 C176,280 160,350 150,420 C200,440 300,440 350,420 C340,350 324,280 304,214 Z', C.red); at(c, 250, 114, {y: p.hat}, () => shape(c, 'M212,114 L203,62 L230,86 L250,46 L270,86 L297,62 L288,114 Q250,127 212,114 Z', C.gold, 7)); }
  if (stage === 2) at(c, 250, 116, {y: p.hat}, () => shape(c, 'M172,122 C176,66 214,44 250,44 C286,44 324,66 328,122 L308,106 L290,124 L270,106 L250,124 L230,106 L210,124 L192,106 Z', C.cream, 5));
}

function bug(c, stage, p, t) {
  const [k, w, b, th] = BUGS[stage], s = armOf(stage), x0 = 250 - w;
  c.translate(250 + p.x, 442 + p.y); c.rotate(rad(p.r)); c.scale(p.sx * k, p.sy * k); c.translate(-250, -(b + 32));
  // legs
  const lx = 250 - w * .45;
  both(c, d => at(c, lx, b, d === 'L' ? {x: p.llx, y: p.lly, r: p.llr} : {x: -p.lrx, y: p.lry, r: p.lrr}, () => {
    line(c, `M${lx},${b - 20} V${b + 22}`, C.deep, th); shape(c, `M${lx - 31},${b + 32} C${lx - 31},${b + 10} ${lx + 17},${b + 8} ${lx + 17},${b + 32} Z`, C.light, 6);
  }));
  at(c, 250, b, {x: p.ux, y: p.uy, r: p.ur, sx: p.usx, sy: p.usy}, () => {
    if (stage === 6) at(c, 250, 214, {sx: p.capeX, sy: p.capeY, r: -p.ur * .5}, () => shape(c, 'M196,214 C150,280 128,360 112,436 C158,424 176,440 206,430 C236,444 264,444 294,430 C324,440 342,424 388,436 C372,360 350,280 304,214 Z', C.red));
    if (stage === 4 || stage === 6) {
      const [top, low] = stage === 4 ? ['#C3CFDD', '#969FAA'] : ['#FFE9A6', '#C3B481'];
      both(c, () => at(c, 204, 280, {r: -p.wing * .7}, () => shape(c, 'M200,262 C130,262 72,282 74,316 C78,346 150,338 206,300 Z', low)));
      both(c, () => at(c, 212, 236, {r: p.wing}, () => shape(c, 'M214,214 C150,150 70,120 46,158 C26,192 84,250 196,262 Z', top)));
    }
    both(c, () => at(c, 232, 180, {r: p.shell}, () => {
      if (stage === 5) for (const [yy, dx, up] of [[304, 0, 2], [258, 8, 12], [214, 30, 20]]) shape(c, `M${x0 - 16 + dx},${yy - 14} L${x0 - 62 + dx},${yy - up - 6} L${x0 - 24 + dx},${yy + 20} Z`, C.cream, 7);
      shape(c, `M214,168 C${x0 - 10},186 ${x0 - 42},262 ${x0 - 30},${b - 76} C${x0 - 24},${b - 34} ${x0 + 4},${b - 14} ${x0 + 40},${b - 10} L250,250 Z`, C.deep);
    }));
    const f = p.fx, g = p.fy;
    if (stage === 3) at(c, 250, 160, {x: f, y: g}, () => line(c, 'M154,196 C150,60 350,60 346,196', C.blue, 13));
    at(c, 250, 160, {x: f * .6, y: g * .6}, () => both(c, d => antenna(c, stage, 124, d === 'L' ? p.antL : p.antR)));
    // the small lower hands, behind the body
    const y2 = b - 62, x2 = 250 - w * .98;
    both(c, d => at(c, x2 + 8, y2, {r: d === 'L' ? p.lowL : p.lowR}, () => {
      line(c, `M${(x2 + 10).toFixed(0)},${y2} C${(x2 - 14).toFixed(0)},${y2} ${(x2 - 24).toFixed(0)},${y2 + 10} ${(x2 - 28).toFixed(0)},${y2 + 28}`, C.amber, th - 3); circle(c, x2 - 28, y2 + 33, th * 1.02 - 3, C.light);
    }));
    shape(c, bodyPath(w, b), C.amber);
    if (p.back) { behind(c, stage, w, b, p); return; }
    at(c, 250, b, {x: f * .5}, () => belly(c, b, stage === 2 ? 52 : 58, stage === 2 ? 50 : 62, p, t));
    at(c, 250, 160, {x: f, y: g}, () => {
      eye(c, 'L', 160, p); eye(c, 'R', 160, p);
      oval(c, 178 + f * .2, 216, 13 * p.blush, 8 * p.blush, C.blush); oval(c, 322 + f * .2, 216, 13 * p.blush, 8 * p.blush, C.blush);
      mouth(c, 0, p);
      if (stage === 2) at(c, 250, 116, {y: p.hat, r: p.hatR}, () => { shape(c, 'M172,122 C176,66 214,44 250,44 C286,44 324,66 328,122 L308,106 L290,124 L270,106 L250,124 L230,106 L210,124 L192,106 Z', C.cream, 5); circle(c, 226, 78, 8, C.light); circle(c, 268, 68, 11, C.light); circle(c, 296, 92, 6, C.light); });
      if (stage === 3) both(c, () => { rrect(c, 136, 172, 34, 62, 15, C.blue); rrect(c, 158, 180, 14, 46, 7, C.ink); });
      if (stage === 4) { for (const x of [208, 292]) { c.beginPath(); c.arc(x, 160, 44 * (x < 250 ? p.bigL : p.bigR), 0, 7); c.strokeStyle = C.red; c.lineWidth = 8; c.stroke(); } line(c, 'M164,158 L148,152 M336,158 L352,152', C.red, 8); }
      if (stage === 6) at(c, 250, 114, {y: p.hat, r: p.hatR}, () => { shape(c, 'M212,114 L203,62 L230,86 L250,46 L270,86 L297,62 L288,114 Q250,127 212,114 Z', C.gold, 7); circle(c, 250, 97, 7.5, C.red); circle(c, 226, 101, 5, C.blue); circle(c, 274, 101, 5, C.blue); });
      tear(c, 0, p, t);
    });
    at(c, 250, 350, {y: (b - 404) * .8}, () => { book(c, p, t); laptop(c, p, t); });
    arm(c, s, p.aL, p.fL, p.finL); mirror(c, () => arm(c, s, p.aR, p.fR, p.finR));
    magnifier(c, p, s);
  });
  zzz(c, 350, 96, p, t);
}

function tear(c, dy, p, t) {
  if (p.tear < .02) return;
  const q = (t % 2.6) / 2.6, s = clamp(q / .3, .01), y = q < .45 ? 0 : Math.pow((q - .45) / .55, 2) * 92;
  c.save(); c.globalAlpha *= p.tear * (q > .9 ? (1 - q) * 10 : 1);
  at(c, 184, 222 + dy, {y, sx: s, sy: s}, () => { c.translate(0, dy); shape(c, 'M184,208 C194,224 196,234 184,238 C172,234 174,224 184,208 Z', C.blue, 3); });
  c.restore();
}
function zzz(c, x, y, p, t) {
  if (p.zzz < .02) return;
  [[9, 9, 18], [45, -30, 25], [90, -76, 33]].forEach(([dx, dy, r], k) => { const q = ((t / 3.4 - k * .3) % 1 + 1) % 1; glyph(c, 'z', x + dx + Math.sin(q * 6) * 5, y + dy + 16 - q * 32, r * (1 + q * .3) * 1.15, C.dim, Math.sin(q * Math.PI) * .95 * p.zzz); });
}

// ---------------------------------------------------------------- the larva (stage 1)
function larva(c, p, t) {
  c.translate(250 + p.x, 442 + p.y); c.rotate(rad(p.r)); c.scale(p.sx * .92 * (p.flip ? -1 : 1), p.sy * .92); c.translate(-276, -436);
  const q = p.crawl; // the body stretches and gathers while it walks
  [[402, 376, 34, C.amber, 1], [356, 362, 44, C.light, .6], [298, 352, 54, C.amber, .25]].forEach(([x, y, r, col, far], i) => {
    const up = Math.sin(t * (q > .1 ? 7.8 : 4.2) - i * 1.1) * (q > .1 ? .16 * q : .045 * p.usy);
    x = 216 + (x - 216) * p.tail; r *= .4 + .6 * p.tail;
    at(c, x, 432, {x: -Math.abs(Math.sin(t * 3.9)) * 26 * far * q + p.ux * (1 - far) * .5, sy: 1 + up}, () => { line(c, `M${x},${y + r - 14} V432`, C.deep, 13); circle(c, x, y, r, col); });
  });
  line(c, `M196,400 V${432 + p.lly} M236,404 V${432 + p.lry}`, C.deep, 13);
  at(c, 216, 424, {x: p.ux, y: p.uy, r: p.ur, sx: p.usx, sy: p.usy}, () => {
    c.translate(216, 424); c.scale(.92, .92); c.translate(-250, -322);
    const f = p.fx, g = p.fy;
    at(c, 250, 160, {x: f * .6, y: g * .6}, () => both(c, d => antenna(c, 1, 150, d === 'L' ? p.antL : p.antR)));
    shape(c, 'M250,150 C322,150 350,196 350,240 C350,296 306,322 250,322 C194,322 150,296 150,240 C150,196 178,150 250,150 Z', C.amber);
    at(c, 250, 170, {x: f, y: g}, () => {
      eye(c, 'L', 170, p); eye(c, 'R', 170, p);
      oval(c, 180 + f * .2, 236, 13 * p.blush, 8 * p.blush, C.blush); oval(c, 320 + f * .2, 236, 13 * p.blush, 8 * p.blush, C.blush);
      mouth(c, 20, p); c.save(); c.translate(0, 18); tear(c, 0, p, t); c.restore();
    });
    const s = armOf(1);
    at(c, 250, 350, {y: -24, sx: .82, sy: .82}, () => { book(c, p, t); laptop(c, p, t); });
    arm(c, s, p.aL, p.fL, p.finL); mirror(c, () => arm(c, s, p.aR, p.fR, p.finR));
    c.save(); magnifier(c, p, s); c.restore();
  });
  zzz(c, 300, 120, p, t);
}

// ---------------------------------------------------------------- the egg (stage 0), and hatching
const EGG = 'M250,120 C318,120 352,226 352,306 C352,382 308,428 250,428 C192,428 148,382 148,306 C148,226 182,120 250,120 Z';
const CRACK = 'L164,250 L192,276 L222,248 L252,274 L284,246 L314,274 L342,250 L372,268';
const spots = c => { for (const [x, y, r] of [[240, 156, 9], [292, 178, 11], [306, 222, 16], [206, 386, 14], [300, 378, 18], [254, 404, 9]]) circle(c, x, y, r, C.light); circle(c, 208, 214, 9, C.deep); shape(c, 'M199,232 H217 C217,246 211,256 201,260 L198,254 C203,251 206,247 206,241 H199 Z', C.deep); };
function eggSpace(c, p) { c.translate(250 + p.x, 442 - 12 + p.y); c.rotate(rad(p.r)); c.scale(p.sx * .8, p.sy * .8); c.translate(-250, -428); }
function egg(c, p, t) {
  eggSpace(c, p);
  at(c, 250, 428, {r: p.ur}, () => {
    c.save(); c.clip(P2(EGG)); shape(c, EGG, C.cream); spots(c);
    shape(c, 'M130,268 ' + CRACK + ' L372,330 L342,346 L312,322 L282,348 L250,322 L220,348 L190,322 L160,346 L130,330 Z', C.ink);
    for (const x of [222, 278]) at(c, x, 299, {sy: p.arcL > .5 ? 1 : 1 - clamp(p.lid) * .92, sx: p.pup, }, () => {
      if (p.arcL > .5) { line(c, `M${x - 13},305 Q${x},285 ${x + 13},305`, C.white, 6); return; }
      circle(c, x, 299, 19, C.white); const px = x + (x < 250 ? 4 : -4) + clamp(p.lx, -7, 7) * .7; circle(c, px, 301 + clamp(p.ly, -7, 7) * .7, 10, C.ink); circle(c, px - 4, 296 + clamp(p.ly, -7, 7) * .7, 3.5, C.white);
    });
    c.restore();
  });
}
/** Half an egg: the top (with its spots) or the cup under the crack. */
function half(c, top) {
  c.save(); c.clip(P2(top ? 'M130,268 ' + CRACK + ' L372,90 L130,90 Z' : 'M130,268 ' + CRACK + ' L372,440 L130,440 Z')); shape(c, EGG, C.cream); spots(c); c.restore();
  line(c, 'M156,257 L164,250 L192,276 L222,248 L252,274 L284,246 L314,274 L342,250', C.light, 5);
}

/** Everything around the pet: a light bulb, a snack, confetti, hearts and notes. */
function around(c, stage, p, t) {
  const top = {0: 170, 1: 180, 2: 175, 3: 118, 4: 78, 5: 40, 6: 40}[stage], mx = stage === 1 ? (p.flip ? 305 : 195) : 250, my = {1: 330, 2: 325, 3: 278, 4: 255, 5: 232, 6: 230}[stage] || 330;
  if (p.bulb > .02) at(c, mx + 118, top + 44, {sx: p.bulb, sy: p.bulb}, () => {
    c.save(); c.translate(mx + 118, top + 20); const on = Math.sin(t * 16) > -.6;
    for (let i = 0; i < 5; i++) { c.save(); c.rotate(rad(-90 + (i - 2) * 38)); if (on) line(c, 'M37,0 H50', C.gold, 6); c.restore(); }
    circle(c, 0, 0, 25, on ? C.gold : C.light); line(c, 'M-7,2 L0,9 L7,2 M0,9 V22', C.deep, 4); rrect(c, -10, 23, 20, 7, 3, C.grey); rrect(c, -8, 31, 16, 6, 3, C.grey); c.restore();
  });
  if (p.snack > .001 && p.snack < .999) { // a red bug flies into its mouth
    const q = p.snack, x = 452 + (mx - 452) * q, y = 150 + (my - 150) * q - Math.sin(q * Math.PI) * 88, s = q > .86 ? (1 - q) / .14 : 1;
    c.save(); c.translate(x, y); c.rotate(Math.sin(t * 20) * .16); c.scale(s, s);
    line(c, 'M-15,-9 L-24,-15 M-17,1 L-27,1 M-15,10 L-24,17 M15,-9 L24,-15 M17,1 L27,1 M15,10 L24,17', C.red, 4); circle(c, 0, 0, 18, C.red); circle(c, 0, -17, 9.5, C.ink); line(c, 'M0,-10 V17', C.ink, 3); circle(c, -8, 3, 3.4, C.ink); circle(c, 8, 3, 3.4, C.ink); c.restore();
  }
  if (p.boom > .001 && p.boom < .999) { // confetti
    const q = p.boom, out = 1 - Math.pow(1 - q, 2.4);
    for (let i = 0; i < 16; i++) {
      const a = -90 + (i - 7.5) * 21, d = (150 + (i * 53) % 90) * out, x = 250 + Math.cos(rad(a)) * d * 1.15, y = my + 6 + Math.sin(rad(a)) * d + q * q * 190, col = [C.green, C.blue, C.gold, C.red, C.cream][i % 5];
      c.save(); c.globalAlpha *= clamp((1 - q) * 3.2); c.translate(x, y); c.rotate(q * 9 + i); i % 4 === 3 ? glyph(c, i % 8 === 3 ? '{' : '}', 0, 0, 19, col) : i % 4 === 1 ? circle(c, 0, 0, 6, col) : rrect(c, -7, -4, 14, 8, 2, col); c.restore();
    }
  }
  if (p.hearts > .02) for (let i = 0; i < 3; i++) { const q = ((t * .62 + i / 3) % 1 + 1) % 1; c.save(); c.globalAlpha *= Math.sin(q * Math.PI) * p.hearts; c.translate(mx + [-128, 124, 92][i] + Math.sin(q * 5 + i) * 9, my - 10 - q * 130); c.scale(.8 + q * .5, .8 + q * .5); shape(c, HEART, C.red, 4); c.restore(); }
  if (p.notes > .02) for (let i = 0; i < 3; i++) { const q = ((t * .55 + i / 3) % 1 + 1) % 1; glyph(c, 'note', mx + [-150, 146, -120][i] + Math.sin(q * 6 + i) * 10, my - 20 - q * 140, 24, [C.green, C.gold, C.blue][i], Math.sin(q * Math.PI) * p.notes); }
  if (p.quest > .02) glyph(c, '?', mx + 116, top + 40, 34 * p.quest, C.blue, p.quest);
}

/** The whole pet at pose [p]; [t] seconds drives what loops by itself. */
function drawPet(c, stage, p, t) {
  const lift = clamp(-p.y / 190), k = stage === 0 ? .8 : stage === 1 ? .93 : BUGS[stage][0], g = (1 - lift) * (stage === 1 ? 1.35 : 1);
  c.save();
  if (p.ground > .02) { c.save(); c.globalAlpha *= p.ground; oval(c, 250 + p.x, 446, 112 * k * g, 11 * k * (1 - lift), C.shadow); c.restore(); }
  if (stage === 1 && p.hatch < 1) hatching(c, p, t);
  else { c.save(); stage === 0 ? egg(c, p, t) : stage === 1 ? larva(c, p, t) : bug(c, stage, p, t); c.restore(); }
  around(c, stage, p, t);
  c.restore();
}
/** The larva inside its egg: [p.hatch] 0 = closed, .5 = head out of the cup, 1 = the cup is gone. */
function hatching(c, p, t) {
  const rise = p.rise;
  if (p.hatch < .5) { c.save(); egg(c, p, t); c.restore(); return; }
  if (p.out > 0) { // it jumps out, and the shell falls away
    const o = p.out, cup = () => { if (o < .95) { c.save(); c.globalAlpha *= clamp((1 - o) * 2); eggSpace(c, {...p, x: 70 * o, y: 0, r: 0, sx: 1, sy: 1}); at(c, 340, 428, {r: 34 * o}, () => half(c, false)); c.restore(); } };
    if (o > .4) cup();
    c.save(); larva(c, {...p, tail: clamp(o * 1.8), x: 55 * (1 - o), y: -127 * (1 - o) - Math.sin(o * Math.PI) * 74}, t); c.restore();
    if (o <= .4) cup();
    return;
  }
  c.save(); eggSpace(c, {...p, x: 0, y: 0, r: 0, sx: 1, sy: 1}); at(c, 250, 428, {r: p.ur * .4}, () => { c.save(); c.clip(P2(EGG)); shape(c, 'M130,268 ' + CRACK + ' L372,440 L130,440 Z', '#C9A86F'); c.restore(); }); c.restore();
  c.save(); c.translate(250, 404 - rise * 100); c.scale(.8, .8); c.translate(-250, -322); // only its head and arms
  at(c, 250, 322, {x: p.ux, r: p.ur, sx: p.usx, sy: p.usy}, () => {
    both(c, d => antenna(c, 1, 150, d === 'L' ? p.antL : p.antR));
    shape(c, 'M250,150 C322,150 350,196 350,240 C350,296 306,322 250,322 C194,322 150,296 150,240 C150,196 178,150 250,150 Z', C.amber);
    at(c, 250, 170, {x: p.fx, y: p.fy}, () => { eye(c, 'L', 170, p); eye(c, 'R', 170, p); oval(c, 180, 236, 13, 8, C.blush); oval(c, 320, 236, 13, 8, C.blush); mouth(c, 20, p); });
    if (rise > .55) { const s = armOf(1); arm(c, s, p.aL, p.fL, p.finL); mirror(c, () => arm(c, s, p.aR, p.fR, p.finR)); }
  });
  c.restore();
  // the cup in front, then the lid flying off
  c.save(); eggSpace(c, {...p, x: 0, y: 0, r: 0, sx: 1, sy: 1}); at(c, 250, 428, {r: p.ur * .4}, () => half(c, false));
  const fly = p.fly; if (fly < 1) { c.save(); c.globalAlpha *= clamp((1 - fly) * 4); at(c, 250, 200, {x: fly * 210, y: -Math.sin(fly * 2.6) * 190 + fly * 90, r: fly * 230}, () => half(c, true)); c.restore(); }
  c.restore();
}

// Every move of the pet, as keys: channel: [[second, value, ease], ...]. The ease shapes the way to the NEXT key.
// io = ease in and out (default), in, out, back = goes a little past and settles, lin, hold.
// L / R are the arms: [second, hand x, hand y, elbow side, ease] in the left arm's space (the right arm is its mirror).
const EASE = {io: [.42, 0, .58, 1], in: [.42, 0, 1, 1], out: [0, 0, .58, 1], back: [.34, 1.56, .64, 1], lin: [0, 0, 1, 1]};

// Where the hands go (made for the adult; the angles fit every stage).
const REST = [121, 319, 1], HIP = [150, 312, 1], UP = [98, 186, -1], HIGH = [120, 168, -1], CHIN = [231, 252, 1], CLAP = [247, 298, 1],
  TUMMY = [222, 332, 1], BOOK = [178, 344, 1], KEYS = [190, 336, 1], CHEEK = [157, 190, -1], OUT = [92, 262, -1], FIST = [122, 226, -1];

/** A value that goes back and forth between [a] and [b]. */
const swing = (from, to, n, a, b, ease = 'io') => Array.from({length: n + 1}, (_, i) => [+(from + (to - from) * i / n).toFixed(3), i % 2 ? b : a, ease]);
const at_ = (t, hand, ease) => [t, ...hand, ease || 'io'];

const MOVES = {
  idle: {ar: 'واقفة', len: 1, loop: true},

  // ---- hello
  wave: {ar: 'ترحّب', len: 2.5, L: [at_(0, REST), [.16, 128, 326, 1], at_(.46, UP), ...swing(.62, 1.72, 6, 0, 0).map(([t], i) => i % 2 ? [t, 118, 176, -1] : [t, 78, 194, -1]), at_(2.4, REST)],
    R: [at_(0, REST), at_(.5, HIP), at_(1.9, HIP), at_(2.4, REST)],
    y: [[0, 0], [.16, 5], [.34, -26, 'in'], [.5, 0]], sy: [[0, 1], [.16, .93], [.32, 1.06], [.5, .94], [.66, 1.01], [.8, 1]], sx: [[0, 1], [.16, 1.05], [.32, .97], [.5, 1.05], [.66, 1]],
    ur: [[0, 0], [.46, 6], [.8, 3], [1.15, 6], [1.5, 3], [1.9, 5], [2.4, 0]], arcL: [[0, 0, 'hold'], [.5, 1, 'hold'], [1.75, 0, 'hold']], arcR: [[0, 0, 'hold'], [.5, 1, 'hold'], [1.75, 0, 'hold']],
    ant: [[0, 0], [.3, -13], [.6, 6], [.95, -8], [1.9, -5], [2.4, 0]], msy: [[0, 1], [.4, 1.18], [1.8, 1.15], [2.3, 1]], msx: [[0, 1], [.4, 1.08], [1.8, 1.05], [2.3, 1]], mouth: 'happy', scr: 'heart'},

  talk: {ar: 'تحكي', len: 2.4, loop: true, L: [[0, 104, 288, 1], [.6, 92, 256, -.2], [1.2, 112, 300, 1], [1.8, 108, 280, 1], [2.4, 104, 288, 1]], R: [[0, 116, 304, 1], [.7, 108, 286, 1], [1.35, 90, 252, -.2], [1.95, 110, 296, 1], [2.4, 116, 304, 1]],
    msy: [[0, .45], [.13, 1.08], [.27, .4], [.42, 1], [.55, .62], [.7, 1.1], [.88, .38], [1.02, .92], [1.16, .45], [1.32, 1.1], [1.48, .5], [1.6, .85], [1.76, .4], [1.92, 1.05], [2.1, .55], [2.25, .8], [2.4, .45]],
    msx: [[0, .9], [.42, 1.04], [.88, .86], [1.32, 1.05], [1.76, .88], [2.4, .9]], ur: [[0, -2], [.6, 2.5], [1.35, -2.8], [1.95, 1], [2.4, -2]], fx: [[0, -3], [.65, 4], [1.35, -5], [2, 2], [2.4, -3]], fy: [[0, 0], [.3, 3], [.6, -1], [1.05, 3], [1.4, -1], [1.9, 2], [2.4, 0]],
    lx: [[0, 0]], ly: [[0, 0]], mouth: 'happy'},

  // ---- point: [aim] turns the arm (0 = right, 90 = down, 180 = left, 270 = up); the arm nearer to it is used
  point: {ar: 'تأشّر', len: 1.5, loop: true, aimed: true, y: [[0, 0]], mouth: 'happy', scr: 'arrow', arrowPulse: [[0, 0], [.28, 1, 'io'], [.6, 0], [.88, 1], [1.2, 0]], msy: [[0, .55], [.2, 1], [.42, .5], [.65, 1.05], [.9, .6], [1.1, .9], [1.5, .55]]},

  think: {ar: 'تفكّر', len: 3.6, loop: true, R: [at_(0, CHIN), [.3, 231, 246, 1], [.6, 231, 252, 1], [.9, 231, 246, 1], [1.2, 231, 252, 1], [3, 231, 252, 1], [3.3, 231, 246, 1], [3.6, 231, 252, 1]], L: [at_(0, HIP), [1.8, 152, 308, 1], at_(3.6, HIP)],
    lx: [[0, 7], [1.5, 7], [1.85, -7], [3.2, -7], [3.6, 7]], ly: [[0, -10]], ur: [[0, 3], [1.5, 4], [1.9, -1.5], [3.2, -2], [3.6, 3]], fx: [[0, 5], [1.5, 5], [1.9, -4], [3.2, -4], [3.6, 5]], fy: [[0, -2]],
    lry: [[0, 0], [.2, -7], [.4, 0], [.6, -7], [.8, 0], [2.2, 0], [2.4, -7], [2.6, 0], [2.8, -7], [3, 0]], antL: [[0, 0], [1.5, -14], [3.6, 0]], quest: [[0, .92], [.9, 1.06], [1.8, .92], [2.7, 1.06], [3.6, .92]], mouth: 'flat', scr: 'dots'},

  idea: {ar: 'فكرة!', len: 2.1, R: [at_(0, CHIN), at_(.22, CHIN), [.5, 120, 164, -1, 'back'], [1.6, 120, 170, -1], at_(2, REST)], L: [at_(0, HIP), at_(.5, HIP), at_(1.6, HIP), at_(2, REST)], finR: [[0, 0], [.3, 0], [.5, 1], [1.6, 1], [1.8, 0]],
    y: [[0, 0], [.24, 6], [.42, -44, 'in'], [.62, 0], [.74, 3], [.86, 0]], sy: [[0, 1], [.24, .9], [.4, 1.09], [.62, .92], [.8, 1.02], [.95, 1]], sx: [[0, 1], [.24, 1.06], [.4, .95], [.62, 1.06], [.8, 1]],
    bulb: [[0, 0], [.34, 0, 'back'], [.62, 1], [1.7, 1, 'in'], [1.95, 0]], lx: [[0, 7], [.3, 0], [1.7, 5], [2.1, 0]], ly: [[0, -9], [.35, -4], [1.7, -6], [2.1, 0]], pup: [[0, 1], [.34, 1.14], [1.6, 1.1], [2, 1]], ant: [[0, 0], [.42, -18], [.8, 3], [1.1, -4], [2, 0]],
    msy: [[0, .4], [.36, 1.2], [1.7, 1.1], [2.1, 1]], mouth: 'happy', scr: 'bang'},

  // ---- winning
  cheer: {ar: 'تحتفل', len: 2.6, L: [at_(0, REST), [.18, 140, 334, 1], at_(.44, HIGH), [.66, 108, 180, -1], [.9, 126, 166, -1], [1.14, 104, 182, -1], [1.38, 128, 166, -1], [1.62, 104, 184, -1], [1.9, 122, 170, -1], at_(2.5, REST)],
    R: [at_(0, REST), [.18, 140, 334, 1], at_(.44, HIGH), [.66, 126, 168, -1], [.9, 104, 182, -1], [1.14, 128, 166, -1], [1.38, 104, 184, -1], [1.62, 128, 168, -1], [1.9, 122, 170, -1], at_(2.5, REST)],
    y: [[0, 0], [.18, 8, 'out'], [.44, -92, 'in'], [.72, 0], [.84, 4, 'out'], [1.08, -46, 'in'], [1.3, 0], [1.4, 3, 'out'], [1.58, -20, 'in'], [1.74, 0]],
    sy: [[0, 1], [.18, .84], [.34, 1.12], [.5, 1.03], [.72, .86], [.9, 1.08], [1.3, .9], [1.48, 1.04], [1.74, .95], [1.9, 1]], sx: [[0, 1], [.18, 1.1], [.34, .93], [.5, 1], [.72, 1.1], [.9, .96], [1.3, 1.07], [1.48, .98], [1.74, 1.03], [1.9, 1]],
    ant: [[0, 0], [.18, 8], [.44, -20], [.74, 12], [1, -14], [1.3, 8], [1.6, -6], [2.4, 0]], arcL: [[0, 0, 'hold'], [.3, 1, 'hold'], [2.05, 0, 'hold']], arcR: [[0, 0, 'hold'], [.3, 1, 'hold'], [2.05, 0, 'hold']], boom: [[0, 0], [.34, 0, 'lin'], [2.1, 1]],
    beat: [[0, 0], [.2, 1], [1.6, 1], [1.9, 0]], hat: [[0, 0], [.3, 4], [.52, -20], [.76, 2], [1, -9], [1.3, 0]], hatR: [[0, 0], [.5, 7], [.8, -4], [1.2, 0]], msy: [[0, 1], [.3, 1.35], [1.9, 1.25], [2.5, 1]], msx: [[0, 1], [.3, 1.12], [1.9, 1.1], [2.5, 1]],
    llr: [[0, 0], [.42, 18], [.7, 0], [1.08, 12], [1.3, 0]], lrr: [[0, 0], [.42, 18], [.7, 0], [1.08, 12], [1.3, 0]], mouth: 'happy', scr: 'check'},

  dance: {ar: 'ترقص', len: 1.8, loop: true, L: [at_(0, HIGH), [.45, 128, 318, 1], at_(.9, [112, 316, 1]), [1.35, 104, 184, -1], at_(1.8, HIGH)], R: [at_(0, [112, 316, 1]), [.45, 104, 184, -1], at_(.9, HIGH), [1.35, 128, 318, 1], at_(1.8, [112, 316, 1])],
    ux: [[0, -15], [.45, 0], [.9, 15], [1.35, 0], [1.8, -15]], uy: [[0, 0], [.225, 8], [.45, 0], [.675, 8], [.9, 0], [1.125, 8], [1.35, 0], [1.575, 8], [1.8, 0]], ur: [[0, 7], [.9, -7], [1.8, 7]], fx: [[0, 5], [.9, -5], [1.8, 5]],
    lly: [[0, 0], [.22, 0], [.45, -13], [.68, 0], [1.8, 0]], lry: [[0, 0], [1.12, 0], [1.35, -13], [1.58, 0], [1.8, 0]], antL: [[0, -12], [.9, 12], [1.8, -12]], antR: [[0, 12], [.9, -12], [1.8, 12]], hatR: [[0, -5], [.9, 5], [1.8, -5]],
    arcL: [[0, 1, 'hold']], arcR: [[0, 1, 'hold']], notes: [[0, 1]], msy: [[0, 1.1], [.45, .8], [.9, 1.1], [1.35, .8], [1.8, 1.1]], mouth: 'happy', scr: 'bars'},

  clap: {ar: 'تصفّق', len: 2, L: [at_(0, REST), ...Array.from({length: 9}, (_, i) => i % 2 ? [.3 + i * .16, 206, 292, 1] : [.3 + i * .16, ...CLAP]), at_(2, REST)], R: [at_(0, REST), ...Array.from({length: 9}, (_, i) => i % 2 ? [.3 + i * .16, 206, 292, 1] : [.3 + i * .16, ...CLAP]), at_(2, REST)],
    y: [[0, 0], ...swing(.3, 1.58, 8, 0, -9)], ur: [[0, 0], [.4, -4], [.9, 4], [1.4, -3], [1.9, 0]], arcL: [[0, 0, 'hold'], [.3, 1, 'hold'], [1.6, 0, 'hold']], arcR: [[0, 0, 'hold'], [.3, 1, 'hold'], [1.6, 0, 'hold']], msy: [[0, 1], [.4, 1.2], [1.7, 1.15], [2, 1]], mouth: 'happy', scr: 'check'},

  eat: {ar: 'تأكل الخطأ', len: 2.7, snack: [[0, 0, 'in'], [.72, 1]], lx: [[0, 12], [.45, 9], [.7, 0], [2.6, 0]], ly: [[0, -8], [.45, -10], [.7, 6], [.95, 0], [2.6, 0]], mouthAt: [[0, 'o'], [.74, 'chew'], [1.74, 'happy']],
    msy: [[0, .7], [.55, 1.35], [.72, 1.4], [.78, .8], [.95, 1.3], [1.12, .8], [1.28, 1.3], [1.45, .8], [1.62, 1.2], [1.76, .7], [1.92, 1.15], [2.6, 1]], msx: [[0, .8], [.55, 1.15], [.78, 1], [.95, .75], [1.12, 1], [1.28, .75], [1.45, 1], [1.62, .85], [1.8, 1.1], [2.6, 1]],
    ur: [[0, 0], [.5, 6], [.72, -3], [.95, 0], [1.28, 2], [1.62, -2], [2, 0]], y: [[0, 0], [.55, 3], [.7, -14, 'in'], [.86, 0]], blush: [[0, 1], [.76, 1], [.9, 1.5], [1.6, 1.5], [1.8, 1]], sy: [[0, 1], [.6, 1.05], [.86, .95], [1, 1], [1.66, 1], [1.76, .93], [1.92, 1.03], [2.05, 1]],
    R: [at_(0, REST), [.5, 106, 262, -.4], at_(1.1, REST), at_(1.7, REST), at_(1.95, TUMMY), [2.08, 230, 344, 1], [2.2, 214, 336, 1], [2.32, 230, 344, 1], [2.44, 218, 334, 1], at_(2.7, REST)], L: [at_(0, REST), [.5, 106, 262, -.4], at_(1.1, REST)],
    arcL: [[0, 0, 'hold'], [.78, 1, 'hold'], [1.05, 0, 'hold'], [1.76, 1, 'hold'], [2.55, 0, 'hold']], arcR: [[0, 0, 'hold'], [.78, 1, 'hold'], [1.05, 0, 'hold'], [1.76, 1, 'hold'], [2.55, 0, 'hold']], scrAt: [[0, 'bang'], [.74, 'dots'], [1.76, 'check']]},

  // ---- learning
  read: {ar: 'تقرأ', len: 4, loop: true, book: [[0, 1]], L: [at_(0, BOOK), [2, 178, 341, 1], [4, 178, 344, 1]], R: [at_(0, BOOK), [2, 178, 341, 1], at_(2.9, BOOK), [3.15, 206, 322, 1], [3.45, 196, 318, 1], at_(3.75, BOOK), at_(4, BOOK)],
    lx: [[0, -9], [.9, 9, 'io'], [1.05, -9], [1.95, 9], [2.1, -9], [2.95, 9], [3.3, 2], [4, -9]], ly: [[0, 9], [.95, 10], [1.05, 11], [2.1, 13], [3.3, 6], [4, 9]], fy: [[0, 5], [2, 6], [3.3, 2], [4, 5]], fx: [[0, -3], [.9, 3], [1.05, -3], [1.95, 3], [2.1, -3], [2.95, 3], [4, -3]],
    page: [[0, 0], [3.05, 0, 'io'], [3.7, 1, 'hold'], [3.99, 0]], lid: [[0, .13]], ur: [[0, 0], [2, 1.4], [4, 0]], ant: [[0, 3], [2, 5], [4, 3]], mouth: 'smile', scr: 'off'},

  type: {ar: 'تكتب كود', len: 1.2, loop: true, laptop: [[0, 1]], L: [at_(0, KEYS), [.15, 184, 322, 1], at_(.3, KEYS), [.6, 196, 326, 1], at_(.75, KEYS), [.95, 180, 324, 1], at_(1.2, KEYS)], R: [[0, 186, 324, 1], at_(.15, KEYS), [.42, 194, 324, 1], at_(.57, KEYS), [.8, 182, 322, 1], at_(.95, KEYS), [1.2, 186, 324, 1]],
    lx: [[0, -5], [.35, 4], [.7, -2], [1.2, -5]], ly: [[0, 11]], lid: [[0, .16]], fy: [[0, 5], [.3, 3], [.6, 5], [.9, 3], [1.2, 5]], ur: [[0, -1], [.6, 1], [1.2, -1]], mouth: 'ok', scr: 'off'},

  search: {ar: 'تبحث عن أخطاء', len: 3.4, loop: true, glass: [[0, 1]], glassR: [[0, -14], [1.2, -14], [1.7, -44], [2.7, -44], [3.4, -14]], R: [[0, 176, 262, 1], [.5, 182, 256, 1], [1.2, 176, 262, 1], [1.7, 226, 262, 1], [2.2, 232, 256, 1], [2.7, 226, 262, 1], [3.4, 176, 262, 1]], L: [at_(0, HIP)],
    bigR: [[0, 1.2], [1.2, 1.2], [1.55, 1], [2.9, 1], [3.4, 1.2]], bigL: [[0, 1], [1.4, 1], [1.75, 1.2], [2.7, 1.2], [3, 1]], ur: [[0, -4], [1.2, -4], [1.8, 5], [2.7, 5], [3.4, -4]], ux: [[0, 5], [1.2, 5], [1.8, -7], [2.7, -7], [3.4, 5]],
    lx: [[0, 8], [.6, 2], [1.2, 9], [1.8, -9], [2.3, -2], [2.7, -9], [3.4, 8]], ly: [[0, 3], [.6, -4], [1.2, 5], [2.3, -4], [2.7, 4], [3.4, 3]], mouth: 'smile', scr: 'dots'},

  // ---- losing, and trying again
  oops: {ar: 'لا بأس، نعيد!', len: 2.8, mouthAt: [[0, 'sad'], [1.3, 'happy']], lx: [[0, 0], [1.2, 0]], ly: [[0, 9], [1.1, 9], [1.4, 0]], fx: [[0, 0], [.25, -10], [.5, 10], [.75, -8], [1, 6], [1.2, 0]], fy: [[0, 5], [1.1, 5], [1.4, 0]], lid: [[0, .3], [1.1, .3], [1.35, 0]], tilt: [[0, 15], [1.1, 15], [1.35, 0]],
    ant: [[0, -30], [1.1, -30], [1.4, 6], [1.7, 0]], ur: [[0, 0], [.4, -2], [.8, 2], [1.4, 0]], R: [at_(0, REST), at_(1.15, REST), at_(1.45, FIST), [1.65, 134, 262, .6, 'back'], [1.85, 118, 218, -1], [2.05, 134, 262, .6, 'back'], [2.25, 120, 224, -1], at_(2.7, REST)], L: [at_(0, REST), at_(1.4, HIP), at_(2.3, HIP), at_(2.7, REST)],
    y: [[0, 0], [1.2, 0], [1.32, 4], [1.5, -16, 'in'], [1.66, 0]], sy: [[0, .98], [1.2, .95], [1.5, 1.05], [1.68, .96], [1.85, 1]], msy: [[0, 1], [1.3, .7], [1.5, 1.15], [2.6, 1]], scrAt: [[0, 'cross'], [1.3, 'heart']]},

  // ---- play
  jump: {ar: 'تنط', len: .85, y: [[0, 0], [.16, 8, 'out'], [.4, -84, 'in'], [.62, 0], [.7, 3], [.8, 0]], sy: [[0, 1], [.16, .85], [.3, 1.1], [.44, 1.02], [.62, .88], [.74, 1.03], [.85, 1]], sx: [[0, 1], [.16, 1.09], [.3, .94], [.44, 1], [.62, 1.09], [.74, .99], [.85, 1]], L: [at_(0, REST), [.16, 134, 332, 1], [.38, 90, 250, -1], at_(.8, REST)], R: [at_(0, REST), [.16, 134, 332, 1], [.38, 90, 250, -1], at_(.8, REST)],
    ant: [[0, 0], [.16, 8], [.4, -18], [.64, 11], [.85, 0]], beat: [[0, 0], [.18, 1], [.6, 1], [.8, 0]], hat: [[0, 0], [.2, 3], [.46, -15], [.66, 0]], llr: [[0, 0], [.38, 16], [.62, 0]], lrr: [[0, 0], [.38, 16], [.62, 0]], msy: [[0, 1], [.3, 1.25], [.8, 1]], mouth: 'happy'},

  spin: {ar: 'تلف', len: 1.25, turn: [[0, 0], [.16, -.06, 'io'], [.95, 2, 'out'], [1.25, 2]], y: [[0, 0], [.16, 8, 'out'], [.52, -70, 'in'], [.9, 0], [1, 3], [1.12, 0]], sy: [[0, 1], [.16, .87], [.4, 1.07], [.9, .9], [1.05, 1.03], [1.2, 1]], L: [at_(0, REST), at_(.3, OUT), at_(.8, OUT), at_(1.15, REST)], R: [at_(0, REST), at_(.3, OUT), at_(.8, OUT), at_(1.15, REST)],
    ant: [[0, 0], [.4, 16], [.95, -10], [1.2, 0]], arcL: [[0, 0, 'hold'], [.2, 1, 'hold'], [1, 0, 'hold']], arcR: [[0, 0, 'hold'], [.2, 1, 'hold'], [1, 0, 'hold']], beat: [[0, 0], [.2, 1], [.9, 1], [1.1, 0]], hat: [[0, 0], [.55, -14], [.95, 0]], mouth: 'happy'},

  laugh: {ar: 'تضحك', len: 1.7, L: [at_(0, REST), at_(.22, TUMMY), at_(1.35, TUMMY), at_(1.7, REST)], R: [at_(0, REST), at_(.22, TUMMY), at_(1.35, TUMMY), at_(1.7, REST)], uy: [[0, 0], ...swing(.2, 1.4, 12, 0, 6), [1.6, 0]], usy: [[0, 1], ...swing(.2, 1.4, 12, 1.02, .955), [1.6, 1]], ur: [[0, 0], [.25, -6], [.7, 5], [1.15, -5], [1.6, 0]], fy: [[0, 0], [.3, -6], [1.3, -5], [1.6, 0]],
    arcL: [[0, 0, 'hold'], [.12, 1, 'hold'], [1.5, 0, 'hold']], arcR: [[0, 0, 'hold'], [.12, 1, 'hold'], [1.5, 0, 'hold']], msy: [[0, 1], [.2, 1.35], [1.4, 1.3], [1.7, 1]], msx: [[0, 1], [.2, 1.15], [1.4, 1.12], [1.7, 1]], blush: [[0, 1], [.25, 1.35], [1.4, 1.35], [1.7, 1]], mouth: 'happy', scr: 'heart'},

  love: {ar: 'تحبك', len: 2.4, L: [at_(0, REST), [.35, 238, 300, 1], [1.9, 238, 300, 1], at_(2.4, REST)], R: [at_(0, REST), [.35, 238, 300, 1], [1.9, 238, 300, 1], at_(2.4, REST)], hearts: [[0, 0], [.4, 1], [2, 1], [2.4, 0]], ur: [[0, 0], [.5, -6], [1.2, 6], [1.9, -4], [2.4, 0]], fx: [[0, 0], [.5, -4], [1.2, 4], [2, 0]],
    arcL: [[0, 0, 'hold'], [.3, 1, 'hold'], [2.05, 0, 'hold']], arcR: [[0, 0, 'hold'], [.3, 1, 'hold'], [2.05, 0, 'hold']], blush: [[0, 1], [.4, 1.5], [2, 1.5], [2.4, 1]], msy: [[0, 1], [.4, 1.1], [2.4, 1]], mouth: 'smile', scr: 'heart'},

  wink: {ar: 'تغمز', len: 1.3, arcR: [[0, 0, 'hold'], [.28, 1, 'hold'], [.92, 0, 'hold']], ur: [[0, 0], [.3, 6], [.9, 6], [1.2, 0]], fx: [[0, 0], [.3, 5], [.9, 5], [1.2, 0]], R: [at_(0, REST), [.32, 108, 232, -1, 'back'], [.95, 108, 236, -1], at_(1.25, REST)], finR: [[0, 0], [.32, 1], [.95, 1], [1.1, 0]], msx: [[0, 1], [.3, .86], [1.2, 1]], msy: [[0, 1], [.3, 1.1], [1.2, 1]], mouth: 'happy'},

  scratch: {ar: 'تحك راسها', len: 1.9, L: [at_(0, REST), at_(.35, CHEEK), [.5, 150, 182, -1], [.65, 160, 192, -1], [.8, 150, 182, -1], [.95, 160, 192, -1], [1.1, 150, 182, -1], [1.25, 158, 190, -1], at_(1.75, REST)], ur: [[0, 0], [.35, -4], [1.3, -4], [1.8, 0]], lx: [[0, 0], [.35, 8], [1.3, 8], [1.7, 0]], ly: [[0, 0], [.35, -8], [1.3, -8], [1.7, 0]], antL: [[0, 0], ...swing(.4, 1.24, 7, -4, 8), [1.7, 0]], mouth: 'flat'},

  stretch: {ar: 'تتمطّى', len: 2.2, L: [at_(0, REST), at_(.5, HIGH), at_(1.4, [126, 168, -1]), at_(2, REST)], R: [at_(0, REST), at_(.5, HIGH), at_(1.4, [126, 168, -1]), at_(2, REST)], usy: [[0, 1], [.25, .96], [.7, 1.075], [1.4, 1.075], [1.7, .97], [2, 1]], usx: [[0, 1], [.25, 1.03], [.7, .965], [1.4, .965], [1.7, 1.02], [2, 1]], lid: [[0, 0], [.5, 1], [1.4, 1], [1.7, 0]], msy: [[0, .5], [.6, 1.5], [1.35, 1.5], [1.7, .8], [2.2, 1]], ant: [[0, 0], [.6, 14], [1.4, 14], [1.8, -8], [2.1, 0]], mouthAt: [[0, 'o'], [1.65, 'smile']], scr: 'prompt'},

  walk: {ar: 'تمشي', len: .84, loop: true, lly: [[0, 0], [.21, -15], [.42, 0], [.84, 0]], lry: [[0, 0], [.42, 0], [.63, -15], [.84, 0]], llx: [[0, -9], [.42, 9], [.84, -9]], lrx: [[0, 9], [.42, -9], [.84, 9]], llr: [[0, 0], [.21, -10], [.42, 4], [.84, 0]], lrr: [[0, 4], [.42, 0], [.63, -10], [.84, 4]],
    uy: [[0, 3], [.21, -5], [.42, 3], [.63, -5], [.84, 3]], ur: [[0, -3.5], [.42, 3.5], [.84, -3.5]], L: [[0, 128, 316, 1], [.42, 104, 304, 1], [.84, 128, 316, 1]], R: [[0, 104, 304, 1], [.42, 128, 316, 1], [.84, 104, 304, 1]], ant: [[0, -4], [.21, 5], [.42, -4], [.63, 5], [.84, -4]], crawl: [[0, 1]], mouth: 'happy'},

  fly: {ar: 'تطير', len: 2.4, loop: true, y: [[0, -52], [1.2, -78], [2.4, -52]], beat: [[0, 1]], ur: [[0, -3], [1.2, 3], [2.4, -3]], llr: [[0, 16], [1.2, 22], [2.4, 16]], lrr: [[0, 20], [1.2, 14], [2.4, 20]], L: [at_(0, OUT), [1.2, 100, 234, -1], at_(2.4, OUT)], R: [[0, 100, 234, -1], at_(1.2, OUT), [2.4, 100, 234, -1]], ant: [[0, 6], [1.2, -4], [2.4, 6]], mouth: 'happy'},

  // ---- the egg: [knock] = something moves inside; hatch = the larva comes out
  knock: {ar: 'تتحرك البيضة', len: 1.6, egg: true, ur: [[0, 0], [.1, -7], [.22, 7], [.34, -6], [.46, 5], [.58, 0], [.95, 0], [1.05, 6], [1.17, -6], [1.3, 3], [1.4, 0]], y: [[0, 0], [.95, 0], [1.08, -16, 'in'], [1.22, 0]], pup: [[0, 1], [.5, 1.15], [1.4, 1]]},
  hatch: {ar: 'تفقس', len: 4.2, larva: true, hatch: [[0, 0, 'hold'], [.95, 0, 'hold'], [1, .5, 'hold'], [4.2, .5]], out: [[0, 0], [2.95, 0], [3.55, 1]], sy: [[0, 1], [2.75, 1], [2.95, .94], [3.2, 1.08], [3.55, .84], [3.72, 1.05], [3.9, 1]], sx: [[0, 1], [2.75, 1], [2.95, 1.04], [3.2, .95], [3.55, 1.1], [3.72, .98], [3.9, 1]], ur: [[0, 0], [.08, -8], [.2, 9], [.32, -10], [.44, 10], [.56, -12], [.68, 12], [.8, -13], [.92, 8], [1.02, 0], [1.6, 0], [2, -6], [2.5, 6], [3, 0]], fly: [[0, 0], [.95, 0, 'out'], [2, 1]], rise: [[0, 0], [1, .1, 'back'], [1.5, 1]],
    L: [at_(0, REST), at_(1.15, REST), at_(1.5, HIGH), [1.75, 98, 182, -1], [2, 124, 168, -1], [2.25, 96, 184, -1], [2.5, 124, 168, -1], [2.8, 104, 180, -1], at_(3.3, REST)], R: [at_(0, REST), at_(1.15, REST), at_(1.5, HIGH), [1.75, 124, 168, -1], [2, 98, 182, -1], [2.25, 124, 168, -1], [2.5, 96, 184, -1], [2.8, 118, 172, -1], at_(3.3, REST)],
    arcL: [[0, 0, 'hold'], [1.5, 1, 'hold'], [2.7, 0, 'hold']], arcR: [[0, 0, 'hold'], [1.5, 1, 'hold'], [2.7, 0, 'hold']], boom: [[0, 0], [1, 0, 'lin'], [2.7, 1]], msy: [[0, .6], [1.4, 1.3], [2.8, 1.2], [3.4, 1]], ant: [[0, 30], [1.1, 30], [1.4, -14], [1.7, 6], [2, 0]], mouth: 'happy'},
};

// ---------------------------------------------------------------- the engine
const ZERO = {x: 0, y: 0, r: 0, ux: 0, uy: 0, ur: 0, fx: 0, fy: 0, ant: 0, antL: 0, antR: 0, lid: 0, tilt: 0, arcL: 0, arcR: 0, finL: 0, finR: 0, lowL: 0, lowR: 0, llx: 0, lly: 0, llr: 0, lrx: 0, lry: 0, lrr: 0, wing: 0, beat: 0, shell: 0,
  hat: 0, hatR: 0, book: 0, page: 0, laptop: 0, glass: 0, glassR: 0, bulb: 0, snack: 0, boom: 0, hearts: 0, notes: 0, quest: 0, crawl: 0, fly: 0, rise: 0, out: 0, tear: 0, zzz: 0, turn: 0, aim: 0, arrowPulse: 0};
const ONE = {sx: 1, sy: 1, usx: 1, usy: 1, bigL: 1, bigR: 1, pup: 1, msx: 1, msy: 1, blush: 1, capeX: 1, capeY: 1, ground: 1, hatch: 1, tail: 1};

const ADULT = {x: 168, y: 262, l: 43};
/** Hand position -> [upper arm angle, forearm turn]. */
function reach([hx, hy, bend]) {
  let dx = hx - ADULT.x, dy = hy - ADULT.y, d = Math.hypot(dx, dy); const l = ADULT.l, max = l * 1.99;
  if (d > max) { dx *= max / d; dy *= max / d; d = max; }
  const h = Math.sqrt(Math.max(0, l * l - d * d / 4)) * bend, ex = dx / 2 - dy / d * h, ey = dy / 2 + dx / d * h, deg = (y, x) => Math.atan2(y, x) * 180 / Math.PI;
  let a = deg(ey, ex); if (a < -60) a += 360;
  let f = deg(dy - ey, dx - ex) - a; while (f > 180) f -= 360; while (f < -180) f += 360;
  return [a, f];
}
const [REST_A, REST_F] = reach(REST);
for (const m of Object.values(MOVES)) for (const side of ['L', 'R']) if (m[side]) {
  m['a' + side] = m[side].map(k => [k[0], reach(k.slice(1, 4))[0], k[4]]); m['f' + side] = m[side].map(k => [k[0], reach(k.slice(1, 4))[1], k[4]]);
}
const META = new Set(['ar', 'len', 'loop', 'L', 'R', 'mouth', 'scr', 'mouthAt', 'scrAt', 'aimed', 'egg', 'larva']);
for (const m of Object.values(MOVES)) m.tracks = Object.keys(m).filter(k => !META.has(k) && k !== 'tracks');

function bezier([x1, y1, x2, y2], x) { // the curve's y at x
  if (x <= 0) return 0; if (x >= 1) return 1;
  let lo = 0, hi = 1, u = x;
  for (let i = 0; i < 14; i++) { const v = 1 - u, bx = 3 * v * v * u * x1 + 3 * v * u * u * x2 + u * u * u; if (Math.abs(bx - x) < 1e-4) break; bx < x ? lo = u : hi = u; u = (lo + hi) / 2; }
  const v = 1 - u; return 3 * v * v * u * y1 + 3 * v * u * u * y2 + u * u * u;
}
function sample(keys, t) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, v0, e] = keys[i], [t1, v1] = keys[i + 1];
    if (t < t1) return e === 'hold' ? v0 : v0 + (v1 - v0) * bezier(EASE[e] || EASE.io, (t - t0) / (t1 - t0));
  }
  return keys[keys.length - 1][1];
}
const step = (keys, t) => { let v = keys[0][1]; for (const [k, s] of keys) if (t >= k) v = s; return v; };

/** The move's own pose at [t] seconds, before breathing and blinking. */
function moveAt(name, t, aim = 0) {
  const m = MOVES[name], p = {...ZERO, ...ONE, aL: REST_A, fL: REST_F, aR: REST_A, fR: REST_F, lx: 0, ly: 0, mouth: m.mouth || '', scr: m.scr || '', looks: !!m.lx};
  if (m.loop) t = t % m.len;
  for (const k of m.tracks) p[k] = sample(m[k], Math.min(t, m.len));
  if (m.mouthAt) p.mouth = step(m.mouthAt, t);
  if (m.scrAt) p.scr = step(m.scrAt, t);
  if (m.aimed) { // the arm on that side reaches out; the body leans there; the other hand rests on the hip
    const cx = Math.cos(aim * Math.PI / 180), cy = Math.sin(aim * Math.PI / 180), left = cx < -.05, S = left ? 'L' : 'R', O = left ? 'R' : 'L', a = left ? aim : 180 - aim, push = p.arrowPulse;
    let up = ((a % 360) + 360) % 360; if (up > 300) up -= 360; p.pointing = cx > .05;
    const d = up - 180, u = 180 + d * (.38 + push * .14); // the upper arm stays out, so the hand never covers the face
    p['a' + S] = u - 6 + push * 6; p['f' + S] = up - u + 6 - push * 6; p['fin' + S] = 1; [p['a' + O], p['f' + O]] = reach(HIP);
    p.aim = aim; p.ur = cx * (5 + push * 2); p.fx = cx * 9; p.fy = cy * 5; p.lx = cx * 9; p.ly = cy * 9; p.looks = true;
    const look = t % 1.5; if (look > 1.24) { p.lx *= .1; p.ly *= .1; }
  }
  return p;
}
const JUMPS = new Set(['hatch', 'fly', 'rise', 'out', 'boom', 'snack', 'page', 'turn', 'aim']); // never blended
function mix(a, b, w) { if (w >= 1) return b; const o = {}; for (const k in b) o[k] = typeof b[k] === 'number' && !JUMPS.has(k) ? a[k] + (b[k] - a[k]) * w : b[k]; return o; }

const wave01 = (t, period, phase = 0) => Math.sin((t / period + phase) * 2 * Math.PI);
const burst = (t, every, len, from = 0) => { const x = ((t - from) % every + every) % every; return x > len ? 0 : clamp(Math.min(x, len - x) / .1); };
const MOOD = {
  happy: {mouth: 'happy', col: C.green, ant: 0, sway: 4.5, lid: 0, tilt: 0, pup: 1, slow: 2.4, amp: 1, wing: 0}, ok: {mouth: 'ok', col: C.amber, ant: -8, sway: 2.5, lid: .36, tilt: 0, pup: .88, slow: 2.4, amp: .7, wing: 0},
  sad: {mouth: 'sad', col: C.blue, ant: -38, sway: 1.6, lid: .3, tilt: 17, pup: .88, slow: 3.2, amp: .5, wing: -10}, sleepy: {mouth: 'sleepy', col: C.grey, ant: -58, sway: 1.2, lid: 1, tilt: 0, pup: .88, slow: 3.9, amp: 1.15, wing: -16},
};
/** Adds the mood and what never stops: breathing, blinking, looking around, swaying antennae. [busy] 0..1 = how much a move is on. */
/** (the larva points with its free side: [p.flip] mirrors it, so its arms swap). */
function alive(p, stage, mood, t, busy) {
  if (stage === 1 && p.pointing) { p = {...p, flip: true, aL: p.aR, fL: p.fR, finL: p.finR, aR: p.aL, fR: p.fL, finR: p.finL, fx: -p.fx, ur: -p.ur, lx: -p.lx}; }
  const M = MOOD[mood], q = 1 - busy, horn = stage === 5 ? .4 : 1, breath = wave01(t, M.slow) * (busy ? .6 : 1);
  p = {...p};
  p.usx *= 1 - breath * .008 * M.amp; p.usy *= 1 + breath * .014 * M.amp; p.ur += mood === 'happy' ? wave01(t, 4.8) * 1.3 * q : 0;
  const al = (p.ant + p.antL + M.ant * q) * horn, ar = (p.ant + p.antR + M.ant * q) * horn; // both hang down with minus, stand up with plus... see below
  p.antL = al + wave01(t, 2.1) * M.sway * horn; p.antR = ar + wave01(t, 2.1, .13) * M.sway * horn;
  const blink = mood === 'sleepy' && q > .5 ? 1 : Math.max(burst(t, 3.7, .2, 1.4), burst(t, 11.1, .2, 1.75));
  p.lid = Math.max(p.lid, M.lid * q, blink); p.tilt = blink > .5 ? 0 : Math.max(p.tilt, M.tilt * q); p.pup *= 1 + (M.pup - 1) * q;
  if (!p.looks) { const s = [[0, 0], [0, 0], [7, -2], [0, 0], [-8, 1], [0, 0], [0, -7]], i = Math.floor(t / 1.6), f = bezier(EASE.io, clamp((t / 1.6 - i) * 7)), a = s[(i + 6) % 7], b = s[i % 7]; p.lx += a[0] + (b[0] - a[0]) * f; p.ly += a[1] + (b[1] - a[1]) * f + (mood === 'sad' ? 8 * q : 0); }
  p.mouth = p.mouth || M.mouth; p.scr = p.scr || (mood === 'sleepy' ? 'off' : 'prompt'); p.scrCol = M.col;
  p.aL += wave01(t, M.slow) * 2; p.aR += wave01(t, M.slow, .1) * 2; p.lowL = wave01(t, M.slow, .3) * 4; p.lowR = wave01(t, M.slow, .4) * 4;
  const beat = Math.max(p.beat, mood === 'happy' ? burst(t, 3.3, .8, 2) * q : 0); p.wing = beat * Math.sin(t * 46) * 9 + wave01(t, M.slow) * 2 + M.wing * q; p.shell = beat * 2.2;
  p.capeX = 1 + wave01(t, 2.8) * .025 + clamp(-p.y / 90) * .1; p.capeY = 1 - clamp(-p.y / 90) * .1; p.hatR += wave01(t, 4.8) * 1.3;
  p.tear = mood === 'sad' ? q : 0; p.zzz = mood === 'sleepy' ? q : 0;
  if (p.turn) { const a = Math.cos(p.turn * Math.PI); p.back = a < 0 && stage > 1; p.sx *= Math.max(.34, Math.abs(a)) * (a < 0 && stage < 2 ? -1 : 1); }
  return p;
}

window.Pet = {drawPet, moveAt, alive, mix, MOVES};
})();
