import { inject } from '@angular/core';
import { Router, Routes } from '@angular/router';

// ===== Common Pages =====
import { HomeComponent } from './pages/home/home.component';
import { DefaultLayoutComponent } from './layout/default-layout/default-layout.component';
import { EnglishLayoutComponent } from './layout/english-layout/english-layout.component';
// import { VirtualCashboxComponent } from './pages/services/virtual-cashbox/virtual-cashbox.component';
import { authGuard } from './api/auth.guard';

const commonChildRoutes: Routes = [
  { path: '', pathMatch: 'full', component: HomeComponent },
  { path: 'individuals', loadComponent: () => import('./pages/individuals/individuals.component').then((m) => m.IndividualsComponent) },
  { path: 'entrepreneurs', loadComponent: () => import('./pages/entrepreneurs/entrepreneurs.component').then((m) => m.EntrepreneursComponent) },
  { path: 'legal-entities', loadComponent: () => import('./pages/legal-entities/legal-entities.component').then((m) => m.LegalEntitiesComponent) },
  { path: 'contacts', loadComponent: () => import('./pages/contacts/contacts.component').then((m) => m.ContactsComponent) },
  { path: 'login', loadComponent: () => import('./pages/login/login.component').then((m) => m.LoginComponent) },
  { path: 'news', loadComponent: () => import('./pages/admin/news/news/news.component').then((m) => m.NewsComponent) },
  { path: 'worker/qr-information/:id', loadComponent: () => import('./pages/qr-worker-info/qr-worker-info.component').then((m) => m.QrWorkerInfoComponent) },
  { path: 'announcements', loadComponent: () => import('./pages/announcements/announcements.component').then((m) => m.AnnouncementsComponent) },
  { path: 'region-data', loadComponent: () => import('./pages/region-data/region-data.component').then((m) => m.RegionDataComponent) },
  { path: 'all-services', loadComponent: () => import('./pages/services-page/services-page.component').then((m) => m.ServicesPageComponent) },
  { path: 'documents', loadComponent: () => import('./pages/documents/documents.component').then((m) => m.DocumentsComponent) },
  { path: 'corruption', loadComponent: () => import('./pages/corruption/corruption.component').then((m) => m.CorruptionComponent) },

  { path: 'services/help-taxpayers', loadComponent: () => import('./pages/services/help-taxpayers/help-taxpayers.component').then((m) => m.HelpTaxpayersComponent) },
  {
    path: 'services/product-and-services',
    loadComponent: () =>
      import('./pages/services/products-services/products-services.component').then((m) => m.ProductsServicesComponent),
  },
  {
    path: 'services/product-and-services/:id',
    loadComponent: () =>
      import('./pages/services/services-detail/services-detail.component').then((m) => m.ServicesDetailComponent),
  },
  { path: 'services/esf', loadComponent: () => import('./pages/services/esf/esf.component').then((m) => m.EsfComponent) },
  { path: 'services/virtual-cashbox', loadComponent: () => import('./pages/services/vrkassa2/vrkassa2.component').then((m) => m.Vrkassa2Component) },
  {
    path: 'services/virtual-cashbox/business-section',
    loadComponent: () =>
      import('./pages/services/vrkassa2/business-section/business-section.component').then((m) => m.BusinessSectionComponent),
  },
  {
    path: 'services/virtual-cashbox/download-section',
    loadComponent: () =>
      import('./pages/services/vrkassa2/download-section/download-section.component').then((m) => m.DownloadSectionComponent),
  },
  // Tariflar endi "Soliq to'lovchilarga yordam va buxgalteriya xizmati" sahifasining tabida
  {
    path: 'services/accounting-fees',
    redirectTo: () =>
      inject(Router).createUrlTree(['/services/help-taxpayers'], { fragment: 'tariflar' }),
  },
  {
    path: 'services/virtual-cashbox/guide-section',
    loadComponent: () =>
      import('./pages/services/vrkassa2/guide-section/guide-section.component').then((m) => m.GuideSectionComponent),
  },
  {
    path: 'services/virtual-cashbox/dashboard-section',
    loadComponent: () =>
      import('./pages/services/vrkassa2/dashboard-section/dashboard-section.component').then((m) => m.DashboardSectionComponent),
  },
  {
    path: 'services/virtual-cashbox/pricing-section',
    loadComponent: () =>
      import('./pages/services/vrkassa2/pricing-section/pricing-section.component').then((m) => m.PricingSectionComponent),
  },
  {
    path: 'services/virtual-cashbox/certificate-section',
    loadComponent: () =>
      import('./pages/services/vrkassa2/certificate-section/certificate-section.component').then((m) => m.CertificateSectionComponent),
  },
  { path: 'services/soliq-app', loadComponent: () => import('./pages/services/soliq-app/soliq-app.component').then((m) => m.SoliqAppComponent) },
  { path: 'services/taxpay', loadComponent: () => import('./pages/services/taxpay/taxpay.component').then((m) => m.TaxpayComponent) },
  { path: 'services/tax-free-main', loadComponent: () => import('./pages/services/taxfree-main/taxfree-main.component').then((m) => m.TaxfreeMainComponent) },
  { path: 'services/tax-free-main/tax-free', loadComponent: () => import('./pages/services/taxfree-main/tax-free/tax-free.component').then((m) => m.TaxFreeComponent) },
  { path: 'services/call-center', loadComponent: () => import('./pages/services/call-center/call-center.component').then((m) => m.CallCenterComponent) },
  { path: 'services/surveying', loadComponent: () => import('./pages/services/marksheydr2/marksheydr2.component').then((m) => m.Marksheydr2Component) },
  {
    path: 'services/surveying/services',
    loadComponent: () =>
      import('./pages/services/marksheydr2/services/services.component').then((m) => m.ServicesComponent),
  },
  {
    path: 'services/surveying/equipment',
    loadComponent: () =>
      import('./pages/services/marksheydr2/equipment/equipment.component').then((m) => m.EquipmentComponent),
  },
  {
    path: 'services/surveying/specialists',
    loadComponent: () =>
      import('./pages/services/marksheydr2/specialists/specialists.component').then((m) => m.SpecialistsComponent),
  },
  {
    path: 'announcements/vacancy-apply/:id',
    loadComponent: () =>
      import('./pages/open-data/sections/vacancies/vacancy-apply').then(
        (m) => m.VacancyApplyComponent,
      ),
  },
  {
    path: 'services/surveying/services-apply/:id',
    loadComponent: () =>
      import('./pages/services/marksheydr2/services-apply/services-apply.component').then(
        (m) => m.ServicesApplyComponent,
      ),
  },
  {
    path: 'services/surveying/services-apply',
    loadComponent: () =>
      import('./pages/services/marksheydr2/services-apply/services-apply.component').then(
        (m) => m.ServicesApplyComponent,
      ),
  },
  {
    path: 'services/residency-certificate',
    loadComponent: () =>
      import('./pages/services/residency-certificate/residency-certificate.component').then((m) => m.ResidencyCertificateComponent),
  },
  { path: 'qr', loadComponent: () => import('./pages/qr-page/qr-page.component').then((m) => m.QrPageComponent) },
  {
    path: 'open-data',
    loadComponent: () =>
      import('./pages/open-data/open-data.component').then((m) => m.OpenDataComponent),
    children: [
      { path: '', redirectTo: 'leadership', pathMatch: 'full' },
      {
        path: 'leadership',
        loadComponent: () =>
          import('./pages/open-data/sections/leadership/leadership.component').then(
            (m) => m.OpenDataLeadershipComponent,
          ),
      },
      {
        path: 'hq',
        loadComponent: () =>
          import('./pages/open-data/sections/hq/hq.component').then(
            (m) => m.OpenDataHqComponent,
          ),
      },
      {
        path: 'regions',
        loadComponent: () =>
          import('./pages/open-data/sections/regions/regions.component').then(
            (m) => m.OpenDataRegionsComponent,
          ),
      },
      {
        path: 'structure',
        loadComponent: () =>
          import('./pages/open-data/sections/structure/structure.component').then(
            (m) => m.OpenDataStructureComponent,
          ),
      },
      {
        path: 'licenses',
        loadComponent: () =>
          import('./pages/open-data/sections/licenses/licenses.component').then(
            (m) => m.OpenDataLicensesComponent,
          ),
      },
      {
        path: 'awards',
        loadComponent: () =>
          import('./pages/open-data/sections/awards/awards.component').then(
            (m) => m.OpenDataAwardsComponent,
          ),
      },
      {
        path: 'company-charter',
        loadComponent: () =>
          import('./pages/open-data/sections/company-charter/company-charter.component').then(
            (m) => m.CompanyCharterComponent,
          ),
      },
      {
        path: 'supervisory-board',
        loadComponent: () =>
          import('./pages/open-data/sections/supervisory-board/supervisory-board.component').then(
            (m) => m.SupervisoryBoardComponent,
          ),
      },
      {
        path: 'purchases',
        loadComponent: () =>
          import('./pages/open-data/sections/purchases/purchases.component').then(
            (m) => m.PurchasesComponent,
          ),
      },
      {
        path: 'affiliated-persons',
        loadComponent: () =>
          import('./pages/open-data/sections/affiliated-persons/affiliated-persons.component').then(
            (m) => m.AffiliatedPersonsComponent,
          ),
      },
      {
        path: 'key-facts',
        loadComponent: () =>
          import('./pages/open-data/sections/key-facts/key-facts.component').then(
            (m) => m.KeyFactsComponent,
          ),
      },
      {
        path: 'adopted-decisions',
        loadComponent: () =>
          import('./pages/open-data/sections/adopted-decisions/adopted-decisions.component').then(
            (m) => m.AdoptedDecisionsComponent,
          ),
      },
      {
        path: 'purchase-of-shares',
        loadComponent: () =>
          import('./pages/open-data/sections/purchase-of-shares/purchase-of-shares.component').then(
            (m) => m.PurchaseOfSharesComponent,
          ),
      },
      {
        path: 'company-internal-docs',
        loadComponent: () =>
          import('./pages/open-data/sections/company-internal-docs/company-internal-docs.component').then(
            (m) => m.CompanyInternalDocsComponent,
          ),
      },
      {
        path: 'dividend-amounts',
        loadComponent: () =>
          import('./pages/open-data/sections/dividend-amounts/dividend-amounts.component').then(
            (m) => m.DividendAmountsComponent,
          ),
      },
      {
        path: 'issuance-of-shares',
        loadComponent: () =>
          import('./pages/open-data/sections/issuance-of-shares/issuance-of-shares.component').then(
            (m) => m.IssuanceOfSharesComponent,
          ),
      },
      {
        path: 'datasets',
        loadComponent: () =>
          import('./pages/open-data/sections/datasets/datasets.component').then(
            (m) => m.OpenDataDatasetsComponent,
          ),
      },
      {
        path: 'committee',
        loadComponent: () =>
          import('./pages/open-data/sections/committee/committee.component').then(
            (m) => m.CommitteeComponent,
          ),
      },
    ],
  },
  {
    path: 'video',
    loadComponent: () =>
      import('./pages/open-data/sections/video/video.component').then(
        (m) => m.OpenDataVideoComponent,
      ),
  },
  { path: '**', redirectTo: '' },
];

const englishRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages-en/en-home/en-home.component').then((m) => m.EnHomeComponent),
  },
  {
    path: 'refund-calculator',
    loadComponent: () =>
      import('./pages-en/refund-calculator/refund-calculator.component').then(
        (m) => m.RefundCalculatorComponent,
      ),
  },
  {
    path: 'taxfree-steps',
    loadComponent: () =>
      import('./pages-en/process/process.component').then(
        (m) => m.ProcessComponent,
      ),
  },
  {
    path: 'taxfree-locations',
    loadComponent: () =>
      import('./pages-en/airports/airports.component').then(
        (m) => m.AirportsComponent,
      ),
  },
  {
    path: 'taxfree-docs',
    loadComponent: () =>
      import('./pages-en/download-pdf/download-pdf.component').then(
        (m) => m.DownloadPdfComponent,
      ),
  },
  {
    path: 'taxfree-news',
    loadComponent: () =>
      import('./pages-en/updates/updates.component').then(
        (m) => m.UpdatesComponent,
      ),
  },
  {
    path: 'taxfree-faq',
    loadComponent: () =>
      import('./pages-en/faq/faq.component').then((m) => m.FaqComponent),
  },
  {
    path: 'taxfree-videos',
    loadComponent: () =>
      import('./pages-en/video-en/video-en.component').then(
        (m) => m.VideoEnComponent,
      ),
  },
];

