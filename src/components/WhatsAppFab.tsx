import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, X, CheckCircle2, AlertCircle, ArrowUpRight } from 'lucide-react';
import { useOdyssey } from '../context/OdysseyContext';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { submitInquiry } from '../services/firestoreService';

export const WhatsAppFab: React.FC = () => {
  const { settings } = useOdyssey();
  const location = useLocation();
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [destination, setDestination] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [err, setErr] = useState('');

  // Don't float over the admin dashboard controls
  if (location.pathname.startsWith('/admin')) return null;

  const contextLabel =
    location.pathname.startsWith('/cruzeiros')
      ? 'cruzeiros'
      : location.pathname.startsWith('/parques')
      ? 'ingressos e parques'
      : location.pathname.startsWith('/excursoes')
      ? 'excursões programadas'
      : 'planejamento de viagem';

  const waUrl = buildWhatsappUrl(
    settings.whatsappNumber,
    `Olá! Estou no site da Odyssey Tur e gostaria de falar com a equipe sobre ${contextLabel}.`,
  );

  const handleQuickLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    if (name.trim().length < 2) {
      setErr('Informe seu nome.');
      return;
    }
    if (whatsapp.replace(/\D/g, '').length < 10) {
      setErr('Informe seu WhatsApp com DDD.');
      return;
    }
    setSaving(true);
    try {
      await submitInquiry({
        type: 'contact',
        name: name.trim(),
        email: `contato-whatsapp-${Date.now()}@pendente.odysseytur.com.br`,
        whatsapp: whatsapp.trim(),
        destination: destination.trim() || 'A definir',
        message: `Solicitação rápida via botão flutuante de WhatsApp (${location.pathname}).`,
      });
      setSaved(true);
      setName('');
      setWhatsapp('');
      setDestination('');
    } catch {
      setErr('Não foi possível registrar agora. Tente novamente.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-4 lg:bottom-5 lg:right-5 z-40">
        {waUrl ? (
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Falar com a Odyssey Tur no WhatsApp"
            className="group flex items-center justify-center gap-2.5 bg-[#25D366] text-white w-12 h-12 sm:w-auto sm:h-14 sm:px-5 rounded-full animate-whatsapp-glow hover:bg-[#1FB858] transition-colors shadow-lg"
          >
            <MessageCircle size={22} className="shrink-0 sm:w-6 sm:h-6" fill="currentColor" />
            <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
              WhatsApp
            </span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => {
              setSaved(false);
              setErr('');
              setModalOpen(true);
            }}
            aria-label="Falar com a Odyssey Tur no WhatsApp"
            className="group flex items-center justify-center gap-2.5 bg-[#25D366] text-white w-12 h-12 sm:w-auto sm:h-14 sm:px-5 rounded-full animate-whatsapp-glow hover:bg-[#1FB858] transition-colors shadow-lg"
          >
            <MessageCircle size={22} className="shrink-0 sm:w-6 sm:h-6" fill="currentColor" />
            <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
              WhatsApp
            </span>
          </button>
        )}
      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#092B40]/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              className="bg-white rounded-3xl max-w-md w-full max-h-[90svh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-[#092B40] text-white px-6 py-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center shrink-0">
                    <MessageCircle size={20} fill="currentColor" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl leading-tight">
                      Atendimento Odyssey Tur
                    </h3>
                    <p className="text-xs text-[#DCE8ED]/80">
                      Receba retorno rápido no seu WhatsApp
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Fechar janela de atendimento"
                  className="p-2 rounded-full text-white/75 hover:bg-white/10 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6">
                {saved ? (
                  <div className="space-y-4 py-4 text-center">
                    <CheckCircle2 size={36} className="mx-auto text-[#25D366]" />
                    <h4 className="font-display text-2xl text-[#092B40]">
                      Recebemos seu contato!
                    </h4>
                    <p className="text-sm text-[#788993] leading-relaxed">
                      Sua solicitação foi registrada diretamente na caixa da
                      equipe Odyssey Tur para retorno pelo WhatsApp informado.
                    </p>
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="mt-2 px-6 py-3 rounded-full bg-[#092B40] text-white text-sm font-semibold hover:bg-[#124B68]"
                    >
                      Voltar ao site
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleQuickLead} className="space-y-4">
                    <p className="text-xs text-[#788993] leading-relaxed">
                      Deixe seu nome e WhatsApp para nossa equipe chamar você com
                      opções personalizadas. (Assim que o número oficial for
                      cadastrado em <code>/admin</code>, este botão abrirá o
                      WhatsApp diretamente.)
                    </p>
                    {err && (
                      <div className="p-3 rounded-2xl bg-red-50 border border-red-200 text-red-900 text-xs flex items-center gap-2">
                        <AlertCircle size={15} className="shrink-0" />
                        <span>{err}</span>
                      </div>
                    )}
                    <div>
                      <label htmlFor="fab-name" className="block text-xs font-medium text-[#092B40] mb-1">
                        Seu nome *
                      </label>
                      <input
                        id="fab-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Como podemos chamar você?"
                        className="w-full px-4 py-3 rounded-full bg-[#F5F7F8] border border-[#092B40]/12 text-sm focus:border-[#246783] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="fab-phone" className="block text-xs font-medium text-[#092B40] mb-1">
                        WhatsApp com DDD *
                      </label>
                      <input
                        id="fab-phone"
                        type="tel"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="(18) 99999-9999"
                        className="w-full px-4 py-3 rounded-full bg-[#F5F7F8] border border-[#092B40]/12 text-sm focus:border-[#246783] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="fab-dest" className="block text-xs font-medium text-[#092B40] mb-1">
                        Destino ou experiência de interesse
                      </label>
                      <input
                        id="fab-dest"
                        type="text"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        placeholder="Ex.: Orlando, Maceió, Cruzeiro..."
                        className="w-full px-4 py-3 rounded-full bg-[#F5F7F8] border border-[#092B40]/12 text-sm focus:border-[#246783] focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={saving}
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#25D366] text-white text-sm font-semibold hover:bg-[#1FB858] transition-colors disabled:opacity-60"
                    >
                      <MessageCircle size={18} />
                      {saving ? 'Enviando...' : 'Quero atendimento no WhatsApp'}
                      <ArrowUpRight size={15} />
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
