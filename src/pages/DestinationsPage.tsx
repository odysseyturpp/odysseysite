import React, { useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Search, ShoppingBag, X } from 'lucide-react';
import { useOdyssey } from '../context/OdysseyContext';
import { DestinationAtlasCard } from '../components/DestinationAtlasCard';
import {
  CONTINENT_META,
  CONTINENTS_ORDER,
  ContinentKey,
  getContinentForRegion,
} from '../data/worldAtlasDestinations';
import { Destination } from '../types/odyssey';
import { isValidHttpUrl } from '../utils/whatsapp';

type FilterScope = 'Todos' | ContinentKey | 'Brasil' | 'Caribe' | 'Oriente Médio';

const FILTER_TABS: FilterScope[] = [
  'Todos',
  'América do Sul',
  'América do Norte',
  'Europa',
  'Ásia',
  'África',
  'Oceania',
  'Brasil',
];

function isValidFilterScope(val: string | null): val is FilterScope {
  if (!val) return false;
  return (
    val === 'Todos' ||
    val === 'Brasil' ||
    val === 'Caribe' ||
    val === 'Oriente Médio' ||
    CONTINENTS_ORDER.includes(val as ContinentKey)
  );
}

const FLAGSHIP_SLUGS = new Set([
  'rio-de-janeiro',
  'fernando-de-noronha',
  'machu-picchu',
  'nova-york',
  'cancun',
  'londres',
  'santorini',
  'paris',
  'bali',
  'maldivas',
  'toquio',
  'cairo-e-piramides',
  'cidade-do-cabo',
  'sydney',
]);

/** Sort destinations so flagship & authentic photography appear first inside each continent chapter. */
function sortPhotoFirst(list: Destination[]): Destination[] {
  return [...list].sort((a, b) => {
    const aHas = a.coverImage ? 1 : 0;
    const bHas = b.coverImage ? 1 : 0;
    if (aHas !== bHas) return bHas - aHas;
    const aFlag = FLAGSHIP_SLUGS.has(a.slug) ? 1 : 0;
    const bFlag = FLAGSHIP_SLUGS.has(b.slug) ? 1 : 0;
    if (aFlag !== bFlag) return bFlag - aFlag;
    const aFeat = a.featured ? 1 : 0;
    const bFeat = b.featured ? 1 : 0;
    if (aFeat !== bFeat) return bFeat - aFeat;
    return a.name.localeCompare(b.name, 'pt-BR');
  });
}

