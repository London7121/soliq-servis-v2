import type { ReactNode } from 'react';
import { OrnamentRule } from '@/components/ui/Ornament';

/** Ochiq ma'lumotlar bo'limlarining sarlavhasi */
export function SectionHeading({ title, subtitle }: { title: ReactNode; subtitle?: ReactNode }) {
  return (
    <header className="mb-8">
      <h2 className="max-w-3xl text-[1.35rem] leading-snug font-semibold text-balance md:text-[1.6rem]">{title}</h2>
      <OrnamentRule className="mt-3" />
      {subtitle && (
        <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-tilla-50 px-3 py-1 text-xs font-semibold tracking-wide text-tilla-700 uppercase dark:bg-tilla-500/10 dark:text-tilla-300">
          {subtitle}
        </p>
      )}
    </header>
  );
}
