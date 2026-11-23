# soliq-servis.uz — backend uchun yangi API talablari

> **Kimga:** backend dasturchi (va u ishlatadigan AI yordamchi).
> **Maqsad:** saytga yangi imkoniyatlar qo'shish uchun kerakli API'larni tayyorlash.
> **Frontend:** React (`soliq-servis-landing-new`). API tayyor bo'lgach frontend ulanadi — quyidagi formatlarga aniq rioya qilinsa, frontendda qo'shimcha moslashtirish kerak bo'lmaydi.

## Mundarija

1. [Umumiy qoidalar](#1-umumiy-qoidalar) — barcha endpoint'lar uchun
2. [Faoliyat ko'rsatkichlari (statistika)](#2-faoliyat-korsatkichlari-statistika) — **1-navbat**
3. [Sayt sozlamalari: qor/yomg'ir effekti va boshqalar](#3-sayt-sozlamalari-qoryomgir-effekti) — **1-navbat**
4. [Soliq kalendari](#4-soliq-kalendari) — **1-navbat**
5. [Yangiliklar: tuzatish va bitta yangilik](#5-yangiliklar-tuzatish-va-bitta-yangilik) — **1-navbat (kichik ish)**
6. [Call-markaz operatorlari holati](#6-call-markaz-operatorlari-holati) — 2-navbat
7. [Murojaatlar (fikr-mulohaza formasi)](#7-murojaatlar-fikr-mulohaza-formasi) — 2-navbat
8. [Tekshiruv ro'yxati (topshirishdan oldin)](#8-tekshiruv-royxati)

---

## 1. Umumiy qoidalar

Yangi endpoint'lar **mavjud API bilan bir xil uslubda** bo'lishi kerak. Mavjud API'dan namunalar:

### 1.1. Manzil

- Asosiy manzil: `https://soliq-servis.uz/api/v1`
- Ochiq (saytga) endpoint'lar: `/public/...` — avtorizatsiyasiz.
- Admin endpoint'lar: `/admin/...` — `Authorization: Bearer <sessionId>` (`/auth/login` qaytaradigan `sessionId`).
- Faqat bosh admin uchun: `/sa/...` (mavjud misol: `/sa/services/reorder`).

### 1.2. Javob formati (konvert)

Hozirgi API shunday qaytaradi — yangilari ham **xuddi shunday** bo'lsin:

```json
{
  "status": "OK",
  "description": "The request has succeeded",
  "data": { "...": "..." }
}
```

Xatoda — mos HTTP kod (400/401/403/404/422/500) va matn:

```json
{ "status": "ERROR", "description": "Telefon raqami noto'g'ri" }
```

> Frontend xato matnini `message` → `error` → `description` maydonlaridan qidiradi va foydalanuvchiga ko'rsatadi. Shuning uchun `description` foydalanuvchi tushunadigan (o'zbekcha) matn bo'lsin.

### 1.3. Ro'yxatlar va sahifalash

- Parametrlar: `page` (1 dan boshlanadi) va `limit`. **Query-string orqali** qabul qilinsin: `GET /public/x/list?page=2&limit=10`.
- Javob: ro'yxat nomi + **jami soni** (`count` — sahifadagi emas, filtrga mos **barcha** yozuvlar soni):

```json
{ "status": "OK", "data": { "items": [ ... ], "count": 57 } }
```

- `limit` uchun yuqori chegara bo'lsin (masalan 100) va hujjatda yozilsin.

### 1.4. Ko'p tilli maydonlar

Matnli maydonlar uch tilda, qo'shimcha bilan: `title_uz`, `title_ru`, `title_en`. Bo'sh til bo'lsa — bo'sh satr `""` (null emas). Frontend tanlangan til bo'sh bo'lsa o'zbekchasini ko'rsatadi.

### 1.5. Admin CRUD namunasi (mavjud uslub)

| Amal | Endpoint | Izoh |
| --- | --- | --- |
| Ro'yxat | `GET /admin/x/list?page=&limit=` | yashirinlari ham |
| Bitta | `GET /admin/x/{id}` | |
| Yaratish **va** tahrirlash | `POST /admin/x/create` | body'da `id: 0` → yangi, `id > 0` → tahrirlash |
| Ko'rinish | `POST /admin/x/hide/{id}` | body: `{ "is_public": true/false }` |
| O'chirish | `DELETE /admin/x/{id}` | |
| Tartib | `POST /sa/x/reorder` | body: `{ "order": [3, 1, 2] }` |

Fayl yuklash uchun mavjud `POST /admin/file/upload` (multipart, `file`) → `{ "data": { "url": "https://cdn..." } }` ishlatiladi.

### 1.6. Sana va vaqt

- Sana: `"2026-12-20"` (ISO, vaqtsiz).
- Vaqt: ISO 8601, vaqt zonasi bilan: `"2026-11-20T10:15:00+05:00"`.
- "Bugun", "faol" kabi hisob-kitoblar **Asia/Tashkent** vaqt zonasida.

### 1.7. Kesh

Ochiq GET endpoint'lar `Cache-Control` qaytarsin (har bo'limda ko'rsatilgan) — sayt ko'p kishi tomonidan ochiladi, backend yuklanmasin.

### 1.8. Ma'lum muammo (hozirgi API)

`POST /public/news/list` hozir `page` va `limit` ni **faqat body'dan** o'qiydi, query-string'dagini e'tiborsiz qoldiradi. Yangi endpoint'larda bunday bo'lmasin (1.3-band). Yangiliklar uchun tuzatish — 5-bo'limda.

---

## 2. Faoliyat ko'rsatkichlari (statistika)

### Nima uchun

Bosh sahifada "Faoliyat ko'rsatkichlari" bloki bor (3 ta kartochka). Hozir raqamlar frontend kodida yozilgan va **har oy dasturchi kodni o'zgartirib, saytni qayta yig'adi**. Admin panelda o'zgartiriladigan bo'lishi kerak.

### Hozirgi ko'rinish (ma'lumot shu tuzilmada)

Har kartochkada: ikonka, sarlavha, **ikki raqam** — yillik va oylik, har birining ostida izoh.

| Sarlavha | Yillik | Izoh | Oylik | Izoh |
| --- | --- | --- | --- | --- |
| Elektron hisobvaraq-fakturalardan foydalanuvchilar soni | 804 071 | 2025-yil (yil yakuni bilan) | 894 343 | 2026-yil (oktabr oyiga) |
| Hududiy bo'limlar xodimlari tomonidan ko'rsatilgan xizmatlar soni | 589 806 | 2025-yil (yillik) | 61 032 | 2026-yil (oktabr oyiga) |
| Call-markazga kelib tushgan murojaatlar soni | 946 760 | 2025-yil (yillik) | 64 119 | 2026-yil (oktabr oyiga) |

### Ma'lumot modeli — `site_stats`

| Maydon | Tur | Majburiy | Izoh |
| --- | --- | --- | --- |
| `id` | int | — | |
| `title_uz/_ru/_en` | string (≤ 200) | uz — ha | Kartochka sarlavhasi |
| `icon` | enum | ha | `users`, `services`, `calls`, `documents`, `money`, `chart` |
| `primary_value` | int64 (≥ 0) | ha | Katta (yillik) raqam |
| `primary_caption_uz/_ru/_en` | string (≤ 100) | uz — ha | "2025-yil (yillik)" |
| `secondary_value` | int64 (≥ 0), null bo'lishi mumkin | yo'q | Ikkinchi (oylik) raqam |
| `secondary_caption_uz/_ru/_en` | string (≤ 100) | yo'q | "2026-yil (oktabr oyiga)" |
| `position` | int | — | Tartib |
| `is_public` | bool | — | Saytda ko'rinadimi |
| `updated_at` | datetime | — | |

### Ochiq endpoint

`GET /public/stats/list` — faqat `is_public = true`, `position` bo'yicha tartiblangan. Sahifalashsiz (kartochkalar oz).
`Cache-Control: public, max-age=300`

```json
{
  "status": "OK",
  "data": {
    "items": [
      {
        "id": 1,
        "title_uz": "Elektron hisobvaraq-fakturalardan foydalanuvchilar soni",
        "title_ru": "Количество пользователей электронных счетов-фактур",
        "title_en": "Number of e-invoice users",
        "icon": "users",
        "primary_value": 804071,
        "primary_caption_uz": "2025-yil (yil yakuni bilan)",
        "primary_caption_ru": "2025 год (по итогам года)",
        "primary_caption_en": "2025 (year-end)",
        "secondary_value": 894343,
        "secondary_caption_uz": "2026-yil (oktabr oyiga)",
        "secondary_caption_ru": "2026 год (на октябрь)",
        "secondary_caption_en": "2026 (as of October)",
        "position": 1,
        "updated_at": "2026-11-01T09:00:00+05:00"
      }
    ],
    "count": 3
  }
}
```

### Admin endpoint'lar

1.5-banddagi namuna bo'yicha: `GET /admin/stats/list`, `GET /admin/stats/{id}`, `POST /admin/stats/create`, `POST /admin/stats/hide/{id}`, `DELETE /admin/stats/{id}`, `POST /sa/stats/reorder`.

### Validatsiya

- `title_uz`, `primary_caption_uz`, `icon`, `primary_value` — majburiy.
- `secondary_value` berilgan bo'lsa `secondary_caption_uz` ham majburiy.
- Raqamlar manfiy bo'lmasin.

### Boshlang'ich ma'lumot

Jadvalga yuqoridagi 3 ta kartochkani **migratsiya bilan** kiriting — API ishga tushgan zahoti bosh sahifa bo'sh qolmasin.

---

## 3. Sayt sozlamalari: qor/yomg'ir effekti

### Nima uchun

Admin saytga mavsumiy **qor yoki yomg'ir effekti**ni yoqib-o'chira olishi kerak (masalan, dekabr–yanvarda qor). Effekt frontendda chiziladi — backend faqat "qaysi effekt, qachongacha" ni saqlaydi.

Shu endpoint kelajakda boshqa umumiy sozlamalar uchun ham ishlatiladi (masalan, soliq kalendari PDF havolasi, saytning tepasidagi e'lon).

### Ma'lumot modeli — `site_settings` (bitta yozuv yoki kalit–qiymat jadvali)

| Maydon | Tur | Izoh |
| --- | --- | --- |
| `weather_effect` | enum | `off`, `snow`, `rain` |
| `weather_intensity` | enum | `light`, `medium`, `heavy` (standart `medium`) |
| `weather_starts_at` | datetime, null | Shu vaqtdan boshlab ko'rsatilsin. `null` — darhol |
| `weather_ends_at` | datetime, null | Shu vaqtgacha. `null` — o'chirilguncha |
| `tax_calendar_pdf_url` | string, null | Oylik soliq kalendari PDF (hozir header'da qattiq yozilgan havola) |
| `announcement_uz/_ru/_en` | string (≤ 300), null | Ixtiyoriy: sayt tepasida ko'rinadigan qisqa e'lon ("1-yanvar dam olish kuni...") |
| `announcement_level` | enum | `info`, `warning` |
| `announcement_enabled` | bool | |
| `updated_at` | datetime | |

### Ochiq endpoint

`GET /public/settings`
`Cache-Control: public, max-age=60`

`weather.active` ni **backend hisoblaydi** (Asia/Tashkent vaqti bilan: effekt `off` emas **va** hozir `starts_at`…`ends_at` oralig'ida). Frontend foydalanuvchi kompyuteri soatiga tayanmasin.

```json
{
  "status": "OK",
  "data": {
    "weather": {
      "effect": "snow",
      "intensity": "medium",
      "active": true,
      "starts_at": "2026-12-15T00:00:00+05:00",
      "ends_at": "2027-01-15T23:59:59+05:00"
    },
    "tax_calendar_pdf_url": "https://cdn.soliqservis.uz/service/clndr-dekabr/....pdf",
    "announcement": null
  }
}
```

`announcement` yoqilgan bo'lsa:

```json
"announcement": { "level": "info", "text_uz": "...", "text_ru": "...", "text_en": "..." }
```

### Admin endpoint'lar

- `GET /admin/settings` — barcha maydonlar (xom holda).
- `POST /admin/settings` — qisman yangilash: faqat yuborilgan maydonlar o'zgaradi.

```json
{ "weather_effect": "rain", "weather_intensity": "light", "weather_starts_at": null, "weather_ends_at": "2026-11-30T23:59:59+05:00" }
```

### Validatsiya

- `weather_ends_at` > `weather_starts_at` (ikkalasi berilgan bo'lsa).
- `tax_calendar_pdf_url` — `https://` bilan boshlanuvchi URL.
- Har o'zgarish kim tomonidan qilinganini log'ga yozing (admin id, vaqt).

---

## 4. Soliq kalendari

### Nima uchun

Hozir header'dagi "Soliq kalendari" — har oy qo'lda almashtiriladigan bitta PDF havola. Uning o'rniga saytda **interaktiv kalendar** bo'ladi:

- oy bo'yicha muddatlar ro'yxati (sana, nima topshiriladi/to'lanadi, kimlar uchun);
- bosh sahifada "Yaqinlashayotgan muddatlar" (masalan, keyingi 5 ta);
- jismoniy shaxs / YaTT / yuridik shaxs bo'yicha filtr;
- muddatni telefon kalendariga qo'shish (buni frontend `.ics` orqali o'zi qiladi).

PDF ham saqlanib qoladi (3-bo'limdagi `tax_calendar_pdf_url`) — "PDF'ni yuklab olish" tugmasi uchun.

### Ma'lumot modeli — `tax_calendar_events`

| Maydon | Tur | Majburiy | Izoh |
| --- | --- | --- | --- |
| `id` | int | — | |
| `date` | date | ha | Muddat sanasi (oxirgi kun) |
| `title_uz/_ru/_en` | string (≤ 250) | uz — ha | "QQS bo'yicha hisobot topshirish" |
| `description_uz/_ru/_en` | text, null | yo'q | Batafsil izoh (oddiy matn, HTML emas) |
| `category` | enum | ha | `report` (hisobot), `payment` (to'lov), `other` |
| `tax_type` | enum | ha | `vat` (QQS), `profit` (foyda solig'i), `income` (JShDS), `turnover` (aylanma), `property` (mol-mulk), `land` (yer), `water` (suv), `social` (ijtimoiy soliq), `excise` (aksiz), `other` |
| `taxpayer_types` | string[] | ha, ≥ 1 | `individual`, `entrepreneur`, `legal` |
| `link_url` | string, null | yo'q | Batafsil ma'lumot (lex.uz, my.soliq.uz ...) |
| `is_public` | bool | — | |
| `created_at`, `updated_at` | datetime | — | |

> Takrorlanuvchi (har oy) muddatlar alohida yozuv sifatida kiritiladi — murakkab "har oyning 20-sanasi" mantiqi kerak emas. Buning o'rniga ommaviy kiritish bor (pastda).

### Ochiq endpoint'lar

**1) Davr bo'yicha ro'yxat** — `GET /public/tax-calendar/list`
`Cache-Control: public, max-age=600`

| Parametr | Majburiy | Izoh |
| --- | --- | --- |
| `from` | ha | `2026-12-01` |
| `to` | ha | `2026-12-31` (`from` dan ko'pi bilan 366 kun keyin) |
| `taxpayer_type` | yo'q | `individual` / `entrepreneur` / `legal` — shu turga tegishlilari |
| `tax_type` | yo'q | |
| `category` | yo'q | |

Tartib: `date` o'sish bo'yicha, keyin `id`. Sahifalashsiz (bir oyda yozuvlar oz).

```json
{
  "status": "OK",
  "data": {
    "items": [
      {
        "id": 41,
        "date": "2026-12-20",
        "title_uz": "QQS bo'yicha hisobot topshirish va to'lash",
        "title_ru": "Сдача отчёта и уплата НДС",
        "title_en": "VAT return filing and payment",
        "description_uz": "Noyabr oyi uchun",
        "description_ru": "За ноябрь",
        "description_en": "For November",
        "category": "payment",
        "tax_type": "vat",
        "taxpayer_types": ["entrepreneur", "legal"],
        "link_url": "https://lex.uz/..."
      }
    ],
    "count": 1
  }
}
```

**2) Yaqinlashayotgan muddatlar** — `GET /public/tax-calendar/upcoming?limit=5&taxpayer_type=legal`
Bugundan (Asia/Tashkent) boshlab eng yaqin `limit` ta (standart 5, ko'pi bilan 20). Javob formati — yuqoridagi bilan bir xil.
`Cache-Control: public, max-age=600`

### Admin endpoint'lar

- 1.5-banddagi namuna: `GET /admin/tax-calendar/list?page=&limit=&from=&to=`, `GET /admin/tax-calendar/{id}`, `POST /admin/tax-calendar/create`, `POST /admin/tax-calendar/hide/{id}`, `DELETE /admin/tax-calendar/{id}`.
- **Ommaviy kiritish** — `POST /admin/tax-calendar/bulk-create`. Body: `{ "items": [ {...}, {...} ] }` (ko'pi bilan 200 ta, `id` siz). **Hammasi bitta tranzaksiyada**: bitta yozuv xato bo'lsa — hech biri saqlanmaydi, javobda qaysi qator va qaysi maydon xato ekani:

```json
{ "status": "ERROR", "description": "3-qator: taxpayer_types bo'sh bo'lishi mumkin emas" }
```

- **Oyni nusxalash** (ixtiyoriy, lekin juda qulay) — `POST /admin/tax-calendar/copy-month`, body: `{ "from_month": "2026-11", "to_month": "2026-12" }`. Oydagi barcha yozuvlarni keyingi oyga ko'chiradi (sana kuni saqlanadi; masalan, 31-kun bo'lmasa — oyning oxirgi kuni). Natija: yaratilgan yozuvlar soni.

### Validatsiya

- `date` — haqiqiy sana; `taxpayer_types` bo'sh emas, faqat ruxsat etilgan qiymatlar.
- `link_url` — `https://` bilan.
- Bir xil `date` + `title_uz` + `taxpayer_types` takrorlansa — 422 (tasodifiy ikki marta kiritilmasin).

---

## 5. Yangiliklar: tuzatish va bitta yangilik

### 5.1. Bitta yangilik — yangi endpoint

Saytda har bir yangilikning o'z sahifasi bor: `soliq-servis.uz/news/36` (Telegram'da ulashish, Google indeksi uchun). Hozir ochiq API'da yangilikni id bo'yicha olish yo'q — frontend ro'yxatni varaqlab qidiryapti, bu sekin.

`GET /public/news/{id}`
- Faqat `is_public = true` bo'lsa qaytaradi, aks holda **404**.
- Javob — ro'yxatdagi bitta yangilik bilan **bir xil maydonlar** (`id`, `title_*`, `body_*`, `image_*`, `created_at`).
- `Cache-Control: public, max-age=300`

### 5.2. Ro'yxat — tuzatish

`POST /public/news/list`:
- `page`/`limit` ni **query-string'dan ham** qabul qilsin (hozir faqat body'dan o'qiydi). Body'dagi qiymat ham ishlashda davom etsin — eski versiya buzilmasin.
- `count` — barcha ochiq yangiliklar soni ekanini tasdiqlang (sahifadagi emas).
- `limit` ning yuqori chegarasi (hozir amalda 10) hujjatda yozilsin; iloji bo'lsa 50 gacha ruxsat bering.

---

## 6. Call-markaz operatorlari holati

### Nima uchun

Call-markaz sahifasi va bosh sahifada "Hozir N ta operator bo'sh, navbatda M kishi" ko'rsatiladi — odam qo'ng'iroq qilishdan oldin kutish vaqtini bilsin. Ma'lumot manbai — telefoniya tizimi (backend o'zi oladi; frontend telefoniyaga to'g'ridan-to'g'ri murojaat qilmaydi).

### Ochiq endpoint

`GET /public/call-center/status`
`Cache-Control: public, max-age=15`. Backend telefoniyadan ham ko'pi bilan 15 soniyada bir marta o'qisin (kesh), har so'rovda emas.

```json
{
  "status": "OK",
  "data": {
    "is_working_hours": true,
    "operators_total": 44,
    "operators_online": 38,
    "operators_busy": 31,
    "operators_free": 7,
    "queue_length": 5,
    "avg_wait_seconds": 70,
    "updated_at": "2026-11-20T10:15:00+05:00"
  }
}
```

- Ish vaqtidan tashqarida: `is_working_hours: false`, qolgan raqamlar `0`.
- Telefoniya javob bermasa: oxirgi ma'lum qiymatni `updated_at` bilan qaytaring. Ma'lumot 5 daqiqadan eski bo'lsa — HTTP 503 (frontend blokni yashiradi).
- **Shaxsiy ma'lumot qaytarilmasin** (operator ismlari, qo'ng'iroq qiluvchi raqamlari).

---

## 7. Murojaatlar (fikr-mulohaza formasi)

### Nima uchun

Foydalanuvchi saytdan savol, taklif yoki shikoyat yuborib, javobni kuzata olishi kerak. Hozir faqat Telegram va telefon bor.

> Mavjud "Murojaatlar" (`/admin/vacancy/applications`) — bu **vakansiyaga arizalar**, boshqa narsa. Yangi bo'lim alohida bo'lsin.

### Ma'lumot modeli — `feedback`

| Maydon | Tur | Majburiy | Izoh |
| --- | --- | --- | --- |
| `id` | int | — | |
| `tracking_code` | string | — | Backend yaratadi, masalan `SS-2611-4F7K` (taxmin qilib bo'lmaydigan) |
| `type` | enum | ha | `question`, `suggestion`, `complaint` |
| `topic` | enum | ha | `esf`, `virtual_cashbox`, `soliq_app`, `tax_free`, `call_center`, `website`, `other` |
| `full_name` | string (2–150) | ha | |
| `phone` | string | ha | `+998XXXXXXXXX` (9 raqam + kod) |
| `email` | string, null | yo'q | |
| `region` | string, null | yo'q | Viloyat nomi |
| `message` | text (10–3000) | ha | |
| `attachment_url` | string, null | yo'q | Quyidagi yuklash endpoint'i qaytargan URL |
| `lang` | enum | — | `uz` / `ru` / `en` (`Accept-Language` sarlavhasidan) |
| `status` | enum | — | `new`, `in_progress`, `answered`, `closed` |
| `answer` | text, null | — | Admin javobi |
| `answered_at` | datetime, null | — | |
| `created_at` | datetime | — | |

### Ochiq endpoint'lar

**1) Fayl biriktirish** — `POST /public/file/upload-feedback` (multipart, `file`)
- Mavjud `/public/file/upload-resume` bilan bir xil ishlaydi.
- Ruxsat: `pdf`, `jpg`, `jpeg`, `png`, ko'pi bilan **5 MB**. Tur fayl kengaytmasidan emas, mazmunidan tekshirilsin.
- Javob: `{ "data": { "url": "https://cdn..." } }`

**2) Murojaat yuborish** — `POST /public/feedback/create`

```json
{
  "type": "question",
  "topic": "virtual_cashbox",
  "full_name": "Aliyev Vali",
  "phone": "+998901234567",
  "email": null,
  "region": "Toshkent shahri",
  "message": "Virtual kassani qanday ulash mumkin?",
  "attachment_url": null,
  "captcha_token": "..."
}
```

Javob:

```json
{ "status": "OK", "data": { "tracking_code": "SS-2611-4F7K", "created_at": "2026-11-20T10:15:00+05:00" } }
```

**3) Holatni tekshirish** — `GET /public/feedback/status?code=SS-2611-4F7K&phone=901234567`
Ikkalasi ham to'g'ri kelsagina javob beradi (boshqa odam kodni topib, birovning murojaatini o'qiy olmasin):

```json
{ "status": "OK", "data": { "tracking_code": "SS-2611-4F7K", "status": "answered", "answer": "...", "answered_at": "...", "created_at": "..." } }
```

Topilmasa — 404 (kod yoki telefon qaysi biri noto'g'ri ekanini aytmang).

### Admin endpoint'lar

- `GET /admin/feedback/list?page=&limit=&status=&type=&topic=&from=&to=&search=` (`search` — ism, telefon yoki kod bo'yicha).
- `GET /admin/feedback/{id}`
- `POST /admin/feedback/{id}/status` — body: `{ "status": "answered", "answer": "..." }`. `answered` uchun `answer` majburiy.
- (ixtiyoriy) `GET /admin/feedback/stats?from=&to=` — tur va holat bo'yicha sonlar.

### Xavfsizlik (majburiy)

- **Spam himoyasi:** bitta IP'dan ko'pi bilan 5 ta murojaat / soat, bitta telefondan 10 ta / sutka → 429.
- **Captcha:** `captcha_token` tekshirilsin (qaysi xizmat — backend tanlaydi va frontendga site-key'ni aytadi). Hozircha captcha bo'lmasa — limitlarning o'zi yetadi, lekin maydon qabul qilinsin.
- `message` HTML sifatida saqlanmasin va ko'rsatilmasin (oddiy matn).
- Shaxsiy ma'lumot (telefon, ism) faqat admin'ga ko'rinadi. Log'larga to'liq telefon raqami yozilmasin.

---

## 8. Tekshiruv ro'yxati

Har bir endpoint'ni topshirishdan oldin:

- [ ] Javob 1.2-banddagi konvert formatida (`status`, `description`, `data`).
- [ ] Ro'yxatlarda `count` — jami soni; `page`/`limit` query-string'dan o'qiladi.
- [ ] Ko'p tilli maydonlar `_uz/_ru/_en`, bo'shi `""`.
- [ ] Ochiq endpoint'lar faqat `is_public = true` ma'lumotni qaytaradi.
- [ ] Admin endpoint'lar token'siz 401, ruxsatsiz 403 qaytaradi.
- [ ] Validatsiya xatosida 422 va tushunarli o'zbekcha `description`.
- [ ] Ochiq GET'larda `Cache-Control` qo'yilgan.
- [ ] Vaqt hisob-kitoblari Asia/Tashkent zonasida.
- [ ] Statistika jadvaliga boshlang'ich 3 ta kartochka migratsiya bilan kiritilgan.
- [ ] Har bir endpoint uchun `curl` misoli yoki Swagger/OpenAPI tavsifi frontendga berilgan.

### Frontendga nima yuborish kerak

API tayyor bo'lgach, frontend dasturchiga:
1. Endpoint ro'yxati va test serveri manzili (yoki production'ga chiqqan sana);
2. Har endpoint uchun bitta haqiqiy javob namunasi;
3. Admin uchun test login (faqat test serverga);
4. Captcha ishlatilsa — site-key va qaysi xizmat ekani.

Shundan keyin frontend tomonda yoziladi: bosh sahifadagi ko'rsatkichlar blokini API'ga ulash, qor/yomg'ir effekti, soliq kalendari sahifasi va "Yaqinlashayotgan muddatlar" bloki, operatorlar holati, murojaat formasi va holatni tekshirish sahifasi, hamda admin panelda har biri uchun boshqaruv bo'limlari.