export const DestinationsPage: React.FC = () => {
  const { destinations, settings } = useOdyssey();
  const [searchParams, setSearchParams] = useSearchParams();
  const catalogTopRef = useRef<HTMLDivElement>(null);

  const rawParam = searchParams.get('continente') || searchParams.get('regiao');
  const initialScope: FilterScope =
    rawParam === 'Todas'
      ? 'Todos'
      : isValidFilterScope(rawParam)
      ? rawParam
      : 'Todos';

  const [activeScope, setActiveScope] = useState<FilterScope>(initialScope);
  const [countryFilter, setCountryFilter] = useState('Todos');
  const [experienceFilter, setExperienceFilter] = useState('Todas');
  const [queryText, setQueryText] = useState('');

  const publishedDestinations = useMemo(
    () => destinations.filter((d) => d.published),
    [destinations],
  );

  const continentCounts = useMemo(() => {
    const counts: Record<ContinentKey, number> = {
      'América do Sul': 0,
      'América do Norte': 0,
      Europa: 0,
      Ásia: 0,
      África: 0,
      Oceania: 0,
    };
    for (const d of publishedDestinations) {
      counts[getContinentForRegion(d.region)] += 1;
    }
    return counts;
  }, [publishedDestinations]);

  const illustratedCount = useMemo(
    () => publishedDestinations.filter((d) => Boolean(d.coverImage)).length,
    [publishedDestinations],
  );

  const matchesScope = (d: Destination, scope: FilterScope): boolean => {
    if (scope === 'Todos') return true;
    if (scope === 'Brasil' || scope === 'Caribe' || scope === 'Oriente Médio') {
      return d.region === scope;
    }
    return getContinentForRegion(d.region) === scope;
  };

  const scopedDestinations = useMemo(
    () => publishedDestinations.filter((d) => matchesScope(d, activeScope)),
    [publishedDestinations, activeScope],
  );

  const availableCountries = useMemo(
    () => ['Todos', ...Array.from(new Set(scopedDestinations.map((d) => d.country))).sort()],
    [scopedDestinations],
  );

  const availableExperiences = useMemo(() => {
    const set = new Set<string>();
    for (const d of publishedDestinations) {
      for (const exp of d.experiences || []) set.add(exp);
    }
    return ['Todas', ...Array.from(set).sort()];
  }, [publishedDestinations]);

  const filtered = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return sortPhotoFirst(
      scopedDestinations.filter((d) => {
        if (countryFilter !== 'Todos' && d.country !== countryFilter) return false;
        if (
          experienceFilter !== 'Todas' &&
          !(d.experiences || []).includes(experienceFilter)
        ) {
          return false;
        }
        if (
          q &&
          !`${d.name} ${d.country} ${d.region} ${getContinentForRegion(d.region)} ${d.excerpt}`
            .toLowerCase()
            .includes(q)
        ) {
          return false;
        }
        return true;
      }),
    );
  }, [scopedDestinations, countryFilter, experienceFilter, queryText]);

  const isGroupedMode =
    activeScope === 'Todos' &&
    countryFilter === 'Todos' &&
    experienceFilter === 'Todas' &&
    queryText.trim() === '';

  const groupedContinents = useMemo(() => {
    return CONTINENTS_ORDER.map((continent) => {
      const items = sortPhotoFirst(
        publishedDestinations.filter((d) => getContinentForRegion(d.region) === continent),
      );
      return {
        meta: CONTINENT_META[continent],
        items,
      };
    }).filter((group) => group.items.length > 0);
  }, [publishedDestinations]);

  const handleScopeChange = (next: FilterScope, scrollToCatalog = false) => {
    setActiveScope(next);
    setCountryFilter('Todos');
    if (next === 'Todos') {
      setSearchParams({}, { replace: true });
    } else if (next === 'Brasil' || next === 'Caribe' || next === 'Oriente Médio') {
      setSearchParams({ regiao: next }, { replace: true });
    } else {
      setSearchParams({ continente: next }, { replace: true });
    }
    if (scrollToCatalog && catalogTopRef.current) {
      const top = catalogTopRef.current.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const resetFilters = () => {
    setActiveScope('Todos');
    setCountryFilter('Todos');
    setExperienceFilter('Todas');
    setQueryText('');
    setSearchParams({}, { replace: true });
  };

  const activeContinentMeta = CONTINENTS_ORDER.includes(activeScope as ContinentKey)
    ? CONTINENT_META[activeScope as ContinentKey]
    : null;

  const hasActiveFilter =
    activeScope !== 'Todos' ||
    countryFilter !== 'Todos' ||
    experienceFilter !== 'Todas' ||
    queryText.trim() !== '';

  const mainStoreUrl =
    [
      settings.storePackagesUrl,
      settings.storeFlightsUrl,
      settings.storeHotelsUrl,
      settings.storeCruisesUrl,
      settings.storeParksUrl,
      settings.storeTransfersUrl,
    ].find((url) => isValidHttpUrl(url)) || '';

  return (
    <div className="pt-20 ocean-canvas text-white min-h-screen">
      {/* Atlas Hero Header */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-0 w-[680px] h-[680px] rounded-full bg-[#1C5E7D]/20 blur-3xl"
        />
        <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12 pt-8 sm:pt-11 lg:pt-14 pb-8 lg:pb-10 space-y-6 lg:space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-2.5 sm:space-y-3 max-w-4xl">
              <p className="text-xs font-medium tracking-[0.16em] text-[#DFC18C]">
                Atlas Mundial Odyssey Tur
              </p>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] text-white leading-[1.06] [text-wrap:balance]">
                Seis continentes. Os destinos mais desejados do mundo.
              </h1>
              <p className="text-sm sm:text-base text-[#DCE8ED]/80 max-w-2xl leading-relaxed">
                Explore nossa seleção organizada por continente com pelo menos 10 destinos
                essenciais em cada região, melhor época de visita e guias completos.
              </p>
            </div>

            <div className="flex items-center gap-3 text-xs sm:text-sm text-[#DCE8ED]/80 tabular-nums shrink-0">
              <span>{CONTINENTS_ORDER.length} continentes</span>
              <span aria-hidden="true" className="text-[#DFC18C]">·</span>
              <span>{publishedDestinations.length} destinos</span>
              <span aria-hidden="true" className="text-[#DFC18C]">·</span>
              <span>{illustratedCount} fotografados</span>
            </div>
          </div>

          {/* Interactive 6-Continent Visual Quick-Jump Strip */}
          <div className="grid grid-flow-col auto-cols-[62vw] sm:auto-cols-[38vw] lg:auto-cols-auto lg:grid-flow-row lg:grid-cols-6 gap-3 sm:gap-4 overflow-x-auto no-scrollbar -mx-6 px-6 lg:mx-0 lg:px-0 pb-1 snap-x snap-mandatory">
            {CONTINENTS_ORDER.map((continent) => {
              const meta = CONTINENT_META[continent];
              const isSelected = activeScope === continent;
              return (
                <button
                  key={continent}
                  type="button"
                  onClick={() => handleScopeChange(continent, true)}
                  className={`group relative snap-start h-[120px] sm:h-[136px] rounded-2xl overflow-hidden text-left border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A69] ${
                    isSelected
                      ? 'border-[#B99A69] ring-1 ring-[#B99A69]/60 -translate-y-0.5'
                      : 'border-white/15 hover:border-white/45 hover:-translate-y-0.5'
                  }`}
                >
                  <img
                    src={meta.coverImage}
                    alt={meta.label}
                    loading="eager"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#04141F]/96 via-[#04141F]/58 to-[#04141F]/18"
                  />
                  <div className="relative z-10 h-full p-4 flex flex-col justify-end space-y-0.5">
                    <p className="text-[11px] font-semibold text-[#DFC18C] tabular-nums">
                      {continentCounts[continent]} destinos
                    </p>
                    <p className="font-display text-lg text-white leading-tight whitespace-nowrap">
                      {meta.shortLabel}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filter Toolbar (sticky on desktop only to respect mobile viewport space) */}
      <div
        ref={catalogTopRef}
        className="lg:sticky lg:top-20 z-30 bg-[#072132]/92 backdrop-blur-xl border-b border-white/10"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-3.5 sm:py-4 space-y-3">
          <div
            className="flex flex-nowrap lg:flex-wrap gap-2 overflow-x-auto no-scrollbar -mx-6 px-6 lg:mx-0 lg:px-0 pb-0.5"
            role="tablist"
            aria-label="Filtrar por continente"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeScope === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleScopeChange(tab)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors border ${
                    active
                      ? 'bg-[#B99A69] text-[#092B40] border-[#B99A69]'
                      : 'bg-white/[0.06] text-[#DCE8ED] border-white/15 hover:bg-white/12 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-12 gap-2.5 sm:gap-3 items-center">
            <div className={`col-span-2 relative ${hasActiveFilter ? 'md:col-span-5' : 'md:col-span-6'}`}>
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#DCE8ED]/55"
              />
              <label htmlFor="dest-search" className="sr-only">
                Buscar destinos
              </label>
              <input
                id="dest-search"
                type="search"
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                placeholder="Buscar destino, país ou continente..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.07] border border-white/15 text-sm text-white placeholder:text-[#DCE8ED]/50 focus:border-[#B99A69] focus:outline-none"
              />
            </div>

            <div className="col-span-1 md:col-span-3">
              <label htmlFor="country-filter" className="sr-only">
                Filtrar por país
              </label>
              <select
                id="country-filter"
                value={countryFilter}
                onChange={(e) => setCountryFilter(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#0A2B40] border border-white/15 text-xs sm:text-sm text-white focus:border-[#B99A69] focus:outline-none"
              >
                {availableCountries.map((c) => (
                  <option key={c} value={c} className="bg-[#092B40] text-white">
                    {c === 'Todos' ? 'Todos os países' : c}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-1 md:col-span-3">
              <label htmlFor="exp-filter" className="sr-only">
                Filtrar por experiência
              </label>
              <select
                id="exp-filter"
                value={experienceFilter}
                onChange={(e) => setExperienceFilter(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#0A2B40] border border-white/15 text-xs sm:text-sm text-white focus:border-[#B99A69] focus:outline-none"
              >
                {availableExperiences.map((exp) => (
                  <option key={exp} value={exp} className="bg-[#092B40] text-white">
                    {exp === 'Todas' ? 'Experiências' : exp}
                  </option>
                ))}
              </select>
            </div>

            {hasActiveFilter && (
              <div className="col-span-2 md:col-span-1 flex md:justify-end">
                <button
                  type="button"
                  onClick={resetFilters}
                  aria-label="Limpar filtros"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#DFC18C] hover:text-white py-2 whitespace-nowrap"
                >
                  <X size={14} />
                  Limpar
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12 sm:py-16 lg:py-20 space-y-20 lg:space-y-24">
        {isGroupedMode ? (
          groupedContinents.map(({ meta, items }, groupIdx) => {
            const heroPair = items.slice(0, 2);
            const rest = items.slice(2);
            return (
              <section
                key={meta.key}
                id={`continente-${meta.key.toLowerCase().replace(/\s+/g, '-')}`}
                className="space-y-6 lg:space-y-8 scroll-mt-44"
              >
                {/* Continent Editorial Banner */}
                <div className="relative h-[230px] sm:h-[290px] lg:h-[330px] rounded-[30px] overflow-hidden border border-white/12">
                  <img
                    src={meta.coverImage}
                    alt={`${meta.label} — destinos Odyssey Tur`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-[#04141F]/92 via-[#04141F]/58 to-[#04141F]/18"
                  />
                  <div className="relative z-10 h-full p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
                    <div className="flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-[#B99A69] tabular-nums">
                      <span>0{groupIdx + 1}.</span>
                      <span aria-hidden="true">·</span>
                      <span>{meta.coordinates}</span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                      <div className="space-y-2 max-w-2xl">
                        <h2 className="font-display text-3xl sm:text-5xl text-white leading-[1.05]">
                          {meta.label}
                        </h2>
                        <p className="text-sm sm:text-base text-[#DCE8ED]/88 leading-relaxed">
                          {meta.subtitle}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleScopeChange(meta.key, true)}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/12 backdrop-blur-md border border-white/25 text-white text-xs sm:text-sm font-semibold hover:bg-[#B99A69] hover:border-[#B99A69] hover:text-[#092B40] transition-colors whitespace-nowrap shrink-0 w-fit"
                      >
                        Ver {items.length} destinos
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Top 2 Hero Photo Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
                  {heroPair.map((dest, idx) => (
                    <DestinationAtlasCard
                      key={dest.id}
                      destination={dest}
                      variant="hero"
                      index={idx + 1}
                    />
                  ))}
                </div>

                {/* Remaining Destinations Grid (4-col desktop, 2-col mobile) */}
                {rest.length > 0 && (
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                    {rest.map((dest, idx) => (
                      <DestinationAtlasCard
                        key={dest.id}
                        destination={dest}
                        variant="standard"
                        index={idx + 3}
                      />
                    ))}
                  </div>
                )}
              </section>
            );
          })
        ) : (
          <section className="space-y-8">
            {activeContinentMeta && (
              <div className="relative h-[220px] sm:h-[270px] rounded-[30px] overflow-hidden border border-white/12">
                <img
                  src={activeContinentMeta.coverImage}
                  alt={activeContinentMeta.label}
                  loading="eager"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-[#04141F]/92 via-[#04141F]/55 to-[#04141F]/15"
                />
                <div className="relative z-10 h-full p-7 sm:p-10 flex flex-col justify-end space-y-2">
                  <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69] tabular-nums">
                    {activeContinentMeta.coordinates} · {filtered.length}{' '}
                    {filtered.length === 1 ? 'destino' : 'destinos'}
                  </p>
                  <h2 className="font-display text-3xl sm:text-5xl text-white leading-[1.06]">
                    {activeContinentMeta.label}
                  </h2>
                  <p className="text-sm sm:text-base text-[#DCE8ED]/88 max-w-2xl">
                    {activeContinentMeta.subtitle}
                  </p>
                </div>
              </div>
            )}

            <div className="flex items-baseline justify-between text-xs text-[#DCE8ED]/70 tabular-nums border-b border-white/10 pb-3">
              <span>
                {filtered.length}{' '}
                {filtered.length === 1 ? 'destino encontrado' : 'destinos encontrados'}
                {activeScope !== 'Todos' ? ` em ${activeScope}` : ''}
              </span>
              {activeScope !== 'Todos' && (
                <button
                  type="button"
                  onClick={() => handleScopeChange('Todos')}
                  className="text-[#B99A69] hover:text-white font-semibold"
                >
                  Ver todos os continentes
                </button>
              )}
            </div>

            {filtered.length === 0 ? (
              <div className="ocean-glass-panel rounded-3xl py-20 px-6 text-center space-y-4">
                <p className="font-display text-2xl sm:text-3xl text-white">
                  Nenhum destino corresponde aos filtros selecionados.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-7 py-3.5 rounded-full bg-[#B99A69] text-[#092B40] text-sm font-semibold hover:bg-white transition-colors"
                >
                  Explorar todos os continentes
                </button>
              </div>
            ) : (
              <>
                {filtered.length >= 2 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
                    {filtered.slice(0, 2).map((dest, idx) => (
                      <DestinationAtlasCard
                        key={dest.id}
                        destination={dest}
                        variant="hero"
                        index={idx + 1}
                      />
                    ))}
                  </div>
                )}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                  {(filtered.length >= 2 ? filtered.slice(2) : filtered).map((dest, idx) => (
                    <DestinationAtlasCard
                      key={dest.id}
                      destination={dest}
                      variant="standard"
                      index={(filtered.length >= 2 ? 3 : 1) + idx}
                    />
                  ))}
                </div>
              </>
            )}
          </section>
        )}

        {/* Closing Action Band */}
        <section className="ocean-glass-panel-strong rounded-[32px] p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">
              Curadoria Odyssey Tur
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-white leading-[1.12]">
              Não decidiu o continente ainda? A gente desenha o roteiro com você.
            </h2>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            {mainStoreUrl && (
              <a
                href={mainStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#B99A69] text-[#092B40] text-sm font-semibold hover:bg-white transition-colors"
              >
                <ShoppingBag size={16} />
                Acessar site de compras
                <ArrowUpRight size={15} />
              </a>
            )}
            <Link
              to="/planeje-sua-viagem"
              className={`inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm font-semibold transition-colors ${
                mainStoreUrl
                  ? 'border border-white/30 text-white hover:bg-white/10'
                  : 'bg-[#B99A69] text-[#092B40] hover:bg-white'
              }`}
            >
              Planejar viagem personalizada
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};
