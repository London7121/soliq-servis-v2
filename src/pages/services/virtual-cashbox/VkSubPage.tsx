import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';

/** Virtual kassa bo'lim sahifalarining umumiy qobig'i: orqaga havola + ikki rangli sarlavha */
export function VkSubPage({
  prefix,
  accent,
  subtitle,
  children,
}: {
  prefix: string;
  accent?: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <section className="container-page py-10 md:py-14">
      <Link
        to="/services/virtual-cashbox"
        className="mb-8 inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2 text-sm font-semibold transition hover:border-brand-400 hover:text-brand-700"
      >
        <ArrowLeft className="size-4" />
        Bosh sahifaga qaytish
      </Link>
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
