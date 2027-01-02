const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const CFG = window.MENU_CFG || {}, VIEWS = ['cash', 'bar', 'stock'], hash = location.hash.slice(1);
const orders = new Map(), calls = new Map(), entered = new Set(), served = new Set();
let out = new Set(), view = VIEWS.includes(hash) ? hash : 'cash', audio, L = Bus.store.get('cafe:staff-lang') === 1 ? 1 : 0;
const W = {
  cash: ['الكاش', 'Cashier'], bar: ['الباريستا', 'Barista'], stock: ['الأصناف', 'Items'], table: ['طاولة', 'Table'], take: ['سفري', 'Takeaway'], total: ['المجموع', 'Total'], now: ['هلأ', 'now'], min: ['د', 'min'],
  no: ['رفض', 'Reject'], ok: ['أكّد وابعت للباريستا', 'Confirm, send to barista'], okPaid: ['دفع، ابعت للباريستا', 'Paid, send to barista'], begin: ['بلّش التحضير', 'Start making'], ready: ['جاهز، خبّر الكاش', 'Ready, tell the cashier'], served: ['طلع للطاولة', 'Sent to table'], given: ['استلمه الزبون', 'Customer has it'],
  waitBar: ['بانتظار الباريستا', 'Waiting for the barista'], making: ['عم يتحضّر', 'Being made'], isReady: ['الطلب جاهز، ابعت حدا يوصّله', 'Ready, send someone to deliver it'], isReadyT: ['سفري جاهز، نادي على الرقم', 'Takeaway ready, call the number'], since: ['جاهز من', 'Ready for'],
  callW: ['بتنادي الجرسون', 'is calling a waiter'], callB: ['بدها الحساب:', 'wants the bill:'], done: ['تم', 'Done'], paid: ['تم الدفع', 'Paid'], back: ['رجوع', 'Back'], askNo: ['نرفض الطلب؟', 'Reject this order?'], askNoP: ['الزبون رح يشوف إنه الطلب انرفض.', 'The customer will see that it was rejected.'], askNoY: ['ارفض الطلب', 'Reject order'],
  askPay: ['دفعت الطاولة؟', 'Has the table paid?'], askPayP: ['بيتسكّر حساب الطاولة وبتبلّش من جديد.', 'This closes the table so it can start fresh.'], stockP: ['اطفي الصنف إذا خلص، وبيتعلّم فوراً عند كل الزباين.', 'Turn an item off when it runs out. Every customer sees it right away.'],
  h: ['شاشة الطلبات', 'Orders screen'], p: ['اضغط ابدأ ليشتغل صوت التنبيه وتضل الشاشة مضوية.', 'Press start to turn on the alert sound and keep the screen awake.'], go: ['ابدأ', 'Start'], up: ['متصل', 'Connected'], down: ['ما في اتصال، الطلبات الجديدة ما رح توصل', 'No connection, new orders will not arrive'],
};
const t = k => W[k][L];

/* ---------- sound: a new order rings until someone answers it ---------- */
function ding(notes) { if (!audio) return; notes.forEach((f, i) => { const o = audio.createOscillator(), g = audio.createGain(), at = audio.currentTime + i * .15; o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(.0001, at); g.gain.exponentialRampToValueAtTime(.6, at + .01); g.gain.exponentialRampToValueAtTime(.0001, at + .6); o.connect(g).connect(audio.destination); o.start(at); o.stop(at + .65); }); }
const NEW = [880, 1175, 1480], READY = [587, 740, 880, 1175, 1175];
const waiting = () => [...orders.values()].some(o => o.status === (view === 'bar' ? 'accepted' : 'new')), toServe = () => [...orders.values()].filter(o => o.status === 'ready').sort((a, b) => a.readyAt - b.readyAt);
setInterval(() => { if (view !== 'bar' && toServe().length) { ding(READY); if (waiting()) setTimeout(() => ding(NEW.slice(0, 2)), 1600); } else if (waiting()) ding(NEW.slice(0, 2)); }, 8000);
async function awake() { try { await navigator.wakeLock.request('screen'); } catch {} }
document.addEventListener('visibilitychange', () => { if (!document.hidden && audio) { awake(); audio.resume(); } });

