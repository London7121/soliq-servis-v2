// import { Component, AfterViewInit, inject } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { AdsPublicService, PublicAd } from './ads-public.service';
// import { TranslateModule } from '@ngx-translate/core';

// @Component({
//   selector: 'app-ads-carousel',
//   standalone: true,
//   imports: [CommonModule,TranslateModule],
//   templateUrl: './ads-carusel.component.html',
//   styleUrl: './ads-carusel.component.css'
// })
// export class AdsCarouselComponent implements AfterViewInit {

//   ads: PublicAd[] = [];
//   private adsService = inject(AdsPublicService);

//   ngAfterViewInit() {
//     this.adsService.loadPublicAds().subscribe(ads => {
//       this.ads = ads;
//     });
//   }
// }

import {
  Component,
  AfterViewInit,
  ElementRef,
  QueryList,
  ViewChildren,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdsPublicService, PublicAd } from './ads-public.service';
import { TranslateModule } from '@ngx-translate/core';
import { AnalyticsService } from '../../services/analytics.service';

@Component({
  selector: 'app-ads-carousel',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './ads-carusel.component.html',
  styleUrl: './ads-carusel.component.css',
})
export class AdsCarouselComponent implements AfterViewInit {
  ads: PublicAd[] = [];

  @ViewChildren('adItem') adItems!: QueryList<ElementRef>;

  private adsService = inject(AdsPublicService);
  private analytics = inject(AnalyticsService);

  ngAfterViewInit() {
    this.adsService.loadPublicAds().subscribe((ads) => {
      this.ads = ads;

      setTimeout(() => {
        this.initObserver();
      });
    });
  }

  initObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const adId = entry.target.getAttribute('data-id');

          this.analytics.trackEvent('ad_view', {
            ad_id: adId,
          });

          observer.unobserve(entry.target);
        }
      });
    });

    this.adItems.forEach((el, index) => {
      const native = el.nativeElement;

      // ad id ni DOM ga qo‘shamiz
      native.setAttribute('data-id', this.ads[index]?.id);

      observer.observe(native);
    });
  }
}
