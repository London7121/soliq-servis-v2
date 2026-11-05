import { Dropdown } from 'antd';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router';
import { useLanguageStore, type Lang } from '@/stores/language.store';

export const LANGUAGES: { code: Lang; label: string; name: string }[] = [
  { code: 'uz', label: 'UZ', name: 'O‘zbekcha' },
  { code: 'ru', label: 'RU', name: 'Русский' },
  { code: 'en', label: 'EN', name: 'English' },
];

/**
 * Til tanlash. EN — alohida inglizcha Tax-Free sayti (/en):
 * EN tanlansa /en ga o'tiladi, /en da turib UZ/RU tanlansa — bosh sahifaga.
 */
export function useChangeLanguage() {
  const setLang = useLanguageStore((s) => s.setLang);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (lang: Lang) => {
    setLang(lang);
    const isEnRoute = pathname === '/en' || pathname.startsWith('/en/');
    if (lang === 'en' && !isEnRoute) navigate('/en');
    if (lang !== 'en' && isEnRoute) navigate('/');
  };
}

export function LanguageSwitcher({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const lang = useLanguageStore((s) => s.lang);
  const changeLanguage = useChangeLanguage();
  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  return (
    <Dropdown
      trigger={['click']}
      menu={{
        selectedKeys: [lang],
        items: LANGUAGES.map((l) => ({
          key: l.code,
          label: (
            <span className="flex min-w-32 items-center justify-between gap-3">
              <span>
                <b className="mr-2">{l.label}</b>
                {l.name}
              </span>
              {l.code === lang && <Check className="size-4 text-brand-600" />}
            </span>
          ),
        })),
        onClick: ({ key }) => changeLanguage(key as Lang),
      }}
    >
      <button
        type="button"
        aria-label="Til / Язык / Language"
        className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-semibold transition ${
          variant === 'dark'
            ? 'bg-white/10 text-white hover:bg-white/20'
            : 'border border-line bg-surface text-ink hover:border-brand-400'
        }`}
      >
        <Globe className="size-4" />
        {current.label}
        <ChevronDown className="size-3.5 opacity-70" />
      </button>
    </Dropdown>
  );
}
