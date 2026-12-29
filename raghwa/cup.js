// The cup. One drawing used everywhere: big and moving on the phone, small and still in lists and on the barista's tickets.
// look(line) turns a drink and its options into a target; a Cup springs from where it is to that target.
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, p) => a.map((v, i) => v + (b[i] - v) * p);
const rgb = (c, a = 1) => `rgba(${c.map(Math.round).join()},${a})`;
const WHITE = [255, 255, 255];

const MILKS = ['#fdf3e4', '#fff8ee', '#eed9b6', '#f4e4cd'].map(hex), COFFEE = hex('#3a1b0f'), CREMA = hex('#c07a3a'), TAN = hex('#b06f38');
const VESSEL = {
  tall:  { top: 206, bot: 158, h: 330, handle: 0 },
  mug:   { top: 236, bot: 196, h: 226, handle: 1 },
  small: { top: 150, bot: 118, h: 140, handle: 1 },
  paper: { top: 212, bot: 146, h: 318, handle: 0 },
};
function look(l, take = false) {
  const it = byId[l.i], cold = iced(l), M = MILKS[opt(l, 'milk')], n = 1 + opt(l, 'shot'), id = l.i;
  const brew = p => p < .5 ? mix(M, TAN, p * 2) : mix(TAN, COFFEE, p * 2 - 1), tiny = id === 'espresso' || id === 'turkish';
  const v = { ...VESSEL[take ? 'paper' : tiny ? 'small' : cold ? 'tall' : 'mug'] }, s = tiny ? 1 : [.82, .91, 1][it.keys.includes('size') ? opt(l, 'size') : 1];
  v.h *= take && tiny ? .55 : s; v.top *= .8 + .2 * s; v.bot *= .8 + .2 * s;
  // four liquid layers from the bottom up: [colour, share of the cup]
  let L, foam = [M, 0], soft = .05, art = 0, dust = 0, mint = 0, slice = 0, sliceC = '#ffd93b', fizz = 0;
  const F = h => [hex(h), 0];
  switch (id) {
    case 'latte': case 'macchiato':
      L = cold ? [[M, .40 - n * .04], [brew(.3), .16], [brew(.62 + n * .1), .10 + n * .07]] : [[brew(.24 + n * .1), .42], [brew(.18 + n * .1), .24], [brew(.14 + n * .08), .02]];
      soft = cold ? .11 : .2; if (!cold) { foam = [mix(M, WHITE, .3), .09]; art = 1; } break;
    case 'spanish':
      L = [[hex('#fbe2ac'), .15], [cold ? M : brew(.22 + n * .08), .28], [brew(cold ? .5 + n * .12 : .32 + n * .1), .16 + n * .07]]; soft = .08; if (!cold) { foam = [mix(M, WHITE, .3), .08]; art = 1; } break;
    case 'cappuccino': L = [[brew(.42 + n * .1), .3], [brew(.34 + n * .1), .2], [brew(.24 + n * .08), .02]]; foam = [mix(M, WHITE, .45), .25]; dust = 1; soft = .1; break;
    case 'mocha': L = [[hex('#2a0f08'), .15], [brew(.52 + n * .06), .3], [brew(.42 + n * .08), .24]]; soft = .09; foam = [mix(M, WHITE, .3), cold ? .03 : .09]; dust = cold ? 0 : 1; break;
    case 'americano': { const w = hex(['#7a3f1c', '#5c2b12', '#40190a'][n - 1]); L = [[mix(w, [0, 0, 0], .15), .3], [w, .3], [mix(w, CREMA, .15), .14]]; foam = [CREMA, cold ? .02 : .035]; soft = .2; break; }
    case 'espresso': L = [[hex('#1f0b05'), .1 + n * .06], [COFFEE, .1 + n * .06], [hex('#5b2c14'), .06 + n * .03]]; foam = [CREMA, .1]; soft = .12; break;
    case 'turkish': L = [[hex('#1a0904'), .16], [hex('#35170c'), .34], [hex('#4a2413'), .14]]; foam = [hex('#8a5630'), .09]; soft = .1; break;
    case 'matcha': L = cold ? [[M, .34], [mix(M, hex('#7da62f'), .5), .14], [hex('#7da62f'), .26]] : [[hex('#a5c25b'), .4], [hex('#abc766'), .24], [hex('#b4cd74'), .02]]; soft = .09; if (!cold) { foam = [hex('#cfe09b'), .09]; art = 1; } break;
    case 'berrymatcha': L = [[hex('#e0354f'), .20], [M, .28], [hex('#7da62f'), .27]]; soft = .055; break;
    case 'karak': L = [[hex('#b56a2c'), .4], [hex('#c27a38'), .3], [hex('#cb8747'), .04]]; foam = [hex('#e2ab72'), .04]; soft = .2; break;
    case 'hibiscus': L = [[hex('#7d0a2b'), .34], [hex('#a8123a'), .26], [hex('#c72a4c'), .14]]; soft = .2; mint = 1; break;
    case 'mojito': L = [[hex('#d92644'), .2], [hex('#f77a86'), .26], [hex('#ffd9cf'), .3]]; soft = .16; mint = 1; slice = 1; sliceC = '#b7da45'; fizz = 1; break;
    case 'lemon': L = [[hex('#b9d451'), .3], [hex('#cfe271'), .3], [hex('#e2ee98'), .16]]; soft = .2; mint = 1; slice = 1; break;
    case 'orange': L = [[hex('#f58a0b'), .3], [hex('#ff9f1e'), .3], [hex('#ffb13b'), .16]]; soft = .2; slice = 1; sliceC = '#ffa21f'; break;
    case 'mango': L = [[hex('#ffa91c'), .32], [hex('#ffb92c'), .3], [hex('#ffc94d'), .1]]; foam = [hex('#ffdf86'), .09]; soft = .2; break;
    default: L = [F('#ffffff'), F('#ffffff'), F('#ffffff')];
  }
  const syrup = has(l, 0) ? [hex('#c06a14'), .06] : has(l, 2) ? [hex('#8a4c22'), .06] : has(l, 1) ? [hex('#f0cf86'), .06] : [mix(L[0][0], WHITE, 0), 0];
  const smooth = id === 'mango';
  return {
    n: { ...v, soft, art, dust, mint, slice, fizz, lid: take ? 1 : 0, straw: cold ? 1 : 0, ice: cold && !smooth ? 1 : 0, steam: cold ? 0 : 1, whip: has(l, 3) ? 1 : 0, drip: has(l, 0) ? 1 : 0, fill: 1,
      a0: syrup[1], a1: L[0][1], a2: L[1][1], a3: L[2][1], a4: foam[1] },
    c: { c0: syrup[0], c1: L[0][0], c2: L[1][0], c3: L[2][0], c4: foam[1] ? foam[0] : L[2][0], cs: hex(sliceC) },
  };
}

