import { useTranslation } from 'react-i18next';
import { PatternPanel } from '@/components/ui/Ornament';
import { Reveal } from '@/components/ui/Reveal';
import { DownloadButton, Monogram } from '../components/bits';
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
  const { t } = useTranslation();
  return (
    <>
      <SectionHeading title="“Soliq-servis” AJ qo‘mitalari tarkibi" subtitle={ACTUAL_DATE} />
      <div className="grid gap-6 md:grid-cols-2">
        {COMMITTEES.map((c, ci) => {
          const chair = c.members.find((m) => m.role === 'Qo‘mita raisi');
          const others = c.members.filter((m) => m !== chair);
          return (
            <Reveal key={c.title} delay={ci * 60} className="overflow-hidden rounded-xl border border-line bg-surface">
              <PatternPanel tone="brand" accent="top" fade="right">
                <div className="flex items-center gap-3 px-5 py-4">
                  <span className="font-display text-2xl text-tilla-300 tabular-nums">{String(ci + 1).padStart(2, '0')}</span>
                  <h3 className="font-display text-lg leading-snug font-semibold">{c.title}</h3>
                </div>
              </PatternPanel>
              {chair && (
                <div className="flex items-center gap-4 border-b border-line bg-tilla-50/60 px-5 py-4 dark:bg-tilla-500/5">
                  <Monogram name={chair.fullName} />
                  <div>
                    <p className="font-display text-lg font-semibold">{chair.fullName}</p>
                    <p className="text-xs font-semibold tracking-wider text-tilla-700 uppercase dark:text-tilla-300">{t('OPEN_DATA.CHAIR')}</p>
                  </div>
                </div>
              )}
              <ul className="divide-y divide-line">
                {others.map((m) => (
                  <li key={m.fullName + m.role} className="flex items-center justify-between gap-3 px-5 py-3 text-sm">
                    <span className="font-medium">{m.fullName}</span>
                    <span className="text-muted">{m.role === 'Kotib' ? t('OPEN_DATA.SECRETARY') : t('OPEN_DATA.MEMBER')}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
      <DownloadButton href={DOWNLOAD_URL} fileName="Qomitalar-tarkibi" />
    </>
  );
}
