const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const CFG = window.MENU_CFG || {}, { store } = Bus;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const WORDS = {
  table: ['طاولة', 'Table'], take: ['سفري', 'Takeaway'], pickTable: ['وين قاعد؟', 'Where are you sitting?'], pickHint: ['الرقم مكتوب على كرت الطاولة', 'The number is on the card at your table'], pickTake: ['بدي ياه سفري', 'I want it to go'],
  make: ['جهّزه على كيفك', 'Make it yours'], again: ['نفس الطلب؟', 'The usual?'], redo: ['عيده', 'Repeat'], redoLong: ['عيد نفس الطلب', 'Order this again'], redoing: ['عم نبعت نفس الطلب', 'Sending the same order'], undo: ['تراجع', 'Undo'], undone: ['لغيناه', 'Cancelled'],
  out: ['خلص اليوم', 'Sold out today'], note: ['ملاحظة للباريستا', 'Note for the barista'], add: ['أضف', 'Add'], cart: ['شوف الطلب', 'View order'], yours: ['طلبك', 'Your order'], total: ['المجموع', 'Total'], send: ['ابعت الطلب', 'Send order'],
  slow: ['النت ضعيف. طلبك محفوظ وبينبعت أول ما يرجع.', 'Weak connection. Your order is saved and will go when it returns.'], soldInCart: ['في صنف بطلبك خلص، شيله قبل ما تبعت', 'Something in your order sold out. Remove it to continue'],
  track: ['طلبي', 'My order'], help: ['شو بتحتاج؟', 'What do you need?'], waiter: ['نادي الجرسون', 'Call the waiter'], bill: ['بدي الحساب', 'Ask for the bill'], waiterOk: ['الجرسون جاي', 'Waiter on the way'], billOk: ['الحساب جاي', 'Bill on the way'], so: ['حسابك لهلأ', 'Your bill so far'],
  more: ['أضف شي كمان', 'Order something else'], foot: ['روّق، إحنا منجيبه لعندك', 'Relax, we will bring it over'], demo: ['نسخة تجريبية. الأصناف والأسعار للعرض.', 'Demo version. Items and prices are samples.'],
  close: ['إغلاق', 'Close'], less: ['أقل', 'Less'], plus: ['أكثر', 'More'], order: ['طلب', 'Order'], number: ['رقمك', 'Your number'],
};
const STATE = { // title, line under it, how full the cup is; the second pair of lines is for takeaway
  sending: [['عم نبعت طلبك', 'Sending your order'], ['خلي الصفحة مفتوحة لحظة', 'Keep this page open a moment'], .06],
  new: [['وصل طلبك للكاش', 'The cashier has your order'], ['رح يأكدوه هلأ', 'They are confirming it now'], .14, ['ادفع عند الكاش ليبلّشوا فيه', 'Pay at the counter and they will start']],
  accepted: [['تأكد طلبك', 'Order confirmed'], ['دورك عند الباريستا قرّب', 'You are next with the barista'], .42],
  cooking: [['الباريستا عم يحضّره', 'The barista is making it'], ['شوف الكوب كيف عم يتعبّى', 'Watch the cup fill up'], .74],
  ready: [['طلبك جاهز', 'Your order is ready'], ['جاي لعندك على الطاولة', 'On its way to your table'], 1, ['استلمه من الكاونتر', 'Pick it up at the counter']],
  done: [['صحتين وعافية', 'Enjoy'], ['ناقصك شي؟ اطلبه من هون', 'Need anything else? Order it here'], 1, ['نورتنا', 'Thanks for stopping by']],
  rejected: [['ما قدرنا ناخذ الطلب', 'We could not take this order'], ['احكي مع الكاش وبيساعدوك', 'Talk to the cashier and they will help'], .06],
};
const ico = { x: '<svg class="i" viewBox="0 0 20 20"><path d="M3 3L17 17M17 3L3 17"/></svg>', plus: '<svg class="i" viewBox="0 0 20 20"><path d="M10 3V17M3 10H17"/></svg>', minus: '<svg class="i" viewBox="0 0 20 20"><path d="M3 10H17"/></svg>',
  bell: '<svg class="i" style="width:27px;height:27px;stroke-width:2.2;stroke-linejoin:round" viewBox="0 0 24 24"><path d="M3 18H21M5 18A7 7 0 0 1 19 18M12 11V7M9.5 6H14.5"/></svg>' };

