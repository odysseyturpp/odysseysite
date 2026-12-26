import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useOdyssey } from '../context/OdysseyContext';
import {
  buildStructuredDataGraph,
  normalizeCanonicalPath,
  resolveRouteSeo,
  toAbsoluteUrl,
} from '../utils/seo';

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(id: string, data: Record<string, unknown>): void {
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export const SeoHead: React.FC = () => {
  const { pathname } = useLocation();
  const { settings, destinations } = useOdyssey();

  useEffect(() => {
    const normalized = normalizeCanonicalPath(pathname);
    const slug = normalized.startsWith('/destinos/')
      ? decodeURIComponent(normalized.slice('/destinos/'.length))
      : '';
    const destination = slug
      ? destinations.find((d) => d.slug === slug) || null
      : null;

    const meta = resolveRouteSeo(normalized, settings, destination);
    const canonicalUrl = toAbsoluteUrl(meta.canonicalPath);
    const imageUrl = toAbsoluteUrl(meta.imagePath);

    document.title = meta.title;
    upsertCanonical(canonicalUrl);
    upsertMeta('name', 'description', meta.description);
    upsertMeta('name', 'robots', meta.robots);
    upsertMeta('name', 'geo.region', 'BR-SP');
    upsertMeta('name', 'geo.placename', 'Presidente Prudente');

    upsertMeta('property', 'og:locale', 'pt_BR');
    upsertMeta('property', 'og:site_name', 'Odyssey Tur');
    upsertMeta('property', 'og:type', meta.ogType);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', imageUrl);
    upsertMeta('property', 'og:image:alt', meta.imageAlt);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', imageUrl);

    if (normalized !== '/admin') {
      upsertJsonLd(
        'odyssey-ld-json',
        buildStructuredDataGraph(normalized, settings, destination),
      );
    }
  }, [pathname, settings, destinations]);

  return null;
};
