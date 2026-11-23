/**
 * Service worker'ni ro'yxatdan o'tkazish (public/sw.js) — faqat production'da.
 * Dev rejimda SW Vite'ning HMR'iga xalaqit beradi, shuning uchun u yerda avval o'rnatilgani ham o'chiriladi.
 */
export function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  if (!import.meta.env.PROD) {
    navigator.serviceWorker.getRegistrations().then((regs) => regs.forEach((r) => r.unregister()));
    return;
  }
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      /* SW ishlamasa ham sayt odatdagidek ishlaydi */
    });
  });
}

/** Brauzer "ilovani o'rnatish"ni taklif qila oladimi (Chrome/Edge/Android) — tugma shunda ko'rinadi */
interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

let deferred: InstallPromptEvent | null = null;
const subscribers = new Set<(available: boolean) => void>();

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferred = e as InstallPromptEvent;
    subscribers.forEach((s) => s(true));
  });
  window.addEventListener('appinstalled', () => {
    deferred = null;
    subscribers.forEach((s) => s(false));
  });
}

export function subscribeInstall(cb: (available: boolean) => void) {
  subscribers.add(cb);
  cb(!!deferred);
  return () => void subscribers.delete(cb);
}

export async function promptInstall() {
  if (!deferred) return;
  await deferred.prompt();
  await deferred.userChoice;
  deferred = null;
  subscribers.forEach((s) => s(false));
}
