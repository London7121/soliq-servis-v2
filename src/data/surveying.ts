/**
 * Marksheyderlik xizmati ma'lumotlari (/services/surveying/*).
 * `id` — backendga ariza yuborishda `service_type` sifatida ketadi, o'zgartirmang.
 */
export type SurveyingIcon =
  | 'compass' | 'file-edit' | 'sitemap' | 'calendar' | 'map-marker' | 'directions'
  | 'map' | 'sliders' | 'eye' | 'chart' | 'pencil' | 'building';

export interface SurveyingService {
  id: number;
  /** so'm (hozircha sahifada ko'rsatilmaydi) */
  price: number;
  title: string;
  description: string;
  icon: SurveyingIcon;
}

export const SURVEYING_SERVICES: SurveyingService[] = [
  {
    id: 1,
    price: 1000000,
    title: "Kon ishlari hajmini marksheyderlik o'lchovini amalga oshirib, o'lchov dalolatnomasi rasmiylashtirish",
    description: "Kon hajmlarini aniq o'lchab, natijalarni rasmiy hujjatlashtirish",
    icon: 'compass',
  },
  {
    id: 2,
    price: 2000000,
    title: 'Ishlab chiqarishda marksheyderlik loyihalarni tayyorlash',
    description: 'Ishlab chiqarish jarayonlari uchun geodezik va marksheyderlik loyihalarini ishlab chiqish',
    icon: 'file-edit',
  },
  {
    id: 3,
    price: 2000000,
    title: "O'lchov ishlari uchun geodezik punktlar tarmog'ini yaratish",
    description: "O'lchov ishlarini aniq bajarish uchun tayanch nuqtalar tizimini tashkil etish",
    icon: 'sitemap',
  },
  {
    id: 4,
    price: 2000000,
    title: "Kon ishlari hisobi uchun oylik marksheyderlik o'lchovi",
    description: 'Kon ishlarining oylik hajmi va holatini hisoblash',
    icon: 'calendar',
  },
  {
    id: 5,
    price: 2000000,
    title: 'Kon ajratmasining chegara nuqtalarini belgilab berish',
    description: "Ajratilgan hududlarning aniq chegaralarini joyida ko'rsatib berish",
    icon: 'map-marker',
  },
  {
    id: 6,
    price: 2000000,
    title: "Topografik o'lchash ishlari",
    description: "Hududning relefi va obyektlarini aniq o'lchab xaritalash",
    icon: 'directions',
  },
  {
    id: 7,
    price: 2000000,
    title: "Kar'erlar, chiqindi uyumlari va omborlar xaritasini yaratish",
    description: 'Ishlab chiqarish hududlari va infratuzilma obyektlari xaritalarini tuzish',
    icon: 'map',
  },
  {
    id: 8,
    price: 2000000,
    title: 'Kon ishlarining parametrlarini aniqlash va loyiha asosida nazorat qilish',
    description: "Kon ishlarining asosiy ko'rsatkichlarini o'lchash va loyiha bo'yicha nazorat qilish",
    icon: 'sliders',
  },
  {
    id: 9,
    price: 2000000,
    title: 'Kon ajratmalarining holatini kuzatish va ularning chegaralarini nazorat qilish',
    description: "Kon hududidagi o'zgarishlarni kuzatib borish va xavfsizlikni ta'minlash",
    icon: 'eye',
  },
  {
    id: 10,
    price: 2000000,
    title: 'Kon qazib olish hajmini hisoblash va hisobot yuritish',
    description: 'Qazib olingan foydali qazilmalar hajmini aniqlash va hisobini yuritish',
    icon: 'chart',
  },
  {
    id: 11,
    price: 2000000,
    title: 'Konchilik grafik hujjatlarini tayyorlash',
    description: 'Chizmalar, planlar va texnik hujjatlarni professional tayyorlash',
    icon: 'pencil',
  },
  {
    id: 12,
    price: 2000000,
    title: "Statistik hisobot shakllarini to'ldirish va yuritish",
    description: "Ish jarayonlari bo'yicha hisobotlarni tuzish va tahlil qilish",
    icon: 'building',
  },
];

