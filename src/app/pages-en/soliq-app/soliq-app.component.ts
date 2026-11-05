import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-soliq-app',
  imports: [NgFor],
  templateUrl: './soliq-app.component.html',
  styleUrl: './soliq-app.component.css',
})
export class SoliqAppComponent {
  SOLIQ_FEATURES = [
    'One-tap QR code scanning',
    'Real-time tracking of refund status',
    'Secure digital wallet for card refunds',
    'Multi-language support for international travelers',
  ];

  features = this.SOLIQ_FEATURES;
}