/* ---------- actions ---------- */
const set = (o, change) => Bus.put('o/' + o.id, { ...o, ...change, rev: o.rev + 1 }).catch(() => {});
function ask(h, p, yes) { const d = $('#ask'); d.querySelector('h2').textContent = h; d.querySelector('p').textContent = p; d.querySelector('[value=yes]').textContent = yes; d.querySelector('[value=no]').textContent = t('back'); d.showModal(); return new Promise(ok => { d.onclick = e => { const v = e.target.value; if (v) { d.close(); ok(v === 'yes'); } }; d.oncancel = () => ok(false); }); }
const due = n => [...orders.values()].filter(o => o.table === n && !o.paid && !['rejected', 'new'].includes(o.status));

/* ---------- drawing ---------- */
const COLS = {
  cash: [[['طلبات جديدة', 'New orders'], ['new'], ['ما في طلبات جديدة', 'No new orders']], [['عند الباريستا', 'With the barista'], ['accepted', 'cooking'], ['الباريستا فاضي', 'Nothing in the making']], [['جاهز', 'Ready'], ['ready'], ['ما في طلب جاهز', 'Nothing ready yet']]],
  bar: [[['بالانتظار', 'Waiting'], ['accepted'], ['ما في طلبات بالانتظار', 'Nothing waiting']], [['قيد التحضير', 'Making'], ['cooking'], ['ما في شي قيد التحضير', 'Nothing in the making']], [['جاهز', 'Ready'], ['ready'], ['ما في طلب جاهز', 'Nothing ready yet']]],
};
const btn = (to, k, c = '') => `<button class="${c}" data-to="${to}">${t(k)}</button>`, hand = o => btn('done', o.table ? 'served' : 'given', 'ok');
const acts = o => view === 'cash' ? (o.status === 'new' ? btn('rejected', 'no', 'no') + btn('accepted', o.table ? 'ok' : 'okPaid') : o.status === 'ready' ? hand(o) : '') : o.status === 'accepted' ? btn('cooking', 'begin') : o.status === 'cooking' ? btn('ready', 'ready', 'ok') : '';
const mins = o => Math.max(0, Math.floor((Date.now() - o.at) / 60000)), ago = o => mins(o) < 1 ? t('now') : `${mins(o)} ${t('min')}`, late = o => mins(o) >= 10 ? 'late' : '';
const who = o => o.table ? `<span class="tn">${t('table')} ${o.table}</span><small>#${orderNo(o.id)}</small>` : `<span class="tn away">${t('take')} ${orderNo(o.id)}</span>`;
// each choice gets its own colour, so the barista reads the drink at a glance
function chips(l) {
  const it = byId[l.i], c = [];
  it.keys.forEach((key, k) => (l.o[k] || []).forEach(x => {
    const w = MODS[key].opts[x][0][L];
    if (key === 'temp') c.push([x ? 'iced' : 'hot', w]); else if (key === 'size') c.push(['', w]); else if (key === 'milk') { if (x) c.push(['key', L ? `${w} milk` : `حليب ${w}`]); }
    else if (key === 'sugar') c.push([x ? '' : 'none', L ? (x ? `${w} sugar` : 'No sugar') : x ? `سكر ${w}` : 'بدون سكر']); else if (key === 'shot') { if (x) c.push(['key', L ? `+${x} shot` : x > 1 ? 'شوتين زيادة' : 'شوت زيادة']); } else if (key === 'warm') { if (x) c.push(['hot', w]); } else c.push(['key', w]);
  }));
  return c.map(([k, w]) => `<i class="${k}">${w}</i>`).join('') + (l.n ? `<mark>${esc(l.n)}</mark>` : '');
}
const ticket = o => `<article class="tkt ${o.status} ${entered.has(o.id) ? '' : 'enter'}" data-id="${o.id}"><div class="h">${who(o)}<time class="${late(o)}">${ago(o)}</time></div>
  <ul>${o.lines.map(l => `<li><span class="th" style="--tint:${byId[l.i].tint}"><img src="${pic(l, !o.table)}" alt=""></span><strong><b>${l.q}×</b> ${byId[l.i].name[L]}</strong><span class="p">${view === 'cash' ? (unit(l) * l.q).toFixed(2) : ''}</span><div class="mods">${chips(l)}</div></li>`).join('')}</ul>
  ${view === 'cash' ? `<div class="tot"><span>${t('total')}</span><span>${money(total(o.lines), L)}</span></div>${o.status === 'accepted' ? `<p class="wait">${t('waitBar')}</p>` : o.status === 'cooking' ? `<p class="wait">${t('making')}</p>` : ''}` : ''}${acts(o) ? `<div class="acts">${acts(o)}</div>` : ''}</article>`;
