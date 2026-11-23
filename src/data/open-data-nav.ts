import {
  Building2,
  Coins,
  Crown,
  Database,
  FileStack,
  Landmark,
  Lightbulb,
  MapPinned,
  Network,
  Percent,
  Repeat2,
  ScrollText,
  ShieldCheck,
  ShoppingCart,
  Target,
  Users,
  UsersRound,
  Vote,
  type LucideIcon,
} from 'lucide-react';

/**
 * "Ochiq ma'lumotlar" bo'limlari — 4 ta mavzu guruhiga ajratilgan (kirish sahifasi, yon menyu, qidiruv).
 * Yangi bo'lim qo'shish: tegishli guruhga yozing va router.tsx ga sahifani qo'shing.
 * `label` — tarjima kaliti.
 */
export interface OpenDataItem {
  path: string;
  label: string;
  Icon: LucideIcon;
}

export interface OpenDataGroup {
  key: string;
  /** Rim raqami — arxiv jildlari uslubida */
  numeral: string;
  label: string;
  items: OpenDataItem[];
}

export const OPEN_DATA_GROUPS: OpenDataGroup[] = [
  {
    key: 'about',
    numeral: 'I',
    label: 'OPEN_DATA.GROUP_ABOUT',
    items: [
      { path: 'leadership', label: 'LEADERSHIP.TITLE', Icon: Crown },
      { path: 'hq', label: 'HQ.TITLE', Icon: Building2 },
      { path: 'regions', label: 'REGIONS.TITLE', Icon: MapPinned },
      { path: 'structure', label: 'STRUCTURE.TITLE', Icon: Network },
      { path: 'awards', label: 'AWARDS.TITLE', Icon: Target },
      { path: 'licenses', label: 'LICENSES.TITLE', Icon: ShieldCheck },
    ],
  },
  {
    key: 'governance',
    numeral: 'II',
    label: 'OPEN_DATA.GROUP_GOVERNANCE',
    items: [
      { path: 'company-charter', label: 'COMPANY_CHARTER.TITLE', Icon: ScrollText },
      { path: 'supervisory-board', label: 'SUPERVISORY_BOARD.TITLE', Icon: Landmark },
      { path: 'committee', label: 'COMMITTEE.TITLE', Icon: Users },
      { path: 'affiliated-persons', label: 'AFFILIATED_PERSONS.TITLE', Icon: UsersRound },
      { path: 'company-internal-docs', label: 'COMPANY_INTERNAL_DOCS.TITLE', Icon: FileStack },
    ],
  },
  {
    key: 'shares',
    numeral: 'III',
    label: 'OPEN_DATA.GROUP_SHARES',
    items: [
      { path: 'issuance-of-shares', label: 'ISSUANCE_OF_SHARES.TITLE', Icon: Coins },
      { path: 'dividend-amounts', label: 'DIVIDEND_AMOUNTS.TITLE', Icon: Percent },
      { path: 'purchase-of-shares', label: 'PURCHASE_OF_SHARES.TITLE', Icon: Repeat2 },
      { path: 'adopted-decisions', label: 'ADOPTED_DECISIONS.TITLE', Icon: Vote },
      { path: 'key-facts', label: 'KEY_FACTS.TITLE', Icon: Lightbulb },
    ],
  },
  {
    key: 'data',
    numeral: 'IV',
    label: 'OPEN_DATA.GROUP_DATA',
    items: [
      { path: 'purchases', label: 'purchases.TITLE', Icon: ShoppingCart },
      { path: 'datasets', label: 'OPEN_DATA.DATASETS', Icon: Database },
    ],
  },
];

/** Tekis ro'yxat — guruh ma'lumoti bilan (oldingi/keyingi bo'lim, qidiruv) */
export const OPEN_DATA_NAV = OPEN_DATA_GROUPS.flatMap((group) => group.items.map((item) => ({ ...item, group })));

export function findOpenDataItem(pathname: string) {
  const index = OPEN_DATA_NAV.findIndex((item) => pathname.endsWith(`/open-data/${item.path}`));
  return index === -1
    ? null
    : { item: OPEN_DATA_NAV[index]!, prev: OPEN_DATA_NAV[index - 1] ?? null, next: OPEN_DATA_NAV[index + 1] ?? null, index };
}
