import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { Destination } from '../types/odyssey';
import { EDITORIAL_MEDIA } from '../data/editorialCatalog';
import { EditorialMedia } from './EditorialMedia';

interface FeaturedDestinationsBentoProps {
  destinations: Destination[];
}

type FilterKey = 'todos' | 'brasil' | 'europa' | 'internacional';

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: 'todos', label: 'Todos' },
  { key: 'brasil', label: 'Brasil' },
  { key: 'europa', label: 'Europa' },
  { key: 'internacional', label: 'Mundo' },
];

export const FeaturedDestinationsBento: React.FC<FeaturedDestinationsBentoProps> = ({
  destinations,
}) => {
  const [filter, setFilter] = useState<FilterKey>('todos');
  const [reelIndex, setReelIndex] = useState<number | null>(null);
  const [reelPlaying, setReelPlaying] = useState(true);

  const published = useMemo(
    () => destinations.filter((d) => d.published),
    [destinations],
  );

  const items = useMemo(() => {
    const pool =
      filter === 'todos'
        ? [
            ...published.filter((d) => d.featured),
            ...published.filter((d) => !d.featured),
          ]
        : filter === 'brasil'
        ? published.filter((d) => d.region === 'Brasil')
        : filter === 'europa'
        ? published.filter((d) => d.region === 'Europa')
        : published.filter((d) => d.region !== 'Brasil' && d.region !== 'Europa');
    return pool.slice(0, 6);
  }, [published, filter]);

  const activeReel = reelIndex !== null ? items[reelIndex] : null;

  useEffect(() => {
    if (reelIndex === null || !reelPlaying || items.length === 0) return;
    const timer = window.setTimeout(() => {
      setReelIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
    }, 5500);
    return () => window.clearTimeout(timer);
  }, [reelIndex, reelPlaying, items.length]);

  useEffect(() => {
    if (reelIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setReelIndex(null);
      if (e.key === 'ArrowRight') {
        setReelIndex((prev) => (prev === null ? 0 : (prev + 1) % items.length));
      }
      if (e.key === 'ArrowLeft') {
        setReelIndex((prev) =>
          prev === null ? 0 : (prev - 1 + items.length) % items.length,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [reelIndex, items.length]);

  const lead = items[0];
  const rightStack = items.slice(1, 3);
  const bottomRow = items.slice(3, 6);

  const formatMeta = (dest: Destination) =>
    dest.region === dest.country ? dest.country : `${dest.region} · ${dest.country}`;

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-6 mb-8 lg:mb-12">
          <div className="flex items-end justify-between gap-4">
            <div className="space-y-2.5 sm:space-y-3 max-w-xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">
                Curadoria visual
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.1]">
                Destinos em destaque
              </h2>
            </div>
            <Link
              to="/destinos"
              className="lg:hidden inline-flex items-center gap-1.5 text-xs font-semibold text-[#DCE8ED] border-b border-white/30 pb-1 hover:text-white hover:border-[#B99A69] transition-colors whitespace-nowrap shrink-0"
            >
              Ver todos
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="flex items-center gap-4 lg:gap-6">
            <div
              role="tablist"
              aria-label="Filtrar destinos em destaque"
              className="flex items-center gap-1 p-1 rounded-full bg-white/[0.06] border border-white/12 overflow-x-auto no-scrollbar max-w-full"
            >
              {FILTER_TABS.map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setFilter(tab.key);
                      setReelIndex(null);
                    }}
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
              to="/destinos"
              className="hidden lg:inline-flex items-center gap-1.5 text-sm font-medium text-[#DCE8ED] border-b border-white/30 pb-1 hover:text-white hover:border-[#B99A69] transition-colors whitespace-nowrap shrink-0"
            >
              Ver todos
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0.4, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0.2, y: -8 }}
            transition={{ duration: 0.32 }}
            className="space-y-4 lg:space-y-5"
          >
            {/* Top asymmetric visual split (7 + 5 = 12 cols, exact aligned height on desktop) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5">
              {lead && (
                <div className="group relative lg:col-span-7 h-[340px] sm:h-[420px] lg:h-[476px] rounded-3xl overflow-hidden bg-[#0B3249] border border-white/10">
                  <Link
                    to={`/destinos/${lead.slug}`}
                    className="block w-full h-full relative"
                    aria-label={`Explorar ${lead.name}`}
                  >
                    <EditorialMedia
                      src={lead.coverImage || EDITORIAL_MEDIA.santoriniEurope}
                      alt={`${lead.name}, ${lead.country}`}
                      tone={lead.tone || 'blue'}
                      fill
                      imgClassName="animate-ken-burns group-hover:scale-110"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#051824]/92 via-[#051824]/18 to-transparent"
                    />
                    <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex items-end justify-between gap-4">
                      <div className="space-y-1">
                        <p className="text-xs text-[#B99A69] tracking-[0.08em]">
                          {formatMeta(lead)}
                        </p>
                        <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-none">
                          {lead.name}
                        </h3>
                      </div>
                      <span className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-white flex items-center justify-center shrink-0 group-hover:bg-[#B99A69] group-hover:border-[#B99A69] group-hover:text-[#092B40] transition-colors">
                        <ArrowUpRight size={19} />
                      </span>
                    </div>
                  </Link>

                  <button
                    type="button"
                    onClick={() => {
                      setReelIndex(0);
                      setReelPlaying(true);
                    }}
                    aria-label={`Abrir prévia visual de ${lead.name}`}
                    className="absolute top-5 right-5 z-10 w-11 h-11 rounded-full bg-[#061B29]/55 backdrop-blur-md border border-white/35 text-white flex items-center justify-center hover:bg-[#B99A69] hover:border-[#B99A69] hover:text-[#092B40] transition-colors"
                  >
                    <Play size={16} fill="currentColor" className="ml-0.5" />
                  </button>
                </div>
              )}

              {rightStack.length > 0 && (
                <div className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-5">
                  {rightStack.map((dest, idx) => (
                    <Link
                      key={dest.id}
                      to={`/destinos/${dest.slug}`}
                      className="group relative h-[220px] sm:h-[240px] lg:h-[228px] rounded-3xl overflow-hidden bg-[#0B3249] border border-white/10"
                    >
                      <EditorialMedia
                        src={dest.coverImage}
                        alt={`${dest.name}, ${dest.country}`}
                        tone={dest.tone || 'deep'}
                        fill
                        imgClassName="group-hover:scale-108 transition-transform duration-700"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#051824]/92 via-[#051824]/20 to-transparent"
                      />
                      <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 flex items-end justify-between gap-3">
                        <div className="min-w-0 space-y-0.5">
                          <p className="text-[11px] text-[#B99A69] truncate">
                            {formatMeta(dest)}
                          </p>
                          <h3 className="font-display text-lg sm:text-2xl lg:text-3xl text-white leading-tight line-clamp-2">
                            {dest.name}
                          </h3>
                        </div>
                        <ArrowUpRight
                          size={18}
                          className="hidden sm:block text-white/80 group-hover:text-[#B99A69] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setReelIndex(idx + 1);
                          setReelPlaying(true);
                        }}
                        aria-label={`Abrir prévia visual de ${dest.name}`}
                        className="hidden sm:flex absolute top-4 right-4 w-9 h-9 rounded-full bg-[#061B29]/50 backdrop-blur-md border border-white/30 text-white items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-[#B99A69] hover:text-[#092B40] transition-all"
                      >
                        <Play size={14} fill="currentColor" className="ml-0.5" />
                      </button>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom 3 balanced visual tiles (zero clipped cards on mobile) */}
            {bottomRow.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4 lg:gap-5">
                {bottomRow.map((dest, idx) => (
                  <Link
                    key={dest.id}
                    to={`/destinos/${dest.slug}`}
                    className={`group relative rounded-3xl overflow-hidden bg-[#0B3249] border border-white/10 ${
                      idx === 2 && bottomRow.length === 3
                        ? 'col-span-2 sm:col-span-1 h-[200px] sm:h-[250px] lg:h-[264px]'
                        : 'h-[200px] sm:h-[250px] lg:h-[264px]'
                    }`}
                  >
                    <EditorialMedia
                      src={dest.coverImage}
                      alt={`${dest.name}, ${dest.country}`}
                      tone={dest.tone || 'blue'}
                      fill
                      imgClassName="group-hover:scale-108 transition-transform duration-700"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#051824]/92 via-[#051824]/22 to-transparent"
                    />
                    <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 flex items-end justify-between gap-2.5 sm:gap-3">
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-[11px] text-[#B99A69] truncate">
                          {formatMeta(dest)}
                        </p>
                        <h3 className="font-display text-lg sm:text-2xl text-white leading-tight line-clamp-2">
                          {dest.name}
                        </h3>
                      </div>
                      <ArrowUpRight
                        size={17}
                        className="text-white/80 group-hover:text-[#B99A69] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setReelIndex(idx + 3);
                        setReelPlaying(true);
                      }}
                      aria-label={`Abrir prévia visual de ${dest.name}`}
                      className="hidden sm:flex absolute top-4 right-4 w-9 h-9 rounded-full bg-[#061B29]/50 backdrop-blur-md border border-white/30 text-white items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-[#B99A69] hover:text-[#092B40] transition-all"
                    >
                      <Play size={14} fill="currentColor" className="ml-0.5" />
                    </button>
                  </Link>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Interactive Story Lightbox Preview */}
      <AnimatePresence>
        {activeReel && reelIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#031018]/92 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setReelIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl overflow-hidden bg-[#092B40] border border-white/15 shadow-2xl"
            >
              {/* Auto-advancing story progress strip */}
              <div className="absolute top-0 inset-x-0 z-20 p-4 flex gap-1.5">
                {items.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Ir para ${item.name}`}
                    onClick={() => setReelIndex(i)}
                    className="h-1 flex-1 rounded-full bg-white/25 overflow-hidden"
                  >
                    <div
                      key={`${i}-${reelIndex}-${reelPlaying}`}
                      className={`h-full w-full bg-[#B99A69] ${
                        i < reelIndex
                          ? ''
                          : i === reelIndex && reelPlaying
                          ? 'animate-stage-progress'
                          : 'scale-x-0 origin-left'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="relative aspect-[4/3] sm:aspect-[16/9] w-full overflow-hidden">
                <img
                  key={activeReel.id}
                  src={activeReel.coverImage || EDITORIAL_MEDIA.santoriniEurope}
                  alt={activeReel.name}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${
                    reelPlaying ? 'animate-ken-burns' : ''
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#051824]/95 via-[#051824]/18 to-[#051824]/40"
                />

                <div className="absolute top-8 right-4 z-20 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setReelPlaying((p) => !p)}
                    aria-label={reelPlaying ? 'Pausar galeria' : 'Reproduzir galeria'}
                    className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md text-white flex items-center justify-center hover:bg-[#B99A69] hover:text-[#092B40] transition-colors"
                  >
                    {reelPlaying ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setReelIndex(null)}
                    aria-label="Fechar prévia"
                    className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md text-white flex items-center justify-center hover:bg-white hover:text-[#092B40] transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setReelIndex((reelIndex - 1 + items.length) % items.length)}
                  aria-label="Destino anterior"
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/35 backdrop-blur-md text-white flex items-center justify-center hover:bg-white hover:text-[#092B40] transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => setReelIndex((reelIndex + 1) % items.length)}
                  aria-label="Próximo destino"
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/35 backdrop-blur-md text-white flex items-center justify-center hover:bg-white hover:text-[#092B40] transition-colors"
                >
                  <ChevronRight size={20} />
                </button>

                <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-[#B99A69] tracking-[0.1em]">
                      {formatMeta(activeReel)}
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl text-white leading-tight">
                      {activeReel.name}
                    </h3>
                  </div>
                  <Link
                    to={`/destinos/${activeReel.slug}`}
                    onClick={() => setReelIndex(null)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#B99A69] text-[#092B40] text-sm font-semibold hover:bg-white transition-colors whitespace-nowrap shrink-0"
                  >
                    Explorar destino
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