// one soft puff, drawn once and stamped for all the steam
const PUFF = document.createElement('canvas'); PUFF.width = PUFF.height = 64; { const g = PUFF.getContext('2d'), s = g.createRadialGradient(32, 32, 0, 32, 32, 32); s.addColorStop(0, '#fff'); s.addColorStop(1, '#fff0'); g.fillStyle = s; g.fillRect(0, 0, 64, 64); }

class Cup {
  constructor(canvas, line, { take = false, fill = 1, zoom = 1, straw = '#cf1f3c' } = {}) {
    this.zoom = zoom; this.straw = straw;
    this.cv = canvas; this.g = canvas.getContext('2d'); this.t = 0; this.drops = []; this.cubes = []; this.pours = []; this.wave = 0; this.take = take;
    this.tilt = this.tiltV = this.slope = this.slopeV = this.sq = this.sqV = 0;   // the glass leans and squashes; the drink inside lags behind it
    this.to = look(line, take); this.to.n.fill = fill; this.line = line;
    this.n = { ...this.to.n }; this.c = Object.fromEntries(Object.entries(this.to.c).map(([k, v]) => [k, [...v]])); this.v = {};
    for (const k in this.n) this.v[k] = 0;
  }
  // move to a new drink or option. why: size, temp, milk, sugar, shot, extra, or drink
  set(line, why, sweeter = 0) {
    const fill = this.to.n.fill, old = this.to; this.to = look(line, this.take); this.to.n.fill = fill; this.line = line;
    const milk = MILKS[opt(line, 'milk')];
    if (why !== 'drink') this.kick(1);
    if (why === 'shot') this.pour(COFFEE, .85, 24); if (why === 'milk') this.pour(milk, .9, 26);
    if (why === 'extra') { if (this.to.n.a0 > 0 && (old.n.a0 === 0 || rgb(old.c.c0) !== rgb(this.to.c.c0))) this.pour(this.to.c.c0, .8, 15); if (this.to.n.whip > old.n.whip) { this.n.whip = 0; this.v.whip = 9; this.sqV = 5; } }
    if (why === 'temp') { this.n.ice = 0; this.wave += 18; this.crash = iced(line) ? .42 : .12; } if (why === 'size') { this.v.h += (this.to.n.h - this.n.h) * 13; this.v.top += (this.to.n.top - this.n.top) * 13; this.wave += 14; this.crash = .16; }
    if (why === 'sugar') for (let i = 0; i < sweeter; i++) this.cubes.push({ x: 200 + (i - (sweeter - 1) / 2) * 34, y: -30 - i * 46, v: 0, r: i, life: 1 });
    if (why === 'drink') { this.n.fill = 0; this.v.fill = 0; this.n.ice = this.n.a4 = this.n.mint = this.n.slice = this.n.whip = 0; Object.assign(this.c, structuredClone(this.to.c)); [1, 2, 3].forEach((k, i) => this.pour(this.to.c['c' + k], .5, 13, i * .28)); }
  }
  // a shove: lean one way, then the other on the next shove
  kick(p) { this.side = -(this.side || -1); this.tiltV += this.side * 3.1 * p; this.sqV += 3.4 * p; this.wave = Math.min(22, this.wave + 9 * p); }
  // the glass hits the table: squash, ice jumps, the drink leaps out over the rim
  slam(p = 1) { this.sqV += 8.5 * p; this.tiltV += (this.side || 1) * 2.2 * p; this.wave = 24 * p; if (this.to.n.ice) this.v.ice = -4.2 * p; this.burst(30 * p); }
  burst(k) {
    const y = this.surf || 300, cs = [this.c.c1, this.c.c2, this.c.c3, this.c.c4];
    for (let i = 0; i < k; i++) { const a = (Math.random() - .5) * 1.5, v = 520 + Math.random() * 620; this.drops.push({ x: 200 + a * 95, y: y - 6, vx: Math.sin(a) * v * .75, vy: -Math.cos(a) * v, r: 3 + Math.random() ** 2 * 11, end: 530, c: [...cs[i % 4]] }); }
  }
  pour(c, s, w = 12, wait = 0) { this.pours.push({ c, w, t: -wait, s }); }
  level(f) { this.to.n.fill = f; this.wave += 10; if (f > this.n.fill) this.pour(this.to.c.c2, .8); }
  tick(dt) {
    dt = Math.min(dt, .034); this.t += dt;
    for (const k in this.to.n) {
      const bouncy = 'top bot h ice whip slice mint lid straw'.includes(k), K = bouncy ? 150 : k === 'fill' ? 26 : 46, D = bouncy ? 13 : k === 'fill' ? 9 : 13;
      this.v[k] += ((this.to.n[k] - this.n[k]) * K - this.v[k] * D) * dt; this.n[k] += this.v[k] * dt;
    }
    for (const k in this.to.c) this.c[k] = mix(this.c[k], this.to.c[k], 1 - Math.exp(-5 * dt));
    this.wave *= Math.exp(-1.9 * dt);
    this.tiltV += (-this.tilt * 130 - this.tiltV * 6) * dt; this.tilt = Math.max(-.4, Math.min(.4, this.tilt + this.tiltV * dt));
    this.slopeV += ((-Math.tan(this.tilt) * 1.5 - this.slope) * 95 - this.slopeV * 3.2) * dt; this.slope = Math.max(-.5, Math.min(.5, this.slope + this.slopeV * dt));
    this.sqV += (-this.sq * 330 - this.sqV * 11) * dt; this.sq = Math.max(-.2, Math.min(.24, this.sq + this.sqV * dt));
    if (this.crash > 0 && (this.crash -= dt) <= 0) this.slam(.6);
    this.pours = this.pours.filter(p => { p.t += dt; if (p.t > .12 && p.t < p.s) { this.wave = Math.min(20, this.wave + 34 * dt); if (Math.random() < .3 + p.w * .02) this.splash(p.c); if (p.w > 20 && Math.random() < .25) this.splash(p.c, 200, 1.9); } return p.t < p.s + .3; });
    this.cubes = this.cubes.filter(q => {
      const y = this.surf || 300; q.r += dt * (q.y < y ? 5 : .8);
      if (q.y < y) { q.v += 1900 * dt; q.y += q.v * dt; if (q.y >= y) { q.v = 60; this.wave = Math.min(18, this.wave + 7); for (let i = 0; i < 5; i++) this.splash(this.c.c3, q.x); } } else { q.y += q.v * dt; q.v *= Math.exp(-dt); q.life -= dt * 1.1; }
      return q.life > 0;
    });
    this.drops = this.drops.filter(d => { d.vy += 1500 * dt; d.x += d.vx * dt; d.y += d.vy * dt; return d.y < d.end; });
  }
  splash(c, x = 200, k = 1) { const y = this.surf || 300; this.drops.push({ x: x + Math.random() * 20 - 10, y, end: y + 4, vx: Math.random() * 220 - 110, vy: (-200 - Math.random() * 260) * k, r: (2 + Math.random() * 4) * Math.sqrt(k), c: [...c] }); }

