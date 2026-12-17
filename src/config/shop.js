/* ============================================================================
 *  NAIDU PUTHAREKULU · DEMO CONFIGURATION
 *  ---------------------------------------------------------------------------
 *  Every shop detail, price, product, review, coupon and sample order used by
 *  the demo lives in THIS FILE. Swap these values for the real ones before
 *  going live. Anything marked SAMPLE is placeholder data for the demo.
 *
 *  The WhatsApp number is taken from the shop's logo artwork.
 * ========================================================================== */

export const SHOP = {
  name: { en: 'Naidu Putharekulu', te: 'నాయుడు పూతరేకులు' },
  town: { en: 'Atreyapuram', te: 'ఆత్రేయపురం' },
  tagline: { en: 'Made with pure ghee', te: 'స్వచ్ఛమైన నేతితో...' },
  whatsapp: '917207224597', // from the logo: 720 722 4597
  phoneDisplay: '+91 720 722 4597',
  instagramHandle: 'naidu.putharekulu', // SAMPLE: confirm the real handle
  instagramFollowers: '10K+',
  email: 'orders@naiduputharekulu.in', // SAMPLE
  address: {
    en: 'Main Road, Atreyapuram, East Godavari, Andhra Pradesh 533235', // SAMPLE
    te: 'మెయిన్ రోడ్, ఆత్రేయపురం, తూర్పు గోదావరి, ఆంధ్రప్రదేశ్ 533235',
  },
  hours: { en: 'Open daily · 8 AM – 9 PM', te: 'ప్రతిరోజూ · ఉదయం 8 – రాత్రి 9' }, // SAMPLE
  since: 1998, // SAMPLE
  deliveryFee: 60, // SAMPLE (₹)
  freeDeliveryAbove: 999, // SAMPLE (₹)
  minDeliveryDays: 1,
}

/* Box sizes: price = product.price (for 10 pcs) × multiplier, rounded to 10. */
export const BOX_SIZES = [
  { id: 'b10', pcs: 10, mult: 1, label: { en: '10 pieces', te: '10 ముక్కలు' } },
  { id: 'b20', pcs: 20, mult: 1.9, label: { en: '20 pieces', te: '20 ముక్కలు' } },
  { id: 'b30', pcs: 30, mult: 2.75, label: { en: '30 pieces', te: '30 ముక్కలు' } },
]

export const SWEETNESS = [
  { id: 'regular', label: { en: 'Regular', te: 'సాధారణం' } },
  { id: 'less', label: { en: 'Less sweet', te: 'తక్కువ తీపి' } },
  { id: 'extra', label: { en: 'Extra sweet', te: 'ఎక్కువ తీపి' } },
]
export const SWEETNESS_SUGARFREE = [
  { id: 'nosugar', label: { en: 'No added sugar', te: 'చక్కెర లేకుండా' } },
]

export const CATEGORIES = [
  { id: 'jaggery', art: 'jaggery', name: { en: 'Jaggery', te: 'బెల్లం' }, blurb: { en: 'Earthy, caramel-rich classic', te: 'అసలైన సంప్రదాయ రుచి' } },
  { id: 'sugar', art: 'sugar', name: { en: 'Sugar', te: 'పంచదార' }, blurb: { en: 'Light, crisp and delicate', te: 'తేలికైన, సున్నితమైన రుచి' } },
  { id: 'dryfruit', art: 'dryfruit', name: { en: 'Dry Fruit', te: 'డ్రై ఫ్రూట్' }, blurb: { en: 'Loaded with cashew & almond', te: 'జీడిపప్పు, బాదంతో నిండినవి' } },
  { id: 'sugarfree', art: 'sugarfree', name: { en: 'Sugar-Free', te: 'షుగర్ ఫ్రీ' }, blurb: { en: 'Sweetened with dates', te: 'ఖర్జూరంతో తీపి' } },
  { id: 'gift', art: 'gift', name: { en: 'Gift Boxes', te: 'గిఫ్ట్ బాక్సులు' }, blurb: { en: 'For festivals & weddings', te: 'పండుగలు, పెళ్లిళ్ల కోసం' } },
]

