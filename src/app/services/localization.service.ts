import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type AppLanguage = 'uz' | 'ru' | 'en';

@Injectable({
  providedIn: 'root',
})
export class LocalizationService {
  private readonly langSubject = new BehaviorSubject<AppLanguage>(
    this.getInitialLang(),
  );

  readonly lang$ = this.langSubject.asObservable();

  get lang(): AppLanguage {
    return this.langSubject.value;
  }

  private getInitialLang(): AppLanguage {
    const lang = sessionStorage.getItem('lang');

    if (lang === 'ru' || lang === 'en') {
      return lang;
    }

    return 'uz';
  }

  setLang(lang: AppLanguage): void {
    sessionStorage.setItem('lang', lang);
    this.langSubject.next(lang);
  }

  localize<T extends Record<string, any>>(data: T): T {
    const result: Record<string, any> = {};

    Object.keys(data).forEach((key) => {
      const match = key.match(/^(.+)_(uz|ru|en)$/);

      if (match) {
        const [, baseKey, keyLang] = match;

        if (keyLang === this.lang) {
          result[baseKey] = data[key];
        }

        return;
      }

      result[key] = data[key];
    });

    return result as T;
  }

  localizeArray<T extends Record<string, any>>(data: T[]): T[] {
    return data.map((item) => this.localize(item));
  }
}
