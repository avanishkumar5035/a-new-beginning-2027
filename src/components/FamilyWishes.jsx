import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import SectionHeader from './SectionHeader';
import { FAMILY_WISHES } from '../config/siteConfig';
import { soundEngine } from '../utils/audio';

export default function FamilyWishes({ visitorName }) {
  const [selectedWish, setSelectedWish] = useState(null);
  const displayName = visitorName || 'Dost';

  const openCard = (wish) => {
    setSelectedWish(wish);
    soundEngine.playCatch(true);
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.65 },
      colors: ['#fde047', '#f472b6', '#c084fc'],
    });
  };

  return (
    <section id="wishes" className="relative z-10 px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          badge="Har Rishte Ke Naam"
          title="Special Wishes for Family"
          subtitle="Apna card tap karo aur padho emotional + funny Hinglish New Year blessing 💝"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {FAMILY_WISHES.map((wish, idx) => (
            <motion.button
              key={wish.id}
              type="button"
              onClick={() => openCard(wish)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.06, duration: 0.5 }}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`group relative cursor-pointer overflow-hidden rounded-3xl border ${wish.border} bg-gradient-to-br ${wish.accent} p-6 text-left backdrop-blur-xl transition-shadow hover:shadow-[0_20px_50px_rgba(0,0,0,0.45)]`}
            >
              <div className="absolute -top-8 -right-8 h-24 w-24 rounded-full bg-white/10 blur-2xl transition-transform duration-500 group-hover:scale-150" />
              <div className="text-4xl">{wish.emoji}</div>
              <h3 className="mt-4 font-serif-luxury text-2xl font-bold text-white">
                {wish.title}
              </h3>
              <p className={`mt-1 text-xs font-medium ${wish.badgeColor}`}>
                {wish.subtitle}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-200 transition group-hover:translate-x-1">
                <Sparkles className="h-3.5 w-3.5" />
                Open Blessing →
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Modal for Selected Blessing Card */}
      <AnimatePresence>
        {selectedWish && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedWish(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#050816]/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 24, rotateX: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 18 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-lg overflow-hidden rounded-3xl border ${selectedWish.border} bg-[#0e102b] p-7 shadow-[0_30px_90px_rgba(0,0,0,0.75)] sm:p-9`}
            >
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${selectedWish.accent} opacity-60`}
              />
              <button
                type="button"
                onClick={() => setSelectedWish(null)}
                aria-label="Close blessing card"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative z-10">
                <span className="text-5xl">{selectedWish.emoji}</span>
                <h3 className="mt-3 font-display text-2xl font-bold text-gold-glow sm:text-3xl">
                  For {selectedWish.title}
                </h3>
                <p className={`mt-1 text-xs font-semibold tracking-wider uppercase ${selectedWish.badgeColor}`}>
                  {selectedWish.subtitle}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-slate-100 sm:text-base">
                  {selectedWish.message.replaceAll('{name}', displayName)}
                </p>

                <div className="mt-5 rounded-2xl border border-amber-300/25 bg-black/25 px-4 py-3 text-xs italic text-amber-200 sm:text-sm">
                  {selectedWish.bonusLine}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedWish(null)}
                  className="btn-gold mt-6 w-full cursor-pointer rounded-2xl py-3 text-sm font-bold"
                >
                  Aww, Love It! ❤️
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