  draw() {
    const { g, cv, n, c, t } = this, S = cv.height / 500, wide = (cv.width / S - 400) / 2;   // a wider canvas only gives the drops more room
     g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.scale(S, S); g.translate(wide - 24 * Math.min(1, n.handle) * this.zoom, cv.height / S - 500); if (this.zoom !== 1) { g.translate(200, 482); g.scale(this.zoom, this.zoom); g.translate(-200, -482); }
    if (this.sq || this.tilt) { g.translate(200, 466); g.rotate(this.tilt); g.scale(1 + this.sq * .8, 1 - this.sq); g.translate(-200, -466); }
    const cx = 200, yb = 462, yt = yb - n.h, R = 26, hw = y => (n.bot + (n.top - n.bot) * (yb - y) / n.h) / 2, ry = y => hw(y) * .2;
    const ell = (y, w, r, a = 0, b = Math.PI * 2) => { g.beginPath(); g.ellipse(cx, y, Math.max(0, w), Math.max(0, r), 0, a, b); };
    // body outline between a top line and the base, d = how far inside the glass
    const body = (y0, d, top) => {
      const w0 = hw(y0) - d, wb = hw(yb) - d, y1 = yb - d * 1.7, k = ry(yb) * .8;
      g.beginPath(); top ? top(w0) : g.ellipse(cx, y0, w0, ry(y0) * (w0 / hw(y0)), 0, Math.PI, 0, true);
      g.lineTo(cx + wb, y1 - R); g.quadraticCurveTo(cx + wb - 1, y1 + 2, cx + wb - R, y1 + k * .5); g.quadraticCurveTo(cx, y1 + k * 1.15, cx - wb + R, y1 + k * .5); g.quadraticCurveTo(cx - wb + 1, y1 + 2, cx - wb, y1 - R); g.closePath();
    };
    // shadow
    g.save(); g.translate(cx, yb + 9); g.scale(1, .13); const sh = g.createRadialGradient(0, 0, 10, 0, 0, n.bot * .86); sh.addColorStop(0, 'rgba(60,8,20,.42)'); sh.addColorStop(1, 'rgba(60,8,20,0)'); g.fillStyle = sh; g.beginPath(); g.arc(0, 0, n.bot * .9, 0, 7); g.fill(); g.restore();
    // handle
    if (n.handle > .02) {
      const h = Math.min(1, n.handle), y0 = yt + n.h * .24, y1 = yt + n.h * .72, x0 = cx + hw(y0) - 5, x1 = cx + hw(y1) - 5, o = n.h * .36 * h;
      const p = () => { g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(x0 + o * 1.25, y0 - 8, x1 + o * 1.35, y1 + 6, x1, y1); };
      g.lineCap = 'round'; p(); g.lineWidth = n.h * .085; g.strokeStyle = `rgba(255,255,255,${.62 * h})`; g.stroke(); p(); g.lineWidth = n.h * .035; g.strokeStyle = `rgba(255,255,255,${.75 * h})`; g.stroke();
    }
    // back of the glass
    body(yt, 0); g.fillStyle = 'rgba(255,255,255,.34)'; g.fill(); ell(yt, hw(yt), ry(yt)); g.fillStyle = 'rgba(255,255,255,.3)'; g.fill();
    // liquid
    const am = [n.a0, n.a1, n.a2, n.a3, n.a4].map(x => Math.max(0, x)), sum = am.reduce((a, b) => a + b, 0), fill = Math.max(0, Math.min(1.06, n.fill)), inH = n.h - 14, H = sum * fill * inH;
    const ys = yb - 14 - H; this.surf = ys; const D = 8, w = hw(ys) - D, r = ry(ys) * (w / hw(ys));
    const wob = x => (x - cx) * this.slope + Math.sin(x * .034 + t * 9) * this.wave * .55 + (x - cx) / w * Math.sin(t * 6.2) * this.wave * .8;
    const straw = (a, b) => { if (n.straw < .02) return; const x0 = cx - 14, x1 = cx + 46, y0 = yb - 34, y1 = yt - 74, L = Math.min(1, n.straw); g.save(); g.globalAlpha = L; g.translate(0, (1 - n.straw) * -90); g.beginPath(); g.rect(0, a, 400, b - a); g.clip(); g.lineCap = 'butt'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.lineWidth = 15; g.strokeStyle = this.straw; g.stroke(); g.beginPath(); g.moveTo(x0 - 3, y0); g.lineTo(x1 - 3, y1); g.lineWidth = 4; g.strokeStyle = 'rgba(255,255,255,.45)'; g.stroke(); g.restore(); };
    straw(-200, 480);
    if (H > 3) {
      const front = m => (() => { for (let i = 0; i <= 24; i++) { const a = Math.PI - Math.PI * i / 24, x = cx + Math.cos(a) * w; g.lineTo(x, ys + Math.sin(a) * r * m + wob(x)); } });
      const grad = g.createLinearGradient(0, yb - 8, 0, ys); let acc = 0; const stops = []; const cs = [c.c0, c.c1, c.c2, c.c3, c.c4];
      am.forEach((a, i) => { if (a < .004) return; const f0 = acc / sum, f1 = (acc + a) / sum, hard = i === 4 || i === 0 ? .006 : n.soft / 2, next = (i === 3 ? .006 : i === 0 ? .03 : n.soft / 2), half = (f1 - f0) * .48; stops.push([acc ? f0 + Math.min(hard, half) : 0, cs[i]], [f1 > .999 ? 1 : f1 - Math.min(next, half), cs[i]]); acc += a; });
      stops.forEach(([p, k]) => grad.addColorStop(Math.max(0, Math.min(1, p)), rgb(k)));
      body(ys, D, front(1)); g.fillStyle = grad; g.fill();
      g.save(); body(ys, D, front(1)); g.clip();
      // light through the drink
      const sd = g.createLinearGradient(cx - w, 0, cx + w, 0); sd.addColorStop(0, 'rgba(70,16,4,.26)'); sd.addColorStop(.18, 'rgba(255,255,255,.10)'); sd.addColorStop(.42, 'rgba(255,240,220,.07)'); sd.addColorStop(.8, 'rgba(70,16,4,.03)'); sd.addColorStop(1, 'rgba(70,16,4,.28)'); g.fillStyle = sd; g.fillRect(0, ys - 40, 400, 500);
      if (n.fizz > .05) for (let i = 0; i < 26; i++) { const p = (i * .137 + t * (.1 + i % 4 * .03)) % 1, x = cx + Math.sin(i * 7.7) * w * .85; g.beginPath(); g.arc(x + Math.sin(t * 3 + i) * 3, yb - 20 - p * H, 2 + i % 3, 0, 7); g.fillStyle = `rgba(255,255,255,${.5 * n.fizz})`; g.fill(); }
      if (n.a4 > .1) for (let i = 0; i < 34; i++) { const x = cx + Math.sin(i * 12.99) * w * .93, y = ys + r + (Math.sin(i * 78.2) * .5 + .5) * n.a4 * inH * .8; g.beginPath(); g.arc(x, y, 1.5 + i % 4, 0, 7); g.fillStyle = i % 2 ? 'rgba(255,255,255,.5)' : 'rgba(150,90,50,.16)'; g.fill(); }
      g.restore();
      // surface
      const topC = n.a4 > .012 ? c.c4 : c.c3; g.beginPath(); for (let i = 0; i <= 48; i++) { const a = Math.PI * 2 * i / 48, x = cx + Math.cos(a) * w; g.lineTo(x, ys + Math.sin(a) * r + wob(x)); } g.closePath();
      const sg = g.createLinearGradient(cx - w, ys - r, cx + w, ys + r); sg.addColorStop(0, rgb(mix(topC, WHITE, .12))); sg.addColorStop(1, rgb(mix(topC, WHITE, .4))); g.fillStyle = sg; g.fill(); g.lineWidth = 1.6; g.strokeStyle = rgb(mix(topC, WHITE, .62), .8); g.stroke();
      g.save(); g.clip(); g.translate(cx, ys + wob(cx)); g.scale(1, r / w);
      if (n.art > .02) { // a heart poured on top, seen from the side
        g.save(); g.scale(n.art, n.art); g.rotate(Math.sin(t * .7) * .06); const e = w * .74, dk = mix(c.c2, c.c1, .5);
        g.beginPath(); g.arc(0, 0, w * .93, 0, 7); g.fillStyle = rgb(dk, .8); g.fill();
        g.fillStyle = rgb(mix(c.c4, WHITE, .5)); g.beginPath(); g.moveTo(0, e * .86); g.bezierCurveTo(-e * 1.35, e * .05, -e * .75, -e * .95, 0, -e * .34); g.bezierCurveTo(e * .75, -e * .95, e * 1.35, e * .05, 0, e * .86); g.fill();
        g.strokeStyle = rgb(dk, .75); g.lineWidth = w * .055; for (const q of [.62, .34]) { g.beginPath(); g.moveTo(-e * q, -e * q * .4); g.quadraticCurveTo(0, e * q * 1.25, e * q, -e * q * .4); g.stroke(); }
        g.restore();
      }
      if (n.dust > .02) for (let i = 0; i < 90; i++) { const a = i * 2.4, q = Math.sqrt(i / 90) * w * .82; g.beginPath(); g.arc(Math.cos(a) * q, Math.sin(a) * q, 1.4 + i % 3 * 1.1, 0, 7); g.fillStyle = `rgba(96,42,18,${.7 * n.dust})`; g.fill(); }
      g.restore();
      straw(-200, ys + r * .2 + wob(cx + 30));
    }
    // ice
    if (n.ice > .02) {
      const E = [[-46, 6, .3], [30, 14, -.4], [-8, 48, .7], [48, 66, .2], [-50, 74, -.25], [4, 104, .5]];
      E.forEach(([x, y, a], i) => { const k = Math.min(1, w / 90), py = ys + y * k * Math.max(.5, Math.min(1, H / 200)) + (1 - n.ice) * (-260 - i * 60) + wob(cx + x * k) + Math.sin(t * 1.3 + i) * 2; if (py > yb - 46) return; g.save(); g.globalAlpha = Math.min(1, fill * 1.4); g.translate(cx + x * k, py); g.rotate(a + Math.sin(t * .8 + i * 2) * .06); const z = 44 * k;
        g.beginPath(); g.roundRect(-z / 2, -z / 2, z, z, 10); const ig = g.createLinearGradient(-z / 2, -z / 2, z / 2, z / 2); ig.addColorStop(0, 'rgba(255,255,255,.78)'); ig.addColorStop(.5, 'rgba(255,255,255,.2)'); ig.addColorStop(1, 'rgba(255,255,255,.42)'); g.fillStyle = ig; g.fill(); g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,.7)'; g.stroke(); g.beginPath(); g.moveTo(-z * .28, -z * .1); g.lineTo(-z * .1, -z * .28); g.lineWidth = 3.4; g.lineCap = 'round'; g.strokeStyle = 'rgba(255,255,255,.9)'; g.stroke(); g.restore(); });
    }
    // whipped cream with a syrup thread
    if (n.whip > .02) {
      const k = n.whip, b = [[0, .96, 0], [-22, .74, 0], [-42, .5, 4], [-60, .26, 2]];
      b.forEach(([y, q, x], i) => { const W = w * q * k, yy = ys + y * k * (w / 95) + wob(cx) * .5; const wg = g.createLinearGradient(0, yy - 20, 0, yy + 22); wg.addColorStop(0, '#fffdf8'); wg.addColorStop(1, '#efdcc7'); g.fillStyle = wg; g.beginPath(); const N = 9 - i; for (let j = 0; j < N; j++) { const a = j / N * Math.PI * 2; g.moveTo(cx + x, yy); g.ellipse(cx + x + Math.cos(a) * W * .72, yy + Math.sin(a) * W * .13, W * .33, W * .2 + 6 * k, 0, 0, 7); } g.fill(); });
    }
    if (n.drip > .05) {
      const top = ys - (n.whip > .5 ? 58 * (w / 95) : 0), q = c.c0; g.strokeStyle = rgb(q); g.lineCap = g.lineJoin = 'round'; g.lineWidth = 6 * Math.min(1, n.drip); g.globalAlpha = Math.min(1, n.drip) * Math.min(1, fill);
      g.beginPath(); if (n.whip > .5) for (let i = 0; i <= 26; i++) { const p = i / 26; g.lineTo(cx + Math.sin(p * 17) * w * (.12 + .62 * p), top + p * 64 * (w / 95)); } else for (let i = 0; i <= 60; i++) { const p = i / 30 - 1; g.lineTo(cx + p * w * .78, ys + wob(cx) + Math.sin(i * .62) * r * .62 * Math.sqrt(1 - p * p * .7)); } g.stroke();
      // runs down the inside of the glass
      g.lineWidth = 7; [[-.86, .5], [-.5, .3], [.62, .42], [.88, .22]].forEach(([x, len]) => { const y0 = ys + r * Math.sqrt(1 - x * x) + 3; g.beginPath(); g.moveTo(cx + x * w, y0); g.lineTo(cx + x * (hw(y0 + n.h * len * .6) - D), y0 + n.h * len * .6 * n.drip); g.stroke(); }); g.globalAlpha = 1;
    }
    // sugar
    for (const q of this.cubes) { g.save(); g.globalAlpha = Math.min(1, q.life * 1.4); g.translate(q.x, q.y); g.rotate(q.r); g.fillStyle = '#fff'; g.shadowColor = 'rgba(60,8,20,.35)'; g.shadowBlur = 8; g.beginPath(); g.roundRect(-13, -13, 26, 26, 5); g.fill(); g.shadowBlur = 0; g.fillStyle = 'rgba(207,31,60,.09)'; for (let i = 0; i < 8; i++) g.fillRect(Math.sin(i * 9) * 9, Math.cos(i * 5) * 9, 3, 3); g.restore(); }
    // stream
    for (const p of this.pours) { if (p.t < 0) continue; const y0 = p.t < .12 ? -60 : p.t > p.s ? -60 + (p.t - p.s) / .3 * (ys + 60) : -60, y1 = p.t < .12 ? -60 + p.t / .12 * (ys + 62) : ys + 4; g.beginPath(); for (let i = 0; i <= 12; i++) { const y = y0 + (y1 - y0) * i / 12; g.lineTo(cx - p.w / 2 + Math.sin(y * .05 + t * 22) * 1.8, y); } for (let i = 12; i >= 0; i--) { const y = y0 + (y1 - y0) * i / 12; g.lineTo(cx + p.w / 2 * (.7 + .3 * i / 12) + Math.sin(y * .05 + t * 22 + 1) * 1.8, y); } g.fillStyle = rgb(p.c); g.fill(); }
    for (const d of this.drops) { g.beginPath(); g.arc(d.x, d.y, d.r, 0, 7); g.fillStyle = rgb(d.c); g.fill(); }
    // garnish
    if (n.slice > .02) { const x = cx - hw(yt) + 4, k = n.slice; g.save(); g.translate(x, yt - 2); g.scale(k, k); g.rotate(-.25); const f = (q, s) => { g.beginPath(); g.arc(0, 0, q, 0, 7); g.fillStyle = s; g.fill(); }; f(37, rgb(mix(c.cs, [120, 90, 0], .12))); f(33, '#fffbe8'); for (let i = 0; i < 8; i++) { g.save(); g.rotate(i * Math.PI / 4); g.beginPath(); g.moveTo(0, -4); g.lineTo(9.5, -26); g.quadraticCurveTo(0, -32, -9.5, -26); g.closePath(); g.fillStyle = rgb(c.cs); g.fill(); g.restore(); } g.restore(); }
    if (n.mint > .02) [[-24, -.75, 1], [6, .15, 1.15], [34, .95, .95]].forEach(([x, a, k], i) => { g.save(); g.translate(cx + x * .5 + 2, ys - r * .3 + wob(cx)); g.rotate(a + Math.sin(t * 1.1 + i) * .03); g.scale(k * n.mint, k * n.mint); g.beginPath(); g.moveTo(0, 6); g.bezierCurveTo(-28, -8, -21, -46, 0, -60); g.bezierCurveTo(21, -46, 28, -8, 0, 6); const m = g.createLinearGradient(-18, 0, 18, 0); m.addColorStop(0, '#2f9a45'); m.addColorStop(.5, '#54bf57'); m.addColorStop(.52, '#2d8b3f'); m.addColorStop(1, '#3fa94d'); g.fillStyle = m; g.fill(); g.strokeStyle = 'rgba(220,255,200,.55)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, 4); g.lineTo(0, -52); for (const y of [-10, -24, -38]) { g.moveTo(0, y); g.lineTo(-11, y - 9); g.moveTo(0, y); g.lineTo(11, y - 9); } g.stroke(); g.restore(); });
    // front of the glass
    g.save(); body(yt, 0); g.clip(); const wl = hw(yt), gl = g.createLinearGradient(cx - wl, 0, cx + wl, 0); gl.addColorStop(0, 'rgba(255,255,255,.75)'); gl.addColorStop(.045, 'rgba(255,255,255,.12)'); gl.addColorStop(.955, 'rgba(255,255,255,.1)'); gl.addColorStop(1, 'rgba(255,255,255,.7)'); g.fillStyle = gl; g.fillRect(0, yt - 40, 400, 560); g.restore();
    const hl = (a, b, wd, al) => { const y0 = yt + n.h * .14, y1 = yt + n.h * .8; g.beginPath(); g.moveTo(cx + a * hw(y0), y0); g.lineTo(cx + a * hw(y1), y1); g.lineWidth = wd; g.lineCap = 'round'; const q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, `rgba(255,255,255,${al})`); q.addColorStop(1, 'rgba(255,255,255,.08)'); g.strokeStyle = q; g.stroke(); }; hl(-.76, 0, 11, .72); hl(-.6, 0, 3.5, .5); hl(.82, 0, 4, .5);
    ell(yt, hw(yt), ry(yt)); g.lineWidth = 3.5; g.strokeStyle = 'rgba(255,255,255,.95)'; g.stroke(); body(yt, 0); g.lineWidth = 1.5; g.strokeStyle = 'rgba(90,20,35,.13)'; g.stroke();
    // takeaway: a sticker, and a lid that drops on
    if (n.lid > .02) {
      const y = yt - (1 - n.lid) * 130, W = hw(yt) + 7; g.save(); g.globalAlpha = Math.min(1, n.lid);
      g.fillStyle = 'rgba(255,255,255,.95)'; if (n.straw > .5) { ell(y - 6, W, ry(yt)); g.fill(); g.strokeStyle = 'rgba(90,20,35,.12)'; g.lineWidth = 2; ell(y - 8, W * .78, ry(yt) * .72); g.stroke(); straw(-200, y - 8); g.fillStyle = 'rgba(255,255,255,.95)'; } g.beginPath(); g.roundRect(cx - W, y - 8, W * 2, 22, 10); g.fill(); if (n.straw < .5) { g.beginPath(); g.moveTo(cx - W + 14, y - 7); g.lineTo(cx - W + 24, y - 32); g.quadraticCurveTo(cx, y - 40, cx + W - 24, y - 32); g.lineTo(cx + W - 14, y - 7); g.fill(); g.beginPath(); g.ellipse(cx + W * .5, y - 33, 13, 3, 0, 0, 7); g.fillStyle = '#5a1526'; g.fill(); }
      g.fillStyle = 'rgba(90,20,35,.10)'; g.fillRect(cx - W + 8, y + 8, W * 2 - 16, 3);
      const Y = yt + n.h * .52, q = Math.min(38, n.h * .16); g.beginPath(); g.arc(cx, Y, q, 0, 7); g.fillStyle = '#cf1f3c'; g.fill(); g.fillStyle = '#fff'; [[-.38, .06, .3], [0, -.16, .38], [.38, .06, .3]].forEach(([a, b, z]) => { g.beginPath(); g.arc(cx + a * q, Y + b * q, z * q, 0, 7); g.fill(); }); g.fillRect(cx - .52 * q, Y + .04 * q, 1.04 * q, .32 * q); g.restore();
    }
    // steam
    if (n.steam > .02 && n.lid < .5 && fill > .3) for (let i = 0; i < 36; i++) { const m = i % 3, p = (Math.floor(i / 3) / 12 + m * .03 + t * .13) % 1, x = cx + (m - 1) * hw(yt) * .5 + Math.sin(p * 4.4 + m * 2.1 + t * .5) * (5 + p * 20), y = yt + 6 - p * (105 + m * 22), q = 10 + p * 24, a = Math.sin(p * Math.PI) * .2 * n.steam; g.globalAlpha = Math.max(0, a); g.drawImage(PUFF, x - q, y - q, q * 2, q * 2); }
    g.globalAlpha = 1;
  }
}

// one animation loop for the big cups; it rests while a cup is off screen
const Live = (() => {
  const all = new Set(), calm = matchMedia('(prefers-reduced-motion:reduce)').matches; let last = 0, raf = 0;
  const run = now => { raf = 0; const dt = Math.max(.001, (now - last) / 1000); last = now; const sheet = document.querySelector('dialog[open]');   /* cups behind a sheet rest */ for (const c of all) { if (!c.cv.isConnected) { all.delete(c); continue; } if (c.seen !== false && (!sheet || sheet.contains(c.cv))) { c.tick(dt); c.draw(); } } if ([...all].some(c => c.seen !== false) && !document.hidden) raf = requestAnimationFrame(run); };
  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(run); } };
  const io = new IntersectionObserver(es => { es.forEach(e => { if (e.target.cup) e.target.cup.seen = e.isIntersecting; }); wake(); });
  document.addEventListener('visibilitychange', wake);
  return { add(c) { c.cv.cup = c; if (calm) { const s = c.set.bind(c), l = c.level.bind(c), snap = () => { c.pours = []; c.cubes = []; c.drops = []; c.wave = 0; Object.assign(c.n, c.to.n); Object.assign(c.c, c.to.c); c.draw(); }; c.set = (...a) => { s(...a); snap(); }; c.level = f => { l(f); snap(); }; snap(); return c; } all.add(c); io.observe(c.cv); wake(); return c; } };
})();

