import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { OrnamentRule } from '@/components/ui/Ornament';
import { useTranslation } from 'react-i18next';

/**
 * Bo'lim ichki sahifalarining umumiy qobig'i: orqaga havola + ikki rangli sarlavha.
 * (Virtual kassa, Marksheyderlik bo'limlari)
 */
export function SubPage({
  backTo,
  backLabel,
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
  const { t } = useTranslation();
  return (
    <section className="container-page py-10 md:py-14">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <Link
          to={backTo}
          className="group inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2 text-sm font-medium transition hover:border-tilla-400 hover:text-brand-700 dark:hover:text-brand-300"
        >
          <ArrowLeft className="size-4 transition group-hover:-translate-x-0.5" />
          {backLabel ?? t('UI.BACK_HOME')}
        </Link>
        {actions}
      </div>
      <header className="mb-10 max-w-3xl animate-fade-up">
        <h1 className="text-[2rem] leading-tight font-semibold md:text-[2.6rem]">
          {prefix}{' '}
          {accent && <span className="text-brand-700 italic dark:text-brand-300">{accent}</span>}
        </h1>
        <OrnamentRule className="mt-4" />
        {subtitle && <p className="mt-4 text-lg text-muted">{subtitle}</p>}
      </header>
      {children}
    </section>
  );
}
