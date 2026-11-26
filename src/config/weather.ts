/**
 * ❄️ Qor effekti — QO'LDA BOSHQARILADI.
 *
 * Yoqish:   SNOW_ENABLED = true
 * O'chirish: SNOW_ENABLED = false
 * O'zgartirgandan keyin saytni qayta yig'ing (npm run build / deploy).
 *
 * Backend `GET /public/settings` tayyor bo'lsa (docs/BACKEND-API-TALABLARI.md, 3-bo'lim),
 * bu qiymatlar admin paneldan boshqariladigan bo'ladi.
 */
export const SNOW_ENABLED = false;

/**
 * Qor zichligi:
 *   'light'  — siyrak, yengil
 *   'medium' — o'rtacha (tavsiya etiladi)
 *   'heavy'  — qalin qor
 */
export const SNOW_INTENSITY: 'light' | 'medium' | 'heavy' = 'medium';

/**
 * 🌅 Bosh sahifa hero'sining osmoni Toshkent vaqtiga qarab o'zi almashadi:
 *   tong 05–09 · kunduz 09–17 · oqshom 17–45 · tun 45–05
 * Oldindan ko'rish: SKY_PREVIEW = 'dawn' | 'day' | 'dusk' | 'night'. Ko'rib bo'lgach yana null qiling!
 */
export const SKY_PREVIEW: 'dawn' | 'day' | 'dusk' | 'night' | null = null;
