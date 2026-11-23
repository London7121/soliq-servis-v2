import { useEffect, type ReactNode } from 'react';
import { App as AntApp, ConfigProvider, theme as antTheme } from 'antd';
import { StyleProvider } from '@ant-design/cssinjs';
import uzUZ from 'antd/locale/uz_UZ';
import ruRU from 'antd/locale/ru_RU';
import enUS from 'antd/locale/en_US';
import dayjs from 'dayjs';
import 'dayjs/locale/ru';
import 'dayjs/locale/uz-latn';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { useThemeStore } from '@/stores/theme.store';
import { useLanguageStore } from '@/stores/language.store';
import { useA11yStore } from '@/stores/a11y.store';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      gcTime: 10 * 60_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const ANT_LOCALES = { uz: uzUZ, ru: ruRU, en: enUS } as const;
const DAYJS_LOCALES = { uz: 'uz-latn', ru: 'ru', en: 'en' } as const;

/**
 * Ilovaning barcha global provider'lari:
 *  - TanStack Query (server ma'lumotlari keshi)
 *  - antd ConfigProvider (dizayn tokenlari, light/dark, til)
 *  - antd App (message / notification / modal hook'lari uchun)
 */
export function AppProviders({ children }: { children: ReactNode }) {
  const theme = useThemeStore((s) => s.theme);
  const lang = useLanguageStore((s) => s.lang);
  // Maxsus imkoniyatlar: shrift kattalashganda antd komponentlari ham mos kattalashsin
  const fontScale = useA11yStore((s) => s.fontScale);

  useEffect(() => {
    dayjs.locale(DAYJS_LOCALES[lang]);
  }, [lang]);

  return (
    <QueryClientProvider client={queryClient}>
      {/* antd stillari `@layer antd` ichida — Tailwind klasslari bilan to'qnashmaydi */}
      <StyleProvider layer>
      <ConfigProvider
        locale={ANT_LOCALES[lang]}
        theme={{
          algorithm: theme === 'dark' ? antTheme.darkAlgorithm : antTheme.defaultAlgorithm,
          cssVar: { key: 'soliq' },
          token: {
            colorPrimary: theme === 'dark' ? '#5f83c6' : '#2c4f99',
            colorInfo: theme === 'dark' ? '#5f83c6' : '#2c4f99',
            colorSuccess: '#168a7e',
            colorWarning: '#d2a23b',
            borderRadius: 8,
            fontFamily: 'var(--font-sans)',
            fontSize: Math.round((14 * fontScale) / 100),
            colorBgLayout: 'transparent',
            colorText: theme === 'dark' ? '#e7e9f0' : '#14192b',
            colorBorder: theme === 'dark' ? '#2b375a' : '#d9d3c4',
            colorBorderSecondary: theme === 'dark' ? '#222c47' : '#e4dfd3',
            ...(theme === 'dark' && { colorBgContainer: '#10172b', colorBgElevated: '#161f38' }),
          },
          components: {
            Button: { controlHeight: 42, fontWeight: 600, primaryShadow: 'none', defaultShadow: 'none' },
            Input: { controlHeight: 44, activeShadow: '0 0 0 3px rgba(44,79,153,0.12)' },
            Select: { controlHeight: 44 },
            DatePicker: { controlHeight: 44 },
            Table: { headerBg: theme === 'dark' ? '#161f38' : '#f3f0e8', headerColor: theme === 'dark' ? '#e7e9f0' : '#14192b' },
            Modal: { borderRadiusLG: 14 },
            Collapse: { headerBg: 'transparent' },
          },
        }}
      >
        <AntApp>{children}</AntApp>
      </ConfigProvider>
      </StyleProvider>
      <ReactQueryDevtools initialIsOpen={false} buttonPosition="bottom-left" />
    </QueryClientProvider>
  );
}
