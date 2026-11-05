export interface WorkerInfo {
  id: string;
  lastName: string;
  firstName: string;
  middleName: string;
  position: string;
  certificateNumber: string;
  validFrom: string; // ISO date, masalan: '2026-09-01'
  validUntil: string; // ISO date, masalan: '2028-12-31'
  photoUrl: string;
  organizationName: string;
  organizationSubtitle: string;
  organizationLogoUrl: string;
}
