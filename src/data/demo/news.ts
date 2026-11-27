import type { NewsItem } from '@/api/news.api';
import { DEMO_ID_FROM } from '@/config/demo';

/**
 * Demo yangiliklar (config/demo.ts → DEMO_CONTENT). Rasmlar — loyihaning o'z fayllari (public/assets/images).
 * Matnlar namunaviy: aniq qaror raqamlari, shaxs ismlari va statistikalar ataylab yozilmagan.
 * Eslatma: toNewsView() backend odatiga ko'ra sanadan 1 kun ayiradi — shu sababli sanalar 1 kun keyin yozilgan.
 */
type T3 = [uz: string, ru: string, en: string];

function item(n: number, date: string, image: string, title: T3, body: T3): NewsItem {
  return {
    id: DEMO_ID_FROM + n,
    title_uz: title[0],
    title_ru: title[1],
    title_en: title[2],
    body_uz: body[0],
    body_ru: body[1],
    body_en: body[2],
    image_uz: image,
    image_ru: image,
    image_en: image,
    is_public: true,
    created_at: `${date}T10:00:00+05:00`,
  };
}

const IMG = {
  survey: '/assets/images/surveying/photo_2025-12-09_16-51-58.jpg',
  surveyField: '/assets/images/surveying/photo_2025-12-09_16-51-17.jpg',
  drone: '/assets/images/surveying/photo_3_2025-12-09_16-50-21.jpg',
  mine: '/assets/images/surveying/photo_4_2025-12-09_16-50-21.jpg',
  office: '/assets/images/bg-about.webp',
  taxpay: '/assets/images/bg-taxpay.webp',
  app: '/assets/images/bg-app.webp',
  taxfree: '/assets/images/bg-taxfree.webp',
  mobile: '/assets/images/Carusel.png',
  airport: '/assets/images/img.jpg',
  ehf: '/assets/images/ehf/main1.jpg',
  ehfLogin: '/assets/images/ehf/main2.jpg',
  award: '/assets/images/photo_2025-05-04_17-36-16-nagrada.jpg',
  cabinet: '/assets/images/bg-cabinet.webp',
};

