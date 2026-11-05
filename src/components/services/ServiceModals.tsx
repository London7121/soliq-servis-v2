import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { App, Button, Input, Modal } from 'antd';
import { AlertCircle, Building2, ExternalLink, Phone, Send } from 'lucide-react';
import { useCreateLead, useTrackServiceEvent } from '@/queries/services.queries';
import type { ServiceItem } from '@/api/services.api';

/** Modallar uchun xizmatning kerakli maydonlari */
export interface ServiceSummary {
  id: number;
  title: string;
  phone: string;
  ipPhone?: string;
  procurementUrl?: string;
}

export function toServiceSummary(item: ServiceItem, title: string): ServiceSummary {
  return {
    id: item.id,
    title,
    phone: item.contact_phone,
    ipPhone: item.ip_phone,
    procurementUrl: item.procurement_url,
  };
}

/**
 * Xizmat sahifalaridagi umumiy amallar: buyurtma oynasi, davlat xaridlari oynasi va
 * statistika hodisalari (detail / call_click / procurement_click).
 */
export function useServiceActions() {
  const track = useTrackServiceEvent();
  const [orderFor, setOrderFor] = useState<ServiceSummary | null>(null);
  const [procurementFor, setProcurementFor] = useState<ServiceSummary | null>(null);

  return {
    trackDetail: (id: number) => track.mutate({ event_type: 'detail', service_id: id }),
    openOrder: setOrderFor,
    openProcurement: (service: ServiceSummary) => {
      setProcurementFor(service);
      track.mutate({ event_type: 'procurement_click', service_id: service.id });
    },
    modals: (
      <>
        <OrderModal
          service={orderFor}
          onClose={() => setOrderFor(null)}
          onCall={(service) => {
            track.mutate({ event_type: 'call_click', service_id: service.id });
            window.location.href = `tel:${service.phone.replace(/\s|-/g, '')}`;
          }}
        />
        <ProcurementModal service={procurementFor} onClose={() => setProcurementFor(null)} />
      </>
    ),
  };
}

