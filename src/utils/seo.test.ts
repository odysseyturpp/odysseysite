import assert from 'node:assert/strict';
import test from 'node:test';
import {
  HOME_SEO_TITLE,
  buildBreadcrumbs,
  buildStructuredDataGraph,
  normalizeCanonicalPath,
  resolveRouteSeo,
  toAbsoluteUrl,
  truncateDescription,
} from './seo.ts';

test('normalizeCanonicalPath removes trailing slashes and normalizes accented excursions route', () => {
  assert.equal(normalizeCanonicalPath('/'), '/');
  assert.equal(normalizeCanonicalPath('/cruzeiros/'), '/cruzeiros');
  assert.equal(normalizeCanonicalPath('/excursões'), '/excursoes');
  assert.equal(normalizeCanonicalPath('contato'), '/contato');
});

test('resolveRouteSeo upgrades legacy home title/description to Presidente Prudente local SEO', () => {
  const meta = resolveRouteSeo('/', {
    seoTitle: 'Odyssey Tur — Destinos, Experiências e Viagens Planejadas',
    seoDescription:
      'Descubra destinos nacionais e internacionais, experiências personalizadas, parques temáticos, cruzeiros e excursões com a Odyssey Tur.',
  });
  assert.equal(meta.title, HOME_SEO_TITLE);
  assert.match(meta.title, /Presidente Prudente/i);
  assert.match(meta.description, /Presidente Prudente/i);
  assert.ok(meta.description.length <= 160);
});

test('resolveRouteSeo marks /admin as noindex, nofollow', () => {
  const meta = resolveRouteSeo('/admin');
  assert.equal(meta.robots, 'noindex, nofollow');
  assert.equal(meta.canonicalPath, '/admin');
});

test('resolveRouteSeo and buildBreadcrumbs support destination detail pages', () => {
  const destination = {
    id: 'orlando',
    slug: 'orlando',
    name: 'Orlando',
    country: 'Estados Unidos',
    region: 'América do Norte' as const,
    excerpt: 'Parques Disney, Universal e roteiros em família com suporte completo.',
    description: 'Guia completo de Orlando com ingressos, hotéis e roteiro dia a dia.',
    coverImage: '/assets/destinations/orlando.jpg',
    featured: true,
    published: true,
  };
  const meta = resolveRouteSeo('/destinos/orlando', {}, destination);
  assert.match(meta.title, /Orlando/);
  assert.equal(meta.ogType, 'article');
  assert.equal(meta.imagePath, '/assets/destinations/orlando.jpg');

  const crumbs = buildBreadcrumbs('/destinos/orlando', destination);
  assert.deepEqual(
    crumbs.map((c) => c.path),
    ['/', '/destinos', '/destinos/orlando'],
  );
});

test('buildStructuredDataGraph emits valid TravelAgency for Presidente Prudente without fake street or ratings', () => {
  const ld = buildStructuredDataGraph('/', {
    whatsappNumber: '+55 18 99162-3351',
    contactEmail: 'contato@odysseytur.com.br',
  });
  const graph = ld['@graph'] as Record<string, unknown>[];
  const agency = graph.find((item) => item['@type'] === 'TravelAgency');
  assert.ok(agency);
  assert.equal(agency.name, 'Odyssey Tur');
  assert.equal(agency.taxID, '70.922.137/0001-89');
  assert.equal(agency.telephone, '+55 18 99162-3351');
  assert.equal('identifier' in agency, false);
  assert.equal('aggregateRating' in agency, false);
  const address = agency.address as Record<string, string>;
  assert.equal(address.addressLocality, 'Presidente Prudente');
  assert.equal(address.addressRegion, 'SP');
  assert.equal('streetAddress' in address, false);

  const ldWithCadastur = buildStructuredDataGraph('/', {
    cnpj: '70.922.137/0001-89',
    cadasturNumber: '12.345678.90.0001-0',
  });
  const graphWithCadastur = ldWithCadastur['@graph'] as Record<string, unknown>[];
  const agencyWithCadastur = graphWithCadastur.find((item) => item['@type'] === 'TravelAgency');
  assert.deepEqual(agencyWithCadastur?.identifier, {
    '@type': 'PropertyValue',
    name: 'Cadastur',
    value: '12.345678.90.0001-0',
  });
  assert.equal(toAbsoluteUrl('/cruzeiros'), 'https://odysseytur.com.br/cruzeiros');
  assert.ok(truncateDescription('a '.repeat(120)).length <= 158);
});
