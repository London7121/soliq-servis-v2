/** Ilova birinchi ochilganda (tarjimalar yuklanayotganda) ko'rinadigan logotipli loader */
export function FullScreenLoader() {
  return (
    <div className="fixed inset-0 z-[3000] grid place-items-center bg-page">
      <div className="relative grid size-24 place-items-center">
        <span className="absolute inset-0 animate-spin rounded-full border-4 border-brand-100 border-t-brand-600 dark:border-brand-900 dark:border-t-brand-400" />
        <img src="/assets/images/icons/logo.svg" alt="Soliq Servis" className="size-12" />
      </div>
    </div>
  );
}

/** Sahifa ichidagi bo'lim yuklanayotganda */
export function PageLoader() {
  return (
    <div className="grid min-h-[50vh] place-items-center">
      <span className="size-10 animate-spin rounded-full border-4 border-brand-100 border-t-brand-600 dark:border-brand-900 dark:border-t-brand-400" />
    </div>
  );
}
