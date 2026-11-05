import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-certificate-section',
  imports: [],
  templateUrl: './certificate-section.component.html',
  styleUrl: './certificate-section.component.css'
})
export class CertificateSectionComponent {

  constructor(private router: Router) {}
  goBack(): void {
  this.router.navigate(['/services/virtual-cashbox']);
}

  sectionCertData = {
    title: 'Sertifikat',
    subtitle: 'Bizning tizim rasmiy va sertifikatlangan',
    image: 'assets/images/vr-kassa/certificate.png',
    imageAlt: 'POS Virtual Kassa sertifikati',
  };


}
