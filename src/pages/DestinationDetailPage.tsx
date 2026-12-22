import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, ShoppingBag } from 'lucide-react';
import { useOdyssey } from '../context/OdysseyContext';
import { EditorialMedia } from '../components/EditorialMedia';
import { DestinationAtlasCard } from '../components/DestinationAtlasCard';
import { getContinentForRegion } from '../data/worldAtlasDestinations';
import { buildWhatsappUrl, isValidHttpUrl } from '../utils/whatsapp';

export const DestinationDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { destinations, settings } = useOdyssey();

  const destination = destinations.find((d) => d.slug === slug);

  if (!destination) {
    return (
      <div className="ocean-canvas text-white min-h-[70vh] pt-36 pb-24 px-6 text-center space-y-6">
        <p className="text-xs tracking-[0.14em] text-[#B99A69]">Atlas Odyssey Tur</p>
        <h1 className="font-display text-4xl text-white">
          Destino não encontrado
        </h1>
        <p className="text-sm text-[#DCE8ED]/75">
          O guia solicitado não está disponível ou foi despublicado.
        </p>
        <Link
          to="/destinos"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#B99A69] text-[#092B40] text-sm font-semibold hover:bg-white transition-colors"
        >
          <ArrowLeft size={16} />
          Voltar para destinos
        </Link>
      </div>
    );
  }

  const continentKey = getContinentForRegion(destination.region);
  const related = destinations
    .filter(
      (d) =>
        getContinentForRegion(d.region) === continentKey &&
        d.id !== destination.id &&
        d.published,
    )
    .sort((a, b) => (b.coverImage ? 1 : 0) - (a.coverImage ? 1 : 0))
    .slice(0, 3);

  const waUrl = buildWhatsappUrl(
    settings.whatsappNumber,
    `Olá! Gostaria de planejar uma viagem para ${destination.name} (${destination.country}) com a Odyssey Tur.`,
  );

  const hasVideo = isValidHttpUrl(destination.videoUrl);
  const mainStoreUrl =
    [
      settings.storePackagesUrl,
      settings.storeFlightsUrl,
      settings.storeHotelsUrl,
      settings.storeCruisesUrl,
      settings.storeParksUrl,
      settings.storeTransfersUrl,
    ].find((url) => isValidHttpUrl(url)) || '';

  return (
    <div className="pt-20 ocean-canvas text-white min-h-screen">
      {/* Editorial Hero */}
      <section className="relative border-b border-white/10 overflow-hidden">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 px-6 lg:px-12 py-14 lg:py-24 flex flex-col justify-between gap-8">
            <Link
              to={`/destinos?continente=${encodeURIComponent(continentKey)}`}
              className="inline-flex items-center gap-2 text-xs tracking-[0.1em] text-[#DCE8ED]/80 hover:text-white w-fit"
            >
              <ArrowLeft size={14} />
              Voltar para {continentKey}
            </Link>

            <div className="space-y-5">
              <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69] tabular-nums">
                {continentKey} · {destination.country}
                {destination.coordinates ? ` · ${destination.coordinates}` : ''}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.06] text-white">
                {destination.name}
              </h1>
              <p className="text-base sm:text-lg text-[#DCE8ED]/88 leading-relaxed max-w-xl font-light">
                {destination.excerpt}
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5">
              {mainStoreUrl && (
                <a
                  href={mainStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#B99A69] text-[#092B40] text-sm font-semibold hover:bg-white transition-colors"
                >
                  <ShoppingBag size={15} />
                  Comprar este destino
                  <ArrowUpRight size={15} />
                </a>
              )}
              {waUrl ? (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold transition-colors ${
                    mainStoreUrl
                      ? 'border border-white/40 text-white hover:bg-white/10'
                      : 'bg-[#B99A69] text-[#092B40] hover:bg-white'
                  }`}
                >
                  Planejar viagem para {destination.name}
                  <ArrowUpRight size={15} />
                </a>
              ) : (
                <Link
                  to={`/planeje-sua-viagem?destino=${encodeURIComponent(destination.name)}`}
                  className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold transition-colors ${
                    mainStoreUrl
                      ? 'border border-white/40 text-white hover:bg-white/10'
                      : 'bg-[#B99A69] text-[#092B40] hover:bg-white'
                  }`}
                >
                  Planejar viagem para {destination.name}
                  <ArrowRight size={15} />
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-[540px]">
            <EditorialMedia
              src={destination.coverImage}
              alt={`${destination.name}, ${destination.country}`}
              label={destination.name}
              coordinates={destination.coordinates}
              tone={destination.tone || 'blue'}
              fill
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Editorial Body */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Main Essay Column */}
          <div className="lg:col-span-8 space-y-12">
            <div className="space-y-4">
              <h2 className="font-display text-3xl text-white">
                Sobre o destino
              </h2>
              <p className="text-base lg:text-lg text-[#DCE8ED]/88 leading-relaxed max-w-2xl">
                {destination.description}
              </p>
            </div>

            {destination.attractions && destination.attractions.length > 0 && (
              <div className="space-y-5 pt-8 border-t border-white/12">
                <h2 className="font-display text-2xl sm:text-3xl text-white">
                  Principais atrações
                </h2>
                <ul className="divide-y divide-white/10">
                  {destination.attractions.map((item, idx) => (
                    <li key={item} className="py-4 flex items-baseline gap-4">
                      <span className="text-xs font-medium text-[#B99A69] tabular-nums w-6 shrink-0">
                        0{idx + 1}.
                      </span>
                      <span className="text-base text-white/92">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {destination.gastronomy && (
              <div className="space-y-3 pt-8 border-t border-white/12">
                <h2 className="font-display text-2xl sm:text-3xl text-white">
                  Gastronomia
                </h2>
                <p className="text-base text-[#DCE8ED]/84 leading-relaxed max-w-2xl">
                  {destination.gastronomy}
                </p>
              </div>
            )}

            {destination.curiosities && (
              <div className="space-y-3 pt-8 border-t border-white/12">
                <h2 className="font-display text-2xl sm:text-3xl text-white">
                  Curiosidades
                </h2>
                <p className="text-base text-[#DCE8ED]/84 leading-relaxed max-w-2xl">
                  {destination.curiosities}
                </p>
              </div>
            )}

            {hasVideo && (
              <div className="space-y-4 pt-8 border-t border-white/12">
                <h2 className="font-display text-2xl text-white">Vídeo do destino</h2>
                <a
                  href={destination.videoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#B99A69] border-b border-[#B99A69]/50 pb-1 hover:text-white"
                >
                  Assistir apresentação em vídeo
                  <ArrowUpRight size={15} />
                </a>
              </div>
            )}

            {destination.gallery && destination.gallery.length > 0 && (
              <div className="space-y-5 pt-8 border-t border-white/12">
                <h2 className="font-display text-2xl text-white">Galeria</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {destination.gallery.map((imgUrl, idx) => (
                    <div key={`${imgUrl}-${idx}`} className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/10">
                      <EditorialMedia
                        src={imgUrl}
                        alt={`${destination.name} — imagem ${idx + 1}`}
                        tone={destination.tone || 'blue'}
                        className="w-full h-full"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Margin Metadata Rail */}
          <aside className="lg:col-span-4 space-y-8 ocean-glass-panel-strong rounded-3xl p-8">
            <dl className="divide-y divide-white/10 text-sm">
              <div className="py-4 first:pt-0 space-y-1">
                <dt className="text-xs font-medium tracking-[0.12em] text-[#B99A69]">
                  Continente e país
                </dt>
                <dd className="text-white font-medium">
                  {continentKey} · {destination.country}
                </dd>
              </div>

              {destination.bestTime && (
                <div className="py-4 space-y-1">
                  <dt className="text-xs font-medium tracking-[0.12em] text-[#B99A69]">
                    Melhor época para visitar
                  </dt>
                  <dd className="text-[#DCE8ED]/88 leading-relaxed">
                    {destination.bestTime}
                  </dd>
                </div>
              )}

              {destination.experiences && destination.experiences.length > 0 && (
                <div className="py-4 space-y-1">
                  <dt className="text-xs font-medium tracking-[0.12em] text-[#B99A69]">
                    Experiências recomendadas
                  </dt>
                  <dd className="text-[#DCE8ED]/88 leading-relaxed">
                    {destination.experiences.join(' · ')}
                  </dd>
                </div>
              )}

              {destination.usefulInfo && (
                <div className="py-4 space-y-1">
                  <dt className="text-xs font-medium tracking-[0.12em] text-[#B99A69]">
                    Informações úteis
                  </dt>
                  <dd className="text-[#DCE8ED]/88 leading-relaxed">
                    {destination.usefulInfo}
                  </dd>
                </div>
              )}
            </dl>

            <div className="pt-2 space-y-3">
              {mainStoreUrl && (
                <a
                  href={mainStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#B99A69] text-[#092B40] text-sm font-semibold hover:bg-white transition-colors"
                >
                  <ShoppingBag size={15} />
                  Comprar no site
                  <ArrowUpRight size={15} />
                </a>
              )}
              <Link
                to={`/planeje-sua-viagem?destino=${encodeURIComponent(destination.name)}`}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#092B40] text-sm font-semibold hover:bg-[#DCE8ED] transition-colors"
              >
                Solicitar roteiro personalizado
                <ArrowRight size={15} />
              </Link>
              <p className="text-xs text-[#DCE8ED]/60 leading-relaxed text-center">
                Atendimento digital personalizado para todo o Brasil.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Destinations in same continent */}
      {related.length > 0 && (
        <section className="border-t border-white/10 py-16 lg:py-20">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-8">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-display text-3xl text-white">
                Mais em {continentKey}
              </h2>
              <Link
                to={`/destinos?continente=${encodeURIComponent(continentKey)}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B99A69] hover:text-white whitespace-nowrap"
              >
                Ver tudo
                <ArrowRight size={15} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item, idx) => (
                <DestinationAtlasCard
                  key={item.id}
                  destination={item}
                  variant="standard"
                  index={idx + 1}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