function draw() {
  const all = [...orders.values()].sort((a, b) => a.at - b.at), n = s => all.filter(o => o.status === s).length || '';
  $$('#views button').forEach(b => { b.setAttribute('aria-pressed', b.dataset.v === view); b.querySelector('b').textContent = t(b.dataset.v); }); $('[data-v=cash] span').textContent = n('new'); $('[data-v=bar] span').textContent = n('accepted');
  $('#calls').innerHTML = view === 'cash' ? [...calls.values()].filter(c => c.status === 'open').map(c => `<div class="callc" data-call="${c.id}"><b>${t('table')} ${c.table}</b>${c.kind === 'bill' ? `<span>${t('callB')} ${money(due(c.table).reduce((s, o) => s + total(o.lines), 0), L)}</span><button>${t('paid')}</button>` : `<span>${t('callW')}</span><button>${t('done')}</button>`}</div>`).join('') : '';
  const rd = view === 'bar' ? [] : toServe(); $('#serve').innerHTML = rd.map(o => `<article class="sv ${served.has(o.id) ? '' : 'enter'}" data-id="${o.id}"><p>${o.table ? t('table') : t('take')}<b>${o.table || orderNo(o.id)}</b></p><div><h2>${t(o.table ? 'isReady' : 'isReadyT')}</h2><p>${o.lines.map(x => `${x.q}× ${byId[x.i].name[L]}`).join(L ? ', ' : '، ')}</p><small>${since(o)}</small></div>${hand(o)}</article>`).join(''); rd.forEach(o => served.add(o.id));
  const B = $('#board'); if (view === 'stock') { B.className = 'stock'; B.innerHTML = `<p>${t('stockP')}</p>` + ITEMS.map(i => `<label><span class="th" style="--tint:${i.tint}"><img src="${pic(fresh(i.id))}" alt=""></span><span>${i.name[L]}</span><input type="checkbox" value="${i.id}" ${out.has(i.id) ? '' : 'checked'}></label>`).join(''); return; }
  const was = new Map($$('.tkt').map(e => [e.dataset.id, e.getBoundingClientRect()])); B.className = 'cols ' + view;   // so a ticket can glide to its new column
  B.innerHTML = COLS[view].map(([h, st, none]) => { const l = all.filter(o => st.includes(o.status)); return `<section><h2>${h[L]}<span>${l.length || ''}</span></h2><div class="list">${l.map(ticket).join('') || `<p class="empty">${none[L]}</p>`}</div></section>`; }).join('');
  $$('.tkt').forEach(e => { entered.add(e.dataset.id); const a = was.get(e.dataset.id), b = e.getBoundingClientRect(); if (!a || calm || (a.x === b.x && a.y === b.y)) return; e.animate([{ transform: `translate(${a.x - b.x}px,${a.y - b.y}px) rotate(${a.x !== b.x ? 2 : 0}deg)`, zIndex: 3, position: 'relative' }, { transform: 'none', zIndex: 3, position: 'relative' }], { duration: 550, easing: 'cubic-bezier(.16,1,.3,1)' }); });
}
const since = o => { const m = o.readyAt ? Math.floor((Date.now() - o.readyAt) / 60000) : 0; return m < 1 ? (L ? 'Just now' : 'جهز هلأ') : `${t('since')} ${m} ${t('min')}`; };
function words() { document.documentElement.lang = L ? 'en' : 'ar'; document.documentElement.dir = L ? 'ltr' : 'rtl'; Theme.label(); $('#name').textContent = SHOP.name[L]; $('#lang').textContent = L ? 'العربية' : 'English'; const s = $('#start'); s.querySelector('h2').textContent = t('h'); s.querySelector('p').textContent = t('p'); $('#go').textContent = t('go'); net(Bus.online()); draw(); }

