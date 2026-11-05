import { Link } from 'react-router';
import { Mail, Settings } from 'lucide-react';
import { SubPage } from '@/components/landing/SubPage';
import { Reveal } from '@/components/ui/Reveal';
import { SURVEYING_SERVICES } from '@/data/surveying';
import { SURVEYING_ICONS } from './surveying-icons';

export function ApplyButton() {
  return (
    <Link
      to="/services/surveying/services-apply"
      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-2.5 font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:brightness-110"
    >
      <Settings className="size-4 animate-spin [animation-duration:4s]" />
      Xizmatlardan foydalanish
    </Link>
  );
}

export default function SurveyingServicesPage() {
  return (
    <SubPage
      backTo="/services/surveying"
      prefix="Bizning"
      accent="xizmatlar"
      subtitle="Loyihangiz ehtiyojlariga moslashtirilgan kompleks o‘lchash yechimlari"
      actions={<ApplyButton />}
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SURVEYING_SERVICES.map((item, i) => {
          const Icon = SURVEYING_ICONS[item.icon];
          return (
            <Reveal key={item.id} delay={Math.min(i, 8) * 40} className="card card-hover flex flex-col p-6">
              <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-500/10">
                <Icon className="size-6" />
              </span>
              <h3 className="mb-2 leading-snug font-bold">{item.title}</h3>
              <p className="mb-5 flex-1 text-sm text-muted">{item.description}</p>
              <Link
                to={`/services/surveying/services-apply/${item.id}`}
                className="inline-flex w-fit items-center gap-2 rounded-xl border border-line px-4 py-2 text-sm font-semibold transition hover:border-amber-400 hover:text-amber-700"
              >
                <Mail className="size-4" />
                Xizmatdan foydalanish
              </Link>
            </Reveal>
          );
        })}
      </div>
    </SubPage>
  );
}
