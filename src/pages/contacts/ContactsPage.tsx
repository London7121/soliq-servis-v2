import { useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, Clock, Copy, Headset, Mail, MapPin, Navigation, Phone, PhoneCall, type LucideIcon } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { OsmEmbed, mapLinks } from '@/components/ui/OsmEmbed';
import { Reveal } from '@/components/ui/Reveal';
import { Girih } from '@/components/ui/Ornament';
import { SOCIALS } from '@/components/ui/SocialLinks';
import { useServerClock } from '@/hooks/useServerClock';

/** Bosh ofis: Toshkent, Muqimiy ko'chasi 166 */
const OFFICE = { lat: 41.295815, lng: 69.2181183 };
const OFFICE_QUERY = `${OFFICE.lat},${OFFICE.lng}`;

/** Ish vaqti (Toshkent): Du–Ju 9:00–18:00, tushlik 13:00–14:00 */
const OPEN_H = 9;
const CLOSE_H = 18;
const LUNCH_H = 13;

type OfficeStatus = 'open' | 'lunch' | 'closed';

function officeStatus(weekday: number, hour: number): { status: OfficeStatus; next: 'today' | 'tomorrow' | 'monday' } {
  const workday = weekday >= 1 && weekday <= 5;
  if (workday && hour >= OPEN_H && hour < CLOSE_H) return { status: hour === LUNCH_H ? 'lunch' : 'open', next: 'today' };
  if (workday && hour < OPEN_H) return { status: 'closed', next: 'today' };
  // Ish kuni tugagan yoki dam olish: juma kechqurun va shanba → dushanba; yakshanba va Du–Pa kechqurun → ertaga
  return { status: 'closed', next: weekday === 5 || weekday === 6 ? 'monday' : 'tomorrow' };
}

