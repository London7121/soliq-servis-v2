import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { FeaturesSectionComponent } from "./features-section/features-section.component";

interface HeroStat {
  value: string;
  label: string;
}

interface ContactAction {
  type: 'phone' | 'telegram';
  text: string;
  href: string;
}

@Component({
  selector: 'app-vrkassa2',
  imports: [CommonModule, TranslateModule, FeaturesSectionComponent],
  templateUrl: './vrkassa2.component.html',
  styleUrl: './vrkassa2.component.css',
})
export class Vrkassa2Component {
  constructor(
    private translate: TranslateService,
    private router: Router,
  ) {}

  heroData = {
    titleTop: 'Biznesingizni',
    titleAccent: 'avtomatlashtiring',
    descriptionLine1:
      'Zamonaviy Pos Virtual Kassa orqali savdoni oson boshqaring.',
    descriptionLine2: 'Hisobotlar, analitika va ombor nazorati bir joyda.',
    image: 'assets/images/vr-kassa/azizbek-ai-1775042247568 1.png',
    imageAlt: 'POS Virtual Kassa terminali',
    stats: [
      {
        value: '4000+',
        label: 'Faol foydalanuvchilar',
      },
      {
        value: '99.9%',
        label: 'Ishonchlilik',
      },
      {
        value: '24/7',
        label: "Qo'llab-quvvatlash",
      },
    ] as HeroStat[],
  };

  sectionContactData = {
    title: 'Savollaringiz bormi?',
    subtitle:
      "Biz bilan bog'laning. Operatorlarimiz 24/7 sizga yordam berishga tayyor.",
    actions: [
      {
        type: 'phone',
        text: '1198 / +998 71 202 32 82',
        href: 'tel:+998712023282',
      },
      {
        type: 'telegram',
        text: "Telegram orqali bog'lanish",
        href: 'https://t.me/',
      },
    ] as ContactAction[],
  };

  trackByTypeContact(index: number, item: ContactAction): string {
    return item.type;
  }

  openCard(route: string): void {
    this.router.navigate([`/services/surveying/${route}`]);
  }
}
