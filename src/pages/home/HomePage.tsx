import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowRight, ArrowUpRight, FileSignature, LogIn, Phone, Send } from 'lucide-react';
import { SegmentsPanel } from '@/components/segments/SegmentsPanel';
import { ServicesGrid } from '@/components/services/ServicesGrid';
import { SectionTitle } from '@/components/ui/PageHero';
import { Eyebrow, Girih } from '@/components/ui/Ornament';
import { LINKS } from '@/data/home';
import { NewsCarousel } from './components/NewsCarousel';
import { StatsPanel } from './components/StatsPanel';
import { PartnersMarquee } from './components/PartnersMarquee';
import { HeroSky, useDayPhase } from '@/components/effects/HeroSky';
import { RecentStrip } from '@/components/recent/RecentStrip';
import { NewsStories } from './components/NewsStories';

const sectionLinkClass =
  'group inline-flex items-center gap-2 border-b border-tilla-400 pb-1 text-sm font-semibold text-brand-800 transition hover:border-brand-700 dark:text-brand-200 dark:hover:border-brand-300';

export default function HomePage() {
  const { t } = useTranslation();
  const { phase, time } = useDayPhase();

  return (
    <>
      {/* ── Hero + segmentlar ── */}
      <section>
        <div className="relative overflow-hidden bg-brand-950 text-white">
          {/* Tirik osmon: tong / kunduz / oqshom / tun (Toshkent vaqti) */}
          <HeroSky phase={phase} />
          <Girih className="text-white/[0.06]" fade="right" size={96} spotlight />

          <div className="container-page relative grid gap-12 pt-6 pb-36 md:pt-8 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:pb-40">
            <div className="min-w-0 animate-fade-up">
              {/* So'nggi yangiliklar — story ko'rinishida */}
              <NewsStories tone="dark" className="mb-7" />
              <Eyebrow tone="light" className="mb-6">
                {t(`HOME.GREETING.${phase.toUpperCase()}`)}
                <span className="text-white/45">·</span>
                <span className="tabular-nums">{time}</span>
                <span className="text-white/55 normal-case tracking-normal">{t('HOME.GREETING.TASHKENT')}</span>
              </Eyebrow>
              <h1 className="max-w-3xl text-[2.3rem] leading-[1.08] font-semibold text-balance md:text-[3.4rem] lg:text-[3.9rem]">
                {t('HOME.HERO.TITLE')}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{t('HOME.HERO.SUBTITLE')}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  to="/all-services"
                  className="group inline-flex items-center gap-2 rounded-lg bg-tilla-300 px-6 py-3.5 font-semibold text-brand-950 transition hover:bg-tilla-200"
                >
                  {t('FOOTER.LINKS.SERVICES_ALL')}
                  <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                </Link>
                <a
                  href="tel:1198"
                  className="glass inline-flex items-center gap-2 rounded-lg px-6 py-3.5 font-semibold text-white hover:text-tilla-200"
                >
                  <Phone className="size-4" />
                  {t('FOOTER.CALLCENTER')} 1198
                </a>
              </div>
            </div>

            {/* Tezkor kirish: EHF tizimi va QR */}
            <div className="animate-fade-up [animation-delay:150ms]">
              <div className="glass rounded-2xl p-6 md:p-7">
                <Eyebrow tone="light" className="mb-5">
                  {t('HOME.HERO.QUICK')}
                </Eyebrow>
                <h2 className="font-display text-xl leading-snug font-semibold">{t('EHF.TITLE')}</h2>
                <p className="mt-3 flex items-center gap-2.5 text-sm text-white/70">
                  <FileSignature className="size-4 shrink-0 text-tilla-300" />
                  {t('EHF.SYSTEM')}
                </p>
                <a
                  href={LINKS.facturaLogin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 font-semibold text-brand-900 transition hover:bg-tilla-100"
                >
                  <LogIn className="size-4" />
                  {t('EHF.LOGIN')}
                </a>

                <div aria-hidden className="my-6 h-px bg-gradient-to-r from-tilla-400/60 via-white/10 to-transparent" />

                <a href={LINKS.taplink} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
                  <span className="shrink-0 rounded-lg bg-white p-1.5">
                    <img src={LINKS.taplinkQrImage} alt="QR" className="size-20" />
                  </span>
                  <span className="text-sm leading-snug text-white/80 transition group-hover:text-white">
                    {t('QR_PAGE.DESCRIPTION')}
                    <ArrowUpRight className="ml-1 inline size-4 text-tilla-300" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Segmentlar: kartochkalar hero chegarasini "kesib" o'tadi */}
        <div className="container-page relative z-10 -mt-24">
          <p className="mb-4 text-xs font-semibold tracking-[0.16em] text-white/60 uppercase">{t('HOME.HERO.WHO')}</p>
          <SegmentsPanel />
        </div>
      </section>

      {/* ── Xizmatlar ── */}
      <section className="relative overflow-hidden">
        <Girih className="text-brand-900/[0.05] dark:text-white/[0.035]" fade="radial" />
        <div className="container-page relative pt-12 pb-20">
          <div className="mb-12 empty:hidden">
            <RecentStrip />
          </div>
          <SectionTitle
            title={t('FOOTER.LINKS.SERVICES')}
            action={
              <Link to="/all-services" className={sectionLinkClass}>
                {t('FOOTER.LINKS.SERVICES_ALL')}
                <ArrowRight className="size-4 transition group-hover:translate-x-1" />
              </Link>
            }
          />
          <ServicesGrid />
        </div>
      </section>

      {/* ── Yangiliklar + ko'rsatkichlar ── */}
      <section className="relative overflow-hidden bg-surface">
        <Girih className="text-tilla-500/[0.12] dark:text-white/[0.035]" fade="left" size={60} />
        <div className="container-page relative grid gap-8 py-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <SectionTitle
              title={t('HOME.NEWS')}
              action={
                <Link to="/news" className={sectionLinkClass}>
                  {t('HOME.ALL_NEWS')}
                  <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                </Link>
              }
            />
            <NewsCarousel />
          </div>
          <div className="flex flex-col">
            <SectionTitle title={t('HOME.Performance_Indicators')} />
            <div className="flex-1">
              <StatsPanel />
            </div>
          </div>
        </div>
      </section>

      {/* ── Call-markaz chaqiruvi + hamkorlar ── */}
      <section className="relative overflow-hidden">
        <Girih className="text-brand-900/[0.05] dark:text-white/[0.035]" fade="bottom" />
        <div className="container-page relative pt-10">
          <div className="relative overflow-hidden rounded-xl bg-brand-900 px-6 py-5 text-white md:px-12">
            <Girih className="text-white/[0.07]" fade="left" />
            <div aria-hidden className="absolute top-0 bottom-0 left-0 w-1 bg-tilla-400" />
            <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <h2 className="font-display text-[1.9rem] leading-tight font-semibold md:text-[2.4rem]">{t('HOME.CTA.TITLE')}</h2>
                <p className="mt-3 text-white/75">{t('HOME.CTA.TEXT')}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="tel:1198"
                  className="inline-flex items-center gap-3 rounded-lg bg-tilla-300 px-6 py-3.5 text-brand-950 transition hover:bg-tilla-200"
                >
                  <Phone className="size-5" />
                  <span className="font-display text-2xl leading-none font-semibold">1198</span>
                </a>
                <a
                  href="https://t.me/soliqservis"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-4 font-semibold transition hover:border-tilla-300 hover:text-tilla-200"
                >
                  <Send className="size-4" />
                  {t('CONTACTS.TG_CHANNEL')}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="relative pb-2">
          <PartnersMarquee />
        </div>
      </section>
    </>
  );
}
