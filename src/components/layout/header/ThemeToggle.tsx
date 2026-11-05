import { Moon, Sun } from 'lucide-react';
import { useThemeStore } from '@/stores/theme.store';

export function ThemeToggle({ className = '' }: { className?: string }) {
  const theme = useThemeStore((s) => s.theme);
  const toggle = useThemeStore((s) => s.toggle);
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Light theme' : 'Dark theme'}
      title={isDark ? 'Yorug‘ rejim' : 'Tungi rejim'}
      className={`grid size-8 place-items-center rounded-lg bg-white/10 text-white transition hover:bg-white/20 ${className}`}
    >
      {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}
