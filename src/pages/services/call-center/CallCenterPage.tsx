import { Collapse } from 'antd';
import {
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  Globe,
  List,
  Percent,
  Phone,
  QrCode,
  Settings,
  Shield,
  Smartphone,
  Users,
  Volume2,
  Wifi,
  type LucideIcon,
} from 'lucide-react';
import { useLanguageStore } from '@/stores/language.store';
import { CALL_CENTER_FILES, CALL_CENTER_INFO, IVR_GREETING, IVR_LANGUAGE_OPTIONS, IVR_MENU, type CallMenuItem } from '@/data/call-center';
import { Girih } from '@/components/ui/Ornament';

const MENU_ICONS: Record<CallMenuItem['icon'], LucideIcon> = {
  briefcase: Briefcase,
  book: BookOpen,
  mobile: Smartphone,
  cog: Settings,
  shield: Shield,
  qrcode: QrCode,
  percent: Percent,
};

/** Sahifa faqat uz/ru matnlariga ega — boshqa tillarda o'zbekcha ko'rsatiladi */
const UI = {
  shortNumber: { uz: 'Qisqa raqam', ru: 'Короткий номер' },
  tel: { uz: 'Tel', ru: 'Тел' },
  hours: { uz: 'Ish vaqti', ru: 'Время работы' },
  staffTitle: { uz: 'Call markaz tarkibi', ru: 'Состав call-центра' },
  head: { uz: 'Bo‘lim boshlig‘i', ru: 'Начальник отдела' },
  deputy: { uz: 'Bo‘lim boshlig‘i o‘rinbosari', ru: 'Заместитель начальника отдела' },
  specialists: { uz: 'ta bosh mutaxassis', ru: 'главных специалистов' },
  ivrTitle: { uz: 'IVR tizimi ishlash tartibi', ru: 'Порядок работы системы IVR' },
  greeting: { uz: 'Salomlashuv', ru: 'Приветствие' },
  languages: { uz: 'Muloqot tillari', ru: 'Языки общения' },
  menu: { uz: 'Menyu', ru: 'Меню' },
  menuTitle: { uz: 'IVR menyu batafsil', ru: 'Подробное меню IVR' },
} as const;

