import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Destination } from '../types/odyssey';
import { CONTINENT_META, getContinentForRegion } from '../data/worldAtlasDestinations';

interface DestinationAtlasCardProps {
  destination: Destination;
  variant?: 'hero' | 'standard';
  /** 1-based visual index within its continent section (used for tasteful editorial poster numbering) */
  index?: number;
}

const POSTER_PALETTES = [
  'from-[#0E3F57] via-[#072436] to-[#04141F]',
  'from-[#113A59] via-[#082135] to-[#04121D]',
  'from-[#0F424A] via-[#072431] to-[#04131D]',
  'from-[#1A3952] via-[#092235] to-[#04131F]',
  'from-[#1D3549] via-[#0A2032] to-[#04121D]',
  'from-[#124052] via-[#082334] to-[#04141F]',
];

function hashIndex(slug: string, mod: number): number {
  let h = 0;
  for (let i = 0; i < slug.length; i += 1) {
    h = (h * 31 + slug.charCodeAt(i)) | 0;
  }
  return Math.abs(h) % mod;
}

export const DestinationAtlasCard: React.FC<DestinationAtlasCardProps> = ({
  destination,
  variant = 'standard',
  index,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const continentKey = getContinentForRegion(destination.region);
  const meta = CONTINENT_META[continentKey];
  const hasPhoto = Boolean(destination.coverImage) && !imgFailed;
  const paletteClass = POSTER_PALETTES[hashIndex(destination.slug, POSTER_PALETTES.length)];
  const circleOffsetX = 240 + (hashIndex(destination.slug, 7) * 18);
  const circleOffsetY = 40 + (hashIndex(`${destination.slug}-y`, 5) * 28);
  const isHero = variant === 'hero';
  const shortBestTime = destination.bestTime
    ? destination.bestTime.split(/[.,;]/)[0].trim()
    : '';

  return (
    <Link
      to={`/destinos/${destination.slug}`}
      className={`group relative block overflow-hidden rounded-[26px] border border-white/12 transition-all duration-500 hover:-translate-y-1 hover:border-[#B99A69]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A69] ${
        isHero
          ? 'h-[290px] sm:h-[340px] lg:h-[370px]'
          : 'aspect-[4/5] sm:aspect-[4/4.6]'
      }`}
    >
      {hasPhoto ? (
        <>
          <img
            src={destination.coverImage}
            alt={`${destination.name}, ${destination.country}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className={`absolute inset-0 transition-opacity duration-500 ${
              isHero
                ? 'bg-gradient-to-t from-[#04141F]/92 via-[#04141F]/30 to-[#04141F]/10'
                : 'bg-gradient-to-t from-[#04141F]/95 via-[#04141F]/35 to-[#04141F]/12'
            }`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#04141F]/70 via-[#04141F]/28 to-transparent"
          />
        </>
      ) : (
        <>
          {/* Intentional editorial atlas poster surface */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 bg-gradient-to-br ${paletteClass}`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-tr from-[#B99A69]/18 via-transparent to-[#246783]/25"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 400 460"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 w-full h-full pointer-events-none transition-transform duration-700 ease-out group-hover:scale-105"
          >
            {/* Subtle meridian rings & topographic arcs */}
            <circle
              cx={circleOffsetX}
              cy={circleOffsetY}
              r="145"
              fill="none"
              stroke={meta.accentHex}
              strokeOpacity="0.22"
              strokeWidth="0.9"
            />
            <circle
              cx={circleOffsetX}
              cy={circleOffsetY}
              r="210"
              fill="none"
              stroke="rgba(220,232,237,0.12)"
              strokeWidth="0.7"
              strokeDasharray="3 5"
            />
            <circle
              cx={circleOffsetX}
              cy={circleOffsetY}
              r="275"
              fill="none"
              stroke="rgba(220,232,237,0.07)"
              strokeWidth="0.7"
            />
            <path
              d="M-20 310 Q 120 265, 220 300 T 430 250"
              fill="none"
              stroke="rgba(185,154,105,0.16)"
              strokeWidth="0.8"
            />
            <path
              d="M-20 345 Q 140 300, 250 335 T 430 285"
              fill="none"
              stroke="rgba(220,232,237,0.09)"
              strokeWidth="0.7"
            />
            <line
              x1="28"
              y1="0"
              x2="28"
              y2="460"
              stroke="rgba(255,255,255,0.045)"
              strokeWidth="0.7"
            />
          </svg>
        </>
      )}

      {/* Content overlay */}
      <div className={`relative z-10 h-full flex flex-col justify-between ${isHero ? 'p-6 sm:p-8' : 'p-5 sm:p-6'}`}>
        {/* Top line: subtle coordinate or index (zero pills!) */}
        <div className="flex items-start justify-between gap-3">
          <div className="text-[11px] font-medium tracking-[0.12em] text-[#F1F6F9]/95 tabular-nums drop-shadow-[0_1px_2px_rgba(4,20,31,0.75)]">
            {index !== undefined ? `${String(index).padStart(2, '0')} · ` : ''}
            {hasPhoto ? destination.country : destination.coordinates || destination.country}
          </div>
          <span
            aria-hidden="true"
            className={`shrink-0 rounded-full border border-white/25 flex items-center justify-center text-white transition-all duration-300 group-hover:bg-[#B99A69] group-hover:border-[#B99A69] group-hover:text-[#092B40] ${
              isHero ? 'w-10 h-10 bg-black/25 backdrop-blur-sm' : 'w-8 h-8 bg-black/20 backdrop-blur-sm'
            }`}
          >
            <ArrowUpRight size={isHero ? 17 : 15} />
          </span>
        </div>

        {/* Bottom editorial lockup */}
        <div className="space-y-1.5">
          {!hasPhoto && (
            <p className="text-[11px] font-medium tracking-[0.12em] text-[#B99A69]">
              {destination.country}
            </p>
          )}
          {hasPhoto && isHero && (
            <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">
              {destination.region === destination.country
                ? destination.country
                : `${destination.region} · ${destination.country}`}
            </p>
          )}
          <h3
            className={`font-display text-white leading-[1.08] line-clamp-2 ${
              isHero
                ? 'text-2xl sm:text-3xl lg:text-4xl'
                : 'text-xl sm:text-2xl'
            }`}
          >
            {destination.name}
          </h3>
          {(isHero || !hasPhoto) && (
            <p
              className={`text-[#DCE8ED]/80 leading-snug ${
                isHero
                  ? 'text-sm max-w-md line-clamp-2 pt-0.5'
                  : 'text-xs line-clamp-2 pt-0.5'
              }`}
            >
              {isHero ? destination.excerpt : destination.excerpt}
            </p>
          )}
          {!hasPhoto && shortBestTime && (
            <p className="text-[11px] text-[#DCE8ED]/55 pt-1 line-clamp-1">
              Melhor época: {shortBestTime}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
};
