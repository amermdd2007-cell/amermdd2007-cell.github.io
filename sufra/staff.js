const $ = s => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const CFG = window.MENU_CFG || {};
const orders = new Map(), calls = new Map();
let out = new Set(), view = ['cash', 'kitchen', 'stock'].includes(CFG.view || location.hash.slice(1)) ? CFG.view || location.hash.slice(1) : 'cash', entered = new Set(), audio;

/* ---------- sound: a new order rings until someone answers it ---------- */
function ding(notes) {
  if (!audio) return;
  notes.forEach((f, i) => { const o = audio.createOscillator(), g = audio.createGain(), at = audio.currentTime + i * .17; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.0001, at); g.gain.exponentialRampToValueAtTime(.5, at + .015); g.gain.exponentialRampToValueAtTime(.0001, at + .7); o.connect(g).connect(audio.destination); o.start(at); o.stop(at + .75); });
}
const waiting = () => [...orders.values()].some(o => o.status === (view === 'kitchen' ? 'accepted' : 'new'));
// food that is ready has its own rising sound at the cashier, until someone takes it to the table
const READY = [523, 659, 784, 1047, 1047];
const toServe = () => [...orders.values()].filter(o => o.status === 'ready').sort((a, b) => a.readyAt - b.readyAt);
setInterval(() => { if (view !== 'kitchen' && toServe().length) { ding(READY); if (waiting()) setTimeout(() => ding([784, 1047]), 1600); } else if (waiting()) ding([784, 1047]); }, 8000);
async function awake() { try { await navigator.wakeLock.request('screen'); } catch {} }
document.addEventListener('visibilitychange', () => { if (!document.hidden && audio) { awake(); audio.resume(); } });

/* ---------- actions ---------- */
function set(o, change) {
  const n = { ...o, ...change, rev: o.rev + 1 };
  Bus.put('o/' + o.id, n).catch(() => {});
}
function ask(h, p, yes) {
  const d = $('#ask'); d.querySelector('h2').textContent = h; d.querySelector('p').textContent = p; d.querySelector('[value=yes]').textContent = yes;
  d.showModal(); return new Promise(ok => { d.onclick = e => { const v = e.target.value; if (v) { d.close(); ok(v === 'yes'); } }; d.oncancel = () => ok(false); });
}
const due = table => [...orders.values()].filter(o => o.table === table && !o.paid && !['rejected', 'new'].includes(o.status));

/* ---------- drawing ---------- */
const COLS = {
  cash: [['طلبات جديدة', ['new'], 'ما في طلبات جديدة'], ['بالمطبخ', ['accepted', 'cooking'], 'المطبخ فاضي'], ['جاهز للتقديم', ['ready'], 'ما في طلب جاهز']],
  kitchen: [['بالانتظار', ['accepted'], 'ما في طلبات بالانتظار'], ['قيد التحضير', ['cooking'], 'ما في شي عالنار'], ['جاهز', ['ready'], 'ما في طلب جاهز']],
};
const ACTS = {
  cash: { new: '<button class="no" data-to="rejected">رفض</button><button data-to="accepted">أكّد وابعت للمطبخ</button>', ready: '<button class="ok" data-to="done">طلع للطاولة</button>' },
  kitchen: { accepted: '<button data-to="cooking">بلّش التحضير</button>', cooking: '<button class="ok" data-to="ready">جاهز، خبّر الكاش</button>' },
};
const mins = o => Math.max(0, Math.floor((Date.now() - o.at) / 60000));
const ago = o => { const m = mins(o); return m < 1 ? 'هلأ' : `${m} د`; };
const ticket = o => `<article class="tk ${o.status} ${entered.has(o.id) ? '' : 'enter'}" data-id="${o.id}"><header><span class="tn">طاولة ${o.table}</span><small>#${orderNo(o.id)}</small><time class="${mins(o) >= 15 ? 'late' : ''}">${ago(o)}</time></header>
  <ul>${o.lines.map(l => `<li><b>${l.q}×</b><strong>${byId[l.i].name[0]}</strong>${view === 'cash' ? `<span>${(unit(l) * l.q).toFixed(2)}</span>` : '<span></span>'}${picks(l, 0).length ? `<i>${picks(l, 0).join('، ')}</i>` : ''}${l.n ? `<i><mark>${esc(l.n)}</mark></i>` : ''}</li>`).join('')}</ul>
  ${view === 'cash' ? `<div class="tot"><span>المجموع</span><span>${money(total(o.lines), 0)}</span></div>` : ''}${view === 'cash' && o.status === 'accepted' ? '<p class="wait">بانتظار المطبخ</p>' : view === 'cash' && o.status === 'cooking' ? '<p class="wait">قيد التحضير</p>' : ''}
  ${ACTS[view][o.status] ? `<div class="acts">${ACTS[view][o.status]}</div>` : ''}</article>`;

