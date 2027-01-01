// كل بيانات المحل هون: الاسم، الواتساب، الكنب، الأقمشة، والأسعار
const SHOP = { ar: 'قعدة', en: 'Qaada', whatsapp: '' }; // رقم المحل بصيغة 9627XXXXXXXX. فاضي = الزبون بيختار المحادثة
// الأشكال اللي إلها مجسّم حقيقي. mesh: أي مجسم لأي مقاس، arm: عرض الذراع بالسم، slim: أضيق عرض بتفوت فيه وهي مايلة وبدون رجلين، leg: طول الرجل
const BODIES = {
  rawqa: { ar: 'مخدات عريضة', en: 'Deep cushions', mesh: { 2: 'rawqa2', 3: 'rawqa3' }, arm: 15, slim: 79, leg: 14 },
  sanad: { ar: 'مخدات مدوّرة', en: 'Round bolsters', mesh: { 2: 'sanad2', 3: 'sanad3' }, arm: 30, slim: 66, leg: 12 },
  hana: { ar: 'ذراع منحني', en: 'Curved arms', mesh: { 2: 'hana2', 3: 'hana3' }, arm: 18, slim: 75, leg: 16 },
  layali: { ar: 'ظهر مضلّع', en: 'Channelled back', mesh: { 3: 'layali3' }, arm: 16, slim: 64, leg: 17 },
  basha: { ar: 'تشستر بأزرار', en: 'Chesterfield', mesh: { 3: 'basha3' }, arm: 30, slim: 71, leg: 8 },
  dalal: { ar: 'زوايا مدوّرة', en: 'Rounded corners', mesh: { 2: 'dalal2', 3: 'dalal3' }, arm: 13, slim: 75, leg: 10 },
  mada: { ar: 'خطوط مستقيمة', en: 'Straight lines', mesh: { 2: 'mada2', 3: 'mada3' }, arm: 11, slim: 77, leg: 12 },
  zaytoon: { ar: 'قاعدة خشب', en: 'Wooden base', mesh: { 3: 'zaytoon3' }, arm: 10, slim: 66, leg: 13 },
  ghaima: { ar: 'غميقة بمخدات', en: 'Extra deep', mesh: { 2: 'ghaima2', 3: 'ghaima3' }, arm: 14, slim: 109, leg: 0 },
  lamma: { ar: 'ظهر عالي', en: 'High back', mesh: { 3: 'lamma3' }, arm: 18, slim: 85, leg: 16 },
};
// الموديلات الجاهزة. s: لكل مقاس [العرض سم، السعر]، d: العمق سم. صاحب المحل بيغيّرهم من شاشته
const MODELS = [
  { id: 'rawqa', body: 'rawqa', ar: 'رَوقة', en: 'Rawqa', d: 90, s: { 2: [158, 460], 3: [225, 620] }, f: ['velvet', 0] },
  { id: 'basha', body: 'basha', ar: 'باشا', en: 'Basha', d: 94, s: { 2: [176, 590], 3: [238, 780] }, f: ['velvet', 1] },
  { id: 'layali', body: 'layali', ar: 'ليالي', en: 'Layali', d: 90, s: { 2: [156, 540], 3: [214, 720] }, f: ['velvet', 3] },
  { id: 'hana', body: 'hana', ar: 'هَنا', en: 'Hana', d: 96, s: { 2: [162, 450], 3: [204, 580] }, f: ['linen', 6] },
  { id: 'sanad', body: 'sanad', ar: 'سَنَد', en: 'Sanad', d: 91, s: { 2: [188, 490], 3: [221, 650] }, f: ['wool', 3] },
  { id: 'dalal', body: 'dalal', ar: 'دلال', en: 'Dalal', d: 91, s: { 2: [163, 440], 3: [203, 570] }, f: ['velvet', 5] },
  { id: 'mada', body: 'mada', ar: 'مدى', en: 'Mada', d: 87, s: { 2: [157, 420], 3: [225, 560] }, f: ['linen', 3] },
  { id: 'zaytoon', body: 'zaytoon', ar: 'زيتون', en: 'Zaytoon', d: 96, s: { 2: [166, 500], 3: [227, 660] }, f: ['linen', 2] },
  { id: 'ghaima', body: 'ghaima', ar: 'غيمة', en: 'Ghaima', d: 123, s: { 2: [187, 540], 3: [238, 690] }, f: ['teddy', 0] },
  { id: 'lamma', body: 'lamma', ar: 'لمّة', en: 'Lamma', d: 87, s: { 2: [160, 480], 3: [221, 640] }, f: ['wool', 0] },
];
// زيادة سعر القماش على كل كنبة، بالدينار
const FABRIC_PRICE = { linen: 0, wool: 40, teddy: 60, velvet: 70 };
// الألوان بتتغيّر من هون
const FABRICS = {
  velvet: { ar: 'مخمل', en: 'Velvet', colors: [['#14604a', 'زمردي', 'Emerald'], ['#7a1530', 'نبيتي', 'Burgundy'], ['#1f3a80', 'كحلي', 'Navy'], ['#0f6674', 'بترولي', 'Petrol'], ['#c98a14', 'خردلي', 'Mustard'], ['#cf6f88', 'زهري', 'Rose'], ['#b9a78e', 'بيج', 'Beige'], ['#2a2a2e', 'أسود', 'Black']] },
  linen: { ar: 'كتان', en: 'Linen', colors: [['#a84a30', 'قرميدي', 'Brick'], ['#c4ad88', 'رملي', 'Sand'], ['#66703f', 'زيتي', 'Olive'], ['#2f4c78', 'كحلي', 'Navy'], ['#8d8c88', 'رمادي', 'Grey'], ['#e6dfd0', 'سكّري', 'Off-white'], ['#cf9426', 'خردلي', 'Mustard'], ['#cb8a82', 'زهري', 'Dusty pink']] },
  teddy: { ar: 'تيدي', en: 'Teddy', colors: [['#ece3d2', 'كريمي', 'Cream'], ['#c08a48', 'عسلي', 'Honey'], ['#6b4430', 'شوكولا', 'Chocolate'], ['#9a9893', 'رمادي', 'Grey'], ['#77805a', 'زيتوني', 'Olive'], ['#a8523a', 'قرميدي', 'Brick']] },
  wool: { ar: 'صوف', en: 'Wool', colors: [['#56585f', 'فحمي', 'Charcoal'], ['#96989a', 'رمادي', 'Grey'], ['#c0b096', 'بيج', 'Beige'], ['#47669a', 'أزرق', 'Blue'], ['#5f7d58', 'أخضر', 'Green'], ['#a04a34', 'قرميدي', 'Brick']] },
};
const LIMITS = { n: [2, 18], W: [240, 900], D: [240, 800], door: [60, 140] };
// أصحاب المجسّمات، لازم يضل اسمهم ظاهر (CC BY 4.0)
const CREDIT = ['Sofas: Amazon Berkeley Objects, © Amazon.com, CC BY 4.0', 'https://amazon-berkeley-objects.s3.amazonaws.com/index.html'];
const T = {
  q: ['كم واحد بتقعدوا؟', 'How many of you sit?'], ppl: ['أشخاص', 'people'], sub: ['زيد الناس وشوف القعدة كيف بتكبر', 'Add people and watch the seating grow'],
  more: ['زيد واحد', 'Add one'], less: ['نقّص واحد', 'Remove one'], jod: ['دينار', 'JOD'], cm: ['سم', 'cm'],
  toroom: ['زبّطها على غرفتي', 'Fit it to my room'], tosofa: ['اختار الكنب والقماش', 'Choose sofa and fabric'], toorder: ['كمّل الطلب', 'Go to order'], todoor: ['بتفوت من بابي؟', 'Will it fit my door?'],
  door: ['الباب', 'Door'], doorw: ['عرض بابك', 'Your door width'], doorup: ['بتفوت زي ما هي، وبضل', 'It passes as it is, with'], tip: ['بتفوت مايلة وبدون رجلين، وبضل', 'It passes tilted with legs off, with'], tip0: ['بتفوت مايلة، وبضل', 'It passes tilted, with'], left: ['سم', 'cm to spare'], nope: ['ما بتفوت من هالباب، ناقصها', 'It will not pass this door. It needs'], more2: ['سم', 'cm more'], swap: ['هاي بتفوت:', 'This one passes:'], replay: ['عيد الحركة', 'Play again'], passes: ['بتفوت', 'passes'], passt: ['بتفوت مايلة وبدون رجلين', 'passes tilted, legs off'], passt0: ['بتفوت مايلة', 'passes tilted'], passn: ['ما بتفوت، بدها حكي مع المحل', 'does not pass, to discuss'],
  count: ['العدد', 'People'], room: ['الغرفة', 'Room'], sofa: ['الكنب', 'Sofa'], order: ['الطلب', 'Order'], save: ['الحفظ', 'Save'],
  W: ['الحيط الطويل', 'Back wall'], D: ['طول الغرفة', 'Room length'], cap: ['بهالغرفة بتوسّع لحد', 'This room seats up to'], spare: ['وبضل محل لضيف', 'with a place left for a guest'], spares: ['وبضل محل لضيفين', 'with two places left for guests'],
  floor1: ['واحد بيقعد عالأرض', '1 sits on the floor'], floorN: ['بيقعدوا عالأرض', 'sit on the floor'], fitN: ['خليهم', 'Make it'], tight: ['الغرفة ضيّقة على هالكنب', 'The room is too small for this sofa'],
  models: ['شو الكنب اللي بدك إياه؟', 'Which sofa do you want?'], fabric: ['القماش', 'Fabric'], from: ['من', 'from'],
  name: ['اسمك', 'Your name'], need: ['اكتب اسمك عشان نعرف لمين الطلب', 'Write your name so we know whose order it is'], send: ['ابعت الطلب واتساب', 'Send on WhatsApp'], est: ['السعر', 'Price'], estn: ['سعر تجريبي، والمحل بيأكده بعد ما ياخد القياس.', 'Demo price. The shop confirms it after measuring.'],
  sent: ['تفضّلوا اقعدوا يا', 'Have a seat,'], sentp: ['الطلب وصل شاشة المحل كمان. هيك صاحب المحل بيشوفه:', 'The order is on the shop screen too. This is what the owner sees:'], see: ['شوف شاشة المحل', 'See the shop screen'], again: ['قعدة جديدة', 'Start again'], wa: ['افتح واتساب مرة ثانية', 'Open WhatsApp again'],
  shop: ['شاشة صاحب المحل', 'Shop owner screen'], demo: ['موقع تجريبي والأسعار مش حقيقية', 'Demo site, prices are not real'],
  orders: ['الطلبات', 'Orders'], mods: ['الموديلات', 'Models'], prices: ['القماش', 'Fabrics'], sample: ['طلب مثال', 'Sample order'], noorders: ['ما في طلبات لسا، هاد مثال.', 'No orders yet, this is a sample.'], pieces: ['القطع', 'Pieces'], piece: ['القطعة', 'Piece'], qty: ['عدد', 'Qty'], dims: ['القياس', 'Size'], seats: ['مقاعد', 'Seats'], cloth: ['م قماش', 'm of fabric'], roomis: ['الغرفة', 'Room'],
  add: ['ضيف موديل جديد', 'Add a new model'], edit: ['عدّل', 'Edit'], hide: ['خبّي', 'Hide'], show: ['أظهر', 'Show'], up: ['طلّعه', 'Move up'], del: ['احذف', 'Delete'], hid: ['مخبّى', 'Hidden'], undo: ['رجّعه', 'Undo'], deld: ['انحذف', 'Deleted'], savedm: ['انحفظ، وصار عند الزباين', 'Saved, customers see it now'], keep1: ['لازم يضل موديل واحد ظاهر', 'Keep at least one model visible'],
  shape: ['أقرب شكل لكنبتك', 'Closest shape to your sofa'], mname: ['اسم الموديل', 'Model name'], mnameEn: ['الاسم بالإنجليزي', 'Name in English'], msizes: ['المقاسات والأسعار', 'Sizes and prices'], width: ['العرض', 'Width'], price: ['السعر', 'Price'], depth: ['العمق', 'Depth'], seat2: ['لشخصين', '2 people'], seat3: ['لثلاثة', '3 people'], seat4: ['لأربعة', '4 people'], photo: ['حط صورة الكنبة', 'Add a photo'], photoDel: ['شيل الصورة', 'Remove photo'], photon: ['الصورة غلاف بس. المجسم بياخد القياسات اللي كتبتها، وبيركب بقعدة الزبون.', 'The photo is only a cover. The 3D sofa uses your sizes and joins the customer’s seating.'], savem: ['احفظ الموديل', 'Save model'],
  needm: ['اكتب اسم الموديل', 'Write the model name'], needs: ['شغّل مقاس واحد على الأقل', 'Turn on at least one size'], wbad: ['العرض لازم يكون بين', 'Width must be between'], dbad: ['العمق لازم يكون بين 70 و130', 'Depth must be 70 to 130'], pbad: ['اكتب السعر بالأرقام', 'Write the price in numbers'], full: ['ما ضل مساحة عالجهاز، احذف موديل أو صورة', 'No space left on this device, delete a model or a photo'], photoBad: ['ما قدرنا نفتح الصورة، جرّب غيرها', 'Could not open that photo, try another'],
  ptip: ['زيادة القماش على كل كنبة', 'Fabric surcharge per sofa'], local: ['نسخة تجريبية: التعديلات والطلبات بتضل على هالجهاز بس.', 'Demo: edits and orders stay on this device only.'], back: ['رجوع', 'Back'], sound: ['الصوت', 'Sound'], turn: ['اسحب لتلف القعدة', 'Drag to turn'], pull: ['اسحب الحيط لقياس غرفتك', 'Drag the walls to your size'], try: ['جرّبه بقعدة', 'Try it in a room'], nogl: ['جهازك ما بيفتح المجسم', 'This device cannot show the 3D view'],
};
