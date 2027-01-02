const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const CFG = window.MENU_CFG || {}, { store } = Bus;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const WORDS = {
  table: ['طاولة', 'Table'], pickTable: ['أي طاولة إنت؟', 'Which table are you at?'], pickHint: ['الرقم مكتوب على الكرت اللي على الطاولة', 'The number is on the card at your table'],
  popular: ['الأكثر طلباً', 'Most ordered'], search: ['دوّر على صنف', 'Search the menu'], none: ['ما لقينا صنف بهالاسم', 'Nothing matches that'],
  hot: ['حار', 'Spicy'], veg: ['نباتي', 'Vegetarian'], out: ['خلص اليوم', 'Sold out today'], note: ['ملاحظة للمطبخ، مثلاً: بدون بصل', 'Note for the kitchen, e.g. no onion'],
  add: ['أضف للطلب', 'Add to order'], cart: ['شوف الطلب', 'View order'], yours: ['طلبك', 'Your order'], total: ['المجموع', 'Total'], send: ['ابعت الطلب', 'Send order'], sending: ['عم نبعت الطلب…', 'Sending…'],
  slow: ['النت ضعيف. طلبك محفوظ وبينبعت أول ما يرجع.', 'Weak connection. Your order is saved and will go when it returns.'],
  soldInCart: ['في صنف بطلبك خلص، شيله قبل ما تبعت', 'Something in your order sold out. Remove it to continue'],
  track: ['طلبي', 'My order'], waiter: ['نادي الجرسون', 'Call waiter'], bill: ['اطلب الحساب', 'Ask for the bill'], called: ['وصل، جايين لعندك', 'On our way'],
  more: ['أضف أصناف ثانية', 'Order more'], foot: ['صحتين وعافية', 'Enjoy your meal'], demo: ['نسخة تجريبية. الأصناف والأسعار للعرض.', 'Demo version. Dishes and prices are samples.'],
  dark: ['الوضع الغامق', 'Dark mode'], light: ['الوضع الفاتح', 'Light mode'],
  close: ['إغلاق', 'Close'], less: ['أقل', 'Less'], plus: ['أكثر', 'More'], order: ['طلب', 'Order'],
};
const STATE = {
  sending: [['عم نبعت طلبك', 'Sending your order'], ['خلي الصفحة مفتوحة لحظة', 'Keep this page open a moment'], 6],
  new: [['وصل طلبك للكاش', 'The cashier has your order'], ['رح يأكدوه هلأ', 'They are confirming it now'], 25],
  accepted: [['تأكد طلبك', 'Order confirmed'], ['نزل للمطبخ', 'It is with the kitchen'], 50],
  cooking: [['عم نحضّر أكلك', 'Your food is cooking'], ['ريحته طالعة', 'It already smells good'], 75],
  ready: [['طلبك جاهز', 'Your order is ready'], ['جاي لعندك على الطاولة', 'On its way to your table'], 100],
  done: [['صحتين وعافية', 'Enjoy your meal'], ['نورتونا', 'Thank you for coming'], 100],
  rejected: [['ما قدرنا ناخذ الطلب', 'We could not take this order'], ['نادي الجرسون وبيساعدك', 'Call the waiter and they will help'], 0],
};
const ico = { x: '<svg viewBox="0 0 20 20"><path d="M3 3L17 17M17 3L3 17"/></svg>', plus: '<svg viewBox="0 0 20 20"><path d="M10 3V17M3 10H17"/></svg>', minus: '<svg viewBox="0 0 20 20"><path d="M3 10H17"/></svg>',
  bell: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18H21M5 18A7 7 0 0 1 19 18M12 11V7M9.5 6H14.5"/></svg>' };

const urlTable = parseInt(CFG.table || new URLSearchParams(location.search).get('t'));
const okTable = n => Number.isInteger(n) && n >= 1 && n <= SHOP.tables;
const session = store.get('menu:me') || {};
let L = session.lang === 1 ? 1 : 0;
let table = okTable(urlTable) ? urlTable : (okTable(session.table) ? session.table : 0);
// a phone scanning another table's card starts a fresh basket
let cart = session.table === table && Array.isArray(session.cart) ? session.cart.filter(l => byId[l?.i]) : [];
let mine = (session.table === table && Array.isArray(session.mine) ? session.mine : []).filter(id => typeof id === 'string');
let out = new Set(), focusOrder = null, unsent = new Set(), called = {};
const t = k => WORDS[k][L];
const save = () => store.set('menu:me', { lang: L, table, cart, mine });
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

/* ---------- drawing ---------- */
const priceOf = it => `<span class="price">${money(it.price, L)}</span>`;
const tags = it => it.tags.filter(x => x !== 'top').map(x => `<span class="tag ${x}">${t(x)}</span>`).join('');
const row = (it, n) => `<div class="row ${out.has(it.id) ? 'off' : ''}" style="--i:${n % 4 * 70}ms" data-item="${it.id}" role="button" tabindex="0"><div><h3>${it.name[L]}</h3><p>${it.desc[L]}</p>${out.has(it.id) ? `<span class="gone">${t('out')}</span>` : priceOf(it) + tags(it)}</div><div class="pic"><img src="${img(it.id)}" alt="" loading="lazy" width="124" height="124"><span class="plus">${ico.plus}</span></div></div>`;
const reveal = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.replace('pre', 'in'); reveal.unobserve(e.target); } }), { rootMargin: '0px 0px -4% 0px' });