function draw() {
  const all = [...orders.values()].sort((a, b) => a.at - b.at), n = s => all.filter(o => o.status === s).length || '';
  document.querySelectorAll('#views button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === view));
  $('[data-v=cash] span').textContent = n('new'); $('[data-v=kitchen] span').textContent = n('accepted');
  $('#calls').innerHTML = view === 'cash' ? [...calls.values()].filter(c => c.status === 'open').map(c => `<div class="callc" data-call="${c.id}"><b>طاولة ${c.table}</b>${c.kind === 'bill' ? `<span>بدها الحساب: ${money(due(c.table).reduce((s, o) => s + total(o.lines), 0), 0)}</span><button>تم الدفع</button>` : '<span>بتنادي الجرسون</span><button>تم</button>'}</div>`).join('') : '';
  drawServe();
  if (view === 'stock') return drawStock();
  // remember where each ticket was, so it can glide to its new column
  const was = new Map([...document.querySelectorAll('.tk')].map(e => [e.dataset.id, e.getBoundingClientRect()]));
  $('#board').className = 'cols ' + (view === 'kitchen' ? 'kit' : '');
  $('#board').innerHTML = COLS[view].map(([h, st, none]) => { const l = all.filter(o => st.includes(o.status)); return `<section><h2>${h}<span>${l.length || ''}</span></h2><div class="list">${l.map(ticket).join('') || `<p class="empty">${none}</p>`}</div></section>`; }).join('');
  document.querySelectorAll('.tk').forEach(e => {
    entered.add(e.dataset.id); const a = was.get(e.dataset.id), b = e.getBoundingClientRect(); if (!a || calm) return;
    if (a.x !== b.x || a.y !== b.y) e.animate([{ transform: `translate(${a.x - b.x}px,${a.y - b.y}px) rotate(${a.x !== b.x ? 2 : 0}deg)`, zIndex: 3, position: 'relative' }, { transform: 'none', zIndex: 3, position: 'relative' }], { duration: 550, easing: 'cubic-bezier(.16,1,.3,1)' });
  });
}
let served = new Set();
function drawServe() {
  const l = view === 'kitchen' ? [] : toServe();
  $('#serve').innerHTML = l.map(o => `<article class="sv ${served.has(o.id) ? '' : 'enter'}" data-id="${o.id}"><p>طاولة<b>${o.table}</b></p><div><h2>الأكل جاهز، ابعت حدا يوصّله</h2><p>${o.lines.map(x => `${x.q}× ${byId[x.i].name[0]}`).join('، ')}</p><small>${since(o)}</small></div><button data-to="done">طلع للطاولة</button></article>`).join('');
  l.forEach(o => served.add(o.id));
}
const since = o => { const m = o.readyAt ? Math.floor((Date.now() - o.readyAt) / 60000) : 0; return m < 1 ? 'جهز هلأ' : `جاهز من ${m} د`; };
function drawStock() {
  $('#board').className = 'stock';
  $('#board').innerHTML = '<p>اطفي الصنف إذا خلص، وبيتعلّم فوراً عند كل الزباين.</p>' + ITEMS.map(i => `<label><img src="${img(i.id)}" alt=""><span>${i.name[0]}</span><input type="checkbox" value="${i.id}" ${out.has(i.id) ? '' : 'checked'}></label>`).join('');
}

/* ---------- events ---------- */
$('#board').addEventListener('change', e => {
  if (e.target.checked) out.delete(e.target.value); else out.add(e.target.value);
  const old = Bus.get('s/stock'); Bus.put('s/stock', { out: [...out], rev: Math.max(Date.now(), (old?.rev || 0) + 1), at: Date.now() }).catch(() => {});
});
document.addEventListener('click', async e => {
  const v = e.target.closest('[data-v]'), a = e.target.closest('[data-to]'), c = e.target.closest('[data-call] button');
  if (v) { view = v.dataset.v; draw(); }
  if (a) { const id = a.closest('[data-id]').dataset.id, from = orders.get(id).status; if (a.dataset.to === 'rejected' && !await ask('نرفض الطلب؟', 'الزبون رح يشوف إنه الطلب انرفض.', 'ارفض الطلب')) return; const o = orders.get(id); if (o.status === from) set(o, { status: a.dataset.to, ...(a.dataset.to === 'ready' && { readyAt: Date.now() }) }); }
  if (c) {
    const k = calls.get(c.parentNode.dataset.call);
    if (k.kind === 'bill') { if (!await ask(`طاولة ${k.table} دفعت؟`, 'بيتسكّر حساب الطاولة وبتبلّش من جديد.', 'تم الدفع')) return; due(k.table).forEach(o => set(o, { paid: true, status: 'done' })); }
    Bus.put('c/' + k.id, { ...k, status: 'done', rev: k.rev + 1 }).catch(() => {});
  }
});
function begin() { audio = new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); ding([659, 988]); awake(); $('#start').close(); }
$('#go').onclick = begin; $('#start').addEventListener('cancel', e => e.preventDefault());
$('#name').textContent = SHOP.name[0];
const themeLabel = () => $('#themeBtn').setAttribute('aria-label', Theme.dark() ? 'الوضع الفاتح' : 'الوضع الغامق');
$('#themeBtn').onclick = e => Theme.toggle(e.currentTarget, themeLabel); themeLabel();
setInterval(() => document.querySelectorAll('.tk').forEach(e => { const o = orders.get(e.dataset.id), x = e.querySelector('time'); x.textContent = ago(o); x.className = mins(o) >= 15 ? 'late' : ''; }) || document.querySelectorAll('.sv').forEach(e => e.querySelector('small').textContent = since(orders.get(e.dataset.id))), 20000);

