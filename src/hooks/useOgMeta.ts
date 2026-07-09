import { useEffect } from 'react';
import type { Site } from '@/lib/schemas';
import { resolveMediaUrl } from '@/lib/api';

export const useOgMeta = (site: Site | undefined) => {
  useEffect(() => {
    if (!site) return;

    const title = site.ogTitle || `${site.content.coupleNames} — свадьба`;
    const description = site.ogDescription || 'Приглашение на нашу свадьбу';
    const image = resolveMediaUrl(site.ogImageUrl || site.content.polaroid?.imageUrl);

    document.title = title;

    const setMeta = (property: string, content: string, isName = false) => {
      const attr = isName ? 'name' : 'property';
      let el = document.querySelector(`meta[${attr}="${property}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, property);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('og:title', title);
    setMeta('og:description', description);
    if (image) setMeta('og:image', image);
    setMeta('description', description, true);
  }, [site]);
};
