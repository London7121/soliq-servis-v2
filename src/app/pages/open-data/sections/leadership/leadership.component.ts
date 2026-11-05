import { Component, ElementRef, ViewChild, HostListener } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule, NgIf } from '@angular/common';
import { NbIconModule } from '@nebular/theme';
import { RouterLink } from '@angular/router';
import { Dialog } from 'primeng/dialog';
import { Tag } from 'primeng/tag';
import { Button } from 'primeng/button';
import { Card } from 'primeng/card';

interface Leader {
  key: string;
  image: string;
  timelineCount: number;
  hasBio?: boolean;
}

@Component({
  selector: 'app-open-data-leadership',
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    NbIconModule,
    Dialog,
    Tag,
    Button,
    Card,
    NgIf,
  ],
  templateUrl: './leadership.component.html',
  styleUrl: './leadership.component.css',
})
export class OpenDataLeadershipComponent {
  bioOpen = false;
  bioOpen1 = false;
  bioOpen2 = false;
  bioOpen3 = false;
  modalOpen: boolean = false;

  @ViewChild('bioOverlay') bioOverlay?: ElementRef<HTMLDivElement>;

  leaders: Leader[] = [
    {
      key: 'LEADERSHIP',
      image:
        'https://i.pinimg.com/736x/9f/35/00/9f3500cd9b6727a0e63ac2f36ca51ce5.jpg',
      timelineCount: 17,
      hasBio: true,
    },
    {
      key: 'LEADERSHIP1',
      image:
        'https://i.pinimg.com/736x/9f/35/00/9f3500cd9b6727a0e63ac2f36ca51ce5.jpg',
      timelineCount: 34,
      hasBio: true,
    },
    {
      key: 'LEADERSHIP2',
      image:
        'https://cdn.soliqservis.uz/service/abror-zam/94dbd8d7-1fd6-41f4-9c0f-de72f834f1eb.JPG',
      timelineCount: 16,
      hasBio: true,
    },
    {
      key: 'LEADERSHIP3',
      image:
        'https://cdn.soliqservis.uz/service/shuxratstr/026b6d7d-4358-4660-a030-a2a493adc841.jpg',
      timelineCount: 16,
      hasBio: false,
    },
    // {
    //   key: 'LEADERSHIP3',
    //   image:
    //     'https://i.pinimg.com/736x/9f/35/00/9f3500cd9b6727a0e63ac2f36ca51ce5.jpg',
    //   timelineCount: 16,
    //   hasBio: false,
    // },
  ];

  activeLeader: Leader | null = null;

  openBio(leader: Leader) {
    if (!leader.hasBio) {
      return;
    }
    this.activeLeader = leader;
    this.modalOpen = true;
  }

  closeBio() {
    this.activeLeader = null;
    this.modalOpen = false;
  }

  getTimeline(count: number): number[] {
    return Array.from({ length: count }, (_, i) => i + 1);
  }
}
