import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { NgFor } from '@angular/common';
import { Dialog } from "primeng/dialog";

@Component({
  selector: 'app-surveying',
  standalone: true,
  imports: [TranslateModule, NgFor, Dialog],
  templateUrl: './surveying.component.html',
  styleUrl: './surveying.component.css'
})
export class SurveyingComponent {

  previewVisible = false;
  previewImage = '';
  scrollTo(sectionId: string): void {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      try { history.pushState(null, '', `#${sectionId}`); } catch { }
    }
  }

  onAnchorClick(event: Event, sectionId: string): void {
    event.preventDefault();
    this.scrollTo(sectionId);
  }

  openPdf() {
    window.open('assets/pdf/Marksheyderlik xizmati.pdf', '_blank');
  }

  openImage(img: string) {
    this.previewImage = img;
    this.previewVisible = true;
  }

  galleryItems = [
    {
      img: "./../../../assets/images/surveying_work/p1.jpg",
      alt: "SURVEY.GALLERY.ALT1",
      caption: "SURVEY.GALLERY.CAP1"
    },
    {
      img: "./../../../assets/images/surveying_work/p2.jpg",
      alt: "SURVEY.GALLERY.ALT2",
      caption: "SURVEY.GALLERY.CAP2"
    },
    {
      img: "./../../../assets/images/surveying_work/p3.jpg",
      alt: "SURVEY.GALLERY.ALT3",
      caption: "SURVEY.GALLERY.CAP3"
    },
    {
      img: "./../../../assets/images/surveying_work/p4.jpg",
      alt: "SURVEY.GALLERY.ALT3",
      caption: "SURVEY.GALLERY.CAP3"
    },
    {
      img: "./../../../assets/images/surveying_work/p5.jpg",
      alt: "SURVEY.GALLERY.ALT3",
      caption: "SURVEY.GALLERY.CAP3"
    },
    {
      img: "./../../../assets/images/surveying_work/p6.jpg",
      alt: "SURVEY.GALLERY.ALT3",
      caption: "SURVEY.GALLERY.CAP3"
    },
    // {
    //   img: "./../../../assets/images/surveying_work/p7.jpg",
    //   alt: "SURVEY.GALLERY.ALT3",
    //   caption: "SURVEY.GALLERY.CAP3"
    // },
    // {
    //   img: "./../../../assets/images/surveying_work/p8.jpg",
    //   alt: "SURVEY.GALLERY.ALT3",
    //   caption: "SURVEY.GALLERY.CAP3"
    // },
  ];

}


