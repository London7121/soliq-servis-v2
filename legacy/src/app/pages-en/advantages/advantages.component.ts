import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CarouselModule } from 'primeng/carousel';

interface Advantage {
  title: string;
  desc: string;
  icon: string;
  color: string;
  route: any[];
}

@Component({
  selector: 'app-advantages',
  imports: [CommonModule, CarouselModule],
  templateUrl: './advantages.component.html',
  styleUrl: './advantages.component.css',
})
export class AdvantagesComponent {
  constructor(private router: Router) {}

  responsiveOptions = [
    { breakpoint: '1521px', numVisible: 4, numScroll: 4 },
    { breakpoint: '1600px', numVisible: 3, numScroll: 3 },
    { breakpoint: '1024px', numVisible: 2, numScroll: 2 },
    { breakpoint: '768px', numVisible: 1, numScroll: 1 },
  ];

  ADVANTAGES: Advantage[] = [
    {
      title: 'Tax Free Refund Procedure',
      desc: 'Step-by-step guide explaining how international travelers can claim a Tax Free refund when leaving Uzbekistan.',
      icon: 'assets/icons/taxfree/step14.svg',
      color:"#00DDFF",
      route: ['/en', 'taxfree-steps'],
    },
    {
      title: 'Locations',
      desc: 'Find Tax Free service points at international airports across Uzbekistan.',
      icon: 'assets/icons/taxfree/location12.svg',
      color:"#E50000",
      route: ['/en', 'taxfree-locations'],
    },
    {
      title: 'Tax Refund Calculator',
      desc: 'Estimate the amount of Tax Free refund for your eligible purchases quickly and easily.',
      icon: 'assets/icons/taxfree/calcul12.svg',
      color:"#00E56F",
      route: ['/en', 'refund-calculator'],
    },
    {
      title: 'News',
      desc: 'Latest updates and announcements about the Tax Free system and related services.',
      icon: 'assets/icons/taxfree/news11.svg',
      color:"#006BE5",
      route: ['/en', 'taxfree-news'],
    },
  ];

  isSvgCode(icon: string): boolean {
    return icon?.includes('<svg');
  }

  isImageUrl(icon: string): boolean {
    return (
      icon?.includes('.svg') || icon?.includes('.png') || icon?.includes('.jpg')
    );
  }

  advantages: Advantage[] = this.ADVANTAGES;

  navigateTo(route: any[]) {
    this.router.navigate(route);
  }

  getIcon(type: string): string {
    switch (type) {
      case 'credit':
        return 'pi pi-credit-card';
      case 'bag':
        return 'pi pi-shopping-bag';
      case 'cash':
        return 'pi pi-money-bill';
      case 'phone':
        return 'pi pi-mobile';

      default:
        return '⭐';
    }
  }

  getColor(type: string): string {
    switch (type) {
      case 'cash':
        return '#4CAF50'; // yashil
      case 'credit':
        return '#2196F3'; // ko'k
      case 'phone':
        return '#FF9800'; // sariq
      case 'bag':
        return '#9C27B0'; // binafsha
      default:
        return '#999999';
    }
  }
}
