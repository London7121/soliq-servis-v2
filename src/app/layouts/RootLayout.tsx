import { Suspense } from 'react';
import { Outlet } from 'react-router';
import { SeoManager } from '@/components/system/SeoManager';
import { ScrollManager } from '@/components/system/ScrollManager';
import { TopProgressBar } from '@/components/system/TopProgressBar';
import { PageLoader } from '@/components/ui/FullScreenLoader';

/** Barcha sahifalar uchun umumiy: SEO teglari, scroll, yuklanish chizig'i */
export function RootLayout() {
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