const net = up => { const e = $('#net'); e.className = up || window.NO_NET ? '' : 'bad'; e.textContent = window.NO_NET ? 'عرض بدون نت' : up ? 'متصل' : 'ما في اتصال، الطلبات الجديدة ما رح توصل'; };
let frame = 0; const later = () => frame ||= requestAnimationFrame(() => { frame = 0; draw(); });
Bus.start({
  staff: true, subs: ['o/+', 'c/+', 's/stock'], onNet: net,
  onRecord(key, rec) {
    if (key === 's/stock') out = new Set(Array.isArray(rec.out) ? rec.out.filter(i => byId[i]) : []);
    else if (key.startsWith('o/')) {
      const o = cleanOrder(rec); if (!o || key !== 'o/' + o.id) return;
      const old = orders.get(o.id)?.status; orders.set(o.id, o);
      if (o.status !== old && ((view !== 'kitchen' && o.status === 'new') || (view === 'kitchen' && o.status === 'accepted'))) ding([784, 988, 1319]);
      if (o.status !== old && o.status === 'ready' && view !== 'kitchen') { ding(READY); navigator.vibrate?.([200, 100, 200]); }
    } else if (key.startsWith('c/') && /^[a-z0-9]{8,24}$/.test(rec.id) && key === 'c/' + rec.id && Number.isInteger(rec.table) && rec.table > 0 && rec.table <= SHOP.tables && ['waiter', 'bill'].includes(rec.kind)) {
      if (!calls.has(rec.id) && rec.status === 'open' && view !== 'kitchen') ding([1047, 1047]);
      calls.set(rec.id, rec);
    }
    later();
  },
});
net(Bus.online()); draw(); if (!CFG.quiet) $('#start').showModal();
