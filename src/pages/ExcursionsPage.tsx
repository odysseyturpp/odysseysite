import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, ChevronDown, Check } from 'lucide-react';
import { useOdyssey } from '../context/OdysseyContext';
import { ExcursionCalendar } from '../components/ExcursionCalendar';
import { formatDateBR, toDateStr } from '../utils/calendar';
import { computeExcursionStats } from '../utils/excursions';
import { buildWhatsappUrl } from '../utils/whatsapp';
import heroRoadImg from '../assets/images/excursion_hero_road_1798315512150.jpg';
import serraVineyardImg from '../assets/images/excursion_serra_vineyard_1798315512738.jpg';
import coastalBoatImg from '../assets/images/excursion_coastal_boat_1798315512729.jpg';
import historicWalkImg from '../assets/images/excursion_historic_walk_1798315512640.jpg';

const HOW_IT_WORKS_STEPS = [
  {
    index: '01',
    title: 'Escolha e consulta',
    body: 'Consulte a agenda mensal ou envie interesse no formato desejado. Nossa equipe confirma vagas reais, valor vigente e o que está incluso no roteiro.',
  },
  {
    index: '02',
    title: 'Embarque organizado',
    body: 'Dias antes da viagem você recebe o ponto de encontro exato, horário de apresentação, identificação do veículo e orientações práticas do grupo.',
  },
  {
    index: '03',
    title: 'Transporte e ritmo leve',
    body: 'Rotas planejadas com paradas estratégicas, tempo livre bem dosado em cada destino e suporte da Odyssey Tur durante todo o percurso.',
  },
  {
    index: '04',
    title: 'Retorno programado',
    body: 'Saída de retorno combinada com transparência e acompanhamento até o desembarque final, sem surpresas de horário para famílias e grupos.',
  },
];

const CHECKLIST_ITEMS = [
  'Documento oficial original com foto (RG ou CNH) para todos os passageiros, inclusive crianças.',
  'Chegada ao ponto de embarque com pelo menos 20 minutos de antecedência.',
  'Calçados confortáveis, protetor solar, garrafa de água e agasalho leve para o transporte.',
  'Mochila compacta para o dia e identificação simples em bolsas ou bagagens.',
  'Para menores desacompanhados dos pais, autorização formal exigida pelas normas de transporte.',
];

const FAQ_ITEMS = [
  {
    question: 'Como faço para reservar minha vaga em uma excursão?',
    answer:
      'Escolha uma saída no calendário acima e clique em reservar pelo WhatsApp ou solicitar informações. A equipe confirma disponibilidade, política de embarque e condições de pagamento antes de fechar sua vaga.',
  },
  {
    question: 'Vocês organizam excursões fechadas para famílias, escolas ou empresas?',
    answer:
      'Sim. Além das saídas abertas publicadas no calendário, montamos roteiros privativos sob medida para grupos de amigos, famílias, formaturas, igrejas e confraternizações corporativas, com data e ponto de embarque exclusivos.',
  },
  {
    question: 'Os embarques são sempre no mesmo endereço?',
    answer:
      'Não. Cada excursão informa seu próprio ponto de embarque e horário específico na ficha do calendário. Em grupos privados, o local pode ser combinado conforme a cidade de origem do grupo.',
  },
  {
    question: 'O que acontece em caso de chuva ou alteração climática?',
    answer:
      'Passeios culturais e rodoviários costumam ser mantidos com adaptações de parada. Em atividades náuticas ou sujeitas a segurança marítima, a equipe acompanha a previsão e orienta com antecedência sobre ajustes ou remarcação.',
  },
  {
    question: 'Crianças e idosos podem participar?',
    answer:
      'A maioria dos roteiros é pensada para toda a família, mas caminhadas, embarques náuticos ou duração de estrada variam. Consulte o campo de política etária de cada saída ou confirme com nossa equipe antes da reserva.',
  },
];

