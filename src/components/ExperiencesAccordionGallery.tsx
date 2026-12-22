import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ExperienceItem } from '../types/odyssey';
import { EDITORIAL_MEDIA } from '../data/editorialCatalog';
import { EditorialMedia } from './EditorialMedia';

interface ExperiencesAccordionGalleryProps {
  experiences: ExperienceItem[];
}

export const ExperiencesAccordionGallery: React.FC<ExperiencesAccordionGalleryProps> = ({
  experiences,
}) => {
  const items = experiences.slice(0, 6);
  const initialIdx = Math.max(
    0,
    items.findIndex((e) => e.slug === 'praias-e-resorts'),
  );
  const [activeIdx, setActiveIdx] = useState(initialIdx);

  if (items.length === 0) return null;

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div className="space-y-3 max-w-xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">
              Experiências
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.1]">
              Qual é o seu ritmo?
            </h2>
          </div>

          <Link
            to="/experiencias"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#DCE8ED] border-b border-white/30 pb-1 hover:text-white hover:border-[#B99A69] transition-colors whitespace-nowrap shrink-0 w-fit"
          >
            Ver todas
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Desktop interactive expanding poster accordion */}
        <div className="hidden lg:flex h-[480px] gap-3">
          {items.map((exp, idx) => {
            const active = idx === activeIdx;
            const target = exp.filterRegion
              ? `/destinos?regiao=${encodeURIComponent(exp.filterRegion)}`
              : '/experiencias';
            return (
              <div
                key={exp.id}
                role="button"
                tabIndex={0}
                aria-expanded={active}
                aria-label={`Ver experiência ${exp.title}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIdx(idx);
                  }
                }}
                className={`group relative h-full rounded-3xl overflow-hidden cursor-pointer border transition-[flex-grow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  active
                    ? 'flex-[3.4] border-[#B99A69]/65 shadow-2xl shadow-black/40'
                    : 'flex-[1] border-white/10 hover:border-white/30'
                }`}
              >
                <EditorialMedia
                  src={exp.coverImage || EDITORIAL_MEDIA.maldivesResort}
                  alt={exp.title}
                  tone="deep"
                  fill
                  imgClassName={
                    active
                      ? 'animate-ken-burns scale-105'
                      : 'grayscale-[30%] brightness-75 group-hover:brightness-90 transition-all duration-500'
                  }
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    active
                      ? 'bg-gradient-to-t from-[#051824]/92 via-[#051824]/18 to-transparent opacity-100'
                      : 'bg-gradient-to-t from-[#051824]/92 via-[#051824]/45 to-[#051824]/25 opacity-100'
                  }`}
                />

                {/* Collapsed vertical label */}
                <div
                  className={`absolute inset-x-0 bottom-7 flex flex-col items-center gap-3 px-2 transition-opacity duration-300 ${
                    active ? 'opacity-0 pointer-events-none' : 'opacity-100'
                  }`}
                >
                  <span className="font-display text-xl text-white/95 tracking-wide [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">
                    {exp.title}
                  </span>
                </div>

                {/* Expanded poster overlay */}
                <div
                  className={`absolute bottom-0 inset-x-0 p-8 flex items-end justify-between gap-6 transition-all duration-400 ${
                    active
                      ? 'opacity-100 translate-y-0 delay-100'
                      : 'opacity-0 translate-y-4 pointer-events-none'
                  }`}
                >
                  <div className="space-y-1.5 min-w-0">
                    <p className="text-xs text-[#B99A69] tracking-[0.12em]">
                      {String(idx + 1).padStart(2, '0')} · {exp.filterRegion || 'Curadoria'}
                    </p>
                    <h3 className="font-display text-4xl text-white leading-tight whitespace-nowrap">
                      {exp.title}
                    </h3>
                  </div>

                  <Link
                    to={target}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#B99A69] text-[#092B40] text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap shrink-0"
                  >
                    Explorar
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile / tablet horizontal edge-to-edge poster carousel */}
        <div className="flex lg:hidden gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-6 px-6 scroll-px-6 pb-2">
          {items.map((exp, idx) => {
            const target = exp.filterRegion
              ? `/destinos?regiao=${encodeURIComponent(exp.filterRegion)}`
              : '/experiencias';
            return (
              <Link
                key={exp.id}
                to={target}
                className="group relative snap-start shrink-0 w-[76vw] sm:w-[300px] h-[380px] rounded-3xl overflow-hidden border border-white/12 bg-[#0B3249]"
              >
                <EditorialMedia
                  src={exp.coverImage || EDITORIAL_MEDIA.maldivesResort}
                  alt={exp.title}
                  tone="deep"
                  fill
                  imgClassName="group-hover:scale-105 transition-transform duration-700"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#051824]/92 via-[#051824]/15 to-transparent"
                />
                <div className="absolute bottom-0 inset-x-0 p-6 flex items-end justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <p className="text-[11px] text-[#B99A69] tracking-[0.12em]">
                      {String(idx + 1).padStart(2, '0')} · {exp.filterRegion || 'Curadoria'}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl text-white leading-tight">
                      {exp.title}
                    </h3>
                  </div>
                  <span className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-white flex items-center justify-center shrink-0">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
