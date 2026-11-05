import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { HomeBtnComponent } from '../../components/home-btn/home-btn.component';
import { Router } from '@angular/router';

interface ProcessStep {
  step: string;
  title: string;
  desc: string;
  note: string;
}

interface Step {
  title: string;
  description: string;
}

@Component({
  selector: 'app-process',
  imports: [NgFor, NgIf, HomeBtnComponent],
  templateUrl: './process.component.html',
  styleUrl: './process.component.css',
})
export class ProcessComponent {
  showButton = false;

  constructor(private router: Router) {
    this.showButton = this.router.url === '/en/taxfree-steps';
  }
  PROCESS_STEPS: ProcessStep[] = [
    {
      step: '01',
      title: 'Go Shopping',
      desc: 'Purchase items like clothing, electronics, or souvenirs.',
      note: 'Note: Food products are excluded',
    },

    {
      step: '02',
      title: 'Get QR Receipt',
      desc: 'Ask the cashier for a receipt. ',
      note: 'It must include a special QR code for the Tax system.',
    },

    {
      step: '03',
      title: 'Scan in Soliq App',
      desc: 'Open the Soliq mobile app and scan the QR code in Tax Free section.',
      note: 'Instant registration.',
    },

    {
      step: '04',
      title: 'Claim Refund',
      desc: 'At the airport before departure, visit the Tax Free counter. Receive cash or request card payment.',
      note: 'Departure points: All international airports',
    },
  ];

  steps: ProcessStep[] = this.PROCESS_STEPS;

  stepss: Step[] = [
    {
      title: 'Step 1. Make a Purchase at a Participating Store',
      description:
        'Purchase goods at a retail store participating in the Tax Free program. These stores are usually marked with a Tax Free sign.',
    },
    {
      title: 'Step 2. Receive a Receipt with a QR Code',
      description:
        'After completing the purchase, the cashier will issue a receipt containing a QR code. This receipt confirms that your purchase is eligible for a Tax Free refund.',
    },
    {
      title: 'Step 3. Scan the QR Code in the Mobile Application',
      description:
        'Download the official Tax Free Uzbekistan mobile application and scan the QR code on your receipt. The purchase details will automatically appear in the application.',
    },
    {
      title: 'Step 4. Arrive at the Airport Before Departure',
      description:
        'Before leaving Uzbekistan, go to the Tax Free service desk located at the international airport.',
    },
    {
      title: 'Step 5. Verification at the Tax Free Desk',
      description:
        'Present your passport and boarding pass to the Tax Free operator. The operator will verify your receipts registered in the system.',
    },
    {
      title: 'Step 6. Receive Your Refund',
      description:
        'After verification, the refundable Tax Free amount will be processed and paid using the available refund methods such as cash at the airport or transfer to a bank card.',
    },
  ];

  notes = [
    'Tax Free applies to most goods purchased in Uzbekistan, except food products.',
    'Goods should be in original package and not used.',
    'The QR code receipt must be scanned in the mobile application within 10 days after purchase.',
  ];
}