const query = new URLSearchParams(location.search), urlTable = query.has('take') ? 0 : parseInt(CFG.table ?? query.get('t'));
const okTable = n => Number.isInteger(n) && n >= 0 && n <= SHOP.tables;          // 0 is takeaway
const session = store.get('cafe:me') || {};
let L = session.lang === 1 ? 1 : 0;
let table = okTable(urlTable) ? urlTable : okTable(session.table) ? session.table : null;
// a phone scanning another table's card starts a fresh basket; what it usually orders is kept
let cart = session.table === table ? cleanLines(session.cart) || [] : [], usual = cleanLines(session.usual) || [];
let mine = (session.table === table && Array.isArray(session.mine) ? session.mine : []).filter(id => typeof id === 'string');
let out = new Set(), focusOrder = null, unsent = new Set(), called = {};
const t = k => WORDS[k][L], take = () => table === 0, sep = () => L ? ', ' : '، ';
const save = () => store.set('cafe:me', { lang: L, table, cart, mine, usual });
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const words = l => esc([...picks(l, L), l.n].filter(Boolean).join(sep()));
const thumb = l => `<span class="th" style="--tint:${byId[l.i].tint}"><img src="${pic(l, take())}" alt=""></span>`;

/* ---------- first screen: one cup that refills with each drink ---------- */
const stars = ITEMS.filter(i => i.star); let at = 0, auto = 0, hero;
// the browser's own bar matches the page, in the light and in the dark version
const night = matchMedia('(prefers-color-scheme:dark)'), paintBar = c => $('meta[name=theme-color]').content = night.matches && CSS.supports('color', 'color-mix(in srgb,red,blue)') ? getComputedStyle($('#hero')).backgroundColor : c;
night.addEventListener?.('change', () => paintBar(stars[at].tint));
function show(i, first) {
  const av = stars.filter(s => !out.has(s.id)); if (!av.length) return;
  at = (i + stars.length) % stars.length; while (out.has(stars[at].id)) at = (at + 1) % stars.length;
  const it = stars[at], l = fresh(it.id), h = $('#hero');
  h.style.setProperty('--tint', it.tint); paintBar(it.tint); if (night.matches) setTimeout(() => paintBar(it.tint), 950);   // once the page colour has settled
  const n = $('.now'); n.innerHTML = `<h1 id="nowName">${it.name[L]}</h1><p id="nowDesc">${it.desc[L]}</p>`;
  $('#make').innerHTML = `<span>${t('make')}</span><span>${money(unit(l), L)}</span>`; $('#cup').setAttribute('aria-label', it.name[L]);
  $$('#dots button').forEach((b, k) => b.setAttribute('aria-current', k === at));
  if (first) return; hero.take = take(); hero.set(l, 'drink');
}
const stopAuto = () => { clearInterval(auto); auto = 0; };
function drawDots() { $('#dots').innerHTML = stars.map((s, i) => { const c = look(fresh(s.id)).c; return `<button data-star="${i}" aria-label="${s.name[L]}" ${out.has(s.id) ? 'hidden' : ''}><i style="--a:${rgb(c.c1)};--b:${rgb(c.c3)}"></i></button>`; }).join(''); }
{ let x0 = null, y0 = 0; const h = $('#hero');
  h.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; stopAuto(); });
  h.addEventListener('pointerup', e => { if (x0 === null) return; const d = e.clientX - x0; if (Math.abs(d) > 40 && Math.abs(d) > Math.abs(e.clientY - y0)) show(at + (d > 0 === (document.dir === 'rtl') ? 1 : -1)); else if (e.target.id === 'cup') hero.wave = 14; x0 = null; }); h.addEventListener('pointercancel', () => x0 = null); }

