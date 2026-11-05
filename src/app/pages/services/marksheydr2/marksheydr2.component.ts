import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-marksheydr2',
  standalone: true,
  imports: [CommonModule, CardModule, ButtonModule],
  templateUrl: './marksheydr2.component.html',
  styleUrls: ['./marksheydr2.component.css'],
})
export class Marksheydr2Component {
  cards = [
    {
      title: 'Bizning xizmatlar',
      description:
        "Kon ishlari, loyihalarni tayyorlash, topografik o'lchash ishlari va boshqa professional xizmatlar",
      route: 'services',
      icon: 'pi pi-sparkles',
    },
    {
      title: 'Asbob-uskunalar va dasturlar ta’minoti',
      description:
        'Zamonaviy marksheyderlik asboblar va professional dasturiy ta’minot yechimlari',
      route: 'equipment',
      icon: 'pi pi-cog',
    },
    {
      title: 'Mutaxassislar',
      description:
        "Malakali mutaxassislar jamoasi bilan tanishing va to'g'ridan-to'g'ri bog'laning",
      route: 'specialists',
      icon: 'pi pi-users',
    },
  ];

  constructor(private router: Router) {}

 openCard(route: string): void {
  this.router.navigate([`/services/surveying/${route}`]);
}
}
