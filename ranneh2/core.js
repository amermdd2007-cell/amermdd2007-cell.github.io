const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, wait = ms => new Promise(r => setTimeout(r, calm ? Math.min(ms, 60) : ms));
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), rnd = (a, b) => a + Math.random() * (b - a), five = n => Math.round(n / 5) * 5;
const mem = {}, store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return mem[k] ?? null; } }, set(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } } };
const I = { back: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>', on: '<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>', off: '<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3.500 20.500l1.300-4.400A8.600 8.600 0 1 1 8 19.300z"/><path d="M8.600 8.400c-.4 3.600 3.400 7.300 7 7l.6-1.900-2.200-1-1 .9c-1.200-.5-2-1.400-2.500-2.500l.9-1-.9-2.100z" fill="currentColor" stroke="none"/></svg>',
  logo: '<svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="3.200" stroke-linecap="round"><path d="M1.800 12v2"/><path d="M6.800 10v6"/><path d="M13 7.500v11"/><path d="M19.200 10v6"/><path d="M24.200 12v2"/></svg>', lr: '<svg viewBox="0 0 28 20"><path d="M9 4l-6 6 6 6M19 4l6 6-6 6"/></svg>' };

/* ---------- the shop's catalogue: built-in phones + the ones the owner adds ---------- */
let CAT = [], CUT = [], EXTRA = [], GONE = new Set();
const cutsDefault = () => ASK.map(a => a.opts.map(o => o.cut ?? 0));
// what the owner changed is kept in this browser; phones added to data.js later still show up
function loadCat() {
  const s = store.get('ranneh3:cat'); CUT = s?.cuts?.length === ASK.length ? s.cuts : cutsDefault(); EXTRA = s?.plus || [...PLUS]; GONE = new Set(s?.gone || []);
  CAT = s?.list ? s.list.map(d => ({ ...DEVICES.find(x => x.id === d.id), ...d })).filter(d => d.name) : [];
  DEVICES.forEach(d => { if (!CAT.some(x => x.id === d.id) && !GONE.has(d.id)) CAT.push({ ...d }); });
}
const saveCat = () => store.set('ranneh3:cat', { list: CAT, cuts: CUT, plus: EXTRA, gone: [...GONE] });
loadCat();
const dv = id => CAT.find(d => d.id === id) || DEVICES.find(d => d.id === id) || { id, name: id, br: 'o', cond: 'used', price: 0, tint: '#566778', base: 'i12' };
const buys = () => CAT.filter(d => !d.hide && d.buy > 0), sells = () => CAT.filter(d => !d.hide && d.price > 0);
const diff = (id, i, k) => ASK[i].opts[k].add ?? -five(dv(id).buy * CUT[i][k]);
const worth = (id, ans) => Math.max(10, ans.reduce((v, k, i) => k == null ? v : v + diff(id, i, k), dv(id).buy || 0));
// light or dark writing on a colour
const inkOn = c => { const n = parseInt(c.slice(1), 16), f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }, l = .2126 * f(n >> 16) + .7152 * f(n >> 8 & 255) + .0722 * f(n & 255); return 1.05 / (l + .05) > (l + .05) / .071 ? '#ffffff' : '#101216'; };