export const ExcursionsPage: React.FC = () => {
  const { excursions, settings } = useOdyssey();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const publishedExcursions = useMemo(
    () => excursions.filter((e) => e.published),
    [excursions],
  );

  const today = new Date();
  const todayIso = toDateStr(today.getFullYear(), today.getMonth(), today.getDate());
  const stats = useMemo(
    () => computeExcursionStats(publishedExcursions, todayIso),
    [publishedExcursions, todayIso],
  );

  const groupWhatsappUrl = buildWhatsappUrl(
    settings.whatsappNumber,
    'Olá! Gostaria de receber informações sobre excursões e saídas em grupo da Odyssey Tur.',
  );

  return (
    <div className="pt-20 bg-white min-h-screen text-[#17232B]">
      {/* Band 1: Full-Bleed Editorial Hero + Operational Utility Ribbon */}
      <section className="relative bg-[#092B40] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroRoadImg}
            alt="Ônibus de turismo da Odyssey Tur percorrendo estrada panorâmica costeira ao pôr do sol"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#092B40] via-[#092B40]/60 to-[#092B40]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#092B40]/85 via-[#092B40]/45 to-transparent"
          />
        </div>

        <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12 pt-20 sm:pt-28 lg:pt-32 pb-12 lg:pb-16 min-h-[64vh] lg:min-h-[72vh] flex flex-col justify-between gap-12">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#E6C98F]">
              Agenda oficial · Saídas em grupo
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.06] text-balance">
              Excursões desenhadas para ir além do trajeto
            </h1>
            <p className="text-base sm:text-lg text-[#DCE8ED] max-w-2xl leading-relaxed">
              Saídas organizadas com embarque claro, curadoria de paradas e
              acompanhamento da equipe Odyssey Tur — do bate-volta cultural ao
              fim de semana em grupo.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4 sm:gap-6">
              <a
                href="#calendario"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#B99A69] text-[#092B40] text-sm font-semibold hover:bg-white transition-colors whitespace-nowrap"
              >
                Ver calendário de saídas
                <ArrowDown size={16} />
              </a>
              <Link
                to="/planeje-sua-viagem?experiencia=Excurs%C3%B5es"
                className="self-center sm:self-auto inline-flex items-center justify-center gap-1.5 py-2 text-sm font-medium text-white border-b border-white/45 hover:border-[#E6C98F] hover:text-[#E6C98F] transition-colors whitespace-nowrap"
              >
                Solicitar roteiro para grupo
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          {/* Operational Utility Ribbon */}
          <div className="pt-7 border-t border-white/20 grid grid-cols-2 lg:grid-cols-4 gap-x-6 lg:gap-x-8 gap-y-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#DCE8ED]/70 mb-1">
                Próxima saída
              </p>
              <p className="text-sm sm:text-base font-medium text-white tabular-nums">
                {stats.nextDepartureDate
                  ? formatDateBR(stats.nextDepartureDate)
                  : 'Agenda sob consulta'}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#DCE8ED]/70 mb-1">
                Saídas publicadas
              </p>
              <p className="text-sm sm:text-base font-medium text-white tabular-nums">
                {stats.total > 0 ? `${stats.total} no calendário` : 'Novas turmas em breve'}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#DCE8ED]/70 mb-1">
                Destinos ativos
              </p>
              <p className="text-sm sm:text-base font-medium text-white tabular-nums">
                {stats.destinationCount > 0
                  ? `${stats.destinationCount} ${stats.destinationCount === 1 ? 'região' : 'regiões'}`
                  : 'Serra, litoral e cultura'}
              </p>
            </div>
            <div className="pr-14 sm:pr-0">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#DCE8ED]/70 mb-1">
                Atendimento
              </p>
              <p className="text-sm sm:text-base font-medium text-white">
                Suporte em grupo
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Editorial Showcase — Trip Formats (3-tier Asymmetric Gallery) */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#092B40]/12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#B99A69]">
              Formatos de viagem
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#092B40] leading-[1.1] text-wrap-balance">
              Três estilos de excursão para diferentes ritmos
            </h2>
          </div>
          <p className="text-sm text-[#4E616D] max-w-md leading-relaxed">
            Exemplos dos formatos que a Odyssey Tur costuma operar em saídas
            abertas ou grupos fechados. Datas e valores reais aparecem no
            calendário abaixo assim que confirmados.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Lead Editorial Feature */}
          <figure className="lg:col-span-6 space-y-4">
            <div className="aspect-[16/10] overflow-hidden bg-[#E6EFF3]">
              <img
                src={serraVineyardImg}
                alt="Terraço panorâmico de vinícola na serra ao entardecer"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
            <figcaption className="space-y-2 border-b border-[#092B40]/10 pb-6 lg:border-b-0 lg:pb-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#60737E]">
                <span>Fig. 01</span>
                <span aria-hidden="true">·</span>
                <span>Fim de semana ou bate-volta</span>
                <span aria-hidden="true">·</span>
                <span>Gastronomia e paisagens</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl text-[#092B40]">
                Roteiros de serra e enoturismo
              </h3>
              <p className="text-sm text-[#4E616D] max-w-xl leading-relaxed">
                Viagens sem pressa por regiões serranas, vinícolas, mirantes e
                cafés coloniais, com tempo real para almoçar bem e aproveitar o
                fim de tarde.
              </p>
            </figcaption>
          </figure>

          {/* Secondary Stacked Horizontal Editorial Features */}
          <div className="lg:col-span-6 divide-y divide-[#092B40]/12">
            <figure className="pb-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-6 aspect-[4/3] overflow-hidden bg-[#E6EFF3]">
                <img
                  src={coastalBoatImg}
                  alt="Embarcação de madeira ancorada em enseada de águas esmeraldas no litoral brasileiro"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
              <figcaption className="sm:col-span-6 space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#60737E]">
                  <span>Fig. 02</span>
                  <span aria-hidden="true">·</span>
                  <span>Bate-volta de verão</span>
                </div>
                <h3 className="font-display text-2xl text-[#092B40] leading-tight">
                  Passeios náuticos e litoral
                </h3>
                <p className="text-sm text-[#4E616D] leading-relaxed">
                  Travessias de barco, praias preservadas e paradas para banho
                  em águas calmas com roteiro combinado antes do embarque.
                </p>
              </figcaption>
            </figure>

            <figure className="pt-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-6 aspect-[4/3] overflow-hidden bg-[#E6EFF3]">
                <img
                  src={historicWalkImg}
                  alt="Rua de pedra em centro histórico colonial brasileiro com viajantes caminhando"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
              <figcaption className="sm:col-span-6 space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#60737E]">
                  <span>Fig. 03</span>
                  <span aria-hidden="true">·</span>
                  <span>Cultura e história</span>
                </div>
                <h3 className="font-display text-2xl text-[#092B40] leading-tight">
                  Cidades históricas e centros culturais
                </h3>
                <p className="text-sm text-[#4E616D] leading-relaxed">
                  Caminhadas por ruas preservadas, igrejas, ateliês locais e
                  feiras tradicionais — ideal para famílias e viajantes curiosos.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Band 3: Interactive Calendar & Departures Ledger */}
      <section
        id="calendario"
        className="border-t border-[#092B40]/10 bg-white scroll-mt-24"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-24 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#B99A69]">
              Calendário interativo
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#092B40] leading-[1.1]">
              Próximas saídas confirmadas
            </h2>
            <p className="text-sm sm:text-base text-[#4E616D] leading-relaxed">
              Navegue pelos meses para conferir datas, horários, pontos de
              embarque, política etária e disponibilidade atualizada pela equipe.
            </p>
          </div>

          <ExcursionCalendar
            excursions={publishedExcursions}
            whatsappNumber={settings.whatsappNumber}
            vipGroupUrl={settings.vipGroupUrl}
            showFilters
          />
        </div>
      </section>

      {/* Band 4: Editorial Process Strip — How It Works */}
      <section className="bg-[#F8F9FA] border-y border-[#092B40]/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-24 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#B99A69]">
              Transparência do início ao retorno
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#092B40] leading-[1.1]">
              Como funcionam nossas excursões
            </h2>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-10">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <li
                key={step.index}
                className="pt-6 border-t border-[#092B40]/15 space-y-3"
              >
                <span className="block font-display text-2xl text-[#B99A69] tabular-nums">
                  {step.index}
                </span>
                <h3 className="font-display text-xl text-[#092B40]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#4E616D] leading-relaxed">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Band 5: Practical Checklist & FAQ Accordion */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Checklist */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#B99A69]">
                Antes de embarcar
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#092B40] leading-[1.12]">
                Guia rápido de preparação
              </h2>
              <p className="text-sm text-[#4E616D] leading-relaxed">
                Itens essenciais para um embarque tranquilo e uma viagem mais
                confortável em grupo.
              </p>
            </div>

            <ul className="divide-y divide-[#092B40]/10 border-t border-b border-[#092B40]/10">
              {CHECKLIST_ITEMS.map((item) => (
                <li
                  key={item}
                  className="py-4 flex items-start gap-3 text-sm text-[#2C3E49] leading-relaxed"
                >
                  <Check size={16} className="shrink-0 mt-0.5 text-[#124B68]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive FAQ */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#B99A69]">
                Dúvidas frequentes
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#092B40] leading-[1.12]">
                O que vale saber antes de reservar
              </h2>
            </div>

            <div className="divide-y divide-[#092B40]/12 border-t border-b border-[#092B40]/12">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left text-[#092B40] hover:text-[#124B68] transition-colors"
                    >
                      <span className="font-display text-lg sm:text-xl leading-snug">
                        {faq.question}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-[#B99A69] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-6 pr-8 text-sm text-[#4E616D] leading-relaxed max-w-2xl">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Band 6: Closing Private Group Invitation */}
      <section className="bg-[#092B40] text-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-24 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#E6C98F]">
              Grupos privados e avisos VIP
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.1] text-balance">
              Vai viajar com família, escola ou empresa?
            </h2>
            <p className="text-sm sm:text-base text-[#DCE8ED] leading-relaxed max-w-xl">
              Montamos saídas exclusivas conforme a data, cidade de embarque e
              perfil do seu grupo — ou avise nossa equipe para entrar na lista
              de próximas turmas abertas.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
            <Link
              to="/planeje-sua-viagem?experiencia=Excurs%C3%B5es"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#B99A69] text-[#092B40] text-sm font-semibold hover:bg-white transition-colors whitespace-nowrap"
            >
              Montar excursão privada
              <ArrowUpRight size={16} />
            </Link>
            {groupWhatsappUrl ? (
              <a
                href={groupWhatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 border border-white/30 text-white text-sm font-medium hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                Falar no WhatsApp
              </a>
            ) : settings.vipGroupUrl ? (
              <a
                href={settings.vipGroupUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 border border-white/30 text-white text-sm font-medium hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                Entrar no Grupo VIP
              </a>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  );
};
