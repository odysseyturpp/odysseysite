import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Anchor,
  ArrowRight,
  ExternalLink,
  MessageCircle,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import {
  CRUISE_LINES,
  CruiseLineId,
} from '../data/cruisesExperienceData';
import { buildWhatsappUrl } from '../utils/whatsapp';

interface CruiseCinemaStageProps {
  selectedLineId: CruiseLineId;
  onSelectLineId: (id: CruiseLineId) => void;
  whatsappNumber?: string;
}

export const CruiseCinemaStage: React.FC<CruiseCinemaStageProps> = ({
  selectedLineId,
  onSelectLineId,
  whatsappNumber,
}) => {
  const [autoPlay, setAutoPlay] = useState(true);
  const activeIdx = Math.max(
    0,
    CRUISE_LINES.findIndex((c) => c.id === selectedLineId),
  );
  const line = CRUISE_LINES[activeIdx];

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      const next = CRUISE_LINES[(activeIdx + 1) % CRUISE_LINES.length];
      onSelectLineId(next.id);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [autoPlay, activeIdx, onSelectLineId]);

  const waUrl = buildWhatsappUrl(
    whatsappNumber,
    `Olá! Vi os detalhes da ${line.name} na página de Cruzeiros da Odyssey Tur e gostaria de receber opções de saída e valores.`,
  );

  return (
    <section
      id="companhias"
      className="relative py-20 lg:py-26 scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-10">
        {/* Heading + interactive switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#D4B47A]">
              Companhias parceiras · Seleção principal
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.1]">
              Disney, Costa e MSC: três jeitos de viver o mar.
            </h2>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <div
              role="tablist"
              aria-label="Escolher companhia de cruzeiro"
              className="flex items-center gap-1.5 p-1 rounded-full bg-white/[0.06] border border-white/12 overflow-x-auto no-scrollbar"
            >
              {CRUISE_LINES.map((item) => {
                const active = item.id === line.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      onSelectLineId(item.id);
                      setAutoPlay(false);
                    }}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#D4B47A] text-[#051824]'
                        : 'text-[#DCE8ED] hover:text-white'
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              aria-label={autoPlay ? 'Pausar troca automática' : 'Retomar troca automática'}
              className="w-10 h-10 rounded-full border border-white/20 text-[#DCE8ED] hover:bg-white hover:text-[#051824] flex items-center justify-center transition-colors shrink-0"
            >
              {autoPlay ? <Pause size={15} /> : <Play size={15} className="ml-0.5" />}
            </button>
          </div>
        </div>

        {/* Main Animated Stage */}
        <div className="relative rounded-[32px] overflow-hidden border border-white/12 bg-[#072033] shadow-2xl shadow-black/45">
          {/* Animated progress rail */}
          <div className="grid grid-cols-3 gap-1.5 px-5 pt-4 pb-0 absolute top-0 inset-x-0 z-20">
            {CRUISE_LINES.map((item, idx) => (
              <button
                key={`prog-${item.id}`}
                type="button"
                aria-label={`Ver ${item.name}`}
                onClick={() => {
                  onSelectLineId(item.id);
                  setAutoPlay(false);
                }}
                className="h-1 rounded-full bg-white/20 overflow-hidden"
              >
                {idx === activeIdx ? (
                  <span
                    key={`${line.id}-${autoPlay}`}
                    className={`block h-full bg-[#D4B47A] ${
                      autoPlay ? 'animate-stage-progress' : 'w-full'
                    }`}
                    style={autoPlay ? { animationDuration: '6.5s' } : undefined}
                  />
                ) : (
                  <span
                    className={`block h-full bg-[#D4B47A] ${
                      idx < activeIdx ? 'w-full' : 'w-0'
                    }`}
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={line.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              {/* Left: Full-bleed ship photograph */}
              <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[460px] overflow-hidden bg-[#041320]">
                <img
                  src={line.image}
                  alt={line.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover animate-ken-burns"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#041320]/95 via-[#041320]/45 to-[#041320]/30"
                />
                <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 space-y-1.5">
                  <p className="text-xs font-medium tracking-[0.14em] text-[#E6C98F]">
                    {line.origin}
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
                    {line.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#DCE8ED]/92 max-w-xl">
                    {line.ships.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Right: Editorial specs & CTAs */}
              <div className="lg:col-span-5 p-6 sm:p-7 lg:p-8 flex flex-col justify-between gap-4">
                <div className="space-y-3.5">
                  <p className="text-sm sm:text-[15px] text-white/95 font-medium leading-snug">
                    {line.tagline}
                  </p>
                  <p className="text-xs sm:text-sm text-[#DCE8ED]/80 leading-relaxed">
                    {line.description}
                  </p>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-3 border-y border-white/12 text-xs">
                    <div>
                      <dt className="text-[#D4B47A] font-medium">Perfil ideal</dt>
                      <dd className="text-white mt-0.5">{line.profile}</dd>
                    </div>
                    <div>
                      <dt className="text-[#D4B47A] font-medium flex items-center gap-1">
                        <Anchor size={12} />
                        Destinos em destaque
                      </dt>
                      <dd className="text-white mt-0.5">{line.privateIsland}</dd>
                    </div>
                  </dl>

                  <div className="space-y-1.5">
                    <p className="text-xs font-medium tracking-[0.1em] text-[#D4B47A]">
                      O que mais encanta a bordo
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#DCE8ED]/90 leading-relaxed">
                      {line.highlights.map((h) => (
                        <li key={h} className="pb-1.5 border-b border-white/10 last:border-b-0 last:pb-0">
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="text-xs text-[#E8D0A3] leading-relaxed flex items-start gap-2">
                    <Sparkles size={13} className="shrink-0 mt-0.5 text-[#D4B47A]" />
                    <span>{line.insiderTip}</span>
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 pt-2">
                  {waUrl ? (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#D4B47A] text-[#051824] text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap"
                    >
                      <MessageCircle size={14} />
                      Cotar {line.shortName}
                    </a>
                  ) : (
                    <Link
                      to={`/planeje-sua-viagem?experiencia=Cruzeiros&destino=${encodeURIComponent(line.name)}`}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#D4B47A] text-[#051824] text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap"
                    >
                      Cotar {line.shortName}
                      <ArrowRight size={14} />
                    </Link>
                  )}

                  <a
                    href={line.officialVideoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full border border-white/25 text-white text-xs font-semibold hover:bg-white/10 transition-colors whitespace-nowrap"
                  >
                    Vídeos oficiais
                    <ExternalLink size={13} />
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