/* ---------- sound, made on the spot ---------- */
let AC, sound = store.get('ranneh3:sound') !== false;
const ac = () => { if (!sound) return null; try { AC ||= new (window.AudioContext || webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC; } catch { return null; } };
function noise(dur, type, f0, f1, vol, at = 0, q = .8) { const a = ac(); if (!a) return; const n = a.sampleRate * dur | 0, b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2; const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(), t = a.currentTime + at; s.buffer = b; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.value = vol; s.connect(f).connect(g).connect(a.destination); s.start(t); }
function tone(f0, f1, dur, vol, at = 0, type = 'sine') { const a = ac(); if (!a) return; const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + at; o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(.012, dur / 4)); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur); }
// a soft breath for turning and switching phones: fades in and out, no hiss, no click
function glide(vol = 1, dur = .42) { const a = ac(); if (!a) return; const t = a.currentTime, n = a.sampleRate * dur | 0, b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(), o = a.createOscillator(), h = a.createGain(); s.buffer = b; f.type = 'lowpass'; f.Q.value = .3; f.frequency.setValueAtTime(260, t); f.frequency.linearRampToValueAtTime(620, t + dur * .5); f.frequency.linearRampToValueAtTime(240, t + dur);
  const curve = (p, v) => { p.setValueAtTime(0, t); p.linearRampToValueAtTime(v, t + dur * .4); p.linearRampToValueAtTime(0, t + dur); }; curve(g.gain, .11 * vol); curve(h.gain, .022 * vol); o.type = 'sine'; o.frequency.setValueAtTime(330, t); o.frequency.linearRampToValueAtTime(392, t + dur); s.connect(f).connect(g).connect(a.destination); o.connect(h).connect(a.destination); s.start(t); o.start(t); o.stop(t + dur); }
const SND = {
  ring(n = 3) { for (let i = 0; i < n; i++) { const a = i * .2; tone(659, 659, .16, .045, a); tone(880, 880, .18, .04, a + .08); } }, tick(i = 0) { tone(520 + i * 30, 560 + i * 30, .07, .035); noise(.03, 'lowpass', 1400, 500, .05); },
  crack() { noise(.09, 'highpass', 2500, 5000, .9); tone(150, 45, .18, .6); for (let i = 0; i < 14; i++) { const f = rnd(2600, 7800); tone(f, f * .96, rnd(.05, .22), rnd(.02, .07), .03 + Math.random() ** 2 * .6); } noise(.5, 'highpass', 5200, 8000, .16, .05); },
  scratch() { for (let i = 0; i < 4; i++) noise(.09, 'bandpass', rnd(3000, 4200), rnd(5000, 7000), .35, i * .1, 3); }, thud() { tone(120, 38, .28, .8); noise(.06, 'lowpass', 900, 200, .5); },
  tap() { tone(620, 520, .06, .05); }, whoosh() { glide(); }, sweep() { glide(1.3, 1.1); }, good() { [660, 880, 1320].forEach((f, i) => tone(f, f, .45, .06, i * .09)); }, drain() { tone(420, 110, .7, .14, 0, 'triangle'); }, pops() { for (let i = 0; i < 9; i++) tone(500 + i * 60, 620 + i * 60, .05, .06, i * .05); },
};

/* ---------- rolling price ---------- */
class Odo {
  constructor(el, v = 0) { this.el = el; el.className = 'odo'; el.setAttribute('role', 'img'); el.innerHTML = Array(4).fill(`<i class="z">${'0123456789'.split('').map(d => `<u>${d}</u>`).join('')}</i>`).join(''); this.v = v; this.draw(v); }
  draw(v) { const s = String(v).padStart(4, ' '); this.el.setAttribute('aria-label', v); [...this.el.children].forEach((c, i) => { const z = s[i] === ' '; c.classList.toggle('z', z); c.style.transform = `translateY(${z ? 0 : -s[i]}em)`; c.style.transitionDelay = i * 45 + 'ms'; }); }
  set(v) { v = Math.max(0, Math.round(v)); if (v === this.v) return; const c = v < this.v ? 'down' : 'up'; this.el.classList.remove('down', 'up'); void this.el.offsetWidth; this.el.classList.add(c); this.v = v; this.draw(v); }
}