export default function CallCenterPage() {
  const appLang = useLanguageStore((s) => s.lang);
  const lang = appLang === 'ru' ? 'ru' : 'uz';
  const info = CALL_CENTER_INFO;

  const staffText =
    lang === 'uz'
      ? `Call-markaz “${info.company}” tarkibidagi bo‘lim jami ${info.staff.total} ta shtat ajratilgan:`
      : `В составе call-центра “${info.company}” выделено ${info.staff.total} штатных единиц:`;

  return (
    <>
      {/* ── Banner ── */}
      <section className="container-page mt-8">
        <div className="relative grid overflow-hidden rounded-xl bg-brand-950 text-white lg:grid-cols-[1.2fr_1fr]">
          <Girih className="text-white/[0.07]" fade="left" />
          <div aria-hidden className="absolute top-0 bottom-0 left-0 z-20 w-1 bg-tilla-400" />
          <div className="relative z-10 p-8 md:p-12">
            <h1 className="mb-3 flex items-center gap-3 text-3xl font-semibold md:text-[2.75rem]">
              <Phone className="size-8 text-tilla-300" />
              {info.title[lang]}
            </h1>
            <p className="mb-8 text-lg text-white/85">{info.description[lang]}</p>
            <div className="mb-6 flex flex-wrap gap-3">
              <a href={`tel:${info.shortNumber}`} className="inline-flex items-center gap-2 rounded-lg bg-tilla-300 px-5 py-3 font-semibold text-brand-950 transition hover:bg-tilla-200">
                <Phone className="size-4" />
                {UI.shortNumber[lang]}: <b className="text-lg">{info.shortNumber}</b>
              </a>
              <a
                href={`tel:+998${info.phone.replace(/\D/g, '')}`}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 font-semibold transition hover:border-tilla-300 hover:text-tilla-200"
              >
                <Phone className="size-4" />
                {UI.tel[lang]}: {info.phone}
              </a>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-sm font-medium text-white/80 [&>svg]:text-tilla-300">
              <Clock className="size-4" />
              {UI.hours[lang]}: {info.workingHours}
            </span>
          </div>
          <img
            src="https://cdn.pixabay.com/photo/2024/06/20/13/45/call-center-8842203_1280.jpg"
            alt=""
            className="relative h-64 w-full object-cover lg:h-full lg:[mask-image:linear-gradient(90deg,transparent,#000_30%)]"
          />
        </div>
      </section>

      <section className="container-page mt-8 grid gap-6 lg:grid-cols-3">
        {/* Tarkib */}
        <div className="card p-6">
          <CardTitle Icon={Users} text={UI.staffTitle[lang]} />
          <p className="mb-4 text-ink/85">{staffText}</p>
          <ul className="mb-6 space-y-2.5">
            {[UI.head[lang], UI.deputy[lang], `${info.staff.specialists} ${UI.specialists[lang]}`].map((item) => (
              <li key={item} className="flex items-center gap-2.5 font-medium">
                <CheckCircle2 className="size-5 text-brand-600" />
                {item}
              </li>
            ))}
          </ul>
          <a
            href={CALL_CENTER_FILES.stats[lang]}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl bg-firuza-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-firuza-700"
          >
            <FileSpreadsheet className="size-5 shrink-0" />
            {CALL_CENTER_FILES.statsLabel[lang]}
          </a>
        </div>

        {/* IVR tartibi */}
        <div className="card p-6">
          <CardTitle Icon={Wifi} text={UI.ivrTitle[lang]} />
          <ol className="relative space-y-6 border-l-2 border-line pl-6">
            <TimelineItem Icon={Volume2} color="bg-brand-600" title={UI.greeting[lang]}>
              {IVR_GREETING[lang]}
            </TimelineItem>
            <TimelineItem Icon={Globe} color="bg-firuza-500" title={UI.languages[lang]}>
              {IVR_LANGUAGE_OPTIONS.map((l) => (
                <div key={l.key}>
                  {l.key} – {l.label[lang]}
                </div>
              ))}
            </TimelineItem>
            <TimelineItem Icon={List} color="bg-brand-600" title={UI.menu[lang]}>
              {IVR_MENU.map((m) => (
                <div key={m.key}>{m.title[lang]}</div>
              ))}
            </TimelineItem>
          </ol>
        </div>

        {/* Menyu batafsil */}
        <div className="card p-6">
          <CardTitle Icon={List} text={UI.menuTitle[lang]} />
          <Collapse
            accordion
            ghost
            items={IVR_MENU.map((m) => {
              const Icon = MENU_ICONS[m.icon];
              return {
                key: m.key,
                label: (
                  <span className="flex items-center gap-2.5 font-semibold">
                    <Icon className="size-4 text-brand-600" />
                    {m.title[lang]}
                  </span>
                ),
                children: <p className="text-muted">{m.description[lang]}</p>,
              };
            })}
          />
        </div>
      </section>

      {/* Infografika */}
      <section className="container-page mt-8">
        <div className="card overflow-hidden">
          <iframe title="Infografika" src={`${CALL_CENTER_FILES.infographic}#view=FitH`} className="h-[85vh] w-full border-0" />
        </div>
      </section>
    </>
  );
}

function CardTitle({ Icon, text }: { Icon: LucideIcon; text: string }) {
  return (
    <h2 className="mb-5 flex items-center gap-2.5 text-lg font-semibold">
      <span className="grid size-9 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
        <Icon className="size-5" />
      </span>
      {text}
    </h2>
  );
}

function TimelineItem({ Icon, color, title, children }: { Icon: LucideIcon; color: string; title: string; children: React.ReactNode }) {
  return (
    <li className="relative">
      <span className={`absolute top-0 -left-[39px] grid size-8 place-items-center rounded-full text-white ring-4 ring-surface ${color}`}>
        <Icon className="size-4" />
      </span>
      <p className="mb-1 font-bold">{title}</p>
      <div className="space-y-0.5 text-sm text-muted">{children}</div>
    </li>
  );
}
