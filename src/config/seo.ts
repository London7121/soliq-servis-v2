/**
 * Har bir sahifaning qidiruv tizimlari uchun sarlavhasi va tavsifi.
 * Kalit — URL yo'li (so'rov va # siz). Ro'yxatda yo'q sahifa umumiy (DEFAULT_SEO) ma'lumotni oladi.
 * Yangi ochiq sahifa qo'shilsa, shu yerga qo'shing — sitemap.xml build paytida shu ro'yxatdan yasaladi (vite.config.ts).
 */
export interface SeoEntry {
  title: string;
  description?: string;
}

export const SITE_ORIGIN = 'https://soliq-servis.uz';
export const SITE_NAME = 'Soliq-servis AJ';

export const DEFAULT_SEO: Required<SeoEntry> = {
  title: 'Soliq Servis — Soliq xizmatlari',
  description:
    'Soliq Servis — soliq xizmatlari, TaxPay, elektron hisob-faktura, keshbek, ochiq maʼlumotlar va boshqa davlat xizmatlaridan foydalanish uchun rasmiy platforma.',
};

/** Sarlavhasi backend ma'lumotidan qo'yiladigan sahifalar (SeoManager ularga tegmaydi, sahifa `usePageSeo` chaqiradi) */
export const DYNAMIC_SEO_PREFIXES = ['/news/'];

/** Qidiruvda ko'rinmasligi kerak bo'lgan sahifalar (admin, kirish, xodim guvohnomalari) */
export const NOINDEX_PREFIXES = ['/admin', '/login', '/worker/', '/taxfree/qr/'];

