import { useTranslation } from 'react-i18next';
import { ArrowUpRight, FileText, Inbox } from 'lucide-react';
import { ImageSlider } from '@/components/landing/ImageSlider';
import { CheckGrid, ContactCards, Faq, FeatureGrid, HeroButton, Section, ServiceHero, StepsGallery, type ContactCard } from '@/components/landing/Blocks';
import { Reveal } from '@/components/ui/Reveal';
import { formatNumber } from '@/lib/format';

const SITE_URL = 'https://new.soliqservis.uz/';

const DOCUMENTS = [
  'INVOICE', 'POWER_OF_ATTORNEY', 'POWER_OF_ATTORNEY_2', 'CONTRACT', 'TTY2', 'ACT', 'RECONCILIATION_ACT', 'FREE_FORM',
  'INVOICE_REFERENCE', 'CALCULATION_TABLE', 'TRANSFER_ACCEPTANCE_ACT', 'CONSIGNMENT_NOTE', 'CONSTRUCTION_WORK_ACT', 'LETTER', 'COMBINED_EHF_TTY',
].map((key) => `ESF.DOCS.${key}`);

const FEATURES = [
  { icon: '/assets/icons/docs-file-svgrepo-com.svg', title: 'ESF.FEATURES.EXCEL' },
  { icon: '/assets/icons/feature/users-svgrepo-com.svg', title: 'ESF.FEATURES.SECURE' },
  { icon: '/assets/icons/feature/lightning-01-svgrepo-com.svg', title: 'ESF.FEATURES.CONTROL' },
  { icon: '/assets/icons/feature/shield-svgrepo-com.svg', title: 'ESF.FEATURES.SUPPORT' },
  { icon: '/assets/icons/feature/users-svgrepo-com.svg', title: 'ESF.FEATURES.SEND_RECEIVE' },
  { icon: '/assets/icons/feature/check-circle-svgrepo-com.svg', title: 'ESF.FEATURES.FILIAL' },
  { icon: '/assets/icons/feature/setting-svgrepo-com.svg', title: 'ESF.FEATURES.DOCS' },
];

const STEPS = [1, 2, 3, 4, 5].map((n) => ({ img: `/assets/images/ehf/${n}.png`, text: `ESF.STEPS.STEP${n}` }));

/** Oyiga yuborilgan hujjatlar soniga qarab bitta hujjat narxi (so'm); 0 — bepul */
const PRICING_TIERS = [
  { from: '1', to: '10', price: 0 },
  { from: '11', to: '100', price: 600 },
  { from: '101', to: '1 000', price: 550 },
  { from: '1 001', to: '10 000', price: 400 },
  { from: '10 000', to: null, price: 350 },
];
const MAX_PRICE = Math.max(...PRICING_TIERS.map((t) => t.price));

const CONTACTS: ContactCard[] = [
  { type: 'phone', label: 'CONTACTS.PHONE', value: '1198', link: 'tel:1198' },
  { type: 'tg_channel', label: 'CONTACTS.TG_CHANNEL', value: '@soliqservis', link: 'https://t.me/soliqservis' },
  { type: 'tg_chat', label: 'CONTACTS.TG_CHAT', value: '@soliqservisnew', link: 'https://t.me/soliqservisnew' },
  { type: 'website', label: 'CONTACTS.WEBSITE', value: 'new.soliqservis.uz', link: 'https://new.soliqservis.uz' },
];

