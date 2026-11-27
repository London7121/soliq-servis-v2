import type { Vacancy } from '@/api/vacancy.api';
import { DEMO_ID_FROM } from '@/config/demo';

/**
 * Demo e'lonlar va vakansiyalar (config/demo.ts → DEMO_CONTENT).
 * Backend `vacancy` yozuvi ko'rinishida — lib/announcement.ts → toAnnouncement() o'zgarishsiz ishlaydi.
 * Demo e'longa yuborilgan ariza serverga ketmaydi (VacancyApplyPage → isDemoId).
 */
type T3 = { uz: string; ru: string; en: string };
const t3 = (uz: string, ru: string, en: string): T3 => ({ uz, ru, en });

function row(n: number, info: Record<string, unknown>): Vacancy {
  return { id: DEMO_ID_FROM + 100 + n, title: '', description: '', is_public: true, info, created_at: String(info.date ?? '') };
}

const OFFICE_BENEFITS = [
  t3('Rasmiy ishga joylashish va barqaror ish haqi', 'Официальное трудоустройство и стабильная зарплата', 'Official employment and a stable salary'),
  t3('Malaka oshirish va o‘qish imkoniyati', 'Возможности обучения и повышения квалификации', 'Training and professional development'),
  t3('Zamonaviy ofis va do‘stona jamoa', 'Современный офис и дружный коллектив', 'A modern office and a friendly team'),
];

