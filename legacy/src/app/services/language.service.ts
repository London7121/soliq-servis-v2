import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type AppLanguage = 'ru' | 'en' | 'uz';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly storageKey = 'lang';
  private readonly defaultLang: AppLanguage = 'uz';
  private readonly subject: BehaviorSubject<AppLanguage>;

  constructor() {
    const saved = (typeof sessionStorage !== 'undefined' && (sessionStorage.getItem(this.storageKey) as AppLanguage)) || null;
    this.subject = new BehaviorSubject<AppLanguage>(saved || this.defaultLang);
  }

  get lang$() { return this.subject.asObservable(); }

  getLang(): AppLanguage { return this.subject.value; }

  setLang(lang: AppLanguage) {
    if (this.subject.value === lang) return;
    this.subject.next(lang);
    try { sessionStorage.setItem(this.storageKey, lang); } catch {}
  }

  getAcceptLanguageHeader(): string {
    const lang = this.getLang();
    if (lang === 'en') return 'en-US';
    if (lang === 'uz') return 'uz-UZ';
    return 'ru-RU';
  }
}


