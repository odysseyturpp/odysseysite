import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { PARK_GALLERY_PHOTOS } from '../data/parksExperienceData';

export const ParksPhotoGallery: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const activePhoto = selectedIdx !== null ? PARK_GALLERY_PHOTOS[selectedIdx] : null;

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight') {
        setSelectedIdx((i) => (i === null ? 0 : (i + 1) % PARK_GALLERY_PHOTOS.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIdx((i) =>
          i === null ? 0 : (i - 1 + PARK_GALLERY_PHOTOS.length) % PARK_GALLERY_PHOTOS.length,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIdx]);

  return (
    <section id="galeria-parques" className="relative py-20 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">
              Galeria visual
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.1]">
              Cenas que fazem a viagem começar antes do embarque.
            </h2>
          </div>
          <p className="text-sm text-[#DCE8ED]/75">
            Clique em qualquer foto para ampliar em tela cheia.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 auto-rows-[240px] sm:auto-rows-[260px]">
          {PARK_GALLERY_PHOTOS.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
              onClick={() => setSelectedIdx(idx)}
              aria-label={`Ampliar foto: ${photo.title}`}
              className={`group relative overflow-hidden rounded-[24px] border border-white/12 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A69] ${
                photo.span === 'wide' ? 'sm:col-span-2' : ''
              }`}
            >
              <img
                src={photo.src}
                alt={`${photo.title} — ${photo.location}`}
                loading="eager"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#04141F]/95 via-[#04141F]/35 to-transparent"
              />
              <span
                aria-hidden="true"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/35 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Expand size={14} />
              </span>
              <div className="absolute bottom-0 inset-x-0 p-5 space-y-1">
                <p className="text-[11px] font-medium tracking-[0.12em] text-[#B99A69]">
                  {photo.location}
                </p>
                <h3 className="font-display text-xl text-white leading-tight">
                  {photo.title}
                </h3>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activePhoto && selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#030E17]/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedIdx(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-3xl overflow-hidden bg-[#092B40] border border-white/15 shadow-2xl"
            >
              <div className="relative aspect-[16/10] bg-[#061B29]">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedIdx(null)}
                  aria-label="Fechar imagem"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md text-white flex items-center justify-center hover:bg-white hover:text-[#092B40] transition-colors"
                >
                  <X size={18} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIdx(
                      (selectedIdx - 1 + PARK_GALLERY_PHOTOS.length) % PARK_GALLERY_PHOTOS.length,
                    )
                  }
                  aria-label="Foto anterior"
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/45 backdrop-blur-md text-white flex items-center justify-center hover:bg-white hover:text-[#092B40] transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIdx((selectedIdx + 1) % PARK_GALLERY_PHOTOS.length)
                  }
                  aria-label="Próxima foto"
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/45 backdrop-blur-md text-white flex items-center justify-center hover:bg-white hover:text-[#092B40] transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
              <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-medium tracking-[0.12em] text-[#B99A69]">
                    {activePhoto.location} · {selectedIdx + 1} / {PARK_GALLERY_PHOTOS.length}
                  </p>
                  <h3 className="font-display text-2xl text-white">
                    {activePhoto.title}
                  </h3>
                  <p className="text-sm text-[#DCE8ED]/85 max-w-2xl">
                    {activePhoto.note}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
