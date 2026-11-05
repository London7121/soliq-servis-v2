import { useTranslation } from 'react-i18next';
import { Image } from 'antd';
import { SectionHeading } from './SectionHeading';

const ITEMS = [
  { thumb: '/assets/images/certificates/certificate_thumb.jpg', full: '/assets/images/certificates/certificate.jpg' },
  { thumb: '/assets/images/certificates/sert1.png', full: '/assets/images/certificates/sert1.png' },
  { thumb: '/assets/images/certificates/Guvohnoma.jpg', full: '/assets/images/certificates/Guvohnoma.jpg' },
  { thumb: '/assets/images/certificates/licence_2.jpg', full: '/assets/images/certificates/licence_2.jpg' },
  { thumb: '/assets/images/certificates/tasdiqnoma.jpg', full: '/assets/images/certificates/tasdiqnoma.jpg' },
];

export default function LicensesSection() {
  const { t } = useTranslation();
  return (
    <>
      <SectionHeading title={t('LICENSES.TITLE')} />
      <Image.PreviewGroup>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {ITEMS.map((item) => (
            <figure
              key={item.full}
              className="card card-hover overflow-hidden p-3 [&_.ant-image]:!block [&_img]:!aspect-[3/4] [&_img]:!w-full [&_img]:rounded-xl [&_img]:object-cover"
            >
              <Image src={item.thumb} preview={{ src: item.full }} alt={t('LICENSES.CERT')} />
            </figure>
          ))}
        </div>
      </Image.PreviewGroup>
    </>
  );
}
