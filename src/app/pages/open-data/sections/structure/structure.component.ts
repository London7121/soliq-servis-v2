import { Component, ElementRef, ViewChild, HostListener } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { PdfViewerModule } from "ng2-pdf-viewer";

@Component({
  selector: 'app-open-data-structure',
  standalone: true,
  imports: [CommonModule, TranslateModule, PdfViewerModule],
  templateUrl: './structure.component.html',
  styleUrl: './structure.component.css'
})
export class OpenDataStructureComponent {
  viewerOpen = false;
  @ViewChild('overlayRef') overlayRef?: ElementRef<HTMLDivElement>;

  openViewer(): void {
    this.viewerOpen = true;
    setTimeout(() => {
      try { this.overlayRef?.nativeElement?.focus(); } catch {}
    });
  }

  closeViewer(): void { this.viewerOpen = false; }
    pdf_src = 'https://cdn.soliqservis.uz/service/struktura-avgust-2026/15c623ba-2dea-479f-9660-e08001982b0a.pdf';


  @HostListener('document:keydown', ['$event'])
  onKey(ev: KeyboardEvent) { if (this.viewerOpen && ev.key === 'Escape') this.closeViewer(); }
}


