import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useOdyssey } from '../context/OdysseyContext';
import { EditorialMedia } from '../components/EditorialMedia';
import { EDITORIAL_MEDIA } from '../data/editorialCatalog';
import { buildWhatsappUrl, isValidHttpUrl } from '../utils/whatsapp';

export const ParksPage: React.FC = () => {
  const { parks, settings } = useOdyssey();
  const [scope, setScope] = useState<'Todos' | 'Internacional' | 'Nacional'>('Todos');
  const [category, setCategory] = useState<'Todos' | 'Temático' | 'Aquático' | 'Complexo'>('Todos');

  const filtered = useMemo(() => {
    return parks.filter((p) => {
      if (!p.published) return false;
      if (scope !== 'Todos' && p.scope !== scope) return false;
      if (category !== 'Todos' && p.category !== category) return false;
      return true;
    });
  }, [parks, scope, category]);

  return (
    <div className="pt-20 bg-white min-h-screen">
      {/* Editorial Hero */}
      <section className="relative bg-[#092B40] text-white overflow-hidden">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 px-6 lg:px-12 py-16 lg:py-24 flex flex-col justify-center space-y-5">
            <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">
              Parques temáticos e aquáticos
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.08]">
              Entretenimento em grande escala.
            </h1>
            <p className="text-base text-[#DCE8ED] leading-relaxed max-w-xl">
              Ingressos, hospedagem próxima e planejamento de roteiro para aproveitar
              parques nacionais e internacionais com tranquilidade.
            </p>
          </div>
          <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[440px]">
            <EditorialMedia
              src={EDITORIAL_MEDIA.themePark}
              alt="Parques temáticos iluminados ao anoitecer"
              fill
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-[#F5F7F8] border-b border-[#092B40]/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {(['Todos', 'Internacional', 'Nacional'] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setScope(item)}
                className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap border transition-colors ${
                  scope === item
                    ? 'bg-[#092B40] text-white border-[#092B40]'
                    : 'bg-white text-[#17232B] border-[#092B40]/15 hover:border-[#092B40]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {(['Todos', 'Complexo', 'Temático', 'Aquático'] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap border transition-colors ${
                  category === item
                    ? 'bg-[#124B68] text-white border-[#124B68]'
                    : 'bg-white text-[#17232B] border-[#092B40]/15 hover:border-[#124B68]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="divide-y divide-[#092B40]/12 border-t border-b border-[#092B40]/12">
          {filtered.map((park) => {
            const waUrl = buildWhatsappUrl(
              settings.whatsappNumber,
              `Olá! Gostaria de consultar ingressos e opções para o parque ${park.name}.`,
            );
            const hasTicketUrl = isValidHttpUrl(park.ticketUrl);

            return (
              <article
                key={park.id}
                className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-4 space-y-2">
                  <p className="text-xs text-[#788993]">
                    {park.scope} · {park.category}
                  </p>
                  <h2 className="font-display text-3xl text-[#092B40]">
                    {park.name}
                  </h2>
                  <p className="text-sm text-[#124B68]">{park.location}</p>
                </div>

                <div className="lg:col-span-5 space-y-3">
                  <p className="text-base text-[#17232B]/85 leading-relaxed">
                    {park.description}
                  </p>
                  {park.highlights && (
                    <p className="text-xs text-[#788993] leading-relaxed">
                      Destaques: {park.highlights}
                    </p>
                  )}
                </div>

                <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3">
                  {hasTicketUrl ? (
                    <a
                      href={park.ticketUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#092B40] text-white text-xs font-semibold hover:bg-[#124B68] transition-colors"
                    >
                      Acessar ingressos
                      <ArrowUpRight size={14} />
                    </a>
                  ) : waUrl ? (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#25D366] text-white text-xs font-semibold hover:bg-[#1FB858] transition-colors"
                    >
                      Consultar ingressos
                      <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <Link
                      to={`/planeje-sua-viagem?destino=${encodeURIComponent(park.name)}&experiencia=Parques+e+entretenimento`}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#092B40] text-white text-xs font-semibold hover:bg-[#124B68] transition-colors"
                    >
                      Solicitar cotação
                      <ArrowRight size={14} />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
