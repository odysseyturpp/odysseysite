import React from 'react';
import { useOdyssey } from '../context/OdysseyContext';
import { ExcursionCalendar } from '../components/ExcursionCalendar';

export const ExcursionsPage: React.FC = () => {
  const { excursions, settings } = useOdyssey();

  return (
    <div className="pt-20 bg-white min-h-screen">
      <section className="bg-[#092B40] text-white py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-5">
          <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">
            Agenda oficial
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-[1.08]">
            Excursões Odyssey Tur
          </h1>
          <p className="text-base text-[#DCE8ED] max-w-2xl leading-relaxed">
            Consulte o calendário mensal de saídas presenciais com horários, pontos
            de embarque específicos, transporte e disponibilidade atualizada pela
            equipe.
          </p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <ExcursionCalendar
          excursions={excursions.filter((e) => e.published)}
          whatsappNumber={settings.whatsappNumber}
        />
      </section>
    </div>
  );
};
