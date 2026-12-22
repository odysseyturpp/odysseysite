import React from 'react';
import { useOdyssey } from '../context/OdysseyContext';

export const PrivacyPage: React.FC = () => {
  const { settings } = useOdyssey();
  return (
    <div className="pt-20 bg-white min-h-screen">
      <section className="bg-[#092B40] text-white py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-6 space-y-3">
          <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">Legal</p>
          <h1 className="font-display text-4xl sm:text-5xl">Política de Privacidade</h1>
        </div>
      </section>
      <section className="max-w-3xl mx-auto px-6 py-16 space-y-6 text-sm sm:text-base text-[#17232B]/85 leading-relaxed">
        <p>
          A Odyssey Tur respeita a privacidade de seus visitantes e clientes. As
          informações enviadas voluntariamente nos formulários de contato e
          planejamento de viagem (como nome, e-mail, WhatsApp e preferências de
          roteiro) são utilizadas exclusivamente para atendimento comercial e
          elaboração de propostas personalizadas.
        </p>
        <p>
          Os dados enviados pelos formulários são armazenados de forma restrita,
          com acesso limitado aos administradores autorizados da agência, não
          sendo vendidos ou compartilhados com terceiros alheios à prestação do
          serviço de viagem solicitado.
        </p>
        <p>
          Para solicitar atualização, consulta ou exclusão de seus dados pessoais,
          entre em contato pelos canais oficiais da Odyssey Tur
          {settings.contactEmail ? ` (${settings.contactEmail})` : ''}.
        </p>
      </section>
    </div>
  );
};

export const TermsPage: React.FC = () => {
  const { settings } = useOdyssey();
  return (
    <div className="pt-20 bg-white min-h-screen">
      <section className="bg-[#092B40] text-white py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-6 space-y-3">
          <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">Legal</p>
          <h1 className="font-display text-4xl sm:text-5xl">Termos de Uso</h1>
        </div>
      </section>
      <section className="max-w-3xl mx-auto px-6 py-16 space-y-6 text-sm sm:text-base text-[#17232B]/85 leading-relaxed">
        <p>
          O conteúdo editorial deste portal tem caráter informativo e inspiracional.
          Condições comerciais, tarifas, disponibilidade de assentos, hospedagens,
          cruzeiros, ingressos e excursões estão sempre sujeitos à confirmação
          oficial no momento do orçamento e da contratação.
        </p>
        <p>
          As excursões presenciais possuem regras próprias de embarque, faixa etária
          e transporte descritas individualmente em cada saída publicada.
        </p>
        {settings.legalInfo && (
          <p className="pt-4 border-t border-[#092B40]/12 text-xs text-[#788993]">
            {settings.legalInfo}
          </p>
        )}
      </section>
    </div>
  );
};
