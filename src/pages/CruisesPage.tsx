import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Anchor,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Play,
  ShoppingBag,
} from 'lucide-react';
import { useOdyssey } from '../context/OdysseyContext';
import { EditorialMedia } from '../components/EditorialMedia';
import { CruiseCinemaStage } from '../components/CruiseCinemaStage';
import { CruiseReelsShowcase } from '../components/CruiseReelsShowcase';
import {
  CRUISE_BOARDING_TIPS,
  CRUISE_COMPARISON_ROWS,
  CRUISE_LINES,
  CRUISE_MEDIA,
  CRUISE_ROUTES,
  CruiseLineId,
} from '../data/cruisesExperienceData';
import { buildWhatsappUrl, isValidHttpUrl } from '../utils/whatsapp';

const ONBOARD_HIGHLIGHTS = [
  {
    title: 'Cabines com varanda',
    subtitle: 'Acordar diante de um novo horizonte todos os dias sem desfazer a mala.',
    image: CRUISE_MEDIA.suiteBalcony,
  },
  {
    title: 'Ilhas privativas',
    subtitle: 'Praias exclusivas de água cristalina reservadas para quem está a bordo.',
    image: CRUISE_MEDIA.privateIsland,
  },
  {
    title: 'Gala e espetáculos',
    subtitle: 'Escadarias iluminadas, gastronomia refinada e shows internacionais todas as noites.',
    image: CRUISE_MEDIA.diningAtrium,
  },
];

const HERO_STARS = [
  { left: '14%', top: '22%', delay: '0s', size: 3 },
  { left: '32%', top: '16%', delay: '1.4s', size: 2 },
  { left: '52%', top: '26%', delay: '0.8s', size: 3 },
  { left: '68%', top: '18%', delay: '2.1s', size: 2 },
  { left: '84%', top: '24%', delay: '1.1s', size: 3 },
  { left: '76%', top: '34%', delay: '2.8s', size: 2 },
];

