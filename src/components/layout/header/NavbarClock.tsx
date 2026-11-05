import { useTranslation } from 'react-i18next';
import { useServerClock, type ZonedTime } from '@/hooks/useServerClock';

const WEEKDAYS = {
  uz: ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'],
  ru: ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'],
};
const MONTHS = {
  uz: ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'],
  ru: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
};

function formatDate(t: ZonedTime, lang: string) {
  if (lang === 'uz') return `${WEEKDAYS.uz[t.weekday]}, ${t.day}-${MONTHS.uz[t.month]} ${t.year}-yil`;
  if (lang === 'ru') return `${WEEKDAYS.ru[t.weekday]}, ${t.day} ${MONTHS.ru[t.month]} ${t.year}`;
  return new Date(t.ms).toLocaleDateString('en-US', {
    timeZone: t.timeZone,
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/** Navbardagi soat: server vaqti (Asia/Tashkent), qurilma soatiga bog'liq emas */
export function NavbarClock({ className = '' }: { className?: string }) {
  const { i18n } = useTranslation();
  const time = useServerClock();

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-sm font-semibold tabular-nums tracking-wider">
        {time.hour}:{time.minute}:{time.second}
      </span>
      <span className="hidden text-xs text-white/75 lg:inline">{formatDate(time, i18n.language)}</span>
    </div>
  );
}
