import { Component } from '@angular/core';
import { Button } from "primeng/button";
import { Card } from "primeng/card";

@Component({
  selector: 'app-issuance-of-shares',
  imports: [Button, Card],
  templateUrl: './issuance-of-shares.component.html',
  styleUrl: './issuance-of-shares.component.css',
})
export class IssuanceOfSharesComponent {
  openUstavPdf(): void {
    window.open(
      'https://cdn.soliqservis.uz/service/issuance-of-shares/d5b7f2e3-53c1-481c-8e77-41c3e8fa6807.pdf',
      '_blank',
    );
  }
}
