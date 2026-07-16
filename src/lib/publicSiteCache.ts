import type { Site } from '@/lib/schemas';

const CACHE_PREFIX = 'curwedding_public_site_v1_';

const cacheKey = (slug: string, preview: boolean) =>
  `${CACHE_PREFIX}${slug}_${preview ? 'preview' : 'live'}`;

export const readPublicSiteCache = (slug: string, preview = false): Site | undefined => {
  if (!slug || typeof window === 'undefined') return undefined;
  try {
    const raw = sessionStorage.getItem(cacheKey(slug, preview));
    if (!raw) return undefined;
    return JSON.parse(raw) as Site;
  } catch {
    return undefined;
  }
};

export const writePublicSiteCache = (slug: string, preview: boolean, site: Site) => {
  if (!slug || typeof window === 'undefined') return;
  try {
    sessionStorage.setItem(cacheKey(slug, preview), JSON.stringify(site));
  } catch {
    // quota / private mode — игнорируем
  }
};
