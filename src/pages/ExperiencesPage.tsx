import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useOdyssey } from '../context/OdysseyContext';
import { EditorialMedia } from '../components/EditorialMedia';
import { PlateTone } from '../types/odyssey';

const TONES: PlateTone[] = ['deep', 'blue', 'mid', 'champagne', 'ice', 'deep', 'blue', 'champagne'];

export const ExperiencesPage: React.FC = () => {
  const { experiences } = useOdyssey();
  const visible = experiences.filter((e) => e.published);

  return (
    <div className="pt-20 bg-white min-h-screen">
      <section className="bg-[#092B40] text-white py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-5">
          <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">
            Curadoria por estilo
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-[1.08]">
            Experiências de viagem
          </h1>
          <p className="text-base text-[#DCE8ED] max-w-2xl leading-relaxed">
            Mais do que escolher um lugar no mapa, planejamos como você deseja
            vivê-lo — do descanso à beira-mar às grandes travessias internacionais.
          </p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-24 space-y-20">
        {visible.map((exp, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <article
              key={exp.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-16 border-b border-[#092B40]/12 last:border-b-0"
            >
              <div
                className={`lg:col-span-6 aspect-[16/10] rounded-3xl overflow-hidden ${
                  reversed ? 'lg:order-2' : ''
                }`}
              >
                <EditorialMedia
                  src={exp.coverImage}
                  alt={exp.title}
                  label={exp.title}
                  coordinates={`0${idx + 1}.`}
                  tone={TONES[idx % TONES.length]}
                  className="w-full h-full"
                />
              </div>
              <div
                className={`lg:col-span-6 space-y-5 ${reversed ? 'lg:order-1' : ''}`}
              >
                <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}. {exp.filterRegion || 'Mundo'}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl text-[#092B40]">
                  {exp.title}
                </h2>
                {exp.subtitle && (
                  <p className="text-base font-medium text-[#124B68]">{exp.subtitle}</p>
                )}
                <p className="text-base text-[#17232B]/80 leading-relaxed max-w-xl">
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-6 pt-3">
                  <Link
                    to={
                      exp.filterRegion
                        ? `/destinos?regiao=${encodeURIComponent(exp.filterRegion)}`
                        : '/destinos'
                    }
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#092B40] border-b border-[#092B40]/40 pb-1 hover:border-[#092B40]"
                  >
                    Explorar destinos
                    <ArrowRight size={15} />
                  </Link>
                  <Link
                    to={`/planeje-sua-viagem?experiencia=${encodeURIComponent(exp.title)}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#124B68] hover:text-[#092B40]"
                  >
                    Planejar essa experiência
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
};
