import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { useOdyssey } from '../context/OdysseyContext';
import { buildWhatsappUrl, isValidHttpUrl } from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';
import { WhatsAppFab } from './WhatsAppFab';
import { MobileBottomNav } from './MobileBottomNav';
import { SeoHead } from './SeoHead';
import { CompanyCredentials } from './CompanyCredentials';
import {
  FACEBOOK_DEFAULT_URL,
  FacebookBrandIcon,
  InstagramBrandIcon,
  WhatsAppBrandIcon,
} from './TravelJournalSocial';

const NAV_LINKS = [
  { label: 'Destinos', to: '/destinos' },
  { label: 'Experiências', to: '/experiencias' },
  { label: 'Parques', to: '/parques' },
  { label: 'Cruzeiros', to: '/cruzeiros' },
  { label: 'Excursões', to: '/excursoes' },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { settings } = useOdyssey();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = location.pathname === '/';
  const isParksRoute =
    location.pathname === '/parques' || location.pathname.startsWith('/parques/');
  const isCruisesRoute =
    location.pathname === '/cruzeiros' || location.pathname.startsWith('/cruzeiros/');
  const isTransparent = (isHome || isParksRoute || isCruisesRoute) && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    if (location.hash) {
      const targetId = location.hash.slice(1);
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const hasVipUrl = isValidHttpUrl(settings.vipGroupUrl);
  const instagramUrl = isValidHttpUrl(settings.instagramUrl)
    ? settings.instagramUrl
    : 'https://www.instagram.com/odysseytur.viagens/';
  const facebookUrl = isValidHttpUrl(settings.facebookUrl)
    ? settings.facebookUrl!
    : FACEBOOK_DEFAULT_URL;
  const whatsappUrl = buildWhatsappUrl(
    settings.whatsappNumber,
    'Olá! Vim pelo site da Odyssey Tur e gostaria de atendimento.',
  );
  const mainStoreUrl =
    [
      settings.storePackagesUrl,
      settings.storeFlightsUrl,
      settings.storeHotelsUrl,
      settings.storeCruisesUrl,
      settings.storeParksUrl,
      settings.storeTransfersUrl,
    ].find((url) => isValidHttpUrl(url)) || '';

  const handleStoreAnchorClick = () => {
    setMobileOpen(false);
    if (isHome) {
      const el = document.getElementById('loja-online');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isDestinationsRoute =
    location.pathname === '/destinos' || location.pathname.startsWith('/destinos/');
  const isExperiencesRoute =
    location.pathname === '/experiencias' || location.pathname.startsWith('/experiencias/');
  const isDarkHome = isHome || isDestinationsRoute || isParksRoute || isCruisesRoute;

  return (
    <div
      className={`min-h-screen flex flex-col ${
        isDarkHome
          ? 'bg-[#061B29] text-white'
          : isExperiencesRoute
          ? 'bg-[#F7F4EE] text-[#1C2621]'
          : 'bg-white text-[#17232B]'
      }`}
    >
      <SeoHead />
      {/* Strict 3-Zone Top Bar Contract */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          isTransparent
            ? 'bg-gradient-to-b from-[#092B40]/75 to-transparent text-white'
            : isDarkHome
            ? 'bg-[#061B29]/90 backdrop-blur-md text-white border-b border-white/10'
            : isExperiencesRoute
            ? 'bg-[#F7F4EE]/95 backdrop-blur-md text-[#1C2621] border-b border-[#DBD3C4]'
            : 'bg-white/95 backdrop-blur-md text-[#092B40] border-b border-[#092B40]/10'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Authentic Odyssey Tur brand mark */}
          <Link
            to="/"
            className="whitespace-nowrap shrink-0 flex items-center"
            aria-label="Odyssey Tur — Página inicial"
          >
            <BrandLogo
              variant={isTransparent || isDarkHome ? 'light' : 'dark'}
              customLogoUrl={settings.logoUrl}
              size="header"
            />
          </Link>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium"
          >
            {NAV_LINKS.map((item) => {
              const active =
                location.pathname === item.to ||
                location.pathname.startsWith(`${item.to}/`);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    isTransparent || isDarkHome
                      ? active
                        ? 'text-white'
                        : 'text-white/80 hover:text-white'
                      : isExperiencesRoute
                      ? active
                        ? 'text-[#1D4D3D]'
                        : 'text-[#1C2621]/75 hover:text-[#1D4D3D]'
                      : active
                      ? 'text-[#092B40]'
                      : 'text-[#17232B]/75 hover:text-[#092B40]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] ${
                        isExperiencesRoute ? 'bg-[#1D4D3D]' : 'bg-[#B99A69]'
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Online store + primary plan action (+ mobile menu toggle) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Compact mobile store button */}
            {mainStoreUrl ? (
              <a
                href={mainStoreUrl}
                target="_blank"
                rel="noreferrer"
                className={`sm:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors ${
                  isTransparent || isDarkHome
                    ? 'border-white/35 bg-white/10 text-white active:bg-white active:text-[#092B40]'
                    : isExperiencesRoute
                    ? 'border-[#1D4D3D]/35 bg-white/60 text-[#1D4D3D]'
                    : 'border-[#092B40]/20 bg-[#F5F7F8] text-[#092B40]'
                }`}
              >
                <ShoppingBag size={13} />
                Compre
              </a>
            ) : (
              <Link
                to="/#loja-online"
                onClick={handleStoreAnchorClick}
                className={`sm:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors ${
                  isTransparent || isDarkHome
                    ? 'border-white/35 bg-white/10 text-white active:bg-white active:text-[#092B40]'
                    : isExperiencesRoute
                    ? 'border-[#1D4D3D]/35 bg-white/60 text-[#1D4D3D]'
                    : 'border-[#092B40]/20 bg-[#F5F7F8] text-[#092B40]'
                }`}
              >
                <ShoppingBag size={13} />
                Compre
              </Link>
            )}

            {mainStoreUrl ? (
              <a
                href={mainStoreUrl}
                target="_blank"
                rel="noreferrer"
                className={`hidden sm:inline-flex items-center gap-1.5 px-4 xl:px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-all border ${
                  isTransparent || isDarkHome
                    ? 'border-white/40 bg-white/10 text-white hover:bg-white hover:text-[#092B40]'
                    : isExperiencesRoute
                    ? 'border-[#1D4D3D]/35 text-[#1D4D3D] hover:bg-[#1D4D3D]/10'
                    : 'border-[#092B40]/25 text-[#092B40] hover:bg-[#092B40]/6'
                }`}
              >
                <ShoppingBag size={15} />
                Compre online
                <ArrowUpRight size={14} />
              </a>
            ) : (
              <Link
                to="/#loja-online"
                onClick={handleStoreAnchorClick}
                className={`hidden sm:inline-flex items-center gap-1.5 px-4 xl:px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-all border ${
                  isTransparent || isDarkHome
                    ? 'border-white/40 bg-white/10 text-white hover:bg-white hover:text-[#092B40]'
                    : isExperiencesRoute
                    ? 'border-[#1D4D3D]/35 text-[#1D4D3D] hover:bg-[#1D4D3D]/10'
                    : 'border-[#092B40]/25 text-[#092B40] hover:bg-[#092B40]/6'
                }`}
              >
                <ShoppingBag size={15} />
                Compre online
              </Link>
            )}
            <Link
              to="/planeje-sua-viagem"
              className={`hidden sm:inline-flex items-center px-4 xl:px-6 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-all shadow-sm ${
                isTransparent || isDarkHome
                  ? 'bg-[#B99A69] text-[#092B40] hover:bg-white'
                  : isExperiencesRoute
                  ? 'bg-[#1D4D3D] text-white hover:bg-[#14372B]'
                  : 'bg-[#092B40] text-white hover:bg-[#124B68]'
              }`}
            >
              Planejar viagem
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileOpen}
              className={`lg:hidden p-2 -mr-2 min-w-[44px] min-h-[44px] flex items-center justify-center ${
                isTransparent || isDarkHome
                  ? 'text-white'
                  : isExperiencesRoute
                  ? 'text-[#1C2621]'
                  : 'text-[#092B40]'
              }`}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-20 z-40 bg-[#092B40] text-white overflow-y-auto lg:hidden"
          >
            <nav
              aria-label="Navegação móvel"
              className="px-6 py-8 pb-[calc(3rem+env(safe-area-inset-bottom))] flex flex-col gap-1"
            >
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="font-display text-3xl py-3.5 min-h-[48px] flex items-center justify-between border-b border-white/10 text-white hover:text-[#B99A69] transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={18} className="text-[#B99A69]/70" />
                </Link>
              ))}
              <div className="grid grid-cols-2 gap-x-4 pt-4">
                <Link
                  to="/sobre"
                  className="text-base py-3 min-h-[44px] flex items-center text-[#DCE8ED] hover:text-white"
                >
                  Sobre a agência
                </Link>
                <Link
                  to="/contato"
                  className="text-base py-3 min-h-[44px] flex items-center text-[#DCE8ED] hover:text-white"
                >
                  Contato
                </Link>
              </div>
              <div className="flex flex-col gap-3 pt-5">
                <Link
                  to="/planeje-sua-viagem"
                  className="inline-flex items-center justify-center px-6 py-4 rounded-full bg-[#B99A69] text-[#092B40] font-semibold text-sm"
                >
                  Planejar minha viagem
                </Link>
                {mainStoreUrl ? (
                  <a
                    href={mainStoreUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#092B40] font-semibold text-sm"
                  >
                    <ShoppingBag size={16} />
                    Compre online
                    <ArrowUpRight size={15} />
                  </a>
                ) : (
                  <Link
                    to="/#loja-online"
                    onClick={handleStoreAnchorClick}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#092B40] font-semibold text-sm"
                  >
                    <ShoppingBag size={16} />
                    Compre online
                  </Link>
                )}
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] text-white font-semibold text-sm"
                  >
                    <MessageCircle size={17} />
                    Falar no WhatsApp
                  </a>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-6 mt-4 border-t border-white/10 text-sm text-[#DCE8ED]">
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <span className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center shrink-0">
                    <InstagramBrandIcon className="w-3.5 h-3.5" />
                  </span>
                  {settings.instagramHandle || '@odysseytur.viagens'}
                </a>
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <span className="w-7 h-7 rounded-full bg-[#1877F2] text-white flex items-center justify-center shrink-0">
                    <FacebookBrandIcon className="w-3.5 h-3.5" />
                  </span>
                  Facebook
                </a>
                {hasVipUrl && (
                  <a
                    href={settings.vipGroupUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                      <WhatsAppBrandIcon className="w-3.5 h-3.5" />
                    </span>
                    Canal VIP
                  </a>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <main className="flex-1">{children}</main>

      {/* Institutional Ocean Deep / Botanical Forest Footer */}
      <footer
        className={`text-white border-t border-white/10 ${
          isDarkHome
            ? 'bg-[#051520]'
            : isExperiencesRoute
            ? 'bg-[#143026]'
            : 'bg-[#092B40]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-14 pb-[calc(6.5rem+env(safe-area-inset-bottom))] lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/12">
            <div className="lg:col-span-4 space-y-5">
              <Link to="/" className="inline-block" aria-label="Odyssey Tur">
                <BrandLogo
                  variant="light"
                  customLogoUrl={settings.logoUrl}
                  size="footer"
                />
              </Link>
              <p className="text-sm text-[#DCE8ED]/85 leading-relaxed max-w-sm">
                Agência de viagens em Presidente Prudente, SP, com atendimento
                digital para todo o Brasil. Conectamos você a destinos,
                hospedagens, parques, cruzeiros e excursões com planejamento
                personalizado.
              </p>
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram da Odyssey Tur"
                  className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center hover:scale-105 transition-transform shadow-sm"
                >
                  <InstagramBrandIcon className="w-4 h-4" />
                </a>
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook da Odyssey Tur"
                  className="w-9 h-9 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:scale-105 transition-transform shadow-sm"
                >
                  <FacebookBrandIcon className="w-4 h-4" />
                </a>
                {(hasVipUrl || whatsappUrl) && (
                  <a
                    href={hasVipUrl ? settings.vipGroupUrl : whatsappUrl!}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={hasVipUrl ? 'Canal VIP no WhatsApp' : 'WhatsApp da Odyssey Tur'}
                    className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-105 transition-transform shadow-sm"
                  >
                    <WhatsAppBrandIcon className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#B99A69]">
                Explorar
              </h3>
              <ul className="space-y-2.5 text-sm text-[#DCE8ED]/90">
                <li><Link to="/destinos" className="hover:text-white transition-colors">Destinos</Link></li>
                <li><Link to="/experiencias" className="hover:text-white transition-colors">Experiências</Link></li>
                <li><Link to="/parques" className="hover:text-white transition-colors">Parques temáticos</Link></li>
                <li><Link to="/cruzeiros" className="hover:text-white transition-colors">Cruzeiros</Link></li>
                <li><Link to="/excursoes" className="hover:text-white transition-colors">Excursões</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#B99A69]">
                Agência
              </h3>
              <ul className="space-y-2.5 text-sm text-[#DCE8ED]/90">
                <li><Link to="/sobre" className="hover:text-white transition-colors">Sobre a Odyssey Tur</Link></li>
                <li><Link to="/planeje-sua-viagem" className="hover:text-white transition-colors">Planeje sua viagem</Link></li>
                <li><Link to="/contato" className="hover:text-white transition-colors">Contato</Link></li>
                <li>
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <InstagramBrandIcon className="w-3.5 h-3.5 text-[#DFC18C]" />
                    Instagram {settings.instagramHandle || '@odysseytur.viagens'}
                  </a>
                </li>
                <li>
                  <a
                    href={facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <FacebookBrandIcon className="w-3.5 h-3.5 text-[#DFC18C]" />
                    Facebook Odyssey Tur
                  </a>
                </li>
                {hasVipUrl && (
                  <li>
                    <a
                      href={settings.vipGroupUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      Grupo VIP
                    </a>
                  </li>
                )}
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#B99A69]">
                Legal
              </h3>
              <ul className="space-y-2.5 text-sm text-[#DCE8ED]/90">
                <li><Link to="/privacidade" className="hover:text-white transition-colors">Política de privacidade</Link></li>
                <li><Link to="/termos" className="hover:text-white transition-colors">Termos de uso</Link></li>
                <li><Link to="/admin" className="hover:text-white transition-colors">Área administrativa</Link></li>
              </ul>
            </div>
          </div>

          <CompanyCredentials settings={settings} variant="footer" />

          <div className="pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs text-[#DCE8ED]/70">
            <p>© {new Date().getFullYear()} Odyssey Tur · odysseytur.com.br</p>
            {settings.legalInfo ? (
              <p className="max-w-xl md:text-right">{settings.legalInfo}</p>
            ) : (
              <p>Todos os direitos reservados.</p>
            )}
          </div>
        </div>
      </footer>

      {!mobileOpen && <WhatsAppFab />}
      {!mobileOpen && (
        <MobileBottomNav
          mainStoreUrl={mainStoreUrl}
          onStoreAnchorClick={handleStoreAnchorClick}
          variant={isDarkHome ? 'dark' : isExperiencesRoute ? 'paper' : 'light'}
        />
      )}
    </div>
  );
};
