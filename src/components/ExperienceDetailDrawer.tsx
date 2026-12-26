import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  Backpack,
  Calendar,
  Clock,
  MapPin,
  MessageCircle,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { ExperienceGuideItem } from '../data/experienceGuideData';
import { buildWhatsappUrl } from '../utils/whatsapp';

interface ExperienceDetailDrawerProps {
  item: ExperienceGuideItem | null;
  onClose: () => void;
  whatsappNumber?: string;
}

export const ExperienceDetailDrawer: React.FC<ExperienceDetailDrawerProps> = ({
  item,
  onClose,
  whatsappNumber,
}) => {
  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  const waUrl = item
    ? buildWhatsappUrl(
        whatsappNumber,
        `Olá! Vi o guia "${item.title}" na página de Experiências da Odyssey Tur e gostaria de montar um roteiro sob medida.`,
      )
    : '';

  return (
    <AnimatePresence>
      {item && (
        <div
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="exp-drawer-title"
        >
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            aria-label="Fechar guia da experiência"
            onClick={onClose}
            className="absolute inset-0 bg-[#14201A]/70 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-3xl max-h-[92vh] sm:max-h-[88vh] overflow-y-auto bg-[#F7F4EE] text-[#1C2621] rounded-t-3xl sm:rounded-3xl shadow-2xl border border-[#DBD3C4]"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#F7F4EE]/95 text-[#1C2621] border border-[#DBD3C4] flex items-center justify-center hover:bg-white transition-colors shadow-sm"
            >
              <X size={18} />
            </button>

            {/* Hero photograph */}
            <div className="relative aspect-[16/9] w-full bg-[#263830] overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#14201A]/85 via-[#14201A]/25 to-transparent"
              />
              <div className="absolute bottom-5 left-6 right-6 sm:left-8 sm:right-8 space-y-1.5 text-white">
                <p className="text-xs tracking-[0.14em] text-[#E9D1A8] tabular-nums">
                  {item.index}. {item.categoryLabel} · {item.intensityLabel}
                </p>
                <h2
                  id="exp-drawer-title"
                  className="font-display text-2xl sm:text-4xl leading-tight"
                >
                  {item.title}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              {/* Key editorial specs strip */}
              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-6 border-b border-[#DBD3C4]">
                <div>
                  <dt className="text-[11px] font-semibold text-[#5B6860] flex items-center gap-1.5">
                    <Calendar size={12} className="text-[#1D4D3D]" />
                    Melhor época
                  </dt>
                  <dd className="text-sm font-medium text-[#1C2621] mt-1">
                    {item.bestSeason}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold text-[#5B6860] flex items-center gap-1.5">
                    <Clock size={12} className="text-[#1D4D3D]" />
                    Duração média
                  </dt>
                  <dd className="text-sm font-medium text-[#1C2621] mt-1 tabular-nums">
                    {item.duration}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold text-[#5B6860] flex items-center gap-1.5">
                    <Users size={12} className="text-[#1D4D3D]" />
                    Idade indicada
                  </dt>
                  <dd className="text-sm font-medium text-[#1C2621] mt-1">
                    {item.minAge}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold text-[#5B6860]">
                    Nível de emoção
                  </dt>
                  <dd className="flex items-center gap-1.5 mt-1.5">
                    <span className="inline-flex gap-1" aria-hidden="true">
                      {[1, 2, 3, 4, 5].map((dot) => (
                        <span
                          key={dot}
                          className={`w-2 h-2 rounded-full ${
                            dot <= item.intensity ? 'bg-[#1D4D3D]' : 'bg-[#D6CFC0]'
                          }`}
                        />
                      ))}
                    </span>
                    <span className="text-xs font-medium text-[#1C2621]">
                      {item.intensityLabel}
                    </span>
                  </dd>
                </div>
              </dl>

              {/* Editorial prose */}
              <div className="space-y-2.5">
                <p className="text-base text-[#1C2621] leading-relaxed">
                  {item.description}
                </p>
                <p className="text-sm text-[#4F5D55] leading-relaxed">
                  <strong className="font-semibold text-[#1D4D3D]">Em família: </strong>
                  {item.familyNote}
                </p>
              </div>

              {/* Where to do it */}
              <div className="space-y-3">
                <h3 className="font-display text-2xl text-[#1C2621]">
                  Onde viver essa experiência
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {item.spots.map((spot) => (
                    <div
                      key={`${item.id}-${spot.place}`}
                      className="rounded-2xl bg-white border border-[#E2DACB] p-4 flex flex-col justify-between gap-2"
                    >
                      <div className="space-y-1">
                        <p className="text-xs text-[#5B6860] flex items-center gap-1">
                          <MapPin size={12} className="text-[#A86F24]" />
                          {spot.country}
                        </p>
                        <p className="font-semibold text-[#1C2621] text-sm">
                          {spot.place}
                        </p>
                        <p className="text-xs text-[#4F5D55] leading-relaxed">
                          {spot.note}
                        </p>
                      </div>
                      {spot.slug && (
                        <Link
                          to={`/destinos/${spot.slug}`}
                          onClick={onClose}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4D3D] hover:underline pt-1"
                        >
                          Ver guia do destino
                          <ArrowRight size={12} />
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Packing & Mandatory safety rules */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-[#1D4D3D] flex items-center gap-2">
                    <Backpack size={16} />
                    O que levar na mochila
                  </h3>
                  <ul className="space-y-2 text-sm text-[#2A3630] leading-relaxed">
                    {item.whatToBring.map((entry) => (
                      <li key={entry} className="pb-2 border-b border-[#E3DCCE] last:border-b-0">
                        {entry}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-[#9D3C2B] flex items-center gap-2">
                    <AlertTriangle size={16} />
                    Regras obrigatórias de segurança
                  </h3>
                  <ul className="space-y-2 text-sm text-[#2A3630] leading-relaxed">
                    {item.safetyRules.map((rule) => (
                      <li key={rule} className="pb-2 border-b border-[#E3DCCE] last:border-b-0">
                        {rule}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Golden tip */}
              <div className="rounded-2xl bg-[#EFEAE0] border border-[#DBD3C4] p-5 flex items-start gap-3">
                <Sparkles size={18} className="text-[#A86F24] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#8A5A1B]">
                    Dica de curadoria Odyssey Tur
                  </p>
                  <p className="text-sm text-[#1C2621] leading-relaxed">
                    {item.insiderTip}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#DBD3C4]">
                <Link
                  to={`/planeje-sua-viagem?experiencia=${encodeURIComponent(item.title)}`}
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1D4D3D] text-white text-sm font-semibold hover:bg-[#14372B] transition-colors whitespace-nowrap"
                >
                  Planejar essa experiência
                  <ArrowRight size={15} />
                </Link>
                {waUrl && (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#1D4D3D]/30 text-[#1D4D3D] text-sm font-semibold hover:bg-white transition-colors whitespace-nowrap"
                  >
                    <MessageCircle size={15} />
                    Tirar dúvidas no WhatsApp
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
