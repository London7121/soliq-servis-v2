import { AfterViewInit, Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-uzbekistan-map',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './uzbekistan-map.component.html',
  styleUrls: ['./uzbekistan-map.component.css']
})
export class UzbekistanMapComponent implements AfterViewInit {
  @Output() regionClick = new EventEmitter<string>();
  @ViewChild('svgRef', { static: true }) svgRef?: ElementRef<SVGSVGElement>;
  @ViewChild('tooltipRef', { static: true }) tooltipRef?: ElementRef<HTMLDivElement>;
  constructor(private translate: TranslateService) {}

  ngAfterViewInit(): void {
    const svg = this.svgRef?.nativeElement;
    const tooltip = this.tooltipRef?.nativeElement;
    if (!svg) return;
    const regions = Array.from(svg.querySelectorAll<SVGPathElement>('path.region'));
    const cities = Array.from(svg.querySelectorAll<SVGCircleElement>('circle.city'));

    const clearSelected = () => {
      regions.forEach(r => r.classList.remove('selected'));
      cities.forEach(c => c.classList.remove('selected'));
    };
    const selectElement = (el: Element) => {
      clearSelected();
      el.classList.add('selected');
    };

    regions.forEach((el) => {
      el.setAttribute('tabindex', '0');
      el.addEventListener('click', () => {
        selectElement(el);
        const id = el.getAttribute('id') || '';
        this.regionClick.emit(id);
      });
      el.addEventListener('mousemove', (e: MouseEvent) => {
        if (!tooltip) return;
        const id = (el.getAttribute('id') || '').trim();
        const key = `MAP.REGIONS.${id}`;
        const translated = this.translate.instant(key);
        const label = translated && translated !== key
          ? translated
          : (el.querySelector('title')?.textContent || id).trim();
        tooltip.textContent = label;
        tooltip.style.display = 'block';
        const container = svg.parentElement as HTMLElement; // .map-container
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left + 12;
        const y = e.clientY - rect.top + 12;
        tooltip.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener('mouseleave', () => {
        if (!tooltip) return;
        tooltip.style.display = 'none';
      });
      el.addEventListener('keydown', (e: KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectElement(el);
          const id = el.getAttribute('id') || '';
          this.regionClick.emit(id);
        }
      });
    });

    // Cities
    cities.forEach((el) => {
      el.setAttribute('tabindex', '0');
      el.addEventListener('click', () => {
        selectElement(el);
        const id = el.getAttribute('id') || '';
        this.regionClick.emit(id);
      });
      el.addEventListener('mousemove', (e: MouseEvent) => {
        if (!tooltip) return;
        const id = (el.getAttribute('id') || '').trim();
        const key = id.startsWith('city-') ? `MAP.CITIES.${id}` : `MAP.REGIONS.${id}`;
        const translated = this.translate.instant(key);
        const label = translated && translated !== key
          ? translated
          : (el.querySelector('title')?.textContent || id).trim();
        tooltip.textContent = label;
        tooltip.style.display = 'block';
        const container = svg.parentElement as HTMLElement;
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left + 12;
        const y = e.clientY - rect.top + 12;
        tooltip.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener('mouseleave', () => {
        if (!tooltip) return;
        tooltip.style.display = 'none';
      });
      el.addEventListener('keydown', (e: KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectElement(el);
          const id = el.getAttribute('id') || '';
          this.regionClick.emit(id);
        }
      });
    });
  }
}


