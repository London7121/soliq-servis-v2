import { User } from 'lucide-react';

/** Eski versiyada surat bo'lmaganda qo'yilgan umumiy siluet rasmi */
const PLACEHOLDER = 'https://i.pinimg.com/736x/9f/35/00/9f3500cd9b6727a0e63ac2f36ca51ce5.jpg';

export const hasPhoto = (src?: string) => !!src && src !== PLACEHOLDER;

/** Xodim surati; surat bo'lmasa — ism bosh harflari yoki ikonka */
export function PersonPhoto({ src, name, className = '' }: { src?: string; name?: string; className?: string }) {
  if (hasPhoto(src)) {
    return <img src={src} alt={name ?? ''} loading="lazy" className={`object-cover object-top ${className}`} />;
  }
  const initials = (name ?? '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');
  return (
    <div className={`grid place-items-center bg-gradient-to-br from-brand-100 to-sky-100 text-brand-700 dark:from-brand-900 dark:to-brand-800 dark:text-brand-200 ${className}`}>
      {initials ? <span className="font-display text-4xl font-extrabold">{initials}</span> : <User className="size-1/3" />}
    </div>
  );
}
