import {
  BadgePercent,
  Briefcase,
  Building2,
  Calculator,
  FileSignature,
  Headphones,
  MountainSnow,
  Plane,
  ReceiptText,
  Rocket,
  ShieldCheck,
  Store,
  User,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import { LINKS } from './home';

/**
 * "Menga nima kerak?" yo'riqchisi (bosh sahifa).
 * 1-savol — kim; 2-savol — maqsad; natija — tavsiya etilgan qadamlar.
 * Barcha havolalar saytning mavjud sahifalariga yoki allaqachon ishlatilayotgan tashqi manzillarga olib boradi.
 * `label`/`title`/`desc` — tarjima kalitlari.
 */
export interface GuideStep {
  title: string;
  desc?: string;
  href: string;
  external?: boolean;
}

export interface GuideGoal {
  key: string;
  label: string;
  Icon: LucideIcon;
  steps: GuideStep[];
}

export interface GuideAudience {
  key: string;
  label: string;
  Icon: LucideIcon;
  goals: GuideGoal[];
}

const S = {
  callCenter: {
    title: 'HOME.PROD.CALL-CENTER',
    desc: 'GUIDE.STEP.CALL_CENTER',
    href: '/services/call-center',
  },
  help: {
    title: 'HOME.PROD.HELP',
    desc: 'GUIDE.STEP.HELP',
    href: '/services/help-taxpayers',
  },
  tariffs: {
    title: 'GUIDE.STEP.TARIFFS_T',
    desc: 'GUIDE.STEP.TARIFFS',
    href: '/services/help-taxpayers#tariflar',
  },
  esf: {
    title: 'HOME.PROD.ESF',
    desc: 'GUIDE.STEP.ESF',
    href: '/services/esf',
  },
  cashbox: {
    title: 'HOME.PROD.VCASH',
    desc: 'GUIDE.STEP.CASHBOX',
    href: '/services/virtual-cashbox',
  },
  cashboxPrice: {
    title: 'GUIDE.STEP.CASHBOX_PRICE_T',
    desc: 'GUIDE.STEP.CASHBOX_PRICE',
    href: '/services/virtual-cashbox/pricing-section',
  },
  app: {
    title: 'HOME.PROD.APP',
    desc: 'GUIDE.STEP.APP',
    href: '/services/soliq-app',
  },
  taxpay: {
    title: 'HOME.PROD.TAXPAY',
    desc: 'GUIDE.STEP.TAXPAY',
    href: '/services/taxpay',
  },
  residency: {
    title: 'HOME.PROD.RESIDENCY',
    desc: 'GUIDE.STEP.RESIDENCY',
    href: '/services/residency-certificate',
  },
  surveying: {
    title: 'HOME.PROD.SURVEYING',
    desc: 'GUIDE.STEP.SURVEYING',
    href: '/services/surveying',
  },
  catalog: {
    title: 'NAV.PRODANDSERVICES',
    desc: 'GUIDE.STEP.CATALOG',
    href: '/services/product-and-services',
  },
  regions: {
    title: 'NAV.REGION_DATA',
    desc: 'GUIDE.STEP.REGIONS',
    href: '/region-data',
  },
  myServices: {
    title: 'GUIDE.STEP.MY_T',
    desc: 'GUIDE.STEP.MY',
    href: LINKS.myServices,
    external: true,
  },
  individuals: {
    title: 'HOME.DD.ALL_PERSONAL',
    desc: 'GUIDE.STEP.SEGMENT',
    href: '/individuals',
  },
  entrepreneurs: {
    title: 'HOME.DD.ALL_IE',
    desc: 'GUIDE.STEP.SEGMENT',
    href: '/entrepreneurs',
  },
  legal: {
    title: 'HOME.DD.ALL_LEGAL',
    desc: 'GUIDE.STEP.SEGMENT',
    href: '/legal-entities',
  },
  taxFree: {
    title: 'HOME.PROD.TAXFREE',
    desc: 'GUIDE.STEP.TAXFREE',
    href: '/en',
  },
  refundCalc: {
    title: 'GUIDE.STEP.REFUND_CALC_T',
    desc: 'GUIDE.STEP.REFUND_CALC',
    href: '/en/refund-calculator',
  },
  airports: {
    title: 'GUIDE.STEP.AIRPORTS_T',
    desc: 'GUIDE.STEP.AIRPORTS',
    href: '/en/taxfree-locations',
  },
} satisfies Record<string, GuideStep>;

export const GUIDE: GuideAudience[] = [
  {
    key: 'individual',
    label: 'NAV.INDIVIDUALS',
    Icon: User,
    goals: [
      {
        key: 'pay',
        label: 'GUIDE.GOAL.PAY',
        Icon: Wallet,
        steps: [S.myServices, S.app, S.individuals],
      },
      {
        key: 'refund',
        label: 'GUIDE.GOAL.REFUND',
        Icon: BadgePercent,
        steps: [S.taxpay, S.app, S.individuals],
      },
      {
        key: 'residency',
        label: 'GUIDE.GOAL.RESIDENCY',
        Icon: ShieldCheck,
        steps: [S.residency, S.myServices],
      },
      {
        key: 'advice',
        label: 'GUIDE.GOAL.ADVICE',
        Icon: Headphones,
        steps: [S.callCenter, S.regions, S.help],
      },
    ],
  },
  {
    key: 'entrepreneur',
    label: 'NAV.ENTREPRENEURS',
    Icon: Briefcase,
    goals: [
      {
        key: 'start',
        label: 'GUIDE.GOAL.START',
        Icon: Rocket,
        steps: [S.entrepreneurs, S.help, S.callCenter],
      },
      {
        key: 'cashbox',
        label: 'GUIDE.GOAL.CASHBOX',
        Icon: Store,
        steps: [S.cashbox, S.cashboxPrice, S.callCenter],
      },
      {
        key: 'invoice',
        label: 'GUIDE.GOAL.INVOICE',
        Icon: FileSignature,
        steps: [S.esf, S.myServices],
      },
      {
        key: 'accounting',
        label: 'GUIDE.GOAL.ACCOUNTING',
        Icon: Calculator,
        steps: [S.help, S.tariffs, S.callCenter],
      },
    ],
  },
  {
    key: 'legal',
    label: 'NAV.LEGAL',
    Icon: Building2,
    goals: [
      {
        key: 'invoice',
        label: 'GUIDE.GOAL.INVOICE',
        Icon: FileSignature,
        steps: [S.esf, S.myServices],
      },
      {
        key: 'cashbox',
        label: 'GUIDE.GOAL.CASHBOX',
        Icon: Store,
        steps: [S.cashbox, S.cashboxPrice],
      },
      {
        key: 'accounting',
        label: 'GUIDE.GOAL.ACCOUNTING',
        Icon: Calculator,
        steps: [S.help, S.tariffs, S.catalog],
      },
      {
        key: 'residency',
        label: 'GUIDE.GOAL.RESIDENCY',
        Icon: ShieldCheck,
        steps: [S.residency, S.legal],
      },
      {
        key: 'surveying',
        label: 'GUIDE.GOAL.SURVEYING',
        Icon: MountainSnow,
        steps: [S.surveying, S.catalog],
      },
    ],
  },
  {
    key: 'tourist',
    label: 'GUIDE.WHO_TOURIST',
    Icon: Plane,
    goals: [
      {
        key: 'taxfree',
        label: 'GUIDE.GOAL.TAXFREE',
        Icon: ReceiptText,
        steps: [S.taxFree, S.refundCalc, S.airports],
      },
    ],
  },
];
