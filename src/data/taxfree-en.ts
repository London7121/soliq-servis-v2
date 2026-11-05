/**
 * Inglizcha Tax-Free sayti (/en) matnlari va ma'lumotlari.
 */

export const STORE_LINKS = {
  android: 'https://play.google.com/store/apps/details?id=uz.soliq.mobile',
  ios: 'https://apps.apple.com/uz/app/soliq/id1518038410',
  taplink: 'https://taplink.cc/taxfreeuzbekistan?from=qr',
};

/** Qurilmaga mos do'kon havolasi (Android → Google Play, qolganlari → App Store) */
export function storeLinkForDevice(): string {
  const ua = navigator.userAgent || '';
  return /android/i.test(ua) ? STORE_LINKS.android : STORE_LINKS.ios;
}

export const EN_ADVANTAGES = [
  {
    title: 'Tax Free Refund Procedure',
    desc: 'Step-by-step guide explaining how international travelers can claim a Tax Free refund when leaving Uzbekistan.',
    icon: '/assets/icons/taxfree/step14.svg',
    color: '#00DDFF',
    to: '/en/taxfree-steps',
  },
  {
    title: 'Locations',
    desc: 'Find Tax Free service points at international airports across Uzbekistan.',
    icon: '/assets/icons/taxfree/location12.svg',
    color: '#E50000',
    to: '/en/taxfree-locations',
  },
  {
    title: 'Tax Refund Calculator',
    desc: 'Estimate the amount of Tax Free refund for your eligible purchases quickly and easily.',
    icon: '/assets/icons/taxfree/calcul12.svg',
    color: '#00E56F',
    to: '/en/refund-calculator',
  },
  {
    title: 'News',
    desc: 'Latest updates and announcements about the Tax Free system and related services.',
    icon: '/assets/icons/taxfree/news11.svg',
    color: '#006BE5',
    to: '/en/taxfree-news',
  },
];

/** Qisqa 4 qadam (bosh sahifa va "How it Works") */
export const EN_PROCESS = [
  { step: '01', title: 'Go Shopping', desc: 'Purchase items like clothing, electronics, or souvenirs.', note: 'Note: Food products are excluded' },
  { step: '02', title: 'Get QR Receipt', desc: 'Ask the cashier for a receipt.', note: 'It must include a special QR code for the Tax system.' },
  { step: '03', title: 'Scan in Soliq App', desc: 'Open the Soliq mobile app and scan the QR code in Tax Free section.', note: 'Instant registration.' },
  {
    step: '04',
    title: 'Claim Refund',
    desc: 'At the airport before departure, visit the Tax Free counter. Receive cash or request card payment.',
    note: 'Departure points: All international airports',
  },
];

/** Batafsil 6 qadam (faqat /en/taxfree-steps sahifasida) */
export const EN_DETAILED_STEPS = [
  {
    title: 'Step 1. Make a Purchase at a Participating Store',
    description: 'Purchase goods at a retail store participating in the Tax Free program. These stores are usually marked with a Tax Free sign.',
  },
  {
    title: 'Step 2. Receive a Receipt with a QR Code',
    description:
      'After completing the purchase, the cashier will issue a receipt containing a QR code. This receipt confirms that your purchase is eligible for a Tax Free refund.',
  },
  {
    title: 'Step 3. Scan the QR Code in the Mobile Application',
    description:
      'Download the official Tax Free Uzbekistan mobile application and scan the QR code on your receipt. The purchase details will automatically appear in the application.',
  },
  {
    title: 'Step 4. Arrive at the Airport Before Departure',
    description: 'Before leaving Uzbekistan, go to the Tax Free service desk located at the international airport.',
  },
  {
    title: 'Step 5. Verification at the Tax Free Desk',
    description: 'Present your passport and boarding pass to the Tax Free operator. The operator will verify your receipts registered in the system.',
  },
  {
    title: 'Step 6. Receive Your Refund',
    description:
      'After verification, the refundable Tax Free amount will be processed and paid using the available refund methods such as cash at the airport or transfer to a bank card.',
  },
];

export const EN_NOTES = [
  'Tax Free applies to most goods purchased in Uzbekistan, except food products.',
  'Goods should be in original package and not used.',
  'The QR code receipt must be scanned in the mobile application within 10 days after purchase.',
];
