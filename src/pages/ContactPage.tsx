import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { useOdyssey } from '../context/OdysseyContext';
import { submitInquiry } from '../services/firestoreService';
import { validateContact, ValidationErrors, ContactInput } from '../utils/validation';
import { buildWhatsappUrl, isValidHttpUrl } from '../utils/whatsapp';
import {
  FACEBOOK_DEFAULT_URL,
  FacebookBrandIcon,
  InstagramBrandIcon,
  WhatsAppBrandIcon,
} from '../components/TravelJournalSocial';
import { CompanyCredentials } from '../components/CompanyCredentials';

export const ContactPage: React.FC = () => {
  const { settings } = useOdyssey();
  const [form, setForm] = useState<ContactInput>({
    name: '',
    email: '',
    whatsapp: '',
    message: '',
  });
  const [errors, setErrors] = useState<ValidationErrors<ContactInput>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const waUrl = buildWhatsappUrl(
    settings.whatsappNumber,
    'Olá! Entrei em contato pela página de atendimento da Odyssey Tur.',
  );
  const instagramUrl = isValidHttpUrl(settings.instagramUrl)
    ? settings.instagramUrl!
    : 'https://www.instagram.com/odysseytur.viagens/';
  const facebookUrl = isValidHttpUrl(settings.facebookUrl)
    ? settings.facebookUrl!
    : FACEBOOK_DEFAULT_URL;
  const hasVipUrl = isValidHttpUrl(settings.vipGroupUrl);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    const validation = validateContact(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    try {
      await submitInquiry({
        type: 'contact',
        name: form.name,
        email: form.email,
        whatsapp: form.whatsapp,
        message: form.message,
      });
      setSubmitted(true);
      setForm({ name: '', email: '', whatsapp: '', message: '' });
    } catch {
      setSubmitError(
        'Não foi possível registrar sua mensagem neste momento. Verifique sua conexão ou tente novamente em instantes.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-20 bg-white min-h-screen">
      <section className="bg-[#092B40] text-white py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-5">
          <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">
            Atendimento digital
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-[1.08]">
            Contato
          </h1>
          <p className="text-base text-[#DCE8ED] max-w-2xl leading-relaxed">
            Fale com a equipe da Odyssey Tur em Presidente Prudente, SP e região
            para dúvidas, parcerias, reservas e orientações sobre sua próxima
            viagem — com atendimento digital para todo o Brasil.
          </p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Channels */}
          <div className="lg:col-span-5 space-y-8 divide-y divide-[#092B40]/12">
            <div className="space-y-2 pb-6">
              <p className="text-xs font-medium tracking-[0.12em] text-[#B99A69] flex items-center gap-1.5">
                <WhatsAppBrandIcon className="w-3.5 h-3.5 text-[#25D366]" />
                WhatsApp oficial
              </p>
              {waUrl ? (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-display text-2xl text-[#092B40] hover:text-[#124B68]"
                >
                  {settings.whatsappNumber || 'Iniciar conversa'}
                  <ArrowUpRight size={18} />
                </a>
              ) : (
                <p className="text-sm text-[#788993]">
                  Número pendente de configuração no painel administrativo. Use o
                  formulário ao lado para enviar sua mensagem.
                </p>
              )}
            </div>

            {hasVipUrl && (
              <div className="space-y-2 py-6">
                <p className="text-xs font-medium tracking-[0.12em] text-[#B99A69] flex items-center gap-1.5">
                  <WhatsAppBrandIcon className="w-3.5 h-3.5 text-[#25D366]" />
                  Comunidade VIP no WhatsApp
                </p>
                <a
                  href={settings.vipGroupUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-display text-2xl text-[#092B40] hover:text-[#124B68]"
                >
                  Entrar no canal VIP
                  <ArrowUpRight size={18} />
                </a>
              </div>
            )}

            <div className="space-y-2 py-6">
              <p className="text-xs font-medium tracking-[0.12em] text-[#B99A69] flex items-center gap-1.5">
                <InstagramBrandIcon className="w-3.5 h-3.5 text-[#DD2A7B]" />
                Instagram
              </p>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 font-display text-2xl text-[#092B40] hover:text-[#124B68]"
              >
                {settings.instagramHandle || '@odysseytur.viagens'}
                <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="space-y-2 py-6">
              <p className="text-xs font-medium tracking-[0.12em] text-[#B99A69] flex items-center gap-1.5">
                <FacebookBrandIcon className="w-3.5 h-3.5 text-[#1877F2]" />
                Facebook
              </p>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 font-display text-2xl text-[#092B40] hover:text-[#124B68]"
              >
                Odyssey Tur
                <ArrowUpRight size={18} />
              </a>
            </div>

            {settings.contactEmail && (
              <div className="space-y-2 py-6">
                <p className="text-xs font-medium tracking-[0.12em] text-[#B99A69]">
                  E-mail
                </p>
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="font-display text-2xl text-[#092B40] hover:text-[#124B68] break-all"
                >
                  {settings.contactEmail}
                </a>
              </div>
            )}

            <CompanyCredentials settings={settings} variant="contact" />
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-[#F5F7F8] rounded-3xl p-8 lg:p-12 border border-[#092B40]/10">
            <h2 className="font-display text-3xl text-[#092B40] mb-2">
              Envie uma mensagem
            </h2>
            <p className="text-sm text-[#788993] mb-8">
              As mensagens enviadas ficam registradas diretamente na caixa de
              atendimento do painel administrativo da Odyssey Tur.
            </p>

            {submitted && (
              <div
                role="status"
                className="mb-6 p-4 bg-[#DCE8ED] text-[#092B40] text-sm flex items-start gap-3"
              >
                <CheckCircle2 size={18} className="shrink-0 mt-0.5 text-[#124B68]" />
                <span>
                  Mensagem registrada com sucesso. Nossa equipe retornará pelo
                  contato informado.
                </span>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="mb-6 p-4 bg-red-50 border border-red-200 text-red-900 text-sm flex items-start gap-3"
              >
                <AlertCircle size={18} className="shrink-0 mt-0.5" />
                <span>{submitError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-[#092B40] mb-1.5">
                  Nome *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-[#092B40]/15 text-sm focus:border-[#246783] focus:outline-none"
                />
                {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#092B40] mb-1.5">
                    E-mail *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-[#092B40]/15 text-sm focus:border-[#246783] focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="contact-wa" className="block text-xs font-medium text-[#092B40] mb-1.5">
                    WhatsApp (opcional)
                  </label>
                  <input
                    id="contact-wa"
                    type="tel"
                    value={form.whatsapp}
                    onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                    placeholder="(11) 99999-9999"
                    className="w-full px-4 py-3 bg-white border border-[#092B40]/15 text-sm focus:border-[#246783] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-msg" className="block text-xs font-medium text-[#092B40] mb-1.5">
                  Mensagem *
                </label>
                <textarea
                  id="contact-msg"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-[#092B40]/15 text-sm focus:border-[#246783] focus:outline-none resize-y"
                />
                {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="px-8 py-3.5 rounded-full bg-[#092B40] text-white text-sm font-semibold hover:bg-[#124B68] transition-colors disabled:opacity-60"
              >
                {submitting ? 'Enviando...' : 'Enviar mensagem'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
