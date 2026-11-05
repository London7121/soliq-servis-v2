import { Component } from '@angular/core';
import { Dialog } from 'primeng/dialog';

@Component({
  selector: 'app-hero',
  imports: [Dialog],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent {
  storeLink: string = '';
  storeLinkTaxfree: string = 'https://taplink.cc/taxfreeuzbekistan?from=qr';

  ngOnInit() {
    this.setStoreLink();
  }

  setStoreLink() {
    const userAgent = navigator.userAgent || navigator.vendor;

    const androidLink =
      'https://play.google.com/store/apps/details?id=uz.soliq.mobile';
    const iosLink = 'https://apps.apple.com/uz/app/soliq/id1518038410';

    if (/android/i.test(userAgent)) {
      this.storeLink = androidLink;
    } else if (/iPad|iPhone|iPod/.test(userAgent)) {
      this.storeLink = iosLink;
    } else {
      this.storeLink = iosLink;
    }
  }

  detailsDialogVisible = false;

  openDetails() {
    this.detailsDialogVisible = true;
  }

  RESOURCES =
    {
      label: 'Privacy Policy',
      link: 'assets/images/soliq-app/taplink(11).png',
    };
  resources = this.RESOURCES;
}
