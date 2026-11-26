import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Button, Image, Skeleton } from 'antd';
import { AlertTriangle, ArrowRight, Boxes, Building2, Inbox, ShoppingCart, Users, Wallet } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { toServiceSummary, useServiceActions } from '@/components/services/ServiceModals';
import { usePublicServices } from '@/queries/services.queries';
import { useLanguageStore } from '@/stores/language.store';
import { pickLocalized } from '@/lib/localize';

export default function ProductsServicesPage() {
  const { t } = useTranslation();
  const lang = useLanguageStore((s) => s.lang);
  const navigate = useNavigate();
  const { data: services = [], isLoading, isError, refetch } = usePublicServices();
  const actions = useServiceActions();
  const activeId = useActiveSection(services.map((s) => String(s.id)));

  const scrollTo = (id: number) => {
    // Hash o'zgarsa ScrollManager kerakli kartochkaga suradi
    navigate({ hash: String(id) }, { replace: true, preventScrollReset: true });
    document.getElementById(String(id))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <PageHero
        title={t('PRODUCT_SERVICES.PAGE_TITLE')}
        subtitle={t('PRODUCT_SERVICES.PAGE_DESCRIPTION')}
        eyebrow={t('PRODUCT_SERVICES.EYEBROW')}
        icon={Boxes}
        breadcrumbs={[{ label: t('PRODUCT_SERVICES.BREADCRUMB_TITLE') }]}
        footer={
          services.length > 0 && (
            <span className="glass inline-flex items-center gap-3 rounded-xl px-4 py-3">
              <Boxes className="size-5 text-tilla-300" />
              <span className="font-display text-2xl leading-none font-semibold tabular-nums">{services.length}</span>
              <span className="text-sm text-white/70">{t('PRODUCT_SERVICES.COUNT')}</span>
            </span>
          )
        }
      />

      <div className="container-page mt-10 grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="min-w-0 space-y-6">
          {isLoading &&
            Array.from({ length: 3 }, (_, i) => (
              <div key={i} className="card p-6">
                <Skeleton avatar active paragraph={{ rows: 3 }} />
              </div>
            ))}

          {isError && (
            <div className="card flex flex-col items-center gap-4 py-14 text-center">
              <AlertTriangle className="size-10 text-tilla-500" />
              <p>{t('PRODUCT_SERVICES.ERROR.MESSAGE')}</p>
              <Button type="primary" onClick={() => refetch()}>
                {t('PRODUCT_SERVICES.ERROR.RETRY')}
              </Button>
            </div>
          )}

          {!isLoading && !isError && services.length === 0 && (
            <div className="card flex flex-col items-center gap-3 py-14 text-muted">
              <Inbox className="size-10" />
              <p>{t('PRODUCT_SERVICES.EMPTY')}</p>
            </div>
          )}

          {services.map((service, index) => {
            const title = pickLocalized(service, 'name', lang);
            const summary = toServiceSummary(service, title);
            return (
              <article
                key={service.id}
                id={String(service.id)}
                className="product-card group relative scroll-mt-[calc(var(--header-h)+24px)] overflow-hidden rounded-2xl border border-line bg-surface p-6 transition duration-300 hover:border-tilla-300 hover:shadow-[var(--shadow-card-hover)] md:p-8"
              >
                {/* katta tartib raqami — fonda */}
                <span aria-hidden className="pointer-events-none absolute -top-6 right-4 font-display text-[8rem] leading-none font-semibold text-ink/[0.04] tabular-nums transition group-hover:text-tilla-400/15">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span aria-hidden className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-gradient-to-b from-tilla-300 to-firuza-400 transition-transform duration-500 group-hover:scale-y-100" />
                <div className="relative mb-5 flex items-center gap-4">
                  {service.image ? (
                    <div className="size-16 shrink-0 overflow-hidden rounded-2xl bg-surface-2 ring-1 ring-line [&_.ant-image]:!size-full [&_img]:!size-full [&_img]:object-cover">
                      <Image src={service.image} alt="" />
                    </div>
                  ) : (
                    <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-brand-900 text-tilla-200">
                      <Boxes className="size-7" />
                    </span>
                  )}
                  <span className="text-xs font-semibold tracking-[0.16em] text-tilla-600 uppercase dark:text-tilla-300">
                    {t('PRODUCT_SERVICES.EYEBROW')} · {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h2 className="relative mb-3 text-2xl font-semibold md:text-[1.75rem]">{title}</h2>
                <p className="relative mb-6 leading-relaxed whitespace-pre-line text-ink/80">{pickLocalized(service, 'description', lang)}</p>

                <div className="relative mb-6 grid gap-3 sm:grid-cols-2">
                  <Meta Icon={Wallet} label={t('UI.PRICE')} value={pickLocalized(service, 'price', lang)} />
                  <Meta Icon={Users} label={t('UI.AUDIENCE')} value={pickLocalized(service, 'audience', lang)} />
                </div>

                <div className="relative flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => actions.openOrder(summary)}
                    className="inline-flex items-center gap-2 rounded-full bg-tilla-400 px-5 py-3 text-sm font-semibold text-brand-950 transition hover:bg-tilla-300"
                  >
                    <ShoppingCart className="size-4" />
                    Buyurtma berish
                  </button>
                  <Link
                    to={`/services/product-and-services/${service.id}`}
                    onClick={() => actions.trackDetail(service.id)}
                    className="group/btn inline-flex items-center gap-2 rounded-full bg-brand-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-800 dark:bg-brand-700"
                  >
                    {t('PRODUCT_SERVICES.BUTTONS.DETAIL')}
                    <ArrowRight className="size-4 text-tilla-300 transition group-hover/btn:translate-x-1" />
                  </Link>
                  {service.procurement_url && (
                    <button
                      type="button"
                      onClick={() => actions.openProcurement(summary)}
                      className="inline-flex items-center gap-2 rounded-full border border-dashed border-line px-5 py-3 text-sm font-semibold text-ink transition hover:border-tilla-400"
                    >
                      <Building2 className="size-4 text-tilla-500" />
                      {t('PRODUCT_SERVICES.BUTTONS.PROCUREMENT')}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Mundarija */}
        {!isLoading && services.length > 0 && (
          <aside className="hidden lg:block">
            <div className="sticky top-[calc(var(--header-h)+24px)] overflow-hidden rounded-2xl bg-brand-950 p-5 text-white">
              <p className="mb-3 text-xs font-bold tracking-[0.16em] text-tilla-300 uppercase">{t('PRODUCT_SERVICES.TOC.TITLE')}</p>
              <nav className="max-h-[60vh] space-y-1 overflow-y-auto">
                {services.map((service, index) => {
                  const active = activeId === String(service.id);
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => scrollTo(service.id)}
                      className={`flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                        active ? 'glass font-semibold text-white' : 'text-white/65 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span className={`font-display text-xs tabular-nums ${active ? 'text-tilla-300' : 'text-white/35'}`}>{String(index + 1).padStart(2, '0')}</span>
                      {pickLocalized(service, 'name', lang)}
                    </button>
                  );
                })}
              </nav>
              <p className="mt-4 border-t border-white/10 pt-3 text-xs text-white/50">{t('PRODUCT_SERVICES.TOC.NOTE')}</p>
            </div>
          </aside>
        )}
      </div>

      {actions.modals}
    </>
  );
}

function Meta({ Icon, label, value }: { Icon: typeof Wallet; label: string; value: string }) {
  if (!value) return null;
  return (
    <div className="flex gap-3 rounded-xl border border-tilla-300/40 bg-tilla-50/60 p-4 dark:border-tilla-400/20 dark:bg-tilla-400/5">
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-tilla-400 text-brand-950">
        <Icon className="size-4" />
      </span>
      <div>
        <p className="text-xs font-semibold text-muted">{label}</p>
        <p className="font-semibold whitespace-pre-line">{value}</p>
      </div>
    </div>
  );
}

/** Ekranda ko'rinib turgan kartochkani aniqlaydi (mundarijada belgilash uchun) */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState('');
  const key = ids.join(',');

  useEffect(() => {
    if (!ids.length) return;
    setActive((current) => current || ids[0]!);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-25% 0px -60% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [key]);

  return active;
}
