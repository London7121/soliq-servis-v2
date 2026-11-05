import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
// import { VrKassaModulesComponent } from "../../vr-kassa-modules/vr-kassa-modules.component";

interface VideoItem {
  apiId: string;
  title: string;
  description: string;
  src?: string;
  date: string;
  views: number;
}

@Component({
  selector: 'app-virtual-cashbox',
  standalone: true,
  imports: [
    TranslateModule,
    CommonModule,
    ReactiveFormsModule,
    // VrKassaModulesComponent
  ],
  templateUrl: './virtual-cashbox.component.html',
  styleUrl: './virtual-cashbox.component.css'
})

export class VirtualCashboxComponent {
  contactForm!: FormGroup;
  constructor(private fb: FormBuilder) { }
  private readonly translate = inject(TranslateService);

  ngOnInit() {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      phone: ['', Validators.required],
      message: ['']
    });
  }

  submitForm() {
    if (this.contactForm.valid) {
      window.location.reload()
    } else {
      this.contactForm.markAllAsTouched();
    }
  }
  openSite(url: string = "https://vk.soliqservis.uz/") {
    window.open(url, '_blank');
  }

  videos: VideoItem[] = [
    {
      apiId: "https://cdn.soliqservis.uz/service/videos/6a3f6b6a-fa0f-487d-8923-4d4d86acb6a6.mp4",
      title: "VCASH.VK.FULL_GUIDE.TITLE",
      description: "VCASH.VK.FULL_GUIDE.DESC",
      date: "2025-03-12",
      views: 12450
    },
    {
      apiId: "https://cdn.soliqservis.uz/service/videos/c9daab98-d6a9-4c14-b0f2-4a28b2949d2a.mp4",
      title: "VCASH.VK.CLICK.TITLE",
      description: "VCASH.VK.CLICK.DESC",
      date: "2025-05-12",
      views: 9800
    },
    {
      apiId: "https://cdn.soliqservis.uz/service/videos/d10ad995-f6c4-4205-baaf-54d023c7aae4.mp4",
      title: "VCASH.VK.UZUM.TITLE",
      description: "VCASH.VK.UZUM.DESC",
      date: "2025-07-12",
      views: 7825
    }
  ];

  businessList = [
    {
      title: "VCASH.BUSINESS.ITEM1.TITLE",
      desc: "VCASH.BUSINESS.ITEM1.DESC",
      img: "../../../../assets/images/vr-kassa/ovqat.jpg",
      features: [
        "VCASH.BUSINESS.ITEM1.FEATURE1",
        "VCASH.BUSINESS.ITEM1.FEATURE2",
        "VCASH.BUSINESS.ITEM1.FEATURE3"
      ],
      link: "https://vk.soliqservis.uz/business/1"
    },
    {
      title: "VCASH.BUSINESS.ITEM2.TITLE",
      desc: "VCASH.BUSINESS.ITEM2.DESC",
      img: "../../../../assets/images/vr-kassa/mebel.jpg",
      features: [
        "VCASH.BUSINESS.ITEM2.FEATURE1",
        "VCASH.BUSINESS.ITEM2.FEATURE2",
        "VCASH.BUSINESS.ITEM2.FEATURE3"
      ],
      link: "https://vk.soliqservis.uz/business/2"
    },
    {
      title: "VCASH.BUSINESS.ITEM3.TITLE",
      desc: "VCASH.BUSINESS.ITEM3.DESC",
      img: "../../../../assets/images/vr-kassa/dorixona.jpg",
      features: [
        "VCASH.BUSINESS.ITEM3.FEATURE1",
        "VCASH.BUSINESS.ITEM3.FEATURE2",
        "VCASH.BUSINESS.ITEM3.FEATURE3"
      ],
      link: "https://vk.soliqservis.uz/business/3"
    },
    {
      title: "VCASH.BUSINESS.ITEM4.TITLE",
      desc: "VCASH.BUSINESS.ITEM4.DESC",
      img: "../../../../assets/images/vr-kassa/elektronika.webp",
      features: [
        "VCASH.BUSINESS.ITEM4.FEATURE1",
        "VCASH.BUSINESS.ITEM4.FEATURE2",
        "VCASH.BUSINESS.ITEM4.FEATURE3"
      ],
      link: "https://vk.soliqservis.uz/business/4"
    },
    {
      title: "VCASH.BUSINESS.ITEM5.TITLE",
      desc: "VCASH.BUSINESS.ITEM5.DESC",
      img: "../../../../assets/images/vr-kassa/kiyim.png",
      features: [
        "VCASH.BUSINESS.ITEM5.FEATURE1",
        "VCASH.BUSINESS.ITEM5.FEATURE2",
        "VCASH.BUSINESS.ITEM5.FEATURE3"
      ],
      link: "https://vk.soliqservis.uz/business/5"
    }
  ];

  stepsLine = [
    { icon: "assets/icons/user.svg", label: "VCASH.STEPS_LINE.STEP1" },
    { icon: "assets/icons/shop-svgrepo-com.svg", label: "VCASH.STEPS_LINE.STEP2" },
    { icon: "assets/icons/card-transfer-svgrepo-com.svg", label: "VCASH.STEPS_LINE.STEP3" },
    { icon: "assets/icons/print-svgrepo-com.svg", label: "VCASH.STEPS_LINE.STEP4" }
  ];

  steps = [
    {
      num: 1,
      title: "VCASH.STEPS_CARDS.STEP1.TITLE",
      desc: "VCASH.STEPS_CARDS.STEP1.DESC",
      btn: "VCASH.STEPS_CARDS.NEXT",
      icon: "assets/icons/user.svg",
    },
    {
      num: 2,
      title: "VCASH.STEPS_CARDS.STEP2.TITLE",
      desc: "VCASH.STEPS_CARDS.STEP2.DESC",
      btn: "VCASH.STEPS_CARDS.NEXT",
      icon: "assets/icons/store.svg",
    },
    {
      num: 3,
      title: "VCASH.STEPS_CARDS.STEP3.TITLE",
      desc: "VCASH.STEPS_CARDS.STEP3.DESC",
      btn: "VCASH.STEPS_CARDS.NEXT",
      icon: "assets/icons/tax.svg",
    },
    {
      num: 4,
      title: "VCASH.STEPS_CARDS.STEP4.TITLE",
      desc: "VCASH.STEPS_CARDS.STEP4.DESC",
      btn: "VCASH.STEPS_CARDS.NEXT",
      icon: "assets/icons/printer.svg",
    }
  ];

  // contactPoints = [
  //   "24 soat ichida bepul konsultatsiya",
  //   "Shaxsiy menejer tayinlash",
  //   "14 kunlik bepul sinov muddati"
  // ];

  contactPoints = [
    'VCASH.CONTACT.POINT1',
    'VCASH.CONTACT.POINT2',
    'VCASH.CONTACT.POINT3'
  ];

}


