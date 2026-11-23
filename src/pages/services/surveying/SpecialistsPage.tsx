import { useState } from 'react';
import { Button, Modal, Tag } from 'antd';
import { Briefcase, GraduationCap, Info, MapPin, Phone } from 'lucide-react';
import { SubPage } from '@/components/landing/SubPage';
import { Reveal } from '@/components/ui/Reveal';
import { SURVEYING_SPECIALISTS, type SurveyingSpecialist } from '@/data/surveying';
import { ApplyButton } from './SurveyingServicesPage';
import { useTranslation } from 'react-i18next';

/** Ichki raqamga markaziy raqam orqali: "," — ulangandan keyin pauza, so'ng ichki raqam */
const dialHref = (s: SurveyingSpecialist) => `tel:${s.centrall_phone.replace(/\s+/g, '')},${s.phone}`;

export default function SpecialistsPage() {
  const { t } = useTranslation();
  const [selected, setSelected] = useState<SurveyingSpecialist | null>(null);

  return (
    <SubPage
      backTo="/services/surveying"
      prefix="Mutaxassis"
      accent="Professionallar"
      subtitle="Kon operatsiyalarida keng tajribaga ega yuqori malakali mutaxassislar"
      actions={<ApplyButton />}
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {SURVEYING_SPECIALISTS.map((item, i) => (
          <Reveal key={item.fullName} delay={Math.min(i, 8) * 40}>
            <button type="button" onClick={() => setSelected(item)} className="card card-hover group flex h-full w-full flex-col overflow-hidden text-left">
              <div className="aspect-[4/5] overflow-hidden bg-surface-2">
                <img src={item.image} alt={item.fullName} loading="lazy" className="size-full object-cover object-top transition duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="leading-snug font-bold">{item.fullName}</h3>
                <p className="mb-3 text-sm text-muted">{item.position}</p>
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {item.regions.map((r) => (
                    <Tag key={r} className="!m-0 !rounded-full">
                      {r}
                    </Tag>
                  ))}
                </div>
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-sm font-semibold text-tilla-600">{item.experience}</span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                    <Info className="size-4" />
                    Batafsil
                  </span>
                </div>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <Modal open={!!selected} onCancel={() => setSelected(null)} footer={null} title={t('UI.SPECIALIST_ABOUT')} width={520} centered>
        {selected && (
          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-4">
              <img src={selected.image} alt={selected.fullName} className="size-20 rounded-xl object-cover object-top" />
              <div>
                <p className="text-lg leading-snug font-bold">{selected.fullName}</p>
                <p className="text-sm text-muted">{selected.position}</p>
              </div>
            </div>
            <InfoRow Icon={GraduationCap} label={t('UI.EDUCATION')} text={selected.education} />
            <InfoRow Icon={Briefcase} label={t('UI.EXPERIENCE')} text={selected.workExperience} />
            <InfoRow Icon={MapPin} label={t('UI.REGIONS')} text={selected.regions.join(', ')} />
            <a href={dialHref(selected)}>
              <Button type="primary" size="large" block icon={<Phone className="size-4" />}>
                {selected.centrall_phone} ({selected.phone})
              </Button>
            </a>
          </div>
        )}
      </Modal>
    </SubPage>
  );
}

function InfoRow({ Icon, label, text }: { Icon: typeof Info; label: string; text: string }) {
  return (
    <div className="flex gap-3 border-t border-line pt-4 text-sm">
      <Icon className="mt-0.5 size-5 shrink-0 text-brand-600" />
      <p>
        <strong>{label}:</strong> {text}
      </p>
    </div>
  );
}
