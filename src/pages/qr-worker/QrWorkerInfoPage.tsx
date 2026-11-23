import { useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { Alert, Image, Skeleton } from 'antd';
import { BadgeCheck, CircleX } from 'lucide-react';
import { fetchStaticJson } from '@/api/external.api';
import { formatDate } from '@/lib/format';
import { TaxfreeIdCard, type TaxfreeWorker } from '@/components/taxfree/TaxfreeIdCard';
import { Girih } from '@/components/ui/Ornament';

/** Oddiy xodim guvohnomasi (public/assets/data/workers.json) */
interface WorkerInfo {
  id: string;
  lastName: string;
  firstName: string;
  middleName: string;
  position: string;
  certificateNumber: string;
  validFrom: string;
  validUntil: string;
  photoUrl: string;
  organizationName: string;
  organizationSubtitle: string;
  organizationLogoUrl: string;
}

type Result = { kind: 'taxfree'; worker: TaxfreeWorker } | { kind: 'worker'; worker: WorkerInfo } | { kind: 'not-found' };

/**
 * Xodim guvohnomasidagi QR-kod shu sahifaga olib keladi: /worker/qr-information/:id
 * Avval Tax-Free xodimlari ro'yxatidan qidiriladi, topilmasa — oddiy xodimlar ro'yxatidan.
 */
async function findWorker(id: string): Promise<Result> {
  const taxfree = await fetchStaticJson<TaxfreeWorker[]>('taxfree-workers.json').catch(() => []);
  const tf = taxfree.find((w) => w.id === id);
  if (tf) return { kind: 'taxfree', worker: tf };

  const workers = await fetchStaticJson<WorkerInfo[]>('workers.json');
  const w = workers.find((x) => x.id === id);
  return w ? { kind: 'worker', worker: w } : { kind: 'not-found' };
}

export default function QrWorkerInfoPage() {
  const { id = '' } = useParams();
  const { data, isLoading, isError } = useQuery({ queryKey: ['worker', id], queryFn: () => findWorker(id), enabled: !!id });

  if (data?.kind === 'taxfree') return <TaxfreeIdCard worker={data.worker} />;

  return (
    <div className="container-page grid min-h-[70vh] place-items-center py-10">
      <div className="w-full max-w-3xl">
        {isLoading && (
          <div className="card p-6">
            <Skeleton avatar active paragraph={{ rows: 5 }} />
          </div>
        )}
        {(isError || data?.kind === 'not-found' || !id) && (
          <Alert type="error" showIcon message="Ushbu QR-kod bo‘yicha xodim ma’lumoti topilmadi yoki muddati bekor qilingan." />
        )}
        {data?.kind === 'worker' && <WorkerCertificate worker={data.worker} />}
      </div>
    </div>
  );
}

function WorkerCertificate({ worker: w }: { worker: WorkerInfo }) {
  const expired = new Date() > new Date(w.validUntil);
  const fullName = `${w.lastName} ${w.firstName} ${w.middleName}`;

  return (
    <article className="relative animate-fade-up overflow-hidden rounded-[calc(var(--radius-card)+8px)] border border-line bg-surface shadow-[var(--shadow-card-hover)]">
      {/* Xavfsizlik naqshi */}
      <Girih className="text-brand-900/[0.06]" fade="none" size={56} />

      <header className="relative flex items-center gap-4 overflow-hidden bg-brand-900 p-5 text-white">
        <Girih className="text-white/[0.08]" fade="left" size={56} />
        <img src={w.organizationLogoUrl} alt="" className="size-14 rounded-full bg-white p-1" />
        <div>
          <h1 className="text-xl font-semibold">{w.organizationName}</h1>
          <p className="text-sm text-white/80">{w.organizationSubtitle}</p>
        </div>
      </header>
      <p className="relative bg-tilla-400 py-1.5 text-center text-sm font-bold tracking-widest text-tilla-950 uppercase">Xizmat guvohnomasi</p>

      <div className="relative grid gap-6 p-6 sm:grid-cols-[200px_1fr]">
        <div className="flex flex-col items-center gap-3">
          <div className="overflow-hidden rounded-xl ring-4 ring-brand-100 [&_img]:!w-[200px] [&_img]:object-cover">
            <Image src={w.photoUrl} alt="Xodim rasmi" />
          </div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold ${
              expired ? 'bg-red-100 text-red-700' : 'bg-firuza-100 text-firuza-700'
            }`}
          >
            {expired ? <CircleX className="size-4" /> : <BadgeCheck className="size-4" />}
            {expired ? 'Muddati tugagan' : 'Amal qilmoqda'}
          </span>
        </div>
        <dl className="space-y-4">
          <Row label="F.I.O." value={<span className="text-xl font-bold">{fullName}</span>} />
          <Row label="Lavozimi" value={w.position} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Row label="Guvohnoma raqami" value={<span className="font-mono font-bold">{w.certificateNumber}</span>} />
            <Row label="Amal qilish muddati" value={`${formatDate(w.validFrom)} – ${formatDate(w.validUntil)}`} />
          </div>
        </dl>
      </div>
    </article>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs font-semibold tracking-wide text-muted uppercase">{label}</dt>
      <dd className="mt-0.5 font-semibold">{value}</dd>
    </div>
  );
}
