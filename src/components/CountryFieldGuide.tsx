import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  Banknote,
  Calendar,
  Compass,
  FileCheck2,
  Languages,
  Plug,
  Smartphone,
} from 'lucide-react';
import { COUNTRY_FIELD_GUIDES } from '../data/experienceGuideData';

export const CountryFieldGuide: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(COUNTRY_FIELD_GUIDES[0].id);
  const guide =
    COUNTRY_FIELD_GUIDES.find((c) => c.id === selectedId) || COUNTRY_FIELD_GUIDES[0];

  return (
    <section
      id="guia-paises"
      className="bg-[#EFEAE0] border-y border-[#DBD3C4] py-20 lg:py-24 scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-10">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#A86F24]">
              Guia prático de bolso · 8 regiões
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#1C2621] leading-[1.1]">
              Aplicativos usados em cada país e regras que você precisa seguir.
            </h2>
            <p className="text-sm sm:text-base text-[#4B5851] leading-relaxed max-w-xl">
              Evite multas, perrengues no aeroporto e perda de tempo. Selecione o destino
              abaixo para consultar moeda, tomada, apps essenciais e etiqueta local.
            </p>
          </div>
        </div>

        {/* Interactive country selector tabs */}
        <div
          role="tablist"
          aria-label="Selecionar país para ver aplicativos e regras"
          className="flex gap-2 overflow-x-auto no-scrollbar pb-1 -mx-6 px-6 lg:mx-0 lg:px-0"
        >
          {COUNTRY_FIELD_GUIDES.map((country) => {
            const active = country.id === guide.id;
            return (
              <button
                key={country.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(country.id)}
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1D4D3D] text-white border-[#1D4D3D]'
                    : 'bg-[#F7F4EE] text-[#1C2621] border-[#D3CBB9] hover:border-[#1D4D3D]/60 hover:bg-white'
                }`}
              >
                {country.name}
              </button>
            );
          })}
        </div>

        {/* Selected Country Editorial Sheet */}
        <AnimatePresence mode="wait">
          <motion.div
            key={guide.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white rounded-[28px] border border-[#DBD3C4] overflow-hidden"
          >
            {/* Top Operational Ribbon */}
            <div className="px-6 sm:px-8 lg:px-10 py-6 border-b border-[#E6DFD2] bg-[#FAF8F4] space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E6DFD2]">
                <h3 className="font-display text-2xl sm:text-3xl text-[#1C2621]">
                  {guide.name}
                </h3>
                <p className="text-xs font-medium text-[#5B6860]">
                  {guide.region}
                </p>
              </div>

              <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-4 text-xs">
                  <div>
                    <dt className="text-[#69756E] flex items-center gap-1">
                      <Banknote size={12} className="text-[#1D4D3D]" />
                      Moeda
                    </dt>
                    <dd className="font-semibold text-[#1C2621] mt-0.5">
                      {guide.currency}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#69756E] flex items-center gap-1">
                      <Plug size={12} className="text-[#1D4D3D]" />
                      Tomada
                    </dt>
                    <dd className="font-semibold text-[#1C2621] mt-0.5">
                      {guide.plug}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#69756E] flex items-center gap-1">
                      <Languages size={12} className="text-[#1D4D3D]" />
                      Idioma
                    </dt>
                    <dd className="font-semibold text-[#1C2621] mt-0.5">
                      {guide.language}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#69756E] flex items-center gap-1">
                      <Calendar size={12} className="text-[#1D4D3D]" />
                      Melhor época
                    </dt>
                    <dd className="font-semibold text-[#1C2621] mt-0.5">
                      {guide.bestTime}
                    </dd>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <dt className="text-[#69756E] flex items-center gap-1">
                      <FileCheck2 size={12} className="text-[#1D4D3D]" />
                      Entrada
                    </dt>
                    <dd className="font-semibold text-[#1C2621] mt-0.5">
                      {guide.entryDocs}
                    </dd>
                  </div>
                </dl>
            </div>

            {/* Two-column Guide Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E6DFD2]">
              {/* Left: Essential Apps */}
              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 space-y-6">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#1D4D3D] flex items-center gap-1.5">
                    <Smartphone size={14} />
                    Baixe antes de embarcar
                  </p>
                  <h4 className="font-display text-2xl text-[#1C2621]">
                    Aplicativos indispensáveis
                  </h4>
                </div>

                <div className="space-y-5">
                  {guide.appGroups.map((group) => (
                    <div
                      key={group.purpose}
                      className="pb-5 border-b border-[#EAE4D7] last:border-b-0 last:pb-0 space-y-1.5"
                    >
                      <p className="text-xs font-semibold text-[#5B6860]">
                        {group.purpose}
                      </p>
                      <p className="text-base font-semibold text-[#1C2621]">
                        {group.apps.join(' · ')}
                      </p>
                      <p className="text-sm text-[#4B5851] leading-relaxed">
                        {group.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Mandatory Rules & Local Etiquette */}
              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 space-y-8">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-[#9D3C2B] flex items-center gap-1.5">
                      <AlertTriangle size={14} />
                      Atenção às leis locais
                    </p>
                    <h4 className="font-display text-2xl text-[#1C2621]">
                      Regras obrigatórias
                    </h4>
                  </div>

                  <ul className="space-y-3">
                    {guide.rules.map((rule, idx) => (
                      <li
                        key={rule}
                        className="flex items-start gap-3 text-sm text-[#1C2621] leading-relaxed pb-3 border-b border-[#EAE4D7] last:border-b-0 last:pb-0"
                      >
                        <span className="text-xs font-bold text-[#9D3C2B] tabular-nums pt-0.5 shrink-0">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 pt-4 border-t border-[#E6DFD2]">
                  <p className="text-xs font-semibold text-[#A86F24] flex items-center gap-1.5">
                    <Compass size={14} />
                    Costumes e etiqueta local
                  </p>
                  <ul className="space-y-2 text-sm text-[#3E4C45] leading-relaxed">
                    {guide.etiquette.map((tip) => (
                      <li key={tip} className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-[#A86F24] font-bold">
                          —
                        </span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