function drawMenu(animate = true) {
  const norm = s => s.toLowerCase().replace(/[\u064B-\u0652]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').trim();
  const q = norm($('#q').value), hit = it => !q || norm([...it.name, ...it.desc].join(' ')).includes(q);
  $('#menu').innerHTML = CATS.map(c => { const l = ITEMS.filter(i => i.cat === c.id && hit(i)); return l.length ? `<section id="c-${c.id}"><h2>${c.name[L]}</h2><div class="rows">${l.map(row).join('')}</div></section>` : ''; }).join('') || `<p class="none">${t('none')}</p>`;
  if (animate && !q && !calm) $$('.row').forEach(r => { r.classList.add('pre'); reveal.observe(r); });
  spy();
}
function drawPage(animate = true) {
  document.documentElement.lang = L ? 'en' : 'ar'; document.documentElement.dir = L ? 'ltr' : 'rtl';
  document.title = `${SHOP.name[L]} | ${L ? 'Menu' : 'المنيو'}`;
  $('#shopName').textContent = SHOP.name[L]; $('#shopLine').textContent = SHOP.line[L];
  $('#langBtn').textContent = L ? 'العربية' : 'English'; $('#popTitle').textContent = t('popular');
  $('#q').placeholder = t('search'); $('#q').setAttribute('aria-label', t('search')); $('#foot').textContent = t('foot'); $('#demoNote').textContent = t('demo');
  $('#rail').innerHTML = ITEMS.filter(i => i.tags.includes('top') && !out.has(i.id)).map(it => `<button class="card" data-item="${it.id}"><img src="${img(it.id)}" alt="" width="150" height="150"><b>${it.name[L]}</b>${priceOf(it)}</button>`).join('');
  $('#tabs').innerHTML = CATS.map(c => `<button data-cat="${c.id}">${c.name[L]}</button>`).join('') + '<i></i>';
  themeLabel(); drawTable(); drawMenu(animate); drawDock();
}
const themeLabel = () => $('#themeBtn').setAttribute('aria-label', Theme.dark() ? t('light') : t('dark'));
const drawTable = () => $('#tableBtn').innerHTML = table ? `${t('table')} <b>${table}</b>` : t('pickTable');
const count = () => cart.reduce((s, l) => s + l.q, 0);
const active = () => mine.map(id => Bus.get('o/' + id)).filter(o => o && !o.paid);
function drawDock(bump) {
  const n = count(), a = active();
  $('#dock').innerHTML = (table ? `<button class="go call" data-act="call" aria-label="${t('waiter')}">${ico.bell}</button>` : '') + (a.length ? `<button class="go track" data-act="track">${t('track')}</button>` : '')
    + (n ? `<button class="go cart" data-act="cart"><span class="count">${n}</span><span>${t('cart')}</span><span>${money(total(cart), L)}</span></button>` : '');
  if (n && !(bump === 'new')) $('#dock .cart').style.animation = 'none';
  if (bump && n) { const c = $('#dock .count'); c.classList.add('bump'); }
}

/* ---------- category tabs follow the scroll ---------- */
let cur = '';
function spy() {
  const secs = $$('main section'); if (!secs.length) return;
  const line = $('.bar').getBoundingClientRect().bottom + 60;
  let s = secs[0]; for (const x of secs) if (x.getBoundingClientRect().top <= line) s = x;
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) s = secs.at(-1);
  const b = $(`[data-cat="${s.id.slice(2)}"]`), i = $('#tabs i');
  $$('#tabs button').forEach(x => x.setAttribute('aria-current', x === b));
  i.style.width = b.offsetWidth - 20 + 'px'; i.style.transform = `translateX(${b.offsetLeft + 10}px)`;
  if (cur !== s.id) { cur = s.id; const r = $('#tabs'); r.scrollTo({ left: b.offsetLeft - r.clientWidth / 2 + b.offsetWidth / 2, behavior: calm ? 'auto' : 'smooth' }); }
}
let tick = 0;
addEventListener('scroll', () => tick ||= requestAnimationFrame(() => { tick = 0; spy(); if (scrollY < 700 && !calm) $('.stage').style.setProperty('--spin', scrollY * .16); }), { passive: true });
addEventListener('resize', spy);

