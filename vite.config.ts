import { execFileSync } from 'node:child_process';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { HttpsProxyAgent } from 'https-proxy-agent';
import { sitemapPlugin } from './scripts/sitemap-plugin.ts';
import { devApiProxy } from './scripts/dev-api-proxy.ts';

/**
 * Kompyuter internetga korporativ proxy orqali chiqsa, dev proxy (va sitemap) ham shundan foydalanishi kerak —
 * aks holda soliq-servis.uz ga to'g'ridan-to'g'ri ulanib, ECONNREFUSED oladi.
 * Qidirish tartibi:
 *   1. HTTPS_PROXY muhit o'zgaruvchisi (terminalda yoki .env.local faylida)
 *   2. macOS tizim sozlamalari (System Settings → Network → Proxies) — `scutil --proxy` orqali
 * Proxy kerak bo'lmasa (uy interneti, server) — hech narsa topilmaydi va to'g'ridan-to'g'ri ulanadi.
 */
function detectOutboundProxy(mode: string): string | undefined {
  const fileEnv = loadEnv(mode, process.cwd(), '');
  const fromEnv = process.env.HTTPS_PROXY || process.env.https_proxy || fileEnv.HTTPS_PROXY;
  if (fromEnv) return fromEnv;

  if (process.platform !== 'darwin') return undefined;
  try {
    const out = execFileSync('scutil', ['--proxy'], { encoding: 'utf8', timeout: 2000 });
    const value = (key: string) => out.match(new RegExp(`\\b${key}\\s*:\\s*(\\S+)`))?.[1];
    if (value('HTTPSEnable') !== '1') return undefined;
    const host = value('HTTPSProxy');
    const port = value('HTTPSPort');
    return host && port ? `http://${host}:${port}` : undefined;
  } catch {
    return undefined;
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const outboundProxy = detectOutboundProxy(mode);
  if (outboundProxy && mode === 'development') console.log(`  ➜  API proxy: ${outboundProxy} orqali`);

  return {
    plugins: [
      react(),
      tailwindcss(),
      // Dev rejimda API so'rovlari shu proxy orqali (src/config/env.ts, scripts/dev-api-proxy.ts ga qarang)
      devApiProxy({
        prefix: '/api/v1',
        target: 'https://soliq-servis.uz',
        agent: outboundProxy ? new HttpsProxyAgent(outboundProxy, { keepAlive: true, maxSockets: 6 }) : undefined,
      }),
      sitemapPlugin({ agent: outboundProxy ? new HttpsProxyAgent(outboundProxy) : undefined }),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      port: 4200,
      open: true,
    },
    build: {
      target: 'es2023',
      chunkSizeWarningLimit: 1200,
      rolldownOptions: {
        output: {
          // Katta kutubxonalar alohida chunk'larga — brauzer keshi uzoqroq yashaydi
          advancedChunks: {
            groups: [
              { name: 'react', test: /node_modules[\\/](react|react-dom|react-router|scheduler)[\\/]/ },
              { name: 'query', test: /node_modules[\\/](@tanstack|axios|zustand|i18next|react-i18next)[\\/]/ },
              // antd'ning umumiy yadrosi (stil tizimi, ikonkalar, rc-*) — komponentlarning o'zi sahifalar bo'yicha bo'linadi
              { name: 'antd-core', test: /node_modules[\\/](@ant-design|@rc-component|rc-[^\\/]+)[\\/]/ },
              {
                name: 'antd-base',
                test: /node_modules[\\/]antd[\\/]es[\\/](_util|config-provider|theme|style|locale|button|app|message|notification|modal|skeleton|tooltip|dropdown|menu|drawer|collapse|watermark|space|grid|form|input)[\\/]/,
              },
            ],
          },
        },
      },
    },
  };
});
