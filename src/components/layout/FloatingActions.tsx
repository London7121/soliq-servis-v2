import { useEffect, useState } from 'react';
import { ArrowUp, QrCode } from 'lucide-react';
import { PageQrDialog } from '@/components/qr/PageQrDialog';
import { TelegramIcon } from '@/components/ui/SocialLinks';
import { useTranslation } from 'react-i18next';

/**
 * O'ng pastki burchakdagi tugmalar: QR, "tepaga qaytish" (atrofida o'qish progressi halqasi) va Telegram chat.
 * Shu yerning o'zida sahifa tepasidagi tilla progress chizig'i ham chiziladi (--scroll: 0…1).
 */
export function FloatingActions() {
  const { t } = useTranslation();
  const [showTop, setShowTop] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      setShowTop(window.scrollY > 300);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        document.documentElement.style.setProperty('--scroll', progress.toFixed(4));
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      {/* O'qish progressi — sahifa tepasida */}
      <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px]">
        <div className="scroll-progress h-full bg-gradient-to-r from-tilla-500 via-tilla-300 to-firuza-400 shadow-[0_0_10px_rgb(236_196_104/0.7)]" />
      </div>
      <div className="fixed right-5 bottom-5 z-40 flex flex-col items-center gap-3">
        {/* Joriy sahifaning QR-vizitkasi (chop etish / PNG) */}
        <button
          type="button"
          onClick={() => setQrOpen(true)}
          aria-label={t('QR.TITLE')}
          title={t('QR.TITLE')}
          className="group relative grid size-11 place-items-center rounded-xl glass-light text-ink hover:text-brand-700 dark:hover:text-tilla-200"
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
          className={`relative grid size-11 place-items-center rounded-xl glass-light text-ink duration-300 hover:text-brand-700 dark:hover:text-tilla-200 ${
            showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
          }`}
        >
          {/* progress halqasi: tugma chegarasi bo'ylab tilla chiziq to'ladi */}
          <svg aria-hidden className="pointer-events-none absolute -inset-px size-[calc(100%+2px)] overflow-visible" viewBox="0 0 46 46">
            <rect
              x="1"
              y="1"
              width="44"
              height="44"
              rx="12"
              pathLength={100}
              fill="none"
              className="stroke-tilla-400"
              strokeWidth="2"
              strokeLinecap="round"
              style={{
                strokeDasharray: 100,
                strokeDashoffset: 'calc(100 - var(--scroll, 0) * 100)',
              }}
            />
          </svg>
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
    </>
  );
}
