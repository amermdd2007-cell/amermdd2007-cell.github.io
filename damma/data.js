/* كل إشي بيتغيّر للمحل موجود بهالملف: الاسم، الرقم، الورد، الأسعار، المناطق */
const SHOP = { name: ['ضُمّة', 'Damma'], whatsapp: '', cutoff: 17, currency: 'JOD', max: 60 };
/* [عربي، إنجليزي]، السعر بالدينار، تجريبي */
const FLOWERS = [
  { id: 'red', n: ['جوري أحمر', 'Red rose'], p: 2 }, { id: 'blush', n: ['جوري زهري', 'Blush rose'], p: 2 }, { id: 'white', n: ['جوري أبيض', 'White rose'], p: 2 },
  { id: 'peony', n: ['فاوانيا فوشي', 'Fuchsia peony'], p: 4 }, { id: 'tulip', n: ['توليب أحمر', 'Red tulip'], p: 2.5 }, { id: 'peach', n: ['جوري خوخي', 'Peach rose'], p: 2 },
  { id: 'lily', n: ['زنبق برتقالي', 'Orange lily'], p: 3.5 }, { id: 'wine', n: ['جوري خمري', 'Wine rose'], p: 2 }, { id: 'peonyw', n: ['فاوانيا زهري فاتح', 'Soft pink peony'], p: 4 },
  { id: 'mum', n: ['أقحوان زهري', 'Pink daisy'], p: 1.5 }, { id: 'honey', n: ['جوري عسلي', 'Honey rose'], p: 2 }, { id: 'tulipy', n: ['توليب مشمشي', 'Apricot tulip'], p: 2.5 },
  { id: 'orchid', n: ['أوركيد', 'Orchid'], p: 5 }, { id: 'cosmos', n: ['كوزموس', 'Cosmos'], p: 2 }, { id: 'tulipp', n: ['توليب زهري', 'Pink tulip'], p: 2.5 }, { id: 'gerb', n: ['أقحوان أصفر', 'Yellow daisy'], p: 1.5 },
  { id: 'gyp', n: ['جبسوفيلا', "Baby's breath"], p: 1 }, { id: 'euc', n: ['أوكالبتوس', 'Eucalyptus'], p: 1, max: 7 },
];
const WRAPS = [
  { id: 'blush', n: ['زهري', 'Blush'], c: '#d9a79a', p: 2.5 }, { id: 'kraft', n: ['كرافت', 'Kraft'], c: '#b98a5c', p: 2.5 }, { id: 'ivory', n: ['عاجي', 'Ivory'], c: '#efe4d4', p: 2.5 },
  { id: 'night', n: ['غامق', 'Dark'], c: '#2b1418', p: 2.5 }, { id: 'sage', n: ['ميرمية', 'Sage'], c: '#8d9b7b', p: 2.5 },
];
const GIFTS = [{ id: 'teddy', n: ['دبدوب', 'Teddy bear'], p: 12 }, { id: 'choc', n: ['شوكولاتة', 'Chocolates'], p: 9 }, { id: 'candle', n: ['شمعة', 'Candle'], p: 6 }];
/* باقات جاهزة: الزبون بيبدأ منها وبيغيّر فيها */
const READY = [
  { id: 'love', n: ['بحبك', 'I love you'], f: { red: 12, gyp: 3 }, w: 'night' },
  { id: 'mom', n: ['لأمي', 'For mom'], f: { peony: 4, blush: 5, white: 4, euc: 5 }, w: 'blush' },
  { id: 'grad', n: ['مبروك التخرج', 'Graduation'], f: { gerb: 5, white: 4, peach: 4, tulipy: 3, euc: 4 }, w: 'kraft' },
  { id: 'sorry', n: ['آسف', "I'm sorry"], f: { tulipp: 9, white: 3, gyp: 2 }, w: 'ivory' },
  { id: 'well', n: ['سلامتك', 'Get well'], f: { peach: 5, lily: 3, honey: 4, mum: 3, euc: 5 }, w: 'sage' },
];
const WORDS = [
  [['ميلاد', 'Birthday'], ['كل سنة وإنتِ سالمة،\nوكل سنة أحلى من اللي قبلها.', 'Happy birthday.\nEvery year better than the last.']],
  [['بحبك', 'Love'], ['بحبك.\nوما بدي مناسبة عشان أحكيها.', 'I love you.\nI never needed an occasion to say it.']],
  [['لأمي', 'Mom'], ['يمّا،\nهالورد أقل من تعبك.', 'Mom,\nno flowers could cover all you do.']],
  [['مبروك', 'Congrats'], ['مبروك!\nتعبت ووصلت.', 'Congratulations!\nYou worked for this.']],
  [['آسف', 'Sorry'], ['آسف.\nالورد بيحكي أحسن مني.', 'I am sorry.\nThe flowers say it better than I can.']],
  [['سلامتك', 'Get well'], ['ألف سلامة عليك،\nوما تشوف شر.', 'Get well soon.\nWe miss you.']],
];
const AREAS = [
  { n: ['عبدون', 'Abdoun'], p: 2 }, { n: ['خلدا', 'Khalda'], p: 3 }, { n: ['دابوق', 'Dabouq'], p: 3 }, { n: ['الرابية', 'Al Rabieh'], p: 2 }, { n: ['الجبيهة', 'Jubeiha'], p: 3 },
  { n: ['جبل عمّان', 'Jabal Amman'], p: 2 }, { n: ['مرج الحمام', 'Marj Al Hamam'], p: 4 }, { n: ['طبربور', 'Tabarbour'], p: 4 }, { n: ['الزرقاء', 'Zarqa'], p: 6 }, { n: ['بستلم من المحل', 'Pick up from the shop'], p: 0, pick: 1 },
];
const SLOTS = [['10 للـ 1', '10 to 1', 10], ['1 للـ 4', '1 to 4', 13], ['5 للـ 7', '5 to 7', 17], ['7 للـ 9', '7 to 9', 19]];
/* أصحاب نماذج الورد: رخصة CC BY 4.0، لازم يضلوا مذكورين */
const CREDITS = [["Pink Rose", "thesidekick", "https://sketchfab.com/3d-models/0223e8e9df034fb7a0234e957051ff97"], ["Rose Scan", "0BNDT", "https://sketchfab.com/3d-models/48bc8f9448184489807301064d5dd538"], ["Red rose", "thesidekick", "https://sketchfab.com/3d-models/74520e87c3ed46898668c83356dd9cfa"], ["Pink Peony", "thesidekick", "https://sketchfab.com/3d-models/1ce8ca97769a439aa83ee1e13fd75db7"], ["Red Tulip", "thesidekick", "https://sketchfab.com/3d-models/651e57a3728b4208b77d6d765260d018"], ["Chrystanthemum flower", "thesidekick", "https://sketchfab.com/3d-models/a026f13cdd6c4e7f9f89c82731d7bfa3"], ["Cosmos Flower", "thesidekick", "https://sketchfab.com/3d-models/a7b24492647640ab9c0efcd58995df7f"], ["Pale orange rose（name unknown）", "Akiko_NAKAMUR", "https://sketchfab.com/3d-models/47594b5e34f44f2982cb2a1f506318b9"], ["Papa Meilland Rose", "Akiko_NAKAMUR", "https://sketchfab.com/3d-models/0c214b5d454f4ef5b570786024c65bd2"], ["エゾスカシユリ Siberian Lily, Lilium pensylvanicum", "ffishAsia-and-floraZia", "https://sketchfab.com/3d-models/cb851e66c8674117b8c9ee13da686584"], ["Rudbeckia Flower", "3dhdscan", "https://sketchfab.com/3d-models/eee1a1ebdb614f38a722b52e26ebe038"], ["Orchid flower", "thesidekick", "https://sketchfab.com/3d-models/75d19624c0d04b65975e011a04ae77a0"], ["Teddy Bear (3D Scan)", "artsy1064", "https://sketchfab.com/3d-models/1e96e20ff7b0499ba785688d32a40e47"], ["Valentine's Chocolate Heart", "Scandy", "https://sketchfab.com/3d-models/017b8e8e42e74515804bc3477bd5c92e"], ["Candle", "DUCK_THE_KILLER", "https://sketchfab.com/3d-models/76d3cc62056c4c51b1f734bbb26a3633"]];