const SHELF = {
  std: { en: '15 days at room temperature · 30 days refrigerated', te: 'గది ఉష్ణోగ్రతలో 15 రోజులు · ఫ్రిజ్‌లో 30 రోజులు' },
  dry: { en: '20 days at room temperature · 40 days refrigerated', te: 'గది ఉష్ణోగ్రతలో 20 రోజులు · ఫ్రిజ్‌లో 40 రోజులు' },
  kova: { en: '7 days at room temperature · 15 days refrigerated', te: 'గది ఉష్ణోగ్రతలో 7 రోజులు · ఫ్రిజ్‌లో 15 రోజులు' },
}

/* SAMPLE products and prices. `price` is for the smallest box. */
export const PRODUCTS = [
  {
    id: 'bellam-classic', category: 'jaggery', art: 'jaggery', price: 320, mrp: 360, bestseller: true, inStock: true, rating: 4.9, reviews: 1240,
    name: { en: 'Classic Bellam Putharekulu', te: 'బెల్లం పూతరేకులు' },
    short: { en: 'Paper-thin rice sheets, Godavari jaggery & pure ghee', te: 'పలుచని రేకులు, గోదావరి బెల్లం, స్వచ్ఛమైన నెయ్యి' },
    desc: { en: 'Our signature. Each sheet is hand-dipped on a hot clay pot, layered with powdered jaggery and generous pure ghee, then folded by hand. The taste Atreyapuram is famous for.', te: 'మా ప్రత్యేకత. వేడి కుండపై చేత్తో చేసిన ప్రతి రేకుపై బెల్లం పొడి, స్వచ్ఛమైన నెయ్యి వేసి చేత్తో మడుస్తాం. ఆత్రేయపురం ప్రసిద్ధ రుచి.' },
    ingredients: { en: 'Rice flour, jaggery, pure cow ghee, cardamom', te: 'బియ్యపు పిండి, బెల్లం, స్వచ్ఛమైన ఆవు నెయ్యి, యాలకులు' },
    shelf: SHELF.std,
  },
  {
    id: 'bellam-ghee', category: 'jaggery', art: 'jaggery', price: 380, mrp: 420, bestseller: true, inStock: true, rating: 4.9, reviews: 860,
    name: { en: 'Double Ghee Bellam Putharekulu', te: 'డబుల్ నెయ్యి బెల్లం పూతరేకులు' },
    short: { en: 'Twice the ghee, extra soft & rich', te: 'రెట్టింపు నెయ్యి, మరింత మెత్తగా' },
    desc: { en: 'For those who like it rich. Double the ghee, extra layers, melt-in-the-mouth softness.', te: 'ఘనమైన రుచి ఇష్టపడేవారికి. రెట్టింపు నెయ్యి, ఎక్కువ పొరలు, నోట్లో కరిగే మెత్తదనం.' },
    ingredients: { en: 'Rice flour, jaggery, pure cow ghee (double), cardamom', te: 'బియ్యపు పిండి, బెల్లం, ఆవు నెయ్యి (రెట్టింపు), యాలకులు' },
    shelf: SHELF.std,
  },
  {
    id: 'thati-bellam', category: 'jaggery', art: 'jaggery', price: 420, mrp: 460, bestseller: false, inStock: true, rating: 4.8, reviews: 312,
    name: { en: 'Palm Jaggery Putharekulu', te: 'తాటి బెల్లం పూతరేకులు' },
    short: { en: 'Traditional thati bellam, deep & smoky', te: 'సంప్రదాయ తాటి బెల్లంతో' },
    desc: { en: 'Made with palm jaggery from Konaseema. Deeper, slightly smoky sweetness and naturally rich in minerals.', te: 'కోనసీమ తాటి బెల్లంతో తయారీ. లోతైన తీపి, సహజమైన ఖనిజాలు.' },
    ingredients: { en: 'Rice flour, palm jaggery, pure cow ghee', te: 'బియ్యపు పిండి, తాటి బెల్లం, ఆవు నెయ్యి' },
    shelf: SHELF.std,
  },
  {
    id: 'panchadara-classic', category: 'sugar', art: 'sugar', price: 280, mrp: 320, bestseller: true, inStock: true, rating: 4.8, reviews: 980,
    name: { en: 'Classic Sugar Putharekulu', te: 'పంచదార పూతరేకులు' },
    short: { en: 'Powdered sugar & ghee, light and crisp', te: 'పంచదార పొడి, నెయ్యితో తేలికగా' },
    desc: { en: 'The lighter classic. Fine powdered sugar and ghee between gossamer rice sheets. A favourite with kids.', te: 'తేలికైన సంప్రదాయ రుచి. పలుచని రేకుల మధ్య పంచదార పొడి, నెయ్యి. పిల్లలకు ఇష్టమైనది.' },
    ingredients: { en: 'Rice flour, sugar, pure cow ghee', te: 'బియ్యపు పిండి, పంచదార, ఆవు నెయ్యి' },
    shelf: SHELF.std,
  },
  {
    id: 'elaichi', category: 'sugar', art: 'sugar', price: 300, mrp: 340, bestseller: false, inStock: true, rating: 4.7, reviews: 204,
    name: { en: 'Elaichi Sugar Putharekulu', te: 'యాలకుల పూతరేకులు' },
    short: { en: 'Fragrant green cardamom', te: 'సువాసనగల యాలకులతో' },
    desc: { en: 'Sugar putharekulu perfumed with freshly ground green cardamom.', te: 'తాజాగా దంచిన యాలకుల సువాసనతో పంచదార పూతరేకులు.' },
    ingredients: { en: 'Rice flour, sugar, pure cow ghee, green cardamom', te: 'బియ్యపు పిండి, పంచదార, నెయ్యి, యాలకులు' },
    shelf: SHELF.std,
  },
  {
    id: 'kova', category: 'sugar', art: 'sugar', price: 360, mrp: 400, bestseller: false, inStock: false, rating: 4.8, reviews: 176,
    name: { en: 'Kova Putharekulu', te: 'కోవా పూతరేకులు' },
    short: { en: 'Milk khoa filling, festive favourite', te: 'పాలకోవాతో, పండుగ ప్రత్యేకం' },
    desc: { en: 'Rich milk khoa folded into sugar putharekulu. Made in small batches.', te: 'పాలకోవాతో చేసిన ప్రత్యేక పూతరేకులు. చిన్న బ్యాచ్‌లలో తయారీ.' },
    ingredients: { en: 'Rice flour, milk khoa, sugar, pure cow ghee', te: 'బియ్యపు పిండి, పాలకోవా, పంచదార, నెయ్యి' },
    shelf: SHELF.kova,
  },
  {
    id: 'dryfruit-royal', category: 'dryfruit', art: 'dryfruit', price: 520, mrp: 580, bestseller: true, inStock: true, rating: 4.9, reviews: 1430,
    name: { en: 'Royal Dry Fruit Putharekulu', te: 'డ్రై ఫ్రూట్ పూతరేకులు' },
    short: { en: 'Cashew, almond, pista & jaggery', te: 'జీడిపప్పు, బాదం, పిస్తా, బెల్లం' },
    desc: { en: 'Our most-gifted sweet. Generous cashew, almond and pistachio with jaggery and ghee in every fold.', te: 'ఎక్కువగా బహుమతిగా ఇచ్చేది. ప్రతి మడతలో జీడిపప్పు, బాదం, పిస్తా, బెల్లం, నెయ్యి.' },
    ingredients: { en: 'Rice flour, jaggery, pure cow ghee, cashew, almond, pistachio', te: 'బియ్యపు పిండి, బెల్లం, నెయ్యి, జీడిపప్పు, బాదం, పిస్తా' },
    shelf: SHELF.dry,
  },
  {
    id: 'kaju-badam', category: 'dryfruit', art: 'dryfruit', price: 480, mrp: 540, bestseller: false, inStock: true, rating: 4.8, reviews: 402,
    name: { en: 'Kaju Badam Putharekulu', te: 'కాజు బాదం పూతరేకులు' },
    short: { en: 'Cashew & almond with sugar', te: 'జీడిపప్పు, బాదం, పంచదార' },
    desc: { en: 'Crunchy cashew and almond with sugar and ghee, a lighter take on the royal.', te: 'కరకరలాడే జీడిపప్పు, బాదంతో పంచదార పూతరేకులు.' },
    ingredients: { en: 'Rice flour, sugar, pure cow ghee, cashew, almond', te: 'బియ్యపు పిండి, పంచదార, నెయ్యి, జీడిపప్పు, బాదం' },
    shelf: SHELF.dry,
  },
  {
    id: 'sf-dates', category: 'sugarfree', art: 'sugarfree', price: 450, mrp: 500, bestseller: false, inStock: true, rating: 4.7, reviews: 288,
    name: { en: 'Sugar-Free Dates Putharekulu', te: 'ఖర్జూరం పూతరేకులు (షుగర్ ఫ్రీ)' },
    short: { en: 'Sweetened only with dates', te: 'ఖర్జూరంతో మాత్రమే తీపి' },
    desc: { en: 'No added sugar or jaggery. Natural sweetness from dates with almonds and ghee.', te: 'చక్కెర, బెల్లం లేదు. ఖర్జూరం సహజ తీపి, బాదం, నెయ్యి.' },
    ingredients: { en: 'Rice flour, dates, almond, pure cow ghee', te: 'బియ్యపు పిండి, ఖర్జూరం, బాదం, నెయ్యి' },
    shelf: SHELF.dry,
  },
  {
    id: 'sf-fig', category: 'sugarfree', art: 'sugarfree', price: 490, mrp: 540, bestseller: false, inStock: true, rating: 4.6, reviews: 141,
    name: { en: 'Sugar-Free Fig & Nut Putharekulu', te: 'అంజీర్ నట్ పూతరేకులు (షుగర్ ఫ్రీ)' },
    short: { en: 'Fig, dates & walnut', te: 'అంజీర్, ఖర్జూరం, వాల్‌నట్' },
    desc: { en: 'Figs and dates with walnut for a naturally sweet, fibre-rich treat.', te: 'అంజీర్, ఖర్జూరం, వాల్‌నట్‌తో సహజ తీపి.' },
    ingredients: { en: 'Rice flour, figs, dates, walnut, pure cow ghee', te: 'బియ్యపు పిండి, అంజీర్, ఖర్జూరం, వాల్‌నట్, నెయ్యి' },
    shelf: SHELF.dry,
  },
  {
    id: 'heritage-box', category: 'gift', art: 'gift', price: 1250, mrp: 1400, bestseller: true, inStock: true, rating: 4.9, reviews: 520, fixedBox: true,
    name: { en: 'Atreyapuram Heritage Box', te: 'ఆత్రేయపురం హెరిటేజ్ బాక్స్' },
    short: { en: '24 pcs · jaggery, sugar & dry fruit assorted', te: '24 ముక్కలు · బెల్లం, పంచదార, డ్రై ఫ్రూట్' },
    desc: { en: 'A keepsake box in maroon and gold with three varieties, a story card and a handwritten note.', te: 'మెరూన్, బంగారు రంగుల బాక్స్‌లో మూడు రకాలు, కథ కార్డు, చేతిరాత సందేశం.' },
    ingredients: { en: 'Assorted: jaggery, sugar & dry fruit putharekulu', te: 'బెల్లం, పంచదార, డ్రై ఫ్రూట్ పూతరేకులు' },
    shelf: SHELF.std,
  },
  {
    id: 'festival-box', category: 'gift', art: 'gift', price: 1650, mrp: 1850, bestseller: false, inStock: true, rating: 4.9, reviews: 190, fixedBox: true,
    name: { en: 'Festival Celebration Box', te: 'పండుగ సంబరాల బాక్స్' },
    short: { en: '30 pcs · with dry fruit & kova', te: '30 ముక్కలు · డ్రై ఫ్రూట్, కోవాతో' },
    desc: { en: 'Made for Sankranti, Diwali and Ugadi. Includes our premium dry fruit and kova varieties.', te: 'సంక్రాంతి, దీపావళి, ఉగాది కోసం. ప్రీమియం డ్రై ఫ్రూట్, కోవా రకాలతో.' },
    ingredients: { en: 'Assorted premium putharekulu', te: 'ప్రీమియం పూతరేకుల మిశ్రమం' },
    shelf: SHELF.std,
  },
  {
    id: 'wedding-favour', category: 'gift', art: 'gift', price: 180, mrp: 210, bestseller: false, inStock: true, rating: 4.9, reviews: 96, fixedBox: true,
    name: { en: 'Wedding Favour Box (4 pcs)', te: 'పెళ్లి తాంబూలం బాక్స్ (4 ముక్కలు)' },
    short: { en: 'Return gifts · min. 50 boxes', te: 'రిటర్న్ గిఫ్ట్ · కనీసం 50 బాక్సులు' },
    desc: { en: 'Small gold-foil boxes, perfect as return gifts. Custom names printed on request (see Bulk Orders).', te: 'బంగారు రంగు చిన్న బాక్సులు, రిటర్న్ గిఫ్ట్‌లకు సరైనవి. పేర్లు ముద్రించుకోవచ్చు.' },
    ingredients: { en: 'Jaggery & dry fruit putharekulu', te: 'బెల్లం, డ్రై ఫ్రూట్ పూతరేకులు' },
    shelf: SHELF.std,
  },
]