/* ---------- drawing ---------- */
const reveal = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.replace('pre', 'in'); reveal.unobserve(e.target); } }), { rootMargin: '0px 0px -3% 0px' });
const tile = (it, n) => { const off = out.has(it.id); return `<button class="it ${off ? 'off' : ''} ${it.food ? 'food' : ''}" style="--tint:${it.tint};--i:${n % 2 * 80}ms" data-item="${it.id}"><img src="${pic(fresh(it.id), take())}" alt="" width="320" height="400"><b>${it.name[L]}</b><p>${it.desc[L]}</p><span class="pr">${off ? t('out') : `<span>${money(unit(fresh(it.id)), L)}</span><span class="plus">${ico.plus}</span>`}</span></button>`; };
function drawMenu(animate) {
  $('#menu').innerHTML = CATS.map(c => `<section id="c-${c.id}"><h2>${c.name[L]}</h2><div class="grid">${ITEMS.filter(i => i.cat === c.id).map(tile).join('')}</div></section>`).join('');
  if (animate && !calm) $$('.it').forEach(r => { r.classList.add('pre'); reveal.observe(r); });
}
function drawPage(animate = true) {
  document.documentElement.lang = L ? 'en' : 'ar'; document.documentElement.dir = L ? 'ltr' : 'rtl'; document.title = `${SHOP.name[L]} | ${L ? 'Menu' : 'المنيو'}`;
  $('#shopName').textContent = SHOP.name[L]; $('#langBtn').textContent = L ? 'العربية' : 'English'; $('#foot').textContent = t('foot'); $('#demoNote').textContent = t('demo');
  $('#tabs').innerHTML = CATS.map(c => `<button data-cat="${c.id}">${c.name[L]}</button>`).join('');
  drawDots(); show(at, true); drawTable(); drawMenu(animate); drawAgain(); drawDock(); cur = ''; spy();
}
const drawTable = () => $('#tableBtn').innerHTML = table === null ? t('pickTable') : take() ? t('take') : `${t('table')} <b>${table}</b>`;
const count = () => cart.reduce((s, l) => s + l.q, 0);
const mineNow = () => mine.map(id => Bus.get('o/' + id)).filter(Boolean);
const over = o => o.status === 'rejected' || (o.status === 'done' && (o.paid || !o.table));
const active = () => mineNow().filter(o => !over(o));
const owed = () => mineNow().filter(o => o.table && !o.paid && o.status !== 'rejected').reduce((s, o) => s + total(o.lines), 0);
function drawAgain() {
  $('#again').innerHTML = usual.length ? `<div class="again"><div class="pics">${usual.slice(0, 2).map(l => `<img src="${pic(l, take())}" alt="">`).join('')}</div><div><b>${t('again')}</b><p>${usual.map(l => `${l.q > 1 ? l.q + '× ' : ''}${byId[l.i].name[L]}${picks(l, L).length ? ` (${esc(picks(l, L).join(sep()))})` : ''}`).join(sep())}</p></div><button data-act="again">${t('redo')}</button></div>` : '';
}
function drawDock(bump) {
  const n = count(), a = active();
  const past = scrollY > innerHeight * .4; document.body.classList.toggle('has-dock', !!(n || a.length));
  $('#dock').innerHTML = (table && (past || n || a.length) ? `<button class="go icon" data-act="help" aria-label="${t('help')}">${ico.bell}</button>` : '') + (a.length ? `<button class="go track" data-act="track">${take() ? orderNo(a.at(-1).id) : t('track')}</button>` : '')
    + (n ? `<button class="go cart" data-act="cart"><span class="count">${n}</span>${a.length ? '' : `<span>${t('cart')}</span>`}<span>${money(total(cart), L)}</span></button>` : '');
  if (n && bump !== 'new') $('#dock .cart').style.animation = 'none'; if (n && bump) $('#dock .count').classList.add('bump');
}

