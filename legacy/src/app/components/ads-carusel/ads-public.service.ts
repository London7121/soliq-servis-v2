import { Injectable, inject } from '@angular/core';
import { AdsApi } from '../../api/ads.api';
import { TranslateService } from '@ngx-translate/core';
import { map } from 'rxjs/operators';

export interface PublicAd {
  id: number;
  image: string;
  url?: string;
}

@Injectable({ providedIn: 'root' })
export class AdsPublicService {
  private adsApi = inject(AdsApi);
  private translate = inject(TranslateService);

  loadPublicAds() {
    return this.adsApi.listPublic({ page: 1, limit: 20 }).pipe(
      map((res: any) => {
        const payload = res?.data ?? res ?? {};
        const items =
          (payload.advertisements ??
            payload.Rows ??
            payload.ads ??
            payload.content ??
            []) as any[];

        const lang = (this.translate.currentLang || 'ru').toLowerCase();

        const ads = items
          .map((it: any, idx: number) => {
            const image =
              it[`image_${lang}`] ||
              it.image_ru ||
              it.image_uz ||
              it.image_en;

            if (!this.isImage(image)) return null;

            return {
              id: it.id ?? idx,
              image,
              url: it.url || undefined
            } as PublicAd;
          })
          .filter(Boolean) as PublicAd[];

        return ads.length ? ads : this.getFallback();
      })
    );
  }

  private isImage(src?: string): boolean {
    if (!src) return false;
    if (src.startsWith('data:image')) return true;
    return /\.(png|jpe?g|gif|webp|svg)$/i.test(src);
  }

  private getFallback(): PublicAd[] {
    return [
      { id: 1, image: 'https://picsum.photos/seed/ad1/200/140', url: 'https://soliq.uz' },
      { id: 2, image: 'https://picsum.photos/seed/ad2/200/140', url: 'https://my.soliq.uz' },
      { id: 3, image: 'https://picsum.photos/seed/ad3/200/140', url: 'https://soliq.uz/services' }
    ];
  }
}
