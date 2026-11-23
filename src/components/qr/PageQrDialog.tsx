import { useRef } from 'react';
import { useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Modal } from 'antd';
import { QRCodeCanvas, QRCodeSVG } from 'qrcode.react';
import { Download, Phone, Printer } from 'lucide-react';
import { SITE_ORIGIN, SITE_NAME } from '@/config/seo';

/**
 * Joriy sahifa uchun QR-vizitka: chop etishga tayyor plakat (logo, sahifa nomi, QR, manzil, 1198).
 * Hududiy bo'limlar devoriga osish yoki tarqatma qilish uchun.
 * Chop etishda faqat `.print-poster` ko'rinadi (index.css → @media print).
 */
export function PageQrDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useTranslation();
  const { pathname, search } = useLocation();
  const canvasWrap = useRef<HTMLDivElement>(null);

  const url = SITE_ORIGIN + pathname + search;
  // "Sahifa nomi — Soliq-servis AJ" → "Sahifa nomi"
  const title = typeof document === 'undefined' ? '' : document.title.replace(new RegExp(`\\s*—\\s*${SITE_NAME}$`), '');
  const shortUrl = url.replace(/^https?:\/\//, '');

  const download = () => {
    const canvas = canvasWrap.current?.querySelector('canvas');
    if (!canvas) return;
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `qr-${pathname.replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'soliq-servis'}.png`;
    a.click();
  };

  return (
    <Modal open={open} onCancel={onClose} footer={null} width={520} centered destroyOnHidden title={t('QR.TITLE')}>
      {/* Plakat — ekranda ham, chop etishda ham bir xil */}
      <div className="print-poster relative mx-auto mt-2 max-w-[420px] overflow-hidden rounded-xl bg-brand-950 p-7 text-center text-white [print-color-adjust:exact]">
        <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-tilla-500 via-tilla-300 to-tilla-500" />
        <div className="mb-5 flex items-center justify-center gap-3">
          <img src="/assets/images/icons/logo.svg" alt="" className="size-11" />
          <span className="text-left leading-none">
            <span className="block font-display text-xl font-semibold">{t('HEADER.LOGO')}</span>
            <span className="mt-1 block text-[0.62rem] tracking-[0.14em] text-white/60 uppercase">{t('HEADER.LOGOC')}</span>
          </span>
        </div>

        <p className="mx-auto mb-5 max-w-xs font-display text-lg leading-snug font-semibold text-tilla-200">{title}</p>

        <div className="mx-auto w-fit rounded-xl bg-white p-4 ring-4 ring-tilla-300/70">
          <QRCodeSVG
            value={url}
            size={220}
            level="H"
            marginSize={0}
            fgColor="#111c37"
            imageSettings={{ src: '/assets/images/icons/logo.svg', height: 46, width: 46, excavate: true }}
          />
        </div>

        <p className="mt-4 text-xs break-all text-white/70">{shortUrl}</p>
        <p className="mt-4 text-sm text-white/80">{t('QR.SCAN')}</p>
        <p className="mt-3 inline-flex items-center gap-2 rounded-lg bg-tilla-300 px-3 py-1.5 text-brand-950">
          <Phone className="size-4" />
          <span className="text-sm">{t('FOOTER.CALLCENTER')}</span>
          <b className="font-display text-lg leading-none">1198</b>
        </p>
      </div>

      {/* PNG uchun yashirin katta canvas (logotip bilan) */}
      <div ref={canvasWrap} className="hidden">
        <QRCodeCanvas value={url} size={1024} level="H" marginSize={2} fgColor="#111c37" imageSettings={{ src: '/assets/images/icons/logo.svg', height: 210, width: 210, excavate: true }} />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-900 px-4 py-3 font-semibold text-white transition hover:bg-brand-700"
        >
          <Printer className="size-4 text-tilla-200" />
          {t('QR.PRINT')}
        </button>
        <button
          type="button"
          onClick={download}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-line px-4 py-3 font-semibold transition hover:border-tilla-400"
        >
          <Download className="size-4" />
          {t('QR.DOWNLOAD')}
        </button>
      </div>
    </Modal>
  );
}
