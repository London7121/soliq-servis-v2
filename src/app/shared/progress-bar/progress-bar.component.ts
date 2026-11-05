import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  Router,
  NavigationStart,
  NavigationEnd,
  NavigationCancel,
  NavigationError,
} from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-progress-bar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="progress-wrap" [class.active]="loading">
      <div class="progress-bar" [style.width.%]="width">
        <div class="progress-glow"></div>
      </div>
    </div>
  `,
  styles: [
    `
      .progress-wrap {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 5px;
        z-index: 9999;
        opacity: 0;
        transition: opacity 0.25s ease;
        pointer-events: none;
      }
      .progress-wrap.active {
        opacity: 1;
      }
      .progress-bar {
        position: relative;
        height: 100%;
        width: 0%;
        background: linear-gradient(90deg, #f7f5f5, #f8f7f7, #faf9f9);
        transition: width 0.35s cubic-bezier(0.22, 0.61, 0.36, 1);
        box-shadow:
          0 0 8px rgba(37, 99, 235, 0.65),
          0 0 3px rgba(37, 99, 235, 0.9);
      }
      .progress-glow {
        position: absolute;
        top: 0;
        right: 0;
        height: 100%;
        width: 60px;
        background: linear-gradient(
          90deg,
          transparent,
          rgba(255, 255, 255, 0.85)
        );
        filter: blur(1px);
        animation: shimmer 1s ease-in-out infinite;
      }
      @keyframes shimmer {
        0%,
        100% {
          opacity: 0.4;
        }
        50% {
          opacity: 1;
        }
      }
    `,
  ],
})
export class ProgressBarComponent implements OnDestroy {
  width = 0;
  loading = false;
  private sub: Subscription;
  private interval: any;
  private hideTimeout: any;

  constructor(private router: Router) {
    this.sub = this.router.events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        this.start();
      } else if (
        event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError
      ) {
        this.finish();
      }
    });
  }

  private start() {
    clearTimeout(this.hideTimeout);
    clearInterval(this.interval);
    this.loading = true;
    this.width = 0;

    // boshida tez, keyin sekinlashadi — real yuklanish hissi uchun
    this.interval = setInterval(() => {
      if (this.width < 70) {
        this.width += Math.random() * 12 + 4;
      } else if (this.width < 90) {
        this.width += Math.random() * 2;
      }
    }, 180);
  }

  private finish() {
    clearInterval(this.interval);
    this.width = 100;
    this.hideTimeout = setTimeout(() => {
      this.loading = false;
      setTimeout(() => (this.width = 0), 250);
    }, 200);
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
    clearInterval(this.interval);
    clearTimeout(this.hideTimeout);
  }
}
