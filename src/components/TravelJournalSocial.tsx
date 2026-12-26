import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Play,
  X,
} from 'lucide-react';
import { InstagramPostItem } from '../types/odyssey';
import { buildWhatsappUrl, isValidHttpUrl } from '../utils/whatsapp';
import parkHeroImg from '../assets/images/park_hero_castle_fireworks_1798154597139.jpg';
import cruiseDisneyImg from '../assets/images/cruise_disney_ship_1798197691174.jpg';
import expBalloonImg from '../assets/images/exp_guide_balloon_1798157730949.jpg';
import cruiseIslandImg from '../assets/images/cruise_private_island_1798197692710.jpg';

export const FACEBOOK_DEFAULT_URL =
  'https://www.facebook.com/profile.php?id=61596777734489';

/** Clean brand icons matching Lucide stroke weight / crisp fills */
export const InstagramBrandIcon: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const FacebookBrandIcon: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
  </svg>
);

export const WhatsAppBrandIcon: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.89 9.89 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.82 14.01c-.24.68-1.41 1.31-1.94 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.38-.14-.2-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.3-.13.6.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.29 2.33 1.44.29.15.46.12.63-.07.17-.19.72-.85.92-1.14.19-.29.38-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.38Z" />
  </svg>
);

type NetworkFilter = 'todas' | 'instagram' | 'facebook' | 'whatsapp';

interface DiaryCard {
  id: string;
  network: Exclude<NetworkFilter, 'todas'>;
  networkLabel: string;
  title: string;
  caption: string;
  image: string;
  href: string;
  internalRoute?: string;
  mediaType?: 'image' | 'video';
}

interface TravelJournalSocialProps {
  instagramHandle?: string;
  instagramUrl: string;
  facebookUrl: string;
  vipGroupUrl?: string;
  whatsappNumber?: string;
  instagramPosts: InstagramPostItem[];
}

