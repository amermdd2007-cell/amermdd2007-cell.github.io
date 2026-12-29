// كل ما يخص الكافيه موجود هنا: الاسم، عدد الطاولات، الخيارات والأصناف والأسعار.
// Everything about the cafe lives here. Text is [Arabic, English]; prices are JOD.
const SHOP = {
  name: ['رغوة', 'Raghwa'],
  line: ['قهوتك على كيفك', 'Coffee, your way'],
  currency: ['د.أ', 'JOD'],
  tables: 16,
  room: 'raghwa-demo-4q8t1z',          // عنوان قناة الطلبات، غيّره لكل كافيه
};
// pick: one / many. def: which option is chosen at the start (0 when missing)
const MODS = {
  temp:  { name: ['ساخن ولا بارد؟', 'Hot or iced?'], pick: 'one', opts: [[['ساخن', 'Hot'], 0], [['بارد', 'Iced'], .25]] },
  size:  { name: ['الحجم', 'Size'], pick: 'one', opts: [[['صغير', 'Small'], 0], [['وسط', 'Medium'], .5], [['كبير', 'Large'], 1]] },
  milk:  { name: ['الحليب', 'Milk'], pick: 'one', opts: [[['كامل الدسم', 'Whole'], 0], [['خالي اللاكتوز', 'Lactose free'], .35], [['شوفان', 'Oat'], .5], [['لوز', 'Almond'], .5]] },
  sugar: { name: ['السكر', 'Sugar'], pick: 'one', opts: [[['بدون', 'None'], 0], [['خفيف', 'Light'], 0], [['وسط', 'Medium'], 0], [['زيادة', 'Extra'], 0]] },
  shot:  { name: ['شوت زيادة', 'Extra shot'], pick: 'one', opts: [[['بدون', 'None'], 0], [['شوت واحد', 'One'], .5], [['شوتين', 'Two'], 1]] },
  extra: { name: ['نكهات وإضافات', 'Flavours and toppings'], pick: 'many', opts: [[['كراميل', 'Caramel'], .35], [['فانيلا', 'Vanilla'], .35], [['بندق', 'Hazelnut'], .35], [['كريمة', 'Whipped cream'], .5]] },
  warm:  { name: ['نسخّنه؟', 'Warm it up?'], pick: 'one', opts: [[['لا', 'No'], 0], [['سخّنه', 'Yes, warm'], 0]] },
};
const CATS = [
  { id: 'coffee', name: ['قهوة', 'Coffee'] }, { id: 'tea', name: ['ماتشا وشاي', 'Matcha and tea'] },
  { id: 'fresh', name: ['منعشات', 'Fresh and cold'] }, { id: 'sweet', name: ['حلو', 'Sweets'] },
];
// tint: لون الخلفية. star: بيطلع بالأكثر طلباً. cold: دايماً بارد. def: خيار البداية
const ITEMS = [
  { id: 'latte', cat: 'coffee', price: 2.25, tint: '#f3c08a', star: 1, def: { temp: 1 }, name: ['لاتيه', 'Latte'], desc: ['إسبريسو وحليب مخفوق', 'Espresso and silky milk'], mods: ['temp', 'size', 'milk', 'shot', 'sugar', 'extra'] },
  { id: 'spanish', cat: 'coffee', price: 2.75, tint: '#ffcf8f', name: ['سبانش لاتيه', 'Spanish latte'], desc: ['إسبريسو وحليب مكثّف محلّى', 'Espresso with sweet condensed milk'], mods: ['temp', 'size', 'milk', 'shot', 'extra'] },
  { id: 'cappuccino', cat: 'coffee', price: 2.25, tint: '#eebf9d', star: 1, name: ['كابتشينو', 'Cappuccino'], desc: ['رغوة سميكة ورشّة كاكاو', 'Thick foam, dusted with cocoa'], mods: ['size', 'milk', 'shot', 'sugar', 'extra'] },
  { id: 'macchiato', cat: 'coffee', price: 2.95, tint: '#ffbe6b', star: 1, def: { temp: 1, extra: [0] }, base: -.35, name: ['كراميل ماكياتو', 'Caramel macchiato'], desc: ['حليب وإسبريسو وخيوط كراميل', 'Milk, espresso and caramel'], mods: ['temp', 'size', 'milk', 'shot', 'extra'] },
  { id: 'mocha', cat: 'coffee', price: 2.75, tint: '#e3ae93', name: ['موكا', 'Mocha'], desc: ['إسبريسو وشوكولاتة غامقة وحليب', 'Espresso, dark chocolate and milk'], mods: ['temp', 'size', 'milk', 'shot', 'extra'] },
  { id: 'americano', cat: 'coffee', price: 1.75, tint: '#e9b694', name: ['أمريكانو', 'Americano'], desc: ['إسبريسو مع ماء', 'Espresso and water'], mods: ['temp', 'size', 'shot', 'sugar'] },
  { id: 'espresso', cat: 'coffee', price: 1.25, tint: '#f0c4a8', name: ['إسبريسو', 'Espresso'], desc: ['شوت مركّز ووش ذهبي', 'One strong shot, golden crema'], mods: ['shot', 'sugar'] },
  { id: 'turkish', cat: 'coffee', price: 1, tint: '#e2b08f', def: { sugar: 2 }, name: ['قهوة تركية', 'Turkish coffee'], desc: ['غلوة على مهل، مع هيل', 'Slowly boiled, with cardamom'], mods: ['sugar'] },
  { id: 'matcha', cat: 'tea', price: 3, tint: '#cbe08f', def: { temp: 1 }, name: ['ماتشا لاتيه', 'Matcha latte'], desc: ['ماتشا ياباني وحليب', 'Japanese matcha and milk'], mods: ['temp', 'size', 'milk', 'sugar', 'extra'] },
  { id: 'berrymatcha', cat: 'tea', price: 3.5, tint: '#ffb3c1', star: 1, cold: 1, name: ['ماتشا فراولة', 'Strawberry matcha'], desc: ['فراولة وحليب وماتشا، ثلاث طبقات', 'Strawberry, milk and matcha in layers'], mods: ['size', 'milk', 'sugar'] },
  { id: 'karak', cat: 'tea', price: 1.5, tint: '#ffb877', star: 1, name: ['كرك', 'Karak'], desc: ['شاي وحليب وهيل، على نار هادية', 'Tea, milk and cardamom, simmered'], mods: ['size', 'sugar'] },
  { id: 'hibiscus', cat: 'tea', price: 1.75, tint: '#ff9fb0', cold: 1, name: ['كركديه بارد', 'Iced hibiscus'], desc: ['كركديه منقوع مع نعنع', 'Steeped hibiscus with mint'], mods: ['size', 'sugar'] },
  { id: 'mojito', cat: 'fresh', price: 2.75, tint: '#ffaca6', star: 1, cold: 1, name: ['موهيتو فراولة', 'Strawberry mojito'], desc: ['فراولة وليمون ونعنع وصودا', 'Strawberry, lime, mint and soda'], mods: ['size', 'sugar'] },
  { id: 'lemon', cat: 'fresh', price: 2, tint: '#dcec8c', cold: 1, def: { sugar: 2 }, name: ['ليمون ونعنع', 'Lemon and mint'], desc: ['ليمون طازة ونعنع وثلج', 'Fresh lemon, mint and ice'], mods: ['size', 'sugar'] },
  { id: 'orange', cat: 'fresh', price: 2.25, tint: '#ffc668', cold: 1, name: ['برتقال طبيعي', 'Fresh orange'], desc: ['معصور وقت الطلب', 'Squeezed to order'], mods: ['size'] },
  { id: 'mango', cat: 'fresh', price: 3, tint: '#ffd45e', cold: 1, name: ['سموذي مانجا', 'Mango smoothie'], desc: ['مانجا مثلّجة ولبن', 'Frozen mango and yoghurt'], mods: ['size', 'sugar'] },
  { id: 'cheesecake', cat: 'sweet', price: 3, tint: '#ffc2ca', star: 1, food: 1, name: ['تشيز كيك توت', 'Berry cheesecake'], desc: ['قطعة باردة مع صوص توت', 'A chilled slice with berry sauce'] },
  { id: 'brownie', cat: 'sweet', price: 2.5, tint: '#e6b59d', food: 1, name: ['براوني', 'Brownie'], desc: ['شوكولاتة غامقة، طري من جوّا', 'Dark chocolate, soft inside'], mods: ['warm'] },
  { id: 'cookie', cat: 'sweet', price: 1.5, tint: '#f7cd97', food: 1, name: ['كوكيز', 'Cookie'], desc: ['قطع شوكولاتة كبيرة', 'Big chocolate chunks'], mods: ['warm'] },
  { id: 'croissant', cat: 'sweet', price: 1.75, tint: '#ffd58c', food: 1, name: ['كرواسون زبدة', 'Butter croissant'], desc: ['مخبوز كل صبح', 'Baked every morning'], mods: ['warm'] },
];

