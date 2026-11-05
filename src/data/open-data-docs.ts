/**
 * Ochiq ma'lumotlar: hujjatlar ro'yxatlari (muhim faktlar, ichki hujjatlar, qarorlar).
 * Yangi hujjat qo'shish — tegishli ro'yxatga yangi obyekt qo'shish.
 */
export interface DocFile {
  id: number;
  label: string;
  link: string;
  fileName?: string;
  /** Eski PrimeIcons nomi (ishlatilmaydi, tarix uchun) */
  icon?: string;
}

/** Jamiyat faoliyatidagi muhim faktlar */
export const KEY_FACTS: DocFile[] = [
  {
    id: 1,
    label: '30.09.2025 yildagi 25-sonli muhim fakt',
    icon: 'pi pi-book',
    link: 'https://cdn.soliqservis.uz/service/fakt-30.09.2025/9f0c95b3-7db4-45fd-9260-83ccbad45699.docx',
    fileName: '30.09.2025 yildagi 25-sonli muhim fakt',
  },
  {
    id: 2,
    label: '10.03.2026 yildagi 6-sonli muhim fakt',
    icon: 'pi pi-sitemap',
    link: 'https://cdn.soliqservis.uz/service/fakt-10.03.2026/e6ed1b2e-fa63-427d-9f5b-466a810d51cc.docx',
    fileName: '10.03.2026 yildagi 6-sonli muhim fakt',
  },
  {
    id: 3,
    label: '24.03.2026 yildagi 6-sonli muhim fakt',
    icon: 'pi pi-chart-line',
    link: 'https://cdn.soliqservis.uz/service/fakt-24.03.2026/6c416246-7a73-4da4-98f9-c79584407cfc.docx',
    fileName: '24.03.2026 yildagi 6-sonli muhim fakt',
  },
  {
    id: 4,
    label: '03.06.2026 yildagi 6-sonli muhim fakt',
    icon: 'pi pi-shield',
    link: 'https://cdn.soliqservis.uz/service/fakt-03.06.2026/726caa93-fc37-456f-9724-fdb02cfca6e5.docx',
    fileName: '03.06.2026 yildagi 6-sonli muhim fakt',
  },
  {
    id: 5,
    label: '30.06.2026 yildagi 6-sonli muhim fakt',
    icon: 'pi pi-shield',
    link: 'https://cdn.soliqservis.uz/service/fakt5/8f6c4f07-dfc0-4564-a58f-3395bd5f5e08.docx',
    fileName: '30.06.2026 yildagi 6-sonli muhim fakt',
  },
  {
    id: 6,
    label: '27.08.2026 yildagi 6-sonli muhim fakt',
    icon: 'pi pi-shield',
    link: 'https://cdn.soliqservis.uz/service/muhim-fakt-avgust/ba3ed466-e8ba-4e9b-8bdc-a131855c07ac.docx',
    fileName: '27.08.2026 yildagi 6-sonli muhim fakt',
  }
];

/** Jamiyat tasarrufidagi avtomobillar ro'yxati */
export const KEY_FACTS_CARS: DocFile[] = [
  {
    id: 1,
    label: '"Soliq-servis" AJ tasarrufidagi avtomobillar ro\'yxati',
    icon: 'pi pi-book',
    link: 'https://cdn.soliqservis.uz/service/ss-servis-cars/3c60e4da-c655-4a09-a4db-8745839fff26.xlsx',
    fileName: 'Soliq-servis AJ tasarrufidagi avtomobillar ro\'yxati',
  }
];