/** "Buyurtma berish": operatorga qo'ng'iroq yoki qayta aloqa uchun raqam qoldirish */
function OrderModal({
  service,
  onClose,
  onCall,
}: {
  service: ServiceSummary | null;
  onClose: () => void;
  onCall: (service: ServiceSummary) => void;
}) {
  const { t } = useTranslation();
  const { notification } = App.useApp();
  const createLead = useCreateLead();
  const [digits, setDigits] = useState('');
  const [touched, setTouched] = useState(false);
  const invalid = touched && digits.length !== 9;

  const close = () => {
    setDigits('');
    setTouched(false);
    onClose();
  };

  const submit = () => {
    setTouched(true);
    if (!service || digits.length !== 9 || createLead.isPending) return;
    createLead.mutate(
      { phone_number: `+998${digits}`, service_id: service.id },
      {
        onSuccess: () => {
          close();
          notification.success({
            title: t('PRODUCT_SERVICES.LEAD.SUCCESS_SUMMARY'),
            description: t('PRODUCT_SERVICES.LEAD.SUCCESS_DETAIL'),
          });
        },
        onError: () =>
          notification.error({
            title: t('PRODUCT_SERVICES.LEAD.ERROR_SUMMARY'),
            description: t('PRODUCT_SERVICES.LEAD.ERROR_DETAIL'),
          }),
      },
    );
  };

  /** "901234567" → "90 123 45 67" */
  const display = [digits.slice(0, 2), digits.slice(2, 5), digits.slice(5, 7), digits.slice(7, 9)].filter(Boolean).join(' ');

  return (
    <Modal open={!!service} onCancel={close} footer={null} title={t('ORDER_MODAL.HEADER')} width={540} centered destroyOnHidden>
      {service && (
        <div className="space-y-4 pt-2">
          <div className="rounded-2xl border-2 border-brand-200 bg-brand-50/50 p-5 dark:border-brand-800 dark:bg-brand-500/5">
            <div className="mb-2 flex items-center gap-3">
              <span className="grid size-7 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white">1</span>
              <b>{t('ORDER_MODAL.OPERATOR.TITLE')}</b>
            </div>
            <p className="mb-4 text-sm text-muted">{t('ORDER_MODAL.OPERATOR.DESCRIPTION')}</p>
            <div className="mb-4 space-y-1.5">
              {[service.phone, service.ipPhone].filter(Boolean).map((phone) => (
                <p key={phone} className="flex items-center gap-2 font-display text-xl font-extrabold">
                  <Phone className="size-5 text-brand-600" />
                  {phone}
                </p>
              ))}
            </div>
            <Button type="primary" className="!bg-emerald-600 hover:!bg-emerald-700" icon={<Phone className="size-4" />} onClick={() => onCall(service)}>
              {t('ORDER_MODAL.OPERATOR.CALL')}
            </Button>
          </div>

          <div className="rounded-2xl border border-line p-5">
            <div className="mb-2 flex items-center gap-3">
              <span className="grid size-7 place-items-center rounded-full bg-surface-2 text-sm font-bold">2</span>
              <b>{t('ORDER_MODAL.CALLBACK.TITLE')}</b>
            </div>
            <p className="mb-4 text-sm text-muted">{t('ORDER_MODAL.CALLBACK.DESCRIPTION')}</p>
            <div className="flex gap-2">
              <Input
                addonBefore="+998"
                inputMode="numeric"
                autoComplete="tel"
                status={invalid ? 'error' : undefined}
                placeholder={t('ORDER_MODAL.CALLBACK.PLACEHOLDER')}
                value={display}
                onChange={(e) => setDigits(e.target.value.replace(/\D/g, '').slice(0, 9))}
                onBlur={() => setTouched(true)}
                onPressEnter={submit}
              />
              <Button type="primary" icon={<Send className="size-4" />} loading={createLead.isPending} onClick={submit}>
                {t('ORDER_MODAL.CALLBACK.SEND')}
              </Button>
            </div>
            {invalid && (
              <p className="mt-2 flex items-center gap-1.5 text-sm text-red-500">
                <AlertCircle className="size-4" />
                {t('ORDER_MODAL.CALLBACK.INVALID_PHONE')}
              </p>
            )}
          </div>

          <p className="text-center text-sm text-muted">
            {t('ORDER_MODAL.NOTE')} <strong className="text-ink">“{service.title}”</strong> {t('ORDER_MODAL.NOTE_SUFFIX')}
          </p>
        </div>
      )}
    </Modal>
  );
}

/** Davlat xaridlari tizimidagi havola */
function ProcurementModal({ service, onClose }: { service: ServiceSummary | null; onClose: () => void }) {
  const { t } = useTranslation();
  const url = service?.procurementUrl;
  let host = url ?? '';
  try {
    if (url) host = new URL(url).hostname;
  } catch {
    /* noto'g'ri URL — xom holicha */
  }

  return (
    <Modal open={!!service} onCancel={onClose} footer={null} title={t('PRODUCT_SERVICES.GOV_MODAL.HEADER')} width={600} centered>
      {service && (
        <div className="space-y-4 pt-2">
          {url ? (
            <div className="flex items-center gap-4 rounded-2xl border border-line p-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10">
                <Building2 className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{host}</p>
                <p className="text-sm text-muted">Davlat xaridlari tizimidagi taklif</p>
              </div>
              <a href={url} target="_blank" rel="noopener noreferrer">
                <Button type="primary" icon={<ExternalLink className="size-4" />} iconPlacement="end">
                  {t('PRODUCT_SERVICES.GOV_MODAL.OPEN')}
                </Button>
              </a>
            </div>
          ) : (
            <div className="rounded-2xl border border-line p-4">
              <p className="font-semibold">{t('PRODUCT_SERVICES.GOV_MODAL.EMPTY_TITLE')}</p>
              <p className="text-sm text-muted">{t('PRODUCT_SERVICES.GOV_MODAL.EMPTY_DESCRIPTION', { title: service.title })}</p>
            </div>
          )}
          <p className="text-sm text-muted">{t('PRODUCT_SERVICES.GOV_MODAL.NOTE')}</p>
        </div>
      )}
    </Modal>
  );
}
