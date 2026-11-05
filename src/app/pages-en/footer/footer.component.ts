import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [NgFor, NgIf],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  storeLink: string = 'https://taplink.cc/taxfreeuzbekistan?from=qr';

  FOOTER_NAV = [
    { label: 'How it Works', link: '/en/taxfree-steps' },
    { label: 'Refund calculator', link: '/en/refund-calculator' },
    { label: 'Locations', link: '/en/taxfree-locations' },
    { label: 'FAQ', link: '/en/taxfree-faq' },
  ];
  FOOTER_RESOURCES = [
    {
      label: 'Privacy Policy',
      link: 'assets/images/soliq-app/taplink(11).png',
    },
  ];

  contactInfo = [
    {
      icon: '📞',
      text: '+998 71 202 32 12',
      link: 'tel:+998712023212',
      external: false,
    },
    {
      icon: '✉',
      text: 'taxfree@soliqservis.uz',
      link: 'mailto:taxfree@soliqservis.uz',
      external: false,
    },
    {
      iconClass: 'pi pi-map-marker',
      text: '166 Muqimiy Street, Tashkent city',
      link: 'https://yandex.uz/maps/10335/tashkent/house/YkAYdAZoSkACQFprfX54dHpkZg==/?ll=69.218355%2C41.295672&z=16',
      external: true,
    },
  ];

  websiteInfo = [
    {
      icon: '🌐',
      text: 'soliq-servis.uz',
      link: 'https://soliq-servis.uz',
      external: true,
    },
    {
      text: '"Soliq-servis" Joint-Stock Company',
      isPlain: true,
    },
  ];

  nav = this.FOOTER_NAV;
  resources = this.FOOTER_RESOURCES;

  year = new Date().getFullYear();
}
