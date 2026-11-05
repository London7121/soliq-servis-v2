import {
  Component, OnInit, OnDestroy, Inject, PLATFORM_ID
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

interface Snowflake {
  id: number;
  left: string;
  size: string;
  animationDuration: string;
  delay: string;
  opacity: number;
}

@Component({
  selector: 'app-snow-animation',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="snow-container">
      <div
        *ngFor="let flake of snowflakes"
        class="snowflake"
        [style.left]="flake.left"
        [style.width]="flake.size"
        [style.height]="flake.size"
        [style.opacity]="flake.opacity"
        [style.animationDuration]="flake.animationDuration"
        [style.animationDelay]="flake.delay"
      ></div>
    </div>
  `,
  styles: [`
    .snow-container {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      overflow: hidden;
      z-index: -1;
    }

    .snowflake {
      position: absolute;
      top: -10px;
      background: #dfe3e8;
      border-radius: 50%;
      box-shadow: 0 0 6px rgba(255, 255, 255, 0.6);
      animation-name: fallDiagonal;
      animation-timing-function: linear;
      animation-iteration-count: infinite;
    }

    @keyframes fallDiagonal {
      0% {
        transform: translateX(0) translateY(-10px);
      }
      50% {
        transform: translateX(30px) translateY(50vh);
      }
      100% {
        transform: translateX(60px) translateY(110vh);
      }
    }
  `]
})
export class SnowAnimationComponent implements OnInit, OnDestroy {
  snowflakes: Snowflake[] = [];
  private interval: any;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.interval = setInterval(() => this.addFlake(), 20);
    }
  }

  ngOnDestroy(): void {
    clearInterval(this.interval);
  }

  addFlake() {
    const id = Date.now() + Math.random();
    const size = Math.random() * 5 + 4;

    const flake: Snowflake = {
      id,
      left: `${Math.random() * 100}%`,
      size: `${size}px`,
      animationDuration: `${Math.random() * 6 + 7}s`,
      delay: `${Math.random() * 1}s`,
      opacity: Math.random() * 0.4 + 0.5
    };

    this.snowflakes.push(flake);

    setTimeout(() => {
      this.snowflakes = this.snowflakes.filter(f => f.id !== id);
    }, 13000);
  }
}
