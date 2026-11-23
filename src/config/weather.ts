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
