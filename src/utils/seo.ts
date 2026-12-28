import type { Destination, SiteSettings } from '../types/odyssey';

export const SITE_BASE_URL = 'https://odysseytur.com.br';
export const DEFAULT_OG_IMAGE_PATH = '/src/assets/images/hero_odyssey_coast_1797968792694.jpg';
export const DEFAULT_LOGO_PATH = '/assets/aistudio/logo_azul_sem_fundo_7bdf813d.png';
export const DEFAULT_INSTAGRAM_URL = 'https://www.instagram.com/odysseytur.viagens/';
export const DEFAULT_FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61596777734489';
export const DEFAULT_WHATSAPP_CHANNEL_URL = 'https://whatsapp.com/channel/0029Vb9BskCKbYMSfdYsDq3w';

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  robots: string;
  ogType: 'website' | 'article';
  imagePath: string;
  imageAlt: string;
  breadcrumbName: string;
}

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

export const HOME_SEO_TITLE = 'Odyssey Tur — Agência de Viagens em Presidente Prudente, SP';
export const HOME_SEO_DESCRIPTION =
  'Agência de viagens em Presidente Prudente e para todo o Brasil. Pacotes, passagens, hotéis, cruzeiros, parques e excursões com atendimento via WhatsApp.';

const STATIC_ROUTE_META: Record<string, RouteSeoMeta> = {
  '/': {
    title: HOME_SEO_TITLE,
    description: HOME_SEO_DESCRIPTION,
    canonicalPath: '/',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'website',
    imagePath: DEFAULT_OG_IMAGE_PATH,
    imageAlt: 'Odyssey Tur — Agência de Viagens em Presidente Prudente, SP',
    breadcrumbName: 'Início',
  },
  '/destinos': {
    title: 'Destinos Nacionais e Internacionais | Odyssey Tur',
    description:
      'Explore destinos no Brasil e no mundo com curadoria da Odyssey Tur em Presidente Prudente. Roteiros planejados, melhor época e atendimento personalizado.',
    canonicalPath: '/destinos',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'website',
    imagePath: DEFAULT_OG_IMAGE_PATH,
    imageAlt: 'Destinos nacionais e internacionais com a Odyssey Tur',
    breadcrumbName: 'Destinos',
  },
  '/experiencias': {
    title: 'Experiências de Viagem Personalizadas | Odyssey Tur',
    description:
      'Roteiros em família, lua de mel, aventura e viagens internacionais sob medida com a Odyssey Tur em Presidente Prudente e atendimento online.',
    canonicalPath: '/experiencias',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'website',
    imagePath: '/src/assets/images/exp_guide_balloon_1798157730949.jpg',
    imageAlt: 'Experiências de viagem personalizadas — Odyssey Tur',
    breadcrumbName: 'Experiências',
  },
  '/parques': {
    title: 'Parques Temáticos e Ingressos Disney e Universal | Odyssey Tur',
    description:
      'Ingressos e roteiros para Disney, Universal, SeaWorld, Beto Carrero, Thermas dos Laranjais e Acqualinda com suporte da Odyssey Tur.',
    canonicalPath: '/parques',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'website',
    imagePath: '/src/assets/images/park_hero_castle_fireworks_1798154597139.jpg',
    imageAlt: 'Ingressos e pacotes para parques temáticos — Odyssey Tur',
    breadcrumbName: 'Parques',
  },
  '/cruzeiros': {
    title: 'Cruzeiros Disney, Costa e MSC | Odyssey Tur',
    description:
      'Reserve seu cruzeiro Disney, Costa ou MSC com orientação sobre cabines, pacotes e seguro viagem pela Odyssey Tur em Presidente Prudente.',
    canonicalPath: '/cruzeiros',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'website',
    imagePath: '/src/assets/images/cruise_disney_ship_1798197691174.jpg',
    imageAlt: 'Cruzeiros Disney, Costa e MSC — Odyssey Tur',
    breadcrumbName: 'Cruzeiros',
  },
  '/excursoes': {
    title: 'Excursões Saindo de Presidente Prudente e Região | Odyssey Tur',
    description:
      'Confira o calendário de excursões da Odyssey Tur com saídas programadas, parques aquáticos, viagens em grupo e reservas rápidas pelo WhatsApp.',
    canonicalPath: '/excursoes',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'website',
    imagePath: '/src/assets/images/excursion_hero_road_1798315512150.jpg',
    imageAlt: 'Excursões e saídas em grupo — Odyssey Tur',
    breadcrumbName: 'Excursões',
  },
  '/sobre': {
    title: 'Sobre a Odyssey Tur — Agência de Viagens em Presidente Prudente',
    description:
      'Conheça a Odyssey Tur, agência de viagens em Presidente Prudente, SP, com atendimento digital para todo o Brasil e portfólio completo.',
    canonicalPath: '/sobre',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'website',
    imagePath: DEFAULT_OG_IMAGE_PATH,
    imageAlt: 'Sobre a Odyssey Tur',
    breadcrumbName: 'Sobre',
  },
  '/contato': {
    title: 'Contato e WhatsApp | Odyssey Tur Presidente Prudente',
    description:
      'Fale com a Odyssey Tur pelo WhatsApp, e-mail ou redes sociais. Atendimento para viagens em Presidente Prudente, SP e em todo o Brasil.',
    canonicalPath: '/contato',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'website',
    imagePath: DEFAULT_OG_IMAGE_PATH,
    imageAlt: 'Contato Odyssey Tur',
    breadcrumbName: 'Contato',
  },
  '/planeje-sua-viagem': {
    title: 'Planeje sua Viagem e Peça Orçamento | Odyssey Tur',
    description:
      'Solicite seu roteiro e orçamento personalizado de passagens, hotéis, pacotes, cruzeiros ou excursões com a equipe da Odyssey Tur.',
    canonicalPath: '/planeje-sua-viagem',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'website',
    imagePath: DEFAULT_OG_IMAGE_PATH,
    imageAlt: 'Planeje sua viagem com a Odyssey Tur',
    breadcrumbName: 'Planeje sua viagem',
  },
  '/privacidade': {
    title: 'Política de Privacidade | Odyssey Tur',
    description:
      'Saiba como a Odyssey Tur trata e protege seus dados pessoais nos formulários e canais digitais de atendimento.',
    canonicalPath: '/privacidade',
    robots: 'index, follow',
    ogType: 'website',
    imagePath: DEFAULT_OG_IMAGE_PATH,
    imageAlt: 'Política de Privacidade Odyssey Tur',
    breadcrumbName: 'Privacidade',
  },
  '/termos': {
    title: 'Termos de Uso | Odyssey Tur',
    description:
      'Consulte os termos de uso do site e das informações sobre viagens, pacotes, cruzeiros e excursões da Odyssey Tur.',
    canonicalPath: '/termos',
    robots: 'index, follow',
    ogType: 'website',
    imagePath: DEFAULT_OG_IMAGE_PATH,
    imageAlt: 'Termos de Uso Odyssey Tur',
    breadcrumbName: 'Termos',
  },
  '/admin': {
    title: 'Área Administrativa | Odyssey Tur',
    description: 'Painel interno de gestão da Odyssey Tur.',
    canonicalPath: '/admin',
    robots: 'noindex, nofollow',
    ogType: 'website',
    imagePath: DEFAULT_OG_IMAGE_PATH,
    imageAlt: 'Odyssey Tur',
    breadcrumbName: 'Admin',
  },
};

