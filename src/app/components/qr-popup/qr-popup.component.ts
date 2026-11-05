import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-qr-popup',
  imports: [NgIf,TranslateModule],
  templateUrl: './qr-popup.component.html',
  styleUrl: './qr-popup.component.css'
})
export class QrPopupComponent {
  visible = false;

  ngOnInit(): void {
    if (window.innerWidth <= 768) {
      return;
    }
    const isShown = sessionStorage.getItem('qr_popup_shown');
    if (!isShown) {
      this.visible = true;
      sessionStorage.setItem('qr_popup_shown', 'true');
    }
  }

  close(): void {
    this.visible = false;
  }
}
