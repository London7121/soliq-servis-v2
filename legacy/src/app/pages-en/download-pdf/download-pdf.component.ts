import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { HomeBtnComponent } from "../../components/home-btn/home-btn.component";

@Component({
  selector: 'app-download-pdf',
  imports: [TranslateModule, NgFor, HomeBtnComponent],
  templateUrl: './download-pdf.component.html',
  styleUrl: './download-pdf.component.css',
})
export class DownloadPdfComponent {
  extraInfo =
    'The documents below provide detailed information about the Tax Free system, applicable procedures, and requirements for tourists.';

  docs = [
    {
      title: 'VAT refund procedure',
      // title: 'TAXFREE.DOCS.VAT_REFUND',
      link: 'https://cdn.soliqservis.uz/service/vat-refound/6ed4b1f7-f1e2-43c8-b131-573b6f684ddf.pdf',
    },
    {
      title: 'Tax Free in the mobile application',
      // title: 'TAXFREE.DOCS.MOBILE_APP',
      link: 'https://cdn.soliqservis.uz/service/taxfre-app-pdf/74849998-21ed-4f81-b355-6d147cc2e4f0.pdf',
    },
    {
      title: 'Decision on Tax Free',
      // title: 'TAXFREE.DOCS.DECISION',
      link: 'assets/pdf/taxfree_qaror.pdf',
    },
  ];
}
