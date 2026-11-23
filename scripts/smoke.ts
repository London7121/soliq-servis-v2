/**
 * Smoke-test: production build'dagi har bir ochiq sahifani haqiqiy Chrome'da ochib tekshiradi.
 *
 *   npm run build && npm run smoke
 *
 * Har sahifa uchun:
 *   - JS istisno (uncaught exception) va console.error bo'lmasligi
 *   - sahifada <h1> chizilgani (React to'liq render bo'ldi)
 *   - gorizontal scroll yo'qligi (390px mobil kenglikda ham)
 * Tarmoq xatolari (API/CDN yetib bormasa) hisobga olinmaydi — ular sayt kodiga bog'liq emas.
 *
 * Qo'shimcha paket kerak emas: Node 24 (TypeScript'ni o'zi ishga tushiradi, WebSocket/fetch ichida bor)
 * va kompyuterdagi Chrome/Chromium. Boshqa joyda bo'lsa: CHROME_PATH=/path/to/chrome npm run smoke
 */
import { spawn, type ChildProcess } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { NOINDEX_PREFIXES, SEO_PAGES } from '../src/config/seo.ts';

const PORT = 4399;
const BASE = `http://localhost:${PORT}`;
const EN_PAGES = ['/en', '/en/taxfree-steps', '/en/refund-calculator', '/en/taxfree-locations', '/en/taxfree-videos', '/en/taxfree-faq', '/en/taxfree-docs', '/en/taxfree-news'];
const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900, mobile: false },
  { name: 'mobile', width: 390, height: 844, mobile: true },
];
/** Bosh sahifada h1 bor; ba'zi sahifalarda sarlavha boshqa tegda bo'lishi mumkin — ular uchun shart yumshatiladi */
const RENDER_TIMEOUT = 10_000;

const ROUTES = [...new Set([...Object.keys(SEO_PAGES).filter((p) => !NOINDEX_PREFIXES.some((n) => p.startsWith(n))), ...EN_PAGES])];

function findChrome(): string {
  const candidates = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean) as string[];
  const found = candidates.find((p) => existsSync(p));
  if (!found) throw new Error('Chrome topilmadi. CHROME_PATH muhit o\'zgaruvchisini bering.');
  return found;
}

function waitForOutput(proc: ChildProcess, stream: 'stdout' | 'stderr', pattern: RegExp, timeout = 20_000): Promise<RegExpMatchArray> {
  return new Promise((resolve, reject) => {
    let buffer = '';
    const timer = setTimeout(() => reject(new Error(`Kutilgan chiqish kelmadi: ${pattern}`)), timeout);
    proc[stream]?.on('data', (chunk: Buffer) => {
      buffer += chunk.toString();
      const match = buffer.match(pattern);
      if (match) {
        clearTimeout(timer);
        resolve(match);
      }
    });
  });
}

class Cdp {
  private id = 0;
  private pending = new Map<number, (value: unknown) => void>();
  private listeners: ((method: string, params: any) => void)[] = [];
  private ws: WebSocket;
  constructor(ws: WebSocket) {
    this.ws = ws;
    ws.addEventListener('message', (event) => {
      const msg = JSON.parse(String(event.data));
      if (msg.id && this.pending.has(msg.id)) {
        this.pending.get(msg.id)!(msg.result ?? msg.error);
        this.pending.delete(msg.id);
      } else if (msg.method) this.listeners.forEach((l) => l(msg.method, msg.params));
    });
  }
  static async connect(url: string) {
    const ws = new WebSocket(url);
    await new Promise((resolve, reject) => {
      ws.addEventListener('open', resolve);
      ws.addEventListener('error', reject);
    });
    return new Cdp(ws);
  }
  send<T = any>(method: string, params: object = {}): Promise<T> {
    return new Promise((resolve) => {
      const id = ++this.id;
      this.pending.set(id, resolve as (v: unknown) => void);
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  on(listener: (method: string, params: any) => void) {
    this.listeners.push(listener);
  }
  close() {
    this.ws.close();
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function main() {
  if (!existsSync('dist/index.html')) throw new Error('dist/ topilmadi — avval `npm run build` qiling.');

  const preview = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { stdio: ['ignore', 'pipe', 'pipe'] });
  await waitForOutput(preview, 'stdout', /Local:/);

  const profile = mkdtempSync(join(tmpdir(), 'soliq-smoke-'));
  const chrome = spawn(findChrome(), ['--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], {
    stdio: ['ignore', 'ignore', 'pipe'],
  });

  const failures: string[] = [];
  try {
    const [, wsUrl] = await waitForOutput(chrome, 'stderr', /DevTools listening on (ws:\/\/\S+)/);
    const port = new URL(wsUrl!).port;
    const targets = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()) as { type: string; webSocketDebuggerUrl: string }[];
    const cdp = await Cdp.connect(targets.find((t) => t.type === 'page')!.webSocketDebuggerUrl);

    let errors: string[] = [];
    cdp.on((method, params) => {
      if (method === 'Runtime.exceptionThrown') {
        errors.push(`exception: ${(params.exceptionDetails.exception?.description ?? params.exceptionDetails.text).split('\n')[0]}`);
      }
      if (method === 'Runtime.consoleAPICalled' && params.type === 'error') {
        const text = params.args.map((a: any) => a.value ?? a.description ?? '').join(' ');
        // Tarmoq/API xatolari (proxy, CDN) — kod xatosi emas
        if (!/Network Error|ERR_|Failed to fetch|status code|timeout/i.test(text)) errors.push(`console.error: ${text.slice(0, 200)}`);
      }
    });
    await cdp.send('Runtime.enable');

    for (const vp of VIEWPORTS) {
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: vp.width, height: vp.height, deviceScaleFactor: 1, mobile: vp.mobile });
      for (const route of ROUTES) {
        errors = [];
        await cdp.send('Page.navigate', { url: BASE + route });
        const started = Date.now();
        let rendered = false;
        while (Date.now() - started < RENDER_TIMEOUT) {
          await sleep(250);
          const { result } = await cdp.send('Runtime.evaluate', { expression: `!!document.querySelector('h1') && !document.querySelector('.ant-spin-spinning')`, returnByValue: true });
          if (result?.value) {
            rendered = true;
            break;
          }
        }
        await sleep(400);
        const { result: overflow } = await cdp.send('Runtime.evaluate', {
          expression: 'document.documentElement.scrollWidth - document.documentElement.clientWidth',
          returnByValue: true,
        });

        const problems = [...errors];
        if (!rendered) problems.push('h1 chizilmadi (sahifa render bo\'lmadi yoki sarlavhasiz)');
        if ((overflow?.value ?? 0) > 1) problems.push(`gorizontal toshish: ${overflow.value}px`);

        const label = `[${vp.name}] ${route}`;
        if (problems.length) {
          failures.push(`${label}\n    - ${problems.join('\n    - ')}`);
          console.log(`✗ ${label}`);
        } else console.log(`✓ ${label}`);
      }
    }
    cdp.close();
  } finally {
    preview.kill();
    // Chrome to'liq yopilgach profilni o'chiramiz (aks holda u hali fayl yozayotgan bo'ladi)
    await new Promise((resolve) => {
      chrome.once('exit', resolve);
      chrome.kill();
    });
    rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }

  console.log(`\n${ROUTES.length * VIEWPORTS.length - failures.length} / ${ROUTES.length * VIEWPORTS.length} o'tdi`);
  if (failures.length) {
    console.log(`\nMuammolar:\n${failures.join('\n')}`);
    process.exit(1);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
