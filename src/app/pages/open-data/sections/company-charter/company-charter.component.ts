import { Component } from '@angular/core';
import { Button } from 'primeng/button';
import { Card } from "primeng/card";

@Component({
  selector: 'app-company-charter',
  imports: [Button, Card],
  templateUrl: './company-charter.component.html',
  styleUrl: './company-charter.component.css',
})
export class CompanyCharterComponent {
  openUstavPdf(): void {
    window.open('https://cdn.soliqservis.uz/service/ustavv2/6036a6ce-b20b-4f06-aec4-da1928d480da.PDF', '_blank');
  }
}
