/**
 * 🧪 DEMO KONTENT — Yangiliklar va E'lonlar sahifalari uchun.
 *
 *   DEMO_CONTENT = true   → yangiliklar va e'lonlar src/data/demo/ dagi namunaviy ma'lumotlardan ko'rsatiladi
 *                            (API'ga so'rov ketmaydi; demo e'longa ariza serverga yuborilmaydi)
 *   DEMO_CONTENT = false  → hammasi yana backend API'dan olinadi
 *
 * Bosh sahifadagi story'lar, yangiliklar karuseli, qidiruv va yangilik sahifasi ham shunga bo'ysunadi.
 * Demo kerak bo'lmay qolganda: false qiling va src/data/demo/ papkasini o'chirib yuborsa ham bo'ladi.
 */
export const DEMO_CONTENT = true;

/** Demo yozuvlarning id'lari shu sondan boshlanadi — haqiqiy yozuvlar bilan to'qnashmasin */
export const DEMO_ID_FROM = 900_000;

export const isDemoId = (id: number) => DEMO_CONTENT && id >= DEMO_ID_FROM;
