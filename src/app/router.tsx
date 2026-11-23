import type { ComponentType } from 'react';
import { createBrowserRouter, redirect, type LoaderFunctionArgs, type RouteObject } from 'react-router';
import { RootLayout } from '@/app/layouts/RootLayout';
import { MainLayout } from '@/app/layouts/MainLayout';
import { RouteError } from '@/components/system/RouteError';
import { FullScreenLoader } from '@/components/ui/FullScreenLoader';
import { useAuthStore } from '@/stores/auth.store';

/**
 * Sahifalar "lazy" yuklanadi — har sahifa alohida JS fayl bo'lib, faqat ochilganda yuklanadi.
 * Har bir sahifa fayli `export default` qiladi.
 */
const page = (load: () => Promise<{ default: ComponentType }>): Pick<RouteObject, 'lazy'> => ({
  lazy: async () => ({ Component: (await load()).default }),
});

/** Admin sahifalari uchun: sessiya yo'q yoki eskirgan bo'lsa /login ga yo'naltiradi */
function requireAuth({ request }: LoaderFunctionArgs) {
  const auth = useAuthStore.getState();
  if (auth.isSessionValid()) return null;
  auth.logout();
  const url = new URL(request.url);
  throw redirect(`/login?returnUrl=${encodeURIComponent(url.pathname + url.search)}`);
}

