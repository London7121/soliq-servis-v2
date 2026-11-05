import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { DEFAULT_SEO, NOINDEX_PREFIXES, SEO_PAGES, SITE_NAME, SITE_ORIGIN } from './seo.config';

/**
 * Har bir sahifaga o'z <title>, description, canonical, og:* va robots teglarini qo'yadi.
 * Ilgari hamma sahifada bir xil title va bosh sahifaga ko'rsatuvchi canonical turardi —
 * Google boshqa sahifalarni bosh sahifaning nusxasi deb hisoblardi.
 * Ma'lumot: seo.config.ts.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly router = inject(Router);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  init(): void {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => this.apply(e.urlAfterRedirects));
  }

  private apply(url: string): void {
    const path = this.normalize(url);
    const entry = SEO_PAGES[path];
    const pageTitle = entry?.title ?? DEFAULT_SEO.title;
    const title = pageTitle === DEFAULT_SEO.title ? pageTitle : `${pageTitle} — ${SITE_NAME}`;
    const description = entry?.description ?? DEFAULT_SEO.description;
    const canonical = SITE_ORIGIN + path;
    const noindex = NOINDEX_PREFIXES.some((p) => path === p || path.startsWith(p.endsWith('/') ? p : p + '/'));

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'robots', content: noindex ? 'noindex, nofollow' : 'index, follow' });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: canonical });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.setCanonical(canonical);
  }

  /** "/news?page=2#x" → "/news", "/open-data/" → "/open-data" */
  private normalize(url: string): string {
    const path = url.split(/[?#]/)[0] || '/';
    return path.length > 1 ? path.replace(/\/+$/, '') : '/';
  }

  private setCanonical(href: string): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.rel = 'canonical';
      this.document.head.appendChild(link);
    }
    link.href = href;
  }
}
