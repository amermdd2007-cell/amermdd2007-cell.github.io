/* كل إشي بيتغيّر للمحل موجود بهالملف. من شاشة المحل (#shop) بيتعدّل كمان بدون كود */
const SHOP = { name: ['ضُمّة', 'Damma'], whatsapp: '', cutoff: 17, max: 60 };
/* n الاسم، p السعر بالدينار (تجريبي)، m شو بتحكي، w الكلام اللي بيطلّعها */
const FLOWERS = [
  { id: 'red', n: ['جوري أحمر', 'Red rose'], p: 2, m: ['بحبك، بدون لف ودوران', 'I love you, plain and simple'], w: 'بحبك، حب، عشق، حبيب، love, darling' },
  { id: 'peony', n: ['فاوانيا فوشي', 'Fuchsia peony'], p: 4, m: ['إنتِ أغلى إشي عندي', 'You matter most'], w: 'أمي، يمّا، ماما، الغالية، mom, mother, mama' },
  { id: 'tulipp', n: ['توليب زهري', 'Pink tulip'], p: 2.5, m: ['آسف من كل قلبي', 'Sorry, truly'], w: 'آسف، سامحيني، سامحني، زعلان، زعلانة، sorry, forgive' },
  { id: 'gerb', n: ['أقحوان أصفر', 'Yellow daisy'], p: 1.5, m: ['مبروك، رفعت راسنا', 'We are proud of you'], w: 'مبروك، نجاح، تخرج، فخور، congratulations, proud, graduation' },
  { id: 'white', n: ['جوري أبيض', 'White rose'], p: 2, m: ['نيّتي صافية', 'I mean it'], w: 'سلام، صافي، عروس، زواج، wedding, peace' },
  { id: 'honey', n: ['جوري عسلي', 'Honey rose'], p: 2, m: ['شكراً، ما بنسى وقفتك', 'Thank you for being there'], w: 'شكرا، يسلمو، ممنون، thank, thanks, grateful' },
  { id: 'lily', n: ['زنبق برتقالي', 'Orange lily'], p: 3.5, m: ['قوم بالسلامة', 'Get back on your feet'], w: 'سلامتك، سلامة، شفاء، مريض، well, recover, health' },
  { id: 'cosmos', n: ['كوزموس', 'Cosmos'], p: 2, m: ['اشتقتلك', 'I miss you'], w: 'اشتقت، اشتقتلك، وحشتني، غياب، miss, missing' },
  { id: 'mum', n: ['أقحوان زهري', 'Pink daisy'], p: 1.5, m: ['كل سنة وإنتِ سالمة', 'Happy birthday'], w: 'ميلاد، سنة، عيد، birthday, year' },
  { id: 'blush', n: ['جوري زهري', 'Blush rose'], p: 2, m: ['معجب فيك', 'I admire you'], w: 'حلوة، جميلة، معجب، beautiful, pretty' },
  { id: 'peach', n: ['جوري خوخي', 'Peach rose'], p: 2, m: ['صباحك ورد', 'Good morning'], w: 'صباح، نهارك، morning' },
  { id: 'tulip', n: ['توليب أحمر', 'Red tulip'], p: 2.5, m: ['قلبي معك', 'My heart is yours'], w: 'قلبي، روحي، heart' },
  { id: 'peonyw', n: ['فاوانيا زهري فاتح', 'Soft pink peony'], p: 4, m: ['أجا البيبي', 'Welcome, little one'], w: 'بيبي، مولود، baby, newborn' },
  { id: 'wine', n: ['جوري خمري', 'Wine rose'], p: 2, m: ['لليوم وبعد خمسين سنة', 'Today and in fifty years'], w: 'زوجتي، زوجي، ذكرى، anniversary, wife, husband' },
  { id: 'tulipy', n: ['توليب مشمشي', 'Apricot tulip'], p: 2.5, m: ['ضحكتك بتضوّي', 'Your laugh lights the room'], w: 'ضحكة، ضحكتك، مبسوط، smile, happy, laugh' },
  { id: 'orchid', n: ['أوركيد', 'Orchid'], p: 5, m: ['ما في منك', 'One of a kind'], w: 'مميزة، مميز، غير، special, unique' },
  { id: 'gyp', n: ['جبسوفيلا', "Baby's breath"], p: 1, m: ['بتكمّل الباقة', 'Fills the gaps'], w: '', fill: 1 },
  { id: 'euc', n: ['أوكالبتوس', 'Eucalyptus'], p: 1, m: ['خضار الباقة', 'The green'], w: '', fill: 1, max: 7 },
];
/* الإحساس: كلامه، ورده، ورقه، ولون الشاشة (bg أرضية، dk نقشة وكتابة كبيرة، ink الكلام، ac الزر، on كلام الزر) */
const FEELS = {
  any: { w: '', f: ['peony', 'honey', 'blush', 'cosmos', 'white'], wrap: 'ivory', c: ['#bda2ff', '#a886f5', '#2a0845', '#e0211b', '#fff'] },
  love: { w: 'بحبك حب حبيب عشق قلبي روحي زوجتي زوجي ذكرى حلوة جميلة love heart darling wife husband anniversary beautiful', f: ['red', 'wine', 'blush', 'tulip'], wrap: 'ivory', c: ['#ff6f9f', '#f5528a', '#3b0418', '#c90f2e', '#fff'] },
  mom: { w: 'أمي يمّا ماما الغالية مولود بيبي mom mother mama baby', f: ['peony', 'peonyw', 'white', 'blush'], wrap: 'blush', c: ['#ffb39c', '#fb9a7e', '#43101c', '#c9126b', '#fff'] },
  sorry: { w: 'آسف سامحيني سامحني زعلان زعلانة غلطت sorry forgive', f: ['tulipp', 'white', 'peonyw', 'blush'], wrap: 'ivory', c: ['#8db4ff', '#719ff6', '#0c1b4d', '#1e3fc4', '#fff'] },
  proud: { w: 'مبروك نجاح تخرج فخور congratulations proud graduation', f: ['gerb', 'tulipy', 'white', 'peach'], wrap: 'kraft', c: ['#ffd02e', '#f7ba0a', '#3a1c00', '#d4380d', '#fff'] },
  year: { w: 'ميلاد سنة عيد birthday year', f: ['mum', 'peony', 'tulipy', 'orchid'], wrap: 'night', c: ['#4fc9d9', '#2fb4c6', '#04303a', '#d3145f', '#fff'] },
  well: { w: 'سلامتك سلامة شفاء مريض صباح well recover health morning', f: ['lily', 'peach', 'honey', 'gerb'], wrap: 'sage', c: ['#a8d96c', '#92c853', '#163306', '#c8400a', '#fff'] },
  thanks: { w: 'شكرا يسلمو ممنون thank thanks grateful', f: ['honey', 'peach', 'white', 'tulipy'], wrap: 'kraft', c: ['#ff9d4d', '#f88630', '#3f1500', '#7a1235', '#fff'] },
  miss: { w: 'اشتقت وحشتني غياب miss missing', f: ['cosmos', 'orchid', 'wine', 'peonyw'], wrap: 'ivory', c: ['#5c2fc2', '#4c22aa', '#f6edff', '#ff8fb8', '#2a0845'] },
};
const WRAPS = [
  { id: 'ivory', n: ['عاجي', 'Ivory'], c: '#efe4d4', p: 2.5 }, { id: 'blush', n: ['زهري', 'Blush'], c: '#e0a595', p: 2.5 }, { id: 'kraft', n: ['كرافت', 'Kraft'], c: '#b98a5c', p: 2.5 },
  { id: 'night', n: ['غامق', 'Dark'], c: '#2b1418', p: 2.5 }, { id: 'sage', n: ['ميرمية', 'Sage'], c: '#8d9b7b', p: 2.5 },
];
const GIFTS = [{ id: 'teddy', n: ['دبدوب', 'Teddy bear'], p: 12 }, { id: 'choc', n: ['شوكولاتة', 'Chocolates'], p: 9 }, { id: 'candle', n: ['شمعة', 'Candle'], p: 6 }];
const SIZES = [[9, ['ناعمة', 'Small']], [15, ['وسط', 'Medium']], [25, ['كبيرة', 'Large']]];
/* كلام جاهز، كل واحد بيطلّع باقته لحاله */
const WORDS = [
  ['بحبك، وما بدي مناسبة عشان أحكيها', 'I love you, and I never needed an occasion to say it'],
  ['يمّا، هالورد أقل من تعبك', 'Mom, no flowers could cover all you do'],
  ['مبروك! تعبت ووصلت', 'Congratulations! You earned every bit'],
  ['آسف، الورد بيحكي أحسن مني', 'Sorry. The flowers say it better than I can'],
  ['اشتقتلك قد الدنيا', 'I miss you more than I can say'],
  ['ميلادك أحلى يوم بالسنة', 'Your birthday is the best day of the year'],
  ['سلامتك، البيت ناقصه ضحكتك', 'Get well soon, we all need you back'],
  ['شكراً، ما بنسى وقفتك', 'Thank you for standing by me'],
];
const AREAS = [
  { n: ['عبدون', 'Abdoun'], p: 2 }, { n: ['خلدا', 'Khalda'], p: 3 }, { n: ['دابوق', 'Dabouq'], p: 3 }, { n: ['الرابية', 'Al Rabieh'], p: 2 }, { n: ['الجبيهة', 'Jubeiha'], p: 3 },
  { n: ['جبل عمّان', 'Jabal Amman'], p: 2 }, { n: ['مرج الحمام', 'Marj Al Hamam'], p: 4 }, { n: ['طبربور', 'Tabarbour'], p: 4 }, { n: ['الزرقاء', 'Zarqa'], p: 6 }, { n: ['الاستلام من المحل', 'Shop pick-up'], p: 0, pick: 1 },
];
const SLOTS = [['10 للـ 1', '10 to 1', 10], ['1 للـ 4', '1 to 4', 13], ['5 للـ 7', '5 to 7', 17], ['7 للـ 9', '7 to 9', 19]];
/* أشكال الورد اللي بيقدر صاحب المحل يلوّنها ويضيف منها أنواع جديدة */
const SHAPES = [['white', ['جوري', 'Rose']], ['tulip', ['توليب', 'Tulip']], ['peonyw', ['فاوانيا', 'Peony']], ['gerb', ['أقحوان', 'Daisy']], ['lily', ['زنبق', 'Lily']], ['cosmos', ['كوزموس', 'Cosmos']], ['mum', ['أقحوان مليان', 'Full daisy']], ['orchid', ['أوركيد', 'Orchid']]];
const CREDITS = [["Pink Rose", "thesidekick", "https://sketchfab.com/3d-models/0223e8e9df034fb7a0234e957051ff97"], ["Rose Scan", "0BNDT", "https://sketchfab.com/3d-models/48bc8f9448184489807301064d5dd538"], ["Red rose", "thesidekick", "https://sketchfab.com/3d-models/74520e87c3ed46898668c83356dd9cfa"], ["Pink Peony", "thesidekick", "https://sketchfab.com/3d-models/1ce8ca97769a439aa83ee1e13fd75db7"], ["Red Tulip", "thesidekick", "https://sketchfab.com/3d-models/651e57a3728b4208b77d6d765260d018"], ["Chrystanthemum flower", "thesidekick", "https://sketchfab.com/3d-models/a026f13cdd6c4e7f9f89c82731d7bfa3"], ["Cosmos Flower", "thesidekick", "https://sketchfab.com/3d-models/a7b24492647640ab9c0efcd58995df7f"], ["Pale orange rose（name unknown）", "Akiko_NAKAMUR", "https://sketchfab.com/3d-models/47594b5e34f44f2982cb2a1f506318b9"], ["Papa Meilland Rose", "Akiko_NAKAMUR", "https://sketchfab.com/3d-models/0c214b5d454f4ef5b570786024c65bd2"], ["エゾスカシユリ Siberian Lily, Lilium pensylvanicum", "ffishAsia-and-floraZia", "https://sketchfab.com/3d-models/cb851e66c8674117b8c9ee13da686584"], ["Rudbeckia Flower", "3dhdscan", "https://sketchfab.com/3d-models/eee1a1ebdb614f38a722b52e26ebe038"], ["Orchid flower", "thesidekick", "https://sketchfab.com/3d-models/75d19624c0d04b65975e011a04ae77a0"], ["Teddy Bear (3D Scan)", "artsy1064", "https://sketchfab.com/3d-models/1e96e20ff7b0499ba785688d32a40e47"], ["Valentine's Chocolate Heart", "Scandy", "https://sketchfab.com/3d-models/017b8e8e42e74515804bc3477bd5c92e"], ["Candle", "DUCK_THE_KILLER", "https://sketchfab.com/3d-models/76d3cc62056c4c51b1f734bbb26a3633"]];
