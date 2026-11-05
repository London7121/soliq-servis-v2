import { useTranslation } from 'react-i18next';

/**
 * Ichida HTML bo'lgan tarjima matnini chiqaradi (<a>, <strong> ...).
 * FAQAT o'zimizning public/assets/i18n/*.json fayllaridagi kalitlar uchun —
 * backend yoki foydalanuvchidan kelgan matnni bu komponentga bermang.
 */
export function TransHtml({ k, className, as: Tag = 'span' }: { k: string; className?: string; as?: 'span' | 'p' | 'div' }) {
  const { t } = useTranslation();
  return <Tag className={`[&_a]:font-semibold [&_a]:text-brand-600 [&_a]:underline dark:[&_a]:text-brand-400 ${className ?? ''}`} dangerouslySetInnerHTML={{ __html: t(k) }} />;
}