/* ---------- motion ---------- */
function fly(from, to, { size = .25, spin = 360, arc = 120, ms = 750, host = document.body } = {}) {
  if (calm || !from || !to) return Promise.resolve();
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), c = new Image();
  c.src = from.src; c.className = 'fly'; c.style.width = a.width + 'px'; host.append(c);
  const end = b.width ? { x: b.x + b.width / 2 - a.width / 2, y: b.y + b.height / 2 - a.width / 2 } : { x: innerWidth / 2 - a.width / 2, y: innerHeight - a.width };
  const mid = { x: (a.x + end.x) / 2, y: Math.min(a.y, end.y) - arc };
  const at = p => { const q = 1 - p; return `translate(${q * q * a.x + 2 * q * p * mid.x + p * p * end.x}px,${q * q * a.y + 2 * q * p * mid.y + p * p * end.y}px) rotate(${spin * p}deg) scale(${1 + (size - 1) * p})`; };
  return c.animate([...Array(21)].map((_, i) => ({ transform: at(i / 20) })), { duration: ms, easing: 'cubic-bezier(.45,.05,.4,1)' }).finished.catch(() => {}).then(() => c.remove());
}
// ceramic tiles cover the page, the language changes behind them, then they turn away
let wiping = false;
async function wipe(change) {
  if (wiping) return; if (calm) return change();
  wiping = true;
  const w = document.createElement('div'), cols = innerWidth > 700 ? 12 : 6, size = innerWidth / cols, rows = Math.ceil(innerHeight / size);
  w.className = 'wipe'; w.style.gridTemplate = `repeat(${rows},${size}px)/repeat(${cols},${size}px)`;
  w.innerHTML = `<i><svg viewBox="0 0 40 40" width="64%"><path d="M20 2C25 11 29 15 38 20C29 25 25 29 20 38C15 29 11 25 2 20C11 15 15 11 20 2Z" fill="#fff"/></svg></i>`.repeat(rows * cols);
  document.body.append(w);
  const go = (a, b) => Promise.all([...w.children].map((el, n) => el.animate([a, b], { duration: 380, delay: (n % cols + Math.floor(n / cols)) * 26, fill: 'both', easing: 'cubic-bezier(.3,0,.2,1)' }).finished));
  try { await go({ transform: 'scale(0) rotate(-90deg)' }, { transform: 'scale(1.02) rotate(0)' }); change(); await go({ transform: 'scale(1.02) rotate(0)' }, { transform: 'scale(0) rotate(90deg)' }); }
  finally { w.remove(); wiping = false; }
}
function confetti(host) {
  if (calm) return; const r = host.getBoundingClientRect();
  for (let i = 0; i < 34; i++) {
    const e = document.createElement('i'); e.className = 'fly'; e.style.cssText = `width:12px;height:18px;border-radius:0 90% 0 90%;background:${['#ffc52e', '#fff', '#8fd257', '#1d3fbb'][i % 4]}`;
    host.closest('dialog').append(e);
    const x = r.x + r.width / 2, y = r.y + r.height / 2, a = Math.random() * 6.28, d = 90 + Math.random() * 170;
    e.animate([{ transform: `translate(${x}px,${y}px) scale(0)` }, { transform: `translate(${x + Math.cos(a) * d}px,${y + Math.sin(a) * d - 70}px) rotate(${a * 200}deg)`, offset: .45 }, { transform: `translate(${x + Math.cos(a) * d * 1.2}px,${y + 380}px) rotate(${a * 420}deg)`, opacity: 0 }], { duration: 1700 + Math.random() * 700, easing: 'cubic-bezier(.15,.7,.4,1)' }).finished.catch(() => {}).then(() => e.remove());
  }
}
let toastT; const toast = m => { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 2600); };

