// كل بيانات المحل هون: الأسماء، الأسعار، المقاسات. غيّر من هالملف بس.
const SHOP = { ar: 'دُرفة', en: 'Durfeh', whatsapp: '' }; // whatsapp: '9627XXXXXXXX'
const SHEET = { w: 122, l: 244, kerf: .4 }; // لوح الخشب بالسانتي وسماكة المنشار
const WOODS = [ // rate: سعر متر الواجهة بالدينار
  { id: 'walnut', img: 'walnut', ar: 'جوز', en: 'Walnut', rate: 45 },
  { id: 'oak', img: 'oak', ar: 'بلوط', en: 'Oak', rate: 38 },
  { id: 'teak', img: 'teak', ar: 'تيك', en: 'Teak', rate: 42 },
  { id: 'rose', img: 'rose', ar: 'سيسم', en: 'Rosewood', rate: 48 },
  { id: 'maple', img: 'maple', ar: 'قيقب', en: 'Maple', rate: 35 },
  { id: 'black', img: 'black', ar: 'بلوط أسود', en: 'Black oak', rate: 40 },
  { id: 'cream', hex: '#efe6d3', ar: 'دهان سكري', en: 'Cream paint', rate: 30 },
  { id: 'brick', hex: '#a5452f', ar: 'دهان قرميدي', en: 'Brick paint', rate: 30 },
  { id: 'olive', hex: '#66703c', ar: 'دهان زيتي', en: 'Olive paint', rate: 30 },
  { id: 'navy', hex: '#1f3157', ar: 'دهان كحلي', en: 'Navy paint', rate: 30 },
];
const RATES = { body: 14, back: 6, drawer: 12, handle: 3, top: 55, fit: 60 }; // متر الهيكل، متر الظهر، الجارور، المسكة، متر الرخام الطولي، التركيب
// mod: أعرض وحدة قبل ما نضيف خانة جديدة
const TYPES = {
  wardrobe: { ar: 'خزانة', en: 'Wardrobe', W: [80, 420, 240], H: [180, 244, 236], D: [45, 65, 60], mod: 96, kinds: ['hang', 'shelves', 'mix', 'two'] },
  kitchen: { ar: 'مطبخ', en: 'Kitchen', W: [150, 480, 300], H: [200, 245, 225], D: [55, 65, 60], mod: 64, kinds: ['doors', 'drawers', 'hob', 'sink'] },
  library: { ar: 'مكتبة', en: 'Bookcase', W: [60, 420, 240], H: [90, 244, 230], D: [24, 45, 34], mod: 84, kinds: ['open', 'base', 'deskless'] },
  tv: { ar: 'طاولة تلفزيون', en: 'TV unit', W: [100, 360, 220], H: [34, 75, 50], D: [35, 55, 42], mod: 78, kinds: ['drawers', 'doors', 'open'] },
};
const KINDS = {
  hang: ['تعليق', 'Hanging'], shelves: ['رفوف', 'Shelves'], mix: ['تعليق وجوارير', 'Hanging, drawers'], two: ['تعليق دورين', 'Double hanging'],
  doors: ['درفة', 'Door'], drawers: ['جوارير', 'Drawers'], hob: ['غاز', 'Hob'], sink: ['مجلى', 'Sink'],
  open: ['مفتوح', 'Open'], base: ['درفة تحت', 'Door below'], deskless: ['جوارير تحت', 'Drawers below'],
};
const FRONTS = { flat: ['سادة', 'Plain'], flute: ['مضلّع', 'Fluted'], frame: ['بإطار', 'Framed'] };
const HANDLES = { brass: ['نحاسي', 'Brass'], black: ['أسود', 'Black'], none: ['بدون', 'None'] };
// الشغل الجاهز بالصفحة الأولى
const READY = [
  { id: 'r1', ar: 'خزانة أربع درف', en: 'Four-door wardrobe', s: { type: 'wardrobe', W: 190, H: 236, D: 60, wood: 'walnut', front: 'flute', handle: 'none', cols: ['mix', 'shelves'] } },
  { id: 'r2', ar: 'مطبخ حيط واحد', en: 'One-wall kitchen', s: { type: 'kitchen', W: 300, H: 225, D: 60, wood: 'olive', front: 'frame', handle: 'brass', cols: ['drawers', 'hob', 'doors', 'sink', 'doors'] } },
  { id: 'r3', ar: 'مكتبة للسقف', en: 'Floor-to-ceiling bookcase', s: { type: 'library', W: 240, H: 236, D: 34, wood: 'oak', front: 'flat', handle: 'brass', cols: ['base', 'deskless', 'base'] } },
  { id: 'r4', ar: 'طاولة تلفزيون', en: 'Low TV unit', s: { type: 'tv', W: 220, H: 48, D: 42, wood: 'teak', front: 'flute', handle: 'none', cols: ['drawers', 'open', 'doors'] } },
  { id: 'r5', ar: 'خزانة قرميدي', en: 'Brick wardrobe', s: { type: 'wardrobe', W: 260, H: 240, D: 60, wood: 'brick', front: 'frame', handle: 'brass', cols: ['two', 'mix', 'shelves'] } },
  { id: 'r6', ar: 'مكتبة جوز', en: 'Walnut bookcase', s: { type: 'library', W: 160, H: 200, D: 32, wood: 'walnut', front: 'flat', handle: 'black', cols: ['open', 'deskless'] } },
];
const T = {
  h1: ['اسحب المتر، وخزانتك بتكبر قدامك', 'Pull the tape and watch it grow'],
  sub: ['قيس حيطك، اختار خشبك، والنجار بتوصله قائمة القص جاهزة.', 'Measure your wall, pick the wood, and the carpenter gets a ready cut list.'],
  pull: ['اسحب المتر', 'Pull the tape'], ready: ['أو ابدأ من شغل جاهز', 'Or start from a ready design'],
  size: ['القياس', 'Size'], wood: ['الخشب', 'Wood'], inside: ['من جوّا', 'Inside'], order: ['الطلب', 'Order'],
  W: ['العرض', 'Width'], H: ['الارتفاع', 'Height'], D: ['العمق', 'Depth'], cm: ['سم', 'cm'], jod: ['دينار', 'JOD'],
  nextwood: ['اختار الخشب', 'Choose the wood'], nextin: ['رتّبها من جوّا', 'Arrange the inside'], nextorder: ['بدي ياها', 'I want this one'],
  front: ['شكل الدرفة', 'Door style'], handle: ['المسكة', 'Handle'], cols: ['عدد الخانات', 'Columns'], tapcol: ['اكبس على أي خانة وغيّرها', 'Tap a column to change it'], col: ['الخانة', 'Column'],
  openall: ['افتح الدرف', 'Open the doors'], closeall: ['سكّر الدرف', 'Close the doors'],
  est: ['سعر تقريبي مع التركيب', 'Estimate, fitted'], estn: ['السعر النهائي بعد ما النجار يقيس عندك.', 'Final price after the carpenter measures at your place.'],
  name: ['اسمك', 'Your name'], need: ['اكتب اسمك عشان نعرف الطلب لمين', 'Write your name so we know whose order it is'], send: ['ابعت الطلب عالواتساب', 'Send the order on WhatsApp'],
  sent: ['وصل الطلب يا', 'Order ready,'], sentp: ['إذا ما انفتح الواتساب، افتحه من هون.', 'If WhatsApp did not open, open it here.'], wa: ['افتح واتساب', 'Open WhatsApp'],
  see: ['شوف شو وصل النجار', 'See what the carpenter got'], again: ['صمّم وحدة ثانية', 'Design another'],
  shop: ['شاشة النجار', 'Carpenter screen'], exit: ['ارجع للزبون', 'Back to the customer'], orders: ['الطلبات', 'Orders'], prices: ['الأسعار', 'Prices'],
  cut: ['قائمة القص', 'Cut list'], sheets: ['ألواح', 'sheets'], sheetsN: ['عدد الألواح', 'Sheets'], waste: ['الهدر', 'Waste'], edge: ['شريط حواف', 'Edge band'], hinge: ['مفصلات', 'Hinges'], runner: ['سكك جوارير', 'Drawer runners'], m: ['م', 'm'],
  fold: ['ركّبها', 'Assemble'], unfold: ['فكّكها ألواح', 'Lay out on sheets'], noorders: ['لسا ما في طلبات. هاي خزانة للتجربة.', 'No orders yet. Here is a sample.'], sample: ['تجربة', 'Sample'],
  piece: ['القطعة', 'Part'], qty: ['العدد', 'Qty'], dims: ['الطول × العرض', 'Length × width'], mat: ['اللوح', 'Board'],
  demo: ['نموذج تجريبي من وصلة، والأسعار للعرض.', 'A Wasla demo, prices are samples.'], credit: ['صور الخشب: Poly Haven (CC0)', 'Wood photos: Poly Haven (CC0)'],
  nogl: ['جهازك ما بيفتح المجسم. جرّب متصفح ثاني.', 'This device cannot show the 3D model. Try another browser.'],
  turn: ['لفّها بإصبعك', 'Turn it with your finger'], saved: ['انحفظ', 'Saved'], per: ['للمتر', 'per m²'],
  rate_body: ['متر الهيكل', 'Carcass per m²'], rate_back: ['متر الظهر', 'Back per m²'], rate_drawer: ['الجارور', 'Drawer'], rate_handle: ['المسكة', 'Handle'], rate_top: ['متر سطح المطبخ', 'Worktop per m'], rate_fit: ['النقل والتركيب', 'Delivery and fitting'],
  models: ['الموديلات', 'Designs'], add: ['أضف موديل جديد', 'Add a design'], edit: ['عدّل', 'Edit'], hide: ['إخفاء', 'Hide'], show: ['إظهار', 'Show'], del: ['حذف', 'Delete'], up: ['قدّمه', 'Move up'], hid: ['مخفي عن الزبون', 'Hidden from customers'],
  deleted: ['انحذف', 'Deleted'], undo: ['رجّعه', 'Undo'], save: ['الحفظ', 'Save'], savem: ['احفظ الموديل', 'Save the design'], nextsave: ['التالي: الاسم والسعر', 'Next: name and price'], mname: ['اسم الموديل', 'Design name in Arabic'], mnameEn: ['الاسم بالإنجليزي (اختياري)', 'Name in English (optional)'],
  mprice: ['سعر ثابت بالدينار (اختياري)', 'Fixed price in JOD (optional)'], mcalc: ['إذا تركته فاضي بينحسب لحاله:', 'Left empty, it is worked out:'], needm: ['اكتب اسم الموديل', 'Write the design name'], photo: ['حط صورة من شغلك', 'Use a photo of your work'], photoDel: ['رجّع صورة المجسم', 'Use the 3D picture'], photoOk: ['الصورة جاهزة', 'Photo ready'], photoBad: ['هاي الصورة ما فتحت، جرّب غيرها', 'That photo did not open, try another'],
  mlim: ['العرض اللي بتفصّله لهالموديل (سم)', 'Widths you make this in (cm)'], from: ['من', 'From'], to: ['لـ', 'To'], mlimn: ['الزبون بيسحب المتر بين هالرقمين، والموديل بيكبر والسعر وقائمة القص بيتغيروا معه.', 'Customers pull the tape between these two; the design, price and cut list follow.'], lbad: ['عرض الموديل لازم يكون بين الرقمين', 'The design width must sit between the two'],
  savedm: ['انحفظ الموديل، وصار بالصفحة الأولى', 'Saved, now on the front page'], full: ['ما في مساحة على الجهاز. احذف موديل أو صورة وجرّب.', 'No space left on this device. Delete a design or photo and retry.'], local: ['التعديلات محفوظة على هالجهاز بس، لأنها نسخة تجريبية.', 'Changes are kept on this device only, as this is a demo.'], ptip: ['اكبس على أي رقم واكتب السعر الجديد.', 'Tap any number and type the new price.'], pbad: ['اكتب رقم صحيح', 'Enter a valid number'],
  sound: ['الصوت', 'Sound'], back: ['رجوع', 'Back'],
};
const PARTS = { side: ['جنب', 'Side'], end: ['جنب ظاهر', 'End panel'], tb: ['أرضية وسقف', 'Top and bottom'], shelf: ['رف', 'Shelf'], back: ['ظهر', 'Back'], door: ['درفة', 'Door'], dfront: ['وجه جارور', 'Drawer front'], dside: ['جنب جارور', 'Drawer side'], dbox: ['ظهر جارور', 'Drawer back'], dbot: ['أرضية جارور', 'Drawer bottom'], kick: ['نعلة', 'Plinth'] };
