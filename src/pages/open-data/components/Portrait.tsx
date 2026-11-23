import { PersonPhoto } from '@/components/ui/PersonPhoto';

/**
 * Xodim portreti: barcha burchaklari bir xil yumaloq, ingichka tilla hoshiya, pastda yumshoq soya.
 * Rahbariyat, markaziy apparat va hududiy bo'linmalarda bir xil uslub.
 */
export function Portrait({ src, name, className = '' }: { src?: string; name?: string; className?: string }) {
  return (
    <div className={`relative rounded-xl bg-gradient-to-br from-tilla-200 via-tilla-400/80 to-tilla-300 p-[2px] shadow-[0_14px_30px_-18px_rgba(17,28,55,0.5)] ${className}`}>
      <div className="relative size-full overflow-hidden rounded-[10px] bg-brand-900">
        <PersonPhoto src={src} name={name} className="size-full" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-brand-950/30 to-transparent" />
      </div>
    </div>
  );
}