/* SAMPLE festival / gift offers on the home page. */
export const OFFERS = [
  { id: 'sankranti', productId: 'festival-box', coupon: 'FESTIVE15', tone: 'maroon',
    title: { en: 'Sankranti Special', te: 'సంక్రాంతి ప్రత్యేకం' },
    text: { en: '15% off festival boxes with code FESTIVE15', te: 'FESTIVE15 కోడ్‌తో పండుగ బాక్సులపై 15% తగ్గింపు' } },
  { id: 'heritage', productId: 'heritage-box', coupon: 'FREESHIP', tone: 'gold',
    title: { en: 'Send Home a Gift', te: 'ఇంటికి ఒక కానుక' },
    text: { en: 'Free pan-India delivery on the Heritage Box', te: 'హెరిటేజ్ బాక్స్‌పై ఉచిత డెలివరీ' } },
  { id: 'wedding', productId: 'wedding-favour', link: '/bulk', tone: 'red',
    title: { en: 'Wedding Season', te: 'పెళ్లిళ్ల సీజన్' },
    text: { en: 'Custom return-gift boxes from 50 pcs', te: '50 బాక్సుల నుంచి ప్రత్యేక రిటర్న్ గిఫ్ట్‌లు' } },
]

/* SAMPLE coupons (editable in /admin). */
export const COUPONS = [
  { code: 'WELCOME10', type: 'percent', value: 10, min: 500, active: true, desc: '10% off your first order' },
  { code: 'FESTIVE15', type: 'percent', value: 15, min: 1500, active: true, desc: '15% off orders above ₹1,500' },
  { code: 'FREESHIP', type: 'freeship', value: 0, min: 0, active: true, desc: 'Free delivery on any order' },
  { code: 'FLAT100', type: 'flat', value: 100, min: 999, active: false, desc: '₹100 off orders above ₹999' },
]

