# Soliq-servis — rasmiy sayt (soliq-servis.uz)

«Soliq-servis» AJ ning ommaviy sayti, inglizcha Tax-Free sayti (`/en`) va admin panel (`/admin`).

## Texnologiyalar

| Soha | Kutubxona |
| --- | --- |
| Asos | React 19, TypeScript 7, Vite 8 |
| Routing | React Router 8 (data router, sahifalar lazy yuklanadi) |
| UI | antd 6 + Tailwind CSS 4, ikonkalar — lucide-react |
| Server ma'lumotlari | TanStack Query 5 (kesh, yuklanish holati, qayta urinish) |
| Global holat | Zustand 5 (auth, til, tema) |
| HTTP | axios (bitta klient, interceptor'lar bilan) |
| Tarjima | i18next + react-i18next (uz / ru / en) |

**Node.js 24.4.0** talab qilinadi (`.nvmrc` bor: `nvm use`).

## Ishga tushirish

```bash
nvm use            # Node 24.4.0
npm ci             # bog'liqliklar
npm run dev        # http://localhost:4200
npm run build      # typecheck + production build → dist/
npm run preview    # build'ni lokal ko'rish
npm run typecheck  # faqat TypeScript tekshiruvi
npm run smoke      # build'dagi barcha ochiq sahifalarni Chrome'da ochib tekshiradi (avval npm run build)
```

Dev rejimda API so'rovlari `localhost` dagi dev-proxy orqali `https://soliq-servis.uz` ga ketadi
(`scripts/dev-api-proxy.ts`) — shuning uchun brauzerda CORS xatosi bo'lmaydi.
**`src/config/env.ts` dagi API manzilini to'g'ridan-to'g'ri `https://soliq-servis.uz/...` ga o'zgartirmang** —
server `Access-Control-Allow-Origin: *` qaytaradi va cookie bilan yuborilgan so'rovlar CORS'da bloklanadi.

Kompyuter internetga korporativ proxy orqali chiqsa, u avtomatik topiladi: avval `HTTPS_PROXY`
(terminal yoki `.env.local`), bo'lmasa macOS tizim sozlamalari. Proxy ulanishni uzib qo'ysa,
dev-proxy so'rovni 6 martagacha qayta yuboradi.
Boshqa backend bilan ishlash uchun `.env.local` yarating:

```
VITE_API_URL=http://172.18.27.64:8080/api/v1
```

## Papka tuzilmasi

```
src/
  main.tsx               kirish nuqtasi
  app/
    router.tsx           BARCHA marshrutlar (URL'lar shu yerda)
    providers/           antd tema, TanStack Query
    layouts/             MainLayout (uz/ru), EnglishLayout (/en), AdminLayout, RootLayout
  api/                   backend bilan ishlash — har domen alohida fayl
    client.ts            axios klient: token, Accept-Language, xato matnlari
    news.api.ts  ads.api.ts  services.api.ts  vacancy.api.ts
    surveying.api.ts  files.api.ts  auth.api.ts  external.api.ts
  queries/               TanStack Query hook'lari (usePublicNews, useAdminServices ...)
  stores/                Zustand: auth.store, language.store, theme.store
  i18n/                  i18next sozlamasi
  pages/                 sahifalar — URL tuzilmasiga mos papkalar
  components/
    layout/              header, footer, suzuvchi tugmalar
    landing/             xizmat sahifalari bloklari (Hero, FAQ, qadamlar, hujjatlar ...)
    ui/                  umumiy kichik komponentlar (PageHero, Reveal, CountUp ...)
    services/ segments/ taxfree/
  data/                  statik kontent (xodimlar, hujjatlar, tariflar, videolar ...)
  lib/                   yordamchi funksiyalar (format, maskalar, lokalizatsiya)
  config/                env, SEO (har sahifa title/description)
  styles/index.css       Tailwind, dizayn tokenlari, dark mode
public/
  assets/i18n/*.json     tarjimalar — qayta build qilmasdan o'zgartirsa bo'ladi
  assets/data/*.json     tariflar, xodimlar (QR guvohnoma) — ham shunday
  assets/images|icons|pdf
```

## Kundalik vazifalar

| Vazifa | Qayerda |
| --- | --- |
| Matn / tarjimani o'zgartirish | `public/assets/i18n/{uz,ru,en}.json` |
| Bosh sahifa statistikasi | `src/data/home.ts` → `HOME_STATS` |
| Buxgalteriya tariflari | `public/assets/data/accounting-tariffs.json` |
| Hududiy bo'linmalar xodimlari | `src/data/locations.ts` |
| Me'yoriy hujjatlar | `src/data/documents.ts` |
| Call-markaz statistikasi (PDF) | `src/data/call-center.ts` → `CALL_CENTER_FILES` |
| Video galereya | `src/data/videos.ts` |
| Xodim QR guvohnomasi | `public/assets/data/workers.json`, `taxfree-workers.json` |
| Yangi sahifa | `src/pages/...` + `src/app/router.tsx` + `src/config/seo.ts` + `public/sitemap.xml` |
| Yangi API endpoint | tegishli `src/api/*.api.ts` (+ kerak bo'lsa hook `src/queries/`) |

## Kelishuvlar

- Sahifa fayli `export default` qiladi va `router.tsx` da `page(() => import(...))` orqali ulanadi.
- Backend so'rovlari faqat `src/api/` orqali; komponentda `axios`/`fetch` to'g'ridan-to'g'ri chaqirilmaydi.
- Server ma'lumoti → TanStack Query; global UI holati → Zustand; mahalliy holat → `useState`.
- Stil — Tailwind klasslari; ranglar tokenlardan (`bg-surface`, `text-ink`, `text-muted`, `border-line`,
  `brand-*`), shunda dark mode avtomatik ishlaydi.
- Backenddan kelgan matn hech qachon `dangerouslySetInnerHTML` bilan chiqarilmaydi
  (havolalar uchun `<Linkify>`). `<TransHtml>` faqat o'zimizning tarjima fayllari uchun.

## Admin panel

`/login` → `/admin/*`. Sessiya (`sessionId`) `Authorization: Bearer` sifatida yuboriladi;
"Meni eslab qol" belgilansa localStorage, aks holda sessionStorage'da saqlanadi.
Muddati o'tgan sessiya bilan admin sahifasi ochilsa — login sahifasiga qaytaradi.

## Deploy

`Dockerfile` — Node 24.4.0 da build, nginx'da xizmat ko'rsatadi (`nginx.conf`):
hash'li JS/CSS 1 yil keshlanadi, `index.html`, tarjimalar va `assets/data` har safar tekshiriladi.

## Qo'shimcha imkoniyatlar

| Imkoniyat | Qayerda |
| --- | --- |
| Dizayn tizimi: ranglar (lojuvard / firuza / tilla), shriftlar, girih naqshi | `src/styles/index.css`, `src/components/ui/Ornament.tsx` |
| Maxsus imkoniyatlar (shrift 100/115/130%, kontrast, oq-qora, animatsiyasiz) | `src/stores/a11y.store.ts`, `src/components/layout/header/A11yMenu.tsx` |
| Sayt bo'ylab qidiruv (Ctrl+K yoki `/`) | `src/components/search/SearchDialog.tsx`, indeks — `src/lib/search-index.ts` |
| Yangilik sahifasi `/news/:id` (ulashish, SEO teglari) | `src/pages/news/NewsDetailPage.tsx` |
| `sitemap.xml` — build paytida `config/seo.ts` va backenddagi yangiliklardan avtomatik | `scripts/sitemap-plugin.ts` |
| Smoke-test (qo'shimcha paketsiz, tizimdagi Chrome orqali) | `scripts/smoke.ts` |
| "Menga nima kerak?" yo'riqchisi (bosh sahifa) | `src/components/guide/GuideWizard.tsx`, savol-javoblar — `src/data/guide.ts` |
| Hududlarning interaktiv xaritasi | `src/components/map/UzMap.tsx`, konturlar — `src/data/uz-map.ts` |
| Har sahifa uchun QR-vizitka (chop etish / PNG) | `src/components/qr/PageQrDialog.tsx` |
| Kursorga ergashuvchi girih nuri | `<Girih spotlight />` — `src/components/ui/Ornament.tsx` |
| Qor — qo'lda yoqiladi | `src/config/weather.ts` (`SNOW_ENABLED`) |
| Bayram rejimlari (Navro'z, Mustaqillik, Konstitutsiya) — sanaga qarab avtomatik | `src/config/holidays.ts` (`HOLIDAY_PREVIEW` — oldindan ko'rish) |
| Sahifalar o'tishidagi girih pardasi | `src/components/effects/PageCurtain.tsx` |
| Ijodiy 404 sahifa (girih jumboq) | `src/pages/not-found/NotFoundPage.tsx` |
| "O'qib berish" (Web Speech API) | `src/lib/speech.ts`, "Maxsus imkoniyatlar" menyusida |
| PWA: telefonga o'rnatish, internetsiz ochilish | `public/manifest.webmanifest`, `public/sw.js`, `src/lib/pwa.ts` |

Yangi ochiq sahifa qo'shilsa, uni `src/config/seo.ts` ga yozish kifoya: sarlavha/tavsif, sitemap, qidiruv va smoke-test shu ro'yxatdan oladi.
