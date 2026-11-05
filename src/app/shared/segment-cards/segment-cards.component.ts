import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CardModule } from 'primeng/card';
import { ListboxModule } from 'primeng/listbox';
import { ButtonModule } from 'primeng/button';
import { PanelModule } from 'primeng/panel';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-segment-cards',
  standalone: true,
  imports: [
    TranslateModule,
    CardModule,
    ListboxModule,
    ButtonModule,
    PanelModule,
    NgFor,
    NgIf
],
  templateUrl: './segment-cards.component.html',
  styleUrl: './segment-cards.component.css',
})
export class SegmentCardsComponent {
  activeIndex: number | null = null;

  segments = [
    {
      titleKey: 'NAV.INDIVIDUALS',
      subKey: 'HOME.DD.PERSONAL',
      appKey: 'NAV.MOBILE-APP',
      image: 'assets/images/segment/image 4.png',
      services: [
        {
          icon: 'assets/icons/segment-icons/Soliqni_tolash.svg',
          labelKey: 'HOME.DD.PAY_TAXES',
          link: 'https://esi.uz/oauth2/authorize?...',
        },
        {
          icon: 'assets/icons/segment-icons/JShShIR.svg',
          labelKey: 'HOME.DD.KPP',
          link: 'https://my3.soliq.uz/individual/cabinet/find-tin/home',
        },
        {
          icon: 'assets/icons/segment-icons/Rezidentlik.svg',
          labelKey: 'HOME.DD.RESIDENCY_PERSON',
          link: 'http://soliqservice.uz/services/residency-certificate',
        },
        {
          icon: 'assets/icons/segment-icons/Barcha_xizmatlar.svg',
          labelKey: 'HOME.DD.ALL_PERSONAL',
          action: 'services',
        },
      ],
    },

    {
      titleKey: 'NAV.LEGAL',
      subKey: 'HOME.DD.PERSONAL',
      appKey: 'NAV.MOBILE-APP',
      image: 'assets/images/segment/image 3.png',
      services: [
        {
          icon: 'assets/icons/segment-icons/Soliqni_tolash.svg',
          labelKey: 'HOME.DD.PAY_TAXES',
          link: 'https://esi.uz/oauth2/authorize?...',
        },
        {
          icon: 'assets/icons/segment-icons/vr-kassa.svg',
          labelKey: 'HOME.DD.KKM_INFO',
          link: 'https://vk.soliqservis.uz/',
        },
        {
          icon: 'assets/icons/segment-icons/eimzo.svg',
          labelKey: 'HOME.DD.EDS_PAY',
          link: 'https://e-imzo.soliq.uz/',
        },
        {
          icon: 'assets/icons/segment-icons/Barcha_xizmatlar.svg',
          labelKey: 'HOME.DD.ALL_LEGAL',
          action: 'services',
        },
      ],
    },

    {
      titleKey: 'NAV.ENTREPRENEURS',
      subKey: 'HOME.DD.PERSONAL',
      appKey: 'NAV.MOBILE-APP',
      image: 'assets/images/segment/image 2.png',
      services: [
        {
          icon: 'assets/icons/segment-icons/Soliqni_tolash.svg',
          labelKey: 'HOME.DD.PAY_TAXES',
          link: 'https://esi.uz/oauth2/authorize?...',
        },
        {
          icon: 'assets/icons/segment-icons/EHF.svg',
          labelKey: 'HOME.DD.ESF_SERVICE',
          link: 'http://soliqservice.uz/services/esf',
        },
        {
          icon: 'assets/icons/segment-icons/eimzo.svg',
          labelKey: 'HOME.DD.EDS_PAY',
          link: 'https://e-imzo.soliq.uz/',
        },
        {
          icon: 'assets/icons/segment-icons/Barcha_xizmatlar.svg',
          labelKey: 'HOME.DD.ALL_IE',
          action: 'services',
        },
      ],
    },
  ];

  open(i: number) {
    this.activeIndex = i;
  }

  close() {
    this.activeIndex = null;
  }

  handle(item: any) {
    if (item.link) window.open(item.link, '_blank');
    if (item.action) console.log('go to services');
  }
}