/* SAMPLE reviews. Replace with real customer reviews. */
export const REVIEWS = [
  { name: 'Lakshmi P.', city: 'Hyderabad', rating: 5, text: { en: 'Tastes exactly like the ones my grandmother brought from Atreyapuram. Arrived fresh and perfectly packed.', te: 'మా అమ్మమ్మ ఆత్రేయపురం నుంచి తెచ్చే పూతరేకుల రుచే. తాజాగా, చక్కగా ప్యాక్ చేసి వచ్చాయి.' } },
  { name: 'Ravi Teja K.', city: 'Bengaluru', rating: 5, text: { en: 'The dry fruit putharekulu are unreal. Ordered 3 boxes for Diwali gifting and everyone asked where they were from.', te: 'డ్రై ఫ్రూట్ పూతరేకులు అద్భుతం. దీపావళికి 3 బాక్సులు పంపాను, అందరూ ఎక్కడివని అడిగారు.' } },
  { name: 'Sravani M.', city: 'Chennai', rating: 5, text: { en: 'You can taste the pure ghee. The sugar-free version is a blessing for my father.', te: 'స్వచ్ఛమైన నెయ్యి రుచి తెలుస్తుంది. షుగర్ ఫ్రీ పూతరేకులు మా నాన్నగారికి వరం.' } },
  { name: 'Anil Kumar V.', city: 'Pune', rating: 4, text: { en: 'Wedding return gifts for 400 guests, delivered on time with our names printed. Highly recommend.', te: '400 మంది అతిథులకు రిటర్న్ గిఫ్ట్‌లు, పేర్లతో సమయానికి అందాయి.' } },
]

