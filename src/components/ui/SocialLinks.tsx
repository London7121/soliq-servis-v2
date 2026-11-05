import type { SVGProps } from 'react';

/**
 * Ijtimoiy tarmoq ikonkalari. lucide brend logolarini bermaydi — shuning uchun oddiy SVG'lar.
 */
type IconProps = SVGProps<SVGSVGElement>;

export const TelegramIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z" />
  </svg>
);

export const InstagramIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
  </svg>
);

export const FacebookIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M14 8h3V4h-3c-2.76 0-5 2.24-5 5v2H6v4h3v9h4v-9h3l1-4h-4V9c0-.55.45-1 1-1z" />
  </svg>
);

export const YoutubeIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15.1V8.9l5.4 3.1-5.4 3.1z" />
  </svg>
);

export const SOCIALS = [
  { href: 'https://www.instagram.com/soliq_servis/', label: 'Instagram', Icon: InstagramIcon },
  { href: 'https://www.fb.com/Soliqpressa/', label: 'Facebook', Icon: FacebookIcon },
  { href: 'https://t.me/soliqservis', label: 'Telegram', Icon: TelegramIcon },
  { href: 'https://www.youtube.com/c/Davlatsoliqqomitasi', label: 'YouTube', Icon: YoutubeIcon },
];

export function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <div className={`flex gap-2.5 ${className}`}>
      {SOCIALS.map(({ href, label, Icon }) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="grid size-10 place-items-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-brand-800"
        >
          <Icon className="size-5" />
        </a>
      ))}
    </div>
  );
}
