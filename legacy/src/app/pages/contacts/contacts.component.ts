import { Component, AfterViewInit, OnDestroy, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, DOCUMENT } from '@angular/common';
import { CommonModule } from '@angular/common';
import { NbIconModule } from '@nebular/theme';
import { NbEvaIconsModule } from '@nebular/eva-icons';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-contacts',
  standalone: true,
  imports: [CommonModule, NbIconModule, NbEvaIconsModule, TranslateModule],
  templateUrl: './contacts.component.html',
  styleUrl: './contacts.component.css'
})
export class ContactsComponent implements AfterViewInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private document = inject(DOCUMENT);
  private mapCleanup?: () => void;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const target = this.document.getElementById('contacts-map');
    if (!target) return;
    this.initLeafletMap();
  }

  ngOnDestroy(): void {
    if (this.mapCleanup) this.mapCleanup();
  }

  private initLeafletMap() {
    const target = this.document.getElementById('contacts-map');
    if (!target) return;

    const L = (window as any).L;

    if (!L) {
      const link = this.document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      this.document.head.appendChild(link);

      const script = this.document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.onload = () => this.initLeafletMap();
      this.document.body.appendChild(script);

      this.mapCleanup = () => {
        link.remove();
        script.remove();
      };
      return;
    }

    const position: [number, number] = [41.295815, 69.2181183];

    const map = L.map(target, {
      zoomControl: true,
      attributionControl: false
    }).setView(position, 17);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19
    }).addTo(map);

    L.marker(position)
      .addTo(map)
      .bindPopup('<b>Soliqservis</b><br>ул. Мукими 166, Ташкент')
      .openPopup();

    this.mapCleanup = () => {
      map.remove();
    };
  }

}