export const SURVEYING_EQUIPMENT: { title: string; description: string; image: string }[] = [
  {
    title: 'Taxeometr Leica Viva TS 16',
    description:
      'Leica Viva TS 16 servo drayvlarga ega muhandislik robotlashtirilgan umumiy stansiyalari liniyasidir. Viva TS16 barcha zamonaviy aloqa xususiyatlariga, jumladan SD-karta uyasi, USB porti, WLAN va Bluetooth-ga ega.',
    image: 'https://cdn.soliqservis.uz/service/mark1/642ad625-8cc3-40d6-ba53-a4a5d670107f.png',
  },
  {
    title: 'Leica GS18 T GNSS',
    description:
      "Leica GS18 T rover 555 ta kanal bo'yab ma'lumotlarni qabul qilish va qayta ishlash uchun mo'ljallangan. Yaxshilangan signalni qayta ishlash tizimi qiyin sharoitlarda ishlaganda shovqinlarni kamaytiradi.",
    image: 'https://cdn.soliqservis.uz/service/mark2/7dac47af-e7e9-4db3-b32e-db29d900bcb8.png',
  },
  {
    title: 'Dron DJI Matrice M350 RTK',
    description:
      "Ushbu yangi avlod dron platformasi mutlaqo yangi video uzatish tizimi va boshqaruv tajribasi, yanada samarali batareya tizimi va yanada keng qamrovli xavfsizlik xususiyatlari, shuningdek, mustahkam yuk ko'tarish va kengaytirish imkoniyatlariga ega.",
    image: 'https://cdn.soliqservis.uz/service/mark3/aae16bac-215a-47c0-a7b0-8174b18f6fed.png',
  },
  {
    title: 'AutoCAD Civil 3D',
    description:
      "Muhandislik loyihalash dasturi bo'lib, dala o'lchov ma'lumotlari asosida 3D model yaratish, yer ishlari (qazish/to'ldirish) hajmini hisoblash va yo'l hamda infratuzilma loyihalarini ishlab chiqishda ishlatiladi.",
    image: 'https://cdn.soliqservis.uz/service/mark4/bb25a0ea-04b3-458b-9efc-5bcb7111462f.png',
  },
  {
    title: 'Pix4dmapper',
    description:
      "Dron orqali olingan suratlarni qayta ishlovchi dastur bo'lib, ularni aniq 3D model va ortofoto xaritalarga aylantiradi. Marksheyderlikda yer relefini tahlil qilish va hajm hisoblashda qo'llaniladi.",
    image: 'https://cdn.soliqservis.uz/service/mark5/970e48b3-e212-4538-9807-ea3a82d83886.png',
  },
  {
    title: 'GeoniCS',
    description:
      "Geodeziya va topografik chizmalar uchun mo'ljallangan dastur bo'lib, koordinatalar bilan ishlash, yer uchastkalarini rejalash va aniq topografik planlar tayyorlashda qo'llaniladi.",
    image: 'https://cdn.soliqservis.uz/service/mark6/6ad9120d-2833-4dd1-b250-75175ba4673d.png',
  },
];

export interface SurveyingSpecialist {
  fullName: string;
  position: string;
  experience: string;
  education: string;
  workExperience: string;
  /** Ichki raqam */
  phone: string;
  /** Markaziy raqam */
  centrall_phone: string;
  regions: string[];
  image: string;
}

