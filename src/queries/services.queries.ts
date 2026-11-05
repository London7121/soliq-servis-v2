import { useMutation, useQuery, useQueryClient, keepPreviousData } from '@tanstack/react-query';
import { servicesApi, type LeadsParams, type ServiceEventType, type ServiceStatsParams } from '@/api/services.api';

/** TanStack Query kalitlari — keshni bir joydan boshqarish uchun */
export const servicesKeys = {
  all: ['services'] as const,
  publicList: (params: object) => [...servicesKeys.all, 'public', params] as const,
  publicDetail: (id: number) => [...servicesKeys.all, 'public', 'detail', id] as const,
  adminList: (params: object) => [...servicesKeys.all, 'admin', params] as const,
  adminDetail: (id: number) => [...servicesKeys.all, 'admin', 'detail', id] as const,
  stats: (params: object) => [...servicesKeys.all, 'stats', params] as const,
  leads: (params: object) => [...servicesKeys.all, 'leads', params] as const,
};

/** Saytdagi xizmatlar ro'yxati (header menyusi, xizmatlar sahifasi) */
export function usePublicServices(params: { page?: number; limit?: number; search?: string } = { page: 1, limit: 50 }) {
  return useQuery({
    queryKey: servicesKeys.publicList(params),
    queryFn: () => servicesApi.publicList(params),
    select: (res) => res.data?.services ?? [],
    staleTime: 5 * 60_000,
  });
}

export function usePublicService(id: number) {
  return useQuery({
    queryKey: servicesKeys.publicDetail(id),
    queryFn: () => servicesApi.publicGetById(id),
    select: (res) => res.data,
    enabled: Number.isFinite(id) && id > 0,
  });
}

/** Statistika hodisasi — xatoni foydalanuvchiga ko'rsatmaymiz */
export function useTrackServiceEvent() {
  return useMutation({
    mutationFn: (payload: { event_type: ServiceEventType; service_id: number }) => servicesApi.trackEvent(payload),
    meta: { silent: true },
  });
}

export function useCreateLead() {
  return useMutation({
    mutationFn: (payload: { phone_number: string; service_id: number }) => servicesApi.createLead(payload),
  });
}

// ─────────────── Admin ───────────────

export function useAdminServices(params: { page: number; limit: number; search?: string }) {
  return useQuery({
    queryKey: servicesKeys.adminList(params),
    queryFn: () => servicesApi.adminList(params),
    select: (res) => res.data,
    placeholderData: keepPreviousData,
  });
}

export function useServiceStats(params: ServiceStatsParams) {
  return useQuery({
    queryKey: servicesKeys.stats(params),
    queryFn: () => servicesApi.adminStats(params),
    select: (res) => res.data,
    placeholderData: keepPreviousData,
  });
}

export function useServiceLeads(params: LeadsParams) {
  return useQuery({
    queryKey: servicesKeys.leads(params),
    queryFn: () => servicesApi.adminLeads(params),
    select: (res) => res.data,
    placeholderData: keepPreviousData,
  });
}

/** Admin o'zgarishlaridan keyin barcha xizmat ro'yxatlarini yangilash */
export function useInvalidateServices() {
  const qc = useQueryClient();
  return () => qc.invalidateQueries({ queryKey: servicesKeys.all });
}
