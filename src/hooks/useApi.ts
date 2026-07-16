import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { readPublicSiteCache, writePublicSiteCache } from '@/lib/publicSiteCache';
import type { CreateSiteInput, RsvpInput } from '@/lib/schemas';

export const usePublicSite = (slug: string, preview = false) =>
  useQuery({
    queryKey: ['site', slug, preview],
    queryFn: async () => {
      const site = await api.getPublicSite(slug, preview);
      writePublicSiteCache(slug, preview, site);
      return site;
    },
    enabled: Boolean(slug),
    placeholderData: () => readPublicSiteCache(slug, preview),
    staleTime: 5 * 60_000,
    gcTime: 30 * 60_000,
  });

export const useSites = () =>
  useQuery({
    queryKey: ['sites'],
    queryFn: api.getSites,
  });

export const useSite = (id: string) =>
  useQuery({
    queryKey: ['site', id],
    queryFn: () => api.getSite(id),
    enabled: Boolean(id),
  });

export const useTemplates = () =>
  useQuery({
    queryKey: ['templates'],
    queryFn: api.getTemplates,
  });

export const useRsvpList = (siteId: string) =>
  useQuery({
    queryKey: ['rsvp', siteId],
    queryFn: () => api.getRsvp(siteId),
    enabled: Boolean(siteId),
  });

export const useRsvpSubmit = (slug: string) =>
  useMutation({
    mutationFn: (data: RsvpInput) => api.submitRsvp(slug, data),
  });

export const useCreateSite = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateSiteInput) => api.createSite(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['sites'] }),
  });
};

export const useUpdateSite = (id: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Parameters<typeof api.updateSite>[1]) => api.updateSite(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['sites'] });
      qc.invalidateQueries({ queryKey: ['site', id] });
    },
  });
};

export const usePublishSite = (id: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (isPublished: boolean) => api.publishSite(id, isPublished),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['sites'] });
      qc.invalidateQueries({ queryKey: ['site', id] });
    },
  });
};

export const useDeleteSite = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.deleteSite,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['sites'] }),
  });
};

export const useUploadFile = (siteId: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ file, type }: { file: File; type: string }) => api.uploadFile(siteId, file, type),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['site', siteId] });
      qc.invalidateQueries({ queryKey: ['sites'] });
    },
  });
};
