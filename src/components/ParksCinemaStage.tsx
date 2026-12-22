import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { ParkItem } from '../types/odyssey';
import { EDITORIAL_MEDIA } from '../data/editorialCatalog';

interface ParksCinemaStageProps {
  parks: ParkItem[];
}

type ScopeFilter = 'todos' | 'Internacional' | 'Nacional';

const SCOPE_TABS: { key: ScopeFilter; label: string }[] = [
  { key: 'todos', label: 'Todos' },
  { key: 'Internacional', label: 'Orlando' },
  { key: 'Nacional', label: 'Brasil' },
];

export const ParksCinemaStage: React.FC<ParksCinemaStageProps> = ({ parks }) => {
  const [scope, setScope] = useState<ScopeFilter>('todos');
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  const visibleParks = useMemo(() => {
    const published = parks.filter((p) => p.published);
    const filtered =
      scope === 'todos' ? published : published.filter((p) => p.scope === scope);
    const prioritized = [
      ...filtered.filter((p) => p.coverImage && p.coverImage !== EDITORIAL_MEDIA.themePark),
      ...filtered.filter((p) => !p.coverImage || p.coverImage === EDITORIAL_MEDIA.themePark),
    ];
    return prioritized.slice(0, 6);
  }, [parks, scope]);

  const safeIdx = visibleParks.length > 0 ? activeIdx % visibleParks.length : 0;
  const activePark = visibleParks[safeIdx];

  useEffect(() => {
    setActiveIdx(0);
  }, [scope]);

  useEffect(() => {
    if (!playing || visibleParks.length <= 1) return;
    const timer = window.setTimeout(() => {
      setActiveIdx((prev) => (prev + 1) % visibleParks.length);
    }, 5500);
    return () => window.clearTimeout(timer);
  }, [playing, safeIdx, visibleParks.length]);

  if (!activePark) return null;

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-6 lg:space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">
              Parques e entretenimento
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.1]">
              Magia em grande escala.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 lg:gap-6">
            <div
              role="tablist"
              aria-label="Filtrar parques"
              className="flex items-center gap-1 p-1 rounded-full bg-white/[0.06] border border-white/12"
            >
              {SCOPE_TABS.map((tab) => {
                const active = scope === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setScope(tab.key)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#B99A69] text-[#092B40]'
                        : 'text-[#DCE8ED]/80 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <Link
              to="/parques"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#DCE8ED] border-b border-white/30 pb-1 hover:text-white hover:border-[#B99A69] transition-colors whitespace-nowrap shrink-0"
            >
              Ver parques
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Main Cinema Stage with Story Progress Bar & Ken Burns Motion */}
        <div className="relative h-[340px] sm:h-[420px] lg:h-[500px] w-full rounded-[28px] lg:rounded-[32px] overflow-hidden bg-[#061B29] border border-white/12 shadow-2xl shadow-black/40">
          {/* Thin top auto-cycle story progress bars */}
          <div className="absolute top-0 inset-x-0 z-20 p-4 sm:p-5 flex gap-1.5">
            {visibleParks.map((park, i) => (
              <button
                key={park.id}
                type="button"
                aria-label={`Selecionar ${park.name}`}
                onClick={() => setActiveIdx(i)}
                className="h-1 flex-1 rounded-full bg-white/25 overflow-hidden"
              >
                <div
                  key={`${park.id}-${safeIdx}-${playing}`}
                  className={`h-full w-full bg-[#B99A69] ${
                    i < safeIdx
                      ? ''
                      : i === safeIdx && playing
                      ? 'animate-stage-progress'
                      : 'scale-x-0 origin-left'
                  }`}
                />
              </button>
            ))}
          </div>

          <AnimatePresence mode="sync">
            <motion.img
              key={activePark.id}
              src={activePark.coverImage || EDITORIAL_MEDIA.themePark}
              alt={`${activePark.name} — ${activePark.location}`}
              referrerPolicy="no-referrer"
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className={`absolute inset-0 w-full h-full object-cover ${
                playing ? 'animate-ken-burns' : ''
              }`}
            />
          </AnimatePresence>

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#04141F]/94 via-[#04141F]/22 to-[#04141F]/35"
          />

          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pausar apresentação dos parques' : 'Reproduzir apresentação dos parques'}
            className="absolute top-9 sm:top-10 right-4 sm:right-6 z-20 w-10 h-10 rounded-full bg-[#061B29]/55 backdrop-blur-md border border-white/30 text-white flex items-center justify-center hover:bg-[#B99A69] hover:border-[#B99A69] hover:text-[#092B40] transition-colors"
          >
            {playing ? <Pause size={15} /> : <Play size={15} className="ml-0.5" />}
          </button>

          <div className="absolute bottom-0 inset-x-0 z-10 p-6 sm:p-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <motion.div
              key={`meta-${activePark.id}`}
              initial={{ opacity: 0.3, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-1.5"
            >
              <p className="text-xs text-[#B99A69] tracking-[0.1em]">
                {activePark.location} · {activePark.category}
              </p>
              <h3 className="font-display text-3xl sm:text-5xl text-white leading-none">
                {activePark.name}
              </h3>
            </motion.div>

            <Link
              to="/parques"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#B99A69] text-[#092B40] text-sm font-semibold hover:bg-white transition-colors whitespace-nowrap shrink-0 w-full sm:w-auto"
            >
              Ingressos e parques
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {/* Interactive Thumbnail Strip */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-6 px-6 scroll-px-6 lg:mx-0 lg:px-0 lg:scroll-px-0 lg:grid lg:grid-cols-6">
          {visibleParks.map((park, idx) => {
            const active = idx === safeIdx;
            return (
              <button
                key={park.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`Destacar ${park.name}`}
                aria-pressed={active}
                className={`group relative snap-start shrink-0 w-[44vw] sm:w-[200px] lg:w-auto h-[108px] sm:h-[118px] rounded-2xl overflow-hidden text-left border transition-all duration-300 ${
                  active
                    ? 'border-[#B99A69] ring-2 ring-[#B99A69]/40 opacity-100'
                    : 'border-white/12 opacity-65 hover:opacity-100 hover:border-white/35'
                }`}
              >
                <img
                  src={park.coverImage || EDITORIAL_MEDIA.themePark}
                  alt={park.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#04141F]/92 via-[#04141F]/28 to-transparent"
                />
                <p className="absolute bottom-2.5 inset-x-3 text-xs font-semibold text-white leading-tight line-clamp-1">
                  {park.name}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
