import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { TelegramIcon } from '@/components/ui/SocialLinks';

/** O'ng pastki burchakdagi tugmalar: Telegram chat va "tepaga qaytish" */
export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-center gap-3">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        className={`grid size-11 place-items-center rounded-full border border-line bg-surface text-ink shadow-lg transition duration-300 hover:-translate-y-0.5 hover:text-brand-600 ${
          showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp className="size-5" />
      </button>

      <a
        href="https://t.me/soliqservis"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Telegramga yozish"
        className="group relative grid size-14 place-items-center rounded-full bg-gradient-to-br from-sky-400 to-sky-600 text-white shadow-[0_10px_30px_-5px_rgba(14,165,233,0.6)] transition hover:scale-105"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-sky-400/40 [animation-duration:2.5s]" />
        <span className="absolute top-0.5 right-0.5 size-3 rounded-full border-2 border-white bg-red-500" />
        <TelegramIcon className="relative size-7" />
        <span className="pointer-events-none absolute right-full mr-3 rounded-lg bg-ink px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-page opacity-0 transition group-hover:opacity-100">
          Telegram chat
        </span>
      </a>
    </div>
  );
}
