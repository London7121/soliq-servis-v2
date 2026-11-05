// analytics.service.ts
import { Injectable } from '@angular/core';

declare var gtag: Function;

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {

  trackEvent(eventName: string, params: any) {
    gtag('event', eventName, params);
  }
}
