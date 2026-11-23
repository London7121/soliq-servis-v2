import { useTranslation } from 'react-i18next';
import { Download } from 'lucide-react';

/** Ism-familiya bosh harflari lojuvard rombda (surati yo'q a'zolar uchun) */
export function Monogram({ name, large = false }: { name: string; large?: boolean }) {
  const initials = name
    .replace(/[“”"«»]/g, '')
    .split(/[\s.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');
  return (
    <span className={`grid shrink-0 rotate-45 place-items-center rounded-lg bg-brand-900 ring-1 ring-tilla-400/50 ${large ? 'size-14' : 'size-11'}`}>
      <span className={`-rotate-45 font-display font-semibold text-tilla-200 ${large ? 'text-lg' : 'text-sm'}`}>{initials}</span>
    </span>
  );
}

/** Ro'yxat faylini yuklab olish tugmasi */
export function DownloadButton({ href, fileName, label }: { href: string; fileName?: string; label?: string }) {
  const { t } = useTranslation();
  return (
    <a
      href={href}
      download={fileName}
      className="mt-8 inline-flex items-center gap-2 rounded-lg bg-brand-900 px-5 py-3 font-semibold text-white transition hover:bg-brand-700"
    >
      <Download className="size-5 text-tilla-200" />
      {label ?? t('OPEN_DATA.DOWNLOAD_LIST')}
    </a>
  );
}
