import { useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Popover, Switch } from 'antd';
import { Contrast, Eye, Pause, Palette, RotateCcw, Square, Volume2 } from 'lucide-react';
import { speakPage, speechSupported, stopSpeaking, useSpeaking } from '@/lib/speech';
import { useLanguageStore } from '@/stores/language.store';
import { isA11yActive, useA11yStore, type FontScale } from '@/stores/a11y.store';

const TRIGGER_CLASS = {
  dark: 'relative flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-white/80 transition hover:bg-white/10 hover:text-tilla-200',
  light: 'relative flex w-full items-center gap-2 rounded-lg border border-line px-4 py-3 text-[0.95rem] font-medium transition hover:border-tilla-400',
  icon: 'relative grid size-10 place-items-center rounded-lg border border-line bg-surface transition hover:border-tilla-400',
} as const;

const SCALES: { value: FontScale; label: string; className: string }[] = [
  { value: 100, label: 'A', className: 'text-sm' },
  { value: 115, label: 'A+', className: 'text-base' },
  { value: 130, label: 'A++', className: 'text-lg' },
];

/**
 * "Maxsus imkoniyatlar" — ko'zi ojizlar va zaif ko'ruvchilar uchun sozlamalar paneli.
 * `variant="dark"` — yuqori lojuvard panelda, `light` — mobil menyu ichida, `icon` — faqat ikonka (/en navbar).
 */
export function A11yMenu({ variant = 'dark' }: { variant?: 'dark' | 'light' | 'icon' }) {
  const { t } = useTranslation();
  const settings = useA11yStore();
  const active = isA11yActive(settings);
  const lang = useLanguageStore((s) => s.lang);
  const speaking = useSpeaking();
  const [noVoice, setNoVoice] = useState(false);

  const toggleSpeech = async () => {
    if (speaking) return stopSpeaking();
    setNoVoice(!(await speakPage(lang)));
  };

  const panel = (
    <div className="w-72 space-y-4 p-1">
      <div>
        <p className="mb-2 text-xs font-semibold tracking-wider text-muted uppercase">{t('A11Y.FONT')}</p>
        <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label={t('A11Y.FONT')}>
          {SCALES.map((s) => (
            <button
              key={s.value}
              type="button"
              role="radio"
              aria-checked={settings.fontScale === s.value}
              onClick={() => settings.update({ fontScale: s.value })}
              className={`rounded-lg border py-2 font-display font-semibold transition ${s.className} ${
                settings.fontScale === s.value
                  ? 'border-brand-900 bg-brand-900 text-tilla-200'
                  : 'border-line hover:border-tilla-400'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {speechSupported() && (
        <div>
          <button
            type="button"
            onClick={toggleSpeech}
            aria-pressed={speaking}
            className={`flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition ${
              speaking ? 'bg-tilla-300 text-brand-950' : 'bg-brand-900 text-white hover:bg-brand-700'
            }`}
          >
            {speaking ? <Square className="size-4" /> : <Volume2 className="size-4 text-tilla-200" />}
            {speaking ? t('A11Y.READ_STOP') : t('A11Y.READ')}
          </button>
          <p className="mt-1.5 text-xs text-muted">{noVoice ? t('A11Y.READ_NO_VOICE') : t('A11Y.READ_HINT')}</p>
        </div>
      )}

      <div className="divide-y divide-line rounded-lg border border-line">
        <Row Icon={Contrast} label={t('A11Y.CONTRAST')} checked={settings.contrast} onChange={(v) => settings.update({ contrast: v })} />
        <Row Icon={Palette} label={t('A11Y.GRAYSCALE')} checked={settings.grayscale} onChange={(v) => settings.update({ grayscale: v })} />
        <Row Icon={Pause} label={t('A11Y.NO_MOTION')} checked={settings.noMotion} onChange={(v) => settings.update({ noMotion: v })} />
      </div>

      <button
        type="button"
        onClick={settings.reset}
        disabled={!active}
        className="flex w-full items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold text-brand-700 transition hover:bg-surface-2 disabled:opacity-40 dark:text-brand-300"
      >
        <RotateCcw className="size-4" />
        {t('A11Y.RESET')}
      </button>
    </div>
  );

  return (
    <Popover content={panel} title={<span className="font-display text-base">{t('A11Y.TITLE')}</span>} trigger="click" placement="bottomRight">
      <button
        type="button"
        aria-label={t('A11Y.TITLE')}
        title={t('A11Y.TITLE')}
        className={TRIGGER_CLASS[variant]}
      >
        <Eye className={variant === 'dark' ? 'size-3.5' : 'size-4'} />
        {variant !== 'icon' && <span className={variant === 'dark' ? 'hidden xl:inline' : ''}>{t('A11Y.TITLE')}</span>}
        {active && <span aria-hidden className="absolute top-0.5 right-0.5 size-1.5 rounded-full bg-tilla-300" />}
      </button>
    </Popover>
  );
}

function Row({ Icon, label, checked, onChange }: { Icon: typeof Eye; label: ReactNode; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 px-3 py-2.5 text-sm">
      <span className="flex items-center gap-2.5">
        <Icon className="size-4 text-brand-700 dark:text-brand-300" />
        {label}
      </span>
      <Switch size="small" checked={checked} onChange={onChange} />
    </label>
  );
}