/* ---------- category buttons follow the scroll ---------- */
let cur = '', tick = 0, wasPast = false;
function spy() {
  const secs = $$('main section'), line = 160; let s = secs[0]; for (const x of secs) if (x.getBoundingClientRect().top <= line) s = x;
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) s = secs.at(-1); if (!s || cur === s.id) return; cur = s.id;
  const b = $(`[data-cat="${s.id.slice(2)}"]`), r = $('#tabs'); $$('#tabs button').forEach(x => x.setAttribute('aria-current', x === b));
  const d = b.getBoundingClientRect(), R = r.getBoundingClientRect(); r.scrollBy({ left: d.x + d.width / 2 - R.x - R.width / 2, behavior: calm ? 'auto' : 'smooth' });
}
addEventListener('scroll', () => tick ||= requestAnimationFrame(() => { tick = 0; spy(); if (scrollY > 80) stopAuto(); const p = scrollY > innerHeight * .4; if (p !== wasPast) { wasPast = p; if (table && !count() && !active().length) drawDock(); } }), { passive: true });

/* ---------- motion ---------- */
function fly(src, from, to) {
  if (calm || !to) return Promise.resolve();
  const b = to.getBoundingClientRect(), c = new Image(); c.src = src; c.className = 'fly'; c.style.width = from.width + 'px'; c.style.height = from.height + 'px'; document.body.append(c);
  const end = { x: b.x + b.width / 2 - from.width / 2, y: b.y + b.height / 2 - from.height / 2 }, mid = { x: (from.x + end.x) / 2, y: from.y - 70 };
  const pos = p => { const q = 1 - p; return `translate(${q * q * from.x + 2 * q * p * mid.x + p * p * end.x}px,${q * q * from.y + 2 * q * p * mid.y + p * p * end.y}px) rotate(${-24 * Math.sin(p * 3.14)}deg) scale(${1 - .88 * p})`; };
  return c.animate([...Array(21)].map((_, i) => ({ transform: pos(i / 20) })), { duration: 720, easing: 'cubic-bezier(.5,.05,.5,1)' }).finished.catch(() => {}).then(() => c.remove());
}
// milk foam rises over the page, the language changes behind it, and it drains away
let foaming = false;
async function foam(change) {
  if (foaming) return; if (calm) return change(); foaming = true; const w = document.createElement('div'); w.className = 'foam'; document.body.append(w);
  try { await w.animate([{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'both' }).finished; change(); await w.animate([{ transform: 'none' }, { transform: 'translateY(-110%)' }], { duration: 620, delay: 60, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'both' }).finished; } finally { w.remove(); foaming = false; }
}
let toastT;
const canPop = 'showPopover' in HTMLElement.prototype; if (!canPop) $('#toast').style.display = 'none';
const lift = () => { if (!canPop) return $('#toast').style.display = 'flex'; const e = $('#toast'); try { e.hidePopover(); } catch {} try { e.showPopover(); } catch {} };
const hush = () => { if (!canPop) return $('#toast').style.display = 'none'; try { $('#toast').hidePopover(); } catch {} };
function toast(m) { if (undoNow) return; const e = $('#toast'); e.className = ''; e.textContent = m; lift(); clearTimeout(toastT); toastT = setTimeout(hush, 2800); }
let undoNow = null;
// the repeat order waits five seconds, so a stray tap can be taken back
function withUndo(text, go) {
  if (undoNow) return; clearTimeout(toastT); const e = $('#toast'); e.className = 'undo'; e.innerHTML = `<span>${text}</span><button>${t('undo')}</button>`; lift();
  const end = ok => { clearTimeout(undoNow); undoNow = null; hush(); ok ? go() : toast(t('undone')); }; undoNow = setTimeout(() => end(true), 5000); e.querySelector('button').onclick = () => end(false);
}

/* ---------- sheets ---------- */
const open = d => { if (!d.open) d.showModal(); };
const close = d => new Promise(ok => { if (!d.open) return ok(); if (calm) { d.close(); return ok(); } d.classList.add('closing'); setTimeout(() => { d.classList.remove('closing'); d.close(); ok(); }, 210); });
$$('dialog').forEach(d => { d.addEventListener('cancel', e => { e.preventDefault(); close(d); }); d.addEventListener('click', e => { if (e.target === d || e.target.closest('.x')) close(d); }); });
const X = () => `<button class="x" aria-label="${t('close')}">${ico.x}</button>`;
const stepper = (n, a = '') => `<div class="step" ${a}><button data-d="-1" aria-label="${t('less')}">${ico.minus}</button><b>${n}</b><button data-d="1" aria-label="${t('plus')}">${ico.plus}</button></div>`;

/* ---------- making a drink ---------- */
let draft = null, lab = null;
const cupIcon = n => `<svg width="${26 + n * 7}" height="${30 + n * 10}" viewBox="0 0 30 40" preserveAspectRatio="none"><path vector-effect="non-scaling-stroke" d="M3 3H27L23 37H7Z"/><path vector-effect="non-scaling-stroke" d="M5 15H25"/></svg>`;
function group(key, k, l) {
  const g = MODS[key];
  return `<fieldset><legend>${g.name[L]}</legend><div class="opts ${key}">${g.opts.map((o, x) => `<label><input type="${g.pick === 'one' ? 'radio' : 'checkbox'}" name="g${k}" data-g="${k}" value="${x}" ${l.o[k].includes(x) ? 'checked' : ''}><span>${key === 'size' ? cupIcon(x) : key === 'sugar' ? `<i>${'<u></u>'.repeat(x)}</i>` : ''}${o[0][L]}${o[1] ? `<em><bdi dir="ltr">+${o[1].toFixed(2)}</bdi></em>` : ''}</span></label>`).join('')}</div></fieldset>`;
}
function openItem(id) {
  if (out.has(id)) return toast(t('out')); stopAuto();
  const it = byId[id], d = $('#itemDlg'); draft = fresh(id);
  d.innerHTML = `${X()}<div class="lab" style="--tint:${it.tint}">${it.food ? `<i class="glow"></i><img src="${sweetURL(id)}" alt="">` : '<canvas width="640" height="800"></canvas>'}</div><div class="scroll"><h2>${it.name[L]}</h2><p>${it.desc[L]}</p>${it.keys.map((k, n) => group(k, n, draft)).join('')}
    <textarea rows="1" maxlength="140" placeholder="${t('note')}" aria-label="${t('note')}"></textarea></div><div class="buy">${stepper(1)}<button class="go" id="addBtn"><span>${t('add')}</span><span id="addSum"><span>${money(unit(draft), L)}</span></span></button></div>`;
  open(d); lab = null;
  if (!it.food) { lab = Live.add(new Cup(d.querySelector('canvas'), draft, { take: take(), zoom: 1.08 })); if (!calm) { lab.n.fill = 0; setTimeout(() => lab?.set(draft, 'drink'), 220); } }
}
const reprice = () => { $('#addSum').innerHTML = `<span class="tick">${money(unit(draft) * draft.q, L)}</span>`; };
$('#itemDlg').addEventListener('input', e => {
  if (!draft) return; if (e.target.matches('textarea')) return draft.n = e.target.value;
  const k = +e.target.dataset.g, key = byId[draft.i].keys[k], before = opt(draft, key); draft = { ...draft, o: draft.o.map(a => [...a]) };
  draft.o[k] = [...$('#itemDlg').querySelectorAll(`[data-g="${k}"]:checked`)].map(x => +x.value);
  const now = opt(draft, key); lab?.set(draft, key === 'shot' && now < before ? 'size' : key, key === 'sugar' ? Math.max(0, now - before) : 0);
  if (key === 'warm') $('#itemDlg .lab').classList.toggle('hot', now === 1);
  navigator.vibrate?.(8); reprice();
});
$('#itemDlg').addEventListener('click', async e => {
  const s = e.target.closest('[data-d]'); if (!draft) return;
  if (s) { draft.q = Math.min(20, Math.max(1, draft.q + +s.dataset.d)); s.parentNode.querySelector('b').textContent = draft.q; reprice(); }
  if (e.target.closest('#addBtn')) {
    const l = draft; draft = null; l.n = l.n.trim(); const from = $('#itemDlg').querySelector('canvas,.lab img').getBoundingClientRect(), first = !count();
    const same = cart.find(c => c.i === l.i && c.n === l.n && JSON.stringify(c.o) === JSON.stringify(l.o)); if (same) same.q = Math.min(20, same.q + l.q); else cart.push(l);
    save(); await close($('#itemDlg')); if (first) drawDock('new'); else drawDock(); await fly(pic(l, take()), from, $('#dock .count')); drawDock(true);
  }
});

/* ---------- basket ---------- */
function drawCart() {
  const d = $('#cartDlg'); if (!cart.length) return close(d);
  d.innerHTML = `${X()}<div class="pad"><h2>${t('yours')}</h2><p>${take() ? t('take') : table ? `${t('table')} ${table}` : ''}</p>${cart.map((l, i) => `<div class="line ${out.has(l.i) ? 'off' : ''}">${thumb(l)}<div><b>${byId[l.i].name[L]}</b><p>${out.has(l.i) ? t('out') : words(l)}</p><span class="p">${money(unit(l) * l.q, L)}</span></div>${stepper(l.q, `data-line="${i}"`)}</div>`).join('')}
    <div class="sum"><span>${t('total')}</span><span>${money(total(cart), L)}</span></div></div><div class="buy"><button class="go mid" id="sendBtn">${t('send')}</button></div>`;
  $('#sendBtn').onclick = () => { if (cart.some(l => out.has(l.i))) return toast(t('soldInCart')); if (table === null) return pickTable(sendCart); sendCart(); };
}
$('#cartDlg').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (!b) return; const i = +b.closest('[data-line]').dataset.line; cart[i].q = Math.min(20, cart[i].q + +b.dataset.d); if (cart[i].q < 1) cart.splice(i, 1); save(); drawCart(); drawDock(); });

