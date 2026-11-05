import { Download, Users } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

const ACTUAL_DATE = '19.06.2026 yil holatiga';
const DOWNLOAD_URL = 'https://cdn.soliqservis.uz/service/Qomita_a`zolari/a0700a1e-935f-49df-948f-8c3f218ec1dd.docx';

const COMMITTEES = [
  {
    title: 'Strategiya va investitsiyalar qo‘mitasi',
    members: [
      { fullName: 'Z.Qurbanov', role: 'Qo‘mita raisi' },
      { fullName: 'Y.Narziyev', role: 'A’zo' },
      { fullName: 'S.Saidbekova', role: 'A’zo' },
      { fullName: 'Sh.Xakimov', role: 'Kotib' },
    ],
  },
  {
    title: 'Audit qo‘mitasi',
    members: [
      { fullName: 'B.Turopov', role: 'Qo‘mita raisi' },
      { fullName: 'Z.Qurbanov', role: 'A’zo' },
      { fullName: 'S.Saidbekova', role: 'A’zo' },
      { fullName: 'U.Qodirov', role: 'Kotib' },
    ],
  },
  {
    title: 'Tayinlovlar va haq to‘lash qo‘mitasi',
    members: [
      { fullName: 'S.Saidbekova', role: 'Qo‘mita raisi' },
      { fullName: 'B.Turopov', role: 'A’zo' },
      { fullName: 'Z.Qurbanov', role: 'A’zo' },
      { fullName: 'F.Saydaliyev', role: 'Kotib' },
    ],
  },
  {
    title: 'Korrupsiyaga qarshi kurashish va etika qo‘mitasi',
    members: [
      { fullName: 'Z.Qurbanov', role: 'Qo‘mita raisi' },
      { fullName: 'Y.Narziyev', role: 'A’zo' },
      { fullName: 'B.Turopov', role: 'A’zo' },
      { fullName: 'Sh.Yuldashev', role: 'Kotib' },
    ],
  },
];

export default function CommitteeSection() {
  return (
    <>
      <SectionHeading title="“Soliq-servis” AJ qo‘mitalari tarkibi" subtitle={ACTUAL_DATE} />
      <div className="grid gap-5 md:grid-cols-2">
        {COMMITTEES.map((c) => (
          <section key={c.title} className="card overflow-hidden">
            <h3 className="flex items-center gap-2.5 bg-surface-2 px-5 py-3.5 font-bold">
              <Users className="size-5 text-brand-600" />
              {c.title}
            </h3>
            <ol className="divide-y divide-line">
              {c.members.map((m, i) => (
                <li key={m.fullName + m.role} className="flex items-center gap-3 px-5 py-3 text-sm">
                  <span className="w-5 text-muted tabular-nums">{i + 1}.</span>
                  <span className="flex-1 font-semibold">{m.fullName}</span>
                  <span className={m.role === 'Qo‘mita raisi' ? 'font-semibold text-brand-600' : 'text-muted'}>{m.role}</span>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
      <a
        href={DOWNLOAD_URL}
        download="Qomitalar-tarkibi"
        className="mt-6 inline-flex items-center gap-2 rounded-xl border-2 border-brand-600 px-5 py-3 font-semibold text-brand-700 transition hover:bg-brand-600 hover:text-white dark:text-brand-300"
      >
        <Download className="size-5" />
        Ro‘yxatni yuklab olish
      </a>
    </>
  );
}
