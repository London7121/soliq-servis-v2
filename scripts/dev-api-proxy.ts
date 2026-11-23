import https from 'node:https';
import type { Agent, IncomingMessage, ServerResponse } from 'node:http';
import type { Plugin } from 'vite';

/**
 * Dev rejimdagi API proxy: brauzer `localhost:4200/api/v1/...` ga so'rov yuboradi, bu yerdan
 * `https://soliq-servis.uz/api/v1/...` ga uzatiladi (CORS muammosi bo'lmaydi — env.ts ga qarang).
 *
 * Vite'ning standart proxy'si o'rniga nima uchun: korporativ proxy (Kerio) ulanishni tez-tez
 * "CONNECT" bosqichida uzib qo'yadi (`Proxy connection ended before receiving CONNECT response`).
 * Bunday so'rov serverga umuman yetmagan — shuning uchun uni bir necha marta qayta yuborish xavfsiz.
 * Server javob bergan bo'lsa (har qanday status), u o'zgarishsiz brauzerga uzatiladi, qayta yuborilmaydi.
 */
const MAX_ATTEMPTS = 6;
/** Brauzer yuboradi, lekin boshqa serverga uzatilmasligi kerak bo'lgan sarlavhalar */
const HOP_BY_HOP = new Set(['host', 'connection', 'keep-alive', 'proxy-connection', 'transfer-encoding', 'upgrade', 'origin', 'referer']);

export function devApiProxy({ prefix, target, agent }: { prefix: string; target: string; agent?: Agent }): Plugin {
  const targetUrl = new URL(target);

  return {
    name: 'soliq-dev-api-proxy',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(prefix, (req: IncomingMessage, res: ServerResponse) => {
        // Mount qilingan yo'l req.url'dan olib tashlanadi — to'liq yo'l originalUrl'da
        const path = (req as IncomingMessage & { originalUrl?: string }).originalUrl ?? req.url ?? '/';
        const chunks: Buffer[] = [];
        req.on('data', (c: Buffer) => chunks.push(c));
        req.on('end', () => {
          const body = Buffer.concat(chunks);
          const headers: Record<string, string | string[]> = {};
          for (const [key, value] of Object.entries(req.headers)) {
            if (value !== undefined && !HOP_BY_HOP.has(key)) headers[key] = value;
          }
          headers.host = targetUrl.host;
          if (body.length) headers['content-length'] = String(body.length);

          const attempt = (n: number) => {
            const upstream = https.request(
              { protocol: 'https:', hostname: targetUrl.hostname, port: targetUrl.port || 443, path, method: req.method, headers, agent, timeout: 20_000 },
              (up) => {
                res.writeHead(up.statusCode ?? 502, up.headers);
                up.pipe(res);
              },
            );
            upstream.on('timeout', () => upstream.destroy(new Error('timeout')));
            upstream.on('error', (error) => {
              if (res.headersSent) {
                res.destroy(error);
                return;
              }
              if (n < MAX_ATTEMPTS) {
                setTimeout(() => attempt(n + 1), 150 * n);
                return;
              }
              server.config.logger.warn(`[api-proxy] ${req.method} ${path} — ${MAX_ATTEMPTS} urinishdan keyin ham ulanib bo'lmadi: ${error.message}`, {
                timestamp: true,
              });
              res.writeHead(502, { 'content-type': 'application/json' });
              res.end(JSON.stringify({ status: 'ERROR', description: 'Dev proxy: serverga ulanib bo‘lmadi (tarmoq/proxy)' }));
            });
            upstream.end(body);
          };
          attempt(1);
        });
      });
    },
  };
}
