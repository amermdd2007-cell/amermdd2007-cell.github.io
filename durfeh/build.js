// من مواصفات الزبون لقطع خشب حقيقية: نفس القطع بترسم المجسم وبتطلع بقائمة القص
const TH = 1.8, BK = .6, GAP = .3;
const WOOD = id => WOODS.find(w => w.id === id) || WOODS[0];
const lim = (v, [a, b]) => Math.min(b, Math.max(a, Math.round(v)));
function colsFor(type, W) { return Math.max(1, Math.ceil((W - 2 * TH) / TYPES[type].mod)); }
const DEF = { wardrobe: ['mix', 'hang', 'shelves', 'two', 'mix'], kitchen: ['drawers', 'hob', 'doors', 'sink', 'doors', 'drawers', 'doors', 'doors'], library: ['base', 'deskless', 'base', 'open', 'base', 'deskless', 'base'], tv: ['drawers', 'open', 'doors', 'open', 'drawers'] };
function colRange(type, W) { const lo = colsFor(type, W); return [lo, Math.max(lo, Math.floor(W / 34))]; }
// حدود القياس: تبعت النوع، أو أضيق إذا النجار حددها للموديل
function rng(s, k) { const [a, b] = TYPES[s.type][k], l = k === 'W' && s.lim; if (!l) return [a, b]; const lo = Math.min(b, Math.max(a, l[0] || a)), hi = Math.min(b, Math.max(a, l[1] || b)); return lo <= hi ? [lo, hi] : [a, b]; }
// لما يكبر العرض، الخانات الجديدة بتكمّل ترتيب الموديل نفسه
function fixSpec(s) { const t = TYPES[s.type]; for (const k of ['W', 'H', 'D']) s[k] = lim(s[k], rng(s, k)); const DF = s.pat?.length ? s.pat.filter(k => t.kinds.includes(k)) : [], def = DF.length ? DF : DEF[s.type]; const [a, b] = colRange(s.type, s.W); let n = Math.min(b, Math.max(a, s.cols.length)); s.cols = Array.from({ length: n }, (_, i) => s.cols[i] || def[i % def.length]); return s; }
function freshSpec(type, keep = {}) { const t = TYPES[type]; return fixSpec({ wood: 'walnut', front: 'flat', handle: 'brass', ...keep, type, W: t.W[2], H: t.H[2], D: t.D[2], cols: [] }); }

