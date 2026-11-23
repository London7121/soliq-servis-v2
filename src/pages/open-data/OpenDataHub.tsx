import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from 'lucide-react';
import { Eyebrow, Girih, OrnamentRule } from '@/components/ui/Ornament';
import { Reveal } from '@/components/ui/Reveal';
import { OPEN_DATA_GROUPS, OPEN_DATA_NAV } from '@/data/open-data-nav';
import { INTERNAL_DOCS, KEY_FACTS, KEY_FACTS_CARS } from '@/data/open-data-docs';

/** Saytda e'lon qilingan hujjatlar soni (ro'yxatlardagi fayllar + alohida PDF'lar: ustav, emissiya, tuzilma) */
const DOCUMENT_COUNT = KEY_FACTS.length + KEY_FACTS_CARS.length + INTERNAL_DOCS.length + 3;

/** /open-data — "Shaffoflik markazi": 4 ta mavzu bo'yicha barcha bo'limlar */
export default function OpenDataHub() {
  const { t } = useTranslation();
  const stats = [
    { value: OPEN_DATA_NAV.length, label: t('OPEN_DATA.STAT_SECTIONS') },
    { value: OPEN_DATA_GROUPS.length, label: t('OPEN_DATA.STAT_GROUPS') },
    { value: `${DOCUMENT_COUNT}+`, label: t('OPEN_DATA.STAT_DOCUMENTS') },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-brand-950 text-white">
        <Girih className="text-white/[0.06]" fade="right" size={96} spotlight />
        <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-24 size-[30rem] rounded-full bg-firuza-500/20 blur-3xl" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-tilla-500 via-tilla-300 to-transparent" />

        <div className="container-page relative grid gap-12 py-16 md:py-20 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div className="animate-fade-up">
            <Eyebrow tone="light" className="mb-6">
              {t('OPEN_DATA.EYEBROW')}
            </Eyebrow>
            <h1 className="text-[2.4rem] leading-[1.08] font-semibold md:text-[3.6rem]">{t('NAV.OPEN_DATA')}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{t('OPEN_DATA.SUBTITLE')}</p>
          </div>

          <dl className="grid animate-fade-up grid-cols-3 divide-x divide-white/10 rounded-xl border border-white/12 bg-white/[0.04] backdrop-blur [animation-delay:120ms]">
            {stats.map((s) => (
              <div key={s.label} className="px-4 py-5 text-center">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-4xl font-semibold text-tilla-200">{s.value}</dd>
                <dd className="mt-1 text-xs text-white/60">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="container-page mt-16 space-y-20">
        {OPEN_DATA_GROUPS.map((group) => (
          <section key={group.key} aria-labelledby={`od-${group.key}`}>
            <div className="mb-8 flex items-end gap-5">
              {/* Arxiv jildi raqami */}
              <span className="font-display text-6xl leading-none font-semibold text-tilla-400/80 md:text-7xl">{group.numeral}</span>
              <div className="pb-1">
                <h2 id={`od-${group.key}`} className="text-[1.6rem] leading-tight font-semibold md:text-[2rem]">
                  {t(group.label)}
                </h2>
                <OrnamentRule className="mt-3" />
              </div>
            </div>

            <div className="grid overflow-hidden rounded-xl border-t border-l border-line bg-surface sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item, i) => (
                <Reveal key={item.path} delay={i * 50} className="border-r border-b border-line">
                  <Link
                    to={`/open-data/${item.path}`}
                    className="group relative flex h-full items-start gap-4 p-6 transition-colors duration-300 hover:bg-brand-900 dark:hover:bg-brand-800"
                  >
                    <Girih className="text-white/[0.09] opacity-0 transition duration-500 group-hover:opacity-100" fade="radial" size={64} />
                    <span className="relative grid size-12 shrink-0 place-items-center rounded-lg bg-brand-900 text-tilla-200 transition group-hover:bg-white/10 dark:bg-brand-700">
                      <item.Icon className="size-6" />
                    </span>
                    <span className="relative min-w-0 flex-1">
                      <span className="block font-display text-xs tracking-wider text-tilla-500 tabular-nums">
                        {group.numeral}.{i + 1}
                      </span>
                      <span className="mt-1 block font-display text-[1.05rem] leading-snug font-semibold transition group-hover:text-white">
                        {t(item.label)}
                      </span>
                    </span>
                    <ArrowUpRight className="relative size-5 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-tilla-200" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
