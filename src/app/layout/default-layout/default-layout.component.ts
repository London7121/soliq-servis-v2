import { Component, OnInit } from '@angular/core';
import { NbLayoutModule } from '@nebular/theme';
import { HeaderComponent } from '../header/header.component';
import { Router, NavigationEnd, RouterOutlet } from '@angular/router';
import { ScrollToTopComponent } from '../../shared/scroll-to-top/scroll-to-top.component';
import { TelegramFabComponent } from '../../telegram-fab/telegram-fab.component';
import { FooterComponent } from '../footer/footer.component';
import { LoaderService } from '../../services/loader.service';

@Component({
  selector: 'app-default-layout',
  standalone: true,
  templateUrl: './default-layout.component.html',
  imports: [
    NbLayoutModule,
    HeaderComponent,
    ScrollToTopComponent,
    TelegramFabComponent,
    FooterComponent,
    RouterOutlet
],
})
export class DefaultLayoutComponent implements OnInit {
  isAdminRoute = false;

  constructor(
    public loader: LoaderService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.router.events.subscribe((event: any) => {
      if (event instanceof NavigationEnd) {
        this.isAdminRoute = event.url.includes('/admin');
      }
    });
  }
}
