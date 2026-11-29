import { useEffect } from 'react';
import { BUSINESS_CONFIG } from '../data/config';
import { buildLocalizedPath, useLanguage } from '../context/LanguageContext';

function upsertMeta(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([key, value]) => {
    el.setAttribute(key, value);
  });
}

function upsertLink(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([key, value]) => {
    el.setAttribute(key, value);
  });
}

/**
 * Updates document title, meta description, canonical, hreflang alternates,
 * Open Graph, and Twitter Card metadata for the active page and language.
 */
export function useSEO({ title, description }) {
  const { language, basePath } = useLanguage();

  useEffect(() => {
    const enUrl = `${BUSINESS_CONFIG.siteUrl}${buildLocalizedPath(basePath, 'en')}`;
    const hiUrl = `${BUSINESS_CONFIG.siteUrl}${buildLocalizedPath(basePath, 'hi')}`;
    const canonicalUrl = language === 'hi' ? hiUrl : enUrl;

    document.documentElement.lang = language;
    document.title = title;

    upsertMeta('meta[name="description"]', { name: 'description', content: description });
    upsertLink('link[rel="canonical"]', { rel: 'canonical', href: canonicalUrl });
    upsertLink('link[rel="alternate"][hreflang="en"]', { rel: 'alternate', hreflang: 'en', href: enUrl });
    upsertLink('link[rel="alternate"][hreflang="hi"]', { rel: 'alternate', hreflang: 'hi', href: hiUrl });
    upsertLink('link[rel="alternate"][hreflang="x-default"]', { rel: 'alternate', hreflang: 'x-default', href: enUrl });

    // Open Graph
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: title });
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: description });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    upsertMeta('meta[property="og:locale"]', { property: 'og:locale', content: language === 'hi' ? 'hi_IN' : 'en_IN' });

    // Twitter Card
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title });
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description });
  }, [title, description, language, basePath]);
}
