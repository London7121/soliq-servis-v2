import { Component } from '@angular/core';
import { Card } from "primeng/card";
import { TableModule } from "primeng/table";
import { Button } from "primeng/button";
import { NgFor } from '@angular/common';

interface CommitteeMember {
  id: number;
  fullName: string;
  role: string;
}

interface Committee {
  title: string;
  members: CommitteeMember[];
}

@Component({
  selector: 'app-committee',
  imports: [Card, TableModule, Button, NgFor],
  templateUrl: './committee.component.html',
  styleUrl: './committee.component.css',
})
export class CommitteeComponent {
  title = `"Soliq-servis" AJ qo'mitalari tarkibi`;
  actualDate = '19.06.2026 yil holatiga';

  committees: Committee[] = [
    {
      title: `Strategiya va investitsiyalar qo'mitasi`,
      members: [
        { id: 1, fullName: 'Z.Qurbanov', role: `Qo'mita raisi` },
        { id: 2, fullName: 'Y.Narziyev', role: `A'zo` },
        { id: 3, fullName: 'S.Saidbekova', role: `A'zo` },
        { id: 4, fullName: 'Sh.Xakimov', role: 'Kotib' },
      ],
    },
    {
      title: `Audit qo'mitasi`,
      members: [
        { id: 1, fullName: 'B.Turopov', role: `Qo'mita raisi` },
        { id: 2, fullName: 'Z.Qurbanov', role: `A'zo` },
        { id: 3, fullName: 'S.Saidbekova', role: `A'zo` },
        { id: 4, fullName: 'U.Qodirov', role: 'Kotib' },
      ],
    },
    {
      title: `Tayinlovlar va haq to'lash qo'mitasi`,
      members: [
        { id: 1, fullName: 'S.Saidbekova', role: `Qo'mita raisi` },
        { id: 2, fullName: 'B.Turopov', role: `A'zo` },
        { id: 3, fullName: 'Z.Qurbanov', role: `A'zo` },
        { id: 4, fullName: 'F.Saydaliyev', role: 'Kotib' },
      ],
    },
    {
      title: `Korrupsiyaga qarshi kurashish va etika qo'mitasi`,
      members: [
        { id: 1, fullName: 'Z.Qurbanov', role: `Qo'mita raisi` },
        { id: 2, fullName: 'Y.Narziyev', role: `A'zo` },
        { id: 3, fullName: 'B.Turopov', role: `A'zo` },
        { id: 4, fullName: 'Sh.Yuldashev', role: 'Kotib' },
      ],
    },
  ];

  downloadPdf(): void {
    const link = document.createElement('a');
    link.href =
      'https://cdn.soliqservis.uz/service/Qomita_a`zolari/a0700a1e-935f-49df-948f-8c3f218ec1dd.docx';
    link.download = 'Qomitalar-tarkibi';
    link.click();
  }
}