/* ---------- a phone that really turns: 48 pictures around it, sharp ones for front and back ---------- */
const N = 48, frames = {}, SCREEN = { i12: [-3.297, 3.292, 7.084, -7.077], i13: [-3.289, 3.287, 7.065, -7.064], s21: [-3.281, 3.239, 7.179, -7.18], i14: [-3.25, 3.25, 7.023, -7.023], s22: [-3.3, 3.27, 7.095, -7], i3: [-3.234, 3.247, 7.015, -6.999], i11: [-3.221, 3.221, 6.967, -6.967], s20: [-3.361, 3.293, 7.19, -7.19], f4: [-2.98, 2.936, 7.089, -7.122], p6: [-3.268, 3.222, 7.103, -6.998], i18: [-3.273, 3.273, 7.106, -7.106], i17: [-3.381, 3.382, 7.245, -7.245], air: [-3.378, 3.381, 7.157, -7.157], i16: [-3.27, 3.27, 7.08, -7.08], s25: [-3.32, 3.28, 7.134, -7.138] };
const LAYER = 'i13';   // cracks and scratches borrowed by phones the owner added with photos
const src = (id, n) => { const d = dv(id); if (d.base) id = d.base; else if (d.pf) { if (/^[fm]$/.test(n)) return d.pf; if (/^[bn]$/.test(n)) return d.pb; id = LAYER; } return `img/${id}_${n}.webp`; };
const scr = id => { const d = dv(id); if (d.base) return SCREEN[d.base]; if (d.pf) { const w = d.pw * 4.5 - .24; return [-w, w, 7.06, -7.06]; } return SCREEN[id]; };
const used = [];   // only three phones stay in memory, older ones are loaded again when needed
function preload(id) { used.splice(0, used.length, ...used.filter(x => x !== id), id); while (used.length > 3) delete frames[used.shift()]; return frames[id] ||= (() => { const L = Array(N); L.done = Promise.all([0, 1, 2, 3].map(q => new Promise(ok => { const m = new Image(); m.onload = () => { for (let c = 0; c < 12; c++) L[q * 12 + c] = { m, x: c % 4 * 450, y: (c / 4 | 0) * 800 }; ok(); }; m.onerror = ok; m.src = src(id, 't' + q); }))); return L; })(); }
class Dev {
  constructor(host, id, old) {
    this.id = id; this.a = 0; const dd = dv(id); this.photo = !!dd.pf && !dd.base; if (this.photo) { this.F = Array(N); this.F.done = Promise.resolve(); } else this.F = preload(dd.base || id); const el = this.el = document.createElement('div'); el.className = 'dev rf'; const S = scr(id), k = 40 / 39.55;
    el.style.cssText = `--sx:${50 + S[0] / 9 * 100 * k}%;--sy:${50 - S[2] / 16 * 100 * k}%;--sw:${(S[1] - S[0]) / 9 * 100 * k}%;--sh:${(S[2] - S[3]) / 16 * 100 * k}%;--ix:76%;--iy:20%`;
    el.innerHTML = `<canvas class="sp3" width="450" height="800"></canvas><img class="f" src="${src(id, 'f')}" alt="${esc(dd.name)}"><img class="b" src="${src(id, 'b')}" alt="">` + (old ? `<div class="pl front"><div class="ui u-bat"><i></i><b></b><small></small></div><div class="ui u-sto"></div><img class="s1" src="${src(id, 's1')}" alt=""><img class="ck" src="${src(id, 'ck')}" alt=""></div><div class="pl rear"><img class="b1" src="${src(id, 'b1')}" alt=""><img class="b2" src="${src(id, 'b2')}" alt=""></div>` : '');
    if (this.photo) { const m = `-webkit-mask:url(${dd.pf}) center/100% 100%;mask:url(${dd.pf}) center/100% 100%`; el.classList.add('photo'); el.style.setProperty('--ls', dd.pw / .8);
      el.innerHTML = Array.from({ length: 9 }, (_, i) => `<i class="edge" style="${m};background:${i % 8 ? '#9aa3a6' : '#5d6669'}"></i>`).join('') + `<div class="pl front"><img class="pic" src="${dd.pf}" alt="${esc(dd.name)}">${old ? `<div class="dmg" style="${m}"><div class="ui u-bat"><i></i><b></b><small></small></div><div class="ui u-sto"></div><img class="s1 ly" src="${src(id, 's1')}" alt=""><img class="ck ly" src="${src(id, 'ck')}" alt=""></div>` : ''}</div><div class="pl rear"><img class="pic" src="${dd.pb}" alt="">${old ? `<div class="dmg"><img class="b1 ly" src="${src(id, 'b1')}" alt=""><img class="b2 ly" src="${src(id, 'b2')}" alt=""></div>` : ''}</div>`; }
    host.append(el); this.edges = $$('.edge', el); this.g = $('canvas', el)?.getContext('2d'); this.front = $('.front', el); this.rear = $('.rear', el); this.draw(); this.F.done.then(() => this.draw()); this.drag();
  }
  draw() {
    if (this.photo) { const H = this.el.offsetHeight || 500, p = `perspective(${H * 2.5}px) `, z = H * .024, q = this.a; this.front.style.transform = `${p}translateZ(${-z}px) rotateY(${q}deg) translateZ(${z}px)`; this.rear.style.transform = `${p}translateZ(${-z}px) rotateY(${q - 180}deg) translateZ(${z}px)`; this.edges.forEach((e, i) => e.style.transform = `${p}translateZ(${-z}px) rotateY(${q}deg) translateZ(${z * (1 - i / 4) * .96}px)`); return; }
    const a = ((this.a % 360) + 360) % 360, i = Math.round(a / 360 * N) % N, el = this.el, near = (x, y) => Math.abs(((x - y + 540) % 360) - 180) < .6; let m = this.F[i]; for (let d = 1; !m && d < N / 2; d++) m = this.F[(i + d) % N] || this.F[(i - d + N) % N];
    const rf = near(a, 0), rb = near(a, 180) || (!m && a > 90 && a < 270); el.classList.toggle('rf', rf || (!m && !rb)); el.classList.toggle('rb', rb);
    if (m && m !== this.last) { this.g.clearRect(0, 0, 450, 800); this.g.drawImage(m.m, m.x, m.y, 450, 800, 0, 0, 450, 800); this.last = m; }
    if (this.front) { const s = i * 360 / N, H = el.offsetHeight || 500, p = `perspective(${H * 2.5}px) `, z = H * .028; const q = rf || rb ? a : s; this.front.style.transform = `${p}translateZ(${-z}px) rotateY(${q}deg) translateZ(${z}px)`; this.rear.style.transform = `${p}translateZ(${-z}px) rotateY(${q - 180}deg) translateZ(${z}px)`; }
  }
  turn(to, ms = 850) { cancelAnimationFrame(this.raf); const from = this.a; if (Math.abs(to - from) < .5) { this.a = to; this.draw(); return Promise.resolve(); } if (calm) ms = 1; return new Promise(ok => { const t0 = performance.now(), f = t => { const k = Math.min(1, (t - t0) / ms), e = k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2; this.a = from + (to - from) * e; this.draw(); k < 1 ? this.raf = requestAnimationFrame(f) : ok(); }; this.raf = requestAnimationFrame(f); setTimeout(ok, ms + 400); }); }
  face(side, ms) { return this.turn(Math.round((this.a - side) / 360) * 360 + side, ms); }
  drag() { let x0 = null, a0, v = 0, lx, lt; const el = this.el; this.rest = 0;
    el.onpointerdown = e => { x0 = lx = e.clientX; lt = e.timeStamp; a0 = this.a; v = 0; cancelAnimationFrame(this.raf); el.setPointerCapture(e.pointerId); };
    el.onpointermove = e => { if (x0 == null) return; const k = 190 / (el.offsetWidth || 260); this.a = a0 + (e.clientX - x0) * k; const dt = Math.max(1, e.timeStamp - lt); v = (e.clientX - lx) * k / dt; lx = e.clientX; lt = e.timeStamp; this.draw(); };
    el.onpointerup = el.onpointercancel = e => { if (x0 == null) return; const moved = Math.abs(e.clientX - x0); x0 = null; if (moved < 6) return this.ontap ? (this.a = a0, this.ontap()) : this.turn(this.a > this.rest + 90 ? this.rest : this.rest + 180); const goal = this.a + v * 260; this.turn(Math.round(goal / 180) * 180, 700).then(() => { clearTimeout(this.home); if (this.keep) this.home = setTimeout(() => x0 == null && this.face(this.rest), 1600); }); }; }
  hit() { const el = this.el; el.style.setProperty('--t', getComputedStyle(el).transform === 'none' ? 'translate(0,0)' : getComputedStyle(el).transform); el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); setTimeout(() => el.classList.remove('hit'), 560); }
  at(px, py) { const r = this.el.getBoundingClientRect(), c = $('#fx').getBoundingClientRect(); return [r.x - c.x + r.width * px, r.y - c.y + r.height * py]; }
}

