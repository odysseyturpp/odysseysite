import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PARK_INSIDER_TABS, ParkTipTab } from '../data/parksExperienceData';

export const ParkInsiderTips: React.FC = () => {
  const [activeKey, setActiveKey] = useState<ParkTipTab['key']>('antes');
  const activeTab =
    PARK_INSIDER_TABS.find((t) => t.key === activeKey) || PARK_INSIDER_TABS[0];

  return (
    <section id="dicas-parques" className="relative py-20 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="relative bg-white text-[#092B40] rounded-[32px] overflow-hidden px-6 py-12 sm:px-10 lg:px-16 lg:py-16 shadow-2xl shadow-black/30">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 -top-24 w-[420px] h-[420px] rounded-full bg-[#DCE8ED]/55"
          />

          <div className="relative z-10 space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-2.5 max-w-2xl">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#9A7A4A]">
                  Guia prático Odyssey Tur
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#092B40] leading-[1.1]">
                  Dicas de quem planeja parques todo dia.
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Categorias de dicas de parques"
                className="grid grid-cols-2 sm:flex gap-1 p-1 rounded-2xl sm:rounded-full bg-[#F1F5F7] border border-[#092B40]/8 shrink-0"
              >
                {PARK_INSIDER_TABS.map((tab) => {
                  const active = tab.key === activeKey;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveKey(tab.key)}
                      className={`relative px-3.5 sm:px-4 py-2 rounded-xl sm:rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                        active ? 'text-white' : 'text-[#355162] hover:text-[#092B40]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="parkTipTabIndicator"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute inset-0 rounded-xl sm:rounded-full bg-[#092B40]"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab.key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
              >
                <div className="lg:col-span-4 space-y-4">
                  <h3 className="font-display text-2xl sm:text-3xl text-[#092B40] leading-snug">
                    {activeTab.headline}
                  </h3>
                  <p className="text-sm sm:text-base text-[#355162] leading-relaxed">
                    {activeTab.intro}
                  </p>
                  <div className="pt-2">
                    <Link
                      to="/planeje-sua-viagem?experiencia=Parques+e+entretenimento"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#092B40] text-white text-xs font-semibold hover:bg-[#124B68] transition-colors whitespace-nowrap"
                    >
                      Montar meu roteiro com dicas
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                  {activeTab.tips.map((tip, idx) => (
                    <div
                      key={tip.title}
                      className="space-y-2 pb-6 border-b border-[#092B40]/10"
                    >
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2
                          size={18}
                          className="text-[#9A7A4A] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div className="space-y-1">
                          <h4 className="font-semibold text-[#092B40] text-sm sm:text-base leading-snug">
                            {String(idx + 1).padStart(2, '0')}. {tip.title}
                          </h4>
                          <p className="text-sm text-[#355162] leading-relaxed">
                            {tip.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
