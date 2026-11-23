import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Modal } from "antd";
import { BadgeCheck, MapPin, Phone, X } from "lucide-react";
import { Eyebrow, Girih } from "@/components/ui/Ornament";
import { Portrait } from "./Portrait";

export interface BioPerson {
  /** Tarjima kaliti: `{key}.PROFILE.*`, `{key}.BIO.T{n}.Y/T` */
  key: string;
  image?: string;
  timelineCount: number;
}

interface Entry {
  period: string;
  text: string;
  /** "h/v" — hozirgi vaqtgacha */
  current: boolean;
}

/** "2006-2007 yy." → 2006; topilmasa null */
const firstYear = (period: string) => {
  const m = /(19|20)\d{2}/.exec(period);
  return m ? Number(m[0]) : null;
};

/** "2006-2007 yy." / "2025-y. – h/v" → toza ko'rinish: "2006 – 2007", "2025 – hozir" */
function formatPeriod(period: string, nowLabel: string) {
  const years = period.match(/(19|20)\d{2}/g) ?? [];
  const current = /h\/v/i.test(period);
  if (!years.length) return period;
  const [from, to] = [years[0], current ? nowLabel : years[1]];
  return to && to !== from ? `${from} – ${to}` : from!;
}

/**
 * Tarjimai hol oynasi.
 * Chapda: portret, ism, lavozim, tajriba raqamlari, kontaktlar (lojuvard panel, girih naqsh).
 * O'ngda: mehnat faoliyati — eng yangisidan boshlab, hozirgi lavozim alohida ajratilgan.
 */
