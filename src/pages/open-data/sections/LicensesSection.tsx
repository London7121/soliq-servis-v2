import { useTranslation } from 'react-i18next';
import { Image } from 'antd';
import { ZoomIn } from 'lucide-react';

const ITEMS = [
  { thumb: '/assets/images/certificates/certificate_thumb.jpg', full: '/assets/images/certificates/certificate.jpg' },
  { thumb: '/assets/images/certificates/sert1.png', full: '/assets/images/certificates/sert1.png' },
  { thumb: '/assets/images/certificates/Guvohnoma.jpg', full: '/assets/images/certificates/Guvohnoma.jpg' },
  { thumb: '/assets/images/certificates/licence_2.jpg', full: '/assets/images/certificates/licence_2.jpg' },
  { thumb: '/assets/images/certificates/tasdiqnoma.jpg', full: '/assets/images/certificates/tasdiqnoma.jpg' },
];

/** Litsenziya va sertifikatlar — muzey ramkasi: oq paspartu, ingichka tilla ramka, devorda turgandek soya */
export default function LicensesSection() {
  const { t } = useTranslation();
  return (
    <Image.PreviewGroup>
      <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
        {ITEMS.map((item, i) => (
          <figure key={item.full} className="group">
            <div className="relative rounded-sm bg-gradient-to-br from-tilla-300 via-tilla-500 to-tilla-300 p-[5px] shadow-[0_24px_40px_-24px_rgba(17,28,55,0.55)] transition duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_32px_50px_-24px_rgba(17,28,55,0.6)]">
              <div className="bg-white p-4 [&_.ant-image]:!block [&_img]:!aspect-[3/4] [&_img]:!w-full [&_img]:object-cover">
                <Image src={item.thumb} preview={{ src: item.full, cover: <ZoomIn className="size-6" /> }} alt={`${t('LICENSES.TITLE')} ${i + 1}`} />
              </div>
            </div>
            <figcaption className="mt-4 text-center font-display text-sm text-muted">
              <span className="text-tilla-500">№ {String(i + 1).padStart(2, '0')}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Image.PreviewGroup>
  );
}
