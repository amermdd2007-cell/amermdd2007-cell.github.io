// مخطط القعدة: بيجرّب كل التركيبات، وبياخد اللي بتقعّد العدد وبتزبط بالغرفة. كل شي بالسانتي
const GAP = 5, WALLGAP = 6, LEG = 48, PASS = 45, INNER = 150;
const SEATW = { 2: [110, 240], 3: [160, 320], 4: [210, 420] };
const sizesOf = m => Object.keys(m.s).map(k => ({ k: +k, w: m.s[k][0], p: m.s[k][1] })).filter(s => s.w > 0).sort((a, b) => b.k - a.k);
function rowsOf(m) { const S = sizesOf(m), out = [{ it: [], L: 0, n: 0 }]; const rec = (i, it) => { if (it.length) out.push({ it, L: it.reduce((a, s) => a + s.w, 0) + GAP * (it.length - 1), n: it.reduce((a, s) => a + s.k, 0) }); if (it.length === 4) return; for (let j = i; j < S.length; j++) rec(j, [...it, S[j]]); }; rec(0, []); return out; }
function* combos(m, room) { const R = rowsOf(m), d = m.d, W = room.W, D = room.D;
  for (const b of R) { if (!b.n || b.L > W - 2 * WALLGAP) continue; if (WALLGAP + d + LEG + 20 > D) continue;
    yield { b, l: R[0], r: R[0], c: b.L / 2, z0: 0, n: b.n };
    for (const l of R) { if (!l.n) continue; for (const r of R) { if (r.n > l.n || (r.n && r.L > l.L)) continue; const k = r.n ? 2 : 1;
      // الكنب الجانبي: يا جنب طرف الكنبة الورا، يا قدّامها مع محل للرجلين
      const avail = k === 2 ? W / 2 - WALLGAP - d : W - 2 * WALLGAP - d - b.L / 2; let c = b.L / 2, z0 = WALLGAP + d + 14; c = Math.max(c, INNER / 2);
      if (c > avail) { c = avail; if (c < INNER / 2 || (k === 1 && c + b.L / 2 < INNER)) continue; if (c < b.L / 2 - 12) z0 = WALLGAP + d + LEG; }
      if (z0 + Math.max(l.L, r.L) + PASS > D) continue; yield { b, l, r, c, z0, n: b.n + l.n + r.n }; } } } }
const capacity = (m, room) => { let x = 0; for (const c of combos(m, room)) if (c.n > x) x = c.n; return x; };
function plan(m, N, room) { const cap = capacity(m, room), want = Math.min(N, cap); let best = null, bs = 1e9;
  for (const c of combos(m, room)) { if (c.n < want) continue; const np = c.b.it.length + c.l.it.length + c.r.it.length, side = Math.max(c.l.L, c.r.L);
    const s = (c.n - want) * 130 + np * 34 + (c.l.n && c.r.n ? Math.abs(c.l.n - c.r.n) * 16 : 0) + Math.max(0, c.b.it.length - 1) * (c.l.n ? 22 : 70) + Math.max(0, side - c.b.L * 1.5) * .35 + Math.max(0, c.b.L - 420) * .2 + (c.z0 > WALLGAP + m.d + 20 ? 30 : 0) + (c.b.n >= Math.max(c.l.n, c.r.n) ? 0 : 20); if (s < bs) { bs = s; best = c; } }
  const P = [], seats = []; if (!best) return { P, seats, cap: 0, N, floor: N, room, price: 0, n: 0, box: [-100, 100, 0, 200], c: 90, z0: 0 };
  const c = best, d = m.d, shift = c.l.n && !c.r.n ? d / 2 - (c.b.L / 2 - c.c) / 2 : 0; // مجموعة حرف L بتتوسّط الغرفة
  const put = (row, side) => { let t = -row.L / 2; row.it.forEach((s, i) => { const u = t + s.w / 2; t += s.w + GAP; P.push(side === 'b' ? { key: 'b' + s.k + i, side, k: s.k, w: s.w, d, x: u + shift, z: WALLGAP + d / 2, a: 0 } : { key: side + s.k + i, side, k: s.k, w: s.w, d, x: shift + (side === 'l' ? -1 : 1) * (c.c + d / 2), z: c.z0 + row.L / 2 + (side === 'l' ? -u : u) * 1, a: side === 'l' ? Math.PI / 2 : -Math.PI / 2 }); }); };
  put(c.b, 'b'); put(c.l, 'l'); put(c.r, 'r');
  const side = Math.max(c.l.L, c.r.L), x0 = Math.min(...P.map(p => p.side === 'b' ? p.x - p.w / 2 : p.x - d / 2)), x1 = Math.max(...P.map(p => p.side === 'b' ? p.x + p.w / 2 : p.x + d / 2)), z1 = c.l.n ? c.z0 + side : WALLGAP + d + LEG + 60;
  return { P, c: c.c, z0: c.z0, side, shift, cap, N, n: c.n, floor: Math.max(0, N - c.n), spare: Math.max(0, c.n - N), room, box: [x0, x1, 0, z1], m, kinds: [c.b.n, c.l.n, c.r.n] }; }
// الباب: زي ما هي، أو مايلة على ظهرها وبدون رجلين، أو ما بتفوت. بنترك 2 سم فراغ
const CLEAR = 2;
function doorOf(m, w) { const s = BODIES[m.body].slim; if (m.d + CLEAR <= w) return { k: 'up', left: w - m.d }; if (s + CLEAR <= w) return { k: 'tip', left: w - s }; return { k: '', need: s + CLEAR - w }; }
const fprice = () => ({ ...FABRIC_PRICE, ...store.get('fprice', {}) });
const priceOf = (pl, fab) => pl.P.reduce((a, p) => a + pl.m.s[p.k][1] + (fprice()[fab] || 0), 0);
const clothOf = pl => Math.round(pl.P.reduce((a, p) => a + p.w / 100 * 4.6 + 2, 0)); // تقدير: أمتار قماش عرض 140
