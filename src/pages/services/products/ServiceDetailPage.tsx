import { useEffect, type ReactNode } from 'react';
import { Link, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Button, Result, Skeleton } from 'antd';
import { Building2, CheckCircle2, ClipboardList, FileText, Mail, Paperclip, Phone, ShoppingCart, Star, Users } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { toServiceSummary, useServiceActions } from '@/components/services/ServiceModals';
import { usePublicService } from '@/queries/services.queries';
import { useLanguageStore } from '@/stores/language.store';
import { pickLocalized } from '@/lib/localize';

export default function ServiceDetailPage() {
  const { t } = useTranslation();
  const lang = useLanguageStore((s) => s.lang);
  const id = Number(useParams().id);
  const { data: service, isLoading, isError } = usePublicService(id);
  const actions = useServiceActions();

  // Sahifa ochilganini statistikaga yozamiz (bir marta)
  useEffect(() => {
    if (service) actions.trackDetail(service.id);
  }, [service?.id]);

  if (isLoading) {
    return (
      <div className="container-page py-16">
        <Skeleton active paragraph={{ rows: 8 }} />
      </div>
    );
  }

  if (isError || !service || !id) {
    return (
      <Result
        status="warning"
        title={t('PRODUCT_SERVICES.DETAIL.ERROR.MESSAGE')}
        extra={
          <Link to="/services/product-and-services">
            <Button type="primary">{t('PRODUCT_SERVICES.DETAIL.ERROR.BACK')}</Button>
          </Link>
        }
      />
    );
  }

  const title = pickLocalized(service, 'name', lang);
  const summary = toServiceSummary(service, title);
  const advantages = pickLocalized(service, 'advantages', lang)
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  return (
    <>
      <PageHero
        title={title}
        breadcrumbs={[{ label: t('PRODUCT_SERVICES.BREADCRUMB_TITLE'), to: '/services/product-and-services' }, { label: title }]}
      />

      <div className="container-page mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          <Block Icon={ClipboardList} title={t('PRODUCT_SERVICES.DETAIL.DESCRIPTION')} text={pickLocalized(service, 'description', lang)} />
          <Block Icon={Users} title={t('PRODUCT_SERVICES.DETAIL.AUDIENCE')} text={pickLocalized(service, 'audience', lang)} />
          {advantages.length > 0 && (
            <Block Icon={Star} title={t('PRODUCT_SERVICES.DETAIL.ADVANTAGES')}>
              <ul className="space-y-2">
                {advantages.map((adv) => (
                  <li key={adv} className="flex gap-2.5">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-500" />
                    {adv}
                  </li>
                ))}
              </ul>
            </Block>
          )}
          <Block Icon={Paperclip} title={t('PRODUCT_SERVICES.DETAIL.REQUIREMENTS')} text={pickLocalized(service, 'requirements', lang)} />
        </div>

        <aside>
          <div className="card sticky top-[calc(var(--header-h)+24px)] space-y-4 p-6">
            <div>
              <p className="text-sm font-semibold text-muted">{t('PRODUCT_SERVICES.DETAIL.PRICE_LABEL')}</p>
              <p className="mt-1 font-display text-2xl font-extrabold whitespace-pre-line text-brand-700 dark:text-brand-300">
                {pickLocalized(service, 'price', lang)}
              </p>
            </div>
            <div className="space-y-2 border-y border-line py-4 text-sm">
              {service.contact_phone && (
                <a href={`tel:${service.contact_phone.replace(/\s|-/g, '')}`} className="flex items-center gap-2.5 hover:text-brand-600">
                  <Phone className="size-4 text-muted" />
                  {service.contact_phone}
                </a>
              )}
              {service.contact_email && (
                <a href={`mailto:${service.contact_email}`} className="flex items-center gap-2.5 hover:text-brand-600">
                  <Mail className="size-4 text-muted" />
                  {service.contact_email}
                </a>
              )}
            </div>
            <Button type="primary" size="large" block icon={<ShoppingCart className="size-4" />} onClick={() => actions.openOrder(summary)}>
              {t('PRODUCT_SERVICES.DETAIL.ORDER')}
            </Button>
            {service.procurement_url && (
              <Button size="large" block icon={<Building2 className="size-4" />} onClick={() => actions.openProcurement(summary)}>
                {t('PRODUCT_SERVICES.DETAIL.PROCUREMENT')}
              </Button>
            )}
          </div>
        </aside>
      </div>

      {actions.modals}
    </>
  );
}

function Block({ Icon, title, text, children }: { Icon: typeof FileText; title: string; text?: string; children?: ReactNode }) {
  if (!text && !children) return null;
  return (
    <section className="card p-6">
      <h3 className="mb-3 flex items-center gap-2.5 text-lg font-bold">
        <span className="grid size-9 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
          <Icon className="size-5" />
        </span>
        {title}
      </h3>
      {text ? <p className="leading-relaxed whitespace-pre-line text-ink/85">{text}</p> : children}
    </section>
  );
}