const CLOTH = ['#bd3d2a', '#e9dfcc', '#2b3b5c', '#dca831', '#6a6f4a', '#3a2f28', '#c58a70', '#a3b4bf'];
function build(s) {
  const P = [], type = s.type, W = s.W, H = s.H, D = s.D, n = s.cols.length, solid = type === 'library';
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const add = o => (P.push({ g: 'y', m: 'body', ao: 1, ...o }), P[P.length - 1]);
  const wood = solid ? 'front' : 'body';
  // m: front|body|back|top|metal|prop ; g: اتجاه العِرق
  const box = (k, nm, m, x, y, z, w, h, d, g, o = {}) => add({ k, nm, m, x, y, z, w, h, d, g, cut: !!nm, ...o });
  const handle = (door, lx, ly, len, hor) => { if (s.handle !== 'none') door.kids.push({ m: 'metal', x: lx, y: ly, z: door.d / 2 + 2.4, w: hor ? len : 1, h: hor ? 1 : len, d: .9 }, ...[-1, 1].map(q => ({ m: 'metal', x: lx + (hor ? q * (len / 2 - 2) : 0), y: ly + (hor ? 0 : q * (len / 2 - 2)), z: door.d / 2 + 1, w: .8, h: .8, d: 2 }))); };
  const frame = d => { if (s.front !== 'frame' || d.w < 16 || d.h < 12) return; const b = d.h < 30 ? 3.4 : 6, z = d.d / 2 + .6; for (const q of [-1, 1]) d.kids.push({ m: 'frame', g: 'y', x: q * (d.w / 2 - b / 2), y: 0, z, w: b, h: d.h, d: 1.3 }, { m: 'frame', g: 'x', x: 0, y: q * (d.h / 2 - b / 2), z, w: d.w - 2 * b, h: b, d: 1.3 }); };
  const zf = D - TH / 2;
  function doors(i, x0, mw, y0, h, up, dz = zf) { // درف فوق خانة
    const two = mw > 62 || (s.hero && mw > 50), c = two ? 2 : 1, lw = (mw - GAP * c) / c;
    for (let j = 0; j < c; j++) { const left = two ? j === 0 : i % 2 === 0, cx = x0 + GAP / 2 + lw / 2 + j * (lw + GAP);
      const d = box(`d${up || ''}${i}-${j}`, 'door', 'front', cx, y0 + h / 2, dz, lw, h - GAP, TH, 'y', { kids: [], col: i, hinge: { x: left ? cx - lw / 2 : cx + lw / 2, z: dz - TH / 2, s: left ? -1 : 1 }, leaf: j });
      frame(d); const hl = Math.min(h * .4, h > 120 ? 34 : 16), hy = up === 'u' ? -h / 2 + 5 + hl / 2 : h > 120 ? Math.min(0, 105 - (y0 + h / 2)) : h / 2 - 5 - hl / 2; if (!s.hero) handle(d, (left ? 1 : -1) * (lw / 2 - 3.5), hy, hl); } }
  function drawer(i, j, x0, mw, y0, h, outer, dep) { // جارور كامل
    const id = `w${i}-${j}`, inw = mw - 2 * TH - (outer ? 2.6 : 3), cx = x0 + mw / 2, fz = outer ? zf : D - TH - 3.2, bd = Math.min(50, Math.floor((dep - 6) / 5) * 5), bh = Math.max(8, h - 6), sl = { slide: outer ? 1 : .8, col: i, bd }, zc = fz - TH / 2 - bd / 2, yb = y0 + 2.5;
    const f = box(id + 'f', 'dfront', outer ? 'front' : wood, cx, y0 + h / 2, fz, outer ? mw - GAP : mw - 2 * TH - .6, h - GAP, TH, 'y', { kids: [], ...sl, ao: outer ? 1 : .8 }); if (outer) { f.g = 'y'; frame(f); handle(f, 0, h > 30 ? h / 2 - 6 : 0, Math.min(24, mw * .45), 1); } else f.kids.push({ m: 'hole', x: 0, y: h / 2 - 2.2, z: TH / 2, w: 12, h: 2.4, d: .2 });
    for (const q of [-1, 1]) box(id + 's' + q, 'dside', 'body', cx + q * (inw / 2 - .75), yb + bh / 2, zc, 1.5, bh, bd, 'z', { ...sl, ao: .6 });
    box(id + 'b', 'dbox', 'body', cx, yb + bh / 2, zc - bd / 2 + .75, inw - 3, bh, 1.5, 'x', { ...sl, ao: .5 }); box(id + 'o', 'dbot', 'back', cx, yb + .3, zc, inw - 3, BK, bd, 'z', { ...sl, ao: .5 }); }
  const books = (x0, w, y, h, z) => { let x = x0 + 1.5; const end = x0 + w * (.45 + rnd() * .45); let b = 0; while (x < end) { const t = 2 + rnd() * 2.6, bh = Math.min(h - 4, 17 + rnd() * 9), bd = 14 + rnd() * 5; add({ k: `p${y | 0}-${x0 | 0}-${b++}`, m: 'prop', hex: CLOTH[rnd() * CLOTH.length | 0], x: x + t / 2, y: y + bh / 2, z: z - bd / 2, w: t - .15, h: bh, d: bd, ao: .75 }); x += t; } };
  const fold = (x, y, z, w, d, c, key) => { for (let j = 0; j < c; j++) add({ k: 'f' + key + j, m: 'prop', hex: CLOTH[rnd() * CLOTH.length | 0], x: x + (rnd() - .5), y: y + 2 + j * 4, z, w, h: 3.7, d, ao: .6, soft: 1 }); };
  const shirts = (i, x0, w, yr, z, long, key = '') => { const c = Math.max(3, Math.floor(w * .72 / 6)); for (let j = 0; j < c; j++) add({ k: `h${key}${i}-${j}`, m: 'prop', shape: long && j % 3 === 1 ? 'dress' : 'shirt', hex: CLOTH[(i * 3 + j * 5 + (rnd() * 2 | 0)) % CLOTH.length], x: x0 + w * .1 + j * 6 + rnd() * 1.6, y: yr, z, w: 3, h: 1, d: 1, yaw: (rnd() - .5) * .16, ao: .7 }); };
  // هيكل خانة: جنبين، أرضية وسقف، ظهر
  function carcass(i, x0, mw, y0, h, dep, tag = '') { const front = solid ? 0 : TH + .2, cd = dep - BK - front, cz = BK + cd / 2, cx = x0 + mw / 2, K = tag + i, iw = mw - 2 * TH;
    for (const q of [-1, 1]) box('s' + K + q, 'side', wood, cx + q * (mw / 2 - TH / 2), y0 + h / 2, cz, TH, h, cd, 'y', { ao: .7 });
    for (const q of [0, 1]) box('t' + K + q, 'tb', q && type === 'tv' ? 'front' : wood, cx, q ? y0 + h - TH / 2 : y0 + TH / 2, cz, iw, TH, cd, 'x', { ao: q ? .6 : .55 });
    box('b' + K, 'back', solid ? 'backw' : 'back', cx, y0 + h / 2, BK / 2, mw - .4, h - .4, BK, 'y', { ao: .45 });
    return { x: x0 + TH, w: iw, y: y0 + TH, h: h - 2 * TH, cz, cd, cx, K }; }
  const shelf = (c, y, j, inset = 1) => box('r' + c.K + '-' + j, 'shelf', wood, c.cx, y, c.cz - inset / 2, c.w - .2, TH, c.cd - inset, 'x', { ao: .6 });
  const plinth = (i, x0, mw, h, z) => box('k' + i, 'kick', 'front', x0 + mw / 2, h / 2, z, mw, h, TH, 'x', { ao: .6 });
  const ends = !solid, iW = ends ? W - 2 * TH : W, x1 = -iW / 2, mw = iW / n, cols = [];

  if (type === 'wardrobe') { const k = 8;
    for (const q of [-1, 1]) box('e' + q, 'end', 'front', q * (W / 2 - TH / 2), H / 2, D / 2, TH, H, D, 'y');
    s.cols.forEach((kind, i) => { const x0 = x1 + i * mw, c = carcass(i, x0, mw, k, H - k, D), top = c.y + c.h; cols.push([x0, k, mw, H - k]); plinth(i, x0, mw, k, D - 6);
      const rail = (y, key) => add({ k: 'l' + i + key, m: 'metal', shape: 'rod', x: c.cx, y, z: c.cz + 2, w: c.w, h: 2.4, d: 2.4, ao: .7 });
      if (kind === 'shelves') { const m = Math.max(3, Math.round(c.h / 38)); for (let j = 1; j < m; j++) { const y = c.y + c.h * j / m; shelf(c, y, j); } for (let j = 0; j < m; j++) { const y = c.y + c.h * j / m + (j ? TH / 2 : 0), q = c.w > 60 ? [-1, 1] : [0]; q.forEach(e => rnd() > .2 && fold(c.cx + e * c.w / 4, y, c.cz + 4, Math.min(28, c.w * .8), 30, 2 + (rnd() * 4 | 0), `${i}${j}${e}`)); } }
      else { const ys = top - 34; shelf(c, ys, 0); fold(c.cx - c.w / 5, ys + TH / 2, c.cz + 4, Math.min(30, c.w * .5), 32, 3, i + 't');
        if (kind === 'two') { const mid = c.y + (ys - c.y) / 2; shelf(c, mid, 1); rail(ys - 7, 'a'); rail(mid - 7, 'b'); shirts(i, c.x, c.w, ys - 7, c.cz + 2, 0, 'a'); shirts(i + 2, c.x, c.w, mid - 7, c.cz + 2, 0, 'b'); }
        else { rail(ys - 7, 'a'); shirts(i, c.x, c.w, ys - 7, c.cz + 2, kind === 'hang'); if (kind === 'mix') { const dh = 20, m = 3; shelf(c, c.y + m * dh + TH / 2, 1); for (let j = 0; j < m; j++) drawer(i, j, x0, mw, c.y + j * dh, dh, 0, c.cd); } else { shelf(c, c.y + 24, 1); } } }
      doors(i, x0, mw, k, H - k); }); }

  if (type === 'library' || type === 'tv') { const k = 7, low = type === 'tv';
    if (ends) for (const q of [-1, 1]) box('e' + q, 'end', 'front', q * (W / 2 - TH / 2), k + (H - k) / 2, D / 2, TH, H - k, D, 'y');
    s.cols.forEach((kind, i) => { const x0 = x1 + i * mw, c = carcass(i, x0, mw, k, H - k, D); cols.push([x0, k, mw, H - k]); plinth(i, x0, mw, k, D - 7); let y = c.y;
      if (low) { if (kind === 'drawers') { const m = H > 55 ? 3 : 2, dh = (H - k) / m; for (let j = 0; j < m; j++) drawer(i, j, x0, mw, k + j * dh, dh, 1, c.cd); } else { shelf(c, c.y + c.h / 2, 0); if (kind === 'doors') doors(i, x0, mw, k, H - k); else { books(c.x, c.w, c.y, c.h / 2, D - 6); add({ k: 'dec' + i, m: 'prop', hex: '#16130f', x: c.cx, y: c.y + c.h / 2 + TH / 2 + 3, z: D - 18, w: Math.min(40, c.w * .7), h: 5, d: 24, ao: .7 }); } } return; }
      const bh = kind === 'open' || H < 120 ? 0 : 46; if (bh) { shelf(c, k + bh, 99, 0); if (kind === 'base') doors(i, x0, mw, k, bh, 'b', D + TH / 2 + .1); else for (let j = 0; j < 2; j++) drawerLib(i, j, x0, mw, k + j * bh / 2, bh / 2, c.cd); y = k + bh + TH / 2; }
      const room = c.y + c.h - y, m = Math.max(1, Math.round(room / 33)); for (let j = 1; j < m; j++) shelf(c, y + room * j / m, j);
      for (let j = 0; j < m; j++) { const yy = y + room * j / m + (j ? TH / 2 : 0), r = rnd(); if (r < .72) books(c.x, c.w, yy, room / m - TH, D - 5); if (r > .5) add({ k: `v${i}-${j}`, m: 'prop', shape: 'vase', hex: ['#f2ead8', '#e4351f', '#ffc21c', '#1f3157'][(i + j) % 4], x: c.x + c.w * .86, y: yy, z: D * .55, w: 1, h: 1, d: 1, ao: .8 }); } });
    if (low) { const tw = Math.min(W * .72, 168), th = tw * .565; add({ k: 'tv', m: 'screen', x: 0, y: H + 22 + th / 2, z: 3, w: tw, h: th, d: 4 }); } }
  function drawerLib(i, j, x0, mw, y0, h, dep) { const a = P.length; drawer(i, j, x0, mw, y0, h, 1, dep); for (const p of P.slice(a)) if (p.nm === 'dfront') p.z = D + TH / 2 + .1; }

  if (type === 'kitchen') { const k = 10, bh = 74, top = k + bh, uD = 36, uy = 146, uh = H - uy;
    for (const q of [-1, 1]) { box('e' + q, 'end', 'front', q * (W / 2 - TH / 2), top / 2, D / 2, TH, top, D, 'y'); box('eu' + q, 'end', 'front', q * (W / 2 - TH / 2), uy + uh / 2, uD / 2, TH, uh, uD, 'y'); }
    add({ k: 'wt', m: 'top', x: 0, y: top + 1.5, z: D / 2 + 1, w: W + 2, h: 3, d: D + 2 }); add({ k: 'bs', m: 'top', x: 0, y: top + 3 + (uy - top - 3) / 2, z: .6, w: W, h: uy - top - 3, d: 1.2 });
    s.cols.forEach((kind, i) => { const x0 = x1 + i * mw, c = carcass(i, x0, mw, k, bh, D); cols.push([x0, k, mw, H - k]); plinth(i, x0, mw, k, D - 6);
      if (kind === 'drawers' || kind === 'hob') { const hs = kind === 'hob' ? [37, 37] : [30, 24, 20]; let y = k; hs.forEach((h, j) => { drawer(i, j, x0, mw, y, h, 1, c.cd); y += h; }); } else { if (kind !== 'sink') { shelf(c, c.y + c.h / 2, 0); fold(c.cx, c.y, c.cz, Math.min(26, c.w * .6), 26, 3, 'k' + i); } doors(i, x0, mw, k, bh); }
      const yt = top + 3;
      if (kind === 'hob') { add({ k: 'hb' + i, m: 'screen', x: c.cx, y: yt + .4, z: D / 2 + 2, w: Math.min(56, mw - 4), h: .8, d: 48 }); [[-1, -1, 8], [1, -1, 6], [-1, 1, 6], [1, 1, 8]].forEach(([a, b, r], j) => add({ k: `hr${i}${j}`, m: 'metal', shape: 'ring', x: c.cx + a * 13, y: yt + 1.6, z: D / 2 + 2 + b * 11, w: r, h: 1, d: 1 })); add({ k: 'pot' + i, m: 'prop', shape: 'pot', hex: '#e4351f', x: c.cx - 13, y: yt + 2.2, z: D / 2 - 9, w: 1, h: 1, d: 1 });
        add({ k: 'hd' + i, m: 'steel', x: c.cx, y: uy + 3, z: 24, w: Math.min(60, mw - 1), h: 6, d: 46 }); add({ k: 'hc' + i, m: 'steel', x: c.cx, y: uy + 6 + (uh - 6) / 2, z: 15, w: 26, h: uh - 6, d: 28 }); return; }
      if (kind === 'sink') { add({ k: 'sk' + i, m: 'steel', x: c.cx, y: yt + .15, z: D / 2 + 4, w: Math.min(50, mw - 8), h: .5, d: 38 }); add({ k: 'sh' + i, m: 'hole', x: c.cx, y: yt + .5, z: D / 2 + 4, w: Math.min(46, mw - 12), h: .15, d: 34 }); add({ k: 'tp' + i, m: 'metal', shape: 'tap', x: c.cx, y: yt, z: 10, w: 1, h: 1, d: 1 }); }
      const u = carcass(i, x0, mw, uy, uh, uD, 'u'); shelf(u, uy + uh / 2, 1); doors(i, x0, mw, uy, uh, 'u', uD - TH / 2); if (kind === 'drawers') add({ k: 'bw' + i, m: 'prop', shape: 'vase', hex: '#ffc21c', x: c.cx, y: yt, z: D * .35, w: 1, h: 1, d: 1 }); }); }
  return { P, cols, W, H, D };
}
const dimsOf = p => { const a = { x: p.w, y: p.h, z: p.d }, t = ['x', 'y', 'z'].reduce((m, k) => a[k] < a[m] ? k : m), w = ['x', 'y', 'z'].find(k => k !== t && k !== p.g); return { L: a[p.g], W: a[w], axis: { l: p.g, w, t } }; };
const boardOf = p => p.m === 'front' || p.m === 'backw' ? (p.m === 'backw' ? 'back' : 'front') : p.m === 'back' ? 'back' : 'body';
// تفصيل القطع على الألواح: شرايح بالطول، وبعدين قص بالعرض
function nest(B) { const out = []; for (const bd of ['front', 'body', 'back']) { const sheets = [], list = B.P.filter(p => p.cut && boardOf(p) === bd).map(p => ({ p, ...dimsOf(p) })).sort((a, b) => b.W - a.W || b.L - a.L), K = SHEET.kerf;
    for (const q of list) { let put = false; for (const sh of sheets) { for (const st of sh.strips) if (q.W <= st.w + .01 && st.used + q.L <= SHEET.l + .01) { place(sh, st, q); put = true; break; } if (!put && sh.used + q.W <= SHEET.w + .01) { const st = { x: sh.used, w: q.W, used: 0 }; sh.used += q.W + K; sh.strips.push(st); place(sh, st, q); put = true; } if (put) break; }
      if (!put) { const sh = { bd, strips: [{ x: 0, w: q.W, used: 0 }], used: q.W + K, it: [] }; sheets.push(sh); place(sh, sh.strips[0], q); } }
    out.push(...sheets); } return out;
  function place(sh, st, q) { sh.it.push({ p: q.p, x: st.x, y: st.used, W: q.W, L: q.L, axis: q.axis }); st.used += q.L + SHEET.kerf; } }
