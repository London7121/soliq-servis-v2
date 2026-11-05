import type { ReactNode } from 'react';

const PHONE_REGEX = /(\+?\d[\d\s()-]{5,}\d)/g;

/** Matndagi telefon raqamlarini `tel:` havolasiga aylantiradi (HTML ishlatmasdan) */
export function PhoneLinks({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(PHONE_REGEX)) {
    const start = match.index ?? 0;
    parts.push(text.slice(last, start));
    parts.push(
      <a key={start} href={`tel:${match[0].replace(/[^\d+]/g, '')}`} className="font-semibold underline underline-offset-2">
        {match[0]}
      </a>,
    );
    last = start + match[0].length;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}
