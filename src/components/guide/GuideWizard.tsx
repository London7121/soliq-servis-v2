import { useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ArrowUpRight, Phone, RotateCcw } from 'lucide-react';
import { Eyebrow, Girih } from '@/components/ui/Ornament';
import { GUIDE, type GuideAudience, type GuideGoal, type GuideStep } from '@/data/guide';

/**
 * "Menga nima kerak?" — ikki savolda kerakli xizmatni topib beradi.
 * Chapda: lojuvard panel (savol, qadam ko'rsatkichi); o'ngda: javob variantlari yoki natija.
 */
export function GuideWizard() {
  const { t } = useTranslation();
  const [who, setWho] = useState<GuideAudience | null>(null);
  const [goal, setGoal] = useState<GuideGoal | null>(null);

  // Sayyoh uchun bitta maqsad — ikkinchi savol so'ralmaydi
  const pickWho = (a: GuideAudience) => {
    setWho(a);
    setGoal(a.goals.length === 1 ? a.goals[0]! : null);
  };
  const reset = () => {
    setWho(null);
    setGoal(null);
  };
  const back = () => (goal && who && who.goals.length > 1 ? setGoal(null) : reset());

  const step = goal ? 3 : who ? 2 : 1;
  const question = step === 1 ? t('GUIDE.Q_WHO') : step === 2 ? t('GUIDE.Q_GOAL') : t('GUIDE.RESULT');

  return (
    <div className="grid overflow-hidden rounded-xl border border-line bg-surface shadow-[var(--shadow-card-hover)] lg:grid-cols-[360px_minmax(0,1fr)]">
      <div className="relative overflow-hidden bg-brand-950 p-7 text-white md:p-9">
        <Girih className="text-white/[0.06]" fade="bottom" size={72} />
        <div aria-hidden className="absolute top-0 right-0 bottom-0 hidden w-[3px] bg-gradient-to-b from-tilla-300 via-tilla-400 to-transparent lg:block" />
        <div className="relative flex h-full flex-col">
          <Eyebrow tone="light" className="mb-4">
            {t('GUIDE.EYEBROW')}
          </Eyebrow>
          <h2 className="text-[1.8rem] leading-tight font-semibold md:text-[2.2rem]">{t('GUIDE.TITLE')}</h2>
          <p className="mt-3 text-white/70">{t('GUIDE.SUBTITLE')}</p>

          {/* Qadam ko'rsatkichi */}
          <ol className="mt-8 flex items-center gap-2" aria-label={question}>
            {[1, 2, 3].map((n) => (
              <li key={n} className="flex items-center gap-2">
                <span
                  className={`grid size-8 rotate-45 place-items-center rounded-md border transition ${
                    n < step ? 'border-tilla-300 bg-tilla-300' : n === step ? 'border-tilla-300 bg-white/10' : 'border-white/20'
                  }`}
                >
                  <span className={`-rotate-45 font-display text-sm font-semibold ${n < step ? 'text-brand-950' : n === step ? 'text-tilla-200' : 'text-white/40'}`}>
                    {n === 3 ? '✓' : n}
                  </span>
                </span>
                {n < 3 && <span className={`h-px w-6 ${n < step ? 'bg-tilla-300' : 'bg-white/20'}`} />}
              </li>
            ))}
          </ol>

          {who && (
            <div className="mt-6 space-y-1.5 text-sm text-white/75">
              <p className="flex items-center gap-2">
                <who.Icon className="size-4 text-tilla-300" />
                {t(who.label)}
              </p>
              {goal && who.goals.length > 1 && (
                <p className="flex items-center gap-2">
                  <goal.Icon className="size-4 text-tilla-300" />
                  {t(goal.label)}
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="p-6 md:p-9" aria-live="polite">
        <div className="mb-6 flex items-center justify-between gap-3">
          <p className="font-display text-xl font-semibold">{question}</p>
          {step > 1 && (
            <button type="button" onClick={back} className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition hover:text-brand-700 dark:hover:text-brand-300">
              <ArrowLeft className="size-4" />
              {t('GUIDE.BACK')}
            </button>
          )}
        </div>

        {step === 1 && (
          <div key="who" className="grid animate-fade-up gap-3 sm:grid-cols-2">
            {GUIDE.map((a) => (
              <Choice key={a.key} Icon={a.Icon} label={t(a.label)} onClick={() => pickWho(a)} />
            ))}
          </div>
        )}

        {step === 2 && who && (
          <div key={`goal-${who.key}`} className="grid animate-fade-up gap-3 sm:grid-cols-2">
            {who.goals.map((g) => (
              <Choice key={g.key} Icon={g.Icon} label={t(g.label)} onClick={() => setGoal(g)} />
            ))}
          </div>
        )}

        {step === 3 && goal && (
          <div key={`result-${who?.key}-${goal.key}`} className="animate-fade-up">
            <ol className="space-y-3">
              {goal.steps.map((s, i) => (
                <ResultStep key={s.href + s.title} step={s} index={i} primary={i === 0} />
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 text-sm">
              <a href="tel:1198" className="inline-flex items-center gap-2 text-muted transition hover:text-brand-700 dark:hover:text-brand-300">
                <Phone className="size-4 text-tilla-500" />
                {t('GUIDE.NOT_FOUND')} <b className="font-display text-base text-ink">1198</b>
              </a>
              <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 font-semibold text-brand-700 dark:text-brand-300">
                <RotateCcw className="size-4" />
                {t('GUIDE.RESTART')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Choice({ Icon, label, onClick }: { Icon: GuideGoal['Icon']; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex items-center gap-4 rounded-xl border border-line bg-surface p-4 text-left transition hover:border-tilla-300 hover:bg-surface-2 hover:shadow-[var(--shadow-card-hover)]"
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-brand-900 text-tilla-200 transition group-hover:bg-brand-700">
        <Icon className="size-6" />
      </span>
      <span className="font-display leading-snug font-semibold">{label}</span>
    </button>
  );
}

function ResultStep({ step, index, primary }: { step: GuideStep; index: number; primary: boolean }) {
  const { t } = useTranslation();
  const className = `group flex items-start gap-4 rounded-xl border p-4 transition hover:shadow-[var(--shadow-card-hover)] ${
    primary ? 'border-tilla-300 bg-tilla-50 dark:border-tilla-500/40 dark:bg-tilla-500/10' : 'border-line bg-surface hover:border-tilla-300'
  }`;
  const body = (
    <>
      <span className="w-7 shrink-0 font-display text-2xl leading-none text-tilla-500 tabular-nums">{String(index + 1).padStart(2, '0')}</span>
      <span className="min-w-0 flex-1">
        <span className="block font-display font-semibold">{t(step.title)}</span>
        {step.desc && <span className="mt-1 block text-sm text-muted">{t(step.desc)}</span>}
      </span>
      <ArrowUpRight className="mt-1 size-5 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-tilla-500" />
    </>
  );
  return (
    <li>
      {step.external ? (
        <a href={step.href} target="_blank" rel="noopener noreferrer" className={className}>
          {body}
        </a>
      ) : (
        <Link to={step.href} className={className}>
          {body}
        </Link>
      )}
    </li>
  );
}
