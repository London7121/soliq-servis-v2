/**
 * Bosh sahifa ma'lumotlari. Har oy statistika shu yerda yangilanadi.
 */

export type StatIcon = 'users' | 'services' | 'calls';

export interface HomeStat {
  /** Tarjima kaliti */
  label: string;
  /** Yillik ko'rsatkich */
  value: number;
  /** Yillik davr (tarjima kaliti) */
  yearPeriod: string;
  /** Oylik ko'rsatkich */
  monthly: number;
  /** Oylik davr (tarjima kaliti) */
  monthlyPeriod: string;
  icon: StatIcon;
  /**
   * true — ikkala qiymat ham jamlanma (masalan, foydalanuvchilar soni), shuning uchun
   * o'sish foizi ko'rsatiladi: (monthly − value) / value. Yillik va oylik hajmlar uchun qo'ymang.
   */
  growth?: boolean;
}

export const HOME_STATS: HomeStat[] = [
  {
    label: 'HOME.STATS.E_INVOICE_USERS',
    value: 804071,
    yearPeriod: 'HOME.STATS.year_period1',
    monthly: 894343,
    monthlyPeriod: 'HOME.STATS.month_period_oct',
    icon: 'users',
    growth: true,
  },
  {
    label: 'HOME.STATS.REGIONAL_SERVICES',
    value: 589806,
    yearPeriod: 'HOME.STATS.year_period',
    monthly: 61032,
    monthlyPeriod: 'HOME.STATS.month_period_oct',
    icon: 'services',
  },
  {
    label: 'HOME.STATS.CALLS_TOTAL',
    value: 946760,
    yearPeriod: 'HOME.STATS.year_period',
    monthly: 64119,
    monthlyPeriod: 'HOME.STATS.month_period_oct',
    icon: 'calls',
  },
];

export interface HomeService {
  /** Tarjima kaliti */
  title: string;
  description: string;
  /** Rasm yo'li yoki 'headphones' (lucide ikonka) */
  icon: string;
  route: string;
}

/** "Xizmatlar" bloki — bosh sahifa va /all-services */
export const HOME_SERVICES: HomeService[] = [
  {
    title: 'HOME.PROD.HELP',
    description: 'Soliq masalalari bo‘yicha maslahat, yordam va buxgalteriya xizmatlari',
    icon: '/assets/icons/services-icons/Simplification.svg',
    route: '/services/help-taxpayers',
  },
  {
    title: 'HOME.PROD.ESF',
    description: 'Hisobotlarni onlayn topshirish va nazorat qilish',
    icon: '/assets/icons/services-icons/Simplification(1).svg',
    route: '/services/esf',
  },
  {
    title: 'HOME.PROD.VCASH',
    description: 'Qarzdorlikni tekshirish va to‘lovlarni amalga oshirish',
    icon: '/assets/icons/services-icons/Simplification(4).svg',
    route: '/services/virtual-cashbox',
  },
  {
    title: 'HOME.PROD.CALL-CENTER',
    description: 'Call-markaz',
    icon: 'headphones',
    route: '/services/call-center',
  },
  {
    title: 'HOME.PROD.APP',
    description: 'Mavjud imtiyozlar va preferensiyalar haqida ma’lumot',
    icon: '/assets/icons/services-icons/Simplification(5).svg',
    route: '/services/soliq-app',
  },
  {
    title: 'HOME.PROD.TAXFREE',
    description: 'Soliq summasini avtomatik hisoblash',
    icon: '/assets/icons/services-icons/Simplification(3).svg',
    route: '/en',
  },
  {
    title: 'HOME.PROD.SURVEYING',
    description: 'Soliqlarni xavfsiz va tezkor to‘lash',
    icon: '/assets/icons/services-icons/Simplification(6).svg',
    route: '/services/surveying',
  },
  {
    title: 'HOME.PROD.RESIDENCY',
    description: 'Eng ko‘p beriladigan savollarga javoblar',
    icon: '/assets/icons/services-icons/Simplification(7).svg',
    route: '/services/residency-certificate',
  },
];

export const LINKS = {
  /** Elektron hisobvaraq-faktura tizimiga kirish */
  facturaLogin: 'https://new.soliqservis.uz/factura/login',
  /** Taplink — ijtimoiy tarmoqlar va hududiy manzillar */
  taplink: 'https://soliqservis.taplink.ws/?from=qr',
  taplinkQrImage: 'https://cdn.soliqservis.uz/service/qr-code/abfbbfaf-f109-4288-af1a-3ffa8dd429dd.png',
  /** my.soliq.uz — shaxsiy kabinet xizmatlari */
  myServices: 'https://my3.soliq.uz/with-sidebar/services',
};
