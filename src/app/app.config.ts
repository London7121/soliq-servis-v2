import {
  ApplicationConfig,
  APP_INITIALIZER,
  importProvidersFrom,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { HTTP_INTERCEPTORS, withInterceptors } from '@angular/common/http';
import { provideHttpClient } from '@angular/common/http';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { ApiClient } from './api/http';
import { Router, NavigationEnd } from '@angular/router';
import {
  NbThemeModule,
  NbLayoutModule,
  NbIconModule,
  NbToastrModule,
  NbDialogModule,
} from '@nebular/theme';
import { NbEvaIconsModule } from '@nebular/eva-icons';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import {
  TranslateModule,
  TranslateLoader,
  TranslateService,
} from '@ngx-translate/core';
import { HttpClient } from '@angular/common/http';
import { LanguageService } from './services/language.service';
import { providePrimeNG } from 'primeng/config';
import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';
import { LoadingInterceptor } from './interceptors/loading.interceptor';

const SoliqTheme = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#eff6ff',
      100: '#dbeafe',
      200: '#bfdbfe',
      300: '#93c5fd',
      400: '#60a5fa',
      500: '#2563eb',
      600: '#1d4ed8',
      700: '#1e40af',
      800: '#1e3a8a',
      900: '#172554',
    },
  },

  /* BORDER / RADIUS */
  radius: {
    sm: '4px',
    md: '6px',
    lg: '8px',
  },

  /* DARK MODE */
  colorScheme: {
    dark: {
      semantic: {
        primary: {
          50: '#1e3a8a',
          100: '#1e40af',
          200: '#1d4ed8',
          300: '#2563eb',
          400: '#3b82f6',
          500: '#60a5fa', // 🔵 DARK PRIMARY
          600: '#93c5fd',
          700: '#bfdbfe',
          800: '#dbeafe',
          900: '#eff6ff',
        },
      },
    },
  },
});

export function customTranslateLoader(http: HttpClient): TranslateLoader {
  return {
    getTranslation: (lang: string) => http.get(`assets/i18n/${lang}.json`),
  } as TranslateLoader;
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideAnimations(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    ApiClient,
    providePrimeNG({
      theme: {
        preset: SoliqTheme,
        options: {
          darkModeSelector: 'html[data-theme="dark"]',
        },
      },
    }),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: LoadingInterceptor,
      multi: true,
    },
    importProvidersFrom(
      NbThemeModule.forRoot({ name: 'default' }),
      NbLayoutModule,
      NbIconModule,
      NbEvaIconsModule,
      NbDialogModule.forRoot(),
      NbToastrModule.forRoot(),
      TranslateModule.forRoot({
        loader: {
          provide: TranslateLoader,
          useFactory: customTranslateLoader,
          deps: [HttpClient],
        },
        fallbackLang: 'uz',
      })
    ),
    {
      provide: APP_INITIALIZER,
      multi: true,
      useFactory:
        (translate: TranslateService, langService: LanguageService) => () => {
          const lang = langService.getLang();
          translate.addLangs(['ru', 'en', 'uz']);
          translate.setDefaultLang(lang);
          translate.use(lang);
        },
      deps: [TranslateService, LanguageService],
    },
  ],
};
