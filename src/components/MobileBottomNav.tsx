import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Anchor, Home, Map, ShoppingBag, Sparkles } from 'lucide-react';

interface MobileBottomNavProps {
  mainStoreUrl: string;
  onStoreAnchorClick: () => void;
  variant: 'dark' | 'paper' | 'light';
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  mainStoreUrl,
  onStoreAnchorClick,
  variant,
}) => {
  const location = useLocation();

  if (location.pathname.startsWith('/admin')) return null;

  const isActive = (path: string) =>
    path === '/'
      ? location.pathname === '/'
      : location.pathname === path || location.pathname.startsWith(`${path}/`);

  const surfaceClass =
    variant === 'dark'
      ? 'bg-[#061B29]/95 border-white/12 text-white/65'
      : variant === 'paper'
      ? 'bg-[#F7F4EE]/95 border-[#DBD3C4] text-[#4B5851]'
      : 'bg-white/95 border-[#092B40]/12 text-[#5B6B76]';

  const activeTextClass =
    variant === 'dark'
      ? 'text-[#DFC18C]'
      : variant === 'paper'
      ? 'text-[#1D4D3D]'
      : 'text-[#092B40]';

  const indicatorClass =
    variant === 'dark'
      ? 'bg-[#DFC18C]'
      : variant === 'paper'
      ? 'bg-[#1D4D3D]'
      : 'bg-[#092B40]';

  const navItems = [
    { label: 'Início', to: '/', icon: Home },
    { label: 'Parques', to: '/parques', icon: Sparkles },
    { label: 'Cruzeiros', to: '/cruzeiros', icon: Anchor },
    { label: 'Guias', to: '/experiencias', icon: Map },
  ];

  const storeClass = `relative flex-1 min-w-0 min-h-[56px] flex flex-col items-center justify-center gap-1 text-[11px] font-semibold whitespace-nowrap transition-colors ${
    variant === 'dark'
      ? 'text-white/80 active:text-[#DFC18C]'
      : variant === 'paper'
      ? 'text-[#1D4D3D] active:opacity-80'
      : 'text-[#092B40] active:opacity-80'
  }`;

  return (
    <nav
      aria-label="Acesso rápido mobile"
      className={`lg:hidden fixed bottom-0 inset-x-0 z-40 backdrop-blur-lg border-t shadow-[0_-8px_24px_rgba(4,20,31,0.18)] pb-[env(safe-area-inset-bottom)] ${surfaceClass}`}
    >
      <div className="flex items-stretch h-[60px] px-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              aria-current={active ? 'page' : undefined}
              className={`relative flex-1 min-w-0 min-h-[56px] flex flex-col items-center justify-center gap-1 text-[11px] font-medium whitespace-nowrap transition-colors ${
                active ? `${activeTextClass} font-semibold` : 'hover:opacity-100'
              }`}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className={`absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2.5px] rounded-b-full ${indicatorClass}`}
                />
              )}
              <Icon size={20} strokeWidth={active ? 2.2 : 1.75} />
              <span>{item.label}</span>
            </Link>
          );
        })}

        {mainStoreUrl ? (
          <a
            href={mainStoreUrl}
            target="_blank"
            rel="noreferrer"
            className={storeClass}
          >
            <ShoppingBag size={20} strokeWidth={1.9} />
            <span>Loja</span>
          </a>
        ) : (
          <Link
            to="/#loja-online"
            onClick={onStoreAnchorClick}
            className={storeClass}
          >
            <ShoppingBag size={20} strokeWidth={1.9} />
            <span>Loja</span>
          </Link>
        )}
      </div>
    </nav>
  );
};
