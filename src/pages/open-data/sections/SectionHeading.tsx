import type { ReactNode } from 'react';

/** Ochiq ma'lumotlar bo'limlarining sarlavhasi */
export function SectionHeading({ title, subtitle }: { title: ReactNode; subtitle?: ReactNode }) {
  return (
    <header className="mb-6">
      <h2 className="text-2xl font-extrabold md:text-3xl">{title}</h2>
      {subtitle && <p className="mt-2 text-muted">{subtitle}</p>}
    </header>
  );
}
