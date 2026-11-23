import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { Girih } from '@/components/ui/Ornament';

/** Kuchsiz qurilmalarda (2 yadro yoki 2 GB xotiradan kam) parda ko'rsatilmaydi */
const weakDevice = () => {
  const nav = navigator as Navigator & { deviceMemory?: number };
  return (nav.hardwareConcurrency ?? 8) <= 2 || (nav.deviceMemory ?? 8) <= 2;
};

/**
 * Sahifa almashganda girih "pardasi": header ostidagi maydonni bir lahzaga yopadi va
 * tilla qirrasi bilan chapdan o'ngga yig'ilib, yangi sahifani ochadi (~0.6 s).
 * Birinchi yuklanishda, faqat #hash yoki ?query o'zgarganda ishlamaydi.
 * "Animatsiyalarni o'chirish" va prefers-reduced-motion'da CSS orqali o'chiriladi (index.css).
 */
export function PageCurtain() {
  const { pathname } = useLocation();
  const previous = useRef(pathname);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    if (!weakDevice()) setRun((n) => n + 1);
  }, [pathname]);

  if (!run) return null;
  return (
    <div key={run} aria-hidden className="page-curtain" onAnimationEnd={(e) => e.target === e.currentTarget && setRun(0)}>
      <Girih className="text-white/[0.08]" fade="none" size={80} glow={0} />
      <span className="page-curtain__edge" />
    </div>
  );
}
