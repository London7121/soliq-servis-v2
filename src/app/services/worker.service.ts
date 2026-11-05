// import { Injectable } from '@angular/core';
// import { Observable, of, delay, throwError } from 'rxjs';
// import { WorkerInfo } from '../models/worker.model';

// /**
//  * Xodimlar bo'yicha ma'lumotlarni boshqaruvchi servis.
//  * Haqiqiy loyihada bu yerda HttpClient orqali backend API
//  * (masalan: this.http.get<WorkerInfo>(`/api/workers/${id}`)) chaqiriladi.
//  * Hozircha demo uchun mock ma'lumotlar bilan ishlaydi.
//  */
// @Injectable({ providedIn: 'root' })
// export class WorkerService {
//   private readonly workers: WorkerInfo[] = [
//     {
//       id: 'SS-00018',
//       lastName: 'FAZLIDDINOV',
//       firstName: 'MUHAMMADSULTON',
//       middleName: "MIRSAYDULLO O'G'LI",
//       position: 'Bosh mutaxassis',
//       certificateNumber: 'SS-00018',
//       validFrom: '2026-09-01',
//       validUntil: '2028-12-31',
//       photoUrl: '../../assets/images/viloyat/davron.jpg',
//       organizationName: 'SOLIQ-SERVIS',
//       organizationSubtitle: 'AKSIYADORLIK JAMIYATI',
//       organizationLogoUrl: '../../assets/images/icons/logo.svg',
//     },
//   ];

//   /** Bitta xodimni ID (guvohnoma raqami) bo'yicha olish */
//   getWorkerById(id: string): Observable<WorkerInfo> {
//     const found = this.workers.find((w) => w.id === id);
//     return found
//       ? of(found).pipe(delay(250))
//       : throwError(() => new Error('Xodim topilmadi'));
//   }

//   /** Barcha xodimlar ro'yxati (masalan, boshqaruv panelida QR generatsiya qilish uchun) */
//   getAllWorkers(): Observable<WorkerInfo[]> {
//     return of(this.workers).pipe(delay(250));
//   }
// }

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay, map, switchMap, of } from 'rxjs';
import { WorkerInfo } from '../models/worker.model';

/**
 * Xodimlar bo'yicha ma'lumotlarni boshqaruvchi servis.
 *
 * 200 nafar xodim `assets/data/workers.json` faylidan dinamik tarzda
 * yuklanadi (Excel/CSV'dan konvertatsiya qilingan). Fayl bir marta
 * o'qiladi va xotirada saqlanadi (shareReplay), shu bois har bir
 * `/worker/qr-information/:id` sahifasi qayta-qayta butun faylni
 * yuklamaydi.
 *
 * Backend API paydo bo'lganda faqat quyidagi bitta metodni almashtirish
 * kifoya:
 *   private loadAll(): Observable<WorkerInfo[]> {
 *     return this.http.get<WorkerInfo[]>('/api/workers');
 *   }
 */
@Injectable({ providedIn: 'root' })
export class WorkerService {
  private readonly http = inject(HttpClient);
  private readonly dataUrl = '../../assets/data/workers.json';

  /** Butun ro'yxat faqat bir marta HTTP orqali olinadi va keshlanadi */
  private readonly workers$: Observable<WorkerInfo[]> = this.http
    .get<WorkerInfo[]>(this.dataUrl)
    .pipe(shareReplay(1));

  /** Bitta xodimni ID (guvohnoma raqami) bo'yicha olish */
  getWorkerById(id: string): Observable<WorkerInfo | undefined> {
    return this.workers$.pipe(map((list) => list.find((w) => w.id === id)));
  }

  /** Barcha xodimlar ro'yxati (masalan, boshqaruv panelida QR generatsiya qilish uchun) */
  getAllWorkers(): Observable<WorkerInfo[]> {
    return this.workers$;
  }
}
