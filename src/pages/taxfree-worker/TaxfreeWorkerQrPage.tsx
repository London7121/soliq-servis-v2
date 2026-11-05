import { useParams } from 'react-router';
import { QRCodeSVG } from 'qrcode.react';

/**
 * Xodim guvohnomasiga bosiladigan QR kod (/taxfree/qr/:id).
 * QR manzili sahifa ochilgan host'dan olinadi (window.location.origin) — lokal tarmoqda
 * ochilsa, telefon bilan skanerlash ham shu manzilga olib boradi.
 */
export default function TaxfreeWorkerQrPage() {
  const { id = '' } = useParams();
  const url = `${window.location.origin}/worker/qr-information/${encodeURIComponent(id)}`;

  return (
    <div className="flex min-h-screen flex-col items-center gap-3 bg-[radial-gradient(circle_at_50%_0%,#1f4fbf_0%,#0a2463_45%,#021945_100%)] px-4 py-10 text-center font-['Public_Sans',Montserrat,sans-serif] text-white">
      <h1 className="text-[22px] font-extrabold tracking-wide uppercase">Tax Free · QR удостоверения</h1>
      <p className="text-[28px] font-extrabold text-[#04bff7]">{id}</p>
      <div className="aspect-square w-[min(80vw,360px)] rounded-2xl bg-white p-4">
        <QRCodeSVG value={url} level="H" marginSize={0} fgColor="#021945" className="size-full" />
      </div>
      <a href={url} className="text-sm break-all text-white">
        {url}
      </a>
      <p className="text-[13px] opacity-75">Отсканируйте QR-код камерой телефона</p>
    </div>
  );
}
