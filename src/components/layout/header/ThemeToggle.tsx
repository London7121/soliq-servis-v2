import { Moon, Sun } from 'lucide-react';
import { useThemeStore } from '@/stores/theme.store';
import { useTranslation } from 'react-i18next';

export function ThemeToggle({ className = '' }: { className?: string }) {
  const theme = useThemeStore((s) => s.theme);
  const toggle = useThemeStore((s) => s.toggle);
  const isDark = theme === 'dark';
  const { t } = useTranslation();
  const label = isDark ? t('UI.LIGHT_THEME') : t('UI.DARK_THEME');

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={`grid size-7 place-items-center rounded-md text-white/80 transition hover:bg-white/10 hover:text-tilla-200 ${className}`}
    >
      {isDark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
    </button>
  );
}
