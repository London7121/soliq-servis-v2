import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';

/**
 * Bo'lim ichki sahifalarining umumiy qobig'i: orqaga havola + ikki rangli sarlavha.
 * (Virtual kassa, Marksheyderlik bo'limlari)
 */
export function SubPage({
  backTo,
  backLabel = 'Bosh sahifaga qaytish',
  prefix,
  accent,
  subtitle,
  actions,
  children,
}: {
  backTo: string;
  backLabel?: string;
  prefix: string;
  accent?: string;
  subtitle?: string;
  /** O'ng yuqoridagi tugmalar */
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="container-page py-10 md:py-14">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <Link
          to={backTo}
          className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2 text-sm font-semibold transition hover:border-brand-400 hover:text-brand-700"
        >
          <ArrowLeft className="size-4" />
          {backLabel}
        </Link>
        {actions}
      </div>
      <header className="mb-10 max-w-3xl animate-fade-up">
        <h1 className="text-3xl font-extrabold md:text-4xl">
          {prefix}{' '}
          {accent && <span className="bg-gradient-to-r from-brand-600 to-violet-500 bg-clip-text text-transparent">{accent}</span>}
        </h1>
        {subtitle && <p className="mt-3 text-lg text-muted">{subtitle}</p>}
      </header>
      {children}
    </section>
  );
}
