/* الباقة: كل وردة صورة من 17 زاوية، بنرتبهم على قبة وبنرسمهم من البعيد للقريب */
const BIG = 2700, LIM = 2.55, UP = 1.16, FD = Object.fromEntries(FLOWERS.map(f => [f.id, f]));
const pics = {}, pic = n => pics[n] ||= new Promise((ok, no) => { const m = new Image(); m.onload = () => { pics[n].m = m; ok(m); }; m.onerror = () => { delete pics[n]; no(new Error(n)); }; m.src = `img/${n}.webp${VER}`; });
function toStage(x, y, z) { const M = GEO.M, r = M.map(a => a[0] * x + a[1] * y + a[2] * z + a[3]), d = GEO.CZ - r[2]; return [BIG / 2 + r[0] / d * GEO.K, BIG / 2 - (r[1] - GEO.CY) / d * GEO.K, r[2], GEO.dref / d]; }
let uid = 1;
class Bouquet {
  constructor() { this.items = []; this.euc = 0; this.wrap = 'blush'; this.gifts = []; }
  get load() { return JSON.stringify([this.counts(), this.wrap, this.gifts]); }
  counts() { const c = {}; for (const i of this.items) c[i.k] = (c[i.k] || 0) + 1; if (this.euc) c.euc = this.euc; return c; }
  stems() { return this.items.length + this.euc; }
  radius() { const a = this.items.reduce((s, i) => s + i.d * i.d, 0); return Math.max(.72, Math.min(LIM, .5 * Math.sqrt(a) + .05)); }
  settle(n = 260) {
    const I = this.items, R = this.R = this.radius(), L = I.length;
    for (let s = 0; s < n; s++) {
      for (let a = 0; a < L; a++) for (let b = a + 1; b < L; b++) { const A = I[a], B = I[b]; let dx = A.x - B.x, dy = A.y - B.y, q = Math.hypot(dx, dy); if (q < 1e-3) { dx = .01 * (a % 3 - 1) + .004; dy = .011; q = .015; } const o = (A.d + B.d) * .42 - q; if (o > 0) { const m = o / q * .25; A.x += dx * m; A.y += dy * m; B.x -= dx * m; B.y -= dy * m; } }
      for (const A of I) { A.x *= .992; A.y *= .992; const q = Math.hypot(A.x, A.y), k = q - (R - A.d * .4); if (k > 0) { A.x -= A.x / q * k * .5; A.y -= A.y / q * k * .5; } }
    }
    for (const A of I) { const q = Math.min(1, Math.hypot(A.x, A.y) / R), z = 2.25 + (LIM - R) * .42 + R * .8 * Math.sqrt(Math.max(0, 1 - (q * .93) ** 2)); A.z = z + (A.k === 'gyp' ? .22 : 0); const f = LIM / R * .82, nx = A.x * (R < LIM ? f : 1), ny = A.y * (R < LIM ? f : 1); let bd = 9e9; GEO.dir.forEach((v, i) => { const e = (v[0] - nx) ** 2 + (v[1] - ny) ** 2 + (i === A.o ? -.12 : 0); if (e < bd) { bd = e; A.no = i; } }); }
  }
  add(k, from) { const s = this.items.length, a = s * 2.4, r = s ? .35 * this.radius() : 0, it = { id: uid++, k, d: GEO.d[k] * UP, x: r * Math.cos(a), y: r * Math.sin(a) - .1, fly: from ? 0 : 1, from }; this.items.push(it); this.settle(); it.cx = it.x; it.cy = it.y; it.cz = it.z; it.o = it.no; return it; }
  remove(k) { for (let i = this.items.length - 1; i >= 0; i--) if (this.items[i].k === k) return this.drop(this.items[i]); }
  drop(it) { this.items = this.items.filter(x => x !== it); this.settle(); return it; }
  set(f, wrap) { this.items = []; this.euc = f.euc || 0; if (wrap) this.wrap = wrap; const L = []; const e = Object.entries(f).filter(([k]) => k !== 'euc').map(([k, n]) => ({ k, n, t: n })); const tot = e.reduce((s, a) => s + a.n, 0); for (let i = 0; i < tot; i++) { const b = e.reduce((m, a) => a.n / a.t > m.n / m.t || (a.n / a.t === m.n / m.t && a.t > m.t) ? a : m); b.n--; L.push(b.k); }
    L.forEach((k, i) => { const a = i * 2.4, r = LIM * .8 * Math.sqrt((i + .3) / tot); this.items.push({ id: uid++, k, d: GEO.d[k] * UP, x: r * Math.cos(a), y: r * Math.sin(a), fly: 1 }); }); this.settle(420); for (const A of this.items) { A.cx = A.x; A.cy = A.y; A.cz = A.z; A.o = A.no; } }
  need() { return [`wrap_${this.wrap}_b`, `wrap_${this.wrap}_f`, 'shadow', 'euc', ...new Set(this.items.map(i => 'h_' + i.k)), ...this.gifts.map(g => 'gift_' + g)]; }
}
const EUC_ORDER = [2, 12, 5, 9, 0, 7, 3, 11, 6, 13, 1, 8, 4, 10];
const blob = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 14, 64, 64, 64); r.addColorStop(0, 'rgba(24,2,8,.5)'); r.addColorStop(.6, 'rgba(24,2,8,.24)'); r.addColorStop(1, 'rgba(24,2,8,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return c; })();
const ease = t => 1 - (1 - t) ** 3;
function drawHead(g, it, x, y, s) { s *= UP; const m = pics['h_' + it.k]?.m; if (!m) return; const C = GEO.cell; g.drawImage(m, it.o % 6 * C, (it.o / 6 | 0) * C, C, C, x - C * s / 2, y - C * s / 2, C * s, C * s); }
/* يرسم الباقة كاملة بإحداثيات المشهد (2700×2700) */
function paint(g, b, opt = {}) {
  const im = n => pics[n]?.m, W = GEO.wrap;
  const sh = im('shadow'); if (sh) g.drawImage(sh, ...W);
  for (const k of b.gifts) { const m = im('gift_' + k), r = GEO.gift[k]; if (m) g.drawImage(m, r.x - r.pad, r.y - r.pad, r.w + 2 * r.pad, r.h + 2 * r.pad); }
  const back = im(`wrap_${b.wrap}_b`) || b.lastBack, front = im(`wrap_${b.wrap}_f`) || b.lastFront; b.lastBack = back; b.lastFront = front; if (back) g.drawImage(back, ...W);
  const e = im('euc'), sprigs = EUC_ORDER.slice(0, b.euc * 2), sprig = i => { const r = GEO.euc[i]; g.drawImage(e, r.sx, r.sy, r.w, r.h, r.x, r.y, r.w, r.h); };
  if (e) sprigs.filter(i => GEO.euc[i].back).forEach(sprig);
  const L = b.items.map(it => { const [x, y, z, s] = toStage(it.cx, it.cy, it.cz); return { it, x, y, z, s }; }).sort((p, q) => p.z - q.z);
  g.lineCap = 'round';
  for (const { it } of L) { if (it.fly < .8) continue; const n = GEO.norm(it.cx, it.cy), A = toStage(it.cx - n[0] * it.d * .36, it.cy - n[1] * it.d * .36, it.cz - n[2] * it.d * .36), B = toStage(it.cx * .6, it.cy * .6, 2), C = toStage(it.cx * .12, it.cy * .12, .3); for (const [w, c, o] of [[8.5, '#1c2b13', 0], [6.2, '#4d6a34', -.4], [2, '#8aa95d', -1.5]]) { g.lineWidth = w * (it.k === 'gyp' ? .5 : 1); g.strokeStyle = c; g.beginPath(); g.moveTo(A[0] + o, A[1]); g.quadraticCurveTo(B[0] + o, B[1], C[0] + o, C[1]); g.stroke(); } }
  for (const p of L) { if (p.it.fly < .8) continue; const r = p.it.d * 68; if (p.it.k !== 'gyp') g.drawImage(blob, p.x - r + 8, p.y - r + 16, 2 * r, 2 * r); const k = p.it.fly < 1 ? 1 + .1 * Math.sin((p.it.fly - .8) / .2 * Math.PI) : 1; drawHead(g, p.it, p.x, p.y, p.s * k); }
  if (e) sprigs.filter(i => !GEO.euc[i].back).forEach(sprig);
  if (front) g.drawImage(front, ...W);
  for (const p of L) if (p.it.fly < .8) { const t = ease(p.it.fly / .8), [fx, fy] = p.it.from, x = fx + (p.x - fx) * t, y = fy + (p.y - fy) * t - Math.sin(t * Math.PI) * 170; const r = p.it.d * 78; g.globalAlpha = .5; g.drawImage(blob, x - r + 40, y - r + 60, 2 * r, 2 * r); g.globalAlpha = 1; drawHead(g, p.it, x, y, p.s * (1 + .35 * Math.sin(t * Math.PI))); }
  if (opt.leave) for (const q of opt.leave) { g.globalAlpha = Math.max(0, 1 - q.t); drawHead(g, q.it, q.x + q.t * 90, q.y - q.t * 210, q.s * (1 + q.t * .2)); g.globalAlpha = 1; }
  return L;
}
class Stage {
  constructor(cv, b) { this.cv = cv; this.g = cv.getContext('2d'); this.b = b; this.leave = []; this.v = null; this.rect = { x: 0, y: 0, w: 100, h: 100 }; new ResizeObserver(() => this.size()).observe(cv); this.size(); pic('table').then(() => this.kick()); }
  size() { const r = this.cv.getBoundingClientRect(), d = Math.min(2.5, devicePixelRatio || 1); this.w = r.width; this.h = r.height; if (!r.width) return; this.cv.width = r.width * d; this.cv.height = r.height * d; this.dpr = d; this.fit(this.rect, true); }
  /* الباقة بتنحط بهالمستطيل من الشاشة */
  fit(r, now) { this.rect = r; const G = this.b.gifts.length, box = [840, 550, 1950, this.card ? (G ? 2290 : 1950) : G ? 1990 : 1650], s = Math.min(r.w / (box[2] - box[0]), r.h / (box[3] - box[1])); this.to = { s, x: r.x + r.w / 2 - (box[0] + box[2]) / 2 * s, y: r.y + r.h / 2 - (box[1] + box[3]) / 2 * s }; if (now || !this.v || calm) this.v = { ...this.to }; this.kick(); }
  toScene(x, y) { return [(x - this.v.x) / this.v.s, (y - this.v.y) / this.v.s]; }
  ready() { return Promise.allSettled(this.b.need().map(pic)).then(() => this.kick()); }
  kick() { if (!this.raf) { this.t = performance.now(); this.raf = requestAnimationFrame(t => this.tick(t)); } }
  tick(t) { const dt = Math.min(.05, (t - this.t) / 1000); this.t = t; let busy = false; const k = calm ? 1 : 1 - Math.exp(-dt * 9);
    for (const i of this.b.items) { for (const [c, p] of [['cx', 'x'], ['cy', 'y'], ['cz', 'z']]) { const d = i[p] - i[c]; if (Math.abs(d) > .002) { i[c] += d * k; busy = true; } else i[c] = i[p]; } if (i.no !== i.o && Math.abs(i.x - i.cx) + Math.abs(i.y - i.cy) < .12) i.o = i.no; if (i.fly < 1) { const was = i.fly; i.fly = calm ? 1 : Math.min(1, i.fly + dt / .62); if (was < .8 && i.fly >= .8) this.onland?.(i); busy = true; } }
    for (const q of this.leave) q.t += calm ? 1 : dt / .4; this.leave = this.leave.filter(q => q.t < 1); if (this.leave.length) busy = true;
    for (const p of ['s', 'x', 'y']) { const d = this.to[p] - this.v[p]; if (Math.abs(d) > (p === 's' ? 1e-4 : .3)) { this.v[p] += d * k; busy = true; } else this.v[p] = this.to[p]; }
    this.draw(); this.raf = 0; if (busy) { this.raf = requestAnimationFrame(t => this.tick(t)); } }
  draw() { const { g, dpr, v } = this, T = pics.table?.m; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.imageSmoothingQuality = 'high'; g.fillStyle = '#54141f'; g.fillRect(0, 0, this.w, this.h); if (T) { const k = Math.max(this.w, this.h) / T.width * 1.02; g.drawImage(T, (this.w - T.width * k) / 2, (this.h - T.height * k) / 2, T.width * k, T.height * k); } g.setTransform(dpr * v.s, 0, 0, dpr * v.s, dpr * v.x, dpr * v.y); this.L = paint(g, this.b, { leave: this.leave }); }
  hit(x, y) { const [sx, sy] = this.toScene(x, y); return [...(this.L || [])].reverse().find(p => Math.hypot(p.x - sx, p.y - sy) < p.it.d * 52)?.it; }
  bye(it) { const p = this.L?.find(q => q.it === it); if (p) this.leave.push({ it, x: p.x, y: p.y, s: p.s, t: 0 }); this.kick(); }
  /* صورة جاهزة للمشاركة */
  async shot(w = 1080, h = 1350) { await this.ready(); const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), T = pics.table?.m; g.imageSmoothingQuality = 'high'; if (T) { const k = Math.max(w, h) / T.width; g.drawImage(T, (w - T.width * k) / 2, (h - T.height * k) / 2, T.width * k, T.height * k); } const y1 = this.b.gifts.length ? 1990 : 1650, s = Math.min(w / 1230, h / (y1 - 430)); g.setTransform(s, 0, 0, s, w / 2 - 1395 * s, h / 2 - (550 + y1) / 2 * s); paint(g, this.b); return c; }
}
