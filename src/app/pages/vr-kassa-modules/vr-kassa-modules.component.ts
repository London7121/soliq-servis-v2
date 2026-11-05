import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { TableModule } from 'primeng/table';
import "primeicons/primeicons.css";

interface VrKassaModule {
  name: string;
  version: string;
  fileUrl: string;
}

@Component({
  selector: 'app-vr-kassa-modules',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    DialogModule,
    TableModule
  ],
  templateUrl: './vr-kassa-modules.component.html',
  styleUrls: ['./vr-kassa-modules.component.css']
})
export class VrKassaModulesComponent {

  dialogVisible = false;

  // 🔹 HOZIRCHA STATIK DATA
  modules: VrKassaModule[] = [
    {
      name: 'POS Virtual Kassa',
      version: 'v2.0.0',
      fileUrl: '/assets/modules/vr-kassa-core.exe'
    },
    // {
    //   name: 'VR-Kassa Fiscal Driver',
    //   version: 'v2.1.0',
    //   fileUrl: '/assets/modules/vr-kassa-fiscal.exe'
    // },
    // {
    //   name: 'VR-Kassa USB Driver',
    //   version: 'v1.0.8',
    //   fileUrl: '/assets/modules/vr-kassa-usb.exe'
    // }
  ];

  openDialog(): void {
    this.dialogVisible = true;
  }

  download(module: VrKassaModule): void {
    window.open(module.fileUrl, '_blank');
  }
}
