import React, { useState } from 'react';
import { PlateTone } from '../types/odyssey';

interface EditorialMediaProps {
  src?: string;
  alt: string;
  label?: string;
  coordinates?: string;
  tone?: PlateTone;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  compact?: boolean;
  fill?: boolean;
}

const TONE_CLASS: Record<PlateTone, string> = {
  deep: 'editorial-plate-deep text-white',
  blue: 'editorial-plate-blue text-white',
  mid: 'editorial-plate-mid text-white',
  ice: 'editorial-plate-ice text-[#092B40]',
  champagne: 'editorial-plate-champagne text-white',
};

export const EditorialMedia: React.FC<EditorialMediaProps> = ({
  src,
  alt,
  label,
  coordinates,
  tone = 'deep',
  className = '',
  imgClassName = '',
  loading = 'lazy',
  compact = false,
  fill = false,
}) => {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;
  const posClass = fill ? 'absolute inset-0 w-full h-full' : 'relative';

  if (showImage) {
    return (
      <div className={`${posClass} overflow-hidden bg-[#092B40] ${className}`}>
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out ${imgClassName}`}
        />
      </div>
    );
  }

  const isLight = tone === 'ice';

  return (
    <div
      role="img"
      aria-label={alt}
      className={`${posClass} overflow-hidden ${TONE_CLASS[tone]} ${className}`}
    >
      <div
        aria-hidden="true"
        className={`absolute inset-0 ${isLight ? 'opacity-40' : 'editorial-grid-lines opacity-60'}`}
      />
      {/* Subtle architectural contour arcs */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <circle
          cx="340"
          cy="60"
          r="150"
          fill="none"
          stroke={isLight ? 'rgba(9,43,64,0.12)' : 'rgba(185,154,105,0.22)'}
          strokeWidth="0.75"
        />
        <circle
          cx="340"
          cy="60"
          r="210"
          fill="none"
          stroke={isLight ? 'rgba(9,43,64,0.08)' : 'rgba(220,232,237,0.12)'}
          strokeWidth="0.6"
        />
        <line
          x1="0"
          y1="220"
          x2="400"
          y2="140"
          stroke={isLight ? 'rgba(9,43,64,0.08)' : 'rgba(220,232,237,0.1)'}
          strokeWidth="0.6"
        />
      </svg>

      {!compact && (label || coordinates) && (
        <div className="relative h-full w-full p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] tracking-[0.14em] tabular-nums">
            <span className={isLight ? 'text-[#124B68]' : 'text-[#B99A69]'}>
              {coordinates || ''}
            </span>
          </div>
          {label && (
            <p
              className={`font-display text-2xl md:text-3xl leading-tight max-w-[16ch] ${
                isLight ? 'text-[#092B40]/85' : 'text-white/90'
              }`}
            >
              {label}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
