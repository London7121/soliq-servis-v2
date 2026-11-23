import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { SeoManager } from '@/components/system/SeoManager';
import { ScrollManager } from '@/components/system/ScrollManager';
import { TopProgressBar } from '@/components/system/TopProgressBar';
import { PageLoader } from '@/components/ui/FullScreenLoader';
import { stopSpeaking } from '@/lib/speech';

/** Barcha sahifalar uchun umumiy: SEO teglari, scroll, yuklanish chizig'i */
export function RootLayout() {
  // Sahifa almashsa ovozli o'qish to'xtaydi
  const { pathname } = useLocation();
  useEffect(() => stopSpeaking(), [pathname]);

  return (
    <>
      <TopProgressBar />
      <SeoManager />
      <ScrollManager />
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </>
  );
}