export default function EsfPage() {
  const { t } = useTranslation();

  return (
    <>
      <ServiceHero
        eyebrow={t('HOME.PROD.ESF')}
        title="NEW.SOLIQSERVIS.UZ"
        subtitle={t('ESF.INTRO1')}
        actions={
          <HeroButton href={SITE_URL}>
            {t('COMMON.DETAILS')}
            <ArrowUpRight className="size-4" />
          </HeroButton>
        }
        aside={
          <div className="rounded-[calc(var(--radius-card)+8px)] bg-white/10 p-2 ring-1 ring-white/20 backdrop-blur">
            <ImageSlider
              images={['/assets/images/ehf/main1.png', '/assets/images/ehf/main2.png', '/assets/images/ehf/main3.png']}
              className="aspect-[16/10] bg-white"
            />
          </div>
        }
      />

      <Section title={t('ESF.TARGET.TITLE')}>
        <CheckGrid items={['ESF.TARGET.ITEM1', 'ESF.TARGET.ITEM2', 'ESF.TARGET.ITEM3', 'ESF.TARGET.ITEM4']} columns={4} />
      </Section>

      <Section title={t('ESF.ADVANTAGES.TITLE')}>
        <CheckGrid items={[1, 2, 3, 4, 5, 6].map((n) => `ESF.ADVANTAGES.ITEM${n}`)} />
      </Section>

      <Section title={t('ESF.FEATURES.TITLE')}>
        <FeatureGrid items={FEATURES} />
      </Section>

      <Section title={t('ESF.START.TITLE')}>
        <StepsGallery steps={STEPS} />
      </Section>

      <Section title={t('ESF.DOCS.TITLE')}>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {DOCUMENTS.map((key, i) => (
            <Reveal key={key} delay={Math.min(i, 10) * 30} className="card flex items-center gap-3 p-4">
              <FileText className="size-5 shrink-0 text-brand-600 dark:text-brand-400" />
              <span className="text-sm leading-snug font-semibold">{t(key)}</span>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Tariflar */}
      <Section title={t('ESF.PRICING.TITLE')} subtitle={t('ESF.PRICING.SUBTITLE')}>
        {/* Kiruvchi hujjatlar har doim bepul */}
        <div className="mb-5 flex items-center gap-4 rounded-[var(--radius-card)] border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-500/20 dark:bg-emerald-500/5">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-emerald-500 text-white">
            <Inbox className="size-6" />
          </span>
          <div className="flex-1">
            <b className="block">{t('ESF.PRICING.INCOMING_TITLE')}</b>
            <span className="text-sm text-muted">{t('ESF.PRICING.INCOMING_DESC')}</span>
          </div>
          <span className="font-display text-2xl font-extrabold text-emerald-600">0 {t('ESF.PRICING.CURRENCY')}</span>
        </div>

        {/* Yuboriladigan hujjatlar: hajm oshgan sari arzonlashadi */}
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PRICING_TIERS.map((tier, i) => (
            <Reveal as="li" key={tier.from} delay={i * 60} className={`card relative overflow-hidden p-5 ${!tier.price ? 'ring-2 ring-emerald-400' : ''}`}>
              <span className="mb-3 grid size-8 place-items-center rounded-full bg-surface-2 text-sm font-bold">{i + 1}</span>
              <p className="text-xs text-muted">{t('ESF.PRICING.PER_MONTH')}</p>
              <p className="mb-4 font-semibold">
                {t(tier.to ? 'ESF.PRICING.RANGE' : 'ESF.PRICING.RANGE_PLUS', { from: tier.from, to: tier.to })}
              </p>
              {tier.price ? (
                <p>
                  <b className="font-display text-3xl font-extrabold text-brand-700 dark:text-brand-300">{formatNumber(tier.price)}</b>{' '}
                  <span className="text-sm text-muted">{t('ESF.PRICING.UNIT')}</span>
                </p>
              ) : (
                <b className="font-display text-3xl font-extrabold text-emerald-600">{t('ESF.PRICING.FREE')}</b>
              )}
              <span className="absolute inset-x-0 bottom-0 h-1 bg-surface-2">
                <i className="block h-full bg-gradient-to-r from-brand-400 to-brand-700" style={{ width: `${MAX_PRICE ? Math.round((tier.price / MAX_PRICE) * 100) : 0}%` }} />
              </span>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section title={t('ESF.FAQ.TITLE')} subtitle={t('ESF.FAQ.SUBTITLE')}>
        <Faq defaultOpenAll items={[1, 2, 3].map((n) => ({ q: `ESF.FAQ.Q${n}.TITLE`, a: `ESF.FAQ.Q${n}.ANSWER` }))} />
      </Section>

      <Section>
        <ContactCards items={CONTACTS} />
      </Section>
    </>
  );
}
