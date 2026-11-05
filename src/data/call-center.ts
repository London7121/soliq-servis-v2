/**
 * Call-markaz sahifasi ma'lumotlari (/services/call-center).
 * Statistika har oy yangilanadi: CALL_CENTER_FILES.
 */
export interface CallMenuItem {
  key: number;
  title: {
    uz: string;
    ru: string;
  };
  description: {
    uz: string;
    ru: string;
  };
  icon: 'briefcase' | 'book' | 'mobile' | 'cog' | 'shield' | 'qrcode' | 'percent';
}

export const CALL_CENTER_INFO = {
  title: {
    uz: 'Soliq qo‘mitasi Call-markazi',
    ru: 'Call-центр Налогового комитета',
  },
  workingHours: '8:00 – 22:00',
  description: {
    uz: 'Soliq to‘lovchilarga bepul axborot xizmatlarini ko‘rsatadi.',
    ru: 'Предоставляет налогоплательщикам бесплатные информационные услуги.',
  },
  shortNumber: '1198',
  phone: '71-202-32-82',
  company: 'Soliq-servis AJ',
  staff: {
    total: 46,
    manager: 1,
    deputy: 1,
    specialists: 44,
  },
};

export const IVR_GREETING = {
  uz: 'Assalomu alaykum! Siz Soliq qo‘mitasining Call-markaziga qo‘ng‘iroq qildingiz.',
  ru: 'Здравствуйте! Вы позвонили в Call-центр Налогового комитета.',
};

export const IVR_LANGUAGE_OPTIONS = [
  { key: 1, label: { uz: 'O‘zbek tili', ru: 'Узбекский язык' } },
  { key: 2, label: { uz: 'Rus tili', ru: 'Русский язык' } },
];

export const IVR_MENU: CallMenuItem[] = [
  {
    key: 1,
    title: {
      uz: '1 - Soliq ma’murchiligi',
      ru: '1 - Налоговое администрирование',
    },
    description: {
      uz: '1 - Soliq ma’murchiligiga oid savollarga javob olish',
      ru: '1 - Ответы на вопросы по налоговому администрированию',
    },
    icon: 'briefcase',
  },
  {
    key: 2,
    title: {
      uz: '2 - Soliq qonunchiligi',
      ru: '2 - Налоговое законодательство',
    },
    description: {
      uz: '2 - Soliq qonunchiligiga oid savollarga javob olish',
      ru: '2 - Ответы на вопросы по налоговому законодательству',
    },
    icon: 'book',
  },
  {
    key: 3,
    title: {
      uz: '3 - Mobil ilova / Keshbek',
      ru: '3 - Мобильное приложение / Кешбэк',
    },
    description: {
      uz: '3 - Soliq mobil ilovasi yoki xaridlar uchun keshbek bo‘yicha savollar',
      ru: '3 - Вопросы по мобильному приложению или кешбэку',
    },
    icon: 'mobile',
  },
  {
    key: 4,
    title: {
      uz: '4 - Texnik savollar',
      ru: '4 - Технические вопросы',
    },
    description: {
      uz: '4 - Soliq tizimiga oid texnik savollar',
      ru: '4 - Технические вопросы по налоговой системе',
    },
    icon: 'cog',
  },
  {
    key: 5,
    title: {
      uz: '5 - Ishonch telefoni',
      ru: '5 - Телефон доверия',
    },
    description: {
      uz: '5 - Soliq qo‘mitasining ishonch telefoni bilan bog‘lanish',
      ru: '5 - Связь с телефоном доверия Налогового комитета',
    },
    icon: 'shield',
  },
  {
    key: 6,
    title: {
      uz: '6 - Raqamli markirovka',
      ru: '6 - Цифровая маркировка',
    },
    description: {
      uz: '6 - Raqamli markirovkalash bilan bog‘liq savollar',
      ru: '6 - Вопросы по цифровой маркировке',
    },
    icon: 'qrcode',
  },
  {
    key: 7,
    title: {
      uz: '7 - Soliq imtiyozlari',
      ru: '7 - Налоговые льготы',
    },
    description: {
      uz: '7 - Soliq imtiyozlariga oid savollarga javob olish',
      ru: '7 - Ответы на вопросы по налоговым льготам',
    },
    icon: 'percent',
  },
];

/** Sahifadagi fayllar: infografika (sahifada ko'rsatiladi) va statistika (yangi oynada) */
export const CALL_CENTER_FILES = {
  infographic: '/assets/pdf/infografika-sentabr-2026.pdf',
  stats: {
    uz: '/assets/pdf/callcenter-statistika-01-10-2026-uz.pdf',
    ru: '/assets/pdf/callcenter-statistika-01-10-2026-ru.pdf',
  },
  statsLabel: {
    uz: 'Call-markaz 01.10.2026 holatiga ko‘ra statistika',
    ru: 'Статистика call-центра по состоянию на 01.10.2026',
  },
};
