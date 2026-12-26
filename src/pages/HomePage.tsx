import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  Compass,
  Headphones,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Users,
} from 'lucide-react';
import { useOdyssey } from '../context/OdysseyContext';
import {
  BRAND_ASSETS,
  DISCOVERY_PATHS,
  EDITORIAL_MEDIA,
  HERO_SLIDES,
  ONLINE_STORE_CATEGORIES,
} from '../data/editorialCatalog';
import { EditorialMedia } from '../components/EditorialMedia';
import { ExcursionCalendar } from '../components/ExcursionCalendar';
import { VideoShowcase } from '../components/VideoShowcase';
import { TravelerReviews } from '../components/TravelerReviews';
import { FeaturedDestinationsBento } from '../components/FeaturedDestinationsBento';
import { ExperiencesAccordionGallery } from '../components/ExperiencesAccordionGallery';
import { ParksCinemaStage } from '../components/ParksCinemaStage';
import {
  FACEBOOK_DEFAULT_URL,
  TravelJournalSocial,
} from '../components/TravelJournalSocial';
import { EDITORIAL_EASE, RevealBlock } from '../components/MotionPrimitives';
import { buildWhatsappUrl, isValidHttpUrl } from '../utils/whatsapp';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const {
    settings,
    destinations,
    experiences,
    parks,
    cruises,
    excursions,
    instagramPosts,
    reviews,
  } = useOdyssey();

  const [activeSlide, setActiveSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  const archScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (heroPaused) return;
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [heroPaused]);

  const currentSlide = HERO_SLIDES[activeSlide];
  const orderedHeroCards = [
    ...HERO_SLIDES.slice(activeSlide),
    ...HERO_SLIDES.slice(0, activeSlide),
  ];

  const scrollArch = (dir: -1 | 1) => {
    const el = archScrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.round(el.clientWidth * 0.65), behavior: 'smooth' });
  };

  const whatsappHeroUrl = buildWhatsappUrl(
    settings.whatsappNumber,
    'Olá! Vim pelo site da Odyssey Tur e gostaria de planejar minha próxima viagem.',
  );
  const whatsappVipUrl = buildWhatsappUrl(
    settings.whatsappNumber,
    'Olá! Quero entrar na Comunidade VIP da Odyssey Tur para receber oportunidades e novidades de viagem.',
  );
  const hasVipUrl = isValidHttpUrl(settings.vipGroupUrl);
  const instagramUrl = isValidHttpUrl(settings.instagramUrl)
    ? settings.instagramUrl!
    : 'https://www.instagram.com/odysseytur.viagens/';
  const facebookUrl = isValidHttpUrl(settings.facebookUrl)
    ? settings.facebookUrl!
    : FACEBOOK_DEFAULT_URL;

  const configuredStoreLinks = ONLINE_STORE_CATEGORIES.filter((cat) =>
    isValidHttpUrl(settings[cat.key]),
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
  const cruisesStoreUrl = isValidHttpUrl(settings.storeCruisesUrl)
    ? settings.storeCruisesUrl!
    : mainStoreUrl;

  const heroVideo = isValidHttpUrl(settings.heroVideoUrl) ? settings.heroVideoUrl : '';
  const heroTitle =
    activeSlide === 0 && settings.heroTitle ? settings.heroTitle : currentSlide.title;
  const heroSubtitle =
    activeSlide === 0 && settings.heroSubtitle
      ? settings.heroSubtitle
      : currentSlide.description;

  return (
    <div className="ocean-canvas text-white">
      {/* SECTION 1 — CINEMATIC HERO WITH DESTINATION CARD CAROUSEL */}
      <section
        className="relative min-h-[92svh] sm:min-h-[90vh] lg:min-h-[96vh] w-full overflow-hidden bg-[#092B40] text-white flex flex-col justify-between"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
      >
        <div className="absolute inset-0">
          {heroVideo && activeSlide === 0 ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              poster={currentSlide.image}
              className="w-full h-full object-cover"
            >
              <source src={heroVideo} type="video/mp4" />
            </video>
          ) : (
            <AnimatePresence mode="sync">
              <motion.img
                key={currentSlide.id}
                src={
                  activeSlide === 0 && settings.heroImageUrl
                    ? settings.heroImageUrl
                    : currentSlide.image
                }
                alt={currentSlide.title}
                loading="eager"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.1, ease: EDITORIAL_EASE }}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#092B40]/45 lg:bg-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#092B40]/92 via-[#092B40]/60 to-[#092B40]/32"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#092B40] via-[#092B40]/20 to-[#092B40]/55"
          />
        </div>

        {/* Hero main content grid */}
        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 lg:px-12 pt-24 sm:pt-32 lg:pt-40 pb-6 lg:pb-10 flex-1 flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full">
            <div className="lg:col-span-6 space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0.35, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0.25, y: -6 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                  className="space-y-4"
                >
                  <p className="text-xs font-medium tracking-[0.16em] text-[#B99A69]">
                    {currentSlide.regionLabel}
                  </p>
                  <h1 className="font-display text-[38px] sm:text-5xl lg:text-6xl xl:text-[68px] font-normal leading-[1.06] tracking-tight text-white">
                    {heroTitle}
                  </h1>
                  <p className="text-[15px] sm:text-lg text-[#DCE8ED] leading-relaxed max-w-xl font-light">
                    {heroSubtitle}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
                {hasVipUrl ? (
                  <a
                    href={settings.vipGroupUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#B99A69] text-[#092B40] text-sm font-semibold hover:bg-white transition-colors shadow-lg shadow-black/25"
                  >
                    <Users size={17} />
                    Entrar na Comunidade VIP
                    <ArrowUpRight size={16} />
                  </a>
                ) : (
                  <a
                    href="#comunidade"
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#B99A69] text-[#092B40] text-sm font-semibold hover:bg-white transition-colors shadow-lg shadow-black/25"
                  >
                    <Users size={17} />
                    Entrar na Comunidade VIP
                  </a>
                )}

                {whatsappHeroUrl ? (
                  <a
                    href={whatsappHeroUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white text-[#092B40] text-sm font-semibold hover:bg-[#DCE8ED] transition-colors"
                  >
                    <MessageCircle size={17} className="text-[#1FB858]" />
                    Planejar no WhatsApp
                  </a>
                ) : (
                  <Link
                    to="/planeje-sua-viagem"
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white text-[#092B40] text-sm font-semibold hover:bg-[#DCE8ED] transition-colors"
                  >
                    Planejar minha viagem
                    <ArrowRight size={16} />
                  </Link>
                )}
              </div>

              {/* Mobile balanced 3x2 visual destination grid — zero clipped cards */}
              <div className="lg:hidden pt-2 grid grid-cols-3 gap-2.5">
                {HERO_SLIDES.map((slide, idx) => {
                  const isCurrent = idx === activeSlide;
                  return (
                    <button
                      key={`mob-${slide.id}`}
                      type="button"
                      onClick={() => {
                        if (isCurrent) {
                          navigate(slide.to);
                        } else {
                          setActiveSlide(idx);
                        }
                      }}
                      className={`group relative h-[108px] sm:h-[126px] rounded-2xl overflow-hidden text-left transition-all ${
                        isCurrent
                          ? 'ring-2 ring-[#B99A69] shadow-lg shadow-black/35'
                          : 'opacity-85 border border-white/15'
                      }`}
                      aria-label={
                        isCurrent ? `Abrir ${slide.shortTitle}` : `Visualizar ${slide.shortTitle}`
                      }
                    >
                      <img
                        src={slide.image}
                        alt={slide.shortTitle}
                        className="w-full h-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#092B40]/95 via-[#092B40]/30 to-transparent"
                      />
                      <div className="absolute bottom-0 inset-x-0 p-2">
                        <p className="text-[9px] font-medium tracking-[0.04em] text-[#DFC18C] truncate">
                          {slide.regionLabel === 'Coleção Odyssey Tur' ? 'Coleção' : slide.regionLabel}
                        </p>
                        <p className="font-display text-[13px] text-white leading-tight truncate">
                          {slide.shortTitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right floating rounded destination cards carousel */}
            <div className="hidden lg:flex lg:col-span-6 flex-col gap-5">
              <div className="flex gap-4 overflow-hidden pl-4">
                {orderedHeroCards.slice(0, 3).map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      const target = HERO_SLIDES.findIndex((s) => s.id === slide.id);
                      if (idx === 0) {
                        navigate(slide.to);
                      } else if (target >= 0) {
                        setActiveSlide(target);
                      }
                    }}
                    className={`group relative rounded-3xl overflow-hidden text-left shrink-0 transition-all duration-500 ${
                      idx === 0
                        ? 'w-[250px] h-[340px] ring-2 ring-[#B99A69] shadow-2xl shadow-black/40'
                        : 'w-[195px] h-[300px] mt-5 opacity-80 hover:opacity-100'
                    }`}
                    aria-label={
                      idx === 0 ? `Explorar ${slide.shortTitle}` : `Visualizar ${slide.shortTitle}`
                    }
                  >
                    <img
                      src={slide.image}
                      alt={slide.shortTitle}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#092B40]/92 via-[#092B40]/15 to-transparent"
                    />
                    <div className="absolute bottom-0 inset-x-0 p-5 space-y-1">
                      <p className="text-[11px] font-medium tracking-[0.1em] text-[#B99A69]">
                        {slide.regionLabel}
                      </p>
                      <h3 className="font-display text-2xl text-white leading-tight">
                        {slide.shortTitle}
                      </h3>
                      <p className="text-xs text-[#DCE8ED]/85">{slide.subtitle}</p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between pl-4 pr-2">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                    }
                    aria-label="Destino anterior"
                    className="w-10 h-10 rounded-full border border-white/35 bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white hover:text-[#092B40] transition-colors"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                    aria-label="Próximo destino"
                    className="w-10 h-10 rounded-full border border-white/35 bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white hover:text-[#092B40] transition-colors"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {HERO_SLIDES.map((s, i) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveSlide(i)}
                      aria-label={`Ir para ${s.shortTitle}`}
                      className={`h-1.5 rounded-full transition-all ${
                        i === activeSlide ? 'w-7 bg-[#B99A69]' : 'w-2 bg-white/35 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom chapter selector strip (desktop — mobile uses swipeable cards above) */}
        <div className="hidden lg:block relative z-10 max-w-[1440px] mx-auto w-full px-6 lg:px-12 pb-16 lg:pb-20">
          <div className="relative">
            <div className="flex gap-5 sm:gap-6 overflow-x-auto no-scrollbar border-t border-white/15 pt-4 pr-10">
              {HERO_SLIDES.map((slide, idx) => {
                const active = idx === activeSlide;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className="group relative pb-3 text-left whitespace-nowrap shrink-0"
                  >
                    <span
                      className={`text-xs font-medium tracking-[0.06em] transition-colors ${
                        active ? 'text-white' : 'text-white/60 group-hover:text-white/90'
                      }`}
                    >
                      {slide.shortTitle}
                    </span>
                    <span
                      className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full transition-all ${
                        active ? 'bg-[#B99A69]' : 'bg-transparent group-hover:bg-white/30'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 right-0 w-10 bg-gradient-to-l from-[#092B40] to-transparent lg:hidden"
            />
          </div>
        </div>
      </section>

      {/* DIRECT ONLINE BOOKING STORE BAR (White Contrast Card) */}
      <section className="relative z-20 mt-6 sm:-mt-10 px-4 sm:px-6 lg:px-12">
        <div className="max-w-[1200px] mx-auto bg-white text-[#092B40] border border-[#DCE8ED]/80 rounded-3xl shadow-2xl shadow-black/25 px-5 py-6 sm:px-6 lg:px-10 lg:py-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 lg:gap-6">
          <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 min-w-0">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#DCE8ED]/65 text-[#092B40] flex items-center justify-center shrink-0">
              <ShoppingBag size={20} className="sm:w-[22px] sm:h-[22px]" />
            </div>
            <div className="space-y-1 min-w-0">
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.12em] text-[#9A7A4A]">
                Loja online Odyssey Tur
              </p>
              <h2 className="font-display text-xl sm:text-[26px] text-[#092B40] leading-tight">
                Compre pacotes, passagens e hotéis direto no nosso site.
              </h2>
              <p className="text-sm text-[#355162] leading-relaxed">
                Pesquise datas, compare opções e finalize sua reserva online com autonomia.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {mainStoreUrl ? (
              <a
                href={mainStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3.5 sm:py-4 rounded-full bg-[#092B40] text-white text-xs sm:text-sm font-semibold hover:bg-[#124B68] transition-colors shadow-lg shadow-[#092B40]/15 whitespace-nowrap"
              >
                <ShoppingBag size={16} />
                Acessar site de compras
                <ArrowUpRight size={16} />
              </a>
            ) : (
              <a
                href="#loja-online"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3.5 sm:py-4 rounded-full bg-[#092B40] text-white text-xs sm:text-sm font-semibold hover:bg-[#124B68] transition-colors shadow-lg shadow-[#092B40]/15 whitespace-nowrap"
              >
                <ShoppingBag size={16} />
                Acessar site de compras
                <ArrowRight size={16} />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 2 — DESCUBRA O MUNDO (Arched-Card Carousel) */}
      <section id="descubra" className="relative py-16 sm:py-20 lg:py-28 overflow-hidden scroll-mt-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <RevealBlock className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 lg:mb-14">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">
                Descubra o mundo
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.12]">
                Existem muitas maneiras de descobrir o mundo.
              </h2>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <Link
                to="/destinos"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#DCE8ED] border-b border-white/30 pb-1 hover:text-white hover:border-[#B99A69] transition-colors"
              >
                Ver todos os destinos
                <ArrowRight size={15} />
              </Link>
              <div className="hidden lg:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollArch(-1)}
                  aria-label="Rolar destinos para a esquerda"
                  className="w-10 h-10 rounded-full border border-white/25 text-white flex items-center justify-center hover:bg-[#B99A69] hover:border-[#B99A69] hover:text-[#092B40] transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollArch(1)}
                  aria-label="Rolar destinos para a direita"
                  className="w-10 h-10 rounded-full border border-white/25 text-white flex items-center justify-center hover:bg-[#B99A69] hover:border-[#B99A69] hover:text-[#092B40] transition-colors"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </RevealBlock>

          <div
            ref={archScrollRef}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5 sm:gap-5 lg:flex lg:gap-6 lg:overflow-x-auto lg:no-scrollbar lg:snap-x lg:snap-mandatory lg:pb-4"
          >
            {DISCOVERY_PATHS.map((path) => (
              <Link
                key={path.id}
                to={path.to}
                className="group relative lg:snap-start lg:shrink-0 w-full lg:w-[288px] h-[220px] sm:h-[270px] lg:h-[380px] arch-card overflow-hidden flex flex-col justify-end text-white border border-white/10 transition-transform duration-300 hover:-translate-y-1.5"
              >
                <EditorialMedia
                  src={path.image}
                  alt={path.label}
                  tone={path.tone}
                  coordinates={path.coordinates}
                  fill
                  compact
                  imgClassName="group-hover:scale-105"
                />
                {path.image && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#04141F]/94 via-[#04141F]/28 to-transparent"
                  />
                )}
                <div className="relative z-10 p-4 sm:p-5 lg:p-7 space-y-1 lg:space-y-1.5">
                  <p className="text-[10px] sm:text-[11px] font-medium tracking-[0.1em] lg:tracking-[0.14em] tabular-nums text-[#B99A69] truncate">
                    {path.coordinates}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl lg:text-3xl leading-tight text-white">
                    {path.label}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — DESTINOS EM MOVIMENTO (Animated Video Reels) */}
      <VideoShowcase whatsappNumber={settings.whatsappNumber} />

      {/* SECTION 4 — DESTINOS EM DESTAQUE (Visual Asymmetric Bento + Story Lightbox) */}
      <FeaturedDestinationsBento destinations={destinations} />

      {/* SECTION 5 — COMUNIDADE VIP & SMARTPHONE WHATSAPP MOCKUP */}
      <section id="comunidade" className="relative py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="relative bg-white text-[#092B40] rounded-[28px] sm:rounded-[32px] overflow-hidden px-5 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-20 shadow-2xl shadow-black/30">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full border border-[#092B40]/8"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 top-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full bg-[#DCE8ED]/55"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#9A7A4A]">
                  Comunidade VIP Odyssey Tur
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#092B40] leading-[1.1]">
                  Receba oportunidades e novidades antes de todo mundo.
                </h2>
                <p className="text-base text-[#355162] leading-relaxed max-w-xl">
                  Entre gratuitamente na nossa comunidade fechada no WhatsApp para
                  acompanhar alertas de voos, pacotes selecionados, temporadas de
                  cruzeiros, parques e abertura de vagas em excursões.
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-medium text-[#1F3A4A] pt-1">
                  <li className="border-l-2 border-[#B99A69]/75 pl-3">Grupo silencioso e sem spam</li>
                  <li className="border-l-2 border-[#B99A69]/75 pl-3">Avisos antecipados de excursões</li>
                  <li className="border-l-2 border-[#B99A69]/75 pl-3">Curadoria de destinos e parques</li>
                  <li className="border-l-2 border-[#B99A69]/75 pl-3">Atendimento humano direto</li>
                </ul>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-3">
                  {hasVipUrl ? (
                    <a
                      href={settings.vipGroupUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-4 rounded-full bg-[#092B40] text-white text-sm font-semibold hover:bg-[#124B68] transition-colors shadow-lg shadow-[#092B40]/20"
                    >
                      <Users size={18} />
                      Entrar na Comunidade VIP
                      <ArrowUpRight size={17} />
                    </a>
                  ) : whatsappVipUrl ? (
                    <a
                      href={whatsappVipUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-4 rounded-full bg-[#092B40] text-white text-sm font-semibold hover:bg-[#124B68] transition-colors shadow-lg shadow-[#092B40]/20"
                    >
                      <Users size={18} />
                      Pedir acesso à Comunidade VIP
                      <ArrowUpRight size={17} />
                    </a>
                  ) : (
                    <Link
                      to="/contato"
                      className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-4 rounded-full bg-[#092B40] text-white text-sm font-semibold hover:bg-[#124B68] transition-colors shadow-lg shadow-[#092B40]/20"
                    >
                      <Users size={18} />
                      Quero entrar na Comunidade VIP
                      <ArrowRight size={17} />
                    </Link>
                  )}

                  {whatsappHeroUrl && (
                    <a
                      href={whatsappHeroUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#25D366] text-white text-sm font-semibold hover:bg-[#1FB858] transition-colors shadow-sm"
                    >
                      <MessageCircle size={17} />
                      Falar no WhatsApp
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="w-full max-w-[310px] rounded-[36px] bg-[#0B1E2A] p-3 border-[4px] border-[#DCE8ED] shadow-2xl shadow-[#092B40]/25 animate-float-gentle">
                  <div className="rounded-[26px] overflow-hidden bg-[#ECE5DD] text-[#17232B]">
                    <div className="bg-[#092B40] text-white px-4 py-3 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#124B68] overflow-hidden flex items-center justify-center shrink-0">
                        <img
                          src={BRAND_ASSETS.logoWhiteDark}
                          alt="Odyssey Tur"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold truncate">Comunidade VIP Odyssey</p>
                        <p className="text-[10px] text-[#DCE8ED]/75">Alertas selecionados</p>
                      </div>
                    </div>

                    <div className="p-3.5 space-y-3 text-[11px] leading-relaxed">
                      <div className="bg-white rounded-2xl rounded-tl-sm p-3 shadow-sm max-w-[92%]">
                        <p className="font-semibold text-[#124B68] mb-0.5">
                          Curadoria Odyssey Tur
                        </p>
                        <p>
                          Saídas de temporada para o Nordeste e roteiros de parques em
                          Orlando já abertos para cotação sob medida.
                        </p>
                        <span className="flex items-center justify-end gap-1 text-[9px] text-[#788993] mt-1">
                          09:14 <CheckCheck size={11} className="text-[#246783]" />
                        </span>
                      </div>

                      <div className="bg-white rounded-2xl rounded-tl-sm p-3 shadow-sm max-w-[92%]">
                        <p className="font-semibold text-[#B99A69] mb-0.5">
                          Aviso de Excursões
                        </p>
                        <p>
                          Quando abrimos uma nova saída, os membros da comunidade são
                          avisados primeiro antes da divulgação geral.
                        </p>
                        <span className="flex items-center justify-end gap-1 text-[9px] text-[#788993] mt-1">
                          14:32 <CheckCheck size={11} className="text-[#246783]" />
                        </span>
                      </div>

                      <div className="bg-[#DCF8C6] rounded-2xl rounded-tr-sm p-3 shadow-sm ml-auto max-w-[85%]">
                        <p>Quero receber as opções personalizadas para minha família!</p>
                        <span className="flex items-center justify-end gap-1 text-[9px] text-[#4C6650] mt-1">
                          14:35 <CheckCheck size={11} className="text-[#246783]" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — EXPERIÊNCIAS (Interactive Expanding Poster Accordion Gallery) */}
      <ExperiencesAccordionGallery experiences={experiences} />

      {/* SECTION 7 — PARQUES E ENTRETENIMENTO (Interactive Cinema Stage + Thumbnails) */}
      <ParksCinemaStage parks={parks} />

      {/* SECTION 8 — CRUZEIROS */}
      <section className="relative min-h-[540px] lg:min-h-[620px] flex items-center bg-[#061B29] text-white overflow-hidden border-t border-b border-white/10">
        <div className="absolute inset-0">
          <img
            src={EDITORIAL_MEDIA.cruiseDeck}
            alt="Navio de cruzeiro iluminado navegando em alto-mar ao entardecer"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#051824]/94 via-[#051824]/65 to-[#051824]/25"
          />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 lg:px-12 py-20">
          <div className="max-w-xl space-y-6">
            <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">
              Cruzeiros nacionais e internacionais
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.12]">
              O destino também pode ser a viagem.
            </h2>
            <p className="text-base text-[#DCE8ED] leading-relaxed">
              Piscinas panorâmicas, gastronomia a bordo, entretenimento noturno e
              novos portos ao despertar.
            </p>
            {cruises.length > 0 && (
              <p className="text-xs tracking-[0.1em] text-[#B99A69] tabular-nums">
                {cruises.length} roteiro(s) publicado(s) no catálogo
              </p>
            )}
            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                to="/cruzeiros"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#092B40] text-sm font-semibold hover:bg-[#DCE8ED] transition-colors"
              >
                Explorar cruzeiros
                <ArrowRight size={16} />
              </Link>
              {cruisesStoreUrl ? (
                <a
                  href={cruisesStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/60 text-white text-sm font-medium hover:bg-white/12 transition-colors"
                >
                  Comprar cruzeiro no site
                  <ArrowUpRight size={15} />
                </a>
              ) : (
                <a
                  href="#loja-online"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/60 text-white text-sm font-medium hover:bg-white/12 transition-colors"
                >
                  Acessar site de compras
                  <ArrowRight size={15} />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9 — EXCURSÕES ODYSSEY TUR */}
      <section className="relative py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">
                Calendário de saídas
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white">
                Excursões Odyssey Tur
              </h2>
            </div>
            <Link
              to="/excursoes"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#DCE8ED] border-b border-white/30 pb-1 hover:text-white hover:border-[#B99A69] transition-colors w-fit shrink-0"
            >
              Ver agenda completa
              <ArrowRight size={15} />
            </Link>
          </RevealBlock>

          <ExcursionCalendar
            excursions={excursions}
            whatsappNumber={settings.whatsappNumber}
            compact
            variant="dark"
          />
        </div>
      </section>

      {/* SECTION 10 — DEPOIMENTOS DE VIAJANTES */}
      <TravelerReviews reviews={reviews} variant="dark" />

      {/* SECTION 11 — DIÁRIO DE BORDO (Interactive Multi-Network Social Hub) */}
      <TravelJournalSocial
        instagramHandle={settings.instagramHandle}
        instagramUrl={instagramUrl}
        facebookUrl={facebookUrl}
        vipGroupUrl={settings.vipGroupUrl}
        whatsappNumber={settings.whatsappNumber}
        instagramPosts={instagramPosts}
      />

      {/* SECTION 12 — A ODYSSEY TUR */}
      <section className="relative py-20 lg:py-28 border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/12 bg-[#092B40]">
                <img
                  src={BRAND_ASSETS.promoWorld}
                  alt="Odyssey Tur — Viagens pelo Mundo"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-7">
              <div className="space-y-4">
                <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">
                  A Odyssey Tur
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.12]">
                  Sua próxima viagem merece ser bem planejada.
                </h2>
                <p className="text-base text-[#DCE8ED]/85 leading-relaxed max-w-2xl">
                  {settings.aboutText}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div className="flex items-start gap-3">
                  <Headphones size={18} className="text-[#B99A69] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-white">Atendimento humano digital</h3>
                    <p className="text-xs text-[#DCE8ED]/70 mt-0.5">
                      Conversa direta com especialistas para todo o Brasil.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Compass size={18} className="text-[#B99A69] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-white">Curadoria personalizada</h3>
                    <p className="text-xs text-[#DCE8ED]/70 mt-0.5">
                      Cada roteiro é ajustado ao ritmo, estilo e orçamento do viajante.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldCheck size={18} className="text-[#B99A69] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-white">Suporte antes e durante</h3>
                    <p className="text-xs text-[#DCE8ED]/70 mt-0.5">
                      Orientações de documentação, conexões, seguro e transfers.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users size={18} className="text-[#B99A69] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-white">Comunidade exclusiva</h3>
                    <p className="text-xs text-[#DCE8ED]/70 mt-0.5">
                      Novidades, oportunidades e saídas de excursões em primeira mão.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/sobre"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#B99A69] text-[#092B40] text-sm font-semibold hover:bg-white transition-colors"
                >
                  Conhecer a agência
                  <ArrowRight size={15} />
                </Link>
                <Link
                  to="/planeje-sua-viagem"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
                >
                  Solicitar roteiro
                </Link>
              </div>
            </div>
          </div>

          {/* 3 Conversion Paths */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-white/12">
            <div className="space-y-3">
              <p className="text-xs text-[#B99A69] tabular-nums">01.</p>
              <h3 className="font-display text-2xl text-white">
                Atendimento personalizado
              </h3>
              <p className="text-sm text-[#DCE8ED]/75 leading-relaxed">
                Converse com a nossa equipe para estruturar voos, hotéis, parques,
                seguro viagem e roteiros sob medida.
              </p>
              {whatsappHeroUrl ? (
                <a
                  href={whatsappHeroUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white border-b border-white/35 pb-0.5 hover:border-[#B99A69] hover:text-[#B99A69]"
                >
                  Conversar no WhatsApp
                  <ArrowUpRight size={14} />
                </a>
              ) : (
                <Link
                  to="/planeje-sua-viagem"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white border-b border-white/35 pb-0.5 hover:border-[#B99A69] hover:text-[#B99A69]"
                >
                  Solicitar planejamento
                  <ArrowRight size={14} />
                </Link>
              )}
            </div>

            <div className="space-y-3">
              <p className="text-xs text-[#B99A69] tabular-nums">02.</p>
              <h3 className="font-display text-2xl text-white">Comunidade VIP</h3>
              <p className="text-sm text-[#DCE8ED]/75 leading-relaxed">
                Acompanhe oportunidades selecionadas, novidades e datas abertas de
                excursões antes da divulgação geral.
              </p>
              {hasVipUrl ? (
                <a
                  href={settings.vipGroupUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white border-b border-white/35 pb-0.5 hover:border-[#B99A69] hover:text-[#B99A69]"
                >
                  Entrar na Comunidade VIP
                  <ArrowUpRight size={14} />
                </a>
              ) : (
                <a
                  href="#comunidade"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white border-b border-white/35 pb-0.5 hover:border-[#B99A69] hover:text-[#B99A69]"
                >
                  Ver como participar
                  <ArrowRight size={14} />
                </a>
              )}
            </div>

            <div id="loja-online" className="space-y-3 scroll-mt-28">
              <p className="text-xs text-[#B99A69] tabular-nums">03.</p>
              <h3 className="font-display text-2xl text-white">Loja online</h3>
              {mainStoreUrl ? (
                <div className="space-y-3">
                  <p className="text-sm text-[#DCE8ED]/75 leading-relaxed">
                    Reserve pacotes, passagens, hotéis, cruzeiros e ingressos diretamente na plataforma oficial de compras.
                  </p>
                  <a
                    href={mainStoreUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B99A69] text-[#092B40] text-xs font-semibold hover:bg-white transition-colors"
                  >
                    <ShoppingBag size={14} />
                    Acessar site de compras
                    <ArrowUpRight size={13} />
                  </a>
                  {configuredStoreLinks.length > 1 && (
                    <ul className="space-y-1.5 text-sm pt-1">
                      {configuredStoreLinks.map((cat) => (
                        <li key={cat.key}>
                          <a
                            href={settings[cat.key]}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-[#DCE8ED] hover:text-[#B99A69]"
                          >
                            {cat.label}
                            <ArrowUpRight size={13} />
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <p className="text-sm text-[#DCE8ED]/75 leading-relaxed">
                  Cadastre a URL do seu site de compras em{' '}
                  <Link to="/admin" className="underline text-[#B99A69] hover:text-white">
                    Painel Admin
                  </Link>{' '}
                  para ativar o redirecionamento direto dos botões de compra.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13 — FINAL CTA */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#061B29] to-[#051520] text-white py-24 lg:py-32 border-t border-white/10">
        <div aria-hidden="true" className="absolute inset-0 editorial-grid-lines opacity-35" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12 text-center space-y-8">
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-normal max-w-4xl mx-auto leading-[1.08]">
            O próximo destino pode ser o começo de uma grande história.
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            {hasVipUrl ? (
              <a
                href={settings.vipGroupUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#B99A69] text-[#092B40] text-sm font-semibold hover:bg-white transition-colors"
              >
                <Users size={17} />
                Entrar na Comunidade VIP
              </a>
            ) : (
              <a
                href="#comunidade"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#B99A69] text-[#092B40] text-sm font-semibold hover:bg-white transition-colors"
              >
                <Users size={17} />
                Entrar na Comunidade VIP
              </a>
            )}
            <Link
              to="/planeje-sua-viagem"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#092B40] text-sm font-semibold hover:bg-[#DCE8ED] transition-colors"
            >
              Planejar minha viagem
              <ArrowRight size={16} />
            </Link>
            {mainStoreUrl ? (
              <a
                href={mainStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/50 bg-white/10 text-white text-sm font-semibold hover:bg-white hover:text-[#092B40] transition-colors"
              >
                <ShoppingBag size={16} />
                Compre online
                <ArrowUpRight size={15} />
              </a>
            ) : (
              <a
                href="#loja-online"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/50 bg-white/10 text-white text-sm font-semibold hover:bg-white hover:text-[#092B40] transition-colors"
              >
                <ShoppingBag size={16} />
                Compre online
              </a>
            )}
            <Link
              to="/destinos"
              className="inline-flex items-center px-8 py-4 rounded-full border border-white/35 text-white text-sm font-medium hover:bg-white/10 transition-colors"
            >
              Descobrir destinos
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