/* ---------- orders ---------- */
async function sendCart() { if (!cart.length) return; const l = cart; cart = []; await sendLines(l); }   // a second tap finds the basket already empty
async function sendLines(lines) {
  const o = cleanOrder({ id: uid(), table, lines, status: 'new', rev: 1, at: Date.now() }); if (!o) return;
  mine.push(o.id); usual = o.lines.map(l => ({ ...l })); save(); focusOrder = o.id; unsent.add(o.id); await close($('#cartDlg')); deliver(o); drawDock(); drawAgain(); showOrder();
}
async function repeat(lines) {
  const ok = lines.filter(l => !out.has(l.i)); await Promise.all($$('dialog[open]').map(close));
  if (!ok.length) return toast(t('out'));
  if (ok.length < lines.length) { cart.push(...ok.map(l => ({ ...l }))); save(); drawDock(true); toast(t('soldInCart').split(/[،.]/)[0]); drawCart(); return open($('#cartDlg')); }
  const go = () => withUndo(`${t('redoing')} · ${money(total(lines), L)}`, () => sendLines(lines)); table === null ? pickTable(go) : go();
}
// the order is on this phone before it is sent, and is sent again after a reload; its id keeps it single
function deliver(o) {
  unsent.add(o.id); const slow = setTimeout(() => toast(t('slow')), 9000);
  Bus.put('o/' + o.id, o).then(() => { unsent.delete(o.id); store.set('cafe-sent:' + o.id, 1); if (focusOrder === o.id) showOrder(true); }).catch(() => {}).finally(() => clearTimeout(slow));
}
let shown = '', brew = null;
function showOrder(update) {
  const list = mineNow().filter(o => !over(o) || o.id === focusOrder), d = $('#orderDlg'); if (!list.length) return close(d); if (update && !d.open) return;
  const o = list.find(x => x.id === focusOrder) || list.at(-1); focusOrder = o.id;
  const s = unsent.has(o.id) && o.status === 'new' ? 'sending' : o.status, S = STATE[s], step = ['new', 'accepted', 'cooking', 'ready'].indexOf(o.status === 'done' ? 'ready' : o.status), away = !o.table;
  const key = [o.id, s, L, list.length, called.waiter, called.bill, owed(), o.paid].join(); if (update && key === shown) return; const [pid, prev] = shown.split(','); shown = key;
  const hero = o.lines.find(l => !byId[l.i].food) || o.lines[0], food = byId[hero.i].food, keep = pid === o.id && d.open && d.querySelector('.trk');
  const head = `<h2>${S[0][L]}</h2><p>${(away && S[3] || S[1])[L]}</p>${away && s !== 'rejected' ? `<span class="num" aria-label="${t('number')}">${orderNo(o.id)}</span>` : ''}`;
  const rest = `${list.length > 1 ? `<div class="ordTabs">${list.map(x => `<button data-o="${x.id}" aria-pressed="${x === o}">${t('order')} ${orderNo(x.id)}</button>`).join('')}</div>` : ''}
    ${s === 'rejected' ? '' : `<ol class="steps">${[['وصل', 'Received'], ['تأكد', 'Confirmed'], ['عم يتحضّر', 'Making'], ['جاهز', 'Ready']].map((x, i) => `<li class="${s !== 'sending' && i <= step ? 'ok' : ''}">${x[L]}</li>`).join('')}</ol>`}
    ${o.lines.map(l => `<div class="line">${thumb(l)}<div><b>${byId[l.i].name[L]}</b><p>${words(l)}</p></div><b>× ${l.q}</b></div>`).join('')}
    <div class="sum"><span>${t('total')}</span><span>${money(total(o.lines), L)}</span></div>
    <div class="two" style="grid-template-columns:1fr"><button class="alt" data-again>${t('redoLong')}</button></div>
    ${o.table ? `${mineNow().length > 1 ? `<div class="tab"><span>${t('so')}</span><span>${money(owed(), L)}</span></div>` : ''}<div class="two">${['waiter', 'bill'].map(k => `<button class="alt" data-call="${k}" ${called[k] ? 'disabled' : ''}>${called[k] ? t(k + 'Ok') : t(k)}</button>`).join('')}</div>` : ''}`;
  if (keep) { // same order moving on: the cup stays and keeps filling
    keep.dataset.s = s; keep.querySelector('.hd').innerHTML = head; const sc = d.querySelector('.scroll'), y = sc.scrollTop; sc.innerHTML = rest; sc.scrollTop = y;
  } else {
    d.innerHTML = `${X()}<div class="trk" data-s="${s}" style="--tint:${byId[hero.i].tint}" role="status"><div class="hd">${head}</div>${food ? `<img src="${sweetURL(hero.i)}" alt="">` : '<canvas width="640" height="800"></canvas>'}</div><div class="scroll">${rest}</div><div class="buy"><button class="go mid" data-more>${t('more')}</button></div>`;
    brew = food ? null : new Cup(d.querySelector('canvas'), hero, { take: away, fill: .04, zoom: away ? 1.12 : iced(hero) ? 1.1 : 1.25 }); if (brew) Live.add(brew);
  }
  open(d); if (brew) { brew.to.n.steam = s === 'sending' || s === 'new' ? 0 : iced(hero) ? 0 : 1; brew.to.n.ice = iced(hero) && S[2] > .3 && look(hero, away).n.ice ? 1 : 0; brew.to.n.lid = away && S[2] === 1 ? 1 : 0; for (const k of ['straw', 'mint', 'slice', 'whip', 'drip', 'dust', 'art']) brew.to.n[k] = S[2] === 1 ? look(hero, away).n[k] : 0; brew.level(S[2]); if (!keep) for (const k of ['lid', 'straw', 'mint', 'slice', 'whip', 'drip', 'dust', 'art', 'ice']) brew.n[k] = 0; if (calm) { Object.assign(brew.n, brew.to.n); brew.draw(); } }
  if (s === 'ready' && prev !== 'ready') navigator.vibrate?.([80, 60, 80]);
}
function call(kind) {
  if (called[kind]) return toast(t(kind + 'Ok')); called[kind] = uid();
  Bus.put('c/' + called[kind], { id: called[kind], table, kind, status: 'open', rev: 1, at: Date.now() }).catch(() => {}); toast(t(kind + 'Ok')); if ($('#orderDlg').open) showOrder(true); if ($('#helpDlg').open) close($('#helpDlg'));
}
function help() { const d = $('#helpDlg'); d.innerHTML = `${X()}<div class="pad"><h2>${t('help')}</h2><div class="help">${['waiter', 'bill'].map(k => `<button data-call="${k}" ${called[k] ? 'disabled' : ''}>${called[k] ? t(k + 'Ok') : t(k)}</button>`).join('')}</div></div>`; open(d); }
$('#orderDlg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.o) { focusOrder = b.dataset.o; showOrder(); } if ('more' in b.dataset) close($('#orderDlg')); if ('again' in b.dataset) repeat(Bus.get('o/' + focusOrder).lines); });

function pickTable(then) {
  const d = $('#tableDlg');
  d.innerHTML = `${X()}<div class="pad"><h2>${t('pickTable')}</h2><p>${t('pickHint')}</p><div class="keys">${[...Array(SHOP.tables)].map((_, i) => `<button data-t="${i + 1}" style="--n:${i}" aria-pressed="${i + 1 === table}">${i + 1}</button>`).join('')}</div><button class="tk" data-t="0" aria-pressed="${take()}">${t('pickTake')}</button></div>`;
  open(d); d.querySelector('.pad').onclick = async e => { const b = e.target.closest('[data-t]'); if (!b) return; const was = take(); table = +b.dataset.t; save(); drawTable(); drawDock(); if (was !== take()) { drawMenu(false); drawAgain(); hero.take = take(); hero.set(hero.line, 'size'); } await close(d); if (typeof then === 'function') then(); };
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const q = s => e.target.closest(s), a = q('[data-act]')?.dataset.act;
  if (q('[data-item]')) openItem(q('[data-item]').dataset.item); if (q('[data-star]')) { stopAuto(); show(+q('[data-star]').dataset.star); } if (q('[data-call]')) call(q('[data-call]').dataset.call);
  if (a === 'cart') { drawCart(); open($('#cartDlg')); } if (a === 'track') { focusOrder = active().at(-1)?.id; showOrder(); } if (a === 'help') help(); if (a === 'again') repeat(usual);
  if (q('[data-cat]')) $('#c-' + q('[data-cat]').dataset.cat).scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
});
$('#make').onclick = () => openItem(stars[at].id);
$('#langBtn').onclick = () => foam(() => { L = 1 - L; save(); drawPage(); });
$('#tableBtn').onclick = () => pickTable();

