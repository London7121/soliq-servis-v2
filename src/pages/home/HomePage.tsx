import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowRight, BarChart3, FileSignature, LogIn } from 'lucide-react';
import { SegmentsPanel } from '@/components/segments/SegmentsPanel';
import { ServicesGrid } from '@/components/services/ServicesGrid';
import { SectionTitle } from '@/components/ui/PageHero';
import { LINKS } from '@/data/home';
import { NewsCarousel } from './components/NewsCarousel';
import { StatsPanel } from './components/StatsPanel';
import { PartnersMarquee } from './components/PartnersMarquee';

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <>
      {/* ── Segmentlar ── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/80 to-transparent pt-10 pb-6 dark:from-brand-950/40">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[60rem] -translate-x-1/2 rounded-full bg-brand-400/15 blur-3xl" />
        <div className="container-page relative">
          <SegmentsPanel />
        </div>
      </section>

      {/* ── Xizmatlar + tezkor kartochkalar ── */}
      <section className="container-page mt-10">
        <SectionTitle
          title={t('FOOTER.LINKS.SERVICES')}
          action={
            <Link
              to="/all-services"
              className="group inline-flex items-center gap-2 rounded-xl px-4 py-2 font-semibold text-brand-600 transition hover:bg-brand-50 dark:text-brand-400 dark:hover:bg-white/5"
            >
              {t('FOOTER.LINKS.SERVICES_ALL')}
              <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </Link>
          }
        />

        <div className="grid gap-5 xl:grid-cols-[1fr_300px]">
          <ServicesGrid />

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
            {/* QR → taplink */}
            <a
              href={LINKS.taplink}
              target="_blank"
              rel="noopener noreferrer"
              className="card card-hover flex flex-col items-center gap-4 p-6 text-center"
            >
              <p className="text-sm font-semibold text-ink/85">{t('QR_PAGE.DESCRIPTION')}</p>
              <img src={LINKS.taplinkQrImage} alt="QR" className="size-36 rounded-xl bg-white p-2 ring-1 ring-line" />
            </a>

            {/* Elektron hisobvaraq-faktura */}
            <div className="relative flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 p-6 text-white shadow-[var(--shadow-card-hover)]">
              <div className="pointer-events-none absolute -top-10 -right-10 size-40 rounded-full bg-white/10 blur-2xl" />
              <h2 className="relative mb-4 font-display text-lg leading-snug font-bold">{t('EHF.TITLE')}</h2>
              <div className="relative mb-6 flex items-center gap-2.5 rounded-xl bg-white/10 px-3 py-2.5 text-sm">
                <FileSignature className="size-5 shrink-0" />
                {t('EHF.SYSTEM')}
              </div>
              <a
                href={LINKS.facturaLogin}
                target="_blank"
                rel="noopener noreferrer"
                className="relative mt-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-brand-700 transition hover:bg-brand-50"
              >
                <LogIn className="size-4" />
                {t('EHF.LOGIN')}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Yangiliklar + ko'rsatkichlar ── */}
      <section className="container-page mt-20 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <SectionTitle
            title={t('HOME.NEWS')}
            className="!mb-5"
            action={
              <Link
                to="/news"
                className="group inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
              >
                {t('HOME.ALL_NEWS')}
                <ArrowRight className="size-4 transition group-hover:translate-x-1" />
              </Link>
            }
          />
          <NewsCarousel />
        </div>
        <div>
          <div className="mb-5 flex h-[42px] items-center gap-2.5">
            <BarChart3 className="size-6 text-brand-600 dark:text-brand-400" />
            <h2 className="text-2xl font-extrabold text-ink md:text-3xl">{t('HOME.Performance_Indicators')}</h2>
          </div>
          <StatsPanel />
        </div>
      </section>

      <PartnersMarquee />
    </>
  );
}