/* ---------- shared logic: used by the customer page and by the staff page ---------- */
ITEMS.forEach(i => { i.keys = i.mods || []; i.mods = i.keys.map(k => MODS[k]); });
const byId = Object.fromEntries(ITEMS.map(i => [i.id, i]));
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
// a line is {i: item id, o: [[picked option indexes] per modifier group], q: quantity, n: note}
const start = it => it.keys.map(k => { const d = it.def?.[k]; return Array.isArray(d) ? [...d] : MODS[k].pick === 'one' ? [d || 0] : []; });
const fresh = id => ({ i: id, q: 1, n: '', o: start(byId[id]) });
const unit = l => byId[l.i].price + (byId[l.i].base || 0) + byId[l.i].mods.reduce((s, g, k) => s + (l.o[k] || []).reduce((a, x) => a + g.opts[x][1], 0), 0);
const total = lines => lines.reduce((s, l) => s + unit(l) * l.q, 0);
const opt = (l, key) => { const k = byId[l.i].keys.indexOf(key); return k < 0 ? 0 : l.o[k]?.[0] || 0; };
const has = (l, x) => { const k = byId[l.i].keys.indexOf('extra'); return k >= 0 && (l.o[k] || []).includes(x); };
const iced = l => !!byId[l.i].cold || opt(l, 'temp') === 1;
// what was picked, in words. "None" needs its subject beside it, and an untouched default is left out.
function picks(l, L) {
  const it = byId[l.i];
  return it.keys.flatMap((key, k) => (l.o[k] || []).flatMap(x => {
    const w = MODS[key].opts[x][0][L];
    if (key === 'sugar') return [L ? (x ? `${w} sugar` : 'No sugar') : (x ? `سكر ${w}` : 'بدون سكر')];
    if (key === 'milk') return x ? [L ? `${w} milk` : `حليب ${w}`] : [];
    if (key === 'shot' && x) return [L ? `+${x} shot${x > 1 ? 's' : ''}` : x > 1 ? 'شوتين زيادة' : 'شوت زيادة'];
    if ((key === 'shot' || key === 'warm') && !x) return [];
    return [w];
  }));
}
const money = (n, L) => `<bdi>${n.toFixed(2)}</bdi> <small>${SHOP.currency[L]}</small>`;

