import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

interface NavItem {
  path: string;
  label: string;
}

@Component({
  selector: 'app-open-data',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterOutlet,
    RouterLinkActive,
    TranslateModule,
  ],
  templateUrl: './open-data.component.html',
  styleUrl: './open-data.component.css',
})
export class OpenDataComponent {
  navItems: NavItem[] = [
    { path: 'leadership', label: 'LEADERSHIP.TITLE' },
    { path: 'hq', label: 'HQ.TITLE' },
    { path: 'regions', label: 'REGIONS.TITLE' },
    { path: 'structure', label: 'STRUCTURE.TITLE' },
    { path: 'licenses', label: 'LICENSES.TITLE' },
    { path: 'awards', label: 'AWARDS.TITLE' },
    { path: 'company-charter', label: 'COMPANY_CHARTER.TITLE' },
    { path: 'issuance-of-shares', label: 'ISSUANCE_OF_SHARES.TITLE' },
    { path: 'supervisory-board', label: 'SUPERVISORY_BOARD.TITLE' },
    { path: 'affiliated-persons', label: 'AFFILIATED_PERSONS.TITLE' },
    { path: 'dividend-amounts', label: 'DIVIDEND_AMOUNTS.TITLE' },
    { path: 'purchases', label: 'purchases.TITLE' },
    { path: 'key-facts', label: 'KEY_FACTS.TITLE' },
    { path: 'adopted-decisions', label: 'ADOPTED_DECISIONS.TITLE' },
    { path: 'purchase-of-shares', label: 'PURCHASE_OF_SHARES.TITLE' },
    { path: 'company-internal-docs', label: 'COMPANY_INTERNAL_DOCS.TITLE' },
    { path: 'committee', label: 'COMMITTEE.TITLE' },
  ];
}
