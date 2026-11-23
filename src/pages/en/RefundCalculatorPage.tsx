import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Banknote, CreditCard, Minus, TrendingDown, TrendingUp } from 'lucide-react';
import { fetchCbuRates } from '@/api/external.api';
import { calcRefund, formatAmount, normalizeDecimal, TAXFREE_MIN_UZS } from '@/lib/taxfree';
import { Girih } from '@/components/ui/Ornament';
import { EnPageHeader } from './components/EnSections';

type Currency = 'uzs' | 'usd' | 'eur';

interface Amounts {
  uzs: number | null;
  usd: number | null;
  eur: number | null;
}

const EMPTY: Amounts = { uzs: null, usd: null, eur: null };

export default function RefundCalculatorPage() {
  // Markaziy bank kurslari (USD, EUR)
  const { data: rates } = useQuery({
    queryKey: ['cbu-rates'],
    queryFn: fetchCbuRates,
    staleTime: 60 * 60_000,
    select: (list) => {
      const usd = list.find((c) => c.Ccy === 'USD');
      const eur = list.find((c) => c.Ccy === 'EUR');
      return usd && eur ? { usd, eur } : null;
    },
  });
  const usdRate = Number(rates?.usd.Rate ?? 0);
  const eurRate = Number(rates?.eur.Rate ?? 0);

  const [amounts, setAmounts] = useState<Amounts>(EMPTY);
  /** Foydalanuvchi aynan yozayotgan maydon matni (kasr nuqtasini yo'qotmaslik uchun) */
  const [editing, setEditing] = useState<{ field: Currency; text: string } | null>(null);

  const onChange = (field: Currency, raw: string) => {
    const normalized = field === 'uzs' ? raw.replace(/\D/g, '') : normalizeDecimal(raw);
    if (!normalized) {
      setAmounts(EMPTY);
      setEditing(null);
      return;
    }
    const value = Number(normalized);
    setEditing({ field, text: field === 'uzs' ? formatAmount(value) : formatInput(normalized) });
    if (!usdRate || !eurRate) {
      setAmounts({ ...EMPTY, [field]: value });
      return;
    }
    // Bitta valyuta kiritilsa, qolgan ikkitasi kurs bo'yicha hisoblanadi
    const uzs = field === 'uzs' ? value : +(value * (field === 'usd' ? usdRate : eurRate)).toFixed(0);
    setAmounts({
      uzs,
      usd: field === 'usd' ? value : +(uzs / usdRate).toFixed(2),
      eur: field === 'eur' ? value : +(uzs / eurRate).toFixed(2),
    });
  };

  const display = (field: Currency) =>
    editing?.field === field ? editing.text : formatAmount(amounts[field], field === 'uzs' ? 0 : 2);

  const invalid = amounts.uzs !== null && amounts.uzs < TAXFREE_MIN_UZS;

  return (
    <>
      <EnPageHeader
        eyebrow="Calculator"
        title="Refund calculator"
        subtitle="Estimate how much you will save on your trip. Applies to all non-food items."
      />
      <section className="container-page py-12 md:py-16">
        <div className="grid overflow-hidden rounded-xl border border-line bg-surface shadow-[var(--shadow-card-hover)] lg:grid-cols-[1.2fr_1fr]">
          {/* Kiritish */}
          <div className="p-6 md:p-10">
            <p className="mb-6 text-xs font-semibold tracking-[0.16em] text-tilla-600 uppercase dark:text-tilla-300">Purchase amount</p>

            <div className="space-y-4">
              {(['uzs', 'usd', 'eur'] as const).map((field) => (
                <label key={field} className="block">
                  <span className="mb-1.5 block text-sm font-semibold tracking-wider uppercase">{field}</span>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={display(field)}
                    onChange={(e) => onChange(field, e.target.value)}
                    onBlur={() => setEditing(null)}
                    placeholder={`Enter the purchase amount in ${field.toUpperCase()}`}
                    className={`w-full rounded-lg border bg-surface-2 px-4 py-3.5 font-display text-xl font-semibold tabular-nums transition outline-none placeholder:font-sans placeholder:text-base placeholder:font-normal focus:bg-surface ${
                      field === 'uzs' && invalid ? 'border-red-400' : 'border-line focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10'
                    }`}
                  />
                  {field === 'uzs' && invalid && <span className="mt-1 block text-sm font-medium text-red-500">Minimum amount is 300 000 UZS</span>}
                </label>
              ))}
            </div>

            {rates && (
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {[rates.usd, rates.eur].map((r) => {
                  const diff = Number(r.Diff);
                  const Trend = diff > 0 ? TrendingUp : diff < 0 ? TrendingDown : Minus;
                  return (
                    <div key={r.Ccy} className="flex items-center justify-between rounded-lg border border-line bg-surface-2/60 px-4 py-3">
                      <span className="font-semibold">
                        1 {r.Ccy} {r.Ccy === 'USD' ? '🇺🇸' : '🇪🇺'}
                      </span>
                      <span className="text-right">
                        <b className="block tabular-nums">{formatAmount(Number(r.Rate), 2)} UZS</b>
                        <span className={`inline-flex items-center gap-1 text-xs font-semibold ${diff > 0 ? 'text-firuza-600 dark:text-firuza-300' : diff < 0 ? 'text-red-500' : 'text-muted'}`}>
                          <Trend className="size-3.5" />
                          {r.Diff}
                        </span>
                      </span>
                    </div>
                  );
                })}
                <p className="text-xs text-muted sm:col-span-2">Exchange rate: {rates.usd.Date}</p>
              </div>
            )}
          </div>

          {/* Natija */}
          <div className="relative flex flex-col overflow-hidden bg-brand-950 p-6 text-white md:p-10">
            <Girih className="text-white/[0.06]" fade="radial" size={72} />
            <div aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-tilla-400 via-tilla-300 to-transparent" />
            <p className="relative mb-4 text-xs font-semibold tracking-[0.16em] text-tilla-300 uppercase">Estimated refund</p>
            <div className="relative mb-6 flex gap-2">
              {[
                { Icon: Banknote, label: 'Cash' },
                { Icon: CreditCard, label: 'Card' },
              ].map(({ Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-3 py-1.5 text-sm font-medium [&>svg]:text-tilla-300">
                  <Icon className="size-4" />
                  {label}
                </span>
              ))}
            </div>
            <div className="relative flex-1 space-y-3">
              {(
                [
                  ['uzs', '🇺🇿', 0],
                  ['usd', '🇺🇸', 2],
                  ['eur', '🇪🇺', 2],
                ] as const
              ).map(([field, flag, digits]) => (
                <div key={field} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.05] px-5 py-4 backdrop-blur">
                  <span className="font-semibold uppercase">
                    {field} {flag}
                  </span>
                  <b className="font-display text-2xl font-semibold text-tilla-200 tabular-nums">{formatAmount(calcRefund(amounts[field], amounts.uzs), digits)}</b>
                </div>
              ))}
            </div>
            <div className="relative mt-6 flex justify-between border-t border-white/15 pt-4 text-sm">
              <span className="text-white/70">Processing:</span>
              <b>Instant to 3 Days</b>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/** Kiritilayotgan kasr sonni guruhlab ko'rsatish ("1234.5" → "1 234.5") */
function formatInput(normalized: string): string {
  const [int, dec] = normalized.split('.');
  const grouped = (int ?? '').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return dec !== undefined ? `${grouped}.${dec}` : grouped;
}
