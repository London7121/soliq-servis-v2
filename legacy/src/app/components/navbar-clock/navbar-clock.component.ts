import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ServerTimeService } from '../../services/server-time.service';

/** Server bilan qayta sinxronlash oralig'i */
const RESYNC_MS = 10 * 60 * 1000;

@Component({
  selector: 'app-navbar-clock',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar-clock.component.html',
  styleUrls: ['./navbar-clock.component.css']
})
export class NavbarClockComponent implements OnInit, OnDestroy {
  private readonly serverTime = inject(ServerTimeService);

  currentTime: string = '';
  currentDate: string = '';
  private tickTimer: ReturnType<typeof setTimeout> | null = null;
  private resyncTimer: ReturnType<typeof setInterval> | null = null;

  private readonly weekdaysUz = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
  private readonly weekdaysRu = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
  private readonly weekdaysShortEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  private readonly monthsUz = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
  private readonly monthsRu = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

  ngOnInit(): void {
    // Server javobini kutmasdan darhol ko'rsatamiz, javob kelgach to'g'rilanadi
    this.tick();
    this.serverTime.sync().then(() => this.updateClock());
    this.resyncTimer = setInterval(() => this.serverTime.sync(), RESYNC_MS);
  }

  ngOnDestroy(): void {
    // Memory leak oldini olish
    if (this.tickTimer) clearTimeout(this.tickTimer);
    if (this.resyncTimer) clearInterval(this.resyncTimer);
  }

  // Server vaqtidagi sekund almashinuviga to'g'rilab yangilanadi
  private tick(): void {
    this.updateClock();
    this.tickTimer = setTimeout(() => this.tick(), 1000 - (this.serverTime.now() % 1000));
  }

  private updateClock(): void {
    const now = this.serverTime.now();
    const timeZone = this.serverTime.timeZone;
    const parts = this.zonedParts(now, timeZone);

    // Soat: HH:MM:SS formatida
    this.currentTime = `${parts.hour}:${parts.minute}:${parts.second}`;

    // Tilni sessionStorage dan olish
    const lang = sessionStorage.getItem('lang') || 'uz';

    // Sana tilga qarab formatlanadi
    this.currentDate = this.formatDate(now, timeZone, parts, lang);
  }

  /** Vaqtni kompyuter zonasida emas, server zonasida (Asia/Tashkent) bo'laklarga ajratadi */
  private zonedParts(ms: number, timeZone: string) {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hourCycle: 'h23',
      weekday: 'short',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).formatToParts(ms);
    const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value || '';
    return {
      hour: get('hour').padStart(2, '0'),
      minute: get('minute').padStart(2, '0'),
      second: get('second').padStart(2, '0'),
      weekday: this.weekdaysShortEn.indexOf(get('weekday')),
      day: Number(get('day')),
      month: Number(get('month')) - 1,
      year: Number(get('year')),
    };
  }

  private formatDate(ms: number, timeZone: string, parts: ReturnType<NavbarClockComponent['zonedParts']>, lang: string): string {
    const { weekday: dayOfWeek, day, month, year } = parts;

    let weekday = '';
    let monthName = '';

    if (lang === 'uz') {
      weekday = this.weekdaysUz[dayOfWeek];
      monthName = this.monthsUz[month];
      return `${weekday}, ${day}-${monthName} ${year}-yil`;
    } else if (lang === 'ru') {
      weekday = this.weekdaysRu[dayOfWeek];
      monthName = this.monthsRu[month];
      return `${weekday}, ${day} ${monthName} ${year}`;
    } else {
      return new Date(ms).toLocaleDateString('en-US', {
        timeZone,
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }
  }
}
