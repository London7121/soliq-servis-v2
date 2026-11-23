import type { ReactNode } from 'react';
import { OrnamentRule } from '@/components/ui/Ornament';

/** Admin sahifalarining sarlavhasi: nom, izoh va o'ngda tugmalar */
export function AdminPageHeader({ title, subtitle, actions }: { title: ReactNode; subtitle?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-[1.75rem] leading-tight font-semibold text-ink">{title}</h1>
        <OrnamentRule className="mt-3" />
        {subtitle && <p className="mt-3 text-sm text-muted">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

/** Admin jadvallari uchun oq kartochka */
export function AdminCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`overflow-hidden rounded-xl border border-line bg-surface ${className}`}>{children}</div>;
}