export const SURVEYING_SPECIALISTS: SurveyingSpecialist[] = [
  {
    fullName: "Abdusalimov Rahmatillo Xamzajon o'g'li",
    position: 'Bosh mutaxassis - Marksheyder',
    experience: '10 yil tajriba',
    education:
      'Farg‘ona politexnika instituti (geodeziya, kartografiya va kadastr)',
    workExperience:
      "“AVTOYO'L LOYIHA” MCHJ texnik, O‘zbekiston Respublikasi Davlat Geologiya va Mineral resurslar qo‘mitasi huzuridagi kon-geologiya faoliyatini nazorat qilish inspeksiyasi bosh mutaxassisi, “GEODETIC ENGINEERS” MCHJda geodesist",
    phone: '787',
    centrall_phone: '+99871 202 32 82',
    regions: ["Farg'ona", 'Andijon', 'Namangan'],
    image:
      'https://cdn.soliqservis.uz/service/rahmatillo/e6542427-5700-4cbc-ae8c-55b867470b70.jpg',
    // 'https://cdn.soliqservis.uz/service/rahmatilla/507a86bd-44fa-4138-bcb0-9d21e5d3b6a6.png',
  },
  {
    fullName: "Ashurov Ikrom Royim o'g'li",
    position: 'Bosh mutaxassis - Marksheyder',
    experience: '10 yil tajriba',
    education:
      'Oʻzbekiston Milliy universiteti (geodeziya, kartografiya va kadastr)',
    workExperience:
      'PU ENTER ENGINEERING PTE.LTD Gazli Geodezist, ”GEOID” MChJ Topografik-geodezik va marksheyderlik ishlarda o‘lchovchi',
    phone: '663',
    centrall_phone: '+99871 202 32 82',
    regions: ['Jizzax', 'Samarqand'],
    image:
      'https://cdn.soliqservis.uz/service/ikrom/9f7bf862-510c-43c4-b270-40f9898b3ea4.jpg',
    // 'https://cdn.soliqservis.uz/service/ikrom/c04f5c40-5bef-4583-ad0e-453f42f7b56d.png',
  },
  {
    fullName: "Qahhorov Sardorbek Karim o'g'li",
    position: 'Bosh mutaxassis - Marksheyder',
    experience: '10 yil tajriba',
    education:
      'Samarqand davlat arxitektura-qurilish instituti (geodeziya, kartografiya va kadastr)',
    workExperience:
      '“MUQADDAS ZAMIN SERVIS” MChJ Geodezist, “QISHLOQQURILISHLOYIHA” MChJ Texnik-topograf, “AZIM MAROQAND EKSPEDITSIYA” MChJ Muhandis-geodezist, YASHILLOYIHA LOYIHALASH INSTITUTI” DM Yetakchi mutaxassis',
    phone: '606',
    centrall_phone: '+99871 202 32 82',
    regions: ['Toshkent sh.', 'Toshkent v.', 'Sirdaryo'],
    image:
      'https://cdn.soliqservis.uz/service/sardor/a70272bc-c281-4c61-8f04-a18dc0f833af.jpg',
    // 'https://cdn.soliqservis.uz/service/sardor/751e9313-319c-4b1a-8c24-b0b625f65a94.png',
  },
  {
    fullName: "Avg'anov Abdulla Yusupovich",
    position: 'Bosh mutaxassis - Marksheyder',
    experience: '8 yil tajriba',
    education:
      '2019 yili Samarqand davlat arxitektura-qurilish instituti (geodeziya, kartografiya va kadastr)',
    workExperience:
      '“Geologiya va geodeziya xizmati” davlat korxonasi O‘zbekiston Respublikasi Davlat geologiya qo‘mitasida muhandis geodeziyachi, “NEOFOS” MCHJda hududiy Marksheyder',
    phone: '663',
    centrall_phone: '+99871 202 32 82',
    regions: ['Jizzax', 'Samarqand'],
    image:
      'https://cdn.soliqservis.uz/service/abdulla/304dc77f-a9cb-4338-92a0-9e1f8e63b4ff.jpg',
    // 'https://cdn.soliqservis.uz/service/abdulla/94817f31-be1e-4946-bfa0-65d145c5e879.png',
  },
  {
    fullName: "Xasanboyev Obidjon Xolibullo o'g'li",
    position: 'Bosh mutaxassis - Marksheyder',
    experience: '8 yil tajriba',
    education:
      'Islom Karimov nomidagi Toshkent davlat texnika universiteti (konchilik elektromexanikasi)',
    workExperience: `"Navoiy maxsus Burg'ulash" MChJ Elektrburg'ilashda Quduqlarni eksplutatsiya va qidiruv maqsadlarida burg'ilash burg'ilovchi yordamchi, AJ "Quvasoysement"da geolog, AJ "Qizilqumsement" 8-razryad uchastkasi marksheyderi`,
    phone: '787',
    centrall_phone: '+99871 202 32 82',
    regions: ["Farg'ona", 'Andijon', 'Namangan'],
    image:
      // 'https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png',
    'https://cdn.soliqservis.uz/service/obidjon/f040444e-6cc9-447d-8ddc-e8eafca5597d.jpg',
  },
  {
    fullName: 'Gafurov Muxiddin Eshonqulovich',
    position: 'Bosh mutaxassis - Marksheyder',
    experience: '12 yil tajriba',
    education:
      'Qarshi injener iqtisodiyot instituti (Yer kadastri va yerdan foydalanish)',
    workExperience:
      '“Turon mega story” MCHJ geodesist, “ENTER Engineering” Pte Ltd geodesist “MESMER – EAST” MCHJ geodesist',
    phone: '605',
    centrall_phone: '+99871 202 32 82',
    regions: ['Qashqadaryo', 'Surxondaryo'],
    image:
      'https://cdn.soliqservis.uz/service/muxiddin/bcf0072b-8a9a-4d40-ab89-aded45c0356a.jpg',
    // 'https://cdn.soliqservis.uz/service/muxa/99671eed-78b4-4aec-8c00-27d92d28362c.png',
  },
  {
    fullName: "Qudratov Ma'ruf Zokir o'g'li",
    position: 'Bosh mutaxassis - Marksheyder',
    experience: '8 yil tajriba',
    education:
      'Samarqand davlat arxitektura-qurilish instituti (Geodeziya,kartogirafiya va kadastr)',
    workExperience:
      '“GEODEZIYA XIZMATLAARI” MCHJ muhandis geodesist, yetakchi geodesist, CHINA ROAD AND BRIDGE CORPORATION” xitoy kompaniyasida yetakchi geodesist, “ KOMMUNAL LOYIHA ILMIY-TADQIQOT INSTITUTI”DM yetakchi geodesist, “Uzbek Scaling 100MV PV Project SEPCO III” xitoy kompaniyasida yetakchi geodesist, “SIMPLE MURANO” MCHJ yetakchi geodesist, “500MV Zarafshan Wind Pover Project SEPCO III” xitoy kompaniyasida yetakchi  geodezist',
    phone: '615',
    centrall_phone: '+99871 202 32 82',
    regions: ['Navoiy', 'Buxoro'],
    image:
      'https://cdn.soliqservis.uz/service/maruf/2419503c-1a47-4eff-8601-ae18bd379a53.jpg',
  },
  {
    fullName: "Umarov Shahobiddin Faxrullo o'g'li",
    position: 'Bosh mutaxassis - Marksheyder',
    experience: '3 yil tajriba',
    education:
      'Qarshi davlat texnika universiteti (Yer kadastri va yerdan foydalanish)',
    workExperience: '“TOG‘-KON QIDIRUV LOYIHA” MCHJ texnik geodesist',
    phone: '612',
    centrall_phone: '+99871 202 32 82',
    regions: ["Qoraqalpog'iston", 'Xorazm'],
    image:
      'https://cdn.soliqservis.uz/service/shaxobiddin1/7def1f5f-66c2-473b-85a5-107e98472d59.jpg',
  },
  {
    fullName: 'Kabulov Doston Kuanishbayevich',
    position: 'Bosh mutaxassis - Marksheyder',
    experience: '5 yil tajriba',
    education:
      'Berdaq nomidagi Qoraqalpoq Davlat universiteti (geodeziya, kartografiya va kadastr)',
    workExperience:
      '“Enter Engineering Pte. Ltd” proekt C, X, K – geodesist, “Enter Engineering Pte. Ltd” proekt Surgil - geodezist',
    phone: '612',
    centrall_phone: '+99871 202 32 82',
    regions: ["Qoraqalpog'iston", 'Xorazm'],
    image:
      'https://cdn.soliqservis.uz/service/doston/c6e55a74-25ff-499a-98e4-bc047bb1dad4.jpg',
    // 'https://cdn.soliqservis.uz/service/shaxob/ec6471c2-23f9-495f-af8d-71ef501f4ff4.png',
  },
  {
    fullName: 'Umirov Qahramon Masliddin o‘g‘li',
    position: 'Bosh mutaxassis - Marksheyder',
    experience: '5 yil tajriba',
    education:
      'Samarqand davlat arxitektura-qurilish instituti (Geodeziya,kartogirafiya va kadastr)',
    workExperience:
      '“Inokraft” MCHJ injener geodesist, "Mirankul construction" MCHJ injener geodesist, "JAFARBEK AFSONA ISHONCH" injener geodesist',
    phone: '606',
    centrall_phone: '+99871 202 32 82',
    regions: ['Toshkent sh.', 'Toshkent v.', 'Sirdaryo'],
    image:
      'https://cdn.soliqservis.uz/service/qahramon/96532c2e-ac77-47b3-9a20-0dd2c6725d59.jpg',
    // 'https://cdn.soliqservis.uz/service/shaxob/ec6471c2-23f9-495f-af8d-71ef501f4ff4.png',
  },
  {
    fullName: 'Tursunov Kamoliddin Suvon o‘g‘li',
    position: 'Bosh mutaxassis - Marksheyder',
    experience: '5 yil tajriba',
    education:
      'Qarshi injener iqtisodiyot instituti (geologiya va tog‘ ishi)',
    workExperience:
      '“ARXITEKTURA QURILISH LOYIHA SERVIS” geodesist, “ENTER Engineering” Pte Ltd geodesist, ALKATAS- MESMER MCHJ geodezist',
    phone: '605',
    centrall_phone: '+99871 202 32 82',
    regions: ['Qashqadaryo', 'Surxondaryo'],
    image:
      'https://cdn.soliqservis.uz/service/kamoliddin/d92630fc-b5d0-4305-b4e0-5fe4881833fb.jpg',
    // 'https://cdn.soliqservis.uz/service/shaxob/ec6471c2-23f9-495f-af8d-71ef501f4ff4.png',
  },
  {
    fullName: 'Islomov Shahriddin Maqsiddin o’g’li',
    position: 'Bosh mutaxassis - Marksheyder',
    experience: '5 yil tajriba',
    education:
      'Samarqand davlat arxitektura-qurilish instituti (Geodeziya,kartogirafiya va kadastr)',
    workExperience:
      '“GEODEZIYA XIZMATLAARI” MCHJ muhandis geodesist, “NAVOIY MILLING” MCHJ SHXK da geodesist marksheyder, “500MV Zarafshan Wind Pover Project SEPCO III” xitoy kompaniyasida yordamchi  geodesist marksheyder',
    phone: '615',
    centrall_phone: '+99871 202 32 82',
    regions: ['Navoiy', 'Buxoro'],
    image:
      'https://cdn.soliqservis.uz/service/shaxr/4e880b70-15de-4212-81d6-f10ca7b85740.jpg',
    // 'https://cdn.soliqservis.uz/service/shaxob/ec6471c2-23f9-495f-af8d-71ef501f4ff4.png',
  },
];