// ─────────────────────────────── Asosiy sayt (uz / ru) ───────────────────────────────
const mainRoutes: RouteObject[] = [
  { index: true, ...page(() => import('@/pages/home/HomePage')) },
  { path: 'individuals', ...page(() => import('@/pages/segments/IndividualsPage')) },
  { path: 'entrepreneurs', ...page(() => import('@/pages/segments/EntrepreneursPage')) },
  { path: 'legal-entities', ...page(() => import('@/pages/segments/LegalEntitiesPage')) },
  { path: 'contacts', ...page(() => import('@/pages/contacts/ContactsPage')) },
  { path: 'login', ...page(() => import('@/pages/auth/LoginPage')) },
  { path: 'news', ...page(() => import('@/pages/news/NewsPage')) },
  { path: 'news/:id', ...page(() => import('@/pages/news/NewsDetailPage')) },
  { path: 'worker/qr-information/:id', ...page(() => import('@/pages/qr-worker/QrWorkerInfoPage')) },
  { path: 'announcements', ...page(() => import('@/pages/announcements/AnnouncementsPage')) },
  { path: 'announcements/vacancy-apply/:id', ...page(() => import('@/pages/announcements/VacancyApplyPage')) },
  { path: 'region-data', ...page(() => import('@/pages/region-data/RegionDataPage')) },
  { path: 'all-services', ...page(() => import('@/pages/all-services/AllServicesPage')) },
  { path: 'documents', ...page(() => import('@/pages/documents/DocumentsPage')) },
  { path: 'corruption', ...page(() => import('@/pages/corruption/CorruptionPage')) },
  { path: 'qr', ...page(() => import('@/pages/qr/QrPage')) },
  { path: 'video', ...page(() => import('@/pages/video/VideoPage')) },

  // ── Xizmatlar ──
  { path: 'services/help-taxpayers', ...page(() => import('@/pages/services/help-taxpayers/HelpTaxpayersPage')) },
  // Tariflar endi "Soliq to'lovchilarga yordam" sahifasining tabida
  { path: 'services/accounting-fees', loader: () => redirect('/services/help-taxpayers#tariflar') },
  { path: 'services/product-and-services', ...page(() => import('@/pages/services/products/ProductsServicesPage')) },
  { path: 'services/product-and-services/:id', ...page(() => import('@/pages/services/products/ServiceDetailPage')) },
  { path: 'services/esf', ...page(() => import('@/pages/services/esf/EsfPage')) },
  { path: 'services/soliq-app', ...page(() => import('@/pages/services/soliq-app/SoliqAppPage')) },
  { path: 'services/taxpay', ...page(() => import('@/pages/services/taxpay/TaxpayPage')) },
  { path: 'services/call-center', ...page(() => import('@/pages/services/call-center/CallCenterPage')) },
  { path: 'services/residency-certificate', ...page(() => import('@/pages/services/residency-certificate/ResidencyCertificatePage')) },

  { path: 'services/virtual-cashbox', ...page(() => import('@/pages/services/virtual-cashbox/VirtualCashboxPage')) },
  { path: 'services/virtual-cashbox/business-section', ...page(() => import('@/pages/services/virtual-cashbox/BusinessPage')) },
  { path: 'services/virtual-cashbox/download-section', ...page(() => import('@/pages/services/virtual-cashbox/DownloadPage')) },
  { path: 'services/virtual-cashbox/guide-section', ...page(() => import('@/pages/services/virtual-cashbox/GuidePage')) },
  { path: 'services/virtual-cashbox/dashboard-section', ...page(() => import('@/pages/services/virtual-cashbox/DashboardPage')) },
  { path: 'services/virtual-cashbox/pricing-section', ...page(() => import('@/pages/services/virtual-cashbox/PricingPage')) },
  { path: 'services/virtual-cashbox/certificate-section', ...page(() => import('@/pages/services/virtual-cashbox/CertificatePage')) },

  { path: 'services/tax-free-main', ...page(() => import('@/pages/services/tax-free/TaxFreeMainPage')) },
  { path: 'services/tax-free-main/tax-free', ...page(() => import('@/pages/services/tax-free/TaxFreeInfoPage')) },

  { path: 'services/surveying', ...page(() => import('@/pages/services/surveying/SurveyingPage')) },
  { path: 'services/surveying/services', ...page(() => import('@/pages/services/surveying/SurveyingServicesPage')) },
  { path: 'services/surveying/equipment', ...page(() => import('@/pages/services/surveying/EquipmentPage')) },
  { path: 'services/surveying/specialists', ...page(() => import('@/pages/services/surveying/SpecialistsPage')) },
  { path: 'services/surveying/services-apply', ...page(() => import('@/pages/services/surveying/SurveyingApplyPage')) },
  { path: 'services/surveying/services-apply/:id', ...page(() => import('@/pages/services/surveying/SurveyingApplyPage')) },

  // ── Ochiq ma'lumotlar ──
  {
    path: 'open-data',
    ...page(() => import('@/pages/open-data/OpenDataLayout')),
    children: [
      { index: true, ...page(() => import('@/pages/open-data/OpenDataHub')) },
      { path: 'leadership', ...page(() => import('@/pages/open-data/sections/LeadershipSection')) },
      { path: 'hq', ...page(() => import('@/pages/open-data/sections/HqSection')) },
      { path: 'regions', ...page(() => import('@/pages/open-data/sections/RegionsSection')) },
      { path: 'structure', ...page(() => import('@/pages/open-data/sections/StructureSection')) },
      { path: 'licenses', ...page(() => import('@/pages/open-data/sections/LicensesSection')) },
      { path: 'awards', ...page(() => import('@/pages/open-data/sections/AwardsSection')) },
      { path: 'company-charter', ...page(() => import('@/pages/open-data/sections/CompanyCharterSection')) },
      { path: 'supervisory-board', ...page(() => import('@/pages/open-data/sections/SupervisoryBoardSection')) },
      { path: 'purchases', ...page(() => import('@/pages/open-data/sections/PurchasesSection')) },
      { path: 'affiliated-persons', ...page(() => import('@/pages/open-data/sections/AffiliatedPersonsSection')) },
      { path: 'key-facts', ...page(() => import('@/pages/open-data/sections/KeyFactsSection')) },
      { path: 'adopted-decisions', ...page(() => import('@/pages/open-data/sections/AdoptedDecisionsSection')) },
      { path: 'purchase-of-shares', ...page(() => import('@/pages/open-data/sections/PurchaseOfSharesSection')) },
      { path: 'company-internal-docs', ...page(() => import('@/pages/open-data/sections/InternalDocsSection')) },
      { path: 'dividend-amounts', ...page(() => import('@/pages/open-data/sections/DividendAmountsSection')) },
      { path: 'issuance-of-shares', ...page(() => import('@/pages/open-data/sections/IssuanceOfSharesSection')) },
      { path: 'datasets', ...page(() => import('@/pages/open-data/sections/DatasetsSection')) },
      { path: 'committee', ...page(() => import('@/pages/open-data/sections/CommitteeSection')) },
    ],
  },

  { path: '*', ...page(() => import('@/pages/not-found/NotFoundPage')) },
];

