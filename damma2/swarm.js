/* الكلام مكتوب بالورد: كل وردة إلها مكان بالحرف، وبتتحرك لحالها */
const FRONT = [0, 4, 5, 6, 13, 14, 15];
const mini = {}; /* نسخ صغيرة من كل وردة عشان الرسم يضل سريع */
function miniOf(k, px) { const m = pics['h_' + k]?.m; if (!m) return null; const s = Math.min(264, Math.ceil(px / 16) * 16), key = k + s; if (mini[key]?.src === m) return mini[key]; const c = document.createElement('canvas'); c.width = s * FRONT.length; c.height = s; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; FRONT.forEach((o, i) => g.drawImage(m, o % 6 * 264, (o / 6 | 0) * 264, 264, 264, i * s, 0, s, s)); c.src = m; c.s = s; return mini[key] = c; }
const FILL = { gerb: 1.3, cosmos: 1.25, mum: 1.3, tulip: 1.25, tulipp: 1.25, tulipy: 1.25, peony: .84, peonyw: .84, lily: .95, orchid: 1 };
const rnd = s => { let a = s | 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
function letterSpots(text, w, h, lim = 340) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }), ar = /[\u0600-\u06ff]/.test(text); g.direction = ar ? 'rtl' : 'ltr';
  let fs = h * .9; const F = () => g.font = `${ar ? 600 : 500} ${fs}px Marhey, sans-serif`; if (!ar) g.letterSpacing = Math.round(w * .03) + 'px'; F(); let m = g.measureText(text); const W = () => m.actualBoundingBoxLeft + m.actualBoundingBoxRight, H = () => m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
  fs *= Math.min(w * .93 / W(), h * .9 / H()); F(); g.textAlign = 'left'; m = g.measureText(text);
  g.fillText(text, (w - W()) / 2 + m.actualBoundingBoxLeft, (h - H()) / 2 + m.actualBoundingBoxAscent);
  const px = g.getImageData(0, 0, w, h).data, on = (x, y) => x >= 0 && y >= 0 && x < w && y < h && px[((y | 0) * w + (x | 0)) * 4 + 3] > 120;
  const st = fs * (ar ? .125 : .112); let D = st * .92; const P = []; const R = rnd(text.length * 77 + 5), q = Math.max(2, st * .12);
  /* قديش النقطة بنص الخط */
  for (let y = 0; y < h; y += q) for (let x = 0; x < w; x += q) if (on(x, y)) { let d = 0; for (let r = 1; r <= 4; r++) { let ok = 1; for (let a = 0; a < 8; a++) if (!on(x + Math.cos(a * .785) * r * st * .14, y + Math.sin(a * .785) * r * st * .14)) { ok = 0; break; } if (!ok) break; d = r; } P.push([x, y, d + R() * .7]); }
  P.sort((a, b) => b[2] - a[2]); let S = []; for (let gap = D * .51; ; gap *= 1.12) { S = []; for (const p of P) if (S.every(s => (s[0] - p[0]) ** 2 + (s[1] - p[1]) ** 2 > gap * gap)) S.push(p); if (S.length <= lim) break; }
  return { D, S, c };
}
class Swarm {
  constructor(cv) { this.cv = cv; this.g = cv.getContext('2d'); this.P = []; this.box = { x: 0, y: 0, w: 10, h: 10 }; cv.style.pointerEvents = 'none'; this.size(); }
  size() { const r = this.cv.getBoundingClientRect(); this.d = Math.min(2, devicePixelRatio || 1); this.w = r.width; this.h = r.height; this.cv.width = r.width * this.d; this.cv.height = r.height * this.d; this.kick(); }
  /* kinds: [[id, وزن]...] */
  say(text, kinds, box, o = {}) { this.text = text; this.kinds = kinds; this.box = box; const { D, S, c } = letterSpots(text, Math.round(box.w), Math.round(box.h)); this.D = D; this.ink = c; this.ia = 0; const R = rnd(S.length + 3), bag = kinds.flatMap(([k, n]) => Array(n).fill(k)); S.sort((a, b) => a[1] - b[1]);
    const old = this.P.filter(p => !p.bye), N = S.map((s, i) => ({ tx: box.x + s[0], ty: box.y + s[1], k: bag[R() * bag.length | 0], o: R() * 7 | 0, z: .9 + R() * .22 }));
    old.sort((a, b) => a.x - b.x); const T = N.slice().sort((a, b) => a.tx - b.tx);
    T.forEach((n, i) => { const p = old[Math.floor(i * old.length / T.length)]; if (p && !p.used) { p.used = 1; Object.assign(n, { x: p.x, y: p.y, vx: p.vx + (R() - .5) * 300, vy: p.vy - 200 * R(), s: p.s, sp: p.k === n.k ? 0 : 1 }); } else Object.assign(n, o.from === 'rain' ? { x: box.x + R() * box.w, y: box.y + box.h * 1.1 + 260 + R() * 340, vx: (R() - .5) * 500, vy: -900 - R() * 500, s: .5 } : { x: n.tx + (R() - .5) * 40, y: n.ty + 26, vx: 0, vy: -60, s: 0 }); n.wait = o.from === 'rain' ? i / T.length * .7 + R() * .25 : R() * .12; n.ts = 1; });
    for (const p of old) if (!p.used) { p.bye = 1; p.ts = 0; p.vy -= 200; }
    this.P = [...this.P.filter(p => p.bye), ...N]; if (calm) this.P = N.map(n => Object.assign(n, { x: n.tx, y: n.ty, s: 1, wait: 0 })); Promise.all(kinds.map(k => pic('h_' + k[0]))).then(() => this.kick()); this.kick(); }
  clear() { for (const p of this.P) { p.bye = 1; p.ts = 0; } this.kick(); }
  /* الباقي بيروح عالباقة */
  gather(x, y) { for (const p of this.P) { p.tx = x + (Math.random() - .5) * 90; p.ty = y + (Math.random() - .5) * 60; p.wait = Math.random() * .25; p.ts = 0; p.slow = 1; p.bye = 1; } this.kick(); }
  push(x, y) { let hit = 0; const r = this.D * 2.3; for (const p of this.P) { const dx = p.x - x, dy = p.y - y, q = Math.hypot(dx, dy) || 1; if (q < r) { const f = (1 - q / r) * 620; p.vx += dx / q * f; p.vy += dy / q * f; hit = 1; } } if (hit) this.kick(); return hit; }
  kick() { if (!this.raf) { this.t = performance.now(); this.raf = requestAnimationFrame(t => this.tick(t)); } }
  tick(t) { const dt = Math.min(.033, (t - this.t) / 1000); this.t = t; let busy = 0;
    for (const p of this.P) { if (p.wait > 0) { p.wait -= dt; busy = 1; continue; } const K = p.slow ? 40 : 110, C = p.slow ? 9 : 13; p.vx += ((p.tx - p.x) * K - p.vx * C) * dt; p.vy += ((p.ty - p.y) * K - p.vy * C) * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.s += (p.ts - p.s) * (1 - Math.exp(-dt * (p.slow ? 3.2 : 11))); if (Math.abs(p.vx) + Math.abs(p.vy) > 2 || Math.abs(p.ts - p.s) > .01) busy = 1; }
    this.P = this.P.filter(p => !(p.bye && p.s < .03)); const live = this.P.some(p => !p.bye && p.s > .7), ia = live ? 1 : 0; this.ia += (ia - this.ia) * (1 - Math.exp(-dt * 7)); if (Math.abs(ia - this.ia) > .02) busy = 1; else this.ia = ia; this.draw(); this.raf = 0; if (busy) this.raf = requestAnimationFrame(t => this.tick(t)); }
  draw() { const { g, d, D } = this; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, this.w, this.h); if (!this.P.length) return; if (this.ink && this.ia > .01) { const c = this.ink, o = this.O ||= document.createElement('canvas'); if (this.Oc !== c || this.Os !== this.shade) { this.Oc = c; this.Os = this.shade; o.width = c.width; o.height = c.height; const y = o.getContext('2d'); y.drawImage(c, 0, 0); y.globalCompositeOperation = 'source-in'; y.fillStyle = this.shade || 'rgba(42,8,69,.42)'; y.fillRect(0, 0, o.width, o.height); } g.globalAlpha = this.ia; g.drawImage(o, this.box.x + D * .16, this.box.y + D * .2); g.globalAlpha = 1; } g.fillStyle = this.shade || 'rgba(42,8,69,.3)'; g.beginPath(); for (const p of this.P) if (p.wait <= 0 && !p.slow) { const x = p.x + D * .2, y = p.y + D * .24, r = D * .42 * p.s; g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } g.fill();
    for (const p of this.P) { if (p.wait > 0) continue; const s = D * 1.66 * (FILL[p.k] || 1) * p.z * p.s, m = miniOf(p.k, D * 1.66 * 1.35 * d); if (m) g.drawImage(m, p.o * m.s, 0, m.s, m.s, p.x - s / 2, p.y - s / 2, s, s); } }
}