export function normalizeCanonicalPath(pathname: string): string {
  const clean = pathname.trim().replace(/\/+$/, '');
  if (!clean) return '/';
  if (clean === '/excursões' || clean === '/excurs%C3%B5es') return '/excursoes';
  return clean.startsWith('/') ? clean : `/${clean}`;
}

export function toAbsoluteUrl(pathOrUrl: string, baseUrl: string = SITE_BASE_URL): string {
  const value = (pathOrUrl || '').trim();
  if (!value) return `${baseUrl.replace(/\/+$/, '')}/`;
  if (/^https?:\/\//i.test(value)) return value;
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const cleanPath = value.startsWith('/') ? value : `/${value}`;
  return `${cleanBase}${cleanPath}`;
}

export function truncateDescription(text: string, maxLength: number = 158): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLength) return normalized;
  const sliced = normalized.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const cut = lastSpace > 90 ? sliced.slice(0, lastSpace) : sliced;
  return `${cut.replace(/[.,;:\s-]+$/, '')}…`;
}

export function resolveRouteSeo(
  pathname: string,
  settings: Partial<SiteSettings> = {},
  destination?: Destination | null,
): RouteSeoMeta {
  const normalized = normalizeCanonicalPath(pathname);

  if (normalized === '/') {
    const customTitle = settings.seoTitle?.trim();
    const customDesc = settings.seoDescription?.trim();
    const isLegacyDefaultTitle =
      customTitle === 'Odyssey Tur — Destinos, Experiências e Viagens Planejadas';
    const isLegacyDefaultDesc =
      customDesc ===
      'Descubra destinos nacionais e internacionais, experiências personalizadas, parques temáticos, cruzeiros e excursões com a Odyssey Tur.';
    return {
      ...STATIC_ROUTE_META['/'],
      title: customTitle && !isLegacyDefaultTitle ? customTitle : HOME_SEO_TITLE,
      description:
        customDesc && !isLegacyDefaultDesc
          ? truncateDescription(customDesc)
          : HOME_SEO_DESCRIPTION,
    };
  }

  if (normalized.startsWith('/destinos/') && destination) {
    const placeLabel = destination.country
      ? `${destination.name} (${destination.country})`
      : destination.name;
    const rawDesc =
      destination.seoDescription?.trim() ||
      destination.excerpt?.trim() ||
      destination.description?.trim() ||
      `Planeje sua viagem para ${placeLabel} com a Odyssey Tur em Presidente Prudente. Dicas de roteiro, melhor época e atendimento via WhatsApp.`;
    return {
      title:
        destination.seoTitle?.trim() ||
        `${destination.name}: Viagem e Roteiro | Odyssey Tur`,
      description: truncateDescription(rawDesc),
      canonicalPath: `/destinos/${destination.slug}`,
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      ogType: 'article',
      imagePath: destination.coverImage || DEFAULT_OG_IMAGE_PATH,
      imageAlt: `${placeLabel} — roteiro e viagem com a Odyssey Tur`,
      breadcrumbName: destination.name,
    };
  }

  return (
    STATIC_ROUTE_META[normalized] || {
      ...STATIC_ROUTE_META['/'],
      canonicalPath: normalized,
    }
  );
}

