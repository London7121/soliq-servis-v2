import { useTranslation } from 'react-i18next';
import { ArrowUp, CheckCircle2 } from 'lucide-react';
import { LINKS } from '@/data/home';

export default function QrPage() {
  const { t } = useTranslation();
  const features = ['QR_PAGE.FEATURES.FAST_INFO', 'QR_PAGE.FEATURES.OFFICIAL', 'QR_PAGE.FEATURES.SECURE'];

  return (
    <section className="container-page grid min-h-[70vh] place-items-center py-14">
      <div className="card grid w-full max-w-4xl animate-fade-up items-center gap-10 overflow-hidden p-8 md:grid-cols-[auto_1fr] md:p-12">
        <a href={LINKS.taplink} target="_blank" rel="noopener noreferrer" className="group mx-auto flex flex-col items-center gap-3">
          <span className="rounded-3xl bg-gradient-to-br from-brand-500 to-sky-400 p-1.5 shadow-[var(--shadow-card-hover)] transition group-hover:scale-[1.03]">
            <img src={LINKS.taplinkQrImage} alt="QR code" className="size-60 rounded-[20px] bg-white p-3" />
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1 text-sm font-medium text-muted">
            <ArrowUp className="size-4" />
            {t('QR_PAGE.CLICK')}
          </span>
        </a>

        <div>
          <h1 className="mb-3 text-3xl font-extrabold">{t('QR_PAGE.TITLE')}</h1>
          <p className="mb-6 text-lg text-muted">{t('QR_PAGE.DESCRIPTION')}</p>
          <ul className="space-y-3">
            {features.map((key) => (
              <li key={key} className="flex items-center gap-3 font-medium">
                <CheckCircle2 className="size-5 text-emerald-500" />
                {t(key)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
