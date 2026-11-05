import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FeatureCard } from '../../../../models/feature-card.model';
import { FEATURE_CARDS } from '../../../../models/features-section.data';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-features-section',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './features-section.component.html',
  styleUrls: ['./features-section.component.css']
})
export class FeaturesSectionComponent {
  constructor(private router: Router) {}
  title = 'Imkoniyatlar';
  subtitle =
    'Pos Virtual Kassa tizimi sizning biznesingiz uchun barcha zarur vositalarni taqdim etadi';

  cards: FeatureCard[] = FEATURE_CARDS;

  trackByTitle(index: number, item: FeatureCard): string {
    return item.title;
  }
    goBack(): void {
    this.router.navigate(['/services/virtual-cashbox']);
  }

  goToRoute(route: string): void {
    this.router.navigate([`/services/virtual-cashbox/${route}`]);
  }
}
