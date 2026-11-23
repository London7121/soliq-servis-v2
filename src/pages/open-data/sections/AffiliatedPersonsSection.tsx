import { Table } from 'antd';
import { DownloadButton } from '../components/bits';
import { SectionHeading } from './SectionHeading';

const ACTUAL_DATE = '19.06.2026 yil holatiga';
const DOWNLOAD_URL = 'https://cdn.soliqservis.uz/service/afillanganlar-new/412b491d-e352-4b7a-a3d0-f241b5c265fa.docx';

const PERSONS = [
  { id: 1, fullName: 'O‘zbekiston Respublikasi Soliq qo‘mitasi', location: 'Toshkent sh.', basis: 'Jamiyatning ustav kapitalida 20 va undan ortiq foizga egalik qiluvchi yuridik shaxs' },
  { id: 2, fullName: 'Narziev Yigitali Shodmonovich', location: 'Toshkent sh.', basis: 'Kuzatuv kengashi raisi' },
  { id: 3, fullName: 'Turopov Berdiyor Eshonkulovich', location: 'Toshkent sh.', basis: 'Kuzatuv kengashi a’zosi' },
  { id: 4, fullName: 'Qurbanov Ziyodaddin Raximovich', location: 'Toshkent sh.', basis: 'Kuzatuv kengashi a’zosi' },
  { id: 5, fullName: 'Saidbekova Sayyoraxon Xasanbekovna', location: 'Toshkent sh.', basis: 'Kuzatuv kengashi a’zosi' },
  { id: 6, fullName: 'Ataqulov Asliddin Salaxitdinovich', location: 'Toshkent sh.', basis: 'Kuzatuv kengashi a’zosi' },
  { id: 7, fullName: 'Bazarov Xurshid Mirzajanovich', location: 'Toshkent sh.', basis: 'Bosh direktor' },
  { id: 8, fullName: '“Innovatsion aloqa va xizmat korsatish” МЧЖ', location: 'Toshkent sh.', basis: 'Shuʼba xoʻjalik jamiyati' },
  {
    id: 9,
    fullName: '“Yangi texnologiyalar" ilmiy-axborot markazi” АЖ',
    location: 'Toshkent sh.',
    basis:
      'ushbu jamiyat ustav fondining (ustav kapitalining) yigirma foizi va undan ortiq foiziga egalik qiluvchi ayni bir shaxs qaysi yuridik shaxs ustav fondining (ustav kapitalining) yigirma foizi va undan ortiq foiziga egalik qilsa, oʻsha yuridik shaxs',
  },
];

export default function AffiliatedPersonsSection() {
  return (
    <>
      <SectionHeading title="“Soliq-servis” AJ affillangan shaxslari ro‘yxati" subtitle={ACTUAL_DATE} />
      <Table
        rowKey="id"
        dataSource={PERSONS}
        pagination={false}
        scroll={{ x: 760 }}
        className="card overflow-hidden"
        columns={[
          { title: '№', dataIndex: 'id', width: 56, render: (v: number) => <span className="font-display text-tilla-600 tabular-nums">{String(v).padStart(2, '0')}</span> },
          { title: 'Jismoniy shaxsning F.I.Sh. yoki yuridik shaxsning to‘liq nomi', dataIndex: 'fullName', render: (v: string) => <b>{v}</b> },
          { title: 'Joylashgan yeri (yashash joyi) (davlat, viloyat, shahar, tuman)', dataIndex: 'location', width: 200 },
          { title: 'Ular affillangan shaxs deb e’tirof etilish asosi', dataIndex: 'basis' },
        ]}
      />
      <DownloadButton href={DOWNLOAD_URL} fileName="Affillangan-shaxslar-royxati" />
    </>
  );
}