export const TravelJournalSocial: React.FC<TravelJournalSocialProps> = ({
  instagramHandle = '@odysseytur.viagens',
  instagramUrl,
  facebookUrl,
  vipGroupUrl,
  whatsappNumber,
  instagramPosts,
}) => {
  const [filter, setFilter] = useState<NetworkFilter>('todas');
  const [copied, setCopied] = useState(false);
  const [activeCardIdx, setActiveCardIdx] = useState<number | null>(null);

  const hasVipUrl = isValidHttpUrl(vipGroupUrl);
  const directWaUrl = buildWhatsappUrl(
    whatsappNumber,
    'Olá! Acompanho o Diário de Bordo da Odyssey Tur e gostaria de planejar minha próxima viagem.',
  );
  const primaryWaHref = hasVipUrl ? vipGroupUrl! : directWaUrl || '';

  const fallbackCards: DiaryCard[] = [
    {
      id: 'diario-parques',
      network: 'instagram',
      networkLabel: 'Instagram',
      title: 'Magia e fogos nos parques de Orlando',
      caption: 'Bastidores, dicas de mapa real e roteiros inteligentes para aproveitar Disney, Universal e SeaWorld.',
      image: parkHeroImg,
      href: instagramUrl,
      internalRoute: '/parques',
      mediaType: 'video',
    },
    {
      id: 'diario-cruzeiros',
      network: 'facebook',
      networkLabel: 'Facebook',
      title: 'Temporada de cruzeiros Disney, Costa e MSC',
      caption: 'Acompanhe na nossa página do Facebook as novidades de cabines, roteiros no Brasil e no Caribe.',
      image: cruiseDisneyImg,
      href: facebookUrl,
      internalRoute: '/cruzeiros',
    },
    {
      id: 'diario-aventuras',
      network: 'instagram',
      networkLabel: 'Instagram',
      title: 'Balonismo, rali 4x4 e experiências pelo mundo',
      caption: 'Inspirações visuais do nosso guia com dicas de aplicativos, regras de cada país e passeios em família.',
      image: expBalloonImg,
      href: instagramUrl,
      internalRoute: '/experiencias',
      mediaType: 'video',
    },
    {
      id: 'diario-vip',
      network: 'whatsapp',
      networkLabel: 'Canal VIP',
      title: 'Oportunidades e saídas em primeira mão',
      caption: 'Receba alertas de passagens, pacotes sazonais e roteiros sob medida direto no WhatsApp.',
      image: cruiseIslandImg,
      href: primaryWaHref || instagramUrl,
      internalRoute: '/planeje-sua-viagem',
    },
  ];

  // Combine real posts published in /admin (if any) with editorial channel showcases
  const cards: DiaryCard[] =
    instagramPosts.length > 0
      ? [
          ...instagramPosts.slice(0, 6).map((post) => ({
            id: post.id,
            network: 'instagram' as const,
            networkLabel: 'Instagram',
            title: post.caption || 'Registro Odyssey Tur',
            caption: post.caption || `Publicado em ${instagramHandle}`,
            image: post.imageUrl || parkHeroImg,
            href: post.postUrl || instagramUrl,
            mediaType: post.mediaType === 'video' ? ('video' as const) : ('image' as const),
          })),
          fallbackCards[1],
          fallbackCards[3],
        ]
      : fallbackCards;

  const visibleCards =
    filter === 'todas' ? cards : cards.filter((c) => c.network === filter);

  const activeCard =
    activeCardIdx !== null ? visibleCards[activeCardIdx] || null : null;

  useEffect(() => {
    if (activeCardIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCardIdx(null);
      if (e.key === 'ArrowRight') {
        setActiveCardIdx((prev) =>
          prev === null ? 0 : (prev + 1) % visibleCards.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveCardIdx((prev) =>
          prev === null
            ? 0
            : (prev - 1 + visibleCards.length) % visibleCards.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCardIdx, visibleCards.length]);

  const handleCopyHandle = async () => {
    try {
      await navigator.clipboard.writeText(instagramHandle);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const networks = [
    {
      id: 'instagram' as const,
      name: 'Instagram',
      handle: instagramHandle,
      desc: 'Bastidores, reels de destinos e dicas rápidas de viagem todos os dias.',
      cta: 'Seguir no Instagram',
      href: instagramUrl,
      icon: InstagramBrandIcon,
      iconBg: 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]',
      borderHover: 'hover:border-[#DD2A7B]/60',
    },
    {
      id: 'facebook' as const,
      name: 'Facebook',
      handle: 'Odyssey Tur',
      desc: 'Página oficial com roteiros completos, novidades, excursões e contato direto.',
      cta: 'Curtir no Facebook',
      href: facebookUrl,
      icon: FacebookBrandIcon,
      iconBg: 'bg-[#1877F2]',
      borderHover: 'hover:border-[#1877F2]/60',
    },
    {
      id: 'whatsapp' as const,
      name: hasVipUrl ? 'Canal VIP WhatsApp' : 'WhatsApp Oficial',
      handle: hasVipUrl ? 'Comunidade exclusiva' : whatsappNumber || 'Atendimento digital',
      desc: 'Receba oportunidades selecionadas e fale com a equipe em tempo real.',
      cta: hasVipUrl ? 'Entrar no Canal VIP' : primaryWaHref ? 'Chamar no WhatsApp' : 'Ir para contato',
      href: primaryWaHref || '/contato',
      isExternal: Boolean(primaryWaHref),
      icon: WhatsAppBrandIcon,
      iconBg: 'bg-[#25D366]',
      borderHover: 'hover:border-[#25D366]/60',
    },
  ];

  return (
    <section
      id="diario-de-bordo"
      className="relative py-20 lg:py-28 border-t border-white/10 scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-10">
        {/* Heading + Copy Handle + Social Quick Icons */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">
              Diário de bordo · Redes oficiais
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.1]">
              Acompanhe a Odyssey Tur onde você estiver.
            </h2>
            <p className="text-sm sm:text-base text-[#DCE8ED]/80 leading-relaxed max-w-xl">
              Escolha sua rede favorita para acompanhar bastidores, lançamentos de
              cruzeiros, parques e oportunidades de viagem.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleCopyHandle}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-white/20 bg-white/[0.04] text-xs font-semibold text-white hover:bg-white/[0.12] transition-colors whitespace-nowrap w-fit"
            >
              {copied ? (
                <>
                  <Check size={14} className="text-[#25D366]" />
                  {instagramHandle} copiado
                </>
              ) : (
                <>
                  <Copy size={13} className="text-[#B99A69]" />
                  Copiar {instagramHandle}
                </>
              )}
            </button>

            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Abrir Instagram da Odyssey Tur"
                className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center hover:scale-105 transition-transform shadow-md"
              >
                <InstagramBrandIcon className="w-[18px] h-[18px]" />
              </a>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Abrir página do Facebook da Odyssey Tur"
                className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:scale-105 transition-transform shadow-md"
              >
                <FacebookBrandIcon className="w-[18px] h-[18px]" />
              </a>
              {primaryWaHref && (
                <a
                  href={primaryWaHref}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Abrir WhatsApp da Odyssey Tur"
                  className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-105 transition-transform shadow-md"
                >
                  <WhatsAppBrandIcon className="w-[18px] h-[18px]" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* 3 Interactive Social Network Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {networks.map((net) => {
            const Icon = net.icon;
            const isSelected = filter === net.id;
            return (
              <div
                key={net.id}
                className={`rounded-3xl border p-6 flex flex-col justify-between gap-5 transition-all ${
                  isSelected
                    ? 'bg-white/[0.1] border-[#B99A69]'
                    : 'bg-white/[0.045] border-white/12'
                } ${net.borderHover}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`w-12 h-12 rounded-2xl ${net.iconBg} text-white flex items-center justify-center shrink-0 shadow-lg`}
                    >
                      <Icon className="w-6 h-6" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-xl text-white leading-tight">
                        {net.name}
                      </h3>
                      <p className="text-xs text-[#DFC18C] truncate mt-0.5">
                        {net.handle}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#DCE8ED]/80 leading-relaxed">
                  {net.desc}
                </p>

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/10">
                  {'isExternal' in net && !net.isExternal ? (
                    <Link
                      to={net.href}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#DFC18C] transition-colors whitespace-nowrap"
                    >
                      {net.cta}
                      <ArrowRight size={14} />
                    </Link>
                  ) : (
                    <a
                      href={net.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#DFC18C] transition-colors whitespace-nowrap"
                    >
                      {net.cta}
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      setFilter((prev) => (prev === net.id ? 'todas' : net.id))
                    }
                    className="text-[11px] font-medium text-[#DCE8ED]/70 hover:text-white transition-colors whitespace-nowrap"
                  >
                    {isSelected ? 'Mostrar tudo' : 'Filtrar destaques'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Filter Bar for Diary Highlights */}
        <div className="flex items-center justify-between gap-4 pt-2">
          <div
            role="tablist"
            aria-label="Filtrar diário de bordo por rede social"
            className="flex gap-2 overflow-x-auto no-scrollbar pb-1"
          >
            {(
              [
                { id: 'todas', label: 'Todos os destaques' },
                { id: 'instagram', label: 'Instagram' },
                { id: 'facebook', label: 'Facebook' },
                { id: 'whatsapp', label: 'Canal VIP' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(tab.id);
                    setActiveCardIdx(null);
                  }}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#B99A69] text-[#092B40] border-[#B99A69]'
                      : 'bg-white/[0.04] text-[#DCE8ED] border-white/15 hover:bg-white/[0.1]'
                  }`}
                >
                  {tab.id === 'instagram' && <InstagramBrandIcon className="w-3.5 h-3.5" />}
                  {tab.id === 'facebook' && <FacebookBrandIcon className="w-3.5 h-3.5" />}
                  {tab.id === 'whatsapp' && <WhatsAppBrandIcon className="w-3.5 h-3.5" />}
                  {tab.label}
                </button>
              );
            })}
          </div>

          <span className="hidden sm:inline text-xs text-[#DCE8ED]/65 tabular-nums whitespace-nowrap">
            {visibleCards.length}{' '}
            {visibleCards.length === 1 ? 'registro' : 'registros'}
          </span>
        </div>

        {/* Interactive Photo & Story Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {visibleCards.map((card, idx) => (
              <button
                key={card.id}
                type="button"
                onClick={() => setActiveCardIdx(idx)}
                className="group relative aspect-[4/5] rounded-3xl overflow-hidden text-left bg-[#092B40] border border-white/12 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A69]"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#04131E]/95 via-[#04131E]/28 to-[#04131E]/40"
                />

                {/* Top Network Icon Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span
                    className={`w-9 h-9 rounded-full text-white flex items-center justify-center shadow-md ${
                      card.network === 'instagram'
                        ? 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]'
                        : card.network === 'facebook'
                        ? 'bg-[#1877F2]'
                        : 'bg-[#25D366]'
                    }`}
                  >
                    {card.network === 'instagram' ? (
                      <InstagramBrandIcon className="w-4 h-4" />
                    ) : card.network === 'facebook' ? (
                      <FacebookBrandIcon className="w-4 h-4" />
                    ) : (
                      <WhatsAppBrandIcon className="w-4 h-4" />
                    )}
                  </span>

                  {card.mediaType === 'video' && (
                    <span className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md border border-white/35 text-white flex items-center justify-center">
                      <Play size={14} fill="currentColor" className="ml-0.5" />
                    </span>
                  )}
                </div>

                <div className="absolute bottom-0 inset-x-0 p-5 space-y-1.5">
                  <p className="text-[11px] font-medium tracking-[0.12em] text-[#DFC18C]">
                    {card.networkLabel}
                  </p>
                  <h3 className="font-display text-xl text-white leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#DCE8ED]/80 line-clamp-2 leading-relaxed">
                    {card.caption}
                  </p>
                </div>
              </button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Interactive Lightbox Preview */}
      <AnimatePresence>
        {activeCard && activeCardIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCardIdx(null)}
            className="fixed inset-0 z-50 bg-[#04131E]/92 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={activeCard.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90svh] overflow-y-auto rounded-3xl bg-[#092B40] border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveCardIdx(null)}
                aria-label="Fechar destaque"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-white hover:text-[#092B40] transition-colors"
              >
                <X size={18} />
              </button>

              <div className="relative aspect-[16/10] w-full bg-[#051824] overflow-hidden">
                <img
                  src={activeCard.image}
                  alt={activeCard.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover animate-ken-burns"
                />
                {visibleCards.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveCardIdx(
                          (activeCardIdx - 1 + visibleCards.length) %
                            visibleCards.length,
                        )
                      }
                      aria-label="Registro anterior"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/45 text-white flex items-center justify-center hover:bg-white hover:text-[#092B40] transition-colors"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveCardIdx((activeCardIdx + 1) % visibleCards.length)
                      }
                      aria-label="Próximo registro"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/45 text-white flex items-center justify-center hover:bg-white hover:text-[#092B40] transition-colors"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div className="space-y-2 max-w-lg">
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#DFC18C] inline-flex items-center gap-2">
                    {activeCard.network === 'instagram' && (
                      <InstagramBrandIcon className="w-3.5 h-3.5" />
                    )}
                    {activeCard.network === 'facebook' && (
                      <FacebookBrandIcon className="w-3.5 h-3.5" />
                    )}
                    {activeCard.network === 'whatsapp' && (
                      <WhatsAppBrandIcon className="w-3.5 h-3.5" />
                    )}
                    {activeCard.networkLabel}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl text-white leading-tight">
                    {activeCard.title}
                  </h3>
                  <p className="text-sm text-[#DCE8ED]/85 leading-relaxed">
                    {activeCard.caption}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5 shrink-0">
                  <a
                    href={activeCard.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-[#B99A69] text-[#092B40] text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap"
                  >
                    Abrir no {activeCard.networkLabel}
                    <ArrowUpRight size={14} />
                  </a>
                  {activeCard.internalRoute && (
                    <Link
                      to={activeCard.internalRoute}
                      onClick={() => setActiveCardIdx(null)}
                      className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-white/25 text-white text-xs font-semibold hover:bg-white/10 transition-colors whitespace-nowrap"
                    >
                      Explorar seção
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
