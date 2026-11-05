/**
 * "Me'yoriy hujjatlar" sahifasi — lex.uz dagi qonun hujjatlariga havolalar.
 * Yangi hujjat qo'shish uchun ro'yxatga yangi obyekt qo'shing.
 */
export interface LegalDocument {
  /** Hujjat turi, sanasi va raqami */
  category: string;
  files: { name: string; url: string }[];
}

export const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    category:
      'Oʻzbekiston Respublikasi Prezidentining Qarori, 26.06.2018 yildagi PQ-3802-son',
    files: [
      {
        name: 'Davlat soliq xizmati organlari faoliyatini tubdan takomillashtirish chora-tadbirlari toʻgʻrisida',
        url: 'https://lex.uz/docs/-3796072',
      },
    ],
  },
  {
    category:
      'Oʻzbekiston Respublikasi Prezidentining qarori, 12.08.2025 yildagi PQ-247-son',
    files: [
      {
        name: 'Yakka tartibdagi tadbirkorlar hamda oʻzini oʻzi band qilgan shaxslar uchun qulay shart-sharoit yaratish chora-tadbirlari toʻgʻrisida',
        url: 'https://lex.uz/docs/-7681520',
      },
    ],
  },
  {
    category:
      'Oʻzbekiston Respublikasi Prezidentining Farmoni, 14.11.2025 yildagi PF-214-son',
    files: [
      {
        name: 'Biznes yuritishni hamda litsenziyalash va ruxsat berish tartib-taomillarini soddalashtirishga doir navbatdagi chora-tadbirlar toʻgʻrisida',
        url: 'https://lex.uz/docs/-7840557',
      },
    ],
  },
  {
    category:
      'Oʻzbekiston Respublikasi Prezidentining Farmoni, 10.12.2025 yildagi PF-246-son',
    files: [
      {
        name: 'Naqdsiz hisob-kitoblarni ommalashtirish va yashirin iqtisodiyot ulushini qisqartirishga qaratilgan qoʻshimcha chora-tadbirlar toʻgʻrisida',
        url: 'https://lex.uz/docs/-7897630',
      },
    ],
  },
  {
    category:
      'Oʻzbekiston Respublikasi Prezidentining qarori, 23.05.2025 yildagi PQ-190-son',
    files: [
      {
        name: 'Majburiy raqamli markirovkalash tizimi samaradorligini oshirishga qaratilgan qoʻshimcha chora-tadbirlar toʻgʻrisida',
        url: 'https://lex.uz/docs/-7540338',
      },
    ],
  },
  {
    category:
      'Oʻzbekiston Respublikasi Vazirlar Mahkamasining qarori, 08.11.2022 yildagi 653-son',
    files: [
      {
        name: 'Chet davlat fuqarolari tomonidan Oʻzbekiston Respublikasi hududidan chiqib ketishda avval xarid qilingan tovarlar uchun qoʻshilgan qiymat soligʻini qaytarish tizimini joriy etish toʻgʻrisida',
        url: 'https://lex.uz/docs/-6278382',
      },
    ],
  },
  {
    category:
      'Oʻzbekiston Respublikasi Prezidentining Farmoni, 26.12.2025 yildagi PF-258-son',
    files: [
      {
        name: 'Ijtimoiy himoyaga muhtoj aholi qatlamlariga davlat ijtimoiy qoʻllab-quvvatlash choralarini taqdim etish tizimini tubdan takomillashtirish chora-tadbirlari toʻgʻrisida',
        url: 'https://lex.uz/ru/docs/-7952180',
      },
    ],
  },
  {
    category:
      'Oʻzbekiston Respublikasi Prezidentining 2023-yil 5-apreldagi PQ-113-son qaroriga 2-ILOVA',
    files: [
      {
        name: 'Ijtimoiy reyestrga kiritilgan jismoniy shaxslar tomonidan sotib olinganda qoʻshilgan qiymat soligʻi summasi qaytarib beriladigan ayrim turdagi oziq-ovqat mahsulotlari',
        url: 'https://lex.uz/ru/docs/-6424449',
      },
    ],
  },
  {
    category:
      'Oʻzbekiston Respublikasi Prezidentining qarori, 16.02.2023 yildagi PQ-57-son',
    files: [
      {
        name: '2023-yilda qayta tiklanuvchi energiya manbalarini va energiya tejovchi texnologiyalarni joriy etishni jadallashtirish chora-tadbirlari toʻgʻrisida',
        url: 'https://www.lex.uz/docs/-6385716',
      },
    ],
  },
  {
    category:
      'Oʻzbekiston Respublikasi Vazirlar Mahkamasining qarori',
    files: [
      {
        name: 'Jismoniy shaxslar va tadbirkorlik subyektlari tomonidan qayta tiklanuvchi energiya manbalaridan foydalangan holda ishlab chiqarilgan elektr energiyasining ehtiyojdan ortiqcha qismini sotish tartibini belgilash toʻgʻrisida',
        url: 'https://lex.uz/docs/-6498473',
      },
    ],
  },
  {
    category:
      'Oʻzbekiston Respublikasi Vazirlar Mahkamasining 2020-yil 14-avgustdagi 489-son qaroriga 2-ILOVA',
    files: [
      {
        name: 'Hisobvaraq-fakturalarning shakllari hamda ularni toʻldirish, taqdim etish va qabul qilish tartibi toʻgʻrisida NIZOM',
        url: 'https://www.lex.uz/uz/docs/-4948595',
      },
    ],
  },
  {
    category:
      'Oʻzbekiston Respublikasi Vazirlar Mahkamasining qarori, 25.06.2019 yildagi 522-son',
    files: [
      {
        name: 'Oʻzaro hisob-kitoblar tizimida elektron shakldagi hisobvaraq-fakturalardan foydalanishni takomillashtirish chora-tadbirlari toʻgʻrisida.',
        url: 'https://lex.uz/uz/docs/-4386769',
      },
    ],
  },
  {
    category:
      'Oʻzbekiston Respublikasi Vazirlar Mahkamasining qarori, 12.05.2022 yildagi 255-son',
    files: [
      {
        name: 'Savdo va xizmat koʻrsatish sohasida jamoatchilik nazorati samaradorligini oshirishga doir qoʻshimcha chora-tadbirlar toʻgʻrisida',
        url: 'https://lex.uz/docs/-6008267',
      },
    ],
  },
];
