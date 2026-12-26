import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MessageCircle,
  Pause,
  Play,
  X,
} from 'lucide-react';
import {
  CRUISE_VIDEO_REELS,
  CruiseVideoReel,
} from '../data/cruisesExperienceData';
import { buildWhatsappUrl, isValidHttpUrl } from '../utils/whatsapp';

interface CruiseReelsShowcaseProps {
  whatsappNumber?: string;
}

export const CruiseReelsShowcase: React.FC<CruiseReelsShowcaseProps> = ({
  whatsappNumber,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const activeReel: CruiseVideoReel | null =
    activeIndex !== null ? CRUISE_VIDEO_REELS[activeIndex] : null;

  const scrollByAmount = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.round(el.clientWidth * 0.72), behavior: 'smooth' });
  };

  useEffect(() => {
    if (activeIndex === null) return;
    setProgress(0);
    setIsPlaying(true);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % CRUISE_VIDEO_REELS.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + CRUISE_VIDEO_REELS.length) % CRUISE_VIDEO_REELS.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null || !isPlaying) return;
    if (activeReel && isValidHttpUrl(activeReel.videoUrl)) return;

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveIndex((idx) =>
            idx === null ? 0 : (idx + 1) % CRUISE_VIDEO_REELS.length,
          );
          return 0;
        }
        return prev + 2;
      });
    }, 120);
    return () => window.clearInterval(timer);
  }, [activeIndex, isPlaying, activeReel]);

  const activeWaUrl = activeReel
    ? buildWhatsappUrl(
        whatsappNumber,
        `Olá! Vi a prévia "${activeReel.title}" (${activeReel.companyLabel}) na página de Cruzeiros da Odyssey Tur e quero saber datas e cabines.`,
      )
    : '';

  return (
    <section
      id="videos-cruzeiros"
      className="relative py-20 lg:py-24 overflow-hidden scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#D4B47A]">
              Vídeos e prévias a bordo
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.1]">
              Sinta a experiência em movimento.
            </h2>
            <p className="text-sm sm:text-base text-[#DCE8ED]/80 leading-relaxed max-w-xl">
              Clique em qualquer cena para abrir o story animado com dicas de cabine e
              acesso direto aos vídeos oficiais de cada companhia.
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollByAmount(-1)}
              aria-label="Ver vídeos anteriores"
              className="w-11 h-11 rounded-full border border-white/25 text-white flex items-center justify-center hover:bg-[#D4B47A] hover:border-[#D4B47A] hover:text-[#051824] transition-colors"
            >
              <ChevronLeft size={19} />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount(1)}
              aria-label="Ver próximos vídeos"
              className="w-11 h-11 rounded-full border border-white/25 text-white flex items-center justify-center hover:bg-[#D4B47A] hover:border-[#D4B47A] hover:text-[#051824] transition-colors"
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="grid grid-cols-2 gap-3 sm:flex sm:gap-5 lg:gap-6 sm:overflow-x-auto sm:no-scrollbar sm:snap-x sm:snap-mandatory pb-2"
        >
          {CRUISE_VIDEO_REELS.map((reel, idx) => (
            <button
              key={reel.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Assistir prévia: ${reel.title}`}
              className={`group relative sm:snap-start sm:shrink-0 rounded-2xl sm:rounded-3xl overflow-hidden text-left bg-[#0B2C41] border border-white/12 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B47A] ${
                idx === 0
                  ? 'col-span-2 aspect-[16/10] sm:w-[290px] lg:w-[300px] sm:aspect-[9/14]'
                  : 'aspect-[4/5] sm:w-[290px] lg:w-[300px] sm:aspect-[9/14]'
              }`}
            >
              <img
                src={reel.image}
                alt={`${reel.title} — ${reel.companyLabel}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover animate-ken-burns transition-transform duration-700 group-hover:scale-110"
                style={{ animationDelay: `${idx * -2.6}s` }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#04141F]/95 via-[#04141F]/30 to-[#04141F]/50"
              />

              <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between text-xs text-white/90">
                <span className="font-medium tabular-nums text-[10px] sm:text-xs">{reel.duration}</span>
                <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/18 backdrop-blur-md border border-white/35 flex items-center justify-center group-hover:bg-[#D4B47A] group-hover:border-[#D4B47A] group-hover:text-[#051824] transition-colors shrink-0">
                  <Play size={14} fill="currentColor" className="ml-0.5 sm:w-4 sm:h-4" />
                </span>
              </div>

              <div className="absolute bottom-0 inset-x-0 p-3.5 sm:p-6 space-y-1 sm:space-y-1.5">
                <p className="text-[10px] sm:text-[11px] font-medium tracking-[0.1em] sm:tracking-[0.12em] text-[#D4B47A] truncate">
                  {reel.companyLabel}
                </p>
                <h3
                  className={`font-display text-white leading-snug ${
                    idx === 0 ? 'text-xl sm:text-2xl' : 'text-base sm:text-2xl line-clamp-2'
                  }`}
                >
                  {reel.title}
                </h3>
                <p
                  className={`text-xs text-[#DCE8ED]/80 line-clamp-2 leading-relaxed ${
                    idx === 0 ? 'block' : 'hidden sm:block'
                  }`}
                >
                  {reel.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Animated Story Modal */}
      <AnimatePresence>
        {activeReel && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#04131E]/94 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setActiveIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              transition={{ duration: 0.28 }}
              className="relative w-full max-w-4xl max-h-[92svh] overflow-y-auto rounded-3xl bg-[#092B40] shadow-2xl border border-white/15"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Progress indicator strip */}
              <div className="absolute top-0 inset-x-0 z-20 p-4 flex gap-1.5">
                {CRUISE_VIDEO_REELS.map((r, i) => (
                  <button
                    key={r.id}
                    type="button"
                    aria-label={`Ir para ${r.title}`}
                    onClick={() => {
                      setActiveIndex(i);
                      setProgress(0);
                    }}
                    className="h-1 flex-1 rounded-full bg-white/25 overflow-hidden"
                  >
                    <div
                      className="h-full bg-[#D4B47A] transition-all duration-100"
                      style={{
                        width:
                          i < activeIndex
                            ? '100%'
                            : i === activeIndex
                            ? `${progress}%`
                            : '0%',
                      }}
                    />
                  </button>
                ))}
              </div>

              <div className="relative aspect-[4/3] sm:aspect-[16/9] w-full overflow-hidden bg-[#061B29]">
                {isValidHttpUrl(activeReel.videoUrl) ? (
                  <video
                    src={activeReel.videoUrl}
                    autoPlay
                    controls
                    playsInline
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    key={activeReel.id}
                    src={activeReel.image}
                    alt={activeReel.title}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${
                      isPlaying ? 'animate-ken-burns' : ''
                    }`}
                  />
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#092B40]/92 via-[#092B40]/15 to-[#092B40]/45"
                />

                <div className="absolute top-8 right-4 z-20 flex items-center gap-2">
                  {!isValidHttpUrl(activeReel.videoUrl) && (
                    <button
                      type="button"
                      onClick={() => setIsPlaying((p) => !p)}
                      aria-label={isPlaying ? 'Pausar prévia' : 'Reproduzir prévia'}
                      className="w-10 h-10 rounded-full bg-black/45 backdrop-blur-md text-white flex items-center justify-center hover:bg-white hover:text-[#092B40] transition-colors"
                    >
                      {isPlaying ? (
                        <Pause size={16} />
                      ) : (
                        <Play size={16} className="ml-0.5" />
                      )}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    aria-label="Fechar prévia"
                    className="w-10 h-10 rounded-full bg-black/45 backdrop-blur-md text-white flex items-center justify-center hover:bg-white hover:text-[#092B40] transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setActiveIndex(
                      (activeIndex - 1 + CRUISE_VIDEO_REELS.length) %
                        CRUISE_VIDEO_REELS.length,
                    );
                    setProgress(0);
                  }}
                  aria-label="Prévia anterior"
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md text-white flex items-center justify-center hover:bg-white hover:text-[#092B40] transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveIndex((activeIndex + 1) % CRUISE_VIDEO_REELS.length);
                    setProgress(0);
                  }}
                  aria-label="Próxima prévia"
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md text-white flex items-center justify-center hover:bg-white hover:text-[#092B40] transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              <div className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="space-y-2 max-w-xl">
                  <p className="text-xs font-medium tracking-[0.12em] text-[#D4B47A]">
                    {activeReel.companyLabel} · {activeReel.duration}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl text-white">
                    {activeReel.title}
                  </h3>
                  <p className="text-sm text-[#DCE8ED]/90 leading-relaxed">
                    {activeReel.caption}
                  </p>
                  <p className="text-xs text-[#E8D0A3] pt-1">
                    Dica Odyssey Tur: {activeReel.tip}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5 shrink-0">
                  <a
                    href={activeReel.officialVideoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-white text-[#092B40] text-xs font-semibold hover:bg-[#DCE8ED] transition-colors whitespace-nowrap"
                  >
                    Canal oficial
                    <ExternalLink size={13} />
                  </a>
                  {activeWaUrl ? (
                    <a
                      href={activeWaUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#25D366] text-white text-xs font-semibold hover:bg-[#1FB858] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle size={14} />
                      WhatsApp
                    </a>
                  ) : (
                    <Link
                      to="/planeje-sua-viagem?experiencia=Cruzeiros"
                      onClick={() => setActiveIndex(null)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#D4B47A] text-[#051824] text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap"
                    >
                      Planejar
                      <ArrowRight size={14} />
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
