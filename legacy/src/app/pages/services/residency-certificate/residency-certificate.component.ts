import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { NgIf, NgForOf } from '@angular/common';
import { SafeUrlPipe } from '../../../pipes/safe-url.pipe';
import { Dialog } from "primeng/dialog";

@Component({
  selector: 'app-residency-certificate',
  standalone: true,
  imports: [TranslateModule, SafeUrlPipe, NgForOf, NgIf, Dialog],
  templateUrl: './residency-certificate.component.html',
  styleUrl: './residency-certificate.component.css'
})
export class ResidencyCertificateComponent {
  modalImage: string | null = null;
  previewVisible = false;
  previewImage = '';
  openImage(src: string) {
    this.modalImage = src;
     this.previewImage = src;
    this.previewVisible = true;
  }

  closeImage() {
    this.modalImage = null;
  }

  showPoster = true;
  posterImage = "assets/images/residency/poster.png";
  description = "RESCERT.GUIDE.DESCRIPTION";


  playVideo() {
    const video: HTMLVideoElement = document.querySelector('.real-video')!;
    this.showPoster = false;
    video.play();
  }

  onPause() {
    this.showPoster = true;
  }

  onPlay() {
    this.showPoster = false;
  }

  stepsCards = [
    {
      step: 1,
      img: 'assets/images/residency/rec1.png',
      text: 'RESCERT.STEPS.S1'
    },
    {
      step: 2,
      img: 'assets/images/residency/rec2.png',
      text: 'RESCERT.STEPS.S2'
    },
    {
      step: 3,
      img: 'assets/images/residency/rec3.png',
      text: 'RESCERT.STEPS.S3'
    },
    {
      step: 4,
      img: 'assets/images/residency/rec4.png',
      text: 'RESCERT.STEPS.S4'
    },
    {
      step: 5,
      img: '',
      text: 'RESCERT.STEPS.S5'
    }
  ];

  // (Asos: O‘zbekiston Respublikasi Vazirlar Mahkamasining 2022-yil 2-apreldagi VM-150-son Qarori 5-ilovasi.)Qo‘shimcha savollar tug‘ilganda Soliq qo‘mitasining yagona axborot Call markazi: 1198, +998 (71) 202-32-82 ichki raqam 609 ga murojaat qiling.

  extraInfo = "RESCERT.EXTRA_INFO";

  docs = [
    {
      title: "RESCERT.DOCS.GUIDE_MAIN",
      link: "assets/pdf/rezidentlik_pasport_tasdiqlangan.pdf"
    },
    {
      title: "RESCERT.DOCS.GUIDE_1",
      link: "assets/pdf/rezidentlik_pasport_tasdiqlangan.pdf"
    },
    {
      title: "RESCERT.DOCS.GUIDE_2",
      link: "assets/pdf/резидентлик_yo'riqnomasi.docx"
    }
  ];


  mainVideo = {
    title: 'RESCERT.TITLE',
    url: "https://cdn.soliqservis.uz/service/videos/44c16132-5c23-4752-a948-454d031fbc48.mp4",
    poster: "ssets/images/residency/poster.png"
  };

}


