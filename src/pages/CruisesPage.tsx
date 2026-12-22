import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Anchor, ShoppingBag } from 'lucide-react';
import { useOdyssey } from '../context/OdysseyContext';
import { EditorialMedia } from '../components/EditorialMedia';
import { EDITORIAL_MEDIA } from '../data/editorialCatalog';
import { buildWhatsappUrl, isValidHttpUrl } from '../utils/whatsapp';

export const CruisesPage: React.FC = () => {
  const { cruises, settings } = useOdyssey();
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

  return (
    <div className="pt-20 bg-white min-h-screen">
      {/* Full-width Maritime Hero */}
      <section className="relative min-h-[520px] flex items-center bg-[#092B40] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={EDITORIAL_MEDIA.cruiseDeck}
            alt="Cruzeiro navegando ao anoitecer em alto-mar"
            loading="eager"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#092B40]/92 via-[#092B40]/60 to-[#092B40]/20"
          />
        </div>
        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 lg:px-12 py-20 space-y-6">
          <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">
            Cruzeiros nacionais e internacionais
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl max-w-2xl leading-[1.08]">
            O destino também pode ser a viagem.
          </h1>
          <p className="text-base text-[#DCE8ED] max-w-xl leading-relaxed">
            Descubra companhias marítimas, navios e itinerários selecionados pela
            Odyssey Tur com orientação sobre cabines, pacotes de bebidas e embarque.
          </p>
        </div>
      </section>

      {/* Catalog or Honest Empty State */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
        {published.length === 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-b border-[#092B40]/12 py-16">
            <div className="lg:col-span-5 space-y-4">
              <Anchor size={28} className="text-[#B99A69]" />
              <h2 className="font-display text-3xl text-[#092B40]">
                Roteiros sob consulta personalizada
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-base text-[#17232B]/80 leading-relaxed max-w-2xl">
                Não publicamos preços ou disponibilidades fictícias. As saídas e
                condições atualizadas de cruzeiros nacionais (Costa Brasileira) e
                internacionais (Caribe, Mediterrâneo, Norte Europeu e mais) são
                cadastradas pelo painel administrativo ou enviadas diretamente sob
                medida para a sua data de preferência.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                {mainStoreUrl ? (
                  <a
                    href={mainStoreUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#092B40] text-white text-sm font-semibold hover:bg-[#124B68] transition-colors"
                  >
                    <ShoppingBag size={16} />
                    Comprar cruzeiro no site
                    <ArrowUpRight size={16} />
                  </a>
                ) : (
                  <Link
                    to="/#loja-online"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#092B40] text-white text-sm font-semibold hover:bg-[#124B68] transition-colors"
                  >
                    <ShoppingBag size={16} />
                    Acessar site de compras
                    <ArrowRight size={16} />
                  </Link>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
            {published.map((cruise) => {
              const waUrl = buildWhatsappUrl(
                settings.whatsappNumber,
                `Olá! Gostaria de solicitar orçamento para o cruzeiro ${cruise.shipName} (${cruise.company}) — roteiro ${cruise.route}.`,
              );
              return (
                <article
                  key={cruise.id}
                  className="flex flex-col rounded-3xl border border-[#092B40]/10 bg-white overflow-hidden"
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
                  <div className="p-8 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-2.5">
                      <p className="text-xs text-[#788993]">
                        {cruise.company} · {cruise.scope}
                        {cruise.duration ? ` · ${cruise.duration}` : ''}
                      </p>
                      <h2 className="font-display text-3xl text-[#092B40]">
                        {cruise.shipName}
                      </h2>
                      <p className="text-sm font-medium text-[#124B68]">{cruise.route}</p>
                      <p className="text-sm text-[#17232B]/80 leading-relaxed">
                        {cruise.description}
                      </p>
                      {cruise.experienceInfo && (
                        <p className="text-xs text-[#788993] leading-relaxed">
                          Experiência a bordo: {cruise.experienceInfo}
                        </p>
                      )}
                      {cruise.offersConditions && (
                        <p className="text-xs font-medium text-[#092B40] pt-2">
                          Condições cadastradas: {cruise.offersConditions}
                        </p>
                      )}
                    </div>
                    <div className="pt-5 flex flex-wrap gap-4 items-center">
                      {waUrl ? (
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#25D366] text-white text-xs font-semibold hover:bg-[#1FB858]"
                        >
                          Solicitar orçamento
                          <ArrowUpRight size={14} />
                        </a>
                      ) : (
                        <Link
                          to={`/planeje-sua-viagem?destino=${encodeURIComponent(cruise.route)}&experiencia=Cruzeiros`}
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#092B40] text-white text-xs font-semibold hover:bg-[#124B68]"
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
                          className="text-xs font-medium text-[#124B68] border-b border-[#124B68]/40 pb-0.5 hover:text-[#092B40]"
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
        )}
      </section>
    </div>
  );
};
