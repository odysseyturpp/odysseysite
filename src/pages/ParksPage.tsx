import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  MessageCircle,
  Pause,
  Play,
  Users,
  X,
} from 'lucide-react';
import { useOdyssey } from '../context/OdysseyContext';
import { ParkItem } from '../types/odyssey';
import { buildWhatsappUrl, isValidHttpUrl } from '../utils/whatsapp';
import {
  DISNEY_FOUR_PARKS,
  PARK_MEDIA,
  PARK_RICH_META,
} from '../data/parksExperienceData';
import { ParkReelsShowcase } from '../components/ParkReelsShowcase';
import { ParkInsiderTips } from '../components/ParkInsiderTips';
import { ParksPhotoGallery } from '../components/ParksPhotoGallery';
import { OrlandoInteractiveMap } from '../components/OrlandoInteractiveMap';
import { ParkAttractionMapExplorer } from '../components/ParkAttractionMapExplorer';
import { ParkMapId } from '../data/orlandoMapData';

const HERO_MOTES = [
  { left: '12%', top: '26%', size: 3, delay: '0s', duration: '5.2s' },
  { left: '24%', top: '18%', size: 2, delay: '1.4s', duration: '4.6s' },
  { left: '38%', top: '34%', size: 3, delay: '0.8s', duration: '5.8s' },
  { left: '52%', top: '20%', size: 4, delay: '2.1s', duration: '5.1s' },
  { left: '66%', top: '28%', size: 2, delay: '0.5s', duration: '4.4s' },
  { left: '78%', top: '16%', size: 3, delay: '1.9s', duration: '5.5s' },
  { left: '88%', top: '32%', size: 3, delay: '1.1s', duration: '4.9s' },
  { left: '46%', top: '14%', size: 2, delay: '2.7s', duration: '5.3s' },
  { left: '71%', top: '39%', size: 2, delay: '0.3s', duration: '4.7s' },
];

const QUICK_NAV = [
  { label: 'Walt Disney World', href: '#disney-4-parques' },
  { label: 'Mapa de Orlando', href: '#mapa-orlando' },
  { label: 'Atrações por parque', href: '#mapa-atracoes-parques' },
  { label: 'Vídeos e prévias', href: '#videos-parques' },
  { label: 'Dicas práticas', href: '#dicas-parques' },
  { label: 'Galeria', href: '#galeria-parques' },
];