export function BioModal({
  person,
  onClose,
}: {
  person: BioPerson | null;
  onClose: () => void;
}) {
  const { t } = useTranslation();

  const entries = useMemo<Entry[]>(() => {
    if (!person) return [];
    return Array.from({ length: person.timelineCount }, (_, i) => {
      const period = t(`${person.key}.BIO.T${i + 1}.Y`);
      return {
        period,
        text: t(`${person.key}.BIO.T${i + 1}.T`),
        current: /h\/v/i.test(period),
      };
    }).reverse();
  }, [person, t]);

  const current = entries.find((e) => e.current);
  const past = entries.filter((e) => e !== current);
  const start = entries.length
    ? firstYear(entries[entries.length - 1]!.period)
    : null;
  const yearsOfWork = start ? new Date().getFullYear() - start : null;

  return (
    <Modal
      open={!!person}
      onCancel={onClose}
      footer={null}
      closable={false}
      width={1250}
      centered
      destroyOnHidden
      styles={{
        container: { padding: 0, overflow: "hidden" },
        body: { padding: 0 },
      }}
    >
      {person && (
        <div className="relative grid md:grid-cols-[330px_minmax(0,1fr)]">
          {/* Yopish: butun oynaning burchagida — mobilda lojuvard panel ustida, desktop'da oq qism ustida */}
          <button
            type="button"
            onClick={onClose}
            aria-label={t("UI.CLOSE")}
            className="absolute top-4 right-4 z-10 grid size-10 place-items-center rounded-lg border border-white/20 bg-white/10 text-white backdrop-blur transition hover:border-tilla-300 md:border-line md:bg-surface md:text-muted md:hover:border-tilla-400 md:hover:text-ink"
          >
            <X className="size-5" />
          </button>

          {/* ── Chap panel ── */}
          {/* Desktop: har ustun o'z ichida scroll qilinadi (balandligi ekrandan oshmaydi); mobil: butun oyna scroll qilinadi */}
          <aside className="relative overflow-hidden bg-brand-950 p-7 text-white md:max-h-[86vh] md:overflow-y-auto md:p-8">
            <Girih
              className="text-white/[0.06]"
              fade="bottom"
              size={72}
              glow={0.4}
            />
            <div
              aria-hidden
              className="absolute top-0 right-0 bottom-0 hidden w-[3px] bg-gradient-to-b from-tilla-300 via-tilla-400 to-transparent md:block"
            />

            <div className="relative flex gap-5 pr-10 md:block md:pr-0">
              <Portrait
                src={person.image}
                name={t(`${person.key}.PROFILE.NAME`)}
                className="aspect-[4/5] w-28 shrink-0 md:mb-6 md:w-full md:max-w-[220px]"
              />
              <div>
                <Eyebrow tone="light" className="mb-3">
                  {t(`${person.key}.PROFILE.BIO`)}
                </Eyebrow>
                <h2 className="text-[1.6rem] leading-tight font-semibold">
                  {t(`${person.key}.PROFILE.NAME`)}
                </h2>
                <p className="mt-2 text-tilla-200">
                  {t(`${person.key}.PROFILE.POSITION`)}
                </p>
              </div>
            </div>

            <dl className="relative mt-7 grid grid-cols-2 divide-x divide-white/10 rounded-xl border border-white/12 bg-white/[0.04]">
              {yearsOfWork !== null && (
                <div className="px-4 py-4 text-center">
                  <dd className="font-display text-3xl font-semibold text-tilla-200 tabular-nums">
                    {yearsOfWork}
                  </dd>
                  <dt className="mt-1 text-xs text-white/60">
                    {t("OPEN_DATA.BIO_YEARS")}
                  </dt>
                </div>
              )}
              <div className="px-4 py-4 text-center">
                <dd className="font-display text-3xl font-semibold text-tilla-200 tabular-nums">
                  {entries.length}
                </dd>
                <dt className="mt-1 text-xs text-white/60">
                  {t("OPEN_DATA.BIO_POSITIONS")}
                </dt>
              </div>
            </dl>

            <div className="relative mt-6 space-y-2.5 text-sm text-white/75">
              {t(`${person.key}.PROFILE.PHONE`) && (
                <p className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 size-4 shrink-0 text-tilla-300" />
                  {t(`${person.key}.PROFILE.PHONE`)}
                </p>
              )}
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-tilla-300" />
                {t(`${person.key}.PROFILE.ADDRESS`)}
              </p>
            </div>
          </aside>

          {/* ── O'ng: mehnat faoliyati ── */}
          <section className="relative bg-surface p-6 md:max-h-[86vh] md:overflow-y-auto md:overscroll-contain md:p-9">
            <Eyebrow className="mb-6">{t("OPEN_DATA.BIO_CAREER")}</Eyebrow>

            {current && (
              <div className="relative mb-8 overflow-hidden rounded-xl border border-tilla-300 bg-tilla-50 p-5 dark:border-tilla-500/40 dark:bg-tilla-500/10">
                <Girih
                  className="text-tilla-500/[0.14] dark:text-white/[0.04]"
                  fade="left"
                  size={56}
                  glow={0}
                />
                <p className="relative mb-2 flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-tilla-700 uppercase dark:text-tilla-300">
                  <BadgeCheck className="size-4" />
                  {t("OPEN_DATA.BIO_CURRENT")} ·{" "}
                  {formatPeriod(current.period, t("OPEN_DATA.BIO_NOW"))}
                </p>
                <p className="relative font-display text-lg leading-snug font-semibold">
                  {current.text}
                </p>
              </div>
            )}

            <ol>
              {past.map((entry, i) => (
                <li
                  key={`${entry.period}-${i}`}
                  className="grid grid-cols-[92px_20px_minmax(0,1fr)] gap-x-3 sm:grid-cols-[120px_20px_minmax(0,1fr)]"
                >
                  <span className="pt-0.5 text-right font-display text-sm font-semibold text-tilla-700 tabular-nums dark:text-tilla-300">
                    {formatPeriod(entry.period, t("OPEN_DATA.BIO_NOW"))}
                  </span>
                  {/* chiziq + romb */}
                  <span aria-hidden className="relative flex justify-center">
                    <span
                      className={`absolute top-0 w-px bg-line ${i === past.length - 1 ? "h-3" : "bottom-0"}`}
                    />
                    <span className="relative mt-1.5 size-2.5 rotate-45 bg-tilla-400 ring-4 ring-surface" />
                  </span>
                  <p className="pb-6 leading-relaxed text-ink/85">
                    {entry.text}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      )}
    </Modal>
  );
}