/* "How it's made" story steps. */
export const STORY = [
  { icon: 'grain', title: { en: 'Soaked rice batter', te: 'నానబెట్టిన బియ్యపు పిండి' }, text: { en: 'Special jaya rice is soaked overnight and ground into a silky batter.', te: 'ప్రత్యేక బియ్యాన్ని రాత్రంతా నానబెట్టి మెత్తగా రుబ్బుతాం.' } },
  { icon: 'flame', title: { en: 'The inverted clay pot', te: 'బోర్లించిన కుండ' }, text: { en: 'A cloth dipped in batter is pressed onto a hot upturned pot. Seconds later, a sheet thinner than paper lifts away.', te: 'పిండిలో ముంచిన బట్టను వేడి కుండపై అద్దితే, కాగితం కంటే పలుచని రేకు వస్తుంది.' } },
  { icon: 'drop', title: { en: 'Pure ghee & jaggery', te: 'స్వచ్ఛమైన నెయ్యి, బెల్లం' }, text: { en: 'Each sheet is brushed with ghee and layered with jaggery or sugar and nuts.', te: 'ప్రతి రేకుపై నెయ్యి రాసి, బెల్లం లేదా పంచదార, పప్పులు వేస్తాం.' } },
  { icon: 'hand', title: { en: 'Folded by hand', te: 'చేత్తో మడత' }, text: { en: 'Skilled hands in Atreyapuram fold every piece. No machines, just generations of craft.', te: 'ఆత్రేయపురం నైపుణ్యం గల చేతులతో ప్రతి ముక్క మడత. యంత్రాలు లేవు, తరాల కళ.' } },
]