export function buildBreadcrumbs(
  pathname: string,
  destination?: Destination | null,
): BreadcrumbEntry[] {
  const normalized = normalizeCanonicalPath(pathname);
  const items: BreadcrumbEntry[] = [{ name: 'Início', path: '/' }];

  if (normalized === '/' || normalized === '/admin') return items;

  if (normalized.startsWith('/destinos/') && destination) {
    items.push({ name: 'Destinos', path: '/destinos' });
    items.push({ name: destination.name, path: `/destinos/${destination.slug}` });
    return items;
  }

  const meta = STATIC_ROUTE_META[normalized];
  if (meta) {
    items.push({ name: meta.breadcrumbName, path: meta.canonicalPath });
  }
  return items;
}

function isSafeHttpUrl(url?: string): url is string {
  if (!url) return false;
  return /^https?:\/\//i.test(url.trim());
}

export function buildStructuredDataGraph(
  pathname: string,
  settings: Partial<SiteSettings> = {},
  destination?: Destination | null,
): Record<string, unknown> {
  const normalized = normalizeCanonicalPath(pathname);
  const meta = resolveRouteSeo(normalized, settings, destination);
  const canonicalUrl = toAbsoluteUrl(meta.canonicalPath);
  const logoUrl = isSafeHttpUrl(settings.logoUrl)
    ? settings.logoUrl
    : toAbsoluteUrl(DEFAULT_LOGO_PATH);

  const sameAs = [
    isSafeHttpUrl(settings.instagramUrl) ? settings.instagramUrl.trim() : DEFAULT_INSTAGRAM_URL,
    isSafeHttpUrl(settings.facebookUrl) ? settings.facebookUrl.trim() : DEFAULT_FACEBOOK_URL,
    isSafeHttpUrl(settings.vipGroupUrl) ? settings.vipGroupUrl.trim() : DEFAULT_WHATSAPP_CHANNEL_URL,
  ].filter((url, idx, arr) => arr.indexOf(url) === idx);

  const phone = (settings.whatsappNumber || '').trim();
  const email = (settings.contactEmail || 'contato@odysseytur.com.br').trim();
  const cnpj = (settings.cnpj || '70.922.137/0001-89').trim() || '70.922.137/0001-89';
  const cadasturNumber = (settings.cadasturNumber || '').trim();

  const travelAgency: Record<string, unknown> = {
    '@type': 'TravelAgency',
    '@id': `${SITE_BASE_URL}/#travelagency`,
    name: 'Odyssey Tur',
    alternateName: 'Odyssey Tur Viagens',
    url: `${SITE_BASE_URL}/`,
    logo: logoUrl,
    image: toAbsoluteUrl(DEFAULT_OG_IMAGE_PATH),
    description: HOME_SEO_DESCRIPTION,
    taxID: cnpj,
    email,
    ...(cadasturNumber
      ? {
          identifier: {
            '@type': 'PropertyValue',
            name: 'Cadastur',
            value: cadasturNumber,
          },
        }
      : {}),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Presidente Prudente',
      addressRegion: 'SP',
      addressCountry: 'BR',
    },
    areaServed: [
      { '@type': 'City', name: 'Presidente Prudente' },
      { '@type': 'AdministrativeArea', name: 'Oeste Paulista' },
      { '@type': 'State', name: 'São Paulo' },
      { '@type': 'Country', name: 'Brasil' },
    ],
    sameAs,
    priceRange: '$$',
    knowsLanguage: 'pt-BR',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Serviços de Viagem Odyssey Tur',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'Pacotes de viagem nacionais e internacionais' },
        },
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'Passagens aéreas e hospedagens' },
        },
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'Cruzeiros Disney, Costa e MSC' },
        },
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'Ingressos para parques temáticos e aquáticos' },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Excursões com saídas de Presidente Prudente e região',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'Seguro viagem, transfers e chips internacionais' },
        },
      ],
    },
  };

  if (phone) {
    travelAgency.telephone = phone;
    travelAgency.contactPoint = {
      '@type': 'ContactPoint',
      telephone: phone,
      contactType: 'customer service',
      areaServed: 'BR',
      availableLanguage: 'Portuguese',
    };
  }

  const graph: Record<string, unknown>[] = [
    travelAgency,
    {
      '@type': 'WebSite',
      '@id': `${SITE_BASE_URL}/#website`,
      url: `${SITE_BASE_URL}/`,
      name: 'Odyssey Tur',
      alternateName: 'Odyssey Tur — Agência de Viagens em Presidente Prudente',
      inLanguage: 'pt-BR',
      publisher: { '@id': `${SITE_BASE_URL}/#travelagency` },
    },
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: 'pt-BR',
      isPartOf: { '@id': `${SITE_BASE_URL}/#website` },
      about: { '@id': `${SITE_BASE_URL}/#travelagency` },
    },
  ];

  const breadcrumbs = buildBreadcrumbs(normalized, destination);
  if (breadcrumbs.length > 1) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbs.map((entry, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: entry.name,
        item: toAbsoluteUrl(entry.path),
      })),
    });
  }

  if (normalized.startsWith('/destinos/') && destination) {
    graph.push({
      '@type': 'TouristDestination',
      name: destination.name,
      description: meta.description,
      image: toAbsoluteUrl(destination.coverImage || DEFAULT_OG_IMAGE_PATH),
      url: canonicalUrl,
      ...(destination.country
        ? {
            address: {
              '@type': 'PostalAddress',
              addressCountry: destination.country,
            },
          }
        : {}),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
