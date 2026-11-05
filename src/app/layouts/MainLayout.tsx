import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Header } from '@/components/layout/header/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingActions } from '@/components/layout/FloatingActions';
import { PageLoader } from '@/components/ui/FullScreenLoader';
import { useLanguageStore } from '@/stores/language.store';

/** Asosiy sayt (uz/ru): header, kontent, footer, suzuvchi tugmalar */
export function MainLayout() {
  useMainSiteLanguage();

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <FloatingActions />
      <Footer />
    </div>
  );
}

/** EN — faqat Tax-Free sayti tili. Asosiy saytga qaytilganda EN'dan oldingi til tiklanadi */
function useMainSiteLanguage() {
  const { pathname } = useLocation();

  // Faqat sahifa almashganda tekshiramiz: EN tanlangan zahoti (hali /en ga o'tilmay turib)
  // tilni qaytarib yubormaslik uchun `lang` ga bog'lanmaymiz
  useEffect(() => {
    const { lang, setLang, langBeforeEn } = useLanguageStore.getState();
    if (lang === 'en') setLang(langBeforeEn());
  }, [pathname]);
}
