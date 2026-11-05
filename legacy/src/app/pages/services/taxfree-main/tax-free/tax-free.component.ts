import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { SafeUrlPipe } from '../../../../pipes/safe-url.pipe';
import { Component, AfterViewInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';

interface TaxFreeBlock {
  icon?: string;
  title: string;
  text?: string;
  items?: string[];
  image?: string;
}
@Component({
  selector: 'app-tax-free',
  standalone: true,
  imports: [TranslateModule, NgFor, SafeUrlPipe, NgIf],
  templateUrl: './tax-free.component.html',
  styleUrl: './tax-free.component.css',
})
export class TaxFreeComponent implements AfterViewInit {
  constructor(private translate: TranslateService) {}

  ngAfterViewInit(): void {
    this.initializeMap();
  }

  private initializeMap(): void {
    const apiKey = this.readGoogleMapsApiKey();
    if (apiKey) {
      this.loadGoogleMaps(apiKey)
        .then(() => this.initGoogleMap())
        .catch(() => this.initLeaflet());
    } else {
      this.initLeaflet();
    }
  }

  private readGoogleMapsApiKey(): string | null {
    const meta = document.querySelector(
      'meta[name="google-maps-api-key"]',
    ) as HTMLMetaElement | null;
    return meta?.content || null;
  }

  private loadGoogleMaps(apiKey: string): Promise<void> {
    return new Promise((resolve, reject) => {
      if ((window as any).google && (window as any).google.maps) {
        resolve();
        return;
      }
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}`;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => reject();
      document.head.appendChild(script);
    });
  }

  private initGoogleMap(): void {
    const el = document.getElementById('taxfree-map');
    if (!el) return;
    const g = (window as any).google;
    const map = new g.maps.Map(el, {
      center: { lat: 41.4, lng: 64.6 },
      zoom: 5,
      mapTypeControl: false,
      streetViewControl: false,
    });
    const locations = this.getTranslatedLocations();
    const bounds = new g.maps.LatLngBounds();
    locations.forEach((loc) => {
      const m = new g.maps.Marker({
        position: { lat: loc.lat, lng: loc.lng },
        map,
        title: loc.title,
      });
      bounds.extend(m.getPosition());
    });
    map.fitBounds(bounds, 40);
  }

  private async initLeaflet(): Promise<void> {
    const el = document.getElementById('taxfree-map');
    if (!el) return;
    await this.loadLeafletAssets();
    const L = (window as any).L;
    const map = L.map(el).setView([41.4, 64.6], 6);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);
    const locations = this.getTranslatedLocations();
    const group: any[] = [];
    locations.forEach((loc) => {
      const marker = L.marker([loc.lat, loc.lng])
        .addTo(map)
        .bindPopup(loc.title);
      group.push(marker.getLatLng());
    });
    const bounds = L.latLngBounds(group);
    map.fitBounds(bounds, { padding: [20, 20] });
    setTimeout(() => map.invalidateSize(), 300);
  }

  private getTranslatedLocations(): Array<{
    title: string;
    lat: number;
    lng: number;
  }> {
    const t = (key: string) => this.translate.instant(key);
    return [
      { title: t('TAXFREE.MAP.TASHKENT'), lat: 41.2579, lng: 69.2817 },
      { title: t('TAXFREE.MAP.SAMARKAND'), lat: 39.7005, lng: 66.983 },
      { title: t('TAXFREE.MAP.BUKHARA'), lat: 39.7767, lng: 64.4833 },
      { title: t('TAXFREE.MAP.FERGANA'), lat: 40.3588, lng: 71.7446 },
      { title: t('TAXFREE.MAP.URGENCH'), lat: 41.5843, lng: 60.6417 },
    ];
  }

  private loadLeafletAssets(): Promise<void> {
    return new Promise((resolve) => {
      // CSS (try unpkg, already lightweight fallback not critical)
      if (!document.querySelector('link[data-leaflet]')) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        link.setAttribute('data-leaflet', '1');
        document.head.appendChild(link);
      }
      // JS with fallback to jsdelivr
      if (!document.querySelector('script[data-leaflet]')) {
        const tryLoad = (srcs: string[]) => {
          if (!srcs.length) {
            resolve();
            return;
          }
          const src = srcs.shift()!;
          const script = document.createElement('script');
          script.src = src;
          script.defer = true;
          script.setAttribute('data-leaflet', '1');
          script.onload = () => resolve();
          script.onerror = () => tryLoad(srcs);
          document.body.appendChild(script);
        };
        tryLoad([
          'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
          'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js',
        ]);
      } else {
        resolve();
      }
    });
  }

  openSite(url: string = 'https://taxfree.soliq.uz/') {
    window.open(url, '_blank');
  }

  hero = {
    title: 'Tax Free — a pleasant bonus for your journey!',
    // title: "TAXFREE.HERO.TITLE",
    intro: [
      'Travelers around the world know that when shopping abroad, it is possible to get a refund of part of the tax paid. This system is called Tax Free. Although it works differently in different countries, its goal is the same — to reduce tourists’ expenses and encourage more shopping.',
      // "TAXFREE.HERO.INTRO"
    ],
    video:
      'https://cdn.soliqservis.uz/service/videos/61ac00b9-e175-4658-b03d-2856057dcf2b.mp4',
  };

  sections = [
    {
      title: 'What is Tax Free?',
      // title: "TAXFREE.SECTIONS.WHAT.TITLE",
      paragraphs: [
        'Tax Free is a system that allows foreign tourists to receive a refund of value-added tax (VAT) on goods purchased abroad.',
        // "TAXFREE.SECTIONS.WHAT.P1"
      ],
    },
    {
      title: 'Why is it popular among tourists?',
      // title: "TAXFREE.SECTIONS.WHY_POPULAR.TITLE",
      bullets: [
        'Lower shopping costs.',
        'A pleasant feeling of getting money back.',
        'Affordable prices for branded products.',
        // "TAXFREE.SECTIONS.WHY_POPULAR.B1",
        // "TAXFREE.SECTIONS.WHY_POPULAR.B2",
        // "TAXFREE.SECTIONS.WHY_POPULAR.B3"
      ],
    },
    {
      title: 'How does Tax Free work?',
      // title: "TAXFREE.SECTIONS.HOW_IT_WORKS.TITLE",
      steps: [
        'Purchase goods in a VAT-registered store.',
        'Receive a receipt with a QR code.',
        'Register at the airport before departure.',
        // "TAXFREE.SECTIONS.HOW_IT_WORKS.S1",
        // "TAXFREE.SECTIONS.HOW_IT_WORKS.S2",
        // "TAXFREE.SECTIONS.HOW_IT_WORKS.S3"
      ],
    },
    {
      title: 'Who can use Tax Free?',
      // title: 'TAXFREE.SECTIONS.WHO_CAN_USE.TITLE',
      bullets: [
        'Foreign tourists.',
        'Goods must not be used in the country of purchase.',
        'Purchase amount must exceed the minimum threshold.',
        // 'TAXFREE.SECTIONS.WHO_CAN_USE.B1',
        // 'TAXFREE.SECTIONS.WHO_CAN_USE.B2',
        // 'TAXFREE.SECTIONS.WHO_CAN_USE.B3',
      ],
    },
    {
      title: 'Why do countries implement Tax Free?',
      // title: 'TAXFREE.SECTIONS.WHY_COUNTRIES.TITLE',
      bullets: [
        'Tourists spend more money.',
        'Tourism attractiveness increases.',
        // 'TAXFREE.SECTIONS.WHY_COUNTRIES.B1',
        // 'TAXFREE.SECTIONS.WHY_COUNTRIES.B2',
      ],
    },
    {
      title: 'Tax Free — a great opportunity for tourists',
      // title: 'TAXFREE.SECTIONS.CONCLUSION.TITLE',
      paragraphs: [
        'Always ask for a QR-coded receipt and register for Tax Free when shopping abroad.',
      ],
      // paragraphs: ['TAXFREE.SECTIONS.CONCLUSION.P1'],
    },
  ];

  mainVideo = {
    title: 'Tax Free — Asosiy video yo‘riqnoma',
    url: 'https://cdn.soliqservis.uz/service/videos/453d0516-b324-4596-a5f4-45d597a3d508.mp4',
  };

  title = 'Additional information';
  extraInfo =
    'The documents below provide detailed information about the Tax Free system, applicable procedures, and requirements for tourists.';
  // title = 'TAXFREE.EXTRA_TITLE';
  // extraInfo = 'TAXFREE.EXTRA_INFO';

  docs = [
    {
      title: 'VAT refund procedure',
      // title: 'TAXFREE.DOCS.VAT_REFUND',
      link: 'assets/pdf/qqs.pdf',
    },
    {
      title: 'Tax Free in the mobile application',
      // title: 'TAXFREE.DOCS.MOBILE_APP',
      link: 'assets/pdf/taxfree_ilova.pdf',
    },
    {
      title: 'Decision on Tax Free',
      // title: 'TAXFREE.DOCS.DECISION',
      link: 'assets/pdf/taxfree_qaror.pdf',
    },
  ];
}
