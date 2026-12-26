import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Quote, Star, X } from 'lucide-react';
import { ReviewItem } from '../types/odyssey';
import { submitPublicReview } from '../services/firestoreService';

interface TravelerReviewsProps {
  reviews: ReviewItem[];
  variant?: 'light' | 'dark';
}

export const TravelerReviews: React.FC<TravelerReviewsProps> = ({
  reviews,
  variant = 'light',
}) => {
  const isDark = variant === 'dark';
  const [modalOpen, setModalOpen] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [city, setCity] = useState('');
  const [tripLabel, setTripLabel] = useState('');
  const [tripDate, setTripDate] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const visibleReviews = reviews.filter((r) => r.published);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (authorName.trim().length < 2) {
      setErrorMsg('Informe seu nome (mínimo 2 caracteres).');
      return;
    }
    if (tripLabel.trim().length < 2) {
      setErrorMsg('Informe qual foi o destino ou tipo de viagem.');
      return;
    }
    if (comment.trim().length < 15) {
      setErrorMsg('Escreva um pouco mais sobre como foi sua experiência (mínimo 15 caracteres).');
      return;
    }

    setSubmitting(true);
    try {
      await submitPublicReview({
        authorName,
        city,
        tripLabel,
        tripDate,
        comment,
        rating,
      });
      setSubmitted(true);
      setAuthorName('');
      setCity('');
      setTripLabel('');
      setTripDate('');
      setRating(5);
      setComment('');
    } catch {
      setErrorMsg('Não foi possível enviar seu relato agora. Tente novamente em instantes.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="depoimentos"
      className={`py-20 lg:py-28 border-t ${
        isDark
          ? 'bg-gradient-to-b from-[#0A2D42]/45 via-[#072030]/65 to-transparent border-white/10 text-white'
          : 'bg-[#F5F7F8] border-[#092B40]/8'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">
              Histórias reais de planejamento
            </p>
            <h2
              className={`font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.12] ${
                isDark ? 'text-white' : 'text-[#092B40]'
              }`}
            >
              Quem embarcou com a Odyssey Tur.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setErrorMsg('');
              setModalOpen(true);
            }}
            className={`inline-flex items-center justify-center px-6 py-3.5 rounded-full text-sm font-semibold transition-colors w-full sm:w-fit shrink-0 ${
              isDark
                ? 'bg-white/10 text-white border border-white/25 hover:bg-[#B99A69] hover:text-[#092B40] hover:border-[#B99A69]'
                : 'bg-[#092B40] text-white hover:bg-[#124B68]'
            }`}
          >
            Compartilhar minha viagem
          </button>
        </div>

        {visibleReviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {visibleReviews.map((review) => (
              <article
                key={review.id}
                className={`rounded-3xl p-6 sm:p-8 lg:p-10 border flex flex-col justify-between gap-6 hover:-translate-y-1 transition-transform duration-300 ${
                  isDark
                    ? 'bg-white/[0.045] border-white/12 backdrop-blur-md'
                    : 'bg-white border-[#092B40]/8'
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className="flex items-center gap-1 text-[#B99A69]"
                      aria-label={`Avaliação ${review.rating} de 5 estrelas`}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={15}
                          fill={i < review.rating ? 'currentColor' : 'none'}
                          className={
                            i < review.rating
                              ? 'text-[#B99A69]'
                              : isDark
                              ? 'text-white/20'
                              : 'text-[#092B40]/20'
                          }
                        />
                      ))}
                    </div>
                    <Quote
                      size={20}
                      className={isDark ? 'text-white/18' : 'text-[#DCE8ED]'}
                      aria-hidden="true"
                    />
                  </div>

                  <p className={`text-sm font-medium ${isDark ? 'text-[#B99A69]' : 'text-[#124B68]'}`}>
                    {review.tripLabel}
                    {review.tripDate ? ` · ${review.tripDate}` : ''}
                  </p>

                  <blockquote
                    className={`text-base leading-relaxed ${
                      isDark ? 'text-[#DCE8ED]/92' : 'text-[#17232B]/90'
                    }`}
                  >
                    “{review.comment}”
                  </blockquote>
                </div>

                <footer
                  className={`pt-5 border-t flex items-baseline justify-between gap-4 ${
                    isDark ? 'border-white/12' : 'border-[#092B40]/10'
                  }`}
                >
                  <div>
                    <p
                      className={`font-display text-xl leading-tight ${
                        isDark ? 'text-white' : 'text-[#092B40]'
                      }`}
                    >
                      {review.authorName}
                    </p>
                    {review.city && (
                      <p className={`text-xs mt-0.5 ${isDark ? 'text-[#DCE8ED]/60' : 'text-[#788993]'}`}>
                        {review.city}
                      </p>
                    )}
                  </div>
                </footer>
              </article>
            ))}
          </div>
        ) : (
          <div
            className={`rounded-3xl p-10 text-center border space-y-3 ${
              isDark
                ? 'bg-white/[0.045] border-white/12'
                : 'bg-white border-[#092B40]/10'
            }`}
          >
            <p className={`text-sm ${isDark ? 'text-[#DCE8ED]/75' : 'text-[#788993]'}`}>
              Ainda não há relatos publicados. Seja o primeiro viajante a compartilhar sua experiência com a Odyssey Tur.
            </p>
          </div>
        )}
      </div>

      {/* Submit Review Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#092B40]/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="bg-white rounded-3xl max-w-lg w-full max-h-[90svh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-[#092B40] text-white px-6 py-5 flex items-center justify-between">
                <div>
                  <h3 className="font-display text-2xl leading-tight">
                    Compartilhe sua viagem
                  </h3>
                  <p className="text-xs text-[#DCE8ED]/80 mt-0.5">
                    Seu relato será enviado para aprovação da equipe antes da publicação.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Fechar formulário de relato"
                  className="p-2 rounded-full text-white/75 hover:bg-white/10 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6">
                {submitted ? (
                  <div className="py-6 text-center space-y-4">
                    <CheckCircle2 size={40} className="mx-auto text-[#124B68]" />
                    <h4 className="font-display text-2xl text-[#092B40]">
                      Obrigado por compartilhar!
                    </h4>
                    <p className="text-sm text-[#788993] leading-relaxed">
                      Recebemos seu comentário com sucesso. Assim que a equipe
                      Odyssey Tur revisar, ele aparecerá nesta página.
                    </p>
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="px-6 py-3 rounded-full bg-[#092B40] text-white text-sm font-semibold hover:bg-[#124B68]"
                    >
                      Voltar ao site
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {errorMsg && (
                      <div className="p-3 rounded-2xl bg-red-50 border border-red-200 text-red-900 text-xs flex items-center gap-2">
                        <AlertCircle size={15} className="shrink-0" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="rev-name" className="block text-xs font-medium text-[#092B40] mb-1">
                          Seu nome *
                        </label>
                        <input
                          id="rev-name"
                          type="text"
                          value={authorName}
                          onChange={(e) => setAuthorName(e.target.value)}
                          placeholder="Ex.: Ana Paula Silva"
                          className="w-full px-4 py-2.5 rounded-full bg-[#F5F7F8] border border-[#092B40]/12 text-sm focus:border-[#246783] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="rev-city" className="block text-xs font-medium text-[#092B40] mb-1">
                          Cidade / Estado
                        </label>
                        <input
                          id="rev-city"
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="Ex.: Campinas, SP"
                          className="w-full px-4 py-2.5 rounded-full bg-[#F5F7F8] border border-[#092B40]/12 text-sm focus:border-[#246783] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="rev-trip" className="block text-xs font-medium text-[#092B40] mb-1">
                          Destino / Roteiro *
                        </label>
                        <input
                          id="rev-trip"
                          type="text"
                          value={tripLabel}
                          onChange={(e) => setTripLabel(e.target.value)}
                          placeholder="Ex.: Gramado em família"
                          className="w-full px-4 py-2.5 rounded-full bg-[#F5F7F8] border border-[#092B40]/12 text-sm focus:border-[#246783] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="rev-date" className="block text-xs font-medium text-[#092B40] mb-1">
                          Mês da viagem
                        </label>
                        <input
                          id="rev-date"
                          type="text"
                          value={tripDate}
                          onChange={(e) => setTripDate(e.target.value)}
                          placeholder="Ex.: Julho"
                          className="w-full px-4 py-2.5 rounded-full bg-[#F5F7F8] border border-[#092B40]/12 text-sm focus:border-[#246783] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs font-medium text-[#092B40] mb-1.5">
                        Sua nota
                      </span>
                      <div className="flex items-center gap-1.5">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <button
                            key={n}
                            type="button"
                            onClick={() => setRating(n)}
                            aria-label={`${n} estrela(s)`}
                            className="p-1.5 rounded-full hover:bg-[#F5F7F8]"
                          >
                            <Star
                              size={20}
                              fill={n <= rating ? 'currentColor' : 'none'}
                              className={n <= rating ? 'text-[#B99A69]' : 'text-[#092B40]/20'}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="rev-comment" className="block text-xs font-medium text-[#092B40] mb-1">
                        O que mais fez diferença na sua viagem? *
                      </label>
                      <textarea
                        id="rev-comment"
                        rows={4}
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Conte um detalhe real do seu roteiro, atendimento, parque, hospedagem ou excursão..."
                        className="w-full px-4 py-3 rounded-2xl bg-[#F5F7F8] border border-[#092B40]/12 text-sm focus:border-[#246783] focus:outline-none resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3.5 rounded-full bg-[#092B40] text-white text-sm font-semibold hover:bg-[#124B68] transition-colors disabled:opacity-60"
                    >
                      {submitting ? 'Enviando relato...' : 'Enviar relato para aprovação'}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
