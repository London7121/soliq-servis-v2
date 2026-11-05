// import { NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';
import { CarouselModule } from 'primeng/carousel';
import { RouterLink } from "@angular/router";
// import { Tag } from "primeng/tag";

export interface NewsItem {
  title: string;
  body?: string;
  image?: string;
}

@Component({
  selector: 'app-news-carousel',
  imports: [CarouselModule, RouterLink],
  templateUrl: './news-carousel.component.html',
  styleUrl: './news-carousel.component.css'
})

export class NewsCarouselComponent {
  @Input() newsData: NewsItem[] = [];

  responsiveOptions = [
    {
      breakpoint: '1024px',
      numVisible: 1,
      numScroll: 1
    }
  ];

  getImage(img: string | undefined, i: number) {
    return img || `https://picsum.photos/seed/news${i}/800/450`;
  }
}
