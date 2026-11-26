import { useEffect } from 'react';

/**
 * "Suyuq shisha" uchun SVG filtrlar (bir marta, MainLayout'da).
 * `.glass` / `.glass-light` / `.glass-bar` (index.css) ortidagi narsa shu filtr orqali biroz to'lqinlanib
 * egiladi — suv yoki qalin shisha ortidan qaragandek. Bu faqat Chromium (Chrome, Edge, Yandex, Opera) da ishlaydi —
 * boshqa brauzerlarda oddiy blur qoladi, shuning uchun `html.glass-refract` sinfi faqat Chromium'da qo'yiladi.
 */
export function LiquidGlassFilters() {
  useEffect(() => {
    const nav = navigator as Navigator & { userAgentData?: { brands?: { brand: string }[] } };
    const chromium = nav.userAgentData?.brands?.some((b) => b.brand === 'Chromium') ?? false;
    if (!chromium) return;
    document.documentElement.classList.add('glass-refract');
    return () => document.documentElement.classList.remove('glass-refract');
  }, []);

  return (
    <svg aria-hidden width="0" height="0" style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}>
      <defs>
        {/* Tugma va kartochkalar: sezilarli, lekin matnni buzmaydigan to'lqin */}
        <filter id="liquid-glass" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.011 0.016" numOctaves="2" seed="11" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="2.5" result="soft" />
          <feDisplacementMap in="SourceGraphic" in2="soft" scale="34" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        {/* Keng panellar (header): yumshoqroq */}
        <filter id="liquid-glass-soft" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.02" numOctaves="1" seed="4" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="3" result="soft" />
          <feDisplacementMap in="SourceGraphic" in2="soft" scale="22" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}
