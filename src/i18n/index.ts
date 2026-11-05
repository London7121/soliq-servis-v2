import i18n, { type BackendModule } from 'i18next';
import { initReactI18next } from 'react-i18next';

/**
 * Tarjimalar `public/assets/i18n/{lang}.json` fayllarida turadi va ishlash vaqtida yuklanadi —
 * matnni o'zgartirish uchun loyihani qayta yig'ish shart emas (nginx bu fayllarni keshlamaydi).
 *
 * Kalitlar ichma-ich: `t('HEADER.LOGO')`. Parametrlar: `t('KEY', { count: 5 })` → "{{count}}".
 */
const httpBackend: BackendModule = {
  type: 'backend',
  init: () => {},
  read: (language, _namespace, callback) => {
    fetch(`/assets/i18n/${language}.json`, { cache: 'no-cache' })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`i18n ${language}: ${res.status}`))))
      .then((data) => callback(null, data))
      .catch((error: Error) => callback(error, false));
  },
};

const savedLang = (() => {
  try {
    return sessionStorage.getItem('lang');
  } catch {
    return null;
  }
})();

void i18n
  .use(httpBackend)
  .use(initReactI18next)
  .init({
    lng: savedLang === 'ru' || savedLang === 'en' ? savedLang : 'uz',
    fallbackLng: 'uz',
    supportedLngs: ['uz', 'ru', 'en', 'zh'],
    // Kalitlarda ":" uchraydi — namespace ajratgichini o'chiramiz
    nsSeparator: false,
    interpolation: { escapeValue: false },
    react: { useSuspense: true },
    returnNull: false,
  });

export default i18n;
