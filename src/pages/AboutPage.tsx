import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { useOdyssey } from '../context/OdysseyContext';
import { isValidHttpUrl } from '../utils/whatsapp';
import { CompanyCredentials } from '../components/CompanyCredentials';

const PORTFOLIO_ITEMS = [
  'Passagens aéreas nacionais e internacionais',
  'Hotéis e resorts selecionados',
  'Pacotes nacionais e internacionais',
  'Cruzeiros marítimos',
  'Ingressos para parques temáticos e aquáticos',
  'Transfers e recepção local',
  'Seguro viagem',
  'Chips internacionais',
  'Excursões nacionais com saídas programadas',
  'Experiências e viagens personalizadas',
];

export const AboutPage: React.FC = () => {
  const { settings, resources } = useOdyssey();
  const publishedResources = resources.filter((r) => r.published);

  return (
    <div className="pt-20 bg-white min-h-screen">
      <section className="bg-[#092B40] text-white py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-5">
          <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">
            Institucional
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-[1.08]">
            A Odyssey Tur
          </h1>
          <p className="text-base text-[#DCE8ED] max-w-2xl leading-relaxed">
            Mais do que emitir passagens, ajudamos você a descobrir, organizar e
            realizar experiências de viagem com clareza e atendimento próximo.
          </p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-8">
            <h2 className="font-display text-3xl sm:text-4xl text-[#092B40] leading-[1.15]">
              Sua próxima viagem merece ser bem planejada.
            </h2>
            <p className="text-base text-[#17232B]/85 leading-relaxed max-w-2xl">
              {settings.aboutText}
            </p>
            <p className="text-base text-[#17232B]/80 leading-relaxed max-w-2xl">
              Atuamos a partir de Presidente Prudente, SP, e atendemos clientes de
              todo o Oeste Paulista e do Brasil por meio de canais digitais,
              oferecendo acompanhamento transparente desde a escolha do destino
              até os detalhes finais de embarque. As excursões presenciais possuem
              saídas específicas divulgadas individualmente em nosso calendário.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/planeje-sua-viagem"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#092B40] text-white text-sm font-semibold hover:bg-[#124B68] transition-colors"
              >
                Planejar minha viagem
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/destinos"
                className="inline-flex items-center px-7 py-3.5 rounded-full border border-[#092B40]/20 text-[#092B40] text-sm font-medium hover:border-[#092B40] transition-colors"
              >
                Explorar destinos
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#F5F7F8] rounded-3xl p-8 lg:p-10 border border-[#092B40]/10 space-y-6">
            <h3 className="font-display text-2xl text-[#092B40]">
              Portfólio completo
            </h3>
            <ul className="divide-y divide-[#092B40]/10 text-sm text-[#17232B]/85">
              {PORTFOLIO_ITEMS.map((item, idx) => (
                <li key={item} className="py-3 flex items-baseline gap-4">
                  <span className="text-xs text-[#B99A69] tabular-nums w-6 shrink-0">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <CompanyCredentials settings={settings} variant="card" />

        {publishedResources.length > 0 && (
          <div className="mt-20 pt-14 border-t border-[#092B40]/12 space-y-8">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">
                Downloads
              </p>
              <h2 className="font-display text-3xl text-[#092B40]">
                Materiais e guias em PDF
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {publishedResources.map((res) => (
                <div
                  key={res.id}
                  className="p-6 rounded-3xl border border-[#092B40]/12 bg-[#F5F7F8] flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <FileText size={20} className="text-[#124B68]" />
                    <h3 className="font-display text-xl text-[#092B40]">{res.title}</h3>
                    {res.description && (
                      <p className="text-sm text-[#788993]">{res.description}</p>
                    )}
                  </div>
                  {isValidHttpUrl(res.fileUrl) && (
                    <a
                      href={res.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#092B40] hover:text-[#124B68]"
                    >
                      Abrir material
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
