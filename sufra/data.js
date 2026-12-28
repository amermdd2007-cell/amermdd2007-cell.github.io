// كل ما يخص المطعم موجود هنا: الاسم، عدد الطاولات، الأقسام والأصناف والأسعار.
// Everything about the restaurant lives here. Text is [Arabic, English]; prices are JOD.
const SHOP = {
  name: ['سُفرة', 'Sufra'],
  line: ['أكل البيت، على طاولتك', 'Home cooking, at your table'],
  currency: ['د.أ', 'JOD'],
  tables: 20,
  room: 'sufra-demo-7k2m9x',          // عنوان قناة الطلبات، غيّره لكل مطعم
};
const SIZE = { name: ['الحجم', 'Size'], pick: 'one', opts: [[['عادي', 'Regular'], 0], [['كبير', 'Large'], 1.5]] };
const SIDES = { name: ['إضافات', 'Extras'], pick: 'many', opts: [[['خبز زيادة', 'Extra bread'], .25], [['مثوّمة', 'Garlic sauce'], .5], [['رز', 'Rice'], 1]] };
const SUGAR = { name: ['السكر', 'Sugar'], pick: 'one', opts: [[['وسط', 'Medium'], 0], [['بدون', 'None'], 0], [['زيادة', 'Extra'], 0]] };
const CATS = [
  { id: 'cold', name: ['مقبلات', 'Starters'] }, { id: 'grill', name: ['مشاوي', 'Grills'] },
  { id: 'main', name: ['أطباق رئيسية', 'Mains'] }, { id: 'sweet', name: ['حلويات', 'Sweets'] }, { id: 'drink', name: ['مشروبات', 'Drinks'] },
];
// tags: hot (حار) · veg (نباتي) · top (الأكثر طلباً)
const ITEMS = [
  { id: 'hummus', cat: 'cold', price: 1.75, tags: ['veg', 'top'], name: ['حمص', 'Hummus'], desc: ['حمص ناعم مع طحينة وزيت زيتون بلدي', 'Smooth chickpeas, tahini and olive oil'], mods: [SIZE] },
  { id: 'mutabbal', cat: 'cold', price: 2, tags: ['veg'], name: ['متبّل', 'Mutabbal'], desc: ['باذنجان مشوي على الفحم مع لبن ورمان', 'Charred aubergine, yoghurt, pomegranate'], mods: [SIZE] },
  { id: 'tabbouleh', cat: 'cold', price: 2.25, tags: ['veg'], name: ['تبولة', 'Tabbouleh'], desc: ['بقدونس مفروم وبرغل وبندورة وليمون', 'Parsley, bulgur, tomato and lemon'] },
  { id: 'fattoush', cat: 'cold', price: 2.5, tags: ['veg'], name: ['فتوش', 'Fattoush'], desc: ['خضار طازة وخبز محمّص ودبس رمان وسمّاق', 'Crisp salad, toasted bread, sumac'] },
  { id: 'falafel', cat: 'cold', price: 1.5, tags: ['veg'], name: ['فلافل بالسمسم', 'Sesame falafel'], desc: ['تسع حبات مقلية وقت الطلب', 'Nine pieces, fried to order'] },
  { id: 'fries', cat: 'cold', price: 1.5, tags: ['veg'], name: ['بطاطا مقلية', 'Fries'], desc: ['مقرمشة مع كاتشب', 'Crisp, with ketchup'], mods: [SIZE] },
  { id: 'mixed', cat: 'grill', price: 8.5, tags: ['top'], name: ['مشاوي مشكّلة', 'Mixed grill'], desc: ['كباب وشيش طاووق على رز، بتكفي شخصين', 'Kebab and shish tawook on rice, for two'], mods: [SIDES] },
  { id: 'kebab', cat: 'grill', price: 5.5, tags: ['hot'], name: ['كباب حلبي', 'Aleppo kebab'], desc: ['لحمة مفرومة بالفلفل الحلبي على الفحم', 'Minced lamb, Aleppo pepper, charcoal'], mods: [SIDES] },
  { id: 'tawook', cat: 'grill', price: 5, tags: ['top'], name: ['شيش طاووق', 'Shish tawook'], desc: ['صدر دجاج متبّل بالليمون مع مثوّمة', 'Lemon chicken skewers, garlic sauce'], mods: [SIDES] },
  { id: 'chops', cat: 'grill', price: 9, tags: [], name: ['ريش غنم', 'Lamb chops'], desc: ['ثلاث ريش على رز بالزعفران', 'Three chops on saffron rice'], mods: [SIDES] },
  { id: 'mansaf', cat: 'main', price: 7.5, tags: ['top'], name: ['منسف', 'Mansaf'], desc: ['لحمة بلدية وجميد كركي ورز ولوز', 'Lamb, Karak jameed, rice and almonds'] },
  { id: 'maqluba', cat: 'main', price: 6, tags: [], name: ['مقلوبة', 'Maqluba'], desc: ['دجاج وباذنجان ورز مبهّر', 'Chicken, aubergine and spiced rice'] },
  { id: 'musakhan', cat: 'main', price: 5.75, tags: [], name: ['مسخّن', 'Musakhan'], desc: ['دجاج وبصل بالسمّاق على خبز طابون', 'Chicken, sumac onions, taboon bread'] },
  { id: 'kunafa', cat: 'sweet', price: 2.5, tags: ['veg', 'top'], name: ['كنافة نابلسية', 'Nabulsi kunafa'], desc: ['جبنة ساخنة وقطر وفستق حلبي', 'Hot cheese, syrup and pistachio'] },
  { id: 'baklava', cat: 'sweet', price: 2.25, tags: ['veg'], name: ['بقلاوة', 'Baklava'], desc: ['ثمان قطع بالفستق الحلبي', 'Eight pieces with pistachio'] },
  { id: 'lemon', cat: 'drink', price: 1.5, tags: ['veg', 'top'], name: ['ليمون ونعنع', 'Lemon and mint'], desc: ['ليمون طازة مع نعنع وثلج', 'Fresh lemon, mint and ice'], mods: [SUGAR] },
  { id: 'orange', cat: 'drink', price: 1.75, tags: ['veg'], name: ['برتقال طبيعي', 'Fresh orange'], desc: ['معصور وقت الطلب', 'Squeezed to order'] },
  { id: 'jallab', cat: 'drink', price: 1.75, tags: ['veg'], name: ['جلّاب', 'Jallab'], desc: ['دبس تمر وماء ورد وصنوبر', 'Date molasses, rose water, pine nuts'] },
  { id: 'tea', cat: 'drink', price: .75, tags: ['veg'], name: ['شاي بالنعنع', 'Mint tea'], desc: ['شاي أسود مع نعنع أخضر', 'Black tea with fresh mint'], mods: [SUGAR] },
];

