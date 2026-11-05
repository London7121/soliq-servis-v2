/**
 * POS Virtual Kassa sahifalari ma'lumotlari (/services/virtual-cashbox/*).
 */

export const VK_HERO = {
  titleTop: 'Biznesingizni',
  titleAccent: 'avtomatlashtiring',
  descriptionLine1: 'Zamonaviy Pos Virtual Kassa orqali savdoni oson boshqaring.',
  descriptionLine2: 'Hisobotlar, analitika va ombor nazorati bir joyda.',
  image: '/assets/images/vr-kassa/azizbek-ai-1775042247568 1.png',
  stats: [
    { value: '4000+', label: 'Faol foydalanuvchilar' },
    { value: '99.9%', label: 'Ishonchlilik' },
    { value: '24/7', label: 'Qo‘llab-quvvatlash' },
  ],
};

export const VK_CONTACT = {
  title: 'Savollaringiz bormi?',
  subtitle: 'Biz bilan bog‘laning. Operatorlarimiz 24/7 sizga yordam berishga tayyor.',
  phone: { text: '1198 / +998 71 202 32 82', href: 'tel:+998712023282' },
  telegram: { text: 'Telegram orqali bog‘lanish', href: 'https://t.me/' },
};

export type VkFeatureIcon = 'store' | 'download' | 'book' | 'grid' | 'dollar' | 'badge';

/** "Imkoniyatlar" kartochkalari — har biri alohida bo'lim sahifasiga olib boradi */
export const VK_FEATURES: { title: string; description: string; route: string; color: string; icon: VkFeatureIcon }[] = [
  { title: 'Biznes turlari', description: 'Har xil biznes turlari uchun moslashtirilgan yechimlar va sozlamalar', route: 'business-section', color: '#7C69F2', icon: 'store' },
  { title: 'Yuklab olish', description: 'Windowsni barcha versiyalari uchun dasturni yuklab oling va boshlang', route: 'download-section', color: '#22C7F2', icon: 'download' },
  { title: 'Yo‘riqnoma', description: 'Tizimdan to‘liq foydalanish uchun batafsil PDF va video qo‘llanma', route: 'guide-section', color: '#FF67B7', icon: 'book' },
  { title: 'Boshqaruv paneli', description: 'Biznesingizni real vaqtda kuzatish va boshqarish uchun zamonaviy panel', route: 'dashboard-section', color: '#09C56B', icon: 'grid' },
  { title: 'Narxlar', description: 'Har xil biznes hajmi uchun qulay narxlar va to‘lov rejalari', route: 'pricing-section', color: '#4B6FFF', icon: 'dollar' },
  { title: 'Sertifikat', description: 'Xalqaro standartlarga mos keluvchi sertifikatlar va litsenziyalar', route: 'certificate-section', color: '#9747FF', icon: 'badge' },
];