/* ---------- events ---------- */
$('#board').addEventListener('change', e => { if (e.target.checked) out.delete(e.target.value); else out.add(e.target.value); const old = Bus.get('s/stock'); Bus.put('s/stock', { out: [...out], rev: Math.max(Date.now(), (old?.rev || 0) + 1), at: Date.now() }).catch(() => {}); });
document.addEventListener('click', async e => {
  const v = e.target.closest('[data-v]'), a = e.target.closest('[data-to]'), c = e.target.closest('[data-call] button'); if (v) { view = v.dataset.v; history.replaceState(null, '', '#' + view); draw(); }
  if (a) { const id = a.closest('[data-id]').dataset.id, from = orders.get(id).status, to = a.dataset.to; if (to === 'rejected' && !await ask(t('askNo'), t('askNoP'), t('askNoY'))) return; const o = orders.get(id); if (o.status === from) set(o, { status: to, ...(to === 'ready' && { readyAt: Date.now() }), ...(to === 'accepted' && !o.table && { paid: true }) }); }
  if (c) { const k = calls.get(c.parentNode.dataset.call); if (k.kind === 'bill') { if (!await ask(t('askPay'), `${t('table')} ${k.table}. ${t('askPayP')}`, t('paid'))) return; due(k.table).forEach(o => set(o, { paid: true, status: 'done' })); } Bus.put('c/' + k.id, { ...k, status: 'done', rev: k.rev + 1 }).catch(() => {}); }
});
$('#lang').onclick = () => { L = 1 - L; Bus.store.set('cafe:staff-lang', L); words(); };
$('#go').onclick = () => { audio = new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); ding(NEW); awake(); $('#start').close(); }; $('#start').addEventListener('cancel', e => e.preventDefault());
setInterval(() => { $$('.tkt').forEach(e => { const o = orders.get(e.dataset.id), x = e.querySelector('time'); x.textContent = ago(o); x.className = late(o); }); $$('.sv').forEach(e => e.querySelector('small').textContent = since(orders.get(e.dataset.id))); }, 20000);
function net(up) { const e = $('#net'); e.className = up ? '' : 'bad'; e.textContent = t(up ? 'up' : 'down'); }
let frame = 0; const later = () => frame ||= requestAnimationFrame(() => { frame = 0; draw(); });
Bus.start({
  staff: true, subs: ['o/+', 'c/+', 's/stock'], onNet: net,
  onRecord(key, rec) {
    if (key === 's/stock') out = new Set(Array.isArray(rec.out) ? rec.out.filter(i => Object.hasOwn(byId, i)) : []);
    else if (key.startsWith('o/')) {
      const o = cleanOrder(rec); if (!o || key !== 'o/' + o.id) return; const old = orders.get(o.id)?.status; orders.set(o.id, o);
      if (o.status !== old && ((view !== 'bar' && o.status === 'new') || (view === 'bar' && o.status === 'accepted'))) ding(NEW); if (o.status !== old && o.status === 'ready' && view !== 'bar') { ding(READY); navigator.vibrate?.([200, 100, 200]); }
    } else if (key.startsWith('c/') && /^[a-z0-9]{8,24}$/.test(rec.id) && key === 'c/' + rec.id && Number.isInteger(rec.table) && rec.table > 0 && rec.table <= SHOP.tables && ['waiter', 'bill'].includes(rec.kind)) { if (!calls.has(rec.id) && rec.status === 'open' && view !== 'bar') ding([1175, 1175]); calls.set(rec.id, rec); }
    later();
  },
});
$('#start img').src = pic(fresh('berrymatcha'), false, 480); words(); if (!CFG.quiet) $('#start').showModal();
