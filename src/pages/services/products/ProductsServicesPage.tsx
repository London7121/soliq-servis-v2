import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Button, Image, Skeleton } from 'antd';
import { AlertTriangle, ArrowRight, Building2, Inbox, ShoppingCart, Users, Wallet } from 'lucide-react';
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
        breadcrumbs={[{ label: t('PRODUCT_SERVICES.BREADCRUMB_TITLE') }]}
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

          {services.map((service) => {
            const title = pickLocalized(service, 'name', lang);
            const summary = toServiceSummary(service, title);
            return (
              <article key={service.id} id={String(service.id)} className="card scroll-mt-[calc(var(--header-h)+24px)] p-6 md:p-8">
                {service.image && (
                  <div className="mb-5 size-16 overflow-hidden rounded-xl bg-surface-2 ring-1 ring-line [&_.ant-image]:!size-full [&_img]:!size-full [&_img]:object-cover">
                    <Image src={service.image} alt="" />
                  </div>
                )}
                <h2 className="mb-3 text-2xl font-semibold">{title}</h2>
                <p className="mb-6 leading-relaxed whitespace-pre-line text-ink/80">{pickLocalized(service, 'description', lang)}</p>

                <div className="mb-6 grid gap-3 sm:grid-cols-2">
                  <Meta Icon={Wallet} label={t('UI.PRICE')} value={pickLocalized(service, 'price', lang)} />
                  <Meta Icon={Users} label={t('UI.AUDIENCE')} value={pickLocalized(service, 'audience', lang)} />
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button type="primary" size="large" icon={<ShoppingCart className="size-4" />} onClick={() => actions.openOrder(summary)}>
                    Buyurtma berish
                  </Button>
                  <Link to={`/services/product-and-services/${service.id}`} onClick={() => actions.trackDetail(service.id)}>
                    <Button size="large" icon={<ArrowRight className="size-4" />} iconPlacement="end">
                      {t('PRODUCT_SERVICES.BUTTONS.DETAIL')}
                    </Button>
                  </Link>
                  {service.procurement_url && (
                    <Button size="large" type="dashed" icon={<Building2 className="size-4" />} onClick={() => actions.openProcurement(summary)}>
                      {t('PRODUCT_SERVICES.BUTTONS.PROCUREMENT')}
                    </Button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Mundarija */}
        {!isLoading && services.length > 0 && (
          <aside className="hidden lg:block">
            <div className="card sticky top-[calc(var(--header-h)+24px)] p-5">
              <p className="mb-3 text-xs font-bold tracking-wider text-muted uppercase">{t('PRODUCT_SERVICES.TOC.TITLE')}</p>
              <nav className="max-h-[60vh] space-y-1 overflow-y-auto">
                {services.map((service) => {
                  const active = activeId === String(service.id);
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => scrollTo(service.id)}
                      className={`flex w-full items-start gap-2.5 rounded-xl px-3 py-2 text-left text-sm transition ${
                        active ? 'bg-brand-50 font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300' : 'text-ink/75 hover:bg-surface-2'
                      }`}
                    >
                      <span className={`mt-1.5 size-1.5 shrink-0 rounded-full ${active ? 'bg-brand-600' : 'bg-line'}`} />
                      {pickLocalized(service, 'name', lang)}
                    </button>
                  );
                })}
              </nav>
              <p className="mt-4 border-t border-line pt-3 text-xs text-muted">{t('PRODUCT_SERVICES.TOC.NOTE')}</p>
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
    <div className="flex gap-3 rounded-xl bg-surface-2 p-4">
      <Icon className="mt-0.5 size-5 shrink-0 text-brand-600 dark:text-brand-400" />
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
