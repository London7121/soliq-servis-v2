import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Banknote, CreditCard, Minus, TrendingDown, TrendingUp } from 'lucide-react';
import { fetchCbuRates } from '@/api/external.api';
import { calcRefund, formatAmount, normalizeDecimal, TAXFREE_MIN_UZS } from '@/lib/taxfree';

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
    <section className="container-page py-12 md:py-16">
      <div className="grid overflow-hidden rounded-[calc(var(--radius-card)+8px)] border border-line bg-surface shadow-[var(--shadow-card-hover)] lg:grid-cols-[1.2fr_1fr]">
        {/* Kiritish */}
        <div className="p-6 md:p-10">
          <h1 className="mb-2 text-3xl font-extrabold">Refund Calculator</h1>
          <p className="mb-8 text-muted">Estimate how much you will save on your trip. Applies to all non-food items.</p>

          <div className="space-y-4">
            {(['uzs', 'usd', 'eur'] as const).map((field) => (
              <label key={field} className="block">
                <span className="mb-1.5 block text-sm font-bold uppercase">{field}</span>
                <input
                  type="text"
                  inputMode="decimal"
                  value={display(field)}
                  onChange={(e) => onChange(field, e.target.value)}
                  onBlur={() => setEditing(null)}
                  placeholder={`Enter the purchase amount in ${field.toUpperCase()}`}
                  className={`w-full rounded-xl border-2 bg-surface-2 px-4 py-3 font-display text-lg font-bold tabular-nums transition outline-none focus:bg-surface ${
                    field === 'uzs' && invalid ? 'border-red-400' : 'border-transparent focus:border-sky-500'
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
                  <div key={r.Ccy} className="flex items-center justify-between rounded-xl bg-surface-2 px-4 py-3">
                    <span className="font-semibold">
                      1 {r.Ccy} {r.Ccy === 'USD' ? '🇺🇸' : '🇪🇺'}
                    </span>
                    <span className="text-right">
                      <b className="block tabular-nums">{formatAmount(Number(r.Rate), 2)} UZS</b>
                      <span className={`inline-flex items-center gap-1 text-xs font-semibold ${diff > 0 ? 'text-emerald-600' : diff < 0 ? 'text-red-500' : 'text-muted'}`}>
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
        <div className="flex flex-col bg-gradient-to-br from-[#021945] via-[#06205c] to-sky-700 p-6 text-white md:p-10">
          <p className="mb-4 text-sm font-semibold tracking-wider text-white/70 uppercase">Estimated Refund</p>
          <div className="mb-6 flex gap-2">
            {[
              { Icon: Banknote, label: 'Cash' },
              { Icon: CreditCard, label: 'Card' },
            ].map(({ Icon, label }) => (
              <span key={label} className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-1.5 text-sm font-semibold">
                <Icon className="size-4" />
                {label}
              </span>
            ))}
          </div>
          <div className="flex-1 space-y-3">
            {(
              [
                ['uzs', '🇺🇿', 0],
                ['usd', '🇺🇸', 2],
                ['eur', '🇪🇺', 2],
              ] as const
            ).map(([field, flag, digits]) => (
              <div key={field} className="flex items-center justify-between rounded-2xl bg-white/10 px-5 py-4 backdrop-blur">
                <span className="font-semibold uppercase">
                  {field} {flag}
                </span>
                <b className="font-display text-2xl tabular-nums">{formatAmount(calcRefund(amounts[field], amounts.uzs), digits)}</b>
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-between border-t border-white/15 pt-4 text-sm">
            <span className="text-white/70">Processing:</span>
            <b>Instant to 3 Days</b>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Kiritilayotgan kasr sonni guruhlab ko'rsatish ("1234.5" → "1 234.5") */
function formatInput(normalized: string): string {
  const [int, dec] = normalized.split('.');
  const grouped = (int ?? '').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return dec !== undefined ? `${grouped}.${dec}` : grouped;
}
