import { useTranslation } from 'react-i18next';
import { ArrowUpRight, FileText, Sun } from 'lucide-react';
import { ServiceHero, Section } from '@/components/landing/Blocks';
import { TransHtml } from '@/components/ui/TransHtml';
import { Reveal } from '@/components/ui/Reveal';

const PROGRAMS = [
  {
    title: 'TAXPAY.PROGRAMS.SOLAR.TITLE',
    desc: 'TAXPAY.PROGRAMS.SOLAR.DESC',
    video: 'https://cdn.soliqservis.uz/service/videos/5e3aeb7d-4177-4b71-892d-614d91b0c88b.mp4',
    docs: [
      { label: 'TAXPAY.PROGRAMS.SOLAR.DOC1', url: 'https://lex.uz/docs/-6385716' },
      { label: 'TAXPAY.PROGRAMS.SOLAR.DOC2', url: 'https://play.google.com/store/apps/details?id=uz.soliq.mobile' },
      {
        label: 'TAXPAY.PROGRAMS.SOLAR.DOC3',
        url: 'https://uza.uz/oz/posts/2023-yilda-qayta-tiklanuvchi-energiya-manbalarini-va-energiya-tejovchi-texnologiyalarni-joriy-etishni-jadallashtirish-chora-tadbirlari-togrisida_455004',
      },
    ],
  },
  {
    title: 'TAXPAY.PROGRAMS.CASHBACK.TITLE',
    desc: 'TAXPAY.PROGRAMS.CASHBACK.DESC',
    video: 'https://cdn.soliqservis.uz/service/videos/95af8eee-845a-45bf-8c6a-4cd06e957dbb.mp4',
    docs: [
      // url bo'lmagan bandlar oddiy matn sifatida ko'rsatiladi
      { label: 'TAXPAY.PROGRAMS.CASHBACK.DOC1' },
      { label: 'TAXPAY.PROGRAMS.CASHBACK.DOC2', url: 'https://lex.uz/docs/-5688101#-5691607' },
      { label: 'TAXPAY.PROGRAMS.CASHBACK.DOC3', url: 'https://t.me/soliqnews/12277' },
      { label: 'TAXPAY.PROGRAMS.CASHBACK.DOC4' },
      { label: 'TAXPAY.PROGRAMS.CASHBACK.DOC5' },
      { label: 'TAXPAY.PROGRAMS.CASHBACK.DOC6' },
      { label: 'TAXPAY.PROGRAMS.CASHBACK.DOC7' },
      { label: 'TAXPAY.PROGRAMS.CASHBACK.MORE', url: 'https://lex.uz/ru/docs/6424449' },
    ],
  },
];

const SOLAR = {
  facts: ['TAXPAY.SOLAR.FACT1', 'TAXPAY.SOLAR.FACT2', 'TAXPAY.SOLAR.FACT3'],
  moreLink: 'https://lex.uz/docs/-6385716',
  video: 'https://cdn.soliqservis.uz/service/uploads/8464ced2-b75f-473a-8927-9b0ce2de9732.mp4',
};

const CASHBACK_CARDS = [
  { title: 'TAXPAY.CASHBACK.LIMITS.TITLE', percent: '1%', text: 'TAXPAY.CASHBACK.LIMITS.ITEM1' },
  { title: 'TAXPAY.CASHBACK.SOCIAL.TITLE', percent: '12%', text: 'TAXPAY.CASHBACK.SOCIAL.ITEM1' },
];

export default function TaxpayPage() {
  const { t } = useTranslation();

  return (
    <>
      <ServiceHero eyebrow="TaxPay" title={t('TAXPAY.TITLE')} subtitle={<>{t('TAXPAY.SUBTITLE')}<br />{t('TAXPAY.P2')}</>} />

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          {PROGRAMS.map((p, i) => (
            <Reveal key={p.title} delay={i * 80} className="card flex flex-col overflow-hidden">
              <video src={p.video} controls preload="metadata" className="aspect-video w-full bg-black" title={t(p.title)} />
              <div className="flex flex-1 flex-col p-6">
                <h2 className="mb-2 text-xl font-extrabold">{t(p.title)}</h2>
                <p className="mb-5 text-muted">{t(p.desc)}</p>
                <h3 className="mb-3 text-sm font-bold tracking-wide text-muted uppercase">{t('TAXPAY.PROGRAMS.DOCS_TITLE')}</h3>
                <ul className="space-y-2">
                  {p.docs.map((d) => (
                    <li key={d.label} className="flex gap-2 text-sm">
                      <FileText className="mt-0.5 size-4 shrink-0 text-brand-600" />
                      {d.url ? (
                        <a href={d.url} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-brand-600 hover:underline">
                          {t(d.label)}
                        </a>
                      ) : (
                        <span>{t(d.label)}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Quyoshli xonadon */}
      <Section>
        <div className="grid items-center gap-8 rounded-[calc(var(--radius-card)+8px)] bg-gradient-to-br from-amber-50 to-orange-50 p-6 md:p-10 lg:grid-cols-2 dark:from-amber-500/10 dark:to-orange-500/5">
          <div>
            <h2 className="mb-6 text-2xl font-extrabold md:text-3xl">{t('TAXPAY.SOLAR.TITLE')}</h2>
            <ul className="space-y-4">
              {SOLAR.facts.map((fact) => (
                <li key={fact} className="flex gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-amber-400 text-white">
                    <Sun className="size-5" />
                  </span>
                  <p className="leading-relaxed">{t(fact)}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <video controls preload="metadata" className="w-full rounded-2xl bg-black shadow-xl">
              <source src={SOLAR.video} type="video/mp4" />
              {t('TAXPAY.VIDEO_NOT_SUPPORTED')}
            </video>
            <a
              href={SOLAR.moreLink}
              target="_blank"
              rel="noopener"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 font-semibold text-white transition hover:bg-amber-600"
            >
              {t('TAXPAY.MORE')}
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      </Section>

      {/* Keshbek chegaralari */}
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {CASHBACK_CARDS.map((card) => (
            <Reveal key={card.title} className="card p-6">
              <h2 className="mb-4 text-lg font-extrabold">{t(card.title)}</h2>
              <div className="flex gap-4">
                <span
                  className={`grid size-16 shrink-0 place-items-center rounded-2xl font-display text-xl font-extrabold text-white ${
                    card.percent === '12%' ? 'bg-gradient-to-br from-emerald-500 to-emerald-700' : 'bg-gradient-to-br from-brand-500 to-brand-700'
                  }`}
                >
                  {card.percent}
                </span>
                <TransHtml k={card.text} as="p" className="leading-relaxed" />
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
