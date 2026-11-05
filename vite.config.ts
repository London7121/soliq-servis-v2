import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { HttpsProxyAgent } from 'https-proxy-agent';

/** Kompyuter korporativ proxy orqali internetga chiqsa (HTTPS_PROXY), dev proxy ham shundan foydalanadi */
const outboundProxy = process.env.HTTPS_PROXY || process.env.https_proxy;

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 4200,
    open: true,
    proxy: {
      // Dev rejimda API so'rovlari shu proxy orqali (src/config/env.ts ga qarang)
      '/api/v1': {
        target: 'https://soliq-servis.uz',
        changeOrigin: true,
        secure: true,
        agent: outboundProxy ? new HttpsProxyAgent(outboundProxy) : undefined,
      },
    },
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
            { name: 'antd', test: /node_modules[\\/](antd|@ant-design|rc-[^\\/]+|@rc-component)[\\/]/ },
            { name: 'query', test: /node_modules[\\/](@tanstack|axios|zustand|i18next|react-i18next)[\\/]/ },
          ],
        },
      },
    },
  },
});
