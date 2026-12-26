import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  MessageCircle,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { useOdyssey } from '../context/OdysseyContext';
import {
  ADVENTURE_CHECKLIST,
  EXPERIENCE_CATEGORIES,
  EXPERIENCE_GUIDES,
  ExperienceCategory,
  ExperienceGuideItem,
  FAMILY_PLAYBOOK,
} from '../data/experienceGuideData';
import { CountryFieldGuide } from '../components/CountryFieldGuide';
import { ExperienceDetailDrawer } from '../components/ExperienceDetailDrawer';
import { buildWhatsappUrl } from '../utils/whatsapp';

const CHECKLIST_STORAGE_KEY = 'odyssey_exp_checklist_v1';

const GUIDE_SECTIONS = [
  { id: 'aventuras', label: 'Aventuras' },
  { id: 'familia', label: 'Em família' },
  { id: 'guia-paises', label: 'Apps e regras' },
  { id: 'checklist', label: 'Checklist' },
];

export const ExperiencesPage: React.FC = () => {
  const { settings } = useOdyssey();
  const [activeCategory, setActiveCategory] = useState<ExperienceCategory>('todas');
  const [query, setQuery] = useState('');
  const [selectedExp, setSelectedExp] = useState<ExperienceGuideItem | null>(null);
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [checkedIds]);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const filteredExperiences = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXPERIENCE_GUIDES.filter((item) => {
      const matchCat =
        activeCategory === 'todas' || item.category === activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      const haystack = [
        item.title,
        item.tagline,
        item.categoryLabel,
        ...item.spots.map((s) => `${s.place} ${s.country}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, query]);

  const showLeadLayout = activeCategory === 'todas' && !query.trim();
  const completedCount = checkedIds.filter((id) =>
    ADVENTURE_CHECKLIST.some((c) => c.id === id),
  ).length;
  const whatsappUrl = buildWhatsappUrl(
    settings.whatsappNumber,
    'Olá! Estava explorando o Guia de Experiências da Odyssey Tur e quero montar um roteiro personalizado.',
  );

  return (
    <div className="pt-20 bg-[#F7F4EE] text-[#1C2621] min-h-screen">
      {/* Band 1: Warm Archival Editorial Cover */}
      <section className="pt-12 pb-10 lg:pt-16 lg:pb-14">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left column: Magazine title & navigation */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-8 py-2">
              <div className="space-y-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#1D4D3D]">
                  Guia de campo Odyssey Tur · Edição internacional
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] text-[#1C2621] leading-[1.06] max-w-2xl">
                  Roteiros, aventuras e regras essenciais pelo mundo.
                </h1>
                <p className="text-base sm:text-lg text-[#4B5851] leading-relaxed max-w-xl">
                  Um guia visual para escolher onde fazer passeio de balão, rali 4x4,
                  esqui na neve, mergulho, rafting, parapente, salto de paraquedas e
                  trilhas — com roteiros em família, apps de cada país e regras locais.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  <a
                    href="#aventuras"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1D4D3D] text-white text-sm font-semibold hover:bg-[#14372B] transition-colors whitespace-nowrap"
                  >
                    Explorar o guia
                    <ArrowRight size={15} />
                  </a>
                  <Link
                    to="/planeje-sua-viagem"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#1C2621]/25 text-[#1C2621] text-sm font-semibold hover:bg-white transition-colors whitespace-nowrap"
                  >
                    Montar meu roteiro
                  </Link>
                </div>

                {/* Quick editorial chapter index */}
                <nav
                  aria-label="Seções do guia de experiências"
                  className="flex flex-nowrap sm:flex-wrap items-center gap-5 overflow-x-auto no-scrollbar -mx-6 px-6 sm:mx-0 sm:px-0 pt-5 border-t border-[#DBD3C4] text-xs font-semibold text-[#4B5851]"
                >
                  {GUIDE_SECTIONS.map((sec, idx) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="hover:text-[#1D4D3D] transition-colors whitespace-nowrap shrink-0 tabular-nums"
                    >
                      {String(idx + 1).padStart(2, '0')}. {sec.label}
                    </a>
                  ))}
                </nav>
              </div>
            </div>

            {/* Right column: Framed editorial cover photograph */}
            <figure className="lg:col-span-6 flex flex-col gap-2.5">
              <div className="relative flex-1 min-h-[280px] sm:min-h-[380px] lg:min-h-[430px] rounded-[28px] overflow-hidden bg-[#263830]">
                <img
                  src="/src/assets/images/exp_guide_balloon_1798157730949.jpg"
                  alt="Balões ao nascer do sol sobre os vales da Capadócia"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-xs font-serif italic text-[#5B6860] flex flex-wrap items-center justify-between gap-2 px-1">
                <span>Fig. 01 — Balonismo sobre os vales da Capadócia, Turquia.</span>
                <span className="not-italic font-sans text-[11px] text-[#6E7A72]">
                  Melhor luz: nascer do sol
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Operational utility hairline ribbon */}
          <div className="pt-6 border-t border-[#DBD3C4] grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm">
            <div>
              <p className="font-semibold text-[#1C2621] tabular-nums">
                10 modalidades guiadas
              </p>
              <p className="text-[#5B6860] text-xs mt-0.5">
                Balão, 4x4, esqui, mergulho, bote e mais
              </p>
            </div>
            <div>
              <p className="font-semibold text-[#1C2621] tabular-nums">
                8 guias de país
              </p>
              <p className="text-[#5B6860] text-xs mt-0.5">
                Apps reais, moeda, tomada e etiqueta
              </p>
            </div>
            <div>
              <p className="font-semibold text-[#1C2621]">
                Curadoria em família
              </p>
              <p className="text-[#5B6860] text-xs mt-0.5">
                De bebês a viagens com avós e netos
              </p>
            </div>
            <div>
              <p className="font-semibold text-[#1C2621]">
                Segurança e regras locais
              </p>
              <p className="text-[#5B6860] text-xs mt-0.5">
                Cuidados obrigatórios antes de embarcar
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Interactive Adventure & Travel Guide Catalog */}
      <section
        id="aventuras"
        className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-22 space-y-10 scroll-mt-20"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DBD3C4]">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#A86F24]">
              Catálogo ilustrado · Ar, água, neve e terra
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#1C2621] leading-[1.1]">
              Escolha a experiência e abra o guia completo.
            </h2>
          </div>

          {/* Search input */}
          <div className="relative w-full sm:w-80 shrink-0">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#69756E] pointer-events-none"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar balão, mergulho, Chile..."
              aria-label="Buscar experiência ou destino"
              className="w-full pl-11 pr-10 py-3 rounded-full bg-white border border-[#D3CBB9] text-sm text-[#1C2621] placeholder:text-[#69756E] focus:border-[#1D4D3D] focus:outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Limpar busca"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#5B6860] hover:text-[#1C2621]"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Segmented Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filtrar experiências por ambiente"
            className="flex gap-2 overflow-x-auto no-scrollbar pb-1 -mx-6 px-6 lg:mx-0 lg:px-0"
          >
            {EXPERIENCE_CATEGORIES.map((cat) => {
              const active = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#1D4D3D] text-white border-[#1D4D3D]'
                      : 'bg-transparent text-[#2B3831] border-[#D3CBB9] hover:border-[#1D4D3D]/60 hover:bg-white'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-[#5B6860] tabular-nums whitespace-nowrap">
            {filteredExperiences.length}{' '}
            {filteredExperiences.length === 1 ? 'experiência' : 'experiências'}
          </p>
        </div>

        {/* Cards Grid with Editorial Lead Story */}
        <AnimatePresence mode="wait">
          {filteredExperiences.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl bg-white border border-[#DBD3C4] p-12 text-center space-y-4"
            >
              <p className="font-display text-2xl text-[#1C2621]">
                Nenhuma experiência encontrada para essa busca.
              </p>
              <p className="text-sm text-[#5B6860]">
                Tente buscar por palavras como balão, rali, esqui, mergulho, bote ou neve.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('todas');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1D4D3D] text-white text-xs font-semibold hover:bg-[#14372B] transition-colors"
              >
                <RotateCcw size={13} />
                Ver todas as experiências
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={`${activeCategory}-${query}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
            >
              {filteredExperiences.map((item, idx) => {
                const isLead = showLeadLayout && idx === 0;
                return (
                  <article
                    key={item.id}
                    className={`group bg-white rounded-[24px] border border-[#E0D9CB] overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-lg hover:shadow-[#1C2621]/8 ${
                      isLead ? 'md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-12' : ''
                    }`}
                  >
                    {/* Media */}
                    <button
                      type="button"
                      onClick={() => setSelectedExp(item)}
                      className={`relative text-left overflow-hidden bg-[#263830] ${
                        isLead
                          ? 'lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[380px]'
                          : 'aspect-[4/3] w-full'
                      }`}
                      aria-label={`Abrir guia: ${item.title}`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </button>

                    {/* Content */}
                    <div
                      className={`p-6 flex flex-col justify-between gap-5 ${
                        isLead ? 'lg:col-span-5 lg:p-9' : 'flex-1'
                      }`}
                    >
                      <div className="space-y-3">
                        <p className="text-xs text-[#5B6860] tabular-nums">
                          <span className="font-semibold text-[#A86F24]">
                            {item.index}.
                          </span>{' '}
                          {item.categoryLabel}
                          <span aria-hidden="true"> · </span>
                          {item.duration}
                        </p>

                        <h3
                          className={`font-display text-[#1C2621] leading-snug ${
                            isLead ? 'text-2xl sm:text-3xl lg:text-4xl' : 'text-2xl'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setSelectedExp(item)}
                            className="text-left hover:text-[#1D4D3D] transition-colors"
                          >
                            {item.title}
                          </button>
                        </h3>

                        <p className="text-sm text-[#4B5851] leading-relaxed">
                          {isLead ? item.description : item.tagline}
                        </p>

                        <p className="text-xs text-[#5B6860] pt-1">
                          <strong className="font-semibold text-[#1C2621]">
                            Onde ir:{' '}
                          </strong>
                          {item.spots
                            .slice(0, 3)
                            .map((s) => s.place.split(' (')[0])
                            .join(' · ')}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#EAE4D7] flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-xs text-[#4B5851]">
                          <span className="inline-flex gap-1" aria-hidden="true">
                            {[1, 2, 3, 4, 5].map((dot) => (
                              <span
                                key={dot}
                                className={`w-1.5 h-1.5 rounded-full ${
                                  dot <= item.intensity
                                    ? 'bg-[#1D4D3D]'
                                    : 'bg-[#D9D2C4]'
                                }`}
                              />
                            ))}
                          </span>
                          <span>{item.intensityLabel}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedExp(item)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4D3D] hover:underline whitespace-nowrap shrink-0"
                        >
                          Ver guia completo
                          <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Band 3: Family Travel Playbook (Crisp White Contrast Band) */}
      <section
        id="familia"
        className="bg-white border-t border-[#DBD3C4] py-20 lg:py-24 scroll-mt-20"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#1D4D3D]">
                Passeios em família · Todas as fases
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#1C2621] leading-[1.1]">
                Um roteiro pensado para o ritmo de quem vai com você.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[#4B5851] leading-relaxed">
              Viagem em família funciona melhor quando mistura tempo livre, deslocamentos
              simples e atividades que encantam crianças, jovens e avós sem correria.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FAMILY_PLAYBOOK.map((stage) => (
              <article
                key={stage.index}
                className="flex flex-col h-full rounded-[24px] overflow-hidden bg-[#F7F4EE] border border-[#E2DACB]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#263830]">
                  <img
                    src={stage.image}
                    alt={stage.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#A86F24] tabular-nums">
                      {stage.index}. {stage.stage}
                    </p>
                    <h3 className="font-display text-xl text-[#1C2621] leading-snug">
                      {stage.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4B5851] leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                  <p className="text-xs text-[#1D4D3D] font-medium pt-3 border-t border-[#DFD7C8]">
                    {stage.picks.join(' · ')}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Editorial pull-quote */}
          <blockquote className="py-8 border-y border-[#E2DACB] text-center max-w-3xl mx-auto space-y-2">
            <p className="font-display italic text-xl sm:text-2xl text-[#1C2621] leading-relaxed">
              “Planeje no máximo duas grandes atrações por dia em família. É nas pausas
              sem pressa que surgem as memórias que todo mundo conta na volta.”
            </p>
            <footer className="text-xs text-[#5B6860]">
              Princípio de curadoria Odyssey Tur
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Band 4: Country Travel Guide — Real Apps & Mandatory Rules */}
      <CountryFieldGuide />

      {/* Band 5: Interactive Pre-Trip Checklist & Editorial Back Cover */}
      <section
        id="checklist"
        className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-24 scroll-mt-20"
      >
        <div className="rounded-[32px] bg-[#1D4D3D] text-white p-7 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Summary & CTA */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#E9D1A8]">
                Checklist pré-embarque
              </p>
              <h2 className="font-display text-3xl sm:text-4xl leading-[1.12]">
                Pronto para viver sua próxima grande experiência?
              </h2>
              <p className="text-sm sm:text-base text-[#DCE6E1] leading-relaxed">
                Marque os itens conforme organiza a viagem — suas marcações ficam salvas
                aqui no seu navegador para consultar sempre que precisar.
              </p>
            </div>

            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between text-xs text-[#E9D1A8] tabular-nums">
                <span className="font-semibold">
                  {completedCount} de {ADVENTURE_CHECKLIST.length} prontos
                </span>
                {completedCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setCheckedIds([])}
                    className="underline hover:text-white transition-colors"
                  >
                    Reiniciar lista
                  </button>
                )}
              </div>
              <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full bg-[#E9D1A8] transition-all duration-300"
                  style={{
                    width: `${(completedCount / ADVENTURE_CHECKLIST.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/planeje-sua-viagem"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#E9D1A8] text-[#143026] text-sm font-semibold hover:bg-white transition-colors whitespace-nowrap"
              >
                Planejar roteiro completo
                <ArrowRight size={15} />
              </Link>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <MessageCircle size={15} />
                  Falar com consultor
                </a>
              )}
            </div>
          </div>

          {/* Right: Interactive Checklist */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ADVENTURE_CHECKLIST.map((item) => {
              const checked = checkedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => toggleCheck(item.id)}
                  className={`text-left rounded-2xl p-4 border transition-colors flex items-start gap-3 ${
                    checked
                      ? 'bg-white/14 border-[#E9D1A8]/60'
                      : 'bg-white/[0.06] border-white/15 hover:bg-white/[0.11]'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border transition-colors ${
                      checked
                        ? 'bg-[#E9D1A8] border-[#E9D1A8] text-[#143026]'
                        : 'border-white/40 text-transparent'
                    }`}
                  >
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span className="space-y-1 min-w-0">
                    <span
                      className={`block text-sm font-semibold leading-snug ${
                        checked ? 'line-through text-white/75' : 'text-white'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="block text-xs text-[#D1DDD7] leading-relaxed">
                      {item.detail}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience Detail Modal Sheet */}
      <ExperienceDetailDrawer
        item={selectedExp}
        onClose={() => setSelectedExp(null)}
        whatsappNumber={settings.whatsappNumber}
      />
    </div>
  );
};
