// كل بيانات المحل هون: الاسم، الواتساب، الكنب، الأقمشة، الأسعار
const SHOP = {
  name: ['قعدة', 'Qaada'],
  whatsapp: '',               // رقم المحل بصيغة 9627XXXXXXXX. فاضي = الزبون بيختار المحادثة
};
// كل موديل ومقاساته. 2 = مقعدين، 3 = ثلاث مقاعد، L = زاوية
const FAMILIES = [
  { id: 'rawqa', name: ['رَوقة', 'Rawqa'], sizes: ['2', '3', 'L'], say: ['مخدات عريضة ورجل خشب', 'Deep cushions, wooden legs'] },
  { id: 'lamma', name: ['لمّة', 'Lamma'], sizes: ['3', 'L'], say: ['للعيلة والضيوف، رجل معدن', 'For family and guests, metal legs'] },
  { id: 'sanad', name: ['سَنَد', 'Sanad'], sizes: ['2', '3', 'L'], say: ['مقعد مغرّز ومخدات مدوّرة', 'Tufted seat, round bolsters'] },
  { id: 'layali', name: ['ليالي', 'Layali'], sizes: ['3'], say: ['ظهر مضلّع ورجل ذهبي', 'Channelled back, golden legs'] },
  { id: 'ghaima', name: ['غيمة', 'Ghaima'], sizes: ['2', '3'], say: ['غميقة، ومعها أربع مخدات', 'Extra deep, with four pillows'] },
  { id: 'basha', name: ['باشا', 'Basha'], sizes: ['3'], say: ['تشستر كلاسيك بأزرار', 'Classic buttoned Chesterfield'] },
  { id: 'mada', name: ['مدى', 'Mada'], sizes: ['2', '3', 'L'], say: ['خطوط مستقيمة ورجل معدن', 'Straight lines, metal legs'] },
  { id: 'hana', name: ['هَنا', 'Hana'], sizes: ['2', '3'], say: ['ذراع منحني وناعم', 'Soft curved arms'] },
  { id: 'dalal', name: ['دلال', 'Dalal'], sizes: ['2', '3'], say: ['زوايا مدوّرة وظهر مغرّز', 'Rounded corners, tufted back'] },
  { id: 'zaytoon', name: ['زيتون', 'Zaytoon'], sizes: ['3'], say: ['قاعدة خشب ظاهرة', 'Exposed wooden base'] },
];
const SIZES = { 2: ['مقعدين', '2 seats'], 3: ['3 مقاعد', '3 seats'], L: ['زاوية', 'Corner'] };
const PRICES = {
  sofa: { rawqa2: 460, rawqa3: 620, rawqaL: 830, lamma3: 640, lammaL: 1180, sanad2: 490, sanad3: 650, sanadL: 890, layali3: 720, ghaima2: 540, ghaima3: 690, basha3: 780, mada2: 420, mada3: 560, madaL: 980, hana2: 450, hana3: 580, dalal2: 440, dalal3: 570, zaytoon3: 660 },
  fabric: { linen: 0, wool: 40, teddy: 60, velvet: 70 },
};
// الألوان بتتغيّر من هون. أول رقم هو لون القماش نفسه
const FABRICS = {
  linen: { name: ['كتان', 'Linen'], say: ['بيتنفّس، وخفيف بالصيف', 'Breathes, light in summer'], colors: [['#8a402d', 'قرميدي', 'Brick'], ['#c4ad88', 'رملي', 'Sand'], ['#5a6140', 'زيتي', 'Olive'], ['#2c4263', 'كحلي', 'Navy'], ['#8d8c88', 'رمادي', 'Grey'], ['#ddd5c5', 'سكّري', 'Off-white'], ['#bf8826', 'خردلي', 'Mustard'], ['#bd7f78', 'زهري', 'Dusty pink']] },
  velvet: { name: ['مخمل', 'Velvet'], say: ['ناعم، ولونه غني بالليل', 'Soft, rich colour at night'], colors: [['#1c4638', 'زمردي', 'Emerald'], ['#541321', 'نبيتي', 'Burgundy'], ['#1c2f60', 'كحلي', 'Navy'], ['#17525e', 'بترولي', 'Petrol'], ['#b57a16', 'خردلي', 'Mustard'], ['#b4697a', 'زهري', 'Rose'], ['#b9a78e', 'بيج', 'Beige'], ['#2a2a2e', 'أسود', 'Black']] },
  teddy: { name: ['تيدي', 'Teddy'], say: ['دافي ومنفوش، للشتا', 'Warm and fluffy, for winter'], colors: [['#e4dac8', 'كريمي', 'Cream'], ['#b8803f', 'عسلي', 'Honey'], ['#5e3c2a', 'شوكولا', 'Chocolate'], ['#9a9893', 'رمادي', 'Grey'], ['#6d7352', 'زيتوني', 'Olive'], ['#93492f', 'قرميدي', 'Brick']] },
  wool: { name: ['صوف', 'Wool'], say: ['سميك، وبيتحمّل الولاد', 'Thick, stands up to kids'], colors: [['#4a4b50', 'فحمي', 'Charcoal'], ['#8c8e90', 'رمادي', 'Grey'], ['#b8a78c', 'بيج', 'Beige'], ['#465a7a', 'أزرق', 'Blue'], ['#5d7158', 'أخضر', 'Green'], ['#8a4431', 'قرميدي', 'Brick']] },
};
// أصحاب المجسّمات، لازم تضل أساميهم ظاهرة (CC BY 4.0)
const CREDITS = [['Sofas, lamp, wall art, table, rug and vase: Amazon Berkeley Objects, © Amazon.com', 'https://amazon-berkeley-objects.s3.amazonaws.com/index.html'], ['Plant: “Ficus” by jherberhold', 'https://sketchfab.com/3d-models/be65b876e67e48e7a2085101c4d788ec'], ['Textures: Poly Haven (CC0)', 'https://polyhaven.com']];
