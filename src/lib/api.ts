import { getAuthHeaders, getToken, removeToken, setToken } from './auth';
import type { CreateSiteInput, LoginInput, RsvpInput, RsvpResponse, Site, Template, User } from './schemas';
import type { SiteContent } from './schemas';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

type ApiError = { error: string; details?: { path: string; message: string }[] };

const handleResponse = async <T>(res: Response): Promise<T> => {
  if (!res.ok) {
    const data = (await res.json().catch(() => ({ error: 'Ошибка сервера' }))) as ApiError;
    throw new Error(data.error || `HTTP ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
};

const resolveMediaUrl = (url?: string | null): string => {
  if (!url) return '';
  if (url.startsWith('http') || url.startsWith('data:')) return url;
  return `${API_URL}${url.startsWith('/') ? '' : '/'}${url}`;
};

export { resolveMediaUrl };

export const api = {
  login: async (data: LoginInput) => {
    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await handleResponse<{ token: string; user: User }>(res);
    setToken(result.token);
    return result;
  },

  logout: () => removeToken(),

  me: async () => {
    const res = await fetch(`${API_URL}/api/auth/me`, {
      headers: { ...getAuthHeaders() },
    });
    return handleResponse<User>(res);
  },

  getPublicSite: async (slug: string, preview = false) => {
    const url = new URL(`${API_URL}/api/public/sites/${slug}`);
    if (preview) url.searchParams.set('preview', 'true');
    const res = await fetch(url.toString(), {
      headers: preview ? { ...getAuthHeaders() } : {},
    });

    // preview без JWT → пробуем опубликованную версию (демо/каталог)
    if (preview && res.status === 401) {
      const publicRes = await fetch(`${API_URL}/api/public/sites/${slug}`);
      return handleResponse<Site>(publicRes);
    }

    return handleResponse<Site>(res);
  },

  submitRsvp: async (slug: string, data: RsvpInput) => {
    const res = await fetch(`${API_URL}/api/public/sites/${slug}/rsvp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse<{ id: string; message: string }>(res);
  },

  getSites: async () => {
    const res = await fetch(`${API_URL}/api/admin/sites`, {
      headers: { ...getAuthHeaders() },
    });
    return handleResponse<Site[]>(res);
  },

  getSite: async (id: string) => {
    const res = await fetch(`${API_URL}/api/admin/sites/${id}`, {
      headers: { ...getAuthHeaders() },
    });
    return handleResponse<Site>(res);
  },

  createSite: async (data: CreateSiteInput) => {
    const res = await fetch(`${API_URL}/api/admin/sites`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      body: JSON.stringify(data),
    });
    return handleResponse<Site>(res);
  },

  updateSite: async (id: string, data: Partial<{ slug: string; templateId: string; ogTitle: string; ogDescription: string; ogImageUrl: string; content: SiteContent }>) => {
    const res = await fetch(`${API_URL}/api/admin/sites/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      body: JSON.stringify(data),
    });
    return handleResponse<Site>(res);
  },

  publishSite: async (id: string, isPublished: boolean) => {
    const res = await fetch(`${API_URL}/api/admin/sites/${id}/publish`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      body: JSON.stringify({ isPublished }),
    });
    return handleResponse<Site>(res);
  },

  deleteSite: async (id: string) => {
    const res = await fetch(`${API_URL}/api/admin/sites/${id}`, {
      method: 'DELETE',
      headers: { ...getAuthHeaders() },
    });
    return handleResponse<void>(res);
  },

  getTemplates: async () => {
    const res = await fetch(`${API_URL}/api/admin/templates`, {
      headers: { ...getAuthHeaders() },
    });
    return handleResponse<Template[]>(res);
  },

  getRsvp: async (siteId: string) => {
    const res = await fetch(`${API_URL}/api/admin/sites/${siteId}/rsvp`, {
      headers: { ...getAuthHeaders() },
    });
    return handleResponse<RsvpResponse[]>(res);
  },

  exportRsvp: (siteId: string) => {
    const token = getToken();
    return `${API_URL}/api/admin/sites/${siteId}/rsvp/export?token=${token}`;
  },

  uploadFile: async (siteId: string, file: File, type: string) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);
    const res = await fetch(`${API_URL}/api/admin/sites/${siteId}/upload`, {
      method: 'POST',
      headers: { ...getAuthHeaders() },
      body: formData,
    });
    return handleResponse<{ url: string; type: string }>(res);
  },
};
