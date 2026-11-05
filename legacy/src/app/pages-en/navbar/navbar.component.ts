// import { NgIf, NgFor } from '@angular/common';
// import { Component } from '@angular/core';
// import { Router, RouterLink } from '@angular/router';

// interface MenuItem {
//   label: string;
//   target: string[];
// }

// @Component({
//   selector: 'app-navbar',
//   imports: [NgIf, NgFor, RouterLink],
//   templateUrl: './navbar.component.html',
//   styleUrl: './navbar.component.css',
// })
// export class NavbarComponent {
//   open = false;
//   constructor(private router: Router) {}

//   menuItems: MenuItem[] = [
//     { label: 'Refund calculator', target: ['/en', 'refund-calculator'] },
//     { label: 'How it Works', target: ['/en', 'taxfree-steps'] },
//     { label: 'Locations', target: ['/en', 'taxfree-locations'] },
//     { label: 'Documents', target: ['/en', 'taxfree-docs'] },
//     { label: 'FAQ', target: ['/en', 'taxfree-faq'] },
//   ];

//   toggleMenu() {
//     this.open = !this.open;
//   }
//   handleUz() {
//     sessionStorage.setItem('lang', 'uz');
//     window.location.replace('/');
//   }

//   scroll(id: string) {
//     const el = document.getElementById(id);

//     if (!el) return;

//     el.scrollIntoView({
//       behavior: 'smooth',
//       block: 'start',
//     });
//   }

//   navigateTo(route: any[]) {
//     this.router.navigate(route);
//     this.open = false;
//   }

//   isActive(route: string[]): boolean {
//     const path = route.join('/');
//     return this.router.url === '/' + path;
//   }
// }

import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd, RouterLink } from '@angular/router';
import { filter } from 'rxjs/operators';
import { NgIf, NgFor } from '@angular/common';
import { Select } from 'primeng/select';
import { FormsModule } from '@angular/forms';

interface MenuItem {
  id: string;
  label: string;
  target: string;
  disabled?: boolean; // optional field
}

interface City {
  label: string;
  code: string;
  flag: string;
  route: string;
  disabled: boolean;
}

@Component({
  selector: 'app-navbar',
  imports: [NgIf, NgFor, Select, FormsModule, RouterLink],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
})
export class NavbarComponent implements OnInit {
  open = false;
  currentUrl = '';
  activeId: string = ''; // Active menu item id
  languages: City[] | undefined;
  selectedCity: City | undefined;

  lang = 'en';

  // TS: faqat bitta argument qabul qiladi
  setLang(code: string) {
    // Tanlangan til obyekti
    const langItem = this.languages?.find((l) => l.code === code);
    if (langItem) {
      // Session saqlash
      sessionStorage.setItem('lang', code);
      this.lang = code;

      // Route ga yo'naltirish
      window.location.replace(langItem.route);
    }
  }

  menuItems: MenuItem[] = [
    { id: 'steps', label: 'How it Works', target: '/en/taxfree-steps' },
    {
      id: 'refund',
      label: 'Refund calculator',
      target: '/en/refund-calculator',
      disabled: false,
    },
    { id: 'locations', label: 'Locations', target: '/en/taxfree-locations' },
    { id: 'videos', label: 'Video gallery', target: '/en/taxfree-videos' },
    { id: 'faq', label: 'FAQ', target: '/en/taxfree-faq' },
  ];

  constructor(private router: Router) {}

  ngOnInit() {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.currentUrl = event.urlAfterRedirects;
        this.updateActiveId();
      });

    this.currentUrl = this.router.url;
    this.updateActiveId();

    this.languages = [
      {
        label: 'Oʻzbek',
        code: 'uz',
        flag: 'fi fi-uz',
        route: '/',
        disabled: false,
      },
      {
        label: 'Русский',
        code: 'ru',
        flag: 'fi fi-ru',
        route: '/',
        disabled: true,
      },
      {
        label: 'English',
        code: 'en',
        flag: 'fi fi-gb',
        route: '/',
        disabled: true,
      },
      {
        label: '中文',
        code: 'zh',
        flag: 'fi fi-cn',
        route: '/',
        disabled: true,
      },
      {
        label: 'العربية',
        code: 'ar',
        flag: 'fi fi-sa',
        route: '/',
        disabled: true,
      },
    ];
  }

  handleUz() {
    sessionStorage.setItem('lang', 'uz');
    window.location.replace('/');
  }
  toggleMenu() {
    this.open = !this.open;
  }

  navigateTo(item: MenuItem) {
    if (item.disabled) return; // disabled bo'lsa chiqib ket

    this.activeId = item.id;
    this.router.navigateByUrl(item.target);
    this.open = false;
  }

  isActive(item: MenuItem) {
    return this.activeId === item.id;
  }

  updateActiveId() {
    const found = this.menuItems.find(
      (item) => item.target === this.currentUrl,
    );
    this.activeId = found ? found.id : '';
  }
}