export const SEO_PAGES: Record<string, SeoEntry> = {
  '/': {
    title: DEFAULT_SEO.title,
    description: DEFAULT_SEO.description,
  },
  '/individuals': {
    title: 'Jismoniy shaxslar uchun xizmatlar',
    description: 'Jismoniy shaxslar uchun soliq xizmatlari va foydali havolalar.',
  },
  '/entrepreneurs': {
    title: 'Yakka tartibdagi tadbirkorlar uchun xizmatlar',
    description: 'Yakka tartibdagi tadbirkorlar uchun soliq xizmatlari: tadbirkor kabineti, patent hisoblash, hisobotlar va onlayn ro‘yxatdan o‘tish.',
  },
  '/legal-entities': {
    title: 'Yuridik shaxslar uchun xizmatlar',
    description: 'Yuridik shaxslar uchun soliq xizmatlari: yuridik shaxs kabineti, hisob-fakturalarni tekshirish, hisobotlar va elektron hujjatlar.',
  },
  '/contacts': {
    title: 'Aloqa',
    description: '«Soliq-servis» AJ bilan bog‘lanish: manzil — Toshkent sh., Muqimiy ko‘chasi 166, call-markaz 1198, elektron pochta va xaritada joylashuv.',
  },
  '/news': {
    title: 'Yangiliklar',
    description: '«Soliq-servis» AJ va soliq sohasidagi so‘nggi yangiliklar, e’lonlar va o‘zgarishlar.',
  },
  '/announcements': {
    title: 'E’lonlar va bo‘sh ish o‘rinlari',
    description: '«Soliq-servis» AJ e’lonlari va bo‘sh ish o‘rinlari — talablar, shartlar va onlayn ariza topshirish.',
  },
  '/region-data': {
    title: 'Hududiy bo‘linmalar',
    description: '«Soliq-servis» AJ hududiy bo‘limlari joylashgan manzillar, rahbarlar va bog‘lanish ma’lumotlari.',
  },
  '/all-services': {
    title: 'Barcha xizmatlar',
    description: '«Soliq-servis» AJ ko‘rsatadigan barcha xizmatlar ro‘yxati: soliq to‘lovchilarga yordam, ESF, virtual kassa, Tax Free va boshqalar.',
  },
  '/documents': {
    title: 'Me’yoriy hujjatlar',
    description: 'Soliq sohasiga va «Soliq-servis» AJ faoliyatiga oid me’yoriy-huquqiy hujjatlar.',
  },
  '/corruption': {
    title: 'Korrupsiyaga qarshi kurash',
    description: '«Soliq-servis» AJda korrupsiyaga qarshi kurash: ishonch telefonlari va murojaat qilish tartibi.',
  },
  '/services/help-taxpayers': {
    title: 'Soliq to‘lovchilarga yordam va buxgalteriya xizmati',
    description: 'Soliq to‘lovchilarga texnik va axborot yordami hamda buxgalteriya xizmati tariflari — Ekonom, Standart, Komfort, Biznes, Premium.',
  },
  '/services/product-and-services': {
    title: 'Mahsulotlar va xizmatlar',
    description: '«Soliq-servis» AJ mahsulotlari va xizmatlari: virtual kassa, dasturiy mahsulotlar va boshqa xizmatlar.',
  },
  '/services/esf': {
    title: 'Elektron hujjat almashinuvi (ESF)',
    description: 'NEW.SOLIQSERVIS.UZ — elektron hisob-faktura va boshqa elektron hujjatlarni yaratish, imzolash va yuborish tizimi.',
  },
  '/services/virtual-cashbox': {
    title: 'Virtual kassa',
    description: 'POS Virtual kassa — biznesingizni avtomatlashtiring: savdo, cheklar va hisobotlar bitta dasturda.',
  },
  '/services/virtual-cashbox/business-section': {
    title: 'Virtual kassa — qaysi bizneslar uchun',
    description: 'POS Virtual kassa qaysi biznes turlari uchun mos kelishi.',
  },
  '/services/virtual-cashbox/download-section': {
    title: 'Virtual kassani yuklab olish',
    description: 'POS Virtual kassa dasturini yuklab olish.',
  },
  '/services/virtual-cashbox/guide-section': {
    title: 'Virtual kassa — foydalanish yo‘riqnomasi',
    description: 'POS Virtual kassadan foydalanish bo‘yicha yo‘riqnoma.',
  },
  '/services/virtual-cashbox/dashboard-section': {
    title: 'Virtual kassa — real vaqtda nazorat',
    description: 'POS Virtual kassa orqali savdoni real vaqtda nazorat qilish.',
  },
  '/services/virtual-cashbox/pricing-section': {
    title: 'Virtual kassa — to‘lovlar',
    description: 'POS Virtual kassa uchun to‘lovlar va bepul foydalanish shartlari.',
  },
  '/services/virtual-cashbox/certificate-section': {
    title: 'Virtual kassa — sertifikat',
    description: 'POS Virtual kassa dasturining sertifikati.',
  },
  '/services/soliq-app': {
    title: 'Soliq mobil ilovasi',
    description: 'Soliq Mobile ilovasi — soliq xizmatlaridan telefon orqali foydalanish.',
  },
  '/services/taxpay': {
    title: 'Quyoshli xonadon va ijtimoiy keshbek',
    description: 'TaxPay: «Quyoshli xonadon» va ijtimoiy keshbek dasturlari haqida ma’lumot.',
  },
  '/services/tax-free-main': {
    title: 'Tax Free',
    description: 'O‘zbekistonda Tax Free — chet ellik fuqarolarga xaridlar uchun QQSni qaytarish tizimi.',
  },
  '/services/tax-free-main/tax-free': {
    title: 'Tax Free — sayohatingiz uchun bonus',
    description: 'Tax Free nima, qanday ishlaydi va QQSni qaytarish tartibi.',
  },
  '/services/call-center': {
    title: 'Call-markaz',
    description: 'Soliq qo‘mitasi Call-markazi — 1198 raqami orqali maslahat va murojaatlar.',
  },
  '/services/surveying': {
    title: 'Marksheyderlik xizmati',
    description: '«Soliq-servis» AJ professional marksheyderlik xizmati.',
  },
  '/services/surveying/services': {
    title: 'Marksheyderlik xizmatlari',
    description: 'Marksheyderlik xizmatlari ro‘yxati.',
  },
  '/services/surveying/equipment': {
    title: 'Marksheyderlik — asbob-uskunalar va dasturlar',
    description: 'Marksheyderlik ishlarida qo‘llaniladigan asbob-uskunalar va dasturlar.',
  },
  '/services/surveying/specialists': {
    title: 'Marksheyderlik — mutaxassislar',
    description: 'Marksheyderlik xizmatining professional mutaxassislari.',
  },
  '/services/surveying/services-apply': {
    title: 'Marksheyderlik xizmatiga ariza',
    description: 'Marksheyderlik xizmatiga onlayn ariza yuborish.',
  },
  '/services/residency-certificate': {
    title: 'Rezidentlik sertifikati',
    description: 'Tashqi iqtisodiy faoliyat uchun O‘zbekiston Respublikasi rezidentlik sertifikatini olish.',
  },
  '/qr': {
    title: 'QR-kod orqali xizmatlar',
    description: 'QR-kod orqali «Soliq-servis» AJ ijtimoiy tarmoqlari va hududiy manzillariga o‘tish.',
  },
  '/video': {
    title: 'Video galereya',
    description: '«Soliq-servis» AJ video materiallari va yo‘riqnomalari.',
  },
  '/open-data': {
    title: 'Ochiq ma’lumotlar',
    description: '«Soliq-servis» AJ ochiq ma’lumotlari: rahbariyat, tuzilma, korporativ boshqaruv, aksiyalar, muhim faktlar, xaridlar va hisobotlar.',
  },
  '/open-data/leadership': {
    title: 'Rahbariyat',
    description: '«Soliq-servis» AJ rahbariyati haqida ochiq ma’lumotlar.',
  },
  '/open-data/hq': {
    title: 'Markaziy apparat',
    description: '«Soliq-servis» AJ markaziy apparati.',
  },
  '/open-data/regions': {
    title: 'Ochiq ma’lumotlar — hududiy bo‘linmalar',
    description: '«Soliq-servis» AJ hududiy bo‘linmalari haqida ochiq ma’lumotlar.',
  },
  '/open-data/structure': {
    title: 'Tuzilma',
    description: '«Soliq-servis» aksiyadorlik jamiyatining tashkiliy tuzilmasi.',
  },
  '/open-data/licenses': {
    title: 'Litsenziyalar',
    description: '«Soliq-servis» AJ litsenziyalari va sertifikatlari.',
  },
  '/open-data/awards': {
    title: 'Jamiyat faoliyatining predmeti va maqsadlari',
    description: '«Soliq-servis» AJ faoliyatining predmeti va maqsadlari.',
  },
  '/open-data/company-charter': {
    title: 'Jamiyat ustavi',
    description: '«Soliq-servis» aksiyadorlik jamiyatining ustavi.',
  },
  '/open-data/supervisory-board': {
    title: 'Kuzatuv kengashi',
    description: '«Soliq-servis» AJ Kuzatuv kengashi a’zolari.',
  },
  '/open-data/purchases': {
    title: 'Xaridlar',
    description: '«Soliq-servis» AJ xaridlar ro‘yxati.',
  },
  '/open-data/affiliated-persons': {
    title: 'Affillangan shaxslar',
    description: '«Soliq-servis» AJ affillangan shaxslari ro‘yxati.',
  },
  '/open-data/key-facts': {
    title: 'Muhim faktlar',
    description: '«Soliq-servis» AJ faoliyatidagi muhim faktlar.',
  },
  '/open-data/adopted-decisions': {
    title: 'Qabul qilingan qarorlar',
    description: 'Aksiyadorlarning umumiy yig‘ilishida qabul qilingan qarorlar.',
  },
  '/open-data/purchase-of-shares': {
    title: 'Aksiyalarning sotib olinishi',
    description: '«Soliq-servis» AJ tomonidan o‘z aksiyalarining sotib olinishi haqida ma’lumot.',
  },
  '/open-data/company-internal-docs': {
    title: 'Jamiyatning ichki hujjatlari',
    description: 'Korporativ boshqaruv masalalari bo‘yicha jamiyatning ichki hujjatlari.',
  },
  '/open-data/dividend-amounts': {
    title: 'Dividend summalari',
    description: '«Soliq-servis» AJ tomonidan oxirgi uch yilda hisoblangan va to‘langan dividendlar.',
  },
  '/open-data/issuance-of-shares': {
    title: 'Aksiyalar chiqarilishi',
    description: '«Soliq-servis» aksiyadorlik jamiyati emissiya risolasi.',
  },
  '/open-data/datasets': {
    title: 'Ochiq ma’lumotlar to‘plamlari',
    description: '«Soliq-servis» AJ ochiq ma’lumotlar to‘plamlari.',
  },
  '/open-data/committee': {
    title: 'Qo‘mita',
    description: '«Soliq-servis» AJ qo‘mitasi haqida ochiq ma’lumotlar.',
  },
  // Inglizcha Tax Free sayti
  '/en': {
    title: 'Tax Free Uzbekistan — VAT refund on your purchases',
    description: 'Tax Free in Uzbekistan: get a VAT refund on purchases made during your trip.',
  },
  '/en/refund-calculator': { title: 'Tax Free refund calculator', description: 'Calculate your Tax Free VAT refund in Uzbekistan.' },
  '/en/taxfree-steps': { title: 'Tax Free refund procedure', description: 'Step-by-step Tax Free refund procedure in Uzbekistan.' },
  '/en/taxfree-locations': { title: 'Tax Free refund points', description: 'Airports and locations where you can get a Tax Free refund in Uzbekistan.' },
  '/en/taxfree-docs': { title: 'Tax Free documents', description: 'Documents and additional information about Tax Free in Uzbekistan.' },
  '/en/taxfree-news': { title: 'Tax Free news', description: 'Latest updates about Tax Free in Uzbekistan.' },
  '/en/taxfree-faq': { title: 'Tax Free FAQ', description: 'Frequently asked questions about Tax Free in Uzbekistan.' },
  '/en/taxfree-videos': { title: 'Tax Free videos', description: 'Video guides about Tax Free in Uzbekistan.' },
};
