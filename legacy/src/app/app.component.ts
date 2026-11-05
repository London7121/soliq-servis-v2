import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NbLayoutModule } from '@nebular/theme';
import { CommonModule } from '@angular/common';
import { CarouselModule } from 'primeng/carousel';
import { LoaderService } from './services/loader.service';
import { ImageModalService } from './services/image-modal.service';
import { ProgressBarComponent } from './shared/progress-bar/progress-bar.component';
// import { HeaderComponent } from './layout/header/header.component';
// import { FooterComponent } from './layout/footer/footer.component';
// import { ScrollToTopComponent } from './shared/scroll-to-top/scroll-to-top.component';
// import { TelegramFabComponent } from './telegram-fab/telegram-fab.component';
import { LoaderComponent } from './shared/loader/loader.component';
import { SeoService } from './seo/seo.service';
// import { LanguageService } from './services/language.service';
// import { filter } from 'rxjs';
// import { SpeakOnSelectDirective } from './components/speech/speak-on-select.directive';
// import { SnowAnimationComponent } from "./snow-animation/snow-animation.component";
// import { QrPopupComponent } from "./components/qr-popup/qr-popup.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NbLayoutModule,
    LoaderComponent,
    CarouselModule,
    CommonModule,
    ProgressBarComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'soliq-service';

  constructor(
    private imageModal: ImageModalService,
    // public loader: LoaderSe rvice,
    // private router: Router,
    // private langService: LanguageService
  ) {
    // Har sahifaga o'z title/description/canonical — seo/seo.config.ts
    inject(SeoService).init();
  }
  public loader = inject(LoaderService);

  closeImageModal() {
    this.imageModal.close();
  }
  ngAfterViewInit(): void {
    this.loader.show();
    setTimeout(() => {
      this.loader.hide();
    }, 1100);
  }

  // ngOnInit() {
  //   this.router.events
  //     .pipe(filter((event) => event instanceof NavigationEnd))
  //     .subscribe(() => {
  //       const lang = this.router.url.includes('tax-free')
  //         ? 'en'
  //         : this.langService.getLang();
  //       if (lang !== this.langService.getLang()) {
  //         this.langService.setLang(lang);
  //       }
  //     });
  // }
}
