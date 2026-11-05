import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Headset, Home, Mail, Phone, type LucideIcon } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { OsmEmbed } from '@/components/ui/OsmEmbed';
import { Reveal } from '@/components/ui/Reveal';

/** Bosh ofis: Toshkent, Muqimiy ko'chasi 166 */
const OFFICE = { lat: 41.295815, lng: 69.2181183 };

export default function ContactsPage() {
  const { t } = useTranslation();

  const cards: { Icon: LucideIcon; title: string; body: ReactNode }[] = [
    {
      Icon: Home,
      title: t('CONTACTS.ADDRESS'),
      body: (
        <>
          {t('FOOTER.COMPANY')}
          <br />
          {t('FOOTER.ADDRESS')}
        </>
      ),
    },
    { Icon: Mail, title: 'E-mail', body: <a href="mailto:servis@soliq.uz">servis@soliq.uz</a> },
    { Icon: Phone, title: t('CONTACTS.PHONE'), body: <a href="tel:+998712023282">+998 71 202 32 82</a> },
    { Icon: Headset, title: t('CONTACTS.CALLCENTER'), body: <a href="tel:1198" className="text-2xl font-extrabold">1198</a> },
  ];

  return (
    <>
      <PageHero title={t('CONTACTS.TITLE')} subtitle={t('CONTACTS.SUBTITLE')} breadcrumbs={[{ label: t('NAV.CONTACTS') }]} />

      <section className="container-page mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ Icon, title, body }, i) => (
          <Reveal key={title} delay={i * 60} className="card card-hover p-6">
            <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
              <Icon className="size-6" />
            </span>
            <h3 className="mb-1.5 text-sm font-semibold text-muted">{title}</h3>
            <div className="font-semibold text-ink [&_a:hover]:text-brand-600">{body}</div>
          </Reveal>
        ))}
      </section>

      <section className="container-page mt-12">
        <h2 className="mb-5 text-2xl font-extrabold">{t('CONTACTS.ON_MAP')}</h2>
        <OsmEmbed {...OFFICE} title={t('CONTACTS.ON_MAP')} className="h-[440px]" />
      </section>
    </>
  );
}