/* Instagram tiles (SAMPLE captions / likes). */
export const INSTAGRAM_POSTS = [
  { art: 'jaggery', likes: '2.4K', caption: 'Fresh batch, straight off the pot 🔥' },
  { art: 'gift', likes: '1.8K', caption: 'Diwali boxes are packed ✨' },
  { art: 'dryfruit', likes: '3.1K', caption: 'Royal dry fruit, loaded' },
  { art: 'sugar', likes: '1.2K', caption: 'Light, crisp, pure ghee' },
  { art: 'sugarfree', likes: '980', caption: 'Sugar-free, still sweet' },
  { art: 'jaggery', likes: '2.0K', caption: 'Hands that fold 1,000 a day' },
]

export const ORDER_STATUSES = ['placed', 'preparing', 'packed', 'shipped', 'delivered']

/* ---------------------------------------------------------------------------
 * SAMPLE customers / orders / enquiries used to seed the owner dashboard.
 * Dates are generated relative to "now" so the dashboard always looks live.
 * ------------------------------------------------------------------------- */
const SAMPLE_CUSTOMERS = [
  ['Lakshmi Prasanna', '9848012345', 'Hyderabad', 'Plot 12, Jubilee Hills', '500033'],
  ['Ravi Teja Kumar', '9701234567', 'Bengaluru', '45, 3rd Cross, Indiranagar', '560038'],
  ['Sravani Murthy', '9885098765', 'Chennai', '7, TTK Road, Alwarpet', '600018'],
  ['Anil Kumar Varma', '9912345678', 'Pune', 'B-203, Kalyani Nagar', '411006'],
  ['Padmaja Reddy', '9949876543', 'Vijayawada', 'Benz Circle, MG Road', '520010'],
  ['Kiran Chowdary', '9000123456', 'Visakhapatnam', 'Door 9-1, Siripuram', '530003'],
  ['Divya Sri', '9866554433', 'Rajahmundry', 'Danavaipeta Main Road', '533103'],
  ['Suresh Babu', '9703344556', 'Guntur', 'Brodipet 4th Line', '522002'],
  ['Meghana Rao', '9959112233', 'Mumbai', 'Powai, Hiranandani Gardens', '400076'],
  ['Venkat Naidu', '9848776655', 'Kakinada', 'Main Road, Jagannaickpur', '533002'],
  ['Harika Devi', '9390011223', 'Delhi', 'Sector 12, Dwarka', '110075'],
  ['Srinivas Rao', '9177665544', 'Hyderabad', 'KPHB Colony, Kukatpally', '500072'],
]

