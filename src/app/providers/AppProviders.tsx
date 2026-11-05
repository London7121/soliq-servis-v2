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
            colorPrimary: '#2563eb',
            colorInfo: '#2563eb',
            borderRadius: 10,
            fontFamily: 'var(--font-sans)',
            colorBgLayout: 'transparent',
            ...(theme === 'dark' && { colorBgContainer: '#111a2e', colorBgElevated: '#17223a' }),
          },
          components: {
            Button: { controlHeight: 40, fontWeight: 600, primaryShadow: 'none' },
            Input: { controlHeight: 42 },
            Select: { controlHeight: 42 },
            DatePicker: { controlHeight: 42 },
            Table: { headerBg: theme === 'dark' ? '#17223a' : '#f8fafc' },
            Modal: { borderRadiusLG: 20 },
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
