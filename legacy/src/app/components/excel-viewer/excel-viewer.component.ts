

import {
  Component,
  ElementRef,
  Input,
  OnChanges,
  SimpleChanges,
  ViewChild,
  AfterViewInit,
} from '@angular/core';
import WebViewer from '@pdftron/webviewer';

@Component({
  selector: 'app-file-viewer',
  template: `<div #viewer style="width:100%; height:600px;"></div>`,
  standalone: true,
})
export class FileViewerComponent implements AfterViewInit, OnChanges {
  @ViewChild('viewer', { static: true }) viewerRef!: ElementRef<HTMLDivElement>;
  @Input() filePath: string = ''; // Masalan '/assets/pdf/create.pdf'
  private instance: any;

  ngAfterViewInit(): void {
    this.loadViewer(this.filePath);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['filePath'] && !changes['filePath'].firstChange) {
      this.loadViewer(changes['filePath'].currentValue);
    }
  }

  private loadViewer(path: string) {
    if (!path) return;

    if (this.instance) {
      // Oldingi faylni tozalash
      this.instance.UI.closeAllPanels();
      this.instance.UI.loadDocument(path); // direct yuklash
      return;
    }

    WebViewer(
      {
        path: '/assets/pdftron/', // webviewer assets papkasi
        initialDoc: path,
      },
      this.viewerRef.nativeElement,
    ).then((instance) => {
      this.instance = instance;
    });
  }
}