/* ---------- shared logic: used by the customer page and by the staff page ---------- */
const byId = Object.fromEntries(ITEMS.map(i => [i.id, i]));
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const img = id => (window.IMG && IMG[id]) || `img/${id}.webp`;
// a line is {i: item id, o: [[picked option indexes] per modifier group], q: quantity, n: note}
const unit = l => byId[l.i].price + (byId[l.i].mods || []).reduce((s, g, k) => s + (l.o[k] || []).reduce((a, x) => a + g.opts[x][1], 0), 0);
const total = lines => lines.reduce((s, l) => s + unit(l) * l.q, 0);
const picks = (l, L) => (byId[l.i].mods || []).flatMap((g, k) => (l.o[k] || []).map(x => g.opts[x][0][L]));
const money = (n, L) => `<bdi>${n.toFixed(2)}</bdi> <small>${SHOP.currency[L]}</small>`;

// Whatever arrives over the network is checked, and prices always come from the menu above, never from the message.
function cleanOrder(o) {
  if (!o || typeof o !== 'object' || !/^[a-z0-9]{8,24}$/.test(o.id) || !STATUS.includes(o.status)) return null;
  if (!Number.isInteger(o.table) || o.table < 1 || o.table > SHOP.tables || !Array.isArray(o.lines) || !o.lines.length || o.lines.length > 40) return null;
  const lines = [];
  for (const l of o.lines) {
    const it = l && Object.hasOwn(byId, l.i) && byId[l.i];
    if (!it || !Number.isInteger(l.q) || l.q < 1 || l.q > 20) return null;
    const opts = (it.mods || []).map((g, k) => {
      const v = [...new Set(Array.isArray(l.o?.[k]) ? l.o[k] : [])].filter(x => Number.isInteger(x) && g.opts[x]);
      return g.pick === 'one' ? [v[0] ?? 0] : v;
    });
    lines.push({ i: l.i, q: l.q, o: opts, n: String(l.n || '').slice(0, 140) });
  }
  return { id: o.id, table: o.table, lines, status: o.status, paid: o.paid === true, rev: Number(o.rev) || 1, at: Number(o.at) || Date.now(), readyAt: Number(o.readyAt) || 0 };
}
const STATUS = ['new', 'accepted', 'cooking', 'ready', 'done', 'rejected'];
const orderNo = id => String(parseInt(id.slice(-4), 36) % 900 + 100);
