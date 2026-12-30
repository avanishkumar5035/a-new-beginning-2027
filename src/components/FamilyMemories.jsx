import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X, LayoutGrid, Presentation, Play, Pause } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { FAMILY_MEMORIES } from '../config/siteConfig';

export default function FamilyMemories() {
  const [viewMode, setViewMode] = useState('grid');
  const [slideIdx, setSlideIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    if (viewMode !== 'slideshow' || !autoPlay) return;
    const id = setInterval(() => {
      setSlideIdx((i) => (i + 1) % FAMILY_MEMORIES.length);
    }, 3600);
    return () => clearInterval(id);
  }, [viewMode, autoPlay]);

  const nextSlide = () => setSlideIdx((i) => (i + 1) % FAMILY_MEMORIES.length);
  const prevSlide = () =>
    setSlideIdx((i) => (i - 1 + FAMILY_MEMORIES.length) % FAMILY_MEMORIES.length);

  return (
    <section id="memories" className="relative z-10 px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          badge="Golden Moments"
          title="Family Memories"
          subtitle="Kuch yaadein jo humesha dil ke kareeb rehti hain ✨ Photo par click karke fullscreen dekho!"
        />

        {/* Mode Toggle */}
        <div className="mb-8 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold transition ${
              viewMode === 'grid'
                ? 'bg-[#14213D] text-[#F7F5F0] shadow-md'
                : 'border border-[#D4A373]/60 bg-white text-[#14213D] hover:bg-[#D4A373]/15'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5 text-[#D4A373]" />
            Polaroid Wall
          </button>
          <button
            type="button"
            onClick={() => setViewMode('slideshow')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold transition ${
              viewMode === 'slideshow'
                ? 'bg-[#14213D] text-[#F7F5F0] shadow-md'
                : 'border border-[#D4A373]/60 bg-white text-[#14213D] hover:bg-[#D4A373]/15'
            }`}
          >
            <Presentation className="h-3.5 w-3.5 text-[#D4A373]" />
            Slideshow
          </button>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === 'grid' ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
            >
              {FAMILY_MEMORIES.map((mem, idx) => (
                <motion.figure
                  key={mem.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.08 }}
                  whileHover={{ rotate: 0, scale: 1.04, y: -6, zIndex: 20 }}
                  onClick={() => setLightboxIdx(idx)}
                  style={{ rotate: mem.rotation }}
                  className="group relative cursor-pointer rounded-md border border-[#D4A373]/40 bg-white p-3 pb-7 shadow-[0_18px_40px_rgba(20,33,61,0.12)] transition-shadow hover:shadow-[0_24px_55px_rgba(20,33,61,0.2)]"
                >
                  {/* Decorative champagne-gold tape */}
                  <div className="pointer-events-none absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-1 rounded-xs bg-[#D4A373]/55 shadow-sm backdrop-blur-xs" />

                  <div className="relative aspect-square overflow-hidden rounded-xs bg-[#14213D]">
                    <img
                      src={mem.image}
                      alt={mem.caption}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute right-2 bottom-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#14213D]/80 text-[#F7F5F0] opacity-0 transition group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" />
                    </div>
                  </div>
                  <figcaption className="mt-3 text-center">
                    <span className="block font-hand text-xl leading-snug font-bold text-[#212529]">
                      {mem.caption}
                    </span>
                    <span className="mt-1 block text-[11px] font-semibold tracking-wider text-[#B07D4B] uppercase">
                      {mem.date}
                    </span>
                  </figcaption>
                </motion.figure>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="slideshow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-xl"
            >
              <div className="relative rounded-md border border-[#D4A373]/50 bg-white p-4 pb-8 shadow-[0_24px_55px_rgba(20,33,61,0.16)]">
                <div className="relative aspect-square overflow-hidden rounded-xs bg-[#14213D]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={FAMILY_MEMORIES[slideIdx].id}
                      src={FAMILY_MEMORIES[slideIdx].image}
                      alt={FAMILY_MEMORIES[slideIdx].caption}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.45 }}
                      onClick={() => setLightboxIdx(slideIdx)}
                      className="h-full w-full cursor-pointer object-cover"
                    />
                  </AnimatePresence>
                </div>

                <div className="mt-4 text-center">
                  <p className="font-hand text-2xl font-bold text-[#212529]">
                    {FAMILY_MEMORIES[slideIdx].caption}
                  </p>
                  <p className="mt-1 text-xs font-semibold tracking-wider text-[#B07D4B] uppercase">
                    {FAMILY_MEMORIES[slideIdx].date} • {slideIdx + 1} / {FAMILY_MEMORIES.length}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous photo"
                  className="absolute top-[42%] left-2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#14213D]/85 text-[#F7F5F0] transition hover:bg-[#14213D]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next photo"
                  className="absolute top-[42%] right-2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#14213D]/85 text-[#F7F5F0] transition hover:bg-[#14213D]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setAutoPlay((v) => !v)}
                  className="btn-navy inline-flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold"
                >
                  {autoPlay ? <Pause className="h-3.5 w-3.5 text-[#D4A373]" /> : <Play className="h-3.5 w-3.5 text-[#D4A373]" />}
                  {autoPlay ? 'Pause Auto' : 'Resume Auto'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-8 text-center text-[11px] text-[#5C677D]">
          Tip: Add your real family photos inside <code className="font-semibold text-[#14213D]">public/images/</code> and update captions in{' '}
          <code className="font-semibold text-[#14213D]">src/config/siteConfig.js</code>.
        </p>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#14213D]/92 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close fullscreen view"
              className="absolute top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D4A373]/60 bg-[#14213D] text-[#F7F5F0] hover:bg-[#D4A373] hover:text-[#14213D]"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl rounded-lg bg-[#F7F5F0] p-3 pb-6 shadow-2xl"
            >
              <img
                src={FAMILY_MEMORIES[lightboxIdx].image}
                alt={FAMILY_MEMORIES[lightboxIdx].caption}
                className="max-h-[68vh] w-full rounded-sm object-contain"
              />
              <p className="mt-3 text-center font-hand text-2xl font-bold text-[#212529]">
                {FAMILY_MEMORIES[lightboxIdx].caption}
              </p>
            </motion.div>

            <div className="mt-4 flex items-center gap-4" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((i) => (i - 1 + FAMILY_MEMORIES.length) % FAMILY_MEMORIES.length)
                }
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D4A373]/60 bg-[#14213D] text-[#F7F5F0] hover:bg-[#D4A373] hover:text-[#14213D]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <span className="text-xs font-semibold text-[#D4A373]">
                {lightboxIdx + 1} / {FAMILY_MEMORIES.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx((i) => (i + 1) % FAMILY_MEMORIES.length)}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D4A373]/60 bg-[#14213D] text-[#F7F5F0] hover:bg-[#D4A373] hover:text-[#14213D]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
