import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, AlertCircle, ArrowUpRight } from 'lucide-react';
import { useOdyssey } from '../context/OdysseyContext';
import { EXPERIENCE_TYPE_OPTIONS } from '../data/editorialCatalog';
import { submitInquiry } from '../services/firestoreService';
import { TripPlanInput, validateTripPlan, ValidationErrors } from '../utils/validation';
import { buildWhatsappUrl } from '../utils/whatsapp';

export const PlanTripPage: React.FC = () => {
  const { settings } = useOdyssey();
  const [searchParams] = useSearchParams();

  const travelersParam = searchParams.get('viajantes') || '';
  const initialAdults = travelersParam.startsWith('1') ? 1 : travelersParam === 'Grupo' ? 4 : 2;

  const [form, setForm] = useState<TripPlanInput>({
    name: '',
    whatsapp: '',
    email: '',
    destination: searchParams.get('destino') || '',
    origin: '',
    travelPeriod: searchParams.get('periodo') || '',
    adults: initialAdults,
    children: travelersParam.toLowerCase().includes('família') ? 1 : 0,
    experienceType: searchParams.get('experiencia') || 'Viagem personalizada',
    message: '',
  });
  const [errors, setErrors] = useState<ValidationErrors<TripPlanInput>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    const validation = validateTripPlan(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    try {
      await submitInquiry({
        type: 'trip_plan',
        name: form.name,
        whatsapp: form.whatsapp,
        email: form.email,
        destination: form.destination,
        origin: form.origin,
        travelPeriod: form.travelPeriod,
        adults: form.adults,
        children: form.children,
        experienceType: form.experienceType,
        message: form.message,
      });
      setSubmitted(true);
    } catch {
      setSubmitError(
        'Não foi possível salvar sua solicitação agora. Tente novamente ou fale diretamente pelo WhatsApp se disponível.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const waSummaryUrl = buildWhatsappUrl(
    settings.whatsappNumber,
    `Olá! Gostaria de planejar uma viagem para ${form.destination || 'destino a definir'} (${form.adults} adulto(s), ${form.children} criança(s), período: ${form.travelPeriod || 'a definir'}).`,
  );

  return (
    <div className="pt-20 bg-white min-h-screen">
      <section className="bg-[#092B40] text-white py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-5">
          <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">
            Atendimento sob medida
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-[1.08]">
            Planeje sua viagem
          </h1>
          <p className="text-base text-[#DCE8ED] max-w-2xl leading-relaxed">
            Conte os detalhes do destino, período e perfil de quem vai viajar. Sua
            solicitação é enviada diretamente à equipe da Odyssey Tur.
          </p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-8 bg-[#F5F7F8] rounded-3xl p-8 lg:p-12 border border-[#092B40]/10">
            {submitted ? (
              <div role="status" className="space-y-6 py-6">
                <div className="flex items-start gap-3 text-[#092B40]">
                  <CheckCircle2 size={24} className="shrink-0 mt-0.5 text-[#124B68]" />
                  <div className="space-y-2">
                    <h2 className="font-display text-3xl">
                      Solicitação recebida com sucesso.
                    </h2>
                    <p className="text-sm text-[#17232B]/80 leading-relaxed max-w-xl">
                      Seus dados foram registrados na caixa de planejamento da
                      Odyssey Tur. Nossa equipe analisará seu pedido e entrará em
                      contato pelos canais informados.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4 pt-2">
                  {waSummaryUrl && (
                    <a
                      href={waSummaryUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] text-white text-sm font-semibold hover:bg-[#1FB858]"
                    >
                      Agilizar pelo WhatsApp
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: '',
                        whatsapp: '',
                        email: '',
                        destination: '',
                        origin: '',
                        travelPeriod: '',
                        adults: 2,
                        children: 0,
                        experienceType: 'Viagem personalizada',
                        message: '',
                      });
                    }}
                    className="px-6 py-3.5 rounded-full border border-[#092B40]/20 text-sm font-medium text-[#092B40] hover:border-[#092B40]"
                  >
                    Enviar outra solicitação
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {submitError && (
                  <div
                    role="alert"
                    className="p-4 bg-red-50 border border-red-200 text-red-900 text-sm flex items-start gap-3"
                  >
                    <AlertCircle size={18} className="shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label htmlFor="plan-name" className="block text-xs font-medium text-[#092B40] mb-1.5">
                      Nome completo *
                    </label>
                    <input
                      id="plan-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-[#092B40]/15 text-sm focus:border-[#246783] focus:outline-none"
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="plan-wa" className="block text-xs font-medium text-[#092B40] mb-1.5">
                      WhatsApp *
                    </label>
                    <input
                      id="plan-wa"
                      type="tel"
                      placeholder="(11) 99999-9999"
                      value={form.whatsapp}
                      onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-[#092B40]/15 text-sm focus:border-[#246783] focus:outline-none"
                    />
                    {errors.whatsapp && <p className="mt-1 text-xs text-red-700">{errors.whatsapp}</p>}
                  </div>

                  <div>
                    <label htmlFor="plan-email" className="block text-xs font-medium text-[#092B40] mb-1.5">
                      E-mail *
                    </label>
                    <input
                      id="plan-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-[#092B40]/15 text-sm focus:border-[#246783] focus:outline-none"
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="plan-dest" className="block text-xs font-medium text-[#092B40] mb-1.5">
                      Destino desejado *
                    </label>
                    <input
                      id="plan-dest"
                      type="text"
                      placeholder="Ex.: Lisboa, Gramado, Orlando..."
                      value={form.destination}
                      onChange={(e) => setForm({ ...form, destination: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-[#092B40]/15 text-sm focus:border-[#246783] focus:outline-none"
                    />
                    {errors.destination && <p className="mt-1 text-xs text-red-700">{errors.destination}</p>}
                  </div>

                  <div>
                    <label htmlFor="plan-origin" className="block text-xs font-medium text-[#092B40] mb-1.5">
                      Cidade de origem
                    </label>
                    <input
                      id="plan-origin"
                      type="text"
                      placeholder="Ex.: São Paulo, Curitiba..."
                      value={form.origin}
                      onChange={(e) => setForm({ ...form, origin: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-[#092B40]/15 text-sm focus:border-[#246783] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="plan-period" className="block text-xs font-medium text-[#092B40] mb-1.5">
                      Período da viagem
                    </label>
                    <input
                      id="plan-period"
                      type="text"
                      placeholder="Ex.: Julho 2027 · 8 dias"
                      value={form.travelPeriod}
                      onChange={(e) => setForm({ ...form, travelPeriod: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-[#092B40]/15 text-sm focus:border-[#246783] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="plan-exp" className="block text-xs font-medium text-[#092B40] mb-1.5">
                      Tipo de experiência
                    </label>
                    <select
                      id="plan-exp"
                      value={form.experienceType}
                      onChange={(e) => setForm({ ...form, experienceType: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-[#092B40]/15 text-sm focus:border-[#246783] focus:outline-none"
                    >
                      {EXPERIENCE_TYPE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="plan-adults" className="block text-xs font-medium text-[#092B40] mb-1.5">
                      Adultos *
                    </label>
                    <input
                      id="plan-adults"
                      type="number"
                      min={1}
                      max={50}
                      value={form.adults}
                      onChange={(e) =>
                        setForm({ ...form, adults: Math.max(0, Number(e.target.value)) })
                      }
                      className="w-full px-4 py-3 bg-white border border-[#092B40]/15 text-sm tabular-nums focus:border-[#246783] focus:outline-none"
                    />
                    {errors.adults && <p className="mt-1 text-xs text-red-700">{errors.adults}</p>}
                  </div>

                  <div>
                    <label htmlFor="plan-children" className="block text-xs font-medium text-[#092B40] mb-1.5">
                      Crianças
                    </label>
                    <input
                      id="plan-children"
                      type="number"
                      min={0}
                      max={50}
                      value={form.children}
                      onChange={(e) =>
                        setForm({ ...form, children: Math.max(0, Number(e.target.value)) })
                      }
                      className="w-full px-4 py-3 bg-white border border-[#092B40]/15 text-sm tabular-nums focus:border-[#246783] focus:outline-none"
                    />
                    {errors.children && <p className="mt-1 text-xs text-red-700">{errors.children}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="plan-msg" className="block text-xs font-medium text-[#092B40] mb-1.5">
                      Mensagem adicional
                    </label>
                    <textarea
                      id="plan-msg"
                      rows={4}
                      placeholder="Conte preferências de hospedagem, parques, voos ou observações importantes..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-[#092B40]/15 text-sm focus:border-[#246783] focus:outline-none resize-y"
                    />
                    {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-8 py-4 rounded-full bg-[#092B40] text-white text-sm font-semibold hover:bg-[#124B68] transition-colors disabled:opacity-60"
                  >
                    {submitting ? 'Enviando solicitação...' : 'Enviar solicitação de viagem'}
                  </button>
                </div>
              </form>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-8">
            <div className="border-t border-[#092B40]/15 pt-6 space-y-3">
              <p className="text-xs font-medium tracking-[0.12em] text-[#B99A69]">
                O que podemos incluir
              </p>
              <ul className="space-y-2 text-sm text-[#17232B]/80 leading-relaxed">
                <li>Passagens aéreas nacionais e internacionais</li>
                <li>Hotéis e resorts conforme seu perfil</li>
                <li>Cruzeiros e roteiros combinados</li>
                <li>Ingressos para parques temáticos e aquáticos</li>
                <li>Transfers, seguro viagem e chip internacional</li>
              </ul>
            </div>

            {waSummaryUrl && (
              <div className="bg-[#DCE8ED] rounded-3xl p-6 space-y-3">
                <p className="font-display text-xl text-[#092B40]">
                  Prefere conversar diretamente?
                </p>
                <a
                  href={waSummaryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#092B40] border-b border-[#092B40]/40 pb-0.5"
                >
                  Chamar no WhatsApp
                  <ArrowUpRight size={15} />
                </a>
              </div>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
};