/* ---------- sheets ---------- */
const open = d => { if (!d.open) d.showModal(); };
const close = d => new Promise(ok => { if (!d.open) return ok(); if (calm) { d.close(); return ok(); } d.classList.add('closing'); setTimeout(() => { d.classList.remove('closing'); d.close(); ok(); }, 230); });
$$('dialog').forEach(d => { d.addEventListener('cancel', e => { e.preventDefault(); close(d); }); d.addEventListener('click', e => { if (e.target === d || e.target.closest('.x')) close(d); }); });
const X = () => `<button class="x" aria-label="${t('close')}">${ico.x}</button>`;
const stepper = (n, act = '') => `<div class="step" ${act}><button data-d="-1" aria-label="${t('less')}">${ico.minus}</button><b>${n}</b><button data-d="1" aria-label="${t('plus')}">${ico.plus}</button></div>`;

let draft = null;
function openItem(id, from) {
  if (out.has(id)) return toast(t('out'));
  const it = byId[id]; draft = { i: id, q: 1, n: '', o: (it.mods || []).map(g => g.pick === 'one' ? [0] : []) };
  const d = $('#itemDlg');
  d.innerHTML = `${X()}<div class="dish tiles"><img src="${img(id)}" alt="" width="290" height="290"></div><div class="pad"><h2>${it.name[L]}</h2><p>${it.desc[L]}</p>${tags(it)}
    ${(it.mods || []).map((g, k) => `<fieldset><legend>${g.name[L]}</legend>${g.opts.map((o, x) => `<label class="opt"><input type="${g.pick === 'one' ? 'radio' : 'checkbox'}" name="g${k}" data-g="${k}" value="${x}" ${g.pick === 'one' && !x ? 'checked' : ''}><span>${o[0][L]}</span>${o[1] ? `<em>+ ${money(o[1], L)}</em>` : ''}</label>`).join('')}</fieldset>`).join('')}
    <textarea id="note" rows="1" maxlength="140" placeholder="${t('note')}" aria-label="${t('note')}"></textarea></div>
    <div class="buy">${stepper(1)}<button class="go" id="addBtn"><span>${t('add')}</span><span id="addSum">${money(unit(draft), L)}</span></button></div>`;
  open(d); d.scrollTop = 0;
  const big = d.querySelector('.dish img');
  if (from && !calm) {
    // the plate flies from the list to its place, so the sheet unrolls in place instead of sliding
    d.style.animation = 'none';
    const a = from.getBoundingClientRect(), b = big.getBoundingClientRect();
    d.animate([{ clipPath: 'inset(100% 0 0 0 round 32px)' }, { clipPath: 'inset(0 0 0 0 round 32px)' }], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' });
    big.animate([{ transform: `translate(${a.x + a.width / 2 - b.x - b.width / 2}px,${a.y + a.height / 2 - b.y - b.height / 2}px) rotate(-150deg) scale(${a.width / b.width})` }, { transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.16,1,.3,1)' });
    setTimeout(() => d.style.animation = '', 720);
  }
}
$('#itemDlg').addEventListener('input', e => {
  if (e.target.id === 'note') return draft.n = e.target.value;
  const k = e.target.dataset.g; draft.o[k] = [...$('#itemDlg').querySelectorAll(`[data-g="${k}"]:checked`)].map(x => +x.value);
  $('#addSum').innerHTML = money(unit(draft) * draft.q, L);
});
$('#itemDlg').addEventListener('click', async e => {
  const s = e.target.closest('[data-d]');
  if (s) { draft.q = Math.min(20, Math.max(1, draft.q + +s.dataset.d)); s.parentNode.querySelector('b').textContent = draft.q; $('#addSum').innerHTML = money(unit(draft) * draft.q, L); }
  if (e.target.closest('#addBtn') && draft) {
    const l = draft; draft = null; l.n = l.n.trim();
    const pic = $('#itemDlg .dish img'), ghost = pic.cloneNode(), r = pic.getBoundingClientRect(), first = !count();
    Object.assign(ghost.style, { position: 'fixed', left: r.x + 'px', top: r.y + 'px', width: r.width + 'px', visibility: 'hidden' }); document.body.append(ghost);
    const same = cart.find(c => c.i === l.i && c.n === l.n && JSON.stringify(c.o) === JSON.stringify(l.o));
    if (same) same.q = Math.min(20, same.q + l.q); else cart.push(l);
    save(); await close($('#itemDlg'));
    if (first) drawDock('new');
    await fly(ghost, $('#dock .count')); ghost.remove(); drawDock(true);
  }
});

function drawCart() {
  const d = $('#cartDlg');
  if (!cart.length) { close(d); return; }
  const sold = cart.some(l => out.has(l.i));
  d.innerHTML = `${X()}<div class="pad"><h2>${t('yours')}</h2><p>${table ? `${t('table')} ${table}` : ''}</p>${cart.map((l, i) => `<div class="line ${out.has(l.i) ? 'off' : ''}"><img src="${img(l.i)}" alt=""><div><b>${byId[l.i].name[L]}</b><p>${out.has(l.i) ? t('out') : esc([...picks(l, L), l.n].filter(Boolean).join('، '))}</p><span class="price">${money(unit(l) * l.q, L)}</span></div>${stepper(l.q, `data-line="${i}"`)}</div>`).join('')}
    <div class="sum"><span>${t('total')}</span><span>${money(total(cart), L)}</span></div></div><div class="buy"><button class="go mid" id="sendBtn">${t('send')}</button></div>`;
  $('#sendBtn').onclick = () => { if (sold) return toast(t('soldInCart')); if (!table) return pickTable(sendOrder); sendOrder(); };
}
$('#cartDlg').addEventListener('click', e => {
  const b = e.target.closest('[data-d]'); if (!b) return;
  const i = +b.closest('[data-line]').dataset.line; cart[i].q = Math.min(20, cart[i].q + +b.dataset.d);
  if (cart[i].q < 1) cart.splice(i, 1); save(); drawCart(); drawDock();
});

/* ---------- orders ---------- */
async function sendOrder() {
  if (!cart.length) return;                       // a second tap finds the basket already empty
  const o = cleanOrder({ id: uid(), table, lines: cart, status: 'new', rev: 1, at: Date.now() });
  cart = []; mine.push(o.id); save();
  focusOrder = o.id; unsent.add(o.id);
  await close($('#cartDlg'));
  deliver(o); drawDock(); showOrder();
}
// the order is on this phone before it is sent, and is sent again after a reload; its id keeps it single
function deliver(o) {
  unsent.add(o.id);
  const slow = setTimeout(() => toast(t('slow')), 9000);
  Bus.put('o/' + o.id, o).then(() => { unsent.delete(o.id); store.set('sent:' + o.id, 1); if (focusOrder === o.id) showOrder(true); }).catch(() => {}).finally(() => clearTimeout(slow));
}
let shown = '';
function showOrder(update) {
  const list = active(); if (!list.length) return close($('#orderDlg'));
  const o = list.find(x => x.id === focusOrder) || list.at(-1); focusOrder = o.id;
  const d = $('#orderDlg'); if (update && !d.open) return;
  const s = unsent.has(o.id) && o.status === 'new' ? 'sending' : o.status, [h, p, pct] = STATE[s], step = ['new', 'accepted', 'cooking', 'ready'].indexOf(o.status === 'done' ? 'ready' : o.status);
  const key = [o.id, s, L, list.length, called.waiter, called.bill].join(); if (update && key === shown) return;
  const prev = shown.split(',')[1]; shown = key;
  d.innerHTML = `${X()}<div class="trk tiles" data-s="${s}" role="status"><div class="ring"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.9"/><circle class="on" cx="18" cy="18" r="15.9" pathLength="100" style="stroke-dashoffset:${100 - (update && STATE[prev] ? STATE[prev][2] : 0)}"/></svg><img src="${img(o.lines[0].i)}" alt=""><div class="steam"><i></i><i></i><i></i></div></div><h2>${h[L]}</h2><p>${p[L]}</p></div>
    <div class="pad">${list.length > 1 ? `<div class="ordTabs">${list.map(x => `<button data-o="${x.id}" aria-pressed="${x === o}">${t('order')} ${orderNo(x.id)}</button>`).join('')}</div>` : ''}
    ${s === 'rejected' ? '' : `<ol class="steps">${[['وصل', 'Received'], ['تأكد', 'Confirmed'], ['بالمطبخ', 'Cooking'], ['جاهز', 'Ready']].map((x, i) => `<li class="${s !== 'sending' && i <= step ? 'ok' : ''}">${x[L]}</li>`).join('')}</ol>`}
    ${o.lines.map(l => `<div class="line"><img src="${img(l.i)}" alt=""><div><b>${byId[l.i].name[L]}</b><p>${esc([...picks(l, L), l.n].filter(Boolean).join('، '))}</p></div><b>× ${l.q}</b></div>`).join('')}
    <div class="sum"><span>${t('total')} · ${t('order')} ${orderNo(o.id)}</span><span>${money(total(o.lines), L)}</span></div>
    <div class="two">${['waiter', 'bill'].map(k => `<button class="alt" data-call="${k}" ${called[k] ? 'disabled' : ''}>${called[k] ? t('called') : t(k)}</button>`).join('')}</div></div>
    <div class="buy"><button class="go mid" data-more>${t('more')}</button></div>`;
  open(d); requestAnimationFrame(() => requestAnimationFrame(() => { const c = d.querySelector('.on'); if (c) c.style.strokeDashoffset = 100 - pct; }));
  if (s === 'ready' && prev !== 'ready') { setTimeout(() => confetti(d.querySelector('.ring')), 250); navigator.vibrate?.([80, 60, 80]); }
}
function call(kind) {
  if (called[kind]) return toast(t('called'));
  called[kind] = uid(); Bus.put('c/' + called[kind], { id: called[kind], table, kind, status: 'open', rev: 1, at: Date.now() }).catch(() => {});
  toast(t('called')); if ($('#orderDlg').open) showOrder(true);
}
$('#orderDlg').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.o) { focusOrder = b.dataset.o; showOrder(); } if (b.dataset.call) call(b.dataset.call); if ('more' in b.dataset) close($('#orderDlg'));
});