const adminRoutes: Routes = [
  {
    path: 'admin',
    loadComponent: () =>
      import('./pages/admin/admin.component').then((m) => m.AdminComponent),
    canActivate: [authGuard],
    canActivateChild: [authGuard],

    children: [
      {
        path: '',
        redirectTo: 'news-list',
        pathMatch: 'full',
      },

      {
        path: 'news-list',
        loadComponent: () =>
          import('./pages/admin/news/news-list/news-list.component').then((m) => m.NewsListComponent),
      },

      {
        path: 'news-list/new',
        loadComponent: () =>
          import('./pages/admin/news/news-edit/news-edit.component').then((m) => m.NewsEditComponent),
      },

      {
        path: 'news-edit/:id',
        loadComponent: () =>
          import('./pages/admin/news/news-edit/news-edit.component').then((m) => m.NewsEditComponent),
      },
      {
        path: 'products-and-services',
        loadComponent: () =>
          import('./pages/admin/product-and-services/product-and-services.component').then((m) => m.ProductAndServicesComponent),
      },
      {
        path: 'products-and-services-stats',
        loadComponent: () =>
          import('./pages/admin/product-and-services-stats/product-and-services-stats.component').then((m) => m.ProductAndServicesStatsComponent),
      },
      {
        path: 'product-and-services-leads',
        loadComponent: () =>
          import('./pages/admin/product-and-services-leads/product-and-services-leads.component').then((m) => m.ProductAndServicesLeadsComponent),
      },

      {
        path: 'ads',
        loadComponent: () =>
          import('./pages/admin/ads/ads-list/ads-list.component').then(
            (m) => m.AdsListComponent,
          ),
      },

      {
        path: 'ads/new',
        loadComponent: () =>
          import('./pages/admin/ads/ads-edit/ads-edit.component').then(
            (m) => m.AdsEditComponent,
          ),
      },

      {
        path: 'ads/edit/:id',
        loadComponent: () =>
          import('./pages/admin/ads/ads-edit/ads-edit.component').then(
            (m) => m.AdsEditComponent,
          ),
      },

      {
        path: 'videos',
        loadComponent: () =>
          import('./pages/admin/video-upload/admin-video.page').then(
            (m) => m.AdminVideoPage,
          ),
      },

      {
        path: 'vr-kassa',
        loadComponent: () =>
          import('./pages/admin/vr-kassa-upload/vrkassa-file-upload.page').then(
            (m) => m.VrkassaFileUploadPage,
          ),
      },

      {
        path: 'vacancy-admin',
        loadComponent: () =>
          import('./pages/admin/vacancy-admin/vacancy-admin.component').then(
            (m) => m.VacancyAdminComponent,
          ),
      },

      {
        path: 'appeals',
        loadComponent: () =>
          import('./pages/admin/appeals/appeals.component').then(
            (m) => m.AppealsComponent,
          ),
      },

      {
        path: 'admin-surveying-apply',
        loadComponent: () =>
          import('./pages/admin/surveying-admin/surveying-admin.component').then((m) => m.SurveyingAdminComponent),
      },
    ],
  },
];

export const routes: Routes = [
  // 🇬🇧 ENGLISH
  {
    path: 'en',
    component: EnglishLayoutComponent,
    children: englishRoutes,
  },
  ...adminRoutes,
  // Demo: Tax-Free guvohnomasi uchun QR (QR -> /worker/qr-information/:id)
  {
    path: 'taxfree/qr/:id',
    loadComponent: () =>
      import('./pages/taxfree-worker/taxfree-worker-qr.component').then(
        (m) => m.TaxfreeWorkerQrComponent,
      ),
  },
  // 🇺🇿 DEFAULT
  {
    path: '',
    component: DefaultLayoutComponent,
    children: commonChildRoutes,
  },
  { path: '**', redirectTo: '' },
];
