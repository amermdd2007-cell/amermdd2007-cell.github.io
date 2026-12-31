// كل بيانات المحل هون: الاسم، الواتساب، الأجهزة، الأسعار
const SHOP = {
  name: ['رنّة', 'Ranneh'],
  whatsapp: '',               // رقم المحل بصيغة 9627XXXXXXXX. فاضي = الزبون بيختار المحادثة
  hours: ['كل يوم من 10 الصبح لـ 10 المسا', 'Every day, 10 am to 10 pm'],
};
const PHONES = {
  i12: { name: 'iPhone 12 Pro', glow: '#0c5a55', deep: '#03211f' },
  i13: { name: 'iPhone 13 Pro Max', glow: '#2f6796', deep: '#07192b' },
  s21: { name: 'Galaxy S21 Ultra', glow: '#8a3a1c', deep: '#230b05' },
  i14: { name: 'iPhone 14 Pro', glow: '#5d4590', deep: '#150d26' },
  s22: { name: 'Galaxy S22 Ultra', glow: '#8d3a4a', deep: '#260a12' },
  i3: { name: 'iPhone 13', glow: '#8d4560', deep: '#260c17' },
  i11: { name: 'iPhone 11 Pro Max', glow: '#1d6b4c', deep: '#04201a' },
  s20: { name: 'Galaxy S20 Ultra', glow: '#4a6472', deep: '#0c161c' },
  f4: { name: 'Galaxy Z Flip4', glow: '#62539c', deep: '#140e2a' },
  p6: { name: 'Pixel 6 Pro', glow: '#2c6b63', deep: '#061d1b' },
  i18: { name: 'iPhone 18 Pro Max', glow: '#8a2440', deep: '#25060f' },
  i17: { name: 'iPhone 17 Pro Max', glow: '#a04a1a', deep: '#2a1004' },
  air: { name: 'iPhone Air', glow: '#3d7699', deep: '#08202e' },
  i16: { name: 'iPhone 16 Pro', glow: '#7d6246', deep: '#20160c' },
  s25: { name: 'Galaxy S25 Ultra', glow: '#4559a0', deep: '#0c1230' },
};
// old: أعلى سعر للجهاز المستعمل، new: سعر الجهاز 128GB، plus: زيادة الذاكرة. الترتيب هون هو ترتيب العرض
const PRICES = {
  old: { i14: 430, i13: 340, i3: 270, i12: 250, i11: 170, s22: 320, s21: 210, s20: 150, f4: 230, p6: 160 },
  new: { i18: 1150, i17: 990, air: 790, i16: 780, s25: 760, i14: 499, s22: 420, i13: 390 }, plus: [0, 60, 130],
};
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
