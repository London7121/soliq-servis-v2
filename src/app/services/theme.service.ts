import { Injectable, inject } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { BehaviorSubject, filter } from 'rxjs';

export type AppTheme = 'light' | 'dark';
export type AppDensity = 'comfortable' | 'compact';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private router = inject(Router);
  private storageKey = 'app_theme';
  private densityKey = 'app_density';
  private themeSubject = new BehaviorSubject<AppTheme>(this.readStoredTheme());
  readonly theme$ = this.themeSubject.asObservable();
  private densitySubject = new BehaviorSubject<AppDensity>(this.readStoredDensity());
  readonly density$ = this.densitySubject.asObservable();
  private isAdminRoute = false;

  constructor() {
    this.apply(this.themeSubject.value);
    this.applyDensity(this.densitySubject.value);
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(e => {
      const url = (e as NavigationEnd).urlAfterRedirects || (e as NavigationEnd).url;
      this.isAdminRoute = url.startsWith('/admin');
      if (this.isAdminRoute) {
        this.forceLight();
      } else {
        this.apply(this.themeSubject.value);
        this.applyDensity(this.densitySubject.value);
      }
    });
  }

  get current(): AppTheme { return this.themeSubject.value; }
  get onAdmin(): boolean { return this.isAdminRoute; }
  get density(): AppDensity { return this.densitySubject.value; }

  toggle(): void {
    if (this.isAdminRoute) return; // do not toggle in admin
    const next: AppTheme = this.current === 'light' ? 'dark' : 'light';
    this.setTheme(next);
  }

  setTheme(theme: AppTheme): void {
    this.themeSubject.next(theme);
    this.store(theme);
    this.apply(theme);
  }

  setDensity(density: AppDensity): void {
    this.densitySubject.next(density);
    this.storeDensity(density);
    this.applyDensity(density);
  }

  toggleDensity(): void {
    const next: AppDensity = this.density === 'compact' ? 'comfortable' : 'compact';
    this.setDensity(next);
  }

  private forceLight(): void {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  private apply(theme: AppTheme): void {
    if (this.isAdminRoute) return; // keep light in admin
    document.documentElement.setAttribute('data-theme', theme);
  }

  private applyDensity(density: AppDensity): void {
    document.documentElement.setAttribute('data-density', density);
  }

  private store(theme: AppTheme): void {
    try { localStorage.setItem(this.storageKey, theme); } catch {}
  }

  private storeDensity(density: AppDensity): void {
    try { localStorage.setItem(this.densityKey, density); } catch {}
  }

  private readStoredTheme(): AppTheme {
    try {
      const v = localStorage.getItem(this.storageKey);
      return (v === 'dark' || v === 'light') ? v : 'light';
    } catch { return 'light'; }
  }

  private readStoredDensity(): AppDensity {
    try {
      const v = localStorage.getItem(this.densityKey);
      return (v === 'compact' || v === 'comfortable') ? v : 'compact';
    } catch { return 'compact'; }
  }
}


