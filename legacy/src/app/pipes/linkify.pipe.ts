import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

const URL_REGEX = /(https?:\/\/[^\s]+|www\.[^\s]+)/g;

/**
 * Havola oxiridagi tinish belgilari va juftsiz ")" havolaga kirmaydi:
 * "(https://t.me/x/1)." → havola "https://t.me/x/1", qolgani ")." matn bo'lib qoladi.
 * Juft qavslar ("..._(fan)") havola ichida saqlanadi.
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

/** Matnni HTML sifatida emas, oddiy matn sifatida ko'rsatish uchun */
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Oddiy matndagi URL'larni bosiladigan havolaga aylantiradi.
 *
 * Matn API'dan (yangiliklar, e'lonlar) keladi, shuning uchun HTML sifatida ishonilmaydi:
 * har bir bo'lak avval escape qilinadi, faqat shu pipe yasagan <a> teglari HTML bo'lib qoladi.
 * Shu sababli bypassSecurityTrustHtml xavfsiz — unga begona HTML yetib bormaydi.
 */
@Pipe({
  name: 'linkify',
  standalone: true,
})
export class LinkifyPipe implements PipeTransform {
  constructor(private sanitizer: DomSanitizer) {}

  transform(value: string | null | undefined): SafeHtml | string {
    if (!value) return value ?? '';

    let html = '';
    let last = 0;
    for (const match of value.matchAll(URL_REGEX)) {
      const start = match.index ?? 0;
      const [url, trailing] = splitTrailing(match[0]);
      html += escapeHtml(value.slice(last, start));
      // Regex faqat http(s):// yoki www. bilan boshlanadi — javascript: kabi sxemalar o'tmaydi
      const href = url.startsWith('http') ? url : `https://${url}`;
      html +=
        `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" class="text-primary underline">` +
        `${escapeHtml(url)}</a>` +
        escapeHtml(trailing);
      last = start + match[0].length;
    }
    html += escapeHtml(value.slice(last));

    return this.sanitizer.bypassSecurityTrustHtml(html);
  }
}