function rng(seed) {
  let s = seed % 2147483647
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

export function priceFor(product, sizeId) {
  if (product.fixedBox) return product.price
  const size = BOX_SIZES.find((b) => b.id === sizeId) || BOX_SIZES[0]
  return Math.round((product.price * size.mult) / 10) * 10
}

export function buildSeed() {
  const rand = rng(20261217)
  const now = Date.now()
  const day = 86400000
  const orders = []
  let n = 1001
  for (let d = 13; d >= 0; d--) {
    const count = d === 0 ? 6 : 3 + Math.floor(rand() * 5)
    for (let i = 0; i < count; i++) {
      const c = SAMPLE_CUSTOMERS[Math.floor(rand() * SAMPLE_CUSTOMERS.length)]
      const lines = []
      const nLines = 1 + Math.floor(rand() * 3)
      for (let j = 0; j < nLines; j++) {
        const p = PRODUCTS[Math.floor(rand() * PRODUCTS.length)]
        if (lines.find((l) => l.productId === p.id)) continue
        const size = p.fixedBox ? null : BOX_SIZES[Math.floor(rand() * 3)].id
        lines.push({ productId: p.id, size, sweetness: p.category === 'sugarfree' ? 'nosugar' : 'regular', qty: 1 + Math.floor(rand() * 2), price: priceFor(p, size) })
      }
      const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0)
      const delivery = subtotal >= SHOP.freeDeliveryAbove ? 0 : SHOP.deliveryFee
      const created = now - d * day - Math.floor(rand() * 9 * 3600000) - 600000
      let stage = d >= 4 ? 4 : d === 3 ? 3 + Math.floor(rand() * 2) : d >= 1 ? 2 + Math.floor(rand() * 2) : Math.floor(rand() * 3)
      const history = []
      for (let k = 0; k <= stage; k++) history.push({ status: ORDER_STATUSES[k], at: created + k * (d >= 1 ? 7 : 1.2) * 3600000 })
      const payment = ['upi', 'upi', 'card', 'cod'][Math.floor(rand() * 4)]
      orders.push({
        id: 'NP' + n++,
        createdAt: created,
        customer: { name: c[0], phone: c[1], city: c[2], address: c[3], pincode: c[4] },
        lines, subtotal, discount: 0, delivery, total: subtotal + delivery,
        coupon: null, payment, paid: payment !== 'cod' || stage === 4,
        deliveryDate: new Date(created + 3 * day).toISOString().slice(0, 10),
        giftMessage: rand() > 0.75 ? 'Happy Sankranti! With love.' : '',
        status: ORDER_STATUSES[stage], history, sample: true,
      })
    }
  }
  const enquiries = [
    { id: 'EQ301', createdAt: now - 2 * 3600000, name: 'Bhavani & Karthik', phone: '9848011122', type: 'wedding', date: new Date(now + 40 * day).toISOString().slice(0, 10), qty: 500, city: 'Hyderabad', budget: '₹80,000 – ₹1,00,000', message: 'Return gifts for 500 guests, names printed on the box. Need sample tasting.', status: 'new', sample: true },
    { id: 'EQ300', createdAt: now - 26 * 3600000, name: 'Infosys HR Team', phone: '9000456789', type: 'corporate', date: new Date(now + 20 * day).toISOString().slice(0, 10), qty: 300, city: 'Bengaluru', budget: '₹1,50,000', message: 'Sankranti gifting for employees, Heritage Box with company logo sleeve.', status: 'contacted', sample: true },
    { id: 'EQ299', createdAt: now - 4 * day, name: 'Sri Rama Temple Committee', phone: '9701122334', type: 'festival', date: new Date(now + 10 * day).toISOString().slice(0, 10), qty: 1000, city: 'Kakinada', budget: '—', message: 'Prasadam pieces for Vaikunta Ekadasi.', status: 'quoted', sample: true },
  ]
  return { orders, enquiries }
}