/** Korporativ boshqaruv masalalari bo'yicha ichki hujjatlar */
export const INTERNAL_DOCS: DocFile[] = [
  {
    id: 1,
    label: `Yagona aksiyadori to'g'risidagi Nizom`,
    icon: 'pi pi-user',
    link: 'https://cdn.soliqservis.uz/service/nizom2/fb8c27b1-4599-461b-bd77-9db379f638e7.pdf',
    fileName: 'yagona-aksiyadori-nizomi.pdf',
  },
  {
    id: 14,
    label: `Kuzatuv kengashi a'zolariga haq to'lash tartibi to'g'risidagi nizom`,
    icon: 'pi pi-users',
    link: 'https://cdn.soliqservis.uz/service/kuzatuv-kengashi/acdc85d2-f189-4600-b745-52a2ada20f96.pdf',
    fileName: 'kuzatuv-kengashi-a\'zolariga-haq-tolash-tartibi-to\'g\'risidagi-nizom.pdf',
  },
  {
    id: 3,
    label: `Ijroiya organi to'g'risidagi Nizom`,
    icon: 'pi pi-briefcase',
    link: 'https://cdn.soliqservis.uz/service/nizom1/2baf6418-c8a2-4224-9879-cf9b2c5bc344.pdf',
    fileName: 'ijroiya-organi-nizomi.pdf',
  },
  {
    id: 4,
    label: `"Korrupsiyaga qarshi kurashish va etika qo‘mitasi to‘g‘risida"gi nizom`,
    icon: 'pi pi-briefcase',
    link: 'https://cdn.soliqservis.uz/service/“Korrupsiyaga qarshi kurashish va etika qo‘mitasi to‘g‘risida”gi nizom/d6595f54-4011-4156-9d7f-8d58ad560d27.pdf',
    fileName: 'ijroiya-organi-nizomi.pdf',
  },
  {
    id: 5,
    label: `“Soliq-servis” aksiyadorlik jamiyati`,
    icon: 'pi pi-briefcase',
    link: 'https://cdn.soliqservis.uz/service/“SOLIQ-SERVIS” AKSIYADORLIK JAMIYATI/1cc26138-c9c0-40a3-b5fc-0ac3e438dbca.pdf',
    fileName: 'ijroiya-organi-nizomi.pdf',
  },
  {
    id: 6,
    label: `“Audit qo‘mitasi to‘g‘risida”ni nizom`,
    icon: 'pi pi-briefcase',
    link: 'https://cdn.soliqservis.uz/service/“Audit qo‘mitasi to‘g‘risida”ni nizom/2d5d35d3-f0ad-411e-9325-9fa4d46533eb.pdf',
    fileName: 'ijroiya-organi-nizomi.pdf',
  },
  {
    id: 7,
    label: `“Soliq-servis” aksiyadorlik jamiyati kuzatuv kengashining strategiya va investitsiyalar qo‘mitasi to‘g‘risidagi nizom`,
    icon: 'pi pi-briefcase',
    link: 'https://cdn.soliqservis.uz/service/“SOLIQ-SERVIS” AKSIYADORLIK JAMIYATI KUZATUV KENGASHINING STRATEGIYA VA INVESTITSIYALAR QO‘MITASI TO‘G‘RISIDAGI NIZOM/656a413d-bd9d-44f6-b882-afdee4c9ac90.pdf',
    fileName: 'ijroiya-organi-nizomi.pdf',
  },
  {
    id: 8,
    label: `“Soliq-servis” aksiyadorlik jamiyatini boshqarish siyosati`,
    icon: 'pi pi-briefcase',
    link: 'https://cdn.soliqservis.uz/service/“SOLIQ-SERVIS”AKSIYADORLIK JAMIYATINI BOSHQARISH SIYOSATI/f3629a67-fdc0-45eb-a8c6-39c2cfc01a34.pdf',
    fileName: 'ijroiya-organi-nizomi.pdf',
  },
  {
    id: 9,
    label: `“Soliq-servis” aksiyadorlik jamiyati korporativ kotibi to‘g‘risida`,
    icon: 'pi pi-briefcase',
    link: 'https://cdn.soliqservis.uz/service/“SOLIQ-SERVIS” aksiyadorlik jamiyati korporativ kotibi to‘g‘risida/9d2417f6-98a3-408e-95e8-e263d5b296ca.pdf',
    fileName: 'ijroiya-organi-nizomi.pdf',
  },
  {
    id: 10,
    label: `“Soliq-servis” aksiyadorlik jamiyatining boshqaruv organlari hisobotlariga doir talablar to‘g‘risidagi`,
    icon: 'pi pi-briefcase',
    link: 'https://cdn.soliqservis.uz/service/“SOLIQ-SERVIS” AKSIYADORLIK JAMIYATINING BOShQARUV ORGANLARI HISOBOTLARIGA DOIR TALABLAR TO‘G‘RISIDAGI/d5ea2716-1aee-41af-82b6-d38fdb9a4c0f.pdf',
    fileName: 'ijroiya-organi-nizomi.pdf',
  },
  {
    id: 11,
    label: `"Soliq-servis" aksiyadorlik jamiyati qoidabuzarliklar haqida xabardor qilish siyosati`,
    icon: 'pi pi-briefcase',
    link: 'https://cdn.soliqservis.uz/service/“SOLIQ-SERVIS” AKSIYADORLIK JAMIYATINING QOIDABUZARLIKLAR HAQIDA XABARDOR QILISH SIYOSATI/26da4966-f6b2-4e19-805a-2d35c7268993.pdf',
    fileName: 'ijroiya-organi-nizomi.pdf',
  },
  {
    id: 12,
    label: `"Soliq-servis" aksiyadorlik jamiyati manfaatlar`,
    icon: 'pi pi-briefcase',
    link: 'https://cdn.soliqservis.uz/service/“SOLIQ-SERVIS” AKSIYADORLIK JAMIYATI MANFAATLAR/3fa1fcbe-448d-45c5-918f-7b895f8ca6f1.pdf',
    fileName: 'ijroiya-organi-nizomi.pdf',
  },
  {
    id: 13,
    label: `“Soliq-servis” aksiyadorlik jamiyati axborot siyosati to‘g‘risidagi nizom`,
    icon: 'pi pi-briefcase',
    link: 'https://cdn.soliqservis.uz/service/“SOLIQ-SERVIS”AKSIYADORLIK JAMIYATINING AXBOROT SIYOSATI TO‘G‘RISIDAGI NIZOMI.pdf/2bce2c32-f0f2-445b-a065-c94b6c277d05.pdf',
    fileName: 'ijroiya-organi-nizomi.pdf',
  },
];