export const VK_BUSINESSES = [
  {
    title: 'Oziq-ovqat',
    description: 'Supermarketlar, do‘konlar va savdo markazlari uchun',
    image: 'https://cdn.soliqservis.uz/service/oziqovqat-vr/050f8be7-eccc-4f1f-a038-590e929c278e.png',
    features: ['Inventar boshqaruv', 'Avtomatik buyurtma', 'Chegirmalar tizimi'],
  },
  {
    title: 'Mebel do‘konlari',
    description: 'Mebel savdosi va buyurtmalarni samarali boshqarish uchun',
    image: 'https://cdn.soliqservis.uz/service/mebel-vr/10a1fd34-a470-41ea-bbc6-8df4130045fb.png',
    features: ['Buyurtma asosida savdo', 'Katta hajmli tovarlar', 'Ko‘rgazma zali boshqaruv'],
  },
  {
    title: 'Dorixona',
    description: 'Apteka va tibbiy muassasalar uchun',
    image: 'https://cdn.soliqservis.uz/service/dorixona/1c1cbd27-5a36-422d-9a03-53d3129e2343.png',
    features: ['Dori bazasi', 'Retsept nazorati', 'Muddat nazorati', 'Tibbiy hisobot'],
  },
  {
    title: 'Elektronika',
    description: 'Texnika va gadjetlar savdosini to‘liq nazorat qiling',
    image: 'https://cdn.soliqservis.uz/service/elektronika-vr/7572f916-ccf5-4de3-a452-b9649dab1307.png',
    features: ['Aksessuarlar boshqaruvi', 'Kafolat va servis nazorati', 'Savdo va foyda analitikasi'],
  },
  {
    title: 'Kiyim do‘konlari',
    description: 'Moda va kiyim savdo tarmoqlari uchun',
    image: 'https://cdn.soliqservis.uz/service/kiym-vr/e616575b-e7d4-4bc8-b41b-d1bc2ccabf11.png',
    features: ['O‘lchamlar bazasi', 'Mavsum kolleksiyalari', 'Aksiyalar'],
  },
  {
    title: 'Integratsiya',
    description: 'Yangi biznes yo‘nalishlarini o‘rganib, kassaga moslab qo‘shamiz',
    image: 'https://cdn.soliqservis.uz/service/integratsiya-vr/b6c74aab-e2a0-4120-a08f-d4a4548a5250.png',
    features: ['Har bir biznesga individual sozlash', 'Maxsus funksiyalarni qo‘shish', 'Ish jarayoniga moslashtirish'],
  },
];

const R2 = 'https://pub-4e974b7c7d914a5f849907f4e8905290.r2.dev';

/**
 * Yuklab olinadigan fayllar.
 * Fayl nomi havoladan olinadi — sahifada aynan yuklanadigan fayl nomi ko'rinadi.
 */
export const VK_DOWNLOADS = [
  {
    title: 'Barcha Windows versiyalarda ishlaydi (10 / 11)',
    subtitle: '3-Fiskal modul 32/64-bit',
    fileSize: '297.1 MB',
    url: `${R2}/POSVK-Installer-FMv3-1.5.5.exe`,
  },
  {
    title: 'Eski Windows versiyalarda ishlaydi (7 / 8)',
    subtitle: '3-Fiskal modul 32-bit',
    fileSize: '281.39 MB',
    url: `${R2}/POSVK-Installer-FMv3(x86)-1.5.5.exe`,
  },
  {
    title: 'Fiskal modul driver',
    subtitle: '3-Fiskal modul driver',
    fileSize: '7.35 MB',
    url: `${R2}/Setup-FiscalDriveAPI-v8.45-Win7-10.exe`,
  },
];

export const VK_GUIDES = {
  pdf: {
    title: 'POS Virtual Kassa O‘rnatish qo‘llanmasi',
    description:
      'To‘liq o‘rnatish qo‘llanmasini PDF shaklda yuklab oling. Hujjatda barcha zarur ma’lumotlar, skrinshotlar va qadam-baqadam ko‘rsatmalar mavjud.',
    url: 'https://cdn.soliqservis.uz/service/vrkassa-qollanma/2d55fdf4-b761-4995-947a-d1553e5b7d5d.pdf',
  },
  video: {
    title: 'POS Virtual Kassa o‘rnatish',
    description: 'Video qo‘llanmada dasturni yuklab olish, o‘rnatish va sozlash bo‘yicha barcha bosqichlar batafsil ko‘rsatilgan.',
    url: 'https://cdn.soliqservis.uz/service/vrkassa-q/150fb59e-df87-4adb-a4cf-dc092f600ffd.mp4',
    poster: 'https://cdn.soliqservis.uz/service/posvk/ad7bbc55-212d-469d-8434-c2a7e30d41a2.png',
  },
};

export const VK_PRICING = [
  { type: 'trial', title: 'Bepul foydalanish', price: '1 oy', description: 'Pos Virtual kassani 1 oy bepul sinab ko‘ring' },
  { type: 'subscription', title: 'Abonent to‘lovi', price: '100 000 so‘m / oy', description: 'Tizimdan doimiy foydalanish uchun oylik to‘lov' },
  { type: 'module', title: 'Fiskal modul', price: '412 000 so‘m / yil', description: 'Fiskal moduldan foydalanish uchun yillik to‘lov' },
] as const;
