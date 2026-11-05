import { useMemo } from 'react';
import { Link, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Mail, MapPin, Phone, Headset } from 'lucide-react';
import { SocialLinks } from '@/components/ui/SocialLinks';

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
    <footer className="relative mt-20 overflow-hidden bg-gradient-to-br from-brand-950 via-[#0d1b3d] to-brand-900 text-white">
      <div className="pointer-events-none absolute -top-40 -right-40 size-96 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="container-page relative grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1fr_1.3fr_1.2fr]">
        {!isTaxFree && (
          <div>
            <Link to="/" className="mb-5 flex items-center gap-3">
              <img src="/assets/images/icons/logo.svg" alt="" className="size-11" />
              <span className="flex flex-col leading-tight">
                <span className="font-display text-lg font-extrabold">{t('HEADER.LOGO')}</span>
                <span className="text-xs text-white/60">{t('HEADER.LOGOC')}</span>
              </span>
            </Link>
            <ul className="space-y-2.5 text-sm text-white/75">
              <FooterLink to="/open-data/awards">{t('FOOTER.ABOUT')}</FooterLink>
              <FooterLink to="/">{t('FOOTER.LINKS.HOME')}</FooterLink>
              <FooterLink to="/all-services">{t('FOOTER.LINKS.SERVICES')}</FooterLink>
              <FooterLink to="/open-data">{t('NAV.OPEN_DATA')}</FooterLink>
            </ul>
          </div>
        )}

        <div>
          <h4 className="mb-5 text-base font-bold">{t('FOOTER.CONTACTS')}</h4>
          <ul className="space-y-3 text-sm text-white/80">
            <li className="font-semibold text-white">{t('FOOTER.COMPANY')}</li>
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-300" />
              {t('FOOTER.ADDRESS')}
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-brand-300" />
              <a href={`mailto:${contacts.email}`} className="hover:text-white">
                {contacts.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 shrink-0 text-brand-300" />
              <a href={`tel:${contacts.phone}`} className="hover:text-white">
                {contacts.phone}
              </a>
            </li>
            {!isTaxFree && (
              <li className="flex items-center gap-2.5">
                <Headset className="size-4 shrink-0 text-brand-300" />
                {t('FOOTER.CALLCENTER')}
                <a href="tel:+998712023282" className="font-bold text-white">
                  1198
                </a>
              </li>
            )}
          </ul>
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
            <a href={contacts.qrLink} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-xl bg-white p-1.5">
              <img src={contacts.qrImage} alt="QR" className="size-24" loading="lazy" />
            </a>
            <div>
              <p className="mb-2 text-sm font-semibold">{t('QR_PAGE.DESCRIPTION')}</p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs">
                <ArrowLeft className="size-3.5" />
                {t('QR_PAGE.CLICK')}
              </span>
            </div>
          </div>

          <SocialLinks />

          <div className="flex gap-3">
            <StoreBadge href="https://apps.apple.com/uz/app/soliq/id1518038410" label="App Store" />
            <StoreBadge href="https://play.google.com/store/apps/details?id=uz.soliq.mobile" label="Google Play" />
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 text-center text-xs text-white/60 sm:flex-row sm:text-left">
          <p>
            Sayt materiallaridan to‘liq yoki qisman foydalanilganda{' '}
            <a href="https://soliq-servis.uz" target="_blank" rel="noopener" className="font-semibold text-white/85 hover:text-white">
              soliq-servis.uz
            </a>{' '}
            veb-sayti manzili ko‘rsatilishi shart
          </p>
          <a href="https://www.uz/ru/res/visitor/index?id=48134" target="_top" rel="noopener" className="shrink-0 opacity-80 hover:opacity-100">
            <img src={counterUrl} width={88} height={31} alt="Топ рейтинг www.uz" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <li>
      <Link to={to} className="transition hover:pl-1 hover:text-white">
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
      className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold transition hover:bg-white hover:text-brand-900"
    >
      {label}
    </a>
  );
}
