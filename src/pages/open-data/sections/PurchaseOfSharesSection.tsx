import { Info } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

const CONDITIONS: { num: number; text: string; sub?: { letter: string; text: string }[] }[] = [
  { num: 1, text: 'Aksiyadorlar umumiy yig‘ilishining jamiyatning ustav kapitalini ularning umumiy sonini qisqartirish yo‘li bilan kamaytirish to‘g‘risidagi qarori;' },
  { num: 2, text: 'Jamiyat kuzatuv Kengashining aksiyalarni keyinchalik qayta sotish to‘g‘risidagi tegishli qarori;' },
  {
    num: 3,
    text: 'Aksiyadorlarning umumiy yig‘ilishi qaror qabul qilganda, agar ular uzrli sabablarga ko‘ra ovoz berishga qarshi ovoz bergan yoki qatnashmagan bo‘lsa, quyidagi talablar qo‘yiladi:',
    sub: [
      { letter: 'a', text: 'Jamiyatni qayta tashkil etish;' },
      { letter: 'b', text: 'Joylashtirilgan aksiyalarni birlashtirish;' },
      {
        letter: 'c',
        text: '“Aksiyadorlik jamiyatlari va aksiyadorlarning huquqlarini himoya qilish to‘g‘risidagi” O‘zbekiston Respublikasi Qonunining 84-moddasi ikkinchi va uchinchi bandlariga muvofiq jamiyat tomonidan mol-mulkni sotib olish yoki begonalashtirish to‘g‘risida yirik bitim tuzish;',
      },
      { letter: 'd', text: 'Jamiyat aksiyadorlarining huquqlarini cheklaydigan yangi tahrirdagi Ustavga o‘zgartirish va qo‘shimchalar kiritish yoki ustavni tasdiqlash.' },
    ],
  },
];

export default function PurchaseOfSharesSection() {
  return (
    <>
      <SectionHeading title="“Soliq-servis” AJ tomonidan o‘z aksiyalarining sotib olinishi to‘g‘risidagi ma’lumotlar" />
      <div className="card space-y-5 p-6 leading-relaxed">
        <p>
          “Soliq-servis” AJ tomonidan o‘z aksiyalarini sotib olish quyidagi hollarda amalga oshiriladi, aksiyalar O‘zbekiston Respublikasi
          qonunchiligiga va jamiyat ustaviga muvofiq joylashtiriladi:
        </p>
        <ol className="space-y-4">
          {CONDITIONS.map((c) => (
            <li key={c.num} className="flex gap-3">
              <span className="w-8 shrink-0 font-display text-2xl leading-none text-tilla-500 tabular-nums">{String(c.num).padStart(2, '0')}</span>
              <div className="flex-1">
                <p>{c.text}</p>
                {c.sub && (
                  <ul className="mt-3 space-y-2 border-l border-tilla-300 pl-4 dark:border-tilla-500/40">
                    {c.sub.map((s) => (
                      <li key={s.letter} className="text-ink/85">
                        <b>{s.letter})</b> {s.text}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
        <p>“Soliq-servis” AJning o‘z aksiyalarini sotib olishi mustaqil yoki qimmatli qog‘ozlar bozori ishtirokchilari (brokerlar) orqali amalga oshiriladi.</p>
        <p className="flex gap-3 rounded-lg border-l-[3px] border-tilla-400 bg-tilla-50 p-4 font-semibold text-tilla-900 dark:bg-tilla-500/10 dark:text-tilla-100">
          <Info className="size-5 shrink-0 text-tilla-600 dark:text-tilla-300" />
          Hozirgi vaqtda jamiyat joylashtirilgan aksiyalarni sotib olmaydi (qaytarmaydi).
        </p>
      </div>
    </>
  );
}