// ─────────────────────────────── Inglizcha Tax-Free sayti ───────────────────────────────
const englishRoutes: RouteObject[] = [
  { index: true, ...page(() => import('@/pages/en/EnHomePage')) },
  { path: 'refund-calculator', ...page(() => import('@/pages/en/RefundCalculatorPage')) },
  { path: 'taxfree-steps', ...page(() => import('@/pages/en/ProcessPage')) },
  { path: 'taxfree-locations', ...page(() => import('@/pages/en/AirportsPage')) },
  { path: 'taxfree-docs', ...page(() => import('@/pages/en/DocsPage')) },
  { path: 'taxfree-news', ...page(() => import('@/pages/en/UpdatesPage')) },
  { path: 'taxfree-faq', ...page(() => import('@/pages/en/FaqPage')) },
  { path: 'taxfree-videos', ...page(() => import('@/pages/en/VideosPage')) },
];

// ─────────────────────────────── Admin panel ───────────────────────────────
const adminRoutes: RouteObject[] = [
  { index: true, loader: () => redirect('/admin/news-list') },
  { path: 'news-list', ...page(() => import('@/pages/admin/news/NewsListPage')) },
  { path: 'news-list/new', ...page(() => import('@/pages/admin/news/NewsEditPage')) },
  { path: 'news-edit/:id', ...page(() => import('@/pages/admin/news/NewsEditPage')) },
  { path: 'products-and-services', ...page(() => import('@/pages/admin/services/ServicesAdminPage')) },
  { path: 'products-and-services-stats', ...page(() => import('@/pages/admin/services/ServicesStatsPage')) },
  { path: 'product-and-services-leads', ...page(() => import('@/pages/admin/services/ServicesLeadsPage')) },
  { path: 'ads', ...page(() => import('@/pages/admin/ads/AdsListPage')) },
  { path: 'ads/new', ...page(() => import('@/pages/admin/ads/AdsEditPage')) },
  { path: 'ads/edit/:id', ...page(() => import('@/pages/admin/ads/AdsEditPage')) },
  { path: 'videos', ...page(() => import('@/pages/admin/files/VideoUploadPage')) },
  { path: 'vr-kassa', ...page(() => import('@/pages/admin/files/VrKassaUploadPage')) },
  { path: 'vacancy-admin', ...page(() => import('@/pages/admin/vacancy/VacancyAdminPage')) },
  { path: 'appeals', ...page(() => import('@/pages/admin/vacancy/AppealsPage')) },
  { path: 'admin-surveying-apply', ...page(() => import('@/pages/admin/surveying/SurveyingAdminPage')) },
];

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <RouteError />,
    hydrateFallbackElement: <FullScreenLoader />,
    children: [
      { path: 'en', ...page(() => import('@/app/layouts/EnglishLayout')), children: englishRoutes },
      {
        path: 'admin',
        loader: requireAuth,
        ...page(() => import('@/app/layouts/AdminLayout')),
        children: adminRoutes.map((r) => ({ ...r, loader: r.loader ?? requireAuth })),
      },
      // Tax-Free xodimi guvohnomasi uchun QR (QR → /worker/qr-information/:id)
      { path: 'taxfree/qr/:id', ...page(() => import('@/pages/taxfree-worker/TaxfreeWorkerQrPage')) },
      { path: '/', element: <MainLayout />, children: mainRoutes },
    ],
  },
]);