export const ParksPage: React.FC = () => {
  const { parks, settings } = useOdyssey();
  const [disneyIdx, setDisneyIdx] = useState(0);
  const [disneyAuto, setDisneyAuto] = useState(true);
  const [scope, setScope] = useState<'Todos' | 'Internacional' | 'Nacional'>('Todos');
  const [category, setCategory] = useState<'Todos' | 'Complexo' | 'Temático' | 'Aquático'>('Todos');
  const [selectedPark, setSelectedPark] = useState<ParkItem | null>(null);
  const [selectedParkMapId, setSelectedParkMapId] = useState<ParkMapId>('magic-kingdom');

  const activeDisney = DISNEY_FOUR_PARKS[disneyIdx];

  useEffect(() => {
    if (!disneyAuto) return;
    const t = window.setTimeout(() => {
      setDisneyIdx((prev) => (prev + 1) % DISNEY_FOUR_PARKS.length);
    }, 6000);
    return () => window.clearTimeout(t);
  }, [disneyAuto, disneyIdx]);

  useEffect(() => {
    if (!selectedPark) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPark(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedPark]);

  const filtered = useMemo(() => {
    return parks.filter((p) => {
      if (!p.published) return false;
      if (scope !== 'Todos' && p.scope !== scope) return false;
      if (category !== 'Todos' && p.category !== category) return false;
      return true;
    });
  }, [parks, scope, category]);

  const generalWaUrl = buildWhatsappUrl(
    settings.whatsappNumber,
    'Olá! Estou na aba de Parques da Odyssey Tur e quero montar um roteiro Disney, Orlando ou parques no Brasil.',
  );

  const storeParksUrl = isValidHttpUrl(settings.storeParksUrl)
    ? settings.storeParksUrl
    : isValidHttpUrl(settings.storePackagesUrl)
    ? settings.storePackagesUrl
    : '';

  const selectedMeta = selectedPark ? PARK_RICH_META[selectedPark.id] : undefined;
  const selectedWaUrl = selectedPark
    ? buildWhatsappUrl(
        settings.whatsappNumber,
        `Olá! Gostaria de consultar ingressos, hospedagem e dicas para o parque ${selectedPark.name}.`,
      )
    : '';

  return (
    <div className="ocean-canvas text-white min-h-screen overflow-x-clip">
      {/* FULL-BLEED CINEMATIC FIREWORKS HERO */}
      <section className="relative min-h-[92svh] flex flex-col justify-end overflow-hidden bg-[#04141F]">
        <motion.img
          src={PARK_MEDIA.heroFireworks}
          alt="Castelo iluminado com fogos dourados refletidos no lago ao anoitecer"
          initial={{ scale: 1.08, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 w-full h-full object-cover animate-ken-burns"
        />

        {/* Ambient golden sky light motes (pure CSS opacity/transform) */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          {HERO_MOTES.map((mote, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-[#F5DCA8] animate-park-twinkle"
              style={{
                left: mote.left,
                top: mote.top,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
                animationDelay: mote.delay,
                animationDuration: mote.duration,
                boxShadow: '0 0 12px rgba(245, 220, 168, 0.75)',
              }}
            />
          ))}
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#061B29] via-[#061B29]/50 to-[#04141F]/60"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#04141F]/72 via-[#04141F]/30 to-transparent"
        />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 lg:px-12 pt-32 pb-12 sm:pb-16 space-y-10">
          <div className="max-w-3xl space-y-5">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-xs font-medium tracking-[0.16em] text-[#DFC18C]"
            >
              Especialidade Odyssey Tur · Orlando & Brasil
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl sm:text-6xl lg:text-7xl text-white leading-[1.04]"
            >
              A magia que fica na memória para sempre.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16 }}
              className="text-base sm:text-lg text-[#DCE8ED]/90 leading-relaxed max-w-xl"
            >
              Disney, Universal, SeaWorld e os melhores parques do Brasil com ingressos,
              estratégia de roteiro, ordem ideal dos parques e dicas práticas de quem
              planeja cada detalhe.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2"
            >
              {generalWaUrl ? (
                <a
                  href={generalWaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#B99A69] text-[#092B40] text-sm font-semibold hover:bg-white transition-colors shadow-lg shadow-black/25 whitespace-nowrap"
                >
                  <MessageCircle size={17} />
                  Planejar minha viagem Disney
                </a>
              ) : (
                <Link
                  to="/planeje-sua-viagem?experiencia=Parques+e+entretenimento"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#B99A69] text-[#092B40] text-sm font-semibold hover:bg-white transition-colors shadow-lg shadow-black/25 whitespace-nowrap"
                >
                  Planejar minha viagem Disney
                  <ArrowRight size={16} />
                </Link>
              )}

              <a
                href="#disney-4-parques"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full border border-white/30 bg-white/[0.06] backdrop-blur-sm text-white text-sm font-medium hover:bg-white hover:text-[#092B40] transition-colors whitespace-nowrap"
              >
                Explorar os parques
                <ArrowRight size={15} />
              </a>
            </motion.div>
          </div>

          {/* Unboxed metadata + smooth section jump rail */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-6 pt-5 lg:pt-6 border-t border-white/15">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#DCE8ED]/85 tabular-nums">
              <span>4 parques Disney</span>
              <span aria-hidden="true">·</span>
              <span>3 complexos em Orlando</span>
              <span aria-hidden="true">·</span>
              <span>5 parques no Brasil</span>
            </div>

            <nav
              aria-label="Atalhos da página de parques"
              className="flex flex-nowrap lg:flex-wrap items-center gap-5 overflow-x-auto no-scrollbar -mx-6 px-6 lg:mx-0 lg:px-0 pb-1"
            >
              {QUICK_NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-xs sm:text-sm text-white/80 hover:text-[#DFC18C] whitespace-nowrap shrink-0 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* WALT DISNEY WORLD — INTERACTIVE 4-PARK CINEMA SHOWCASE */}
      <section id="disney-4-parques" className="relative py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">
                Walt Disney World · Orlando
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.1]">
                Quatro mundos. Quatro jeitos de sonhar acordado.
              </h2>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setDisneyAuto((prev) => !prev)}
                aria-label={disneyAuto ? 'Pausar troca automática' : 'Retomar troca automática'}
                className="w-10 h-10 rounded-full border border-white/25 text-white flex items-center justify-center hover:bg-[#B99A69] hover:border-[#B99A69] hover:text-[#092B40] transition-colors"
              >
                {disneyAuto ? <Pause size={15} /> : <Play size={15} className="ml-0.5" />}
              </button>
              <span className="text-xs text-[#DCE8ED]/75 tabular-nums">
                {String(disneyIdx + 1).padStart(2, '0')} / {String(DISNEY_FOUR_PARKS.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Interactive 4-park selector tabs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {DISNEY_FOUR_PARKS.map((park, i) => {
              const active = i === disneyIdx;
              return (
                <button
                  key={park.id}
                  type="button"
                  onClick={() => {
                    setDisneyIdx(i);
                    setDisneyAuto(false);
                  }}
                  aria-pressed={active}
                  className={`relative overflow-hidden text-left rounded-2xl px-4 py-4 sm:px-5 sm:py-5 border transition-all duration-300 ${
                    active
                      ? 'bg-white/[0.11] border-[#B99A69] text-white'
                      : 'bg-white/[0.03] border-white/12 text-[#DCE8ED]/75 hover:bg-white/[0.07] hover:text-white'
                  }`}
                >
                  <p className="text-[11px] font-medium tracking-[0.12em] text-[#B99A69] tabular-nums">
                    {String(i + 1).padStart(2, '0')} · Disney
                  </p>
                  <p className="font-display text-[15px] sm:text-xl leading-tight mt-0.5">
                    {park.name}
                  </p>
                  {active && disneyAuto && (
                    <span
                      key={`bar-${disneyIdx}-${disneyAuto}`}
                      aria-hidden="true"
                      className="block absolute bottom-0 left-0 right-0 h-[2px] bg-[#B99A69] animate-stage-progress"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Animated Spotlight Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch rounded-[32px] overflow-hidden border border-white/12 bg-[#072132] shadow-2xl shadow-black/40">
            <div className="lg:col-span-7 relative min-h-[290px] sm:min-h-[380px] lg:min-h-[460px] overflow-hidden bg-[#04141F]">
              <AnimatePresence mode="sync">
                <motion.img
                  key={activeDisney.id}
                  src={activeDisney.image}
                  alt={activeDisney.name}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 1.07 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#04141F]/85 via-[#04141F]/10 to-transparent"
              />
              <div className="absolute bottom-6 left-6 right-6 z-10">
                <p className="text-xs font-medium tracking-[0.12em] text-[#DFC18C]">
                  {activeDisney.subtitle}
                </p>
                <p className="text-sm text-white/90 mt-1 max-w-md">
                  {activeDisney.nightShow}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-9 lg:p-10 flex flex-col justify-between gap-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDisney.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-5"
                >
                  <div className="space-y-2">
                    <h3 className="font-display text-3xl sm:text-4xl text-white">
                      {activeDisney.name}
                    </h3>
                    <p className="text-sm sm:text-base text-[#DCE8ED]/85 leading-relaxed">
                      {activeDisney.tagline}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#DCE8ED]/80 pt-1">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={13} className="text-[#B99A69]" />
                      {activeDisney.idealTime}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users size={13} className="text-[#B99A69]" />
                      {activeDisney.profile}
                    </span>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-white/10">
                    <p className="text-xs font-medium tracking-[0.12em] text-[#B99A69]">
                      Imperdíveis
                    </p>
                    <ul className="space-y-1.5 text-sm text-white/90">
                      {activeDisney.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span aria-hidden="true" className="text-[#B99A69] mt-0.5">·</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-white/10 space-y-1">
                    <p className="text-xs font-medium tracking-[0.12em] text-[#DFC18C]">
                      Dica Odyssey Tur
                    </p>
                    <p className="text-xs sm:text-sm text-[#DCE8ED]/85 leading-relaxed">
                      {activeDisney.insiderTip}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {storeParksUrl ? (
                  <a
                    href={storeParksUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#B99A69] text-[#092B40] text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap"
                  >
                    Ver ingressos online
                    <ArrowUpRight size={15} />
                  </a>
                ) : (
                  <Link
                    to={`/planeje-sua-viagem?destino=${encodeURIComponent(activeDisney.name)}&experiencia=Parques+e+entretenimento`}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#B99A69] text-[#092B40] text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap"
                  >
                    Solicitar roteiro {activeDisney.name}
                    <ArrowRight size={15} />
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedParkMapId(activeDisney.id as ParkMapId);
                    const el = document.querySelector('#mapa-atracoes-parques');
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/25 text-white text-xs font-semibold hover:bg-white hover:text-[#092B40] transition-colors whitespace-nowrap"
                >
                  Ver mapa do parque
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE ORLANDO REGIONAL MAP + PREFERENCE ITINERARY */}
      <OrlandoInteractiveMap
        whatsappNumber={settings.whatsappNumber}
        onSelectParkMap={(id) => setSelectedParkMapId(id)}
      />

      {/* INTERACTIVE PER-PARK ATTRACTION MAP EXPLORER */}
      <ParkAttractionMapExplorer
        selectedParkId={selectedParkMapId}
        onChangeParkId={(id) => setSelectedParkMapId(id)}
      />

      {/* ANIMATED VIDEO REELS */}
      <ParkReelsShowcase whatsappNumber={settings.whatsappNumber} />

      {/* COMPLETE INTERACTIVE PARKS CATALOG */}
      <section id="catalogo-parques" className="relative py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">
                Catálogo completo
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.1]">
                Escolha o próximo parque da sua lista.
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div
                role="tablist"
                aria-label="Filtrar por localização"
                className="flex items-center gap-1 p-1 rounded-full bg-white/[0.06] border border-white/12 overflow-x-auto no-scrollbar"
              >
                {(['Todos', 'Internacional', 'Nacional'] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={scope === item}
                    onClick={() => setScope(item)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      scope === item
                        ? 'bg-[#B99A69] text-[#092B40]'
                        : 'text-[#DCE8ED]/80 hover:text-white'
                    }`}
                  >
                    {item === 'Internacional' ? 'Orlando & EUA' : item === 'Nacional' ? 'Brasil' : 'Todos'}
                  </button>
                ))}
              </div>

              <div
                role="tablist"
                aria-label="Filtrar por categoria"
                className="flex items-center gap-1 p-1 rounded-full bg-white/[0.06] border border-white/12 overflow-x-auto no-scrollbar"
              >
                {(['Todos', 'Complexo', 'Temático', 'Aquático'] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={category === item}
                    onClick={() => setCategory(item)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      category === item
                        ? 'bg-white text-[#092B40]'
                        : 'text-[#DCE8ED]/80 hover:text-white'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-white/12 bg-white/[0.04] p-12 text-center space-y-3">
              <p className="font-display text-2xl text-white">
                Nenhum parque encontrado com esses filtros.
              </p>
              <button
                type="button"
                onClick={() => {
                  setScope('Todos');
                  setCategory('Todos');
                }}
                className="px-5 py-2.5 rounded-full bg-[#B99A69] text-[#092B40] text-xs font-semibold hover:bg-white transition-colors"
              >
                Mostrar todos os parques
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
              <AnimatePresence mode="popLayout">
                {filtered.map((park) => {
                  const meta = PARK_RICH_META[park.id];
                  const cover = meta?.coverImage || park.coverImage || PARK_MEDIA.heroFireworks;
                  return (
                    <motion.article
                      layout
                      key={park.id}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.35 }}
                      className="group relative flex flex-col rounded-[26px] overflow-hidden border border-white/12 bg-[#072132] hover:border-[#B99A69]/60 transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedPark(park)}
                        className="relative aspect-[4/3] w-full overflow-hidden text-left bg-[#04141F]"
                        aria-label={`Ver detalhes e dicas de ${park.name}`}
                      >
                        <img
                          src={cover}
                          alt={park.name}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-106"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#072132] via-[#04141F]/18 to-[#04141F]/68"
                        />
                        <p className="absolute top-4 left-4 text-[11px] font-medium tracking-[0.12em] text-[#F1F6F9]/95 drop-shadow-[0_1px_2px_rgba(4,20,31,0.75)]">
                          {park.scope} · {park.category}
                        </p>
                      </button>

                      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-1.5">
                          <p className="text-[11px] font-medium tracking-[0.1em] text-[#B99A69]">
                            {park.location}
                          </p>
                          <h3 className="font-display text-2xl text-white leading-tight">
                            {park.name}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#DCE8ED]/80 leading-relaxed line-clamp-2">
                            {park.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/10">
                          <button
                            type="button"
                            onClick={() => setSelectedPark(park)}
                            className="text-xs font-semibold text-white hover:text-[#DFC18C] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                          >
                            Dicas e detalhes
                            <ArrowRight size={13} />
                          </button>

                          {isValidHttpUrl(park.ticketUrl) ? (
                            <a
                              href={park.ticketUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-xs font-semibold text-[#B99A69] hover:text-white inline-flex items-center gap-1 transition-colors whitespace-nowrap"
                            >
                              Ingressos
                              <ArrowUpRight size={13} />
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      {/* WHITE CONTRAST INSIDER TIPS PLAYBOOK */}
      <ParkInsiderTips />

      {/* PHOTO GALLERY MOSAIC */}
      <ParksPhotoGallery />

      {/* CLOSING CONVERSION BAND */}
      <section className="relative py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="rounded-[32px] border border-white/12 bg-gradient-to-br from-[#0E3952] via-[#092B40] to-[#051824] px-8 py-14 sm:px-12 lg:px-16 lg:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-2xl shadow-black/30">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">
                Curadoria Odyssey Tur
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.1]">
                Pronto para viver sua viagem de parques sem perder tempo em fila?
              </h2>
              <p className="text-sm sm:text-base text-[#DCE8ED]/85 leading-relaxed max-w-xl">
                Organizamos ingressos, ordem ideal dos dias, hospedagem próxima e seguro
                viagem com atendimento humano do primeiro contato até a volta para casa.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              {generalWaUrl && (
                <a
                  href={generalWaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#B99A69] text-[#092B40] text-sm font-semibold hover:bg-white transition-colors whitespace-nowrap"
                >
                  <MessageCircle size={17} />
                  Falar no WhatsApp
                </a>
              )}
              <Link
                to="/planeje-sua-viagem?experiencia=Parques+e+entretenimento"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-white/30 text-white text-sm font-medium hover:bg-white hover:text-[#092B40] transition-colors whitespace-nowrap"
              >
                Solicitar roteiro
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PARK DETAIL MODAL */}
      <AnimatePresence>
        {selectedPark && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#030E17]/92 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedPark(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90svh] overflow-y-auto rounded-[28px] bg-[#092B40] border border-white/15 shadow-2xl"
            >
              <div className="relative aspect-[16/9] bg-[#04141F]">
                <img
                  src={selectedMeta?.coverImage || selectedPark.coverImage || PARK_MEDIA.heroFireworks}
                  alt={selectedPark.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#092B40] via-[#092B40]/20 to-transparent"
                />
                <button
                  type="button"
                  onClick={() => setSelectedPark(null)}
                  aria-label="Fechar detalhes do parque"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/45 backdrop-blur-md text-white flex items-center justify-center hover:bg-white hover:text-[#092B40] transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="space-y-1.5">
                  <p className="text-xs font-medium tracking-[0.12em] text-[#B99A69]">
                    {selectedPark.scope} · {selectedPark.category} · {selectedPark.location}
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl text-white">
                    {selectedPark.name}
                  </h3>
                  <p className="text-sm sm:text-base text-[#DCE8ED]/88 leading-relaxed">
                    {selectedPark.description}
                  </p>
                </div>

                {selectedMeta && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10 text-sm">
                    <div className="space-y-1">
                      <p className="text-[11px] font-medium tracking-[0.12em] text-[#B99A69]">
                        Tempo ideal
                      </p>
                      <p className="text-white/90">{selectedMeta.duration}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[11px] font-medium tracking-[0.12em] text-[#B99A69]">
                        Indicado para
                      </p>
                      <p className="text-white/90">{selectedMeta.bestFor}</p>
                    </div>
                  </div>
                )}

                {selectedMeta?.keyAttractions && (
                  <div className="space-y-2 pt-4 border-t border-white/10">
                    <p className="text-[11px] font-medium tracking-[0.12em] text-[#B99A69]">
                      Destaques imperdíveis
                    </p>
                    <p className="text-sm text-white/90">
                      {selectedMeta.keyAttractions.join(' · ')}
                    </p>
                  </div>
                )}

                {selectedMeta?.insiderTip && (
                  <div className="space-y-1 pt-4 border-t border-white/10">
                    <p className="text-[11px] font-medium tracking-[0.12em] text-[#DFC18C]">
                      Dica Odyssey Tur
                    </p>
                    <p className="text-sm text-[#DCE8ED]/85 leading-relaxed">
                      {selectedMeta.insiderTip}
                    </p>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3 pt-3">
                  {isValidHttpUrl(selectedPark.ticketUrl) ? (
                    <a
                      href={selectedPark.ticketUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#B99A69] text-[#092B40] text-xs font-semibold hover:bg-white transition-colors"
                    >
                      Acessar ingressos
                      <ArrowUpRight size={15} />
                    </a>
                  ) : selectedWaUrl ? (
                    <a
                      href={selectedWaUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] text-white text-xs font-semibold hover:bg-[#1FB858] transition-colors"
                    >
                      <MessageCircle size={15} />
                      Consultar ingressos no WhatsApp
                    </a>
                  ) : null}

                  <Link
                    to={`/planeje-sua-viagem?destino=${encodeURIComponent(selectedPark.name)}&experiencia=Parques+e+entretenimento`}
                    onClick={() => setSelectedPark(null)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-white/30 text-white text-xs font-semibold hover:bg-white hover:text-[#092B40] transition-colors"
                  >
                    Montar roteiro com {selectedPark.name}
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
