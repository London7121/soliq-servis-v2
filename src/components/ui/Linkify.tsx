import type { ReactNode } from 'react';

const URL_REGEX = /(https?:\/\/[^\s]+|www\.[^\s]+)/g;

/**
 * Havola oxiridagi tinish belgilari va juftsiz ")" havolaga kirmaydi:
 * "(https://t.me/x/1)." → havola "https://t.me/x/1", qolgani ")." matn bo'lib qoladi.
 */
function splitTrailing(url: string): [string, string] {
  let end = url.length;
  while (end > 0) {
    const ch = url[end - 1];
    const body = url.slice(0, end);
    const unmatchedClose = ch === ')' && body.split('(').length < body.split(')').length;
    if (/[.,;:!?'"»”]/.test(ch) || unmatchedClose) end--;
    else break;
  }
  return [url.slice(0, end), url.slice(end)];
}

/**
 * Oddiy matndagi URL'larni bosiladigan havolaga aylantiradi.
 * HTML ishlatilmaydi — matn React elementlariga bo'linadi, shuning uchun XSS xavfi yo'q.
 */
export function Linkify({ text }: { text: string | null | undefined }) {
  if (!text) return null;

  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(URL_REGEX)) {
    const start = match.index ?? 0;
    const [url, trailing] = splitTrailing(match[0]);
    parts.push(text.slice(last, start));
    parts.push(
      <a
        key={start}
        href={url.startsWith('http') ? url : `https://${url}`}
        target="_blank"
        rel="noopener noreferrer"
        className="break-all text-brand-600 underline underline-offset-2 hover:text-brand-700 dark:text-brand-400"
      >
        {url}
      </a>,
    );
    parts.push(trailing);
    last = start + match[0].length;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}
