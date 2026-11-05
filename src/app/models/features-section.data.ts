import { FeatureCard } from './feature-card.model';

export const FEATURE_CARDS: FeatureCard[] = [
  {
    title: 'Biznes turlari',
    description:
      'Har xil biznes turlari uchun moslashtirilgan yechimlar va sozlamalar',
    linkText: 'Batafsil',
    route: '/business-section',
    borderColor: '#7C69F2',
    accentColor: '#6E5AE6',
    cornerColor: 'rgba(124, 105, 242, 0.18)',
    icon: 'store',
  },
  {
    title: 'Yuklab olish',
    description:
      'Windowsni barcha versiyalari uchun dasturni yuklab oling va boshlang',
    linkText: 'Batafsil',
    route: '/download-section',
    borderColor: '#37C8FF',
    accentColor: '#22C7F2',
    cornerColor: 'rgba(55, 200, 255, 0.18)',
    icon: 'download',
  },
  {
    title: 'Yo‘riqnoma',
    description:
      'Tizimdan to‘liq foydalanish uchun batafsil PDF va video qo‘llanma',
    linkText: 'Batafsil',
    route: '/guide-section',
    borderColor: '#FF7AC6',
    accentColor: '#FF67B7',
    cornerColor: 'rgba(255, 122, 198, 0.18)',
    icon: 'book',
  },
  {
    title: 'Boshqaruv paneli',
    description:
      'Biznesingizni real vaqtda kuzatish va boshqarish uchun zamonaviy panel',
    linkText: 'Batafsil',
    route: '/dashboard-section',
    borderColor: '#20D17B',
    accentColor: '#09C56B',
    cornerColor: 'rgba(32, 209, 123, 0.18)',
    icon: 'grid',
  },
  {
    title: 'Narxlar',
    description: 'Har xil biznes hajmi uchun qulay narxlar va to‘lov rejalari',
    linkText: 'Batafsil',
    route: '/pricing-section',
    borderColor: '#4C79FF',
    accentColor: '#4B6FFF',
    cornerColor: 'rgba(76, 121, 255, 0.18)',
    icon: 'dollar',
  },
  {
    title: 'Sertifikat',
    description:
      'Xalqaro standartlarga mos keluvchi sertifikatlar va litsenziyalar',
    linkText: 'Batafsil',
    route: '/certificate-section',
    borderColor: '#A855F7',
    accentColor: '#9747FF',
    cornerColor: 'rgba(168, 85, 247, 0.18)',
    icon: 'badge',
  },
];