export const DEMO_NEWS: NewsItem[] = [
  item(
    1,
    '2026-11-27',
    IMG.ehf,
    [
      'Elektron hisobvaraq-faktura tizimida yangi imkoniyatlar ishga tushirildi',
      'В системе электронных счетов-фактур запущены новые возможности',
      'New features launched in the electronic invoice system',
    ],
    [
      'new.soliqservis.uz elektron hisobvaraq-faktura tizimida foydalanuvchilar uchun bir qator yangi imkoniyatlar joriy etildi. Endi hujjatlarni shablon asosida bir necha soniyada to‘ldirish, kontragentlar ro‘yxatini saqlash va hisobvaraqlar holatini real vaqtda kuzatish mumkin.\nTizimning yangilangan qidiruv bo‘limi hujjatlarni sana, summa va kontragent bo‘yicha tez saralash imkonini beradi. Shuningdek, mobil qurilmalardagi ko‘rinish ham qulaylashtirildi.\nSavollar bo‘yicha 1198 call-markaziga murojaat qilishingiz mumkin.',
      'В системе электронных счетов-фактур new.soliqservis.uz появился ряд новых возможностей. Теперь документы можно заполнять по шаблону за несколько секунд, сохранять список контрагентов и отслеживать статус счетов в реальном времени.\nОбновлённый поиск позволяет быстро сортировать документы по дате, сумме и контрагенту. Также улучшено отображение на мобильных устройствах.\nПо вопросам обращайтесь в call-центр 1198.',
      'A number of new features have been introduced in the new.soliqservis.uz electronic invoice system. Documents can now be filled in from templates within seconds, counterparties can be saved, and invoice status can be tracked in real time.\nThe updated search lets you sort documents by date, amount and counterparty. The mobile view has also been improved.\nFor questions, call the 1198 contact centre.',
    ],
  ),
  item(
    2,
    '2026-11-25',
    IMG.survey,
    [
      'Marksheyderlik xizmati zamonaviy o‘lchov uskunalari bilan jihozlandi',
      'Маркшейдерская служба оснащена современным измерительным оборудованием',
      'Surveying service equipped with modern measuring instruments',
    ],
    [
      '“Soliq-servis” AJ marksheyderlik xizmati yuqori aniqlikdagi elektron taxeometrlar va GNSS qabul qilgichlari bilan jihozlandi. Yangi uskunalar konlar va qurilish obyektlarida o‘lchov ishlarini tezroq hamda aniqroq bajarish imkonini beradi.\nMutaxassislarimiz yangi uskunalar bilan ishlash bo‘yicha amaliy o‘quv kursidan o‘tdi.',
      'Маркшейдерская служба АО «Soliq-servis» оснащена высокоточными электронными тахеометрами и GNSS-приёмниками. Новое оборудование позволяет быстрее и точнее выполнять измерения на месторождениях и строительных объектах.\nНаши специалисты прошли практический курс обучения работе с новым оборудованием.',
      'The surveying service of Soliq-servis JSC has been equipped with high-precision total stations and GNSS receivers. The new equipment makes measurements at deposits and construction sites faster and more accurate.\nOur specialists have completed hands-on training with the new instruments.',
    ],
  ),
  item(
    3,
    '2026-11-22',
    IMG.taxfree,
    [
      'Tax Free: chet ellik sayyohlar uchun QQS qaytarish yanada qulaylashdi',
      'Tax Free: возврат НДС для иностранных туристов стал ещё удобнее',
      'Tax Free: VAT refunds for foreign tourists made even easier',
    ],
    [
      'Tax Free tizimida chet ellik fuqarolar xarid cheklarini ro‘yxatdan o‘tkazish va QQSni qaytarib olish jarayoni soddalashtirildi. Endi ariza holatini onlayn kuzatish va qaytariladigan summani oldindan hisoblash mumkin.\nTax Free kalkulyatori saytimizning inglizcha bo‘limida mavjud.',
      'В системе Tax Free упрощён процесс регистрации чеков и возврата НДС для иностранных граждан. Теперь статус заявки можно отслеживать онлайн, а сумму возврата — рассчитать заранее.\nКалькулятор Tax Free доступен в англоязычном разделе сайта.',
      'Registering receipts and claiming VAT refunds has been simplified for foreign citizens in the Tax Free system. Application status can now be tracked online and the refund amount calculated in advance.\nThe Tax Free calculator is available in the English section of our website.',
    ],
  ),
  item(
    4,
    '2026-11-20',
    IMG.award,
    [
      '“Soliq” mobil ilovasi xalqaro tanlovda e’tirofga sazovor bo‘ldi',
      'Мобильное приложение «Soliq» отмечено на международном конкурсе',
      'The “Soliq” mobile app recognised at an international competition',
    ],
    [
      '“Soliq” mobil ilovasi foydalanuvchilar uchun qulaylik va raqamli xizmatlar sifati bo‘yicha xalqaro tanlovda sertifikat bilan taqdirlandi.\nIlova orqali soliq to‘lovlari, keshbek, shaxsiy kabinet va ko‘plab boshqa xizmatlardan bir joyda foydalanish mumkin.',
      'Мобильное приложение «Soliq» награждено сертификатом международного конкурса за удобство для пользователей и качество цифровых услуг.\nВ приложении в одном месте доступны налоговые платежи, кешбэк, личный кабинет и многие другие сервисы.',
      'The “Soliq” mobile app received a certificate at an international competition for user convenience and the quality of its digital services.\nTax payments, cashback, the personal account and many other services are available in one place in the app.',
    ],
  ),
  item(
    5,
    '2026-11-18',
    IMG.mobile,
    [
      'Mobil ilovada keshbek bo‘limi yangilandi',
      'В мобильном приложении обновлён раздел кешбэка',
      'Cashback section updated in the mobile app',
    ],
    [
      'Mobil ilovaning keshbek bo‘limida cheklarni skanerlash tezlashtirildi va to‘plangan mablag‘lar tarixi qulay grafik ko‘rinishida aks ettiriladi.\nIlovani yangilash uchun App Store yoki Google Play’dan foydalaning.',
      'В разделе кешбэка ускорено сканирование чеков, а история накоплений отображается в виде удобного графика.\nОбновите приложение через App Store или Google Play.',
      'Receipt scanning in the cashback section is now faster, and your accumulated cashback history is shown as a handy chart.\nUpdate the app via the App Store or Google Play.',
    ],
  ),
  item(
    6,
    '2026-11-15',
    IMG.office,
    [
      'Hududiy bo‘linmalarda “Ochiq eshiklar kuni” o‘tkaziladi',
      'В региональных подразделениях пройдёт «День открытых дверей»',
      '“Open Day” to be held at regional branches',
    ],
    [
      'Barcha viloyatlardagi hududiy bo‘linmalarimizda tadbirkorlar va fuqarolar uchun “Ochiq eshiklar kuni” tashkil etiladi. Tadbirda elektron xizmatlardan foydalanish bo‘yicha amaliy maslahatlar beriladi.\nHududingizdagi bo‘linma manzili va telefon raqamlarini “Hududiy bo‘linmalar” sahifasidan topishingiz mumkin.',
      'Во всех региональных подразделениях пройдёт «День открытых дверей» для предпринимателей и граждан. Специалисты дадут практические советы по использованию электронных услуг.\nАдрес и телефоны подразделения в вашем регионе — на странице «Региональные подразделения».',
      'An “Open Day” for entrepreneurs and citizens will be held at all our regional branches, with practical advice on using electronic services.\nFind the address and phone numbers of your local branch on the “Regional branches” page.',
    ],
  ),
  item(
    7,
    '2026-11-12',
    IMG.taxpay,
    [
      'Soliqlarni onlayn to‘lash bo‘yicha qisqa qo‘llanma',
      'Краткая инструкция по онлайн-оплате налогов',
      'A quick guide to paying taxes online',
    ],
    [
      'Soliqlarni bank kartasi orqali onlayn to‘lash uchun shaxsiy kabinetga kiring, “To‘lovlar” bo‘limidan soliq turini tanlang va summani tasdiqlang. To‘lov holati darhol kabinetda aks etadi.\nBatafsil video qo‘llanmani “Video galereya” sahifasida ko‘rishingiz mumkin.',
      'Чтобы оплатить налоги банковской картой онлайн, войдите в личный кабинет, выберите вид налога в разделе «Платежи» и подтвердите сумму. Статус платежа сразу отобразится в кабинете.\nПодробная видеоинструкция — на странице «Видеогалерея».',
      'To pay taxes online by bank card, sign in to your personal account, choose the tax type under “Payments” and confirm the amount. The payment status appears in your account immediately.\nA detailed video guide is available on the “Video gallery” page.',
    ],
  ),
  item(
    8,
    '2026-11-08',
    IMG.drone,
    [
      'Dron yordamida aerofotosuratga olish xizmati yo‘lga qo‘yildi',
      'Запущена услуга аэрофотосъёмки с помощью дронов',
      'Drone aerial photography service launched',
    ],
    [
      'Marksheyderlik xizmati doirasida dronlar yordamida hududlarni aerofotosuratga olish va 3D modellar tayyorlash xizmati ishga tushirildi. Bu katta maydonlarni qisqa vaqtda o‘lchash imkonini beradi.\nXizmatga buyurtma berish uchun “Mahsulotlar va xizmatlar” sahifasiga murojaat qiling.',
      'В рамках маркшейдерской службы запущена услуга аэрофотосъёмки территорий с помощью дронов и подготовки 3D-моделей. Это позволяет измерять большие площади за короткое время.\nЗаказать услугу можно на странице «Продукты и услуги».',
      'As part of the surveying service, drone aerial photography and 3D modelling of sites has been launched, allowing large areas to be measured in a short time.\nOrder the service on the “Products and services” page.',
    ],
  ),
  item(
    9,
    '2026-11-04',
    IMG.airport,
    [
      'Aeroportlarda Tax Free maslahat punktlari ish boshladi',
      'В аэропортах начали работу консультационные пункты Tax Free',
      'Tax Free help desks open at airports',
    ],
    [
      'Xalqaro aeroportlarda chet ellik sayyohlarga QQSni qaytarish bo‘yicha maslahat beruvchi punktlar faoliyat boshladi. Mutaxassislar ingliz va rus tillarida yordam ko‘rsatadi.',
      'В международных аэропортах открылись пункты, где иностранных туристов консультируют по возврату НДС. Специалисты помогают на английском и русском языках.',
      'Help desks advising foreign tourists on VAT refunds have opened at international airports. Staff assist in English and Russian.',
    ],
  ),
  item(
    10,
    '2026-10-30',
    IMG.cabinet,
    [
      'Shaxsiy kabinetga kirish yanada xavfsiz bo‘ldi',
      'Вход в личный кабинет стал ещё безопаснее',
      'Signing in to your personal account is now more secure',
    ],
    [
      'Shaxsiy kabinetga kirishda ikki bosqichli tasdiqlash imkoniyati qo‘shildi. Uni kabinet sozlamalarida yoqish tavsiya etiladi.\nHech qachon parolingiz va SMS kodlarni uchinchi shaxslarga bermang.',
      'Для входа в личный кабинет добавлена двухэтапная проверка. Рекомендуем включить её в настройках кабинета.\nНикогда не сообщайте пароль и SMS-коды третьим лицам.',
      'Two-step verification has been added for signing in to the personal account. We recommend enabling it in your account settings.\nNever share your password or SMS codes with anyone.',
    ],
  ),
  item(
    11,
    '2026-10-26',
    IMG.mine,
    [
      'Konlarda hajmni hisoblash bo‘yicha seminar bo‘lib o‘tdi',
      'Прошёл семинар по расчёту объёмов на месторождениях',
      'Seminar held on volume calculation at mining sites',
    ],
    [
      'Marksheyderlik xizmati mutaxassislari kon korxonalari vakillari uchun qazib olingan hajmni hisoblash va hisobot tayyorlash bo‘yicha amaliy seminar o‘tkazdi.',
      'Специалисты маркшейдерской службы провели практический семинар для представителей горных предприятий по расчёту объёмов добычи и подготовке отчётности.',
      'Surveying specialists held a practical seminar for mining companies on calculating extracted volumes and preparing reports.',
    ],
  ),
  item(
    12,
    '2026-10-21',
    IMG.ehfLogin,
    [
      'EHF tizimiga kirish sahifasi yangilandi',
      'Обновлена страница входа в систему ЭСФ',
      'E-invoice system sign-in page updated',
    ],
    [
      'Elektron hisobvaraq-faktura tizimiga kirish sahifasi yangi dizaynga o‘tkazildi: ERI kaliti, login yoki mobil ilova orqali kirish usullari bir joyga jamlandi.',
      'Страница входа в систему электронных счетов-фактур получила новый дизайн: вход по ключу ЭЦП, логину или через мобильное приложение собран в одном месте.',
      'The e-invoice sign-in page has a new design: signing in with a digital signature key, login or the mobile app is now in one place.',
    ],
  ),
  item(
    13,
    '2026-10-15',
    IMG.app,
    [
      'Call-markaz 1198: eng ko‘p beriladigan savollar',
      'Call-центр 1198: самые частые вопросы',
      '1198 contact centre: frequently asked questions',
    ],
    [
      'Call-markazimizga eng ko‘p shaxsiy kabinetga kirish, keshbek va elektron hisobvaraq-faktura bo‘yicha savollar bilan murojaat qilinmoqda. Ushbu mavzulardagi qo‘llanmalar saytimizda jamlangan.',
      'Чаще всего в call-центр обращаются по вопросам входа в личный кабинет, кешбэка и электронных счетов-фактур. Инструкции по этим темам собраны на нашем сайте.',
      'Most calls to our contact centre concern signing in to the personal account, cashback and e-invoices. Guides on these topics are collected on our website.',
    ],
  ),
  item(
    14,
    '2026-10-09',
    IMG.surveyField,
    [
      'Yosh mutaxassislar uchun amaliyot dasturi boshlandi',
      'Стартовала программа стажировки для молодых специалистов',
      'Internship programme for young specialists begins',
    ],
    [
      '“Soliq-servis” AJda oliy o‘quv yurtlari bitiruvchilari uchun amaliyot dasturi boshlandi. Ishtirokchilar marksheyderlik, dasturlash va mijozlarga xizmat ko‘rsatish yo‘nalishlarida tajriba orttiradi.\nKeyingi qabul haqida “E’lonlar” sahifasida xabar beriladi.',
      'В АО «Soliq-servis» стартовала программа стажировки для выпускников вузов. Участники получат опыт в маркшейдерии, программировании и обслуживании клиентов.\nО следующем наборе сообщим на странице «Объявления».',
      'Soliq-servis JSC has launched an internship programme for university graduates, offering experience in surveying, software development and customer service.\nThe next intake will be announced on the “Announcements” page.',
    ],
  ),
];
