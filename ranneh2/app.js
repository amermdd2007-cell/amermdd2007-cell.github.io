/* رنّة: المحل، صفحة الجهاز، تسعير الجهاز القديم، والحجز */
const T = {
  heroG: ['موبايلات جديدة ومستعملة، مفحوصة ومكفولة', 'New and used phones, checked and covered'], hero: ['صار عنا', 'Now in store'], from: ['من', 'From'], jod: ['دينار', 'JOD'], view: ['شوف الجهاز', 'View phone'], what: ['كم سعر جهازي القديم؟', 'What is my old phone worth?'],
  nShop: ['الأجهزة', 'Phones'], nTrade: ['بدّل جهازك', 'Trade in'], sound: ['الصوت', 'Sound'],
  trH: ['جهازك القديم إله سعر.', 'Your old phone has a price.'], trP: ['جاوب على أربع أسئلة وبتعرف قديش بندفعلك فيه. بعدها بينخصم من سعر أي جهاز بتختاره.', 'Answer four questions to see what we pay for it. Then it comes off the price of any phone you choose.'], trS: ['جهازك', 'Your phone'], trB: ['احسب السعر', 'Get the price'], upto: ['لحد', 'up to'],
  trD: ['مخصوم من كل الأسعار.', 'taken off every price.'], change: ['جهاز تاني', 'Another phone'], drop: ['شيل الخصم', 'Remove it'], seeAll: ['شوف الأسعار', 'See the prices'],
  all: ['الكل', 'All'], a: ['آيفون', 'iPhone'], s: ['سامسونج', 'Samsung'], o: ['غيرهم', 'Others'], brand: ['الشركة', 'Brand'], cond: ['الحالة', 'Condition'], any: ['جديد ومستعمل', 'New and used'], cn: ['جديد', 'New'], cu: ['مستعمل', 'Used'], sort: ['الترتيب', 'Sort'], so: [['اختيار المحل', 'السعر: الأقل أولاً', 'السعر: الأعلى أولاً'], ['Our pick', 'Price: low to high', 'Price: high to low']], none: ['ما في أجهزة بهالاختيار.', 'No phones match.'], showAll: ['اعرض الكل', 'Show all'],
  with: ['بعد جهازك', 'With your phone'], youget: ['بنرجعلك', 'We give you'], price: ['السعر', 'Price'], stor: ['الذاكرة', 'Storage'], wN: ['جديد، مسكّر بالكرتونة، وكفالته سنة.', 'New and sealed, with a one-year warranty.'], wU: ['مستعمل، مفحوص بالمحل، وكفالته 3 شهور.', 'Used, checked in the shop, with a 3-month warranty.'],
  photos: ['الصورة', 'Photo'], spin: ['لفّه 360°', 'Turn it 360°'], reserve: ['احجزه', 'Reserve'], less: ['عندك جهاز قديم؟ نزّل السعر', 'Have an old phone? Lower the price'], yours: ['جهازك', 'Your phone'], left: ['المطلوب منك', 'You pay'], back2: ['إلك عنا', 'You get back'],
  why: [[['كفالة مكتوبة', 'سنة للجديد و3 شهور للمستعمل.'], ['فحص قدامك', 'كل جهاز مستعمل بنفحصه وإنت واقف.'], ['حجز بدون دفع', 'بتحجز عالواتساب وبتدفع بالمحل.']], [['Written warranty', 'One year on new phones, 3 months on used.'], ['Checked in front of you', 'We test every used phone while you watch.'], ['Reserve without paying', 'Book on WhatsApp and pay in the shop.']]],
  of: ['من 4', 'of 4'], now: ['سعره هلأ', 'Worth now'], next: ['التالي', 'Next'], see: ['شوف السعر', 'See the price'], rep: ['تقييم جهازك', 'Your valuation'], pay: ['بندفعلك', 'We pay you'], base: ['السعر وهو سليم', 'In perfect condition'], after: ['السعر النهائي بعد ما نفحصه بالمحل.', 'The final price is set after we check it in the shop.'], apply: ['اخصمه من سعر جهاز جديد', 'Use it toward another phone'], applyOne: ['اخصمه من', 'Take it off'], cash: ['بدي المبلغ كاش', 'I want cash'],
  bk: ['تأكيد الحجز', 'Confirm your reservation'], when: ['يوم الزيارة', 'Visit day'], days: [['اليوم', 'بكرا', 'بعد بكرا'], ['Today', 'Tomorrow', 'In two days']], name: ['الاسم', 'Name'], need: ['اكتب اسمك عشان نحجزلك الجهاز.', 'Type your name so we can hold it for you.'], send: ['احجز عالواتساب', 'Reserve on WhatsApp'], code: ['رقم الحجز', 'Reservation'], cashL: ['بتاخد كاش', 'Cash for you'],
  ok: ['حجزك جاهز', 'Your reservation is ready'], okp: ['ابعت الرسالة عالواتساب، وبنستناك بالمحل.', 'Send the WhatsApp message and we will see you in the shop.'], wag: ['افتح الواتساب', 'Open WhatsApp'], home: ['رجوع للمحل', 'Back to the shop'], back: ['رجوع', 'Back'], close: ['إغلاق', 'Close'], new: ['الجديد', 'New phone'], old: ['القديم', 'Old phone'], total: ['المبلغ', 'Total'], health: ['صحة البطارية', 'Battery health'],
  demo: ['نموذج تجريبي من وصلة. الأسعار والكفالة للعرض.', 'A demo by Wasla. Prices and warranty are samples.'], about: ['صور الأجهزة', 'Phone images'], shop: ['دخول صاحب المحل', 'Owner login'],
};
const saved = store.get('ranneh3:me') || {};
const S = { L: saved.L === 1 ? 1 : 0, step: null, old: null, ans: [null, null, null, null], neu: null, gb: 0, day: 0, name: '', cash: false, code: '', br: 'all', cond: 'all', sort: 0 };
let TR = null, D, odo, run = 0;     // TR: the old phone whose price is taken off everything
const t = k => T[k][S.L], tr = a => a[S.L], G = ['128GB', '256GB', '512GB'], panel = $('#panel'), devs = $('#devs'), flow = $('#flow'), root = document.documentElement;
const draft = () => worth(S.old, S.ans), listP = () => dv(S.neu).price + EXTRA[S.gb], need = p => p - (TR ? TR.v : 0), left = () => need(listP());
const num = n => `<span class="num">${n}</span>`, money = n => `${num(n)} ${t('jod')}`, sgn = d => d ? (d < 0 ? '−' : '+') + Math.abs(d) : '0';
const X = { close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>', ok: '<svg viewBox="0 0 24 24"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>' };
// studio photo of a phone; for phones the owner photographed the same studio is built around the cut-out
function scene(d, cls = '', lazy = true) { const b = d.pf && !d.base ? null : d.base || d.id; return b ? `<span class="sc ${cls}"><img src="img/${b}_s.webp" ${lazy ? 'loading="lazy"' : ''} alt=""></span>` : `<span class="sc mk ${cls}" style="--t:${d.tint}"><img class="k" src="${d.pb}" alt=""><img class="q" src="${d.pf}" alt=""></span>`; }

/* ---------- the shop ---------- */
function home() {
  root.lang = S.L ? 'en' : 'ar'; root.dir = S.L ? 'ltr' : 'rtl'; document.title = S.L ? 'Ranneh phones' : 'رنّة للموبايلات';
  $('#top').innerHTML = `<a class="logo" href="#" data-top>${tr(SHOP.name)}</a><nav><button data-to="shopw">${t('nShop')}</button><button data-to="trade">${t('nTrade')}</button></nav><button id="snd"></button><button id="lang">${S.L ? 'عربي' : 'English'}</button>`; sndIcon();
  const h = dv('i17'), d = h.price && !h.hide && CAT.some(c => c.id === 'i17') ? h : null; $('#turn').setAttribute('aria-label', 'iPhone 17 Pro Max');
  if (d) $('.ht').innerHTML = `<div><p>${t('hero')}</p><h1>${esc(d.name)}</h1><p class="hp">${TR ? `${t('with')} ${money(Math.max(0, need(d.price)))}` : `${t('from')} ${money(d.price)}`}</p></div><div class="hb"><button class="btn wh" data-dev="${d.id}">${t('view')}</button><button class="btn gh" data-to="trade">${t('what')}</button></div>`;
  else $('.ht').innerHTML = `<div><h1 class="gen">${t('heroG')}</h1></div><div class="hb"><button class="btn wh" data-to="shopw">${t('seeAll')}</button><button class="btn gh" data-to="trade">${t('what')}</button></div>`;
  trade(); bar(); grid();
  $('#why').innerHTML = T.why[S.L].map(w => `<div><h3>${w[0]}</h3><p>${w[1]}</p></div>`).join('');
  $('#foot').innerHTML = `<b class="logo">${tr(SHOP.name)}</b><p>${tr(SHOP.hours)}</p><p class="fl"><button data-about>${t('about')}</button><button data-shop>${t('shop')}</button></p><small>${t('demo')}</small>`;
}
const sndIcon = () => { const b = $('#snd'); b.innerHTML = sound ? I.on : I.off; b.setAttribute('aria-label', t('sound')); b.setAttribute('aria-pressed', sound); };
function trade() {
  const L = buys(), e = $('#trade'); e.hidden = !L.length; if (!L.length) return; if (!L.some(d => d.id === S.old)) S.old = (L.find(d => d.id === 'i12') || L[0]).id;
  e.innerHTML = `<div class="ti"><img src="img/old.webp" loading="lazy" alt=""></div><div class="tx">${TR ? `<h2>${esc(dv(TR.old).name)}: ${money(TR.v)}</h2><p>${t('trD')}</p><div class="tb"><button class="btn wh" data-to="shopw">${t('seeAll')}</button><button class="btn gh" data-sell>${t('change')}</button><button class="lk" data-untrade>${t('drop')}</button></div>` : `<h2>${t('trH')}</h2><p>${t('trP')}</p><div class="tf"><label><span>${t('trS')}</span><select id="osel">${L.map(d => `<option value="${d.id}" ${d.id === S.old ? 'selected' : ''}>${esc(d.name)}</option>`).join('')}</select></label><button class="btn wh" data-sell>${t('trB')}</button></div><p class="up2" id="omax"></p>`}</div>`; omax();
}
const omax = () => { const e = $('#omax'); if (e) e.innerHTML = `${t('pay')} ${t('upto')} ${money(dv(S.old).buy)}`; };
function bar() {
  const A = sells(), have = new Set(A.map(d => d.br)), sel = (id, lab, o, v) => `<label class="sl"><span class="sr">${lab}</span><select id="${id}">${o.map(([k, n]) => `<option value="${k}" ${String(v) === String(k) ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`; if (S.br !== 'all' && !have.has(S.br)) S.br = 'all';
  $('#bar').innerHTML = `<h2>${t('nShop')}</h2><div class="fs"><div class="seg" role="group" aria-label="${t('brand')}">${['all', 'a', 's', 'o'].filter(k => k === 'all' || have.has(k)).map(k => `<button data-br="${k}" aria-pressed="${S.br === k}">${t(k)}</button>`).join('')}</div>${sel('fc', t('cond'), [['all', t('any')], ['new', t('cn')], ['used', t('cu')]], S.cond)}${sel('fs', t('sort'), T.so[S.L].map((n, i) => [i, n]), S.sort)}</div>`;
}
const priceOf = d => { const n = need(d.price); return TR ? `<span class="p"><b class="o"></b> ${t('jod')}</span><small>${n < 0 ? t('youget') : t('with')} <s class="num">${d.price}</s></small>` : `<span class="p"><b class="o"></b> ${t('jod')}</span><small>${t(d.cond === 'new' ? 'cn' : 'cu')}</small>`; };
let odos = {};
function grid(fromV) {
  const L = sells().filter(d => (S.br === 'all' || d.br === S.br) && (S.cond === 'all' || d.cond === S.cond)); if (+S.sort) L.sort((a, b) => (a.price - b.price) * (+S.sort === 1 ? 1 : -1)); odos = {};
  $('#grid').innerHTML = L.length ? L.map(d => `<button class="card" data-dev="${d.id}">${scene(d)}<span class="ci"><span class="cn">${esc(d.name)}</span>${priceOf(d)}</span></button>`).join('') : `<p class="no">${t('none')} <button class="lk" data-all>${t('showAll')}</button></p>`;
  $$('#grid .card').forEach((c, i) => { const d = dv(c.dataset.dev), v = Math.abs(need(d.price)), o = new Odo($('.o', c), fromV ? d.price : v); o.el.classList.add('o'); odos[d.id] = o; if (fromV) setTimeout(() => o.set(v), 500 + Math.min(i, 8) * 70); }); reveal();
}
const seen = new IntersectionObserver(E => E.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
const reveal = () => $$('.card').forEach(c => seen.observe(c));
const scrollToId = (id, smooth = true) => { const e = $('#' + id); scrollTo({ top: e.getBoundingClientRect().top + scrollY - 56, behavior: smooth && !calm ? 'smooth' : 'instant' }); };

/* ---------- first screen: the phone turns as it arrives, and as you scroll ---------- */
const HF = Array(48), HN = 48; let hp = 0, hint = true;
function hdraw(f) { let i = Math.max(0, Math.min(HN - 1, Math.round(f))); for (let d = 0; d < HN; d++) { const m = HF[i - d] || HF[i + d]; if (m) { if (m !== hdraw.m) { $('#turn').getContext('2d').drawImage(m, 0, 0, 900, 1280); hdraw.m = m; } return; } } }
function hero() {
  const load = i => new Promise(ok => { const m = new Image(); m.onload = () => { HF[i] = m; ok(); }; m.onerror = ok; m.src = `img/h${String(i).padStart(2, '0')}.webp`; });
  load(calm ? 47 : 0).then(() => { hdraw(calm ? 47 : 0); $('#turn').classList.add('on'); });
  Promise.all(Array.from({ length: HN }, (_, i) => load(i))).then(() => { if (calm) return hdraw(47); const t0 = performance.now(), f = n => { const k = Math.min(1, (n - t0) / 2600); hp = (1 - (1 - k) ** 3) * 47; hscroll(); k < 1 ? requestAnimationFrame(f) : hint = false; }; requestAnimationFrame(f); });
}
function hscroll() { const r = $('#hero').getBoundingClientRect(), k = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - innerHeight * .55))); if (k < 1) hdraw(hp * (1 - k)); $('#top').classList.toggle('sol', r.bottom < 60); }
function spinHero(ms) { if (calm) return; const t0 = performance.now(), f = n => { const k = Math.min(1, (n - t0) / ms), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; hp = Math.abs(1 - 2 * e) * 47; hscroll(); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }
addEventListener('scroll', hscroll, { passive: true });

/* ---------- full-screen pages ---------- */
function openFlow(step, card) {
  const im = card && $('.sc', card), go1 = () => { flow.hidden = false; $('#home').inert = true; root.classList.add('lock'); D = null; devs.innerHTML = ''; go(step); };
  if (im && document.startViewTransition && !calm) { im.style.viewTransitionName = 'shot'; const v = document.startViewTransition(() => { im.style.viewTransitionName = ''; go1(); const s = $('#shot .sc'); if (s) s.style.viewTransitionName = 'shot'; }); v.finished.finally(() => { const s = $('#shot .sc'); if (s) s.style.viewTransitionName = ''; }); } else { go1(); if (!calm) flow.animate([{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' }); }
  $('#shut').focus({ preventScroll: true });
}
async function closeFlow() { if (flow.hidden || flow.dataset.out) return; flow.dataset.out = 1; S.step = null; run++; if (!calm) await flow.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(24px)' }], { duration: 220, easing: 'ease-in' }).finished; delete flow.dataset.out; flow.hidden = true; root.classList.remove('lock'); $('#home').inert = false; devs.innerHTML = ''; $('#shot').innerHTML = ''; D = null; if (S.neu) $(`#grid [data-dev="${S.neu}"]`)?.focus({ preventScroll: true }); }
const show = (html, cls = '') => { panel.className = cls; panel.innerHTML = html; panel.scrollTop = 0; flow.scrollTop = 0; };
const fit = () => { const s = $('#stage'); if (flow.hidden) return; devs.style.setProperty('--h', Math.min(s.offsetHeight * .97, s.offsetWidth * 1.55, 800) + 'px'); $$('.dev').forEach(e => e._d?.draw()); };
function dev(id, old) { $('#shot').innerHTML = ''; flow.dataset.v = 'dev'; if (D?.id === id && D.old === old && D.el.isConnected) return D; devs.innerHTML = ''; D = new Dev(devs, id, old); D.old = old; D.el._d = D; if (!calm) D.el.animate([{ opacity: 0, scale: .96 }, { opacity: 1, scale: 1 }], { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' }); fit(); return D; }
const shot = id => { devs.innerHTML = ''; D = null; flow.dataset.v = 'shot'; $('#shot').innerHTML = scene(dv(id), '', false); };
const big = (lab, c = '') => `<div class="pr ${c}"><span>${lab}</span><span class="val"><b id="odo"></b> ${t('jod')}</span></div>`;
const rows = L => `<dl class="rows">${L.filter(Boolean).map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>`;

/* ---------- a phone's page ---------- */
function item(keep) {
  const d = dv(S.neu); S.cash = false; if (!keep || !(D || $('#shot .sc'))) shot(S.neu);
  show(`<div><h1 class="num">${esc(d.name)}</h1><p class="cd">${t(d.cond === 'new' ? 'wN' : 'wU')}</p></div><div class="vw seg"><button data-vw="shot">${t('photos')}</button><button data-vw="dev">${t('spin')}</button></div><fieldset><legend>${t('stor')}</legend><div class="seg">${G.map((g, i) => `<button data-gb="${i}" class="num">${g}</button>`).join('')}</div></fieldset>${TR ? rows([[t('price'), `<span id="nv"></span>`], [`${t('yours')} <span class="num">${esc(dv(TR.old).name)}</span>`, num('−' + TR.v)]]) : ''}${!TR && buys().length ? `<button class="btn ln" data-go="pick">${t('less')}</button>` : ''}<div class="bb">${big('<i id="lt"></i>')}<button class="btn" data-book>${t('reserve')}</button></div>`, 'item');
  odo = new Odo($('#odo'), Math.abs(left())); paint();
}
function paint() { $$('[data-gb]').forEach((b, i) => b.setAttribute('aria-pressed', i === S.gb)); $$('[data-vw]').forEach(b => b.setAttribute('aria-pressed', flow.dataset.v === b.dataset.vw)); if ($('#nv')) $('#nv').innerHTML = num(listP()); $('#lt').textContent = t(!TR ? 'price' : left() < 0 ? 'back2' : 'left'); }

/* ---------- valuing the old phone ---------- */
function pick() { const L = buys(); if (!L.length) return closeFlow(); S.ans = [null, null, null, null]; dev(S.old, true); D.face(0); D.keep = true; D.rest = 0;
  show(`<h1>${t('what')}</h1><div class="mods" role="group" aria-label="${t('trS')}">${L.map(d => `<button data-old="${d.id}" aria-pressed="${d.id === S.old}"><img src="${src(d.id, 'n')}" width="27" height="48" alt=""><span class="num">${esc(d.name)}</span><small>${t('upto')} ${num(d.buy)}</small></button>`).join('')}</div><div class="bb"><button class="btn" data-go="0">${t('next')}</button></div>`, 'pick'); $('.mods [aria-pressed=true]')?.scrollIntoView({ block: 'nearest' }); }
function ask(i) {
  const q = ASK[i]; dev(S.old, true); D.rest = q.side; D.keep = true; D.face(q.side, 1000); D.el.classList.remove('bat', 'sto', 'low'); if (Math.abs(q.side - (ASK[i - 1]?.side ?? 0)) > 1) SND.whoosh();
  show(`<div class="stp"><span>${num(i + 1)} ${t('of')}</span><i style="--f:${(i + 1) / 4}"></i></div><div><h1>${tr(q.q)}</h1>${q.hint ? `<p class="cd">${tr(q.hint)}</p>` : ''}</div><div class="opts">${q.opts.map((o, k) => `<button data-opt="${k}" aria-pressed="${S.ans[i] === k}"><i>${X.ok}</i><span>${tr(o.t)}</span><small class="num">${diff(S.old, i, k) ? sgn(diff(S.old, i, k)) : ''}</small></button>`).join('')}</div><div class="bb">${big(t('now'))}<button class="btn" id="nx" data-go="${i < 3 ? i + 1 : 'price'}" ${S.ans[i] == null ? 'disabled' : ''}>${t(i < 3 ? 'next' : 'see')}</button></div>`, 'ask');
  odo = new Odo($('#odo'), draft()); if (S.ans[i] != null) setTimeout(() => S.step === i && effect(i, S.ans[i], true), 700);
}
async function effect(i, k, quiet) {
  const c = D.el.classList, me = D; await D.face(ASK[i].side, 500); if (me !== D || S.step !== i || S.ans[i] !== k) return;
  if (i === 0) { const was = c.contains('broken'); c.toggle('broken', k === 2); c.toggle('scr', k === 1); if (quiet) return; if (k === 2 && !was) { FX.glass(...D.at(.76, .2), 26); SND.crack(); D.hit(); } else if (k === 1) SND.scratch(); }
  if (i === 1) { const v = ASK[1].opts[k].v, u = $('.u-bat', D.el); u.style.setProperty('--c', ['#1f8f5a', '#b9791a', '#b5341f'][k]); u.style.setProperty('--v', c.contains('bat') ? v : 100); $('b', u).textContent = v + '%'; $('small', u).textContent = t('health'); c.add('bat'); requestAnimationFrame(() => requestAnimationFrame(() => u.style.setProperty('--v', v * .82 - k * 14))); }
  if (i === 2) { c.toggle('back1', k >= 1); c.toggle('back2', k === 2); if (!quiet && k) SND.scratch(); }
}
function answer(k) { const i = S.step; if (S.ans[i] === k) return; S.ans[i] = k; $$('[data-opt]').forEach((b, j) => b.setAttribute('aria-pressed', j === k)); $('#nx').disabled = false; SND.tap(); effect(i, k); odo.set(draft()); }
function price() {
  dev(S.old, true); D.el.classList.remove('bat', 'sto', 'low'); D.keep = true; D.rest = 0; D.face(0); const one = S.neu && dv(S.neu);
  show(`<div><h1>${t('rep')}</h1><p class="cd num">${esc(dv(S.old).name)}</p></div>${rows([[t('base'), num(dv(S.old).buy)], ...ASK.map((q, i) => [`${tr(q.label)}: ${tr(q.opts[S.ans[i]].t)}`, num(sgn(diff(S.old, i, S.ans[i])))])])}<p class="cd">${t('after')}</p><button class="btn ln" data-cash>${t('cash')}</button><div class="bb">${big(t('pay'))}<button class="btn" data-apply>${one ? `${t('applyOne')} <span class="num">${esc(one.name)}</span>` : t('apply')}</button></div>`, 'price');
  odo = new Odo($('#odo'), dv(S.old).buy); setTimeout(() => { if (S.step === 'price') { odo.set(draft()); SND.good(); } }, 450);
}
async function apply() { TR = { old: S.old, ans: [...S.ans], v: draft() }; if (S.neu) { home(); return go('item'); } await closeFlow(); S.br = S.cond = 'all'; S.sort = 0; home(); grid(true); scrollToId('shopw', false); }

/* ---------- reservation ---------- */
const newCode = () => S.code = 'R' + (100 + Math.random() * 900 | 0);
const sumNow = () => S.cash ? draft() : Math.abs(left()), sumLab = () => t(S.cash ? 'cashL' : !TR ? 'total' : left() < 0 ? 'back2' : 'left');
const ticket = () => rows([[t('code'), num(S.code)], !S.cash && [`<span class="num">${esc(dv(S.neu).name)}, ${G[S.gb]}</span>`, num(listP())], (S.cash || TR) && [`${t('old')}: <span class="num">${esc(dv(S.cash ? S.old : TR.old).name)}</span>`, num(S.cash ? draft() : '−' + TR.v)]]) + big(sumLab());
function view() { if (S.cash) { dev(S.old, true); D.keep = true; D.face(0); } else if (!$('#shot .sc')) shot(S.neu); }
function book() { view(); show(`<h1>${t('bk')}</h1>${ticket()}<fieldset><legend>${t('when')}</legend><div class="seg">${T.days[S.L].map((d, i) => `<button data-day="${i}" aria-pressed="${i === S.day}">${d}</button>`).join('')}</div></fieldset><label class="fl2"><span>${t('name')}</span><input type="text" id="nmi" maxlength="40" autocomplete="given-name" required aria-required="true" value="${esc(S.name)}"></label><p id="nerr" role="alert"></p><div class="bb"><a class="btn" id="send" target="_blank" rel="noopener">${I.wa}${t('send')}</a></div>`, 'book'); odo = new Odo($('#odo'), sumNow()); link(); }
function named() { const i = $('#nmi'); if (!i || S.name.trim()) return true; i.setAttribute('aria-invalid', 'true'); i.setAttribute('aria-describedby', 'nerr'); $('#nerr').textContent = t('need'); i.focus(); return false; }
function text() { const L = S.L, j = t('jod'), who = S.name.trim(), o = S.cash ? { old: S.old, ans: S.ans, v: draft() } : TR, a = o && ASK.map((q, i) => `${q.label[L]}: ${q.opts[o.ans[i]].t[L]}`).join(L ? ', ' : '، ');
  return [L ? `Hi ${SHOP.name[1]}${who ? `, this is ${who}` : ''}. Reservation ${S.code}` : `مرحبا ${SHOP.name[0]}${who ? `، معك ${who}` : ''}. حجز رقم ${S.code}`, !S.cash && `${t('new')}: ${dv(S.neu).name}, ${G[S.gb]}, ${t(dv(S.neu).cond === 'new' ? 'cn' : 'cu')} = ${listP()} ${j}`, o && `${t('old')}: ${dv(o.old).name} (${a}) = ${o.v} ${j}`, `${sumLab()}: ${sumNow()} ${j}`, `${t('when')}: ${T.days[L][S.day]}`].filter(Boolean).join('\n'); }
const link = () => { const a = $('#send'); if (a) a.href = `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text())}`; };
function sent() { const R = store.get('ranneh3:reqs') || [], o = S.cash ? { old: S.old, ans: [...S.ans], v: draft() } : TR; if (!R.some(r => r.code === S.code)) { R.unshift({ code: S.code, at: Date.now(), old: o?.old || null, oldN: o && dv(o.old).name, ans: o?.ans, value: o?.v || 0, neu: S.cash ? null : S.neu, neuN: S.cash ? null : dv(S.neu).name, gb: S.gb, price: S.cash ? 0 : listP(), day: S.day, name: S.name.trim(), st: 0 }); store.set('ranneh3:reqs', R.slice(0, 40)); } setTimeout(() => go('done'), 350); }
function done() { view(); SND.good(); show(`<div><h1>${t('ok')}</h1><p class="cd">${t('okp')}</p></div>${ticket()}<a class="btn" id="send" target="_blank" rel="noopener">${I.wa}${t('wag')}</a><button class="btn ln" data-home>${t('home')}</button>`, 'done'); odo = new Odo($('#odo'), sumNow()); link(); }

const BACK = { pick: () => S.neu ? 'item' : null, 0: () => S.neu ? 'pick' : null, 1: () => 0, 2: () => 1, 3: () => 2, price: () => 3, item: () => null, book: () => S.cash ? 'price' : 'item' };
function go(s) { if (/^\d$/.test(s)) s = +s; S.step = s; flow.dataset.s = typeof s === 'number' ? 'ask' : s; run++; $('#back').style.visibility = BACK[s]?.() != null ? '' : 'hidden'; typeof s === 'number' ? ask(s) : ({ pick, price, item: () => item(), book, done })[s](); fit(); }
const chrome2 = () => { $('#back').innerHTML = I.back; $('#back').setAttribute('aria-label', t('back')); $('#shut').innerHTML = X.close; $('#shut').setAttribute('aria-label', t('close')); $('#ftitle').textContent = tr(SHOP.name); };
const sell = () => { S.neu = null; S.cash = false; S.ans = [null, null, null, null]; openFlow(TR ? 'pick' : 0); };

/* ---------- changing the language: studio light sweeps over the name while the phone turns around ---------- */
let busy = false;
async function swapLang() {
  const to = S.L ^ 1, set = () => { S.L = to; store.set('ranneh3:me', { L: to }); chrome2(); home(); if (S.step != null) go(S.step); if (!$('#shop').hidden) shopDraw(); }; if (busy) return; if (calm) return set(); busy = true;
  const v = $('#veil'), b = $('b', v), a = to ? ['100% 0 0 0', '0 0 0 0', '0 0 100% 0'] : ['100% 0 0 0', '0 0 0 0', '0 0 100% 0'], E = { duration: 560, easing: 'cubic-bezier(.76,0,.24,1)', fill: 'forwards' }; b.textContent = SHOP.name[S.L]; b.className = ''; v.hidden = false; SND.sweep();
  await v.animate({ clipPath: [`inset(${a[0]})`, `inset(${a[1]})`] }, E).finished; b.className = 'out'; await wait(260); b.textContent = SHOP.name[to]; b.dir = to ? 'ltr' : 'rtl'; b.className = 'in'; set(); await wait(820); spinHero(1500); await v.animate({ clipPath: [`inset(${a[1]})`, `inset(${a[2]})`] }, E).finished; v.hidden = true; v.getAnimations().forEach(x => x.cancel()); busy = false;
}

/* ---------- taps ---------- */
$('#back').onclick = () => { const b = BACK[S.step]?.(); SND.tap(); b == null ? closeFlow() : go(b); }; $('#shut').onclick = () => { SND.tap(); closeFlow(); };
document.addEventListener('change', e => { const i = e.target; if (i.id === 'osel') { S.old = i.value; omax(); } else if (i.id === 'fc') { S.cond = i.value; grid(); } else if (i.id === 'fs') { S.sort = +i.value; grid(); } });
document.addEventListener('click', e => {
  const b = e.target.closest('button,[data-top]'); if (!b || b.closest('#shop,#flow')) return; const d = b.dataset;
  if (b.id === 'lang') swapLang(); else if (b.id === 'snd') { sound = !sound; store.set('ranneh3:sound', sound); sndIcon(); SND.tap(); }
  else if ('top' in d) { e.preventDefault(); scrollTo({ top: 0, behavior: calm ? 'instant' : 'smooth' }); } else if ('to' in d) scrollToId(d.to);
  else if ('dev' in d) { SND.tap(); S.neu = d.dev; S.gb = 0; openFlow('item', b.classList.contains('card') ? b : null); } else if ('sell' in d) { SND.tap(); sell(); } else if ('untrade' in d) { TR = null; home(); }
  else if ('br' in d) { SND.tap(); S.br = d.br; $$('[data-br]').forEach(x => x.setAttribute('aria-pressed', x === b)); grid(); } else if ('all' in d) { S.br = S.cond = 'all'; bar(); grid(); }
  else if ('shop' in d) location.hash = 'shop';
  else if ('about' in d) { const a = $('#about'); a.innerHTML = `<h2>${t('about')}</h2><p>${S.L ? '3D models from Sketchfab, licensed CC BY 4.0. We changed the screens, the lighting and the damage.' : 'مجسّمات من Sketchfab برخصة CC BY 4.0، وغيّرنا الشاشات والإضاءة والكسور.'}</p><p>${CREDITS.map(c => `<a href="https://sketchfab.com/3d-models/${c[2]}" target="_blank" rel="noopener" class="num">${c[0]} (${c[1]})</a>`).join('<br>')}</p><button class="btn" onclick="this.closest('dialog').close()">${t('close')}</button>`; a.showModal(); }
});
panel.addEventListener('input', e => { if (e.target.id === 'nmi') { S.name = e.target.value; if (S.name.trim()) { e.target.removeAttribute('aria-invalid'); $('#nerr').textContent = ''; } link(); } });
panel.addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset; if (b.id === 'send') { if (S.step !== 'book') return; if (!named()) return e.preventDefault(); return sent(); } if (!('opt' in d)) SND.tap();
  if ('go' in d) go(d.go); else if ('old' in d) { if (d.old === S.old) return; S.old = d.old; dev(S.old, true); D.keep = true; $$('[data-old]').forEach(p => p.setAttribute('aria-pressed', p.dataset.old === S.old)); }
  else if ('opt' in d) answer(+d.opt); else if ('gb' in d) { S.gb = +d.gb; paint(); odo.set(Math.abs(left())); } else if ('vw' in d) { if (d.vw === 'dev') { dev(S.neu, false); D.a = -60; D.draw(); D.turn(0, 1100); SND.whoosh(); } else shot(S.neu); paint(); }
  else if ('apply' in d) apply(); else if ('book' in d) { newCode(); go('book'); } else if ('cash' in d) { S.cash = true; newCode(); go('book'); }
  else if ('day' in d) { S.day = +d.day; $$('[data-day]').forEach((x, i) => x.setAttribute('aria-pressed', i === S.day)); link(); } else if ('home' in d) { closeFlow(); }
});
addEventListener('keydown', e => { if (e.key === 'Escape' && !flow.hidden) closeFlow(); }); addEventListener('resize', () => { fit(); hscroll(); });
chrome2(); home(); hero(); hscroll();