function pickTable(then) {
  const d = $('#tableDlg');
  d.innerHTML = `${X()}<div class="pad"><h2>${t('pickTable')}</h2><p>${t('pickHint')}</p><div class="keys">${[...Array(SHOP.tables)].map((_, i) => `<button style="--n:${i}" aria-pressed="${i + 1 === table}">${i + 1}</button>`).join('')}</div></div>`;
  open(d); d.querySelector('.keys').onclick = async e => { const n = +e.target.textContent; if (!okTable(n)) return; table = n; save(); drawTable(); drawDock(); await close(d); if (typeof then === 'function') then(); };
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const it = e.target.closest('[data-item]'), a = e.target.closest('[data-act]')?.dataset.act, c = e.target.closest('[data-cat]');
  if (it) openItem(it.dataset.item, it.querySelector('img'));
  if (a === 'cart') { drawCart(); open($('#cartDlg')); } if (a === 'track') showOrder(); if (a === 'call') call('waiter');
  if (c) { if ($('#q').value) { $('#q').value = ''; drawMenu(false); } $('#c-' + c.dataset.cat)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); }
});
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.row')) { e.preventDefault(); e.target.click(); } });
$('#q').addEventListener('input', () => { drawMenu(false); const y = $('#menu').getBoundingClientRect().top + scrollY - $('.bar').offsetHeight; if (scrollY > y) scrollTo(0, y); });
$('#langBtn').onclick = () => wipe(() => { L = 1 - L; save(); drawPage(); });
$('#tableBtn').onclick = () => pickTable();
$('#themeBtn').onclick = e => Theme.toggle(e.currentTarget, themeLabel);

