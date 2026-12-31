const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), money = v => String(Math.round(v * 100) / 100);
const mem = {}, store = { get(k) { try { return JSON.parse(localStorage.getItem('damma:' + k)); } catch { return mem[k] ?? null; } }, set(k, v) { mem[k] = v; try { localStorage.setItem('damma:' + k, JSON.stringify(v)); } catch {} } };
const X = { L: store.get('lang') === 1 ? 1 : 0 };
const t = a => Array.isArray(a) ? a[X.L] : a;
const I = {
  back: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>', on: '<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5l4.5 4v-13l-4.5 4zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>', off: '<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5l4.5 4v-13l-4.5 4zM16 9.5l5 5M21 9.5l-5 5"/></svg>',
  wa: '<svg viewBox="0 0 24 24"><path d="M3.5 20.5l1.3-4.4A8.6 8.6 0 1 1 8 19.3z"/><path d="M8.6 8.4c-.4 3.6 3.4 7.3 7 7l.6-1.9-2.2-1-1 .9c-1.2-.5-2-1.4-2.5-2.5l.9-1-.9-2.1z" fill="currentColor" stroke="none"/></svg>',
};
/* الأسعار وشو خلص: صاحب المحل بيغيّرهم من شاشته */
let P = {}, OUT = [];
const loadPrices = () => { const s = store.get('prices') || {}; P = Object.fromEntries(FLOWERS.map(f => [f.id, s[f.id] ?? f.p])); OUT = store.get('out') || []; }; loadPrices();
/* أصوات ناعمة */
let AC, sound = store.get('sound') !== false;
const ac = () => { if (!sound) return null; try { AC ||= new (window.AudioContext || webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC; } catch { return null; } };
function note(f, dur, vol, at = 0) { const a = ac(); if (!a) return; const o = a.createOscillator(), g = a.createGain(), n = a.currentTime + at; o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(vol, n + .018); g.gain.exponentialRampToValueAtTime(.0001, n + dur); o.connect(g).connect(a.destination); o.start(n); o.stop(n + dur); }
function rustle(vol = .05, dur = .3, f = 1500) { const a = ac(); if (!a) return; const n = a.sampleRate * dur | 0, b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0); let e = 0; for (let i = 0; i < n; i++) { if (i % 420 === 0) e = .25 + Math.random() * .75; d[i] = (Math.random() * 2 - 1) * e * Math.sin(Math.PI * i / n) ** 1.5; } const s = a.createBufferSource(), l = a.createBiquadFilter(), g = a.createGain(); s.buffer = b; l.type = 'lowpass'; l.frequency.value = f; l.Q.value = .4; g.gain.value = vol; s.connect(l).connect(g).connect(a.destination); s.start(); }
const SC = [392, 440, 523.25, 587.33, 659.25, 784, 880];
const SND = { pick() { rustle(.05, .22, 1700); }, land(n) { note(SC[n % 7], .7, .035); note(SC[n % 7] / 2, .5, .02); }, off() { rustle(.045, .28, 1100); note(330, .3, .018); }, paper() { rustle(.12, .55, 2100); }, done() { [523.25, 659.25, 784].forEach((f, i) => note(f, 1.1, .035, i * .13)); } };
