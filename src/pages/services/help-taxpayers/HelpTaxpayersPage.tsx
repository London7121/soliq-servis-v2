import { useLocation, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Segmented } from 'antd';
import { CheckCircle2, LifeBuoy, Percent } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/ui/Reveal';
import { AccountingTariffs } from '@/components/services/AccountingTariffs';

/**
 * Xizmat yo'nalishlari (tarjima kalitlari HELP.BLOCK{N}).
 * Tartib eski versiyadagidek saqlangan; 11-blokda qo'shimcha bandlar bor.
 */
const HELP_BLOCKS: { id: number; items?: string[] }[] = [
  ...[8, 9, 12, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 13, 1, 2, 3, 4, 5, 6, 7, 10].map(
    (id) => ({ id }),
  ),
  { id: 11, items: ['HELP.BLOCK11.I1', 'HELP.BLOCK11.I2'] },
];

type Tab = 'help' | 'tariffs';

/**
 * Ikki tab: "Soliq to'lovchilarga yordam" (#yordam) va "Buxgalteriya tariflari" (#tariflar, standart).
 * Tab URL hash'ida turadi — havolani ulashish mumkin.
 */
export default function HelpTaxpayersPage() {
  const { t } = useTranslation();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const tab: Tab = hash === '#yordam' ? 'help' : 'tariffs';

  const setTab = (next: Tab) => navigate({ hash: next === 'help' ? 'yordam' : 'tariflar' }, { replace: true, preventScrollReset: true });

  return (
    <>
      <PageHero
        title={t('HELP.TITLE')}
        subtitle={t('HELP.SUBTITLE')}
        breadcrumbs={[{ label: t('FOOTER.LINKS.SERVICES'), to: '/all-services' }, { label: t('HOME.PROD.HELP') }]}
      />

      <div className="container-page mt-8">
        <Segmented<Tab>
          size="large"
          value={tab}
          onChange={setTab}
          options={[
            { value: 'tariffs', label: t('HELP.TAB_TARIFFS'), icon: <Percent className="size-4" /> },
            { value: 'help', label: t('HELP.TAB_HELP'), icon: <LifeBuoy className="size-4" /> },
          ]}
          className="mb-8 max-w-full overflow-x-auto [&_.ant-segmented-item-label]:!flex [&_.ant-segmented-item-label]:!items-center [&_.ant-segmented-item-label]:!gap-2"
        />

        {tab === 'tariffs' ? (
          <AccountingTariffs />
        ) : (
          <section>
            <h2 className="mb-6 text-2xl font-extrabold">{t('HELP.SERVICES_TITLE')}</h2>
            <div className="grid gap-3 md:grid-cols-2">
              {HELP_BLOCKS.map((block, i) => (
                <Reveal key={block.id} delay={Math.min(i, 8) * 30} className="card flex gap-4 p-5">
                  <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-emerald-500" />
                  <div>
                    <h3 className="leading-snug font-semibold">{t(`HELP.BLOCK${block.id}.TITLE`)}</h3>
                    {block.items && (
                      <ul className="mt-2 space-y-1 text-sm text-muted">
                        {block.items.map((item) => (
                          <li key={item}>{t(item)}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