function cutList(B) { const m = new Map(); for (const p of B.P) if (p.cut) { const d = dimsOf(p), L = Math.round(d.L * 10) / 10, w = Math.round(d.W * 10) / 10, k = [p.nm, boardOf(p), L, w].join('|'); if (!m.has(k)) m.set(k, { nm: p.nm, bd: boardOf(p), L, W: w, n: 0, no: 0, ps: [] }); const r = m.get(k); r.n++; r.ps.push(p); } const ord = { front: 0, body: 1, back: 2 }; const rows = [...m.values()].sort((a, b) => ord[a.bd] - ord[b.bd] || b.L * b.W - a.L * a.W); rows.forEach((r, i) => { r.no = i + 1; r.ps.forEach(p => p.no = i + 1); }); return rows; }
function stats(B, sheets) { let edge = 0, hinge = 0, run = 0; for (const p of B.P) if (p.cut) { const d = dimsOf(p); if (p.nm === 'door') { edge += 2 * (d.L + d.W); hinge += d.L > 180 ? 4 : d.L > 100 ? 3 : 2; } else if (p.nm === 'dfront') { edge += 2 * (d.L + d.W); run++; } else if (['side', 'tb', 'shelf', 'end'].includes(p.nm)) edge += d.L; } const used = sheets.reduce((a, s) => a + s.it.reduce((b, i) => b + i.L * i.W, 0), 0); return { edge: Math.ceil(edge / 100), hinge, run, waste: Math.round(100 * (1 - used / (sheets.length * SHEET.w * SHEET.l))) }; }
function price(s, B = build(s), R = rates()) { let a = R.fit; for (const p of B.P) { if (p.cut) { const d = dimsOf(p), m2 = d.L * d.W / 1e4, b = boardOf(p); a += m2 * (b === 'front' ? R.wood[s.wood] : b === 'back' ? R.back : R.body); if (p.nm === 'dfront') a += R.drawer; if (s.handle !== 'none' && (p.nm === 'door' || (p.nm === 'dfront' && p.slide === 1))) a += R.handle; } if (p.k === 'wt') a += R.top * p.w / 100; } return Math.round(a / 5) * 5; }
