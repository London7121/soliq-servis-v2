import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Mail, MapPin, Phone, Headset, Smartphone } from 'lucide-react';
import { promptInstall, subscribeInstall } from '@/lib/pwa';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { Girih, OrnamentRule } from '@/components/ui/Ornament';

/** Tax-Free sahifalarida footerda Tax-Free aloqa ma'lumotlari ko'rsatiladi */
const CONTACTS = {
  default: {
    phone: '+998712023282',
    email: 'servis@soliq.uz',
    qrLink: 'https://soliqservis.taplink.ws/?from=qr',
    qrImage: 'https://cdn.soliqservis.uz/service/qr-code/abfbbfaf-f109-4288-af1a-3ffa8dd429dd.png',
  },
  taxFree: {
    phone: '+998712023212',
    email: 'Taxfree@soliqservis.uz',
    qrLink: 'https://taplink.cc/taxfreeuzbekistan',
    qrImage: 'https://cdn.soliqservis.uz/service/taxfree/9e9d67d4-c8bc-4488-a468-d8ca7b740f1e.png',
  },
};

/** www.uz reyting hisoblagichi */
function useWwwUzCounter() {
  return useMemo(() => {
    document.cookie = 'smart_top=1; path=/';
    const params = new URLSearchParams({
      id: '48134',
      r: document.referrer || '',
      pg: window.location.href,
      c: document.cookie ? 'Y' : 'N',
      j: 'N',
      wh: `${screen.width}x${screen.height}`,
      px: String(screen.colorDepth || screen.pixelDepth || ''),
      js: '1.3',
      col: 'D0D0CF',
      t: 'ffffff',
      p: '24211D',
    });
    return `https://cnt0.www.uz/counter/collect?${params.toString()}`;
  }, []);
}

export function Footer() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const isTaxFree = pathname.includes('/tax-free');
  const contacts = isTaxFree ? CONTACTS.taxFree : CONTACTS.default;
  const counterUrl = useWwwUzCounter();

  return (
    <footer className="relative mt-24 overflow-hidden bg-brand-950 text-white">
      <Girih className="text-white/[0.045]" fade="radial" size={96} />
      {/* tilla hoshiya */}
      <div aria-hidden className="relative h-[3px] bg-gradient-to-r from-tilla-500 via-tilla-300 to-tilla-500" />

      <div className="container-page relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.1fr_1.2fr_1.2fr]">
        {!isTaxFree && (
          <div>
            <Link to="/" className="mb-6 flex items-center gap-3">
              <img src="/assets/images/icons/logo.svg" alt="" className="size-11" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl font-semibold">{t('HEADER.LOGO')}</span>
                <span className="mt-1 text-[0.68rem] tracking-[0.14em] text-white/55 uppercase">{t('HEADER.LOGOC')}</span>
              </span>
            </Link>
            <OrnamentRule className="mb-6" />
            <ul className="space-y-3 text-sm text-white/75">
              <FooterLink to="/open-data/awards">{t('FOOTER.ABOUT')}</FooterLink>
              <FooterLink to="/">{t('FOOTER.LINKS.HOME')}</FooterLink>
              <FooterLink to="/all-services">{t('FOOTER.LINKS.SERVICES')}</FooterLink>
              <FooterLink to="/open-data">{t('NAV.OPEN_DATA')}</FooterLink>
            </ul>
          </div>
        )}

        <div>
          <FooterHeading>{t('FOOTER.CONTACTS')}</FooterHeading>
          <ul className="space-y-4 text-sm text-white/80">
            <li className="font-display text-base font-semibold text-white">{t('FOOTER.COMPANY')}</li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-tilla-300" />
              {t('FOOTER.ADDRESS')}
            </li>
            <li className="flex items-center gap-3">
              <Mail className="size-4 shrink-0 text-tilla-300" />
              <a href={`mailto:${contacts.email}`} className="transition hover:text-tilla-200">
                {contacts.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="size-4 shrink-0 text-tilla-300" />
              <a href={`tel:${contacts.phone}`} className="transition hover:text-tilla-200">
                {contacts.phone}
              </a>
            </li>
            {!isTaxFree && (
              <li className="flex items-center gap-3">
                <Headset className="size-4 shrink-0 text-tilla-300" />
                {t('FOOTER.CALLCENTER')}
                <a href="tel:+998712023282" className="font-display text-lg font-semibold text-tilla-200 hover:text-tilla-100">
                  1198
                </a>
              </li>
            )}
          </ul>
        </div>

        <div className="space-y-7">
          <a
            href={contacts.qrLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-tilla-400/50"
          >
            <span className="shrink-0 rounded-lg bg-white p-1.5">
              <img src={contacts.qrImage} alt="QR" className="size-24" loading="lazy" />
            </span>
            <span>
              <span className="mb-2 block text-sm font-medium">{t('QR_PAGE.DESCRIPTION')}</span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-tilla-300">
                <ArrowLeft className="size-3.5 transition group-hover:-translate-x-1" />
                {t('QR_PAGE.CLICK')}
              </span>
            </span>
          </a>

          <SocialLinks />

          <InstallButton />

          <div className="flex gap-3">
            <StoreBadge href="https://apps.apple.com/uz/app/soliq/id1518038410" label="App Store" />
            <StoreBadge href="https://play.google.com/store/apps/details?id=uz.soliq.mobile" label="Google Play" />
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 text-center text-xs text-white/55 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {t('FOOTER.COMPANY')}. {t('UI.COPYRIGHT_1')}{' '}
            <a href="https://soliq-servis.uz" target="_blank" rel="noopener" className="font-semibold text-white/80 hover:text-tilla-200">
              soliq-servis.uz
            </a>{' '}
            {t('UI.COPYRIGHT_2')}
          </p>
          <a href="https://www.uz/ru/res/visitor/index?id=48134" target="_top" rel="noopener" className="shrink-0 opacity-70 hover:opacity-100">
            <img src={counterUrl} width={88} height={31} alt="Топ рейтинг www.uz" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return <h4 className="mb-6 font-sans text-xs font-semibold tracking-[0.16em] text-tilla-300 uppercase">{children}</h4>;
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <li>
      <Link to={to} className="group inline-flex items-center gap-2 transition hover:text-white">
        <span aria-hidden className="size-1 rotate-45 bg-tilla-400/60 transition group-hover:bg-tilla-300" />
        {children}
      </Link>
    </li>
  );
}

function StoreBadge({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-lg border border-white/15 px-4 py-2 text-sm font-semibold transition hover:border-tilla-300 hover:bg-tilla-300 hover:text-brand-950"
    >
      {label}
    </a>
  );
}

/** "Saytni telefonga o'rnatish" — faqat brauzer buni taklif qila olganda ko'rinadi (PWA) */
function InstallButton() {
  const { t } = useTranslation();
  const [available, setAvailable] = useState(false);
  useEffect(() => subscribeInstall(setAvailable), []);
  if (!available) return null;
  return (
    <button
      type="button"
      onClick={() => void promptInstall()}
      className="flex w-full items-center gap-3 rounded-xl border border-tilla-400/50 bg-white/[0.04] p-4 text-left transition hover:border-tilla-300 hover:bg-white/[0.08]"
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-tilla-300 text-brand-950">
        <Smartphone className="size-5" />
      </span>
      <span>
        <span className="block text-sm font-semibold">{t('PWA.INSTALL')}</span>
        <span className="block text-xs text-white/60">{t('PWA.INSTALL_HINT')}</span>
      </span>
    </button>
  );
}
