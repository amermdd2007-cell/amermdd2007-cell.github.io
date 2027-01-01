/* البضاعة اللي بيتحكم فيها صاحب المحل: القطع، الرسمات، القطع الجاهزة، اسم المحل ورقم الواتساب */
const BASE = structuredClone(GARMENTS), READY0 = READY.map(r => [...r]), NAME0 = [...SHOP.name], L0 = store.get('L') === 1 ? 1 : 0;
const bs = k => GARMENTS[k]?.base || k;
const uid = p => p + Date.now().toString(36) + (Math.random() * 1296 | 0).toString(36);
const fresh = () => ({ name: [...NAME0], wa: '', G: Object.keys(BASE).map(k => ({ id: k, base: k, n: [...BASE[k].n], cm: BASE[k].cm.map(c => [...c]), no: [] })), A: Object.keys(ART).filter(k => !ART[k].src).map(id => ({ id })), R: READY0.map(r => ({ r: [...r] })) });
let CAT = fresh(), artReady = Promise.resolve();
const toImg = src => new Promise(ok => { const i = new Image(); i.onload = () => { const c = mkCanvas(i.naturalWidth, i.naturalHeight); c.getContext('2d').drawImage(i, 0, 0); ok(c); }; i.onerror = () => ok(null); i.src = src; });
/* any picture as one-ink artwork: its own transparency if it has one, otherwise the dark parts print */
function inkOf(c) { const o = tint(c, null, c.width), g = o.getContext('2d'), I = g.getImageData(0, 0, o.width, o.height), p = I.data; let clear = 0, lo = 255, hi = 0; for (let i = 0; i < p.length; i += 4) { if (p[i + 3] < 40) clear++; else { const y = .3 * p[i] + .59 * p[i + 1] + .11 * p[i + 2]; if (y < lo) lo = y; if (y > hi) hi = y; } } const alpha = clear > p.length / 4 * .03; if (!alpha) for (let i = 0; i < p.length; i += 4) { const y = .3 * p[i] + .59 * p[i + 1] + .11 * p[i + 2]; p[i + 3] *= clamp(((hi - y) / Math.max(1, hi - lo) - .2) / .5, 0, 1); } g.putImageData(I, 0, 0); return trim(o) || c; }
/* puts the shop's list to work. Deleted things stay known, so that old orders still show them */
function loadCat() { const s = store.get('cat'), f = fresh(); CAT = s ? { ...f, ...s } : f; for (const k of ['G', 'A']) for (const x of f[k]) if (!CAT[k].some(y => y.id === x.id)) CAT[k].push(x);
  SHOP.name = CAT.name.map((n, i) => n.trim() || CAT.name[1 - i].trim() || NAME0[i]); SHOP.whatsapp = CAT.wa;
  for (const g of CAT.G) { GARMENTS[g.id] = { ...BASE[g.base], base: g.base, n: [g.n[0] || g.n[1], g.n[1] || g.n[0]], cm: g.cm, no: g.no || [] }; P[g.id] ??= PRICES[g.base]; }
  const wait4 = []; for (const a of CAT.A) if (!a.src) { if (a.n) ART[a.id].n = [a.n[0] || a.n[1], a.n[1] || a.n[0]]; } else { const o = ART[a.id]; if (o?.src === a.src) { o.n = [a.n[0] || a.n[1], a.n[1] || a.n[0]]; o.one = a.one; } else { const q = ART[a.id] = { n: [a.n[0] || a.n[1], a.n[1] || a.n[0]], src: a.src, one: a.one }; wait4.push(toImg(a.src).then(c => { q.img = c; })); } } artReady = Promise.all(wait4); }
const saveCat = () => { const ok = store.set('cat', CAT); loadCat(); if (!ok) toast(nowL() ? 'This device is out of space' : 'ذاكرة هالجهاز امتلت، صغّر الصور'); return ok; };
const GORD = () => CAT.G.filter(g => !g.hide && !g.gone).map(g => g.id), AORD = () => CAT.A.filter(a => !a.hide && !a.gone).map(a => a.id), RORD = () => CAT.R.filter(x => !x.hide && GORD().includes(x.r[0]) && !CAT.A.find(a => a.id === x.r[2])?.gone).map(x => x.r);
const fabOk = (g, f) => !OUT.fab.includes(f) && !(GARMENTS[g]?.no || []).includes(f);
/* a print in its usual place on the chest of a garment */
function seat(g, d) { const z = GARMENTS[g].front, r = ratio(d); d.w = Math.min(d.w, z.x * 2, (z.hi - z.lo) * r); const h = d.w / r; d.z = Math.min(z.hi - h / 2 - (bs(g) === 'hood' ? 0 : .035), z.hi - h / 2); if (d.z - h / 2 < z.lo) d.z = z.lo + h / 2; return d; }
const nowL = () => { try { return S.L; } catch { return L0; } };   // S is not there yet while the page starts
const brandD = (g, L = nowL()) => { const d = { k: 'text', text: SHOP.name[L], font: 'Rakkas', ink: 2, x: 0, z: 1.3, w: .28, brand: 1 }, z = GARMENTS[g].front; seat(g, d); if (bs(g) === 'hood') d.z = Math.max(z.lo + d.w / ratio(d) / 2 + .012, d.z - .05); return d; };
loadCat();
