import React from 'react';
import { BRAND_ASSETS } from '../data/editorialCatalog';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  customLogoUrl?: string;
  size?: 'header' | 'footer' | 'badge';
  className?: string;
}

/**
 * Renders the authentic Odyssey Tur transparent PNG logo tightly cropped
 * around its artwork bounds (x: 22..478, y: 90..398 within 500x500):
 * - "light": crisp solid white inversion over Ocean Deep / hero photography
 * - "dark": transparent navy-blue logo over white surfaces (bottom-right mark cropped cleanly out)
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  customLogoUrl,
  size = 'header',
  className = '',
}) => {
  if (customLogoUrl) {
    return (
      <img
        src={customLogoUrl}
        alt="Odyssey Tur"
        referrerPolicy="no-referrer"
        className={`${size === 'footer' ? 'h-16' : 'h-12'} w-auto object-contain ${className}`}
      />
    );
  }

  const dims =
    size === 'footer'
      ? 'w-[186px] h-[126px]'
      : size === 'badge'
      ? 'w-[148px] h-[100px]'
      : 'w-[106px] h-[72px]';

  const src = BRAND_ASSETS.logoBlue;

  return (
    <div className={`relative overflow-hidden shrink-0 ${dims} ${className}`}>
      <img
        src={src}
        alt="Odyssey Tur"
        className={`absolute max-w-none pointer-events-none select-none ${
          variant === 'light'
            ? 'brightness-0 invert drop-shadow-[0_1px_6px_rgba(9,43,64,0.45)]'
            : ''
        }`}
        style={{
          width: '109.65%',
          height: '162.34%',
          left: '-4.82%',
          top: '-29.22%',
        }}
      />
    </div>
  );
};
