import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { NgFor, NgIf } from '@angular/common';
import { AccountingTariffsComponent } from '../../../components/accounting-tariffs/accounting-tariffs.component';
// import { SafeUrlPipe } from '../../../pipes/safe-url.pipe';

@Component({
  selector: 'app-help-taxpayers',
  standalone: true,
  imports: [TranslateModule, NgFor, NgIf, AccountingTariffsComponent],
  templateUrl: './help-taxpayers.component.html',
  styleUrl: './help-taxpayers.component.css'
})
export class HelpTaxpayersComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  /**
   * Standart tab — buxgalteriya xizmati tariflari (#tariflar).
   * "Soliq to'lovchilarga yordam" tabi — #yordam.
   */
  tab: 'help' | 'tariffs' = 'tariffs';

  ngOnInit(): void {
    this.route.fragment.subscribe((f) => (this.tab = f === 'yordam' ? 'help' : 'tariffs'));
  }

  setTab(tab: 'help' | 'tariffs'): void {
    this.router.navigate([], {
      relativeTo: this.route,
      fragment: tab === 'help' ? 'yordam' : 'tariflar',
      replaceUrl: true,
    });
  }

  expandedTitles = new Set<number>();

  constructor(private translate: TranslateService) { }

  getTitleText(key: string): string {
    return this.translate.instant(key);
  }

  isLongTitle(key: string): boolean {
    return this.getTitleText(key).length > 15;
  }

  isExpanded(id: number): boolean {
    return this.expandedTitles.has(id);
  }

  toggle(id: number) {
    if (this.expandedTitles.has(id)) {
      this.expandedTitles.delete(id);
    } else {
      this.expandedTitles.add(id);
    }
  }

  hasValidItems(items?: string[]): boolean {
    return !!items && items.some(i => !!i);
  }

  getValidItems(items?: string[]): string[] {
    return items?.filter(i => !!i) ?? [];
  }

  helpBlocks = [
    { id: 8, title: 'HELP.BLOCK8.TITLE', items: ['', '', ''] },
    { id: 9, title: 'HELP.BLOCK9.TITLE', items: ['', '', ''] },
    { id: 12, title: 'HELP.BLOCK12.TITLE', items: ['', '', ''] },
    { id: 14, title: 'HELP.BLOCK14.TITLE', items: ['', '', ''] },
    { id: 15, title: 'HELP.BLOCK15.TITLE', items: ['', '', ''] },
    { id: 16, title: 'HELP.BLOCK16.TITLE', items: ['', '', ''] },
    { id: 17, title: 'HELP.BLOCK17.TITLE', items: ['', '', ''] },
    { id: 18, title: 'HELP.BLOCK18.TITLE', items: ['', '', ''] },
    { id: 19, title: 'HELP.BLOCK19.TITLE', items: ['', '', ''] },
    { id: 20, title: 'HELP.BLOCK20.TITLE', items: ['', '', ''] },

    { id: 21, title: 'HELP.BLOCK21.TITLE', items: ['', '', ''] },
    { id: 22, title: 'HELP.BLOCK22.TITLE', items: ['', '', ''] },
    { id: 23, title: 'HELP.BLOCK23.TITLE', items: ['', '', ''] },
    { id: 24, title: 'HELP.BLOCK24.TITLE', items: ['', '', ''] },
    { id: 25, title: 'HELP.BLOCK25.TITLE', items: ['', '', ''] },
    { id: 26, title: 'HELP.BLOCK26.TITLE', items: ['', '', ''] },
    { id: 27, title: 'HELP.BLOCK27.TITLE', items: ['', '', ''] },
    { id: 28, title: 'HELP.BLOCK28.TITLE', items: ['', '', ''] },
    { id: 29, title: 'HELP.BLOCK29.TITLE', items: ['', '', ''] },
    { id: 30, title: 'HELP.BLOCK30.TITLE', items: ['', '', ''] },

    { id: 31, title: 'HELP.BLOCK31.TITLE', items: ['', '', ''] },
    { id: 32, title: 'HELP.BLOCK32.TITLE', items: ['', '', ''] },
    { id: 33, title: 'HELP.BLOCK33.TITLE', items: ['', '', ''] },
    { id: 34, title: 'HELP.BLOCK34.TITLE', items: ['', '', ''] },
    { id: 35, title: 'HELP.BLOCK35.TITLE', items: ['', '', ''] },
    { id: 36, title: 'HELP.BLOCK36.TITLE', items: ['', '', ''] },
    { id: 37, title: 'HELP.BLOCK37.TITLE', items: ['', '', ''] },
    { id: 38, title: 'HELP.BLOCK38.TITLE', items: ['', '', ''] },
    { id: 39, title: 'HELP.BLOCK39.TITLE', items: ['', '', ''] },
    { id: 13, title: 'HELP.BLOCK13.TITLE', items: ['', '', ''] },
    { id: 1, title: 'HELP.BLOCK1.TITLE', items: ['', '', ''] },
    { id: 2, title: 'HELP.BLOCK2.TITLE', items: ['', '', ''] },
    { id: 3, title: 'HELP.BLOCK3.TITLE', items: ['', '', ''] },
    { id: 4, title: 'HELP.BLOCK4.TITLE', items: ['', '', ''] },
    { id: 5, title: 'HELP.BLOCK5.TITLE', items: ['', '', ''] },
    { id: 6, title: 'HELP.BLOCK6.TITLE', items: ['', '', ''] },
    { id: 7, title: 'HELP.BLOCK7.TITLE', items: ['', '', ''] },
    { id: 10, title: 'HELP.BLOCK10.TITLE', items: ['', '', ''] },
    { id: 11, title: 'HELP.BLOCK11.TITLE', items: ['HELP.BLOCK11.I1', 'HELP.BLOCK11.I2', '', ''] },
  ];

  reportSteps = [
    { id: 1, title: 'HELP.REPORT.I1' },
    { id: 2, title: 'HELP.REPORT.I2', list: ['HELP.REPORT.I2A', 'HELP.REPORT.I2B'] },
    { id: 3, title: 'HELP.REPORT.I3' },
    { id: 4, title: 'HELP.REPORT.I4' },
  ];

  mainVideo = {
    title: "Tax Free — Asosiy video yo‘riqnoma",
    url: "https://cdn.soliqservis.uz/service/videos/91e35613-64be-4d7b-b07a-a2429bd87464.mp4"
  };


}


