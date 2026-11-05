import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ImageModalService {

  open(src: string) {
    const modal = document.getElementById('image-modal');
    const img = document.getElementById('image-modal-img') as HTMLImageElement | null;

    if (!modal || !img) {
      console.error('❌ Image modal DOM not found');
      return;
    }

    img.src = src;
    modal.classList.add('open');
    document.body.classList.add('modal-open');
  }

  close() {
    const modal = document.getElementById('image-modal');
    if (!modal) return;

    modal.classList.remove('open');
    document.body.classList.remove('modal-open');
  }
}