$('.stage').innerHTML = [['mixed', '50%', '10px', 'min(74vw,430px)', .1, '0px', '420px'], ['fattoush', '2%', '120px', 'min(46vw,300px)', .28, '-300px', '160px'], ['kunafa', '98%', '100px', 'min(46vw,300px)', .4, '300px', '160px'], ['lemon', '86%', '6px', 'min(25vw,160px)', .55, '240px', '-200px']]
  .map(([id, x, y, w, d, fx, fy]) => `<img src="${img(id)}" alt="" style="--x:${x};--y:${y};--w:${w};--d:${d}s;--fx:${fx};--fy:${fy}">`).join('');
drawPage(); save();

function startBus() {
  Bus.start({
    subs: ['s/stock', ...mine.map(id => 'o/' + id)],
    onRecord(key, rec) {
      if (key === 's/stock') { out = new Set(Array.isArray(rec.out) ? rec.out.filter(i => byId[i]) : []); drawPage(false); if ($('#cartDlg').open) drawCart(); }
      else if (key.startsWith('o/')) { if (!cleanOrder(rec)) return; if (rec.status !== 'new') unsent.delete(rec.id); drawDock(); if ($('#orderDlg').open) { if (rec.id !== focusOrder && rec.status === 'ready') focusOrder = rec.id; showOrder(true); } else if (rec.status === 'ready') { focusOrder = rec.id; showOrder(); } }
      else if (key.startsWith('c/') && rec.status === 'done') { for (const k in called) if (called[k] === rec.id) delete called[k]; if ($('#orderDlg').open) showOrder(true); }
    },
  });
  mine.forEach(id => { const o = Bus.get('o/' + id); if (o?.status === 'new' && !store.get('sent:' + id)) deliver(o); });
}
// the menu is usable first; the messaging library loads after it
if (window.NO_NET || typeof mqtt !== 'undefined') startBus();
else { const s = document.createElement('script'); s.src = 'mqtt.min.js?v=1'; s.onload = s.onerror = startBus; document.body.append(s); }
