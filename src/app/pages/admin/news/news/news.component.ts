import { LinkifyPipe } from './../../../../pipes/linkify.pipe';
import { Component, AfterViewInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { NewsApi } from '../../../../api/news.api';
import {
  LanguageService,
  AppLanguage,
} from '../../../../services/language.service';
import { Card } from 'primeng/card';
import { Tag } from 'primeng/tag';
import { Paginator } from 'primeng/paginator';
import { ImageModule } from 'primeng/image';
import { SkeletonModule } from 'primeng/skeleton';
import { Button } from 'primeng/button';

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    Card,
    Tag,
    Paginator,
    ImageModule,
    SkeletonModule,
    LinkifyPipe,
    Button,
  ],
  templateUrl: './news.component.html',
  styleUrl: './news.component.css',
})
export class NewsComponent implements AfterViewInit {
  private readonly newsApi = inject(NewsApi);
  private readonly langService = inject(LanguageService);

  readonly EXCERPT_LIMIT = 350;

  getBodyParagraphs(n: any): string[] {
    const paras = (n.body || '').split(/\n+/).filter((p: string) => p.trim());
    if (n._expanded || this.getPlainLength(paras) <= this.EXCERPT_LIMIT) {
      return paras;
    }

    const result: string[] = [];
    let count = 0;
    for (const p of paras) {
      if (count >= this.EXCERPT_LIMIT) break;
      const remaining = this.EXCERPT_LIMIT - count;
      result.push(p.length <= remaining ? p : p.slice(0, remaining) + '…');
      count += p.length;
    }
    return result;
  }

  shouldShowToggle(n: any): boolean {
    const paras = (n.body || '').split(/\n+/).filter((p: string) => p.trim());
    return this.getPlainLength(paras) > this.EXCERPT_LIMIT;
  }

  toggleExpand(n: any) {
    n._expanded = !n._expanded;
  }

  private getPlainLength(paras: string[]): number {
    return paras.join(' ').length;
  }

  news: Array<{
    id: number;
    title: string;
    body: string;
    image?: string;
    date?: string;
    _expanded?: boolean;
  }> = [];

  page = 1;
  limit = 10;
  total = 0;
  loading = false;

  ngAfterViewInit(): void {
    this.loadNews(this.page);
  }

  loadNews(page: number) {
    this.loading = true;

    const lang: AppLanguage = this.langService.getLang();

    this.newsApi.publicListPaged({ page, limit: this.limit }).subscribe({
      next: (res: any) => {
        const payload = res?.data ?? res ?? {};
        const items: any[] = payload.news ?? payload.News ?? [];

        this.total = payload.count ?? payload.Count ?? items.length;
        this.page = page;

        this.news = items.map((n: any) => {
          const title =
            lang === 'ru'
              ? n.title_ru || n.title_uz || n.title_en
              : lang === 'en'
                ? n.title_en || n.title_uz || n.title_ru
                : n.title_uz || n.title_ru || n.title_en;

          const body =
            lang === 'ru'
              ? n.body_ru || n.body_uz || n.body_en
              : lang === 'en'
                ? n.body_en || n.body_uz || n.body_ru
                : n.body_uz || n.body_ru || n.body_en;

          const image =
            lang === 'ru'
              ? n.image_ru || n.image_uz || n.image_en
              : lang === 'en'
                ? n.image_en || n.image_uz || n.image_ru
                : n.image_uz || n.image_ru || n.image_en;

          return {
            id: Number(n.id),
            title: title ?? '',
            body: body ?? '',
            image,
            date: n.created_at || n.createdAt || '',
          };
        });
      },
      error: () => {
        this.news = [];
      },
      complete: () => {
        this.loading = false;
      },
    });
  }

  onPageChange(event: any) {
    this.loadNews(event.page + 1);
  }

  getPreviousDay(dateInput: any): Date {
    const date = new Date(dateInput);
    date.setDate(date.getDate() - 1);
    return date;
  }
}

// import { Component, AfterViewInit, AfterViewChecked, inject, ViewChildren, QueryList, ElementRef, ChangeDetectorRef } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { TranslateModule } from '@ngx-translate/core';
// import { NewsApi } from '../../../../api/news.api';
// import { LanguageService, AppLanguage } from '../../../../services/language.service';
// import { ImageModule } from 'primeng/image';
// import { SkeletonModule } from 'primeng/skeleton';
// import { LinkifyPipe } from './../../../../pipes/linkify.pipe';

// interface NewsBlock { type: 'p' | 'ol'; text?: string; items?: string[]; }

// interface NewsItem {
//   id: number;
//   title: string;
//   body: string;
//   image?: string;
//   date?: string;
//   _expanded?: boolean;
//   _overflowing?: boolean;
// }

// @Component({
//   selector: 'app-news',
//   standalone: true,
//   imports: [CommonModule, TranslateModule, ImageModule, SkeletonModule, LinkifyPipe],
//   templateUrl: './news.component.html',
//   styleUrl: './news.component.css',
// })
// export class NewsComponent implements AfterViewInit, AfterViewChecked {
//   private readonly newsApi = inject(NewsApi);
//   private readonly langService = inject(LanguageService);
//   private readonly cdr = inject(ChangeDetectorRef);

