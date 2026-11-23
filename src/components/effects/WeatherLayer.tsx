import { useState, useSyncExternalStore } from 'react';
import { useTranslation } from 'react-i18next';
import { Flower2, PartyPopper, Snowflake, X, type LucideIcon } from 'lucide-react';
import { useWeatherStore, type WeatherEffect } from '@/stores/weather.store';
import { useA11yStore } from '@/stores/a11y.store';
import { Girih } from '@/components/ui/Ornament';
import { Snowfall } from './Snowfall';
import { FestiveFall } from './FestiveFall';

/** Tizimda "harakatni kamaytirish" yoqilganmi (o'zgarsa darhol kuzatiladi) */
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    },
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
}

/** Effekt hozir sahifada chizilishi kerakmi (sayt sozlamasi + foydalanuvchi + maxsus imkoniyatlar) */
export function useWeatherVisible() {
  const { effect, userOff } = useWeatherStore();
  const { noMotion, contrast } = useA11yStore();
  const reducedMotion = usePrefersReducedMotion();
  const available = effect !== 'off' && !noMotion && !contrast && !reducedMotion;
  return { available, visible: available && !userOff };
}

/** Layout'larga bir marta joylanadi: qor yoki bayram effekti */
export function WeatherLayer() {
  const { effect, intensity } = useWeatherStore();
  const { visible } = useWeatherVisible();
  if (!visible) return null;
  if (effect === 'snow') return <Snowfall intensity={intensity} />;
  if (effect === 'petals' || effect === 'confetti') return <FestiveFall kind={effect} />;
  return null;
}

const TOGGLE: Record<Exclude<WeatherEffect, 'off'>, { Icon: LucideIcon; on: string; off: string; color: string; spin: boolean }> = {
  snow: { Icon: Snowflake, on: 'WEATHER.SNOW_ON', off: 'WEATHER.SNOW_OFF', color: 'text-sky-200', spin: true },
  petals: { Icon: Flower2, on: 'WEATHER.EFFECT_ON', off: 'WEATHER.EFFECT_OFF', color: 'text-pink-200', spin: true },
  confetti: { Icon: PartyPopper, on: 'WEATHER.EFFECT_ON', off: 'WEATHER.EFFECT_OFF', color: 'text-tilla-200', spin: false },
};

/** Yuqori paneldagi effektni yoqish/o'chirish tugmasi — effekt bo'lmasa ko'rinmaydi */
export function WeatherToggle({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const { t } = useTranslation();
  const { effect, userOff, setUserOff } = useWeatherStore();
  const { available } = useWeatherVisible();
  if (!available || effect === 'off') return null;

  const cfg = TOGGLE[effect];
  const label = userOff ? t(cfg.on) : t(cfg.off);
  return (
    <button
      type="button"
      onClick={() => setUserOff(!userOff)}
      aria-label={label}
      aria-pressed={!userOff}
      title={label}
      className={
        variant === 'dark'
          ? `grid size-7 place-items-center rounded-md transition hover:bg-white/10 ${userOff ? 'text-white/50' : cfg.color}`
          : `grid size-10 place-items-center rounded-lg border border-line bg-surface transition hover:border-tilla-400 ${userOff ? 'text-muted' : 'text-brand-600 dark:text-sky-300'}`
      }
    >
      <cfg.Icon className={`${variant === 'dark' ? 'size-3.5' : 'size-4'} ${userOff || !cfg.spin ? '' : 'animate-[spin_8s_linear_infinite]'}`} />
    </button>
  );
}

const BANNER_KEY = 'holiday_banner_closed';

/**
 * Bayram tabrik lentasi (header ostida). Yopilsa — shu bayram uchun shu yil boshqa ko'rinmaydi.
 * Mustaqillik kunida bayroq ranglaridagi chiziq bilan.
 */
export function HolidayBanner() {
  const { t } = useTranslation();
  const holiday = useWeatherStore((s) => s.holiday);
  const id = holiday ? `${holiday.key}-${new Date().getFullYear()}` : '';
  const [closed, setClosed] = useState(() => {
    try {
      return !!id && localStorage.getItem(BANNER_KEY) === id;
    } catch {
      return false;
    }
  });
  if (!holiday || closed) return null;

  const close = () => {
    try {
      localStorage.setItem(BANNER_KEY, id);
    } catch {
      /* storage bloklangan */
    }
    setClosed(true);
  };

  return (
    <div role="status" className="relative overflow-hidden bg-brand-900 text-white">
      <Girih className="text-white/[0.08]" fade="none" size={56} glow={0.9} />
      {holiday.key === 'independence' && (
        <div aria-hidden className="absolute inset-x-0 bottom-0 flex h-[3px]">
          <span className="flex-1 bg-[#0099b5]" />
          <span className="h-px flex-1 self-center bg-[#ce1126]" />
          <span className="flex-1 bg-white" />
          <span className="h-px flex-1 self-center bg-[#ce1126]" />
          <span className="flex-1 bg-[#1eb53a]" />
        </div>
      )}
      <div className="container-page relative flex items-center justify-center gap-3 py-2.5 pr-12 text-center">
        <span aria-hidden className="size-1.5 rotate-45 bg-tilla-300" />
        <p className="font-display text-sm font-semibold md:text-base">{t(`HOLIDAY.${holiday.key.toUpperCase()}`)}</p>
        <span aria-hidden className="size-1.5 rotate-45 bg-tilla-300" />
        <button
          type="button"
          onClick={close}
          aria-label={t('UI.CLOSE')}
          className="absolute right-3 grid size-8 place-items-center rounded-md text-white/70 transition hover:bg-white/10 hover:text-white md:right-6"
        >
          <X className="size-4" />
        </button>
      </div>
    </div>
  );
}