/* ---------- flying glass and dust ---------- */
const FX = { p: [], on: false,
  size() { const c = $('#fx'), d = Math.min(2, devicePixelRatio || 1); c.width = c.offsetWidth * d; c.height = c.offsetHeight * d; this.d = d; },
  add(L) { if (calm) return; this.p.push(...L); if (!this.on) { this.on = true; this.size(); this.t = performance.now(); requestAnimationFrame(t => this.step(t)); } },
  step(t) { const c = $('#fx'), g = c.getContext('2d'), dt = Math.min(.04, (t - this.t) / 1000); this.t = t; g.setTransform(this.d, 0, 0, this.d, 0, 0); g.clearRect(0, 0, c.width, c.height); this.p = this.p.filter(q => (q.l -= dt) > 0 && q.y < c.offsetHeight + 40);
    for (const q of this.p) { if (q.w > 0) { q.w -= dt; continue; } q.vy += (q.g ?? 1500) * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.r += q.vr * dt; const f = Math.abs(Math.cos(q.r * 2.3)); g.save(); g.translate(q.x, q.y); g.rotate(q.r); g.globalAlpha = Math.min(1, q.l * 2.5) * (.25 + .75 * f); g.fillStyle = q.c; g.beginPath(); q.s.forEach(([x, y], i) => i ? g.lineTo(x, y * (.3 + .7 * f)) : g.moveTo(x, y * (.3 + .7 * f))); g.closePath(); g.fill(); g.restore(); }
    if (this.p.length) requestAnimationFrame(t => this.step(t)); else { this.on = false; g.clearRect(0, 0, c.width, c.height); } },
  glass(x, y, n = 46) { this.add(Array.from({ length: n }, () => { const a = rnd(0, 6.28), v = rnd(60, 620), z = Math.random() ** 2.5 * 11 + 1.8; return { x: x + Math.cos(a) * 8, y: y + Math.sin(a) * 8, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 220, vr: rnd(-9, 9), r: rnd(0, 6), l: rnd(.7, 1.7), c: ['#fff', '#cfe9f2', '#8fd3e6', '#e9fff6'][Math.random() * 4 | 0], s: [[-z, -z * rnd(.2, 1)], [z * rnd(.3, 1), -z * .4], [z * rnd(-.4, .6), z]] }; })); },
  dust(x, y, n = 26, c = '#d9d4c6') { this.add(Array.from({ length: n }, (_, i) => { const z = rnd(1, 3); return { w: i * .012, x: x + rnd(-60, 60), y: y + rnd(-90, 90), vx: rnd(-70, 70), vy: rnd(-40, 30), vr: rnd(-4, 4), r: 0, g: 500, l: rnd(.5, 1.1), c, s: [[-z, -z], [z, -z], [z, z], [-z, z]] }; })); },
  gold(x, y, n = 60) { this.add(Array.from({ length: n }, () => { const a = rnd(-2.7, -.45), v = rnd(300, 900), z = rnd(3, 7); return { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vr: rnd(-8, 8), r: rnd(0, 6), g: 1100, l: rnd(1.1, 2.2), c: ['#ffffff'][Math.random() * 5 | 0], s: [[-z, -z * .5], [z, -z * .5], [z, z * .5], [-z, z * .5]] }; })); } };