//   @ViewChildren('excerptRef') excerptRefs!: QueryList<ElementRef<HTMLElement>>;

//   readonly CHAR_LIMIT = 390;
//   readonly COLLAPSED_HEIGHT = 160;

//   private checkedIds = new Set<number>();

//   news: NewsItem[] = [];
//   page = 1;
//   limit = 10;
//   total = 0;
//   loading = false;

//   ngAfterViewInit(): void {
//     this.loadNews(this.page);
//   }

//   ngAfterViewChecked(): void {
//     let changed = false;
//     this.excerptRefs?.forEach((ref, idx) => {
//       const n = this.news[idx];
//       if (!n || this.checkedIds.has(n.id)) return;
//       const el = ref.nativeElement;
//       if (el.scrollHeight > 0) {
//         n._overflowing = el.scrollHeight > this.COLLAPSED_HEIGHT + 2;
//         this.checkedIds.add(n.id);
//         changed = true;
//       }
//     });
//     if (changed) this.cdr.detectChanges();
//   }

//   private splitBlocks(body: string): NewsBlock[] {
//     const lines = (body || '').split(/\n+/).map(l => l.trim()).filter(l => l);
//     const blocks: NewsBlock[] = [];
//     let currentList: string[] = [];

//     const flushList = () => {
//       if (currentList.length) {
//         blocks.push({ type: 'ol', items: currentList });
//         currentList = [];
//       }
//     };

//     for (const line of lines) {
//       const m = line.match(/^\d+[.)]\s*(.+)/);
//       if (m) {
//         currentList.push(m[1]);
//       } else {
//         flushList();
//         blocks.push({ type: 'p', text: line });
//       }
//     }
//     flushList();
//     return blocks;
//   }

//   private cutAtWord(text: string, limit: number): string {
//     const slice = text.slice(0, limit);
//     const lastSpace = slice.lastIndexOf(' ');
//     return lastSpace > limit * 0.6 ? slice.slice(0, lastSpace) : slice;
//   }

//   getBodyBlocks(n: NewsItem): NewsBlock[] {
//     const blocks = this.splitBlocks(n.body || '');
//     if (n._expanded) return blocks;

//     const result: NewsBlock[] = [];
//     let count = 0;

//     for (const b of blocks) {
//       if (count >= this.CHAR_LIMIT) break;
//       const remaining = this.CHAR_LIMIT - count;

//       if (b.type === 'p') {
//         const text = b.text || '';
//         if (text.length <= remaining) {
//           result.push({ type: 'p', text });
//           count += text.length;
//         } else {
//           result.push({ type: 'p', text: this.cutAtWord(text, remaining) + '…' });
//           count = this.CHAR_LIMIT;
//         }
//       } else {
//         const items: string[] = [];
//         let used = 0;
//         for (const item of b.items || []) {
//           if (used >= remaining) break;
//           const left = remaining - used;
//           items.push(item.length <= left ? item : this.cutAtWord(item, left) + '…');
//           used += item.length;
//         }
//         if (items.length) result.push({ type: 'ol', items });
//         count += used;
//       }
//     }
//     return result;
//   }

//   toggleExpand(n: NewsItem) {
//     n._expanded = !n._expanded;
//     if (n._expanded) this.checkedIds.delete(n.id);
//   }

//   formatDate(d?: string): string {
//     if (!d) return '';
//     const date = new Date(d);
//     if (isNaN(date.getTime())) return '';
//     return date.toLocaleDateString('uz-UZ', { day: 'numeric', month: 'long', year: 'numeric' });
//   }

//   loadNews(page: number) {
//     this.loading = true;
//     const lang: AppLanguage = this.langService.getLang();

//     this.newsApi.publicListPaged({ page, limit: this.limit }).subscribe({
//       next: (res: any) => {
//         const payload = res?.data ?? res ?? {};
//         const items: any[] = payload.news ?? payload.News ?? [];

//         this.total = payload.count ?? payload.Count ?? items.length;
//         this.page = page;
//         this.checkedIds.clear();

//         this.news = items.map((n: any) => {
//           const title =
//             lang === 'ru' ? n.title_ru || n.title_uz || n.title_en
//             : lang === 'en' ? n.title_en || n.title_uz || n.title_ru
//             : n.title_uz || n.title_ru || n.title_en;

//           const body =
//             lang === 'ru' ? n.body_ru || n.body_uz || n.body_en
//             : lang === 'en' ? n.body_en || n.body_uz || n.body_ru
//             : n.body_uz || n.body_ru || n.body_en;

//           const image =
//             lang === 'ru' ? n.image_ru || n.image_uz || n.image_en
//             : lang === 'en' ? n.image_en || n.image_uz || n.image_ru
//             : n.image_uz || n.image_ru || n.image_en;

//           return {
//             id: Number(n.id),
//             title: title ?? '',
//             body: body ?? '',
//             image,
//             date: n.created_at || n.createdAt || '',
//             _expanded: false,
//             _overflowing: false,
//           };
//         });
//       },
//       error: () => { this.news = []; },
//       complete: () => { this.loading = false; },
//     });
//   }

//   onPageChange(event: any) {
//     this.loadNews(event.page + 1);
//   }
// }