export default function ContactsPage() {
  const { t } = useTranslation();
  const clock = useServerClock();
  const { status, next } = officeStatus(clock.weekday, Number(clock.hour));
  const days = t('CONTACTS.DAYS', { returnObjects: true }) as string[];

  const rows: { Icon: LucideIcon; label: string; value: string; href?: string; copy?: string; extra?: ReactNode }[] = [
    {
      Icon: MapPin,
      label: t('CONTACTS.ADDRESS'),
      value: t('FOOTER.ADDRESS'),
      copy: t('FOOTER.ADDRESS'),
      extra: (
        <span className="mt-2 flex flex-wrap gap-2">
          <MapLink href={mapLinks.google(OFFICE_QUERY)} label="Google Maps" />
          <MapLink href={mapLinks.yandex(OFFICE_QUERY)} label="Yandex Maps" />
        </span>
      ),
    },
    { Icon: Mail, label: 'E-mail', value: 'servis@soliq.uz', href: 'mailto:servis@soliq.uz', copy: 'servis@soliq.uz' },
    { Icon: Phone, label: t('CONTACTS.PHONE'), value: '+998 71 202 32 82', href: 'tel:+998712023282', copy: '+998712023282' },
  ];

  return (
    <>
      <PageHero
        title={t('CONTACTS.TITLE')}
        subtitle={t('CONTACTS.SUBTITLE')}
        eyebrow={t('FOOTER.COMPANY')}
        icon={PhoneCall}
        breadcrumbs={[{ label: t('CONTACTS.TITLE') }]}
      />

      <section className="container-page mt-12 grid gap-6 lg:grid-cols-[1fr_1.15fr]">
        {/* ── Call-markaz: katta raqam ── */}
        <Reveal className="relative overflow-hidden rounded-2xl bg-brand-900 p-8 text-white md:p-10 dark:bg-brand-800">
          <Girih className="text-white/[0.06]" fade="radial" size={64} />
          <span aria-hidden className="absolute -top-24 -right-24 size-72 rounded-full bg-tilla-400/20 blur-3xl" />
          <div className="relative">
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-tilla-300 uppercase">
              <Headset className="size-4" />
              {t('CONTACTS.CALLCENTER')}
            </p>
            <a href="tel:1198" className="group mt-4 block w-fit">
              <span className="contact-big block font-display text-[6.5rem] leading-none font-semibold tracking-tight md:text-[8.5rem]">1198</span>
            </a>
            <p className="mt-4 max-w-sm text-white/70">{t('CONTACTS.CALL_HINT')}</p>
            <a
              href="tel:1198"
              className="relative mt-8 inline-flex items-center gap-3 rounded-full bg-tilla-400 py-3 pr-6 pl-3 font-semibold text-brand-950 transition hover:bg-tilla-300"
            >
              <span className="contact-ping relative grid size-9 place-items-center rounded-full bg-brand-950 text-tilla-300">
                <PhoneCall className="size-4" />
              </span>
              {t('CONTACTS.CALL')}
            </a>
          </div>
        </Reveal>

        {/* ── Manzil, pochta, telefon + ish vaqti ── */}
        <div className="grid gap-4">
          {rows.map((row, i) => (
            <Reveal key={row.label} delay={60 + i * 60} className="group flex items-start gap-4 rounded-2xl border border-line bg-surface p-5 transition hover:border-tilla-300 hover:shadow-[var(--shadow-card-hover)]">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-900 text-tilla-200 transition group-hover:rotate-[-6deg] dark:bg-brand-700">
                <row.Icon className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold tracking-wider text-muted uppercase">{row.label}</span>
                {row.href ? (
                  <a href={row.href} className="mt-1 block font-display text-lg font-semibold text-ink transition hover:text-brand-700 dark:hover:text-tilla-200">
                    {row.value}
                  </a>
                ) : (
                  <span className="mt-1 block font-display text-lg leading-snug font-semibold text-ink">{row.value}</span>
                )}
                {row.extra}
              </span>
              {row.copy && <CopyButton text={row.copy} />}
            </Reveal>
          ))}

          {/* Ish vaqti — jonli holat */}
          <Reveal delay={260} className="rounded-2xl border border-line bg-surface p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="flex items-center gap-2 text-xs font-semibold tracking-wider text-muted uppercase">
                <Clock className="size-4 text-tilla-500" />
                {t('CONTACTS.HOURS')}
              </span>
              <span
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${
                  status === 'open'
                    ? 'bg-firuza-400/15 text-firuza-700 dark:text-firuza-300'
                    : status === 'lunch'
                      ? 'bg-tilla-400/15 text-tilla-700 dark:text-tilla-300'
                      : 'bg-line/70 text-muted'
                }`}
              >
                <span className={`status-dot size-2 rounded-full ${status === 'open' ? 'is-live bg-firuza-500' : status === 'lunch' ? 'bg-tilla-500' : 'bg-muted'}`} />
                {status === 'open'
                  ? t('CONTACTS.OPEN_NOW', { time: `${CLOSE_H}:00` })
                  : status === 'lunch'
                    ? t('CONTACTS.LUNCH_NOW', { time: `${LUNCH_H + 1}:00` })
                    : t(`CONTACTS.CLOSED_${next.toUpperCase()}`, { time: `${OPEN_H}:00` })}
              </span>
            </div>
            <div className="mt-4 grid grid-cols-7 gap-1.5">
              {[1, 2, 3, 4, 5, 6, 0].map((d) => {
                const today = d === clock.weekday;
                const work = d >= 1 && d <= 5;
                return (
                  <span
                    key={d}
                    className={`rounded-lg py-2 text-center text-xs font-semibold transition ${
                      today ? 'bg-brand-900 text-white ring-2 ring-tilla-400 dark:bg-brand-700' : work ? 'bg-surface-2 text-ink' : 'bg-surface-2/50 text-muted/60'
                    }`}
                  >
                    {days[d]}
                    <span className={`mt-0.5 block text-[10px] font-normal ${today ? 'text-white/70' : 'text-muted'}`}>{work ? '9–18' : '—'}</span>
                  </span>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Xarita + shisha kartochka ── */}
      <section className="container-page mt-12">
        <div className="relative overflow-hidden rounded-2xl border border-line">
          <OsmEmbed {...OFFICE} title={t('CONTACTS.ON_MAP')} className="h-[480px] !rounded-none !border-0" />
          <div className="glass-light pointer-events-auto absolute top-4 left-4 max-w-xs rounded-2xl p-5 md:top-6 md:left-6">
            <p className="text-xs font-semibold tracking-[0.16em] text-tilla-700 uppercase dark:text-tilla-300">{t('CONTACTS.OFFICE')}</p>
            <p className="mt-2 font-display text-lg leading-snug font-semibold text-ink">{t('FOOTER.ADDRESS')}</p>
            <a
              href={mapLinks.google(OFFICE_QUERY)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-800"
            >
              <Navigation className="size-4 text-tilla-300" />
              {t('CONTACTS.DIRECTIONS')}
            </a>
          </div>
        </div>
      </section>

      {/* ── Ijtimoiy tarmoqlar ── */}
      <section className="container-page mt-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SOCIALS.map(({ href, label, Icon }, i) => (
            <Reveal key={href} delay={i * 60}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-tile group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-line bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:border-transparent hover:text-white"
                data-net={label.toLowerCase()}
              >
                <span className="relative grid size-12 place-items-center rounded-xl bg-surface-2 text-ink transition group-hover:bg-white/15 group-hover:text-white">
                  <Icon className="size-6" />
                </span>
                <span className="relative">
                  <span className="block font-display text-lg font-semibold">{label}</span>
                  <span className="block text-sm text-muted transition group-hover:text-white/75">{t('CONTACTS.FOLLOW')}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

function MapLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs font-semibold text-ink/80 transition hover:border-tilla-400 hover:text-brand-700 dark:hover:text-tilla-200"
    >
      <Navigation className="size-3 text-tilla-500" />
      {label}
    </a>
  );
}

/** Nusxalash: 1.6 s davomida "Nusxalandi" belgisi */
function CopyButton({ text }: { text: string }) {
  const { t } = useTranslation();
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      window.setTimeout(() => setDone(false), 1600);
    } catch {
      /* clipboard ruxsat berilmagan — jim */
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={done ? t('CONTACTS.COPIED') : t('CONTACTS.COPY')}
      title={done ? t('CONTACTS.COPIED') : t('CONTACTS.COPY')}
      className={`grid size-9 shrink-0 place-items-center rounded-lg border transition ${
        done ? 'border-firuza-400 bg-firuza-400/10 text-firuza-600' : 'border-line text-muted hover:border-tilla-400 hover:text-ink'
      }`}
    >
      {done ? <Check className="size-4" /> : <Copy className="size-4" />}
    </button>
  );
}
