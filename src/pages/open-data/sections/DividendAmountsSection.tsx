import { Info } from 'lucide-react';
import { PatternPanel } from '@/components/ui/Ornament';
import { SectionHeading } from './SectionHeading';

export default function DividendAmountsSection() {
  return (
    <>
      <SectionHeading title="“Soliq-servis” AJ tomonidan oxirgi uch yilda xisoblangan xamda to‘langan dividend summalari to‘g‘risida ma’lumot" />
      <PatternPanel tone="paper" accent="left" fade="right" className="rounded-xl">
        <div className="flex gap-4 p-6 leading-relaxed md:p-8">
        <Info className="mt-1 size-6 shrink-0 text-tilla-600" />
        <p className="text-lg">
          O‘zbekiston Respublikasi Prezidentining 2025-yil 23-maydagi PQ-190-son qaroriga asosan “Soliq-servis” davlat unitar korxonasi Soliq
          qo‘mitasi muassisligida aksiyadorlik jamiyati sifatida qayta tashkil etilgan va oxirgi uch yil uchun dividendlar e’lon qilinmagan.
        </p>
        </div>
      </PatternPanel>
    </>
  );
}
