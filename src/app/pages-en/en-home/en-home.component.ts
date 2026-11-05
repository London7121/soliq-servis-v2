import { Component } from '@angular/core';
// import { NavbarComponent } from '../navbar/navbar.component';
import { HeroComponent } from '../hero/hero.component';
import { AdvantagesComponent } from '../advantages/advantages.component';
import { ProcessComponent } from '../process/process.component';
// import { RefundCalculatorComponent } from '../refund-calculator/refund-calculator.component';
// import { SoliqAppComponent } from '../soliq-app/soliq-app.component';
// import { FaqComponent } from '../faq/faq.component';
// import { ChatAssistantComponent } from "../chat-assistant/chat-assistant.component";
// import { FooterComponent } from '../footer/footer.component';
// import { AirportsComponent } from "../airports/airports.component";
// import { UpdatesComponent } from "../updates/updates.component";
// import { DownloadPdfComponent } from "../download-pdf/download-pdf.component";
import { RouterModule } from "@angular/router";

@Component({
  selector: 'app-en-home',
  imports: [
    // NavbarComponent,
    HeroComponent,
    AdvantagesComponent,
    ProcessComponent,
    // RefundCalculatorComponent,
    // SoliqAppComponent,
    // FaqComponent,
    // AirportsComponent,
    // UpdatesComponent,
    // DownloadPdfComponent,
    // FooterComponent,
    RouterModule
],
  templateUrl: './en-home.component.html',
  styleUrl: './en-home.component.css',
})
export class EnHomeComponent {}
