// كل بيانات المحل هون: الاسم، الواتساب، الأجهزة، الأسعار
const SHOP = {
  name: ['رنّة', 'Ranneh'],
  whatsapp: '',               // رقم المحل بصيغة 9627XXXXXXXX. فاضي = الزبون بيختار المحادثة
  hours: ['كل يوم من 10 الصبح لـ 10 المسا', 'Every day, 10 am to 10 pm'],
};
// br: a آيفون، s سامسونج، o غيرهم | cond: new جديد، used مستعمل مكفول | price: سعر البيع 128GB
// buy: لحد كم بنشتريه من الزبون (فاضي = ما بنشتريه) | tint: لون خلفية صوره بالمحل. الترتيب هون هو ترتيب العرض
const DEVICES = [
  { id: 'i17', name: 'iPhone 17 Pro Max', br: 'a', cond: 'new', price: 990, tint: '#8a3714' },
  { id: 'i18', name: 'iPhone 18 Pro Max', br: 'a', cond: 'new', price: 1150, tint: '#4a1020' },
  { id: 'air', name: 'iPhone Air', br: 'a', cond: 'new', price: 790, tint: '#6f93ad' },
  { id: 's25', name: 'Galaxy S25 Ultra', br: 's', cond: 'new', price: 760, tint: '#566778' },
  { id: 'i16', name: 'iPhone 16 Pro', br: 'a', cond: 'new', price: 780, tint: '#8a7157' },
  { id: 'i14', name: 'iPhone 14 Pro', br: 'a', cond: 'used', price: 470, buy: 400, tint: '#3d304f' },
  { id: 'i12', name: 'iPhone 12 Pro', br: 'a', cond: 'used', price: 290, buy: 250, tint: '#1a3a4c' },
  { id: 'i13', name: 'iPhone 13 Pro Max', br: 'a', cond: 'used', price: 390, buy: 340, tint: '#587a90' },
  { id: 's22', name: 'Galaxy S22 Ultra', br: 's', cond: 'used', price: 360, buy: 310, tint: '#4d2430' },
  { id: 'i3', name: 'iPhone 13', br: 'a', cond: 'used', price: 310, buy: 270, tint: '#a08f87' },
  { id: 'f4', name: 'Galaxy Z Flip4', br: 's', cond: 'used', price: 270, buy: 230, tint: '#756c8e' },
  { id: 's21', name: 'Galaxy S21 Ultra', br: 's', cond: 'used', price: 245, buy: 210, tint: '#2f3238' },
  { id: 'i11', name: 'iPhone 11 Pro Max', br: 'a', cond: 'used', price: 205, buy: 170, tint: '#183c30' },
  { id: 'p6', name: 'Pixel 6 Pro', br: 'o', cond: 'used', price: 195, buy: 160, tint: '#323d3b' },
  { id: 's20', name: 'Galaxy S20 Ultra', br: 's', cond: 'used', price: 180, buy: 150, tint: '#474b52' },
];
const PLUS = [0, 60, 130];    // زيادة 256 و512
const TINTS = ['#14161a', '#2f3a46', '#566778', '#8a9aa8', '#1a3a4c', '#183c30', '#4a1020', '#8a3714', '#8a7157', '#3d304f', '#a08f87', '#c9ccd1'];
// مصمّمين المجسّمات، لازم أساميهم تضل ظاهرة (CC BY 4.0)
const CREDITS = [
  ['iPhone 18 Pro Max', 'Ranguel', 'iphone-18-pro-max-00c7189b1cb84cc79dc4d919400f3f03'], ['iPhone 17 Pro Max', 'MajdyModels', 'iphone-17-pro-max-87fc1df741384124a8ce0226d2b2058d'], ['iPhone Air', 'Taufiq K', 'iphone-17-air-c7dc58ee98e94251804dacf9f28363ad'], ['iPhone 16 Pro', 'tranminhluan', 'iphone-16-pro-96be8c7e49fa4f949855db3e7f2e64e0'], ['Galaxy S25 Ultra', 'Roberto Domínguez', 's-amsung-galaxy-s25-ultra-galaxy-9cdcd5cff5e9496e88820d306acf4455'],
  ['iPhone 14 Pro', 'akshatmittal', 'bfdd9206815a44cfa22b2cb8ca090285'], ['iPhone 13 Pro Max', 'DatSketch', '4328dea00e47497dbeac73c556121bc9'], ['iPhone 13', 'kirigami318', '2cac26f4dc554a7da6ac7fe5cf52d440'], ['iPhone 12 Pro', 'DatSketch', '05dfc991665e45c68c8b7062136c0c6e'], ['iPhone 11 Pro Max', 'Alien7878', 'a6c98228fe3e4a309dc87481c6970e70'],
  ['Galaxy S22 Ultra', 'pewcus-tunbek-4Buvso', 'fcfe3ca49ff243d4be1493c7fcc1c751'], ['Galaxy S21 Ultra', 'DatSketch', 'cd962832be7744efb6b37fe0ee2027e7'], ['Galaxy S20 Ultra', 'juanpavelazquez123', '8abacf30422f4c48842b8ffef5611e0f'], ['Galaxy Z Flip4', 'pewcus-tunbek-4Buvso', '571b7553874f4c459336861cc0cbe1f0'], ['Pixel 6 Pro', 'DatSketch', 'b9b58ca40c254f8dafd8370869af74fb'],
];
// cut: نسبة الخصم من سعر الجهاز. الذاكرة بتزيد مبلغ ثابت
const ASK = [
  { id: 'screen', label: ['الشاشة', 'Screen'], q: ['كيف الشاشة؟', 'How is the screen?'], side: 0, opts: [{ t: ['سليمة', 'Perfect'], cut: 0 }, { t: ['مخدوشة', 'Scratched'], cut: .08 }, { t: ['مكسورة', 'Cracked'], cut: .28 }] },
  { id: 'battery', label: ['البطارية', 'Battery'], q: ['كم صحة البطارية؟', 'What is the battery health?'], hint: ['الإعدادات، البطارية، صحة البطارية', 'Settings, Battery, Battery health'], side: 0, opts: [{ t: ['فوق 85%', 'Over 85%'], cut: 0, v: 94 }, { t: ['80 لـ 85%', '80 to 85%'], cut: .04, v: 83 }, { t: ['تحت 80%', 'Under 80%'], cut: .08, v: 71 }] },
  { id: 'body', label: ['الظهر', 'Back'], q: ['اقلبه، في خدوش؟', 'Flip it. Any scratches?'], side: 180, opts: [{ t: ['ولا خدش', 'None'], cut: 0 }, { t: ['خفيفة', 'A few'], cut: .04 }, { t: ['كثيرة', 'Lots'], cut: .12 }] },
  { id: 'storage', label: ['الذاكرة', 'Storage'], q: ['كم الذاكرة؟', 'How much storage?'], side: 0, opts: [{ t: ['128GB', '128GB'], add: 0 }, { t: ['256GB', '256GB'], add: 25 }, { t: ['512GB', '512GB'], add: 55 }] },
];