hero = new Cup($('#cup'), fresh(stars[0].id), { take: take(), zoom: 1.1 }); if (!calm) hero.n.fill = hero.n.ice = 0;
Live.add(hero); drawPage(); save(); if (!calm) { setTimeout(() => hero.set(fresh(stars[at].id), 'drink'), 250); auto = setInterval(() => { if (!document.hidden && !$('dialog[open]')) show(at + 1); }, 5200); }

function startBus() {
  Bus.start({
    subs: ['s/stock', ...mine.map(id => 'o/' + id)],
    onRecord(key, rec) {
      if (key === 's/stock') { out = new Set(Array.isArray(rec.out) ? rec.out.filter(i => Object.hasOwn(byId, i)) : []); drawDots(); if (out.has(stars[at].id)) show(at + 1); else show(at, true); drawMenu(false); if ($('#cartDlg').open) drawCart(); }
      else if (key.startsWith('o/')) {
        if (!cleanOrder(rec)) return; if (rec.status !== 'new') unsent.delete(rec.id); drawDock();
        if ($('#orderDlg').open) { if (rec.id !== focusOrder && rec.status === 'ready') focusOrder = rec.id; showOrder(true); } else if (rec.status === 'ready' && !$('dialog[open]')) { focusOrder = rec.id; showOrder(); }
      } else if (key.startsWith('c/') && rec.status === 'done') { for (const k in called) if (called[k] === rec.id) delete called[k]; if ($('#orderDlg').open) showOrder(true); }
    },
  });
  mine.forEach(id => { const o = Bus.get('o/' + id); if (o?.status === 'new' && !store.get('cafe-sent:' + id)) deliver(o); });
}
// the menu is usable first; the messaging library loads after it
if (window.NO_NET || typeof mqtt !== 'undefined') startBus();
else { const s = document.createElement('script'); s.src = 'mqtt.min.js?v=1'; s.onload = s.onerror = startBus; document.body.append(s); }