export const CruisesPage: React.FC = () => {
  const { cruises, settings } = useOdyssey();
  const [selectedLineId, setSelectedLineId] = useState<CruiseLineId>('disney');

  const published = cruises.filter((c) => c.published);
  const mainStoreUrl =
    [
      settings.storeCruisesUrl,
      settings.storePackagesUrl,
      settings.storeFlightsUrl,
      settings.storeHotelsUrl,
      settings.storeParksUrl,
      settings.storeTransfersUrl,
    ].find((url) => isValidHttpUrl(url)) || '';

  const generalWaUrl = buildWhatsappUrl(
    settings.whatsappNumber,
    'Olá! Vi a página de Cruzeiros (Disney, Costa e MSC) da Odyssey Tur e gostaria de receber opções de datas e cabines.',
  );

  const jumpToCompany = (id: CruiseLineId) => {
    setSelectedLineId(id);
    const el = document.querySelector('#companhias');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-[#041320] text-white min-h-screen overflow-x-clip">
      {/* Band 1: Full-Bleed Twilight Maritime Hero */}
      <section className="relative min-h-[82svh] sm:min-h-[88svh] flex items-end overflow-hidden bg-[#041320]">
        <div className="absolute inset-0">
          <img
            src={CRUISE_MEDIA.disneyShip}
            alt="Navio de cruzeiro iluminado com fogos em alto-mar ao entardecer"
            loading="eager"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover animate-ken-burns"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#041320] via-[#041320]/45 to-[#041320]/45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#041320]/90 via-[#041320]/35 to-transparent"
          />
        </div>

        {/* Subtle horizon starlight shimmer (compositor-only) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {HERO_STARS.map((star, idx) => (
            <span
              key={idx}
              className="absolute rounded-full bg-[#F5E0B5] animate-park-twinkle"
              style={{
                left: star.left,
                top: star.top,
                width: star.size,
                height: star.size,
                animationDelay: star.delay,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 lg:px-12 pt-32 pb-14 lg:pb-20 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5 max-w-3xl"
          >
            <p className="text-xs font-medium tracking-[0.16em] text-[#D4B47A]">
              Disney · Costa · MSC Cruzeiros
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[68px] text-white leading-[1.06]">
              O destino também pode ser a viagem.
            </h1>
            <p className="text-base sm:text-lg text-[#DCE8ED]/90 max-w-xl leading-relaxed">
              Navegue entre as companhias mais desejadas do mundo — de fogos em alto-mar
              na Disney ao verão italiano da Costa e os navios modernos da MSC.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3"
          >
            <a
              href="#companhias"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#D4B47A] text-[#051824] text-sm font-semibold hover:bg-white transition-colors whitespace-nowrap"
            >
              Explorar companhias
              <ArrowRight size={16} />
            </a>
            <a
              href="#videos-cruzeiros"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-white/30 bg-white/[0.06] backdrop-blur-sm text-white text-sm font-semibold hover:bg-white/15 transition-colors whitespace-nowrap"
            >
              <Play size={15} fill="currentColor" />
              Ver vídeos a bordo
            </a>
          </motion.div>

          {/* Direct quick switcher for the 3 flagship lines */}
          <div className="pt-5 border-t border-white/15 flex flex-nowrap sm:flex-wrap items-center gap-x-6 gap-y-2 overflow-x-auto no-scrollbar -mx-6 px-6 sm:mx-0 sm:px-0 text-xs sm:text-sm">
            {CRUISE_LINES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpToCompany(item.id)}
                className="group inline-flex items-center gap-2 text-[#DCE8ED]/85 hover:text-[#D4B47A] transition-colors whitespace-nowrap shrink-0"
              >
                <span className="text-[#D4B47A] tabular-nums font-semibold">
                  0{idx + 1}.
                </span>
                <span className="font-medium">{item.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Band 2: Interactive Animated 3-Company Stage */}
      <CruiseCinemaStage
        selectedLineId={selectedLineId}
        onSelectLineId={setSelectedLineId}
        whatsappNumber={settings.whatsappNumber}
      />

      {/* Band 3: Animated Cruise Reels & Official Videos */}
      <CruiseReelsShowcase whatsappNumber={settings.whatsappNumber} />

      {/* Band 4: Crisp Pearl-White Contrast Band — Life Onboard & Line Comparison */}
      <section className="bg-[#F6F9FB] text-[#092B40] py-20 lg:py-26">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-16">
          {/* Onboard Lifestyle Trio */}
          <div className="space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#9A7A4A]">
                  A vida a bordo
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#092B40] leading-[1.1]">
                  Um resort flutuante com um novo país a cada manhã.
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#355162] max-w-md leading-relaxed">
                Refeições, shows, piscinas, recreação infantil e deslocamentos reunidos em
                uma única experiência confortável.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ONBOARD_HIGHLIGHTS.map((card, idx) => (
                <motion.article
                  key={card.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="bg-white rounded-[24px] overflow-hidden border border-[#092B40]/10 flex flex-col"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#092B40]">
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <div className="p-6 space-y-2">
                    <h3 className="font-display text-2xl text-[#092B40]">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#355162] leading-relaxed">
                      {card.subtitle}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Clean Side-by-Side Comparison Matrix */}
          <div className="space-y-6 pt-6 border-t border-[#092B40]/12">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#9A7A4A]">
                Comparativo rápido
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-[#092B40] leading-tight">
                Qual companhia combina mais com a sua viagem?
              </h2>
            </div>

            <div className="overflow-x-auto rounded-[24px] border border-[#092B40]/12 bg-white">
              <table className="w-full min-w-[680px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#092B40]/12 bg-[#EEF3F6]">
                    <th className="py-4 px-5 text-xs font-semibold tracking-[0.08em] text-[#456172] w-[20%]">
                      Critério
                    </th>
                    <th className="py-4 px-5 font-display text-lg text-[#092B40] w-[26.6%]">
                      Disney Cruise Line
                    </th>
                    <th className="py-4 px-5 font-display text-lg text-[#092B40] w-[26.6%]">
                      Costa Cruzeiros
                    </th>
                    <th className="py-4 px-5 font-display text-lg text-[#092B40] w-[26.6%]">
                      MSC Cruzeiros
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#092B40]/10 text-sm">
                  {CRUISE_COMPARISON_ROWS.map((row) => (
                    <tr key={row.label} className="hover:bg-[#F9FBFC] transition-colors">
                      <td className="py-4 px-5 font-semibold text-[#092B40] align-top">
                        {row.label}
                      </td>
                      <td className="py-4 px-5 text-[#2E4A5B] align-top leading-relaxed">
                        {row.disney}
                      </td>
                      <td className="py-4 px-5 text-[#2E4A5B] align-top leading-relaxed">
                        {row.costa}
                      </td>
                      <td className="py-4 px-5 text-[#2E4A5B] align-top leading-relaxed">
                        {row.msc}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Band 5: Signature Routes & Admin Published Cruises */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-26 space-y-16">
        <div className="space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#D4B47A]">
                Roteiros mais procurados
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.1]">
                Do litoral brasileiro às ilhas do Caribe e da Grécia.
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CRUISE_ROUTES.map((route, idx) => (
              <motion.article
                key={route.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group rounded-[24px] overflow-hidden bg-[#072033] border border-white/10 flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#041320]">
                  <img
                    src={route.image}
                    alt={route.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <p className="text-[11px] text-[#D4B47A] tabular-nums">
                      {route.region} · {route.duration}
                    </p>
                    <h3 className="font-display text-2xl text-white leading-snug">
                      {route.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#DCE8ED]/80 leading-relaxed">
                      {route.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#DCE8ED]/75">{route.companies}</span>
                    <span className="text-[#D4B47A] font-medium whitespace-nowrap">
                      {route.season}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Dynamic Cruises published via /admin (never shows fake prices) */}
        {published.length > 0 && (
          <div className="space-y-8 pt-10 border-t border-white/12">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-[0.14em] text-[#D4B47A]">
                Saídas em destaque
              </p>
              <h2 className="font-display text-3xl text-white">
                Cruzeiros selecionados pela nossa equipe
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {published.map((cruise) => {
                const waUrl = buildWhatsappUrl(
                  settings.whatsappNumber,
                  `Olá! Gostaria de solicitar orçamento para o cruzeiro ${cruise.shipName} (${cruise.company}) — roteiro ${cruise.route}.`,
                );
                return (
                  <article
                    key={cruise.id}
                    className="flex flex-col rounded-3xl border border-white/12 bg-[#072033] overflow-hidden"
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      <EditorialMedia
                        src={cruise.coverImage}
                        alt={`${cruise.shipName} — ${cruise.company}`}
                        label={cruise.shipName}
                        coordinates={cruise.scope}
                        tone="deep"
                        className="w-full h-full"
                      />
                    </div>
                    <div className="p-7 space-y-4 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <p className="text-xs text-[#D4B47A]">
                          {cruise.company} · {cruise.scope}
                          {cruise.duration ? ` · ${cruise.duration}` : ''}
                        </p>
                        <h3 className="font-display text-3xl text-white">
                          {cruise.shipName}
                        </h3>
                        <p className="text-sm font-medium text-[#9CD0E2]">
                          {cruise.route}
                        </p>
                        <p className="text-sm text-[#DCE8ED]/80 leading-relaxed">
                          {cruise.description}
                        </p>
                        {cruise.offersConditions && (
                          <p className="text-xs font-medium text-[#E8D0A3] pt-1">
                            Condições: {cruise.offersConditions}
                          </p>
                        )}
                      </div>
                      <div className="pt-4 flex flex-wrap gap-3 items-center">
                        {waUrl ? (
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#25D366] text-white text-xs font-semibold hover:bg-[#1FB858] transition-colors"
                          >
                            Solicitar orçamento
                            <ArrowUpRight size={14} />
                          </a>
                        ) : (
                          <Link
                            to={`/planeje-sua-viagem?destino=${encodeURIComponent(cruise.route)}&experiencia=Cruzeiros`}
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#D4B47A] text-[#051824] text-xs font-semibold hover:bg-white transition-colors"
                          >
                            Solicitar orçamento
                            <ArrowRight size={14} />
                          </Link>
                        )}
                        {isValidHttpUrl(cruise.videoUrl) && (
                          <a
                            href={cruise.videoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs font-medium text-[#DCE8ED] border-b border-white/30 pb-0.5 hover:text-white"
                          >
                            Ver vídeo
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* Band 6: Practical Boarding Tips & Consultation Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-12 border-t border-white/12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <Anchor size={26} className="text-[#D4B47A]" />
            <h2 className="font-display text-3xl sm:text-4xl text-white leading-tight">
              Antes de embarcar: dicas para aproveitar cada milha.
            </h2>
            <p className="text-sm sm:text-base text-[#DCE8ED]/80 leading-relaxed">
              Consultoria completa de escolha de cabine, pacotes de bebidas, documentação
              e seguro viagem com cobertura marítima — para você embarcar sem surpresas.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {mainStoreUrl ? (
                <a
                  href={mainStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#D4B47A] text-[#051824] text-sm font-semibold hover:bg-white transition-colors whitespace-nowrap"
                >
                  <ShoppingBag size={16} />
                  Ver opções online
                  <ArrowUpRight size={15} />
                </a>
              ) : (
                <Link
                  to="/planeje-sua-viagem?experiencia=Cruzeiros"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#D4B47A] text-[#051824] text-sm font-semibold hover:bg-white transition-colors whitespace-nowrap"
                >
                  Planejar meu cruzeiro
                  <ArrowRight size={15} />
                </Link>
              )}
              {generalWaUrl && (
                <a
                  href={generalWaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <MessageCircle size={15} />
                  Falar no WhatsApp
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CRUISE_BOARDING_TIPS.map((tip) => (
              <div
                key={tip.index}
                className="rounded-2xl bg-[#072033] border border-white/10 p-5 space-y-2"
              >
                <p className="text-xs font-semibold text-[#D4B47A] tabular-nums">
                  {tip.index}.
                </p>
                <h3 className="font-display text-xl text-white leading-snug">
                  {tip.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#DCE8ED]/80 leading-relaxed">
                  {tip.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