export const DEMO_VACANCIES: Vacancy[] = [
  row(1, {
    type: 'job',
    date: '2026-11-25',
    expireDate: '15.12.2026',
    email: true,
    title: t3('Vakansiya', 'Вакансия', 'Vacancy'),
    subtitle: t3('Frontend dasturchi (React)', 'Frontend-разработчик (React)', 'Frontend developer (React)'),
    description: t3(
      '“Soliq-servis” AJ davlat xizmatlari uchun zamonaviy veb-ilovalar yaratuvchi jamoasiga React bo‘yicha tajribali dasturchini taklif etadi.',
      'АО «Soliq-servis» приглашает опытного React-разработчика в команду, создающую современные веб-приложения для госуслуг.',
      'Soliq-servis JSC invites an experienced React developer to join the team building modern web applications for public services.',
    ),
    region: t3('Toshkent shahri', 'город Ташкент', 'Tashkent city'),
    typeWork: t3('To‘liq stavka, ofisda', 'Полная занятость, в офисе', 'Full-time, on-site'),
    locations: [{ name: t3('Toshkent shahri', 'город Ташкент', 'Tashkent city'), count: 2 }],
    tasks: [
      t3('Foydalanuvchi interfeyslarini ishlab chiqish va qo‘llab-quvvatlash', 'Разработка и поддержка пользовательских интерфейсов', 'Build and maintain user interfaces'),
      t3('Backend jamoasi bilan API integratsiyasi', 'Интеграция API совместно с backend-командой', 'Integrate APIs together with the backend team'),
      t3('Kod sifati va testlarni ta’minlash', 'Обеспечение качества кода и тестов', 'Ensure code quality and tests'),
    ],
    requirements: [
      t3('React va TypeScript bo‘yicha kamida 2 yillik tajriba', 'Опыт работы с React и TypeScript не менее 2 лет', 'At least 2 years of experience with React and TypeScript'),
      t3('REST API, Git bilan ishlash ko‘nikmasi', 'Навыки работы с REST API и Git', 'Experience with REST APIs and Git'),
    ],
    benefits: OFFICE_BENEFITS,
  }),
  row(2, {
    type: 'job',
    date: '2026-11-21',
    expireDate: '30.11.2026',
    email: true,
    title: t3('Vakansiya', 'Вакансия', 'Vacancy'),
    subtitle: t3('Call-markaz operatori', 'Оператор call-центра', 'Contact centre operator'),
    description: t3(
      '1198 yagona call-markaziga fuqarolar va tadbirkorlarning murojaatlariga javob beruvchi xushmuomala operatorlar taklif etiladi.',
      'В единый call-центр 1198 приглашаются вежливые операторы для ответов на обращения граждан и предпринимателей.',
      'The 1198 contact centre is hiring courteous operators to answer enquiries from citizens and businesses.',
    ),
    region: t3('Toshkent shahri, Samarqand viloyati', 'город Ташкент, Самаркандская область', 'Tashkent city, Samarkand region'),
    typeWork: t3('Smenali jadval', 'Сменный график', 'Shift schedule'),
    locations: [
      { name: t3('Toshkent shahri', 'город Ташкент', 'Tashkent city'), count: 5 },
      { name: t3('Samarqand viloyati', 'Самаркандская область', 'Samarkand region'), count: 3 },
    ],
    tasks: [
      t3('Qo‘ng‘iroqlarga javob berish va maslahat berish', 'Приём звонков и консультирование', 'Answer calls and provide advice'),
      t3('Murojaatlarni tizimda qayd etish', 'Регистрация обращений в системе', 'Log enquiries in the system'),
    ],
    requirements: [
      t3('O‘zbek va rus tillarini erkin bilish', 'Свободное владение узбекским и русским языками', 'Fluent Uzbek and Russian'),
      t3('Kompyuter savodxonligi', 'Уверенное владение компьютером', 'Computer literacy'),
    ],
    benefits: OFFICE_BENEFITS,
  }),
  row(3, {
    type: 'job',
    date: '2026-11-14',
    expireDate: '20.12.2026',
    email: true,
    title: t3('Vakansiya', 'Вакансия', 'Vacancy'),
    subtitle: t3('Marksheyder (geodezist)', 'Маркшейдер (геодезист)', 'Mine surveyor (geodesist)'),
    description: t3(
      'Marksheyderlik xizmatiga konlar va qurilish obyektlarida o‘lchov ishlarini bajaruvchi mutaxassis taklif etiladi.',
      'В маркшейдерскую службу приглашается специалист для выполнения измерений на месторождениях и стройобъектах.',
      'The surveying service is hiring a specialist to carry out measurements at deposits and construction sites.',
    ),
    region: t3('Navoiy viloyati, Jizzax viloyati', 'Навоийская область, Джизакская область', 'Navoi region, Jizzakh region'),
    typeWork: t3('To‘liq stavka, xizmat safarlari bilan', 'Полная занятость, с командировками', 'Full-time, with business trips'),
    locations: [
      { name: t3('Navoiy viloyati', 'Навоийская область', 'Navoi region'), count: 1 },
      { name: t3('Jizzax viloyati', 'Джизакская область', 'Jizzakh region'), count: 1 },
    ],
    tasks: [t3('Taxeometr va GNSS bilan o‘lchov ishlari', 'Измерения тахеометром и GNSS', 'Measurements with total stations and GNSS')],
    requirements: [t3('Geodeziya yoki marksheyderlik bo‘yicha oliy ma’lumot', 'Высшее образование по геодезии или маркшейдерии', 'Degree in geodesy or mine surveying')],
    benefits: OFFICE_BENEFITS,
  }),
  row(4, {
    type: 'info',
    date: '2026-11-19',
    expireDate: '10.12.2026',
    title: t3('E’lon', 'Объявление', 'Announcement'),
    subtitle: t3('Tadbirkorlar uchun bepul onlayn seminar', 'Бесплатный онлайн-семинар для предпринимателей', 'Free online seminar for entrepreneurs'),
    description: t3(
      'Elektron hisobvaraq-faktura va virtual kassadan foydalanish bo‘yicha bepul onlayn seminar o‘tkaziladi. Ishtirok etish uchun call-markaz orqali ro‘yxatdan o‘ting.',
      'Пройдёт бесплатный онлайн-семинар по работе с электронными счетами-фактурами и виртуальной кассой. Для участия зарегистрируйтесь через call-центр.',
      'A free online seminar on e-invoices and the virtual cash register will be held. Register via the contact centre to take part.',
    ),
    moreData: t3('Ro‘yxatdan o‘tish: 1198', 'Регистрация: 1198', 'Registration: 1198'),
  }),
  row(5, {
    type: 'info',
    date: '2026-11-10',
    expireDate: '31.12.2026',
    title: t3('E’lon', 'Объявление', 'Announcement'),
    subtitle: t3('Yil yakunida hisobotlarni topshirish muddatlari', 'Сроки сдачи отчётности по итогам года', 'Year-end reporting deadlines'),
    description: t3(
      'Hurmatli soliq to‘lovchilar! Yil yakuni bo‘yicha hisobotlarni o‘z vaqtida topshirishni unutmang. Muddatlarni “Soliq kalendari” orqali kuzatib boring.',
      'Уважаемые налогоплательщики! Не забудьте вовремя сдать отчётность по итогам года. Следите за сроками в «Налоговом календаре».',
      'Dear taxpayers! Remember to submit your year-end reports on time. Track the deadlines in the “Tax calendar”.',
    ),
  }),
  // Muddati o'tganlar — "Arxiv"da ko'rinadi
  row(6, {
    type: 'job',
    date: '2026-09-02',
    expireDate: '01.10.2026',
    expired: true,
    email: true,
    title: t3('Vakansiya', 'Вакансия', 'Vacancy'),
    subtitle: t3('Buxgalter', 'Бухгалтер', 'Accountant'),
    description: t3('Buxgalteriya xizmatlari bo‘limiga buxgalter taklif etilgan edi.', 'В отдел бухгалтерских услуг требовался бухгалтер.', 'An accountant was sought for the accounting services department.'),
    region: t3('Toshkent shahri', 'город Ташкент', 'Tashkent city'),
  }),
  row(7, {
    type: 'info',
    date: '2026-08-20',
    expireDate: '15.09.2026',
    expired: true,
    title: t3('E’lon', 'Объявление', 'Announcement'),
    subtitle: t3('Yozgi amaliyot dasturiga qabul', 'Набор на летнюю стажировку', 'Summer internship intake'),
    description: t3('Talabalar uchun yozgi amaliyot dasturiga qabul yakunlandi.', 'Набор студентов на летнюю стажировку завершён.', 'The student summer internship intake has closed.'),
  }),
];
