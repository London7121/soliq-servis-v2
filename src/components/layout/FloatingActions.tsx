import { useEffect, useState } from 'react';
import { ArrowUp, QrCode } from 'lucide-react';
import { PageQrDialog } from '@/components/qr/PageQrDialog';
import { TelegramIcon } from '@/components/ui/SocialLinks';
import { useTranslation } from 'react-i18next';

/** O'ng pastki burchakdagi tugmalar: Telegram chat va "tepaga qaytish" */
export function FloatingActions() {
  const { t } = useTranslation();
  const [showTop, setShowTop] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-center gap-3">
      {/* Joriy sahifaning QR-vizitkasi (chop etish / PNG) */}
      <button
        type="button"
        onClick={() => setQrOpen(true)}
        aria-label={t('QR.TITLE')}
        title={t('QR.TITLE')}
        className="group relative grid size-11 place-items-center rounded-lg border border-line bg-surface text-ink shadow-[var(--shadow-card-hover)] transition hover:border-tilla-400 hover:text-brand-700"
      >
        <QrCode className="size-5" />
        <span className="pointer-events-none absolute right-full mr-3 translate-x-1 rounded-md bg-brand-950 px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap text-white opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100">
          {t('QR.TITLE')}
        </span>
      </button>
      <PageQrDialog open={qrOpen} onClose={() => setQrOpen(false)} />
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={t('UI.SCROLL_TOP')}
        className={`grid size-11 place-items-center rounded-lg border border-line bg-surface text-ink shadow-[var(--shadow-card-hover)] transition duration-300 hover:border-tilla-400 hover:text-brand-700 ${
          showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp className="size-5" />
      </button>

      <a
        href="https://t.me/soliqservis"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('UI.WRITE_TELEGRAM')}
        className="group relative grid size-14 place-items-center rounded-full bg-[#229ED9] text-white shadow-[0_12px_30px_-8px_rgba(34,158,217,0.7)] ring-4 ring-surface transition hover:-translate-y-0.5"
      >
        <TelegramIcon className="relative size-7" />
        <span className="pointer-events-none absolute right-full mr-3 translate-x-1 rounded-md bg-brand-950 px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap text-white opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100">
          Telegram chat
        </span>
      </a>
    </div>
  );
}