export interface DecisionGroup {
  id: number;
  date: string;
  rows: { num: string; decisionText: string; votes: string }[];
}

/** Aksiyadorlarning umumiy yig'ilishida qabul qilingan qarorlar */
export const ADOPTED_DECISIONS: DecisionGroup[] = [
  {
    id: 1,
    date: `"Soliq-servis" AJ yagona aksiyadorining 2026-yil 3-iyunda qabul qilingan qarori va ovoz berish natijalari:`,
    rows: [
      {
        num: '1.',
        decisionText: `1.1. Jamiyatning yangi tahrirdagi tashkiliy tuzilmasi ilovaga muvofiq tasdiqlansin hamda Jamiyat xodimlarining umumiy soni 2 018 nafar etib belgilansin.
1.2. Jamiyat Yagona aksiyadorining 2026-yil 24-martdagi 4-son qaroriga ilova o'z kuchini yo'qotgan deb hisoblansin.`,
        votes: `4 000 000 dona ovoz (100 foiz)`,
      },
    ],
  },
  {
    id: 2,
    date: `"Soliq-servis" AJ yagona aksiyadorining 2026-yil 24-martda qabul qilingan qarori va ovoz berish natijalari:`,
    rows: [
      {
        num: '1.',
        decisionText: `1.1. Jamiyatning yangi tahrirdagi tashkiliy tuzilmasi ilovaga muvofiq tasdiqlansin hamda Jamiyat xodimlarining umumiy soni 210 nafar etib belgilansin.
1.2. Jamiyati Yagona aksiyadorining 2026-yil 10-martdagi 3-son qaroriga ilova o'z kuchini yo'qotgan deb hisoblansin.`,
        votes: `4 000 000 dona ovoz (100 foiz)`,
      },
    ],
  },
  {
    id: 3,
    date: `"Soliq-servis" AJ yagona aksiyadorining 2026-yil 10-martda qabul qilingan qarori va ovoz berish natijalari:`,
    rows: [
      {
        num: '1.',
        decisionText: `1.1. "Soliq-servis" AJ Jamiyatning yangi tahrirdagi tashkiliy tuzilmasi ilovaga muvofiq tasdiqlansin hamda Jamiyat xodimlarining umumiy soni 182 nafar etib belgilansin.
1.2. "Soliq-servis" AJ ijroiya organi (X.Bazarov) – ikki haftalik muddatda Soliq qo'mitasi Hay'ati majlisining 2025-yil 1-avgustdagi 8-"S"-sonli qaroriga 2a-ilovani o'z kuchini yo'qotgan deb topish bo'yicha taklifni belgilangan tartibda Soliq qo'mitasiga kiritsin.`,
        votes: `4 000 000 dona ovoz (100 foiz)`,
      },
    ],
  },
];