const STATUS = ['new', 'accepted', 'cooking', 'ready', 'done', 'rejected'];
// Whatever arrives over the network is checked, and prices always come from the menu above, never from the message.
// table 0 means takeaway from the counter
function cleanLines(list) {
  if (!Array.isArray(list) || !list.length || list.length > 40) return null;
  const lines = [];
  for (const l of list) {
    const it = l && Object.hasOwn(byId, l.i) && byId[l.i];
    if (!it || !Number.isInteger(l.q) || l.q < 1 || l.q > 20) return null;
    const o = it.mods.map((g, k) => {
      const v = [...new Set(Array.isArray(l.o?.[k]) ? l.o[k] : [])].filter(x => Number.isInteger(x) && g.opts[x]).sort();
      return g.pick === 'one' ? [v[0] ?? 0] : v;
    });
    lines.push({ i: l.i, q: l.q, o, n: String(l.n || '').slice(0, 140) });
  }
  return lines;
}
function cleanOrder(o) {
  if (!o || typeof o !== 'object' || !/^[a-z0-9]{8,24}$/.test(o.id) || !STATUS.includes(o.status)) return null;
  if (!Number.isInteger(o.table) || o.table < 0 || o.table > SHOP.tables) return null;
  const lines = cleanLines(o.lines);
  return lines && { id: o.id, table: o.table, lines, status: o.status, paid: o.paid === true, rev: Number(o.rev) || 1, at: Number(o.at) || Date.now(), readyAt: Number(o.readyAt) || 0 };
}
const orderNo = id => String(parseInt(id.slice(-4), 36) % 900 + 100);
