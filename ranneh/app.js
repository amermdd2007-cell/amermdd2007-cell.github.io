const T = {
  h1: ['موبايلك القديم بكم؟', 'What is your old phone worth?'], h1p: ['4 أسئلة، وبتعرف سعره. بعدها بدّله بجديد.', 'Four questions and you know. Then trade it for a new one.'], go: ['احسب سعره', 'Get the price'], oldT: ['قديمك', 'Your old one'], newT: ['جديدك', 'Your new one'],
  demo: ['نسخة تجريبية، الأسعار للعرض.', 'Demo, sample prices.'], about: ['صور الأجهزة', 'Phone images'], shop: ['شاشة المحل', 'Shop screen'],
  pick: ['شو موبايلك هلأ؟', 'Which phone do you have?'], upto: ['لحد', 'up to'], other: ['جهازي مش هون', 'Mine is not here'], next: ['اللي بعده', 'Next'], start: ['هاد هو', 'That is mine'], now: ['سعر جهازك هلأ', 'Your phone right now'],
  see: ['شوف السعر', 'See the price'], worth: ['بنشتري جهازك بـ', 'We will buy it for'], after: ['السعر النهائي بعد ما نشوفه بالمحل.', 'Final price once we see it in the shop.'], swap: ['بدّله بجديد', 'Trade it in'], cash: ['بدي كاش بس', 'Just the cash'],
  choose: ['شو بدك تاخد؟', 'What would you like?'], left: ['ضايل عليك', 'Left to pay'], owed: ['بضل إلك معنا', 'You get back'], minus: ['جهازك بـ', 'Yours counts for'], take: ['بدّلهم', 'Swap them'], prev: ['اللي قبله', 'Previous'], nextp: ['اللي بعده', 'Next phone'],
  when: ['إيمتى بتمرق علينا؟', 'When will you drop by?'], days: [['اليوم', 'بكرا', 'بعد بكرا'], ['Today', 'Tomorrow', 'In two days']], name: ['اسمك', 'Your name'], need: ['اكتب اسمك عشان نحجزلك', 'Type your name so we can hold it for you'], send: ['احجزه عالواتساب', 'Reserve on WhatsApp'], code: ['رقم الحجز', 'Reservation'], cashL: ['بتاخد كاش', 'Cash for you'],
  ok: ['حجزك جاهز', 'Your reservation is ready'], okp: ['ابعت الرسالة عالواتساب، وجيب معك الجهاز وهويتك.', 'Send the WhatsApp message, and bring the phone and your ID.'], wag: ['افتح الواتساب', 'Open WhatsApp'], again: ['احسب جهاز تاني', 'Price another phone'], jod: ['دينار', 'JOD'], sound: ['الصوت', 'Sound'], back: ['رجوع', 'Back'], new: ['الجديد', 'New phone'], old: ['القديم', 'Old phone'], health: ['صحة البطارية', 'Battery health'],
};
const saved = store.get('ranneh:me') || {};
const S = { L: saved.L === 1 ? 1 : 0, step: 'hero', old: 'i12', ans: [null, null, null, null], neu: 'i17', gb: 0, day: 0, name: '', cash: false, code: '' };
const t = k => T[k][S.L], tr = a => a[S.L], G = ['128GB', '256GB', '512GB'];
let D, odo, touched = false, run = 0; const panel = $('#panel'), devs = $('#devs');
const newPrice = () => P.new[S.neu] + P.plus[S.gb], value = () => worth(S.old, S.ans), left = () => newPrice() - value();
const glow = id => { const a = $('#app').style; a.setProperty('--glow', id ? PHONES[id].glow : '#0c6b52'); a.setProperty('--deep', id ? PHONES[id].deep : '#031c15'); };
const show = (html, cls = '') => { panel.className = cls; panel.innerHTML = html; [...panel.children].forEach((c, i) => c.style.setProperty('--d', i)); };
const fit = () => { const s = $('#stage'); if (S.step === 'hero') return heroFit(); const h = Math.min(s.offsetHeight * 1.04, s.offsetWidth * 1.5, 760); devs.style.setProperty('--h', h + 'px'); $$('.dev').forEach(e => e._d?.draw()); };
function dev(id, old, from = 1) { // the phone on stage leaves, another arrives
  if (D?.id === id && D.old === old) return D; const was = D; D = new Dev(devs, id, old); D.old = old; D.el._d = D;
  if (was) { was.el.style.transform = `translateX(${-from * 120}vw) rotate(${-from * 14}deg)`; was.el.style.opacity = 0; setTimeout(() => was.el.remove(), 700); }
  if (!calm) D.el.animate([{ transform: was ? `translateX(${from * 110}vw) rotate(${from * 14}deg)` : 'translateY(40%) scale(.8)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 750, easing: 'cubic-bezier(.16,1,.3,1)' }); fit(); return D;
}
const chip = (d, x) => { if (!d) return; const b = document.createElement('b'); b.textContent = (d < 0 ? '−' : '+') + Math.abs(d); b.style.setProperty('--c', d < 0 ? '#ffb3a1' : '#9fe3bd'); $('#chips').append(b); setTimeout(() => b.remove(), 1200); };

/* ---------- first screen ---------- */
const TILT = 6.300, tan = Math.tan(TILT * Math.PI / 180);
function seam(el, up, down, h) { el.style.setProperty('--tilt', TILT + 'deg'); el.style.setProperty('--k1', (h / 2 + up) * tan + 'px'); el.style.setProperty('--k2', (h / 2 + down) * tan + 'px'); }
function heroFit() { const d = $('#duo'), s = $('#stage'); if (!d) return; const wide = innerWidth >= 860, h = Math.min(s.offsetHeight * (wide ? .98 : 1.07), s.offsetWidth * 1.72, 800); d.style.setProperty('--h', h + 'px'); d.style.setProperty('--sh2', s.offsetHeight + 'px'); seam(d, wide ? 0 : 54, wide ? 0 : 340, s.offsetHeight); }
async function hero(first) {
  D = null; glow(); show(`<h1>${t('h1')}</h1><p>${t('h1p')}</p><button class="btn" data-go="pick">${t('go')}</button><div class="tiny">${t('demo')} <button data-about>${t('about')}</button> · <button data-shop>${t('shop')}</button></div>`, 'hero');
  devs.innerHTML = `<div id="duo"><div class="half o"><div class="ph"><img src="img/hero_i12.webp" alt="${t('oldT')}" style="width:100%;height:100%"><img class="hck" src="img/hero_ck.webp" alt=""></div></div><div class="half n"><div class="ph"><img src="img/hero_i17.webp" alt="${t('newT')}" style="width:100%;height:100%"></div></div><div id="seam"><i></i><span class="tag a">${t('oldT')}</span><span class="tag z">${t('newT')}</span></div><div id="knob" role="slider" tabindex="0" aria-label="${t('oldT')} / ${t('newT')}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">${I.lr}</div></div>`;
  const d = $('#duo'), k = $('#knob'), me = ++run; heroFit(); const set = v => { d.style.setProperty('--s', Math.max(-12, Math.min(112, v))); k.setAttribute('aria-valuenow', Math.round(v)); };
  let on = false; const grab = e => { on = true; run++; d.classList.remove('swing', 'sweep', 'drop', 'whole'); d.setPointerCapture(e.pointerId); move(e); }, move = e => { if (on) { const r = d.getBoundingClientRect(); set((e.clientX - r.x) / r.width * 100); } };
  d.onpointerdown = grab; d.onpointermove = move; d.onpointerup = d.onpointercancel = () => { on = false; }; k.onkeydown = e => { const m = { ArrowLeft: -6, ArrowRight: 6 }[e.key]; if (m) { run++; d.classList.remove('swing', 'sweep'); set((parseFloat(getComputedStyle(d).getPropertyValue('--s')) || 50) + m); } };
  ['i12'].forEach(preload);
  if (calm || !first) return set(50);
  k.style.opacity = 0; await Promise.race([Promise.all($$('img', d).map(i => i.decode().catch(() => {}))), wait(4000)]); if (me !== run) return k.style.opacity = '';
  d.classList.add('drop', 'whole'); await wait(585); d.classList.remove('whole'); const b = d.getBoundingClientRect(); FX.glass(b.width * .64, 60 + b.height * .22, 60); $('#app').classList.add('quake'); setTimeout(() => $('#app').classList.remove('quake'), 420);
  await wait(900); k.style.transition = 'opacity .4s'; k.style.opacity = ''; if (me !== run) return; d.classList.remove('drop'); d.classList.add('sweep'); set(-8); await wait(1350); if (me !== run) return; set(50); await wait(1300); if (me !== run) return; d.classList.remove('sweep'); d.classList.add('swing');
}

/* ---------- which phone ---------- */
function pick() {
  devs.querySelector('#duo')?.remove(); dev(S.old, true); D.face(0); D.keep = true; D.rest = 0; glow(S.old); clear();
  show(`<h2>${t('pick')}</h2><div class="rail" role="group" aria-label="${t('pick')}">${Object.keys(P.old).map(id => `<button class="pk" data-old="${id}" aria-pressed="${id === S.old}"><img src="${src(id, 'm')}" width="54" height="96" alt=""><b>${PHONES[id].name}</b><span>${t('upto')} <span class="num">${P.old[id]}</span></span></button>`).join('')}</div><button class="btn" data-go="0">${t('start')}</button><div class="tiny"><a style="color:inherit;display:inline-block;padding:8px" target="_blank" rel="noopener" href="https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(S.L ? 'Hi, what is my phone worth? Model: ' : 'مرحبا، بكم بتاخدوا جهازي؟ النوع: ')}">${t('other')}</a></div>`); centre('[data-old][aria-pressed=true]', false);
}
// the row of phones slides so the chosen one sits in the middle
function centre(sel, smooth = true) { const r = $('.rail'), b = $(sel, r || panel); if (r && b) r.scrollBy({ left: b.getBoundingClientRect().x + b.offsetWidth / 2 - r.getBoundingClientRect().x - r.offsetWidth / 2, behavior: smooth && !calm ? 'smooth' : 'instant' }); }
const clear = () => { S.ans = [null, null, null, null]; if (D?.front) D.el.className = D.el.className.replace(/ (broken|scr|back1|back2|bat|low|sto)\b/g, ''); };

/* ---------- the four questions: the phone itself takes the damage ---------- */
function ask(i) {
  const q = ASK[i]; dev(S.old, true); D.rest = q.side; D.keep = true; D.face(q.side, 1000); glow(S.old); D.el.classList.remove('bat', 'sto', 'low'); if (Math.abs(q.side - (ASK[i - 1]?.side ?? 0)) > 1) SND.whoosh();
  show(`<div class="dots">${ASK.map((_, k) => `<i style="--f:${k < i ? 1 : 0}"></i>`).join('')}</div><div class="pr"><span>${t('now')}</span><span style="display:flex;align-items:flex-end;gap:8px;padding:0"><b id="odo"></b><span class="jod">${t('jod')}</span></span></div><div><h2>${tr(q.q)}</h2>${q.hint ? `<p class="hint">${tr(q.hint)}</p>` : ''}</div><div class="opts">${q.opts.map((o, k) => { const d = diff(S.old, i, k); return `<button class="opt" data-opt="${k}" aria-pressed="${S.ans[i] === k}">${tr(o.t)}<small>${d ? (d < 0 ? '−' : '+') + Math.abs(d) : ''}</small></button>`; }).join('')}</div><button class="btn" id="nx" data-go="${i < 3 ? i + 1 : 'price'}" ${S.ans[i] == null ? 'disabled' : ''}>${t(i < 3 ? 'next' : 'see')}</button>`);
  odo = new Odo($('#odo'), value()); requestAnimationFrame(() => requestAnimationFrame(() => $$('.dots i')[i]?.style.setProperty('--f', S.ans[i] == null ? .5 : 1))); if (S.ans[i] != null) setTimeout(() => S.step === i && effect(i, S.ans[i], true), 700);
}
async function effect(i, k, quiet) {
  const c = D.el.classList, me = D; await D.face(ASK[i].side, 500); if (me !== D || S.step !== i || S.ans[i] !== k) return;
  if (i === 0) { const was = c.contains('broken'); c.toggle('broken', k === 2); c.toggle('scr', k === 1); if (quiet) return;
    if (k === 2 && !was) { const [x, y] = D.at(.76, .2); D.hit(); FX.glass(x, y); SND.crack(); navigator.vibrate?.([30, 40, 60]); $('#app').classList.add('quake'); setTimeout(() => $('#app').classList.remove('quake'), 420); $('#flood').animate([{ opacity: .55 }, { opacity: 0 }], 350); } else if (k === 1) { FX.dust(...D.at(.5, .45)); SND.scratch(); } else SND.good(); }
  if (i === 1) { const v = ASK[1].opts[k].v, u = $('.u-bat', D.el); u.style.setProperty('--c', ['#1f8f63', '#b9791a', '#b5341f'][k]); u.style.setProperty('--v', c.contains('bat') ? v : 100); $('b', u).textContent = v + '%'; $('small', u).textContent = t('health'); c.add('bat'); c.remove('low'); requestAnimationFrame(() => requestAnimationFrame(() => u.style.setProperty('--v', v * .82 - k * 14))); if (k === 2) setTimeout(() => S.ans[1] === 2 && S.step === 1 && c.add('low'), 300); if (!quiet) k ? SND.drain() : SND.good(); }
  if (i === 2) { c.toggle('back1', k >= 1); c.toggle('back2', k === 2); if (!quiet) { if (k) { FX.dust(...D.at(.5, .5), 20 + k * 30, '#d9e6ea'); SND.scratch(); if (k === 2) { D.hit(); setTimeout(() => SND.scratch(), 260); } } else SND.good(); } }
  if (i === 3) { const n = [4, 5, 7][k], r = [6, 8, 12][k], u = $('.u-sto', D.el), col = ['#f1dcc0', '#9fe3bd', '#7cc4e8', '#ffb98a', '#d9b8ff', '#fff6e4']; u.style.setProperty('--n', n); u.innerHTML = Array.from({ length: n * r }, (_, j) => `<s style="--i:${j};--c:${col[(j * 7 + (j / n | 0) * 3) % 6]}"></s>`).join(''); c.add('sto'); if (!quiet) SND.pops(); }
}
function answer(k) {
  const i = S.step, before = value(); if (S.ans[i] === k) return; S.ans[i] = k; $$('.opt').forEach((b, j) => b.setAttribute('aria-pressed', j === k)); $('#nx').disabled = false; $$('.dots i')[i].style.setProperty('--f', 1); effect(i, k);
  const v = value(); setTimeout(() => { if (S.step !== i) return; odo.set(v); chip(v - before); }, i === 0 && k === 2 ? 260 : 120);
}

/* ---------- the price ---------- */
function price() {
  dev(S.old, true); glow(S.old); D.el.classList.remove('bat', 'sto', 'low'); D.keep = true; D.rest = 0; D.turn(Math.round(D.a / 360) * 360 + 360, 1500); SND.whoosh();
  show(`<div class="pr" style="--fs:96px"><span>${t('worth')}</span><span style="display:flex;align-items:flex-end;gap:8px;padding:0"><b id="odo"></b><span class="jod">${t('jod')}</span></span></div><div class="sum">${rows()}</div><p class="hint">${t('after')}</p><div class="two" style="grid-template-columns:1.35fr 1fr"><button class="btn" data-go="choose">${t('swap')}</button><button class="btn line" data-cash>${t('cash')}</button></div>`);
  odo = new Odo($('#odo'), 0); setTimeout(() => { odo.set(value()); }, 500); setTimeout(() => { if (S.step !== 'price') return; SND.good(); const r = $('#stage'); FX.gold(r.offsetWidth / 2, r.offsetHeight * .75); }, 1150);
}
const rows = () => ASK.map((q, i) => { const d = diff(S.old, i, S.ans[i]); return `<div><b>${tr(q.label)}</b><span>${tr(q.opts[S.ans[i]].t)}</span><span class="num">${d ? (d < 0 ? '−' : '+') + Math.abs(d) : '0'}</span></div>`; }).join('');

/* ---------- the new phone ---------- */
const news = () => Object.keys(P.new).filter(id => id !== S.old);
function choose(dir = 1, keep) {
  if (!news().includes(S.neu)) S.neu = news()[0]; S.cash = false; const arrive = D?.id !== S.neu || D.old; dev(S.neu, false, dir); D.keep = false; if (arrive) { D.a = -180 * dir; D.draw(); D.turn(180 * dir + (dir < 0 ? 360 : 0), 1500); } glow(S.neu);
  if (!keep) { show(`<div class="nm"><button class="ib" data-mv="-1" aria-label="${t('prev')}">${I.back}</button><div><h2></h2><span class="num cnt"></span></div><button class="ib" data-mv="1" aria-label="${t('nextp')}"><span style="display:grid;transform:scaleX(-1)">${I.back}</span></button></div><div class="rail sm" role="group" aria-label="${t('choose')}">${news().map(id => `<button class="pk" data-neu="${id}" aria-label="${PHONES[id].name}"><img src="${src(id, 'n')}" width="36" height="64" alt=""></button>`).join('')}</div><div class="seg">${G.map((g, i) => `<button data-gb="${i}" class="num">${g}</button>`).join('')}</div><div class="sum"><div><b class="num" id="np"></b><span class="num" id="nv"></span></div><div><b>${t('minus')}</b><span class="num">−${value()}</span></div></div><div class="pr"><span id="lt"></span><span style="display:flex;align-items:flex-end;gap:8px;padding:0"><b id="odo"></b><span class="jod">${t('jod')}</span></span></div><button class="btn" data-swap>${t('take')}</button>`, 'choose'); odo = new Odo($('#odo'), newPrice()); }
  $('.nm h2').textContent = PHONES[S.neu].name; $('.cnt').textContent = `${news().indexOf(S.neu) + 1} / ${news().length}`; $$('[data-neu]').forEach(b => b.setAttribute('aria-pressed', b.dataset.neu === S.neu)); centre(`[data-neu=${S.neu}]`, keep); $('#np').textContent = `${PHONES[S.neu].name}, ${G[S.gb]}`; $('#nv').textContent = newPrice(); $$('[data-gb]').forEach((b, i) => b.setAttribute('aria-pressed', i === S.gb)); $('#lt').textContent = t(left() < 0 ? 'owed' : 'left'); setTimeout(() => S.step === 'choose' && odo.set(Math.abs(left())), keep ? 60 : 650);
}
function move(d) { const n = news(); S.neu = n[(n.indexOf(S.neu) + d + n.length) % n.length]; SND.whoosh(); choose(d, true); }

/* ---------- the swap ---------- */
async function swap() {
  S.code = 'R' + (100 + Math.random() * 900 | 0); const w = document.createElement('div'); w.id = 'swap'; const cr = ['', `<img src="${src(S.old, 's1')}" alt="">`, `<img src="${src(S.old, 'ck')}" alt="">`][S.ans[0]];
  w.innerHTML = `<div class="side o"><div><img src="${src(S.old, 'f')}" alt="">${cr}</div></div><div class="side n" style="--glow:${PHONES[S.neu].glow};--deep:${PHONES[S.neu].deep}"><div><img src="${src(S.neu, 'f')}" alt=""></div></div><i class="ln"></i>`; seam(w, 0, 0, innerHeight); w.style.setProperty('--s', 112); document.body.append(w);
  w.animate([{ opacity: 0 }, { opacity: 1 }], 250); await wait(650); SND.sweep(); setTimeout(() => SND.good(), 1100); navigator.vibrate?.(20); w.style.setProperty('--s', -12); if (!calm) $('.n>div', w).animate([{ scale: .86 }, { scale: 1 }], { duration: 1700, easing: 'cubic-bezier(.16,1,.3,1)' }); await wait(1750); go('book'); FX.gold($('#stage').offsetWidth / 2, $('#stage').offsetHeight * .8, 80); w.classList.add('end'); await wait(520); w.remove();
}

/* ---------- reservation ---------- */
const ticket = () => { const n = S.cash ? value() : Math.abs(left()); return `<div class="tick"><div class="code"><span>${t('code')} <span class="num">${S.code}</span></span><span>${T.days[S.L][S.day]}</span></div><div class="sum"><div><b>${t('old')}</b><span class="num">${PHONES[S.old].name}</span><span>${S.cash ? value() : '−' + value()}</span></div>${S.cash ? '' : `<div><b>${t('new')}</b><span class="num">${PHONES[S.neu].name}, ${G[S.gb]}</span><span>${newPrice()}</span></div>`}</div><div class="pr"><span>${t(S.cash ? 'cashL' : left() < 0 ? 'owed' : 'left')}</span><span style="display:flex;align-items:flex-end;gap:8px;padding:0"><b id="odo"></b><span class="jod">${t('jod')}</span></span></div></div>`; };
function book() {
  if (S.cash) dev(S.old, true); else dev(S.neu, false); D.keep = true; D.rest = 0; D.face(0); glow(S.cash ? S.old : S.neu); const n = S.cash ? value() : Math.abs(left());
  show(`${ticket()}<h2 style="font-size:19px">${t('when')}</h2><div class="seg">${T.days[S.L].map((d, i) => `<button data-day="${i}" aria-pressed="${i === S.day}">${d}</button>`).join('')}</div><input type="text" id="nmi" maxlength="40" autocomplete="given-name" aria-label="${t('name')}" placeholder="${t('name')}" required aria-required="true" value="${esc(S.name)}"><p id="nerr" role="alert"></p><a class="btn" id="send" target="_blank" rel="noopener">${I.wa}${t('send')}</a>`); odo = new Odo($('#odo'), n); link();
}
// no name, no reservation
function named() { const i = $('#nmi'); if (!i || S.name.trim()) return true; i.setAttribute('aria-invalid', 'true'); i.setAttribute('aria-describedby', 'nerr'); $('#nerr').textContent = t('need'); i.focus(); if (!calm) i.animate([0, -7, 6, -4, 0].map(x => ({ transform: `translateX(${x}px)` })), 320); return false; }
function text() { const L = S.L, a = ASK.map((q, i) => `${q.label[L]}: ${q.opts[S.ans[i]].t[L]}`).join(L ? ', ' : '، '), j = t('jod'), who = S.name.trim(); return [L ? `Hi ${SHOP.name[1]}${who ? `, this is ${who}` : ''}. Reservation ${S.code}` : `مرحبا ${SHOP.name[0]}${who ? `، معك ${who}` : ''}. حجز رقم ${S.code}`, `${t('old')}: ${PHONES[S.old].name} (${a}) = ${value()} ${j}`, S.cash ? `${t('cashL')}: ${value()} ${j}` : `${t('new')}: ${PHONES[S.neu].name}, ${G[S.gb]} = ${newPrice()} ${j}`, S.cash ? '' : `${t(left() < 0 ? 'owed' : 'left')}: ${Math.abs(left())} ${j}`, `${L ? "Coming" : "الموعد"}: ${T.days[L][S.day]}`].filter(Boolean).join('\n'); }
const link = () => { const a = $('#send'); if (a) a.href = `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text())}`; };
function sent() { const R = store.get('ranneh:reqs') || []; if (!R.some(r => r.code === S.code)) { R.unshift({ code: S.code, at: Date.now(), old: S.old, ans: [...S.ans], value: value(), neu: S.cash ? null : S.neu, gb: S.gb, price: S.cash ? 0 : newPrice(), day: S.day, name: S.name.trim(), st: 0 }); store.set('ranneh:reqs', R.slice(0, 40)); } setTimeout(() => go('done'), 350); }
function done() { if (S.cash) dev(S.old, true); else dev(S.neu, false); D.keep = false; D.turn(Math.round(D.a / 360) * 360 + 360, 1800); SND.good(); show(`<h2 style="font-size:28px;text-align:center">${t('ok')}</h2><p class="hint" style="text-align:center;font-size:16px">${t('okp')}</p>${ticket()}<a class="btn" id="send" target="_blank" rel="noopener">${I.wa}${t('wag')}</a><button class="btn line" data-again>${t('again')}</button>`); odo = new Odo($('#odo'), S.cash ? value() : Math.abs(left())); link(); }

/* ---------- moving between screens ---------- */
const BACK = { pick: 'hero', 0: 'pick', 1: 0, 2: 1, 3: 2, price: 3, choose: 'price', book: () => S.cash ? 'price' : 'choose' };
function go(s, first) { if (/^\d$/.test(s)) s = +s; S.step = s; run++; $('#back').hidden = !(s in BACK); $('#logo').hidden = false; if (s !== 'hero') $('#duo')?.remove(); else $$('.dev').forEach(e => e.remove()); typeof s === 'number' ? ask(s) : ({ hero: () => hero(first), pick, price, choose: () => choose(), book, done })[s](); if (!first && s !== 'hero') fit(); $$('.dev').forEach(e => e._d?.draw()); }
function chrome() { document.documentElement.lang = S.L ? 'en' : 'ar'; document.documentElement.dir = S.L ? 'ltr' : 'rtl'; $('#logo').innerHTML = I.logo + tr(SHOP.name); $('#lang').textContent = S.L ? 'عربي' : 'English'; $('#back').innerHTML = I.back; $('#back').setAttribute('aria-label', t('back')); $('#snd').innerHTML = sound ? I.on : I.off; $('#snd').setAttribute('aria-label', t('sound')); $('#snd').setAttribute('aria-pressed', sound); }
const repaint = () => { chrome(); if (!$('#shop').hidden) shopDraw(); const a = S.step; if (a === 'hero') hero(); else if (a === 'price') { price(); } else go(a); };
$('#lang').onclick = e => { S.L ^= 1; store.set('ranneh:me', { L: S.L }); const r = e.currentTarget.getBoundingClientRect(); document.documentElement.style.setProperty('--lx', r.x + r.width / 2 + 'px'); document.startViewTransition && !calm ? document.startViewTransition(repaint) : repaint(); };
$('#snd').onclick = () => { sound = !sound; store.set('ranneh:sound', sound); chrome(); SND.tap(); };
$('#back').onclick = () => { const b = BACK[S.step]; SND.tap(); go(typeof b === 'function' ? b() : b); };
$('#logo').onclick = e => { e.preventDefault(); clear(); go('hero'); };
panel.addEventListener('input', e => { if (e.target.id === 'nmi') { S.name = e.target.value; if (S.name.trim()) { e.target.removeAttribute('aria-invalid'); $('#nerr').textContent = ''; } link(); } });
panel.addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset; if (b.id === 'send') { if (S.step !== 'book') return; if (!named()) return e.preventDefault(); return sent(); } if (!('opt' in d)) SND.tap();
  if ('go' in d) go(d.go); else if ('old' in d) { if (d.old === S.old) return; const K = Object.keys(P.old), dir = K.indexOf(d.old) > K.indexOf(S.old) ? 1 : -1; S.old = d.old; dev(S.old, true, dir); D.keep = true; D.turn(360, 1300); glow(S.old); SND.whoosh(); $$('.pk').forEach(p => p.setAttribute('aria-pressed', p.dataset.old === S.old)); centre('[data-old][aria-pressed=true]'); }
  else if ('neu' in d) { if (d.neu === S.neu) return; const n = news(), dir = n.indexOf(d.neu) > n.indexOf(S.neu) ? 1 : -1; S.neu = d.neu; SND.whoosh(); choose(dir, true); }
  else if ('opt' in d) answer(+d.opt); else if ('mv' in d) move(+d.mv); else if ('gb' in d) { S.gb = +d.gb; choose(1, true); SND.pops(); } else if ('swap' in d) swap(); else if ('cash' in d) { S.cash = true; S.code = 'R' + (100 + Math.random() * 900 | 0); go('book'); }
  else if ('day' in d) { S.day = +d.day; $$('[data-day]').forEach((x, i) => x.setAttribute('aria-pressed', i === S.day)); $('.tick .code>span:last-child').textContent = T.days[S.L][S.day]; link(); } else if ('again' in d) { clear(); S.name = ''; go('pick'); } else if ('shop' in d) location.hash = 'shop';
  if ('about' in d) { const a = $('#about'), c = (n, u, l) => `<a href="https://sketchfab.com/3d-models/${l}" target="_blank" rel="noopener" class="num">${n} (${u})</a>`; a.innerHTML = `<h2>${t('about')}</h2><p>${S.L ? '3D models from Sketchfab, licensed CC BY 4.0. We changed the screens, the lighting and the damage.' : 'مجسّمات من Sketchfab برخصة CC BY 4.0، وغيّرنا الشاشات والإضاءة والكسور.'}</p><p>${CREDITS.map(x => c(...x)).join('<br>')}</p><button class="btn" onclick="this.closest('dialog').close()">${S.L ? 'Close' : 'إغلاق'}</button>`; a.showModal(); }
});
// swipe the new phone away to see the next one is on the arrows; keyboard does it too
addEventListener('keydown', e => { if (S.step === 'choose' && !$('#swap') && /^Arrow(Left|Right)$/.test(e.key)) move(e.key === 'ArrowRight' ? 1 : -1); });
let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { fit(); FX.size(); }, 60); }); new ResizeObserver(() => fit()).observe($('#stage'));
addEventListener('storage', e => { if (e.key === 'ranneh:prices') { loadPrices(); if (S.step !== 'done' && S.step !== 'hero') go(S.step); } });
chrome(); go('hero', true);