/* ---------- sweets, drawn as pictures ---------- */
const SWEET = {
  cheesecake: `<defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="#fff6df"/><stop offset="1" stop-color="#f6dca6"/></linearGradient><linearGradient id="b" x2="0" y2="1"><stop stop-color="#e2375a"/><stop offset="1" stop-color="#a80f35"/></linearGradient></defs><ellipse cx="200" cy="332" rx="168" ry="34" fill="#fff"/><ellipse cx="200" cy="327" rx="140" ry="24" fill="#f3e4e7"/><path d="M62 214L300 158Q336 176 338 206L338 290Q336 306 318 311L78 322Q62 320 62 304Z" fill="url(#a)"/><path d="M62 286L338 268L338 290Q336 306 318 311L78 322Q62 320 62 304Z" fill="#b97538"/><path d="M62 286L338 268L338 276L62 295Z" fill="#d6954f"/><path d="M58 206Q150 152 296 142Q340 156 340 196Q330 206 322 200Q310 196 306 212Q302 236 290 230Q282 222 278 208Q264 200 254 214Q250 254 236 250Q224 244 224 216Q206 206 194 220Q190 238 178 234Q170 228 166 218Q146 212 134 224Q130 262 116 258Q104 252 104 228Q84 222 66 226Q54 220 58 206Z" fill="url(#b)"/><path d="M96 200Q170 164 284 156" stroke="#ff9db0" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/><g><circle cx="206" cy="146" r="28" fill="#5a2a86"/><circle cx="250" cy="136" r="25" fill="#c4143f"/><circle cx="232" cy="112" r="24" fill="#7a3aa8"/><circle cx="198" cy="138" r="7" fill="#b28ad2"/><circle cx="243" cy="128" r="7" fill="#ff8da4"/><circle cx="225" cy="105" r="6" fill="#c8a4e4"/><path d="M262 116Q286 84 310 96Q300 128 262 116Z" fill="#3fa94d"/></g>`,
  brownie: `<defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="#6a3119"/><stop offset="1" stop-color="#3a160a"/></linearGradient></defs><ellipse cx="200" cy="330" rx="168" ry="34" fill="#fff"/><ellipse cx="200" cy="325" rx="140" ry="24" fill="#f0e2de"/><path d="M70 196L190 236L190 330L82 298Q70 292 70 280Z" fill="#30110a"/><path d="M330 188L190 236L190 330L318 292Q330 288 330 276Z" fill="url(#a)"/><path d="M70 196Q74 184 90 180L200 142Q210 140 220 143L320 174Q332 180 330 190L198 236Q190 238 182 236Z" fill="#7d4021"/><path d="M104 190L150 174L178 186L220 160L262 178L296 184M150 214L186 200L214 214L262 196M178 186L186 200" stroke="#a9653b" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g fill="#240b05"><rect x="214" y="250" width="26" height="18" rx="5"/><rect x="262" y="258" width="22" height="17" rx="5"/><rect x="236" y="286" width="24" height="16" rx="5"/><rect x="292" y="224" width="22" height="18" rx="5"/></g><g fill="#e2b27a"><ellipse cx="228" cy="184" rx="15" ry="8" transform="rotate(-20 228 184)"/><ellipse cx="146" cy="198" rx="14" ry="8" transform="rotate(16 146 198)"/><ellipse cx="272" cy="186" rx="12" ry="7"/></g><path d="M176 150Q196 196 178 226Q170 262 182 272Q194 262 196 232Q220 206 230 148" fill="#54210f" opacity=".85"/><path d="M186 164Q198 192 190 214" stroke="#b9764c" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  cookie: `<defs><radialGradient id="a" cx=".4" cy=".32" r=".75"><stop stop-color="#f3bd72"/><stop offset=".7" stop-color="#d88f3f"/><stop offset="1" stop-color="#b06522"/></radialGradient></defs><ellipse cx="200" cy="332" rx="168" ry="34" fill="#fff"/><ellipse cx="200" cy="327" rx="140" ry="24" fill="#f3e4d6"/><path d="M92 300Q70 292 84 274Q74 262 100 254L300 254Q328 262 316 276Q330 292 306 300Q260 322 200 320Q140 322 92 300Z" fill="#a85f20"/><path d="M200 84Q236 74 264 98Q300 108 306 146Q330 176 312 210Q306 252 268 264Q238 292 200 280Q160 292 132 264Q94 254 90 212Q70 178 92 146Q98 108 136 98Q164 74 200 84Z" fill="url(#a)"/><g fill="#4a1d0d"><rect x="138" y="118" width="46" height="34" rx="9" transform="rotate(-18 160 135)"/><rect x="222" y="108" width="40" height="32" rx="9" transform="rotate(22 240 124)"/><rect x="176" y="172" width="52" height="38" rx="10" transform="rotate(8 200 190)"/><rect x="112" y="190" width="38" height="30" rx="8" transform="rotate(30 130 205)"/><rect x="250" y="178" width="42" height="32" rx="9" transform="rotate(-24 270 194)"/><rect x="204" y="234" width="38" height="26" rx="8" transform="rotate(-8 222 247)"/><rect x="152" y="234" width="28" height="22" rx="7"/></g><g stroke="#8a4a2c" stroke-width="5" stroke-linecap="round"><path d="M148 130L168 124M234 116L250 122M188 184L210 187M262 192L276 185"/></g><g fill="#fff" opacity=".85"><circle cx="206" cy="142" r="3.4"/><circle cx="168" cy="164" r="3"/><circle cx="244" cy="158" r="3.4"/><circle cx="124" cy="170" r="3"/><circle cx="238" cy="222" r="3"/><circle cx="170" cy="222" r="3.4"/></g>`,
  croissant: `<defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="#f7bd63"/><stop offset=".55" stop-color="#df8d2e"/><stop offset="1" stop-color="#a9570f"/></linearGradient></defs><ellipse cx="200" cy="332" rx="168" ry="34" fill="#fff"/><ellipse cx="200" cy="327" rx="140" ry="24" fill="#f5e6d2"/><g fill="url(#a)" stroke="#a9570f" stroke-width="3" stroke-linejoin="round"><path d="M96 226Q50 244 48 292Q50 318 74 312Q98 300 124 296Z"/><path d="M304 226Q350 244 352 292Q350 318 326 312Q302 300 276 296Z"/><path d="M134 176Q84 192 78 246Q84 288 116 302Q134 296 160 296Z"/><path d="M266 176Q316 192 322 246Q316 288 284 302Q266 296 240 296Z"/><path d="M160 152Q128 172 126 232Q132 280 156 304Q200 312 244 304Q268 280 274 232Q272 172 240 152Q200 138 160 152Z"/></g><g fill="none" stroke="#ffe0a3" stroke-width="7" stroke-linecap="round" opacity=".9"><path d="M168 172Q150 200 154 246M200 164Q194 206 200 256M232 172Q250 200 246 246M112 212Q100 232 104 258M288 212Q300 232 296 258"/></g><g fill="none" stroke="#a9570f" stroke-width="3" stroke-linecap="round" opacity=".55"><path d="M184 168Q170 210 178 286M216 168Q230 210 222 286"/></g>`,
};
const sweetURL = id => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="20 60 360 330">${SWEET[id]}</svg>`);
// a still picture of a line, kept so lists never draw the same drink twice
const pics = new Map();
function pic(l, take = false, w = 320, straw) {
  if (byId[l.i].food) return sweetURL(l.i);
  const key = [l.i, JSON.stringify(l.o), take, w, straw].join(); if (pics.has(key)) return pics.get(key);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = w * 1.25; const c = new Cup(cv, l, { take, straw, zoom: l.i === 'espresso' || l.i === 'turkish' ? 1.45 : take ? 1.12 : iced(l) ? 1.16 : 1.2 }); c.t = 1.4; c.draw();
  const u = cv.toDataURL('image/webp', .9); pics.set(key, u); return u;
}
