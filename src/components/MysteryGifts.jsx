import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RotateCcw, Sparkles } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { MYSTERY_GIFTS, SITE_CONFIG } from '../config/siteConfig';
import { soundEngine } from '../utils/audio';

export default function MysteryGifts({ visitorName }) {
  const [openedId, setOpenedId] = useState(null);
  const [peekedIds, setPeekedIds] = useState([]);
  const displayName = visitorName || 'Pyare Dost';

  const openGift = (id) => {
    soundEngine.playCelebration();
    if (!openedId) {
      setOpenedId(id);
    }
    if (!peekedIds.includes(id)) {
      setPeekedIds((prev) => [...prev, id]);
    }
    confetti({
      particleCount: 110,
      spread: 85,
      origin: { y: 0.6 },
      colors: ['#fde047', '#f59e0b', '#ec4899', '#a855f7'],
    });
  };

  const resetGifts = () => {
    setOpenedId(null);
    setPeekedIds([]);
  };

  const activeGift = MYSTERY_GIFTS.find((g) => g.id === openedId);

  return (
    <section id="gifts" className="relative z-10 px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          badge="Pick Your Surprise"
          title="Surprise Gift Box 🎁"
          subtitle="Teeno mein se apna lucky mystery box choose karo — dekhte hain kismat mein kya likha hai! ✨"
        />

        {/* 3 Animated Mystery Boxes */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {MYSTERY_GIFTS.map((gift) => {
            const isSelected = openedId === gift.id;
            const isOpened = peekedIds.includes(gift.id);
            return (
              <motion.button
                key={gift.id}
                type="button"
                onClick={() => openGift(gift.id)}
                whileHover={{ y: -8, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`group relative flex cursor-pointer flex-col items-center overflow-hidden rounded-3xl border p-7 transition ${
                  isSelected
                    ? 'border-amber-300 bg-gradient-to-br from-amber-500/20 via-purple-900/60 to-pink-600/20 shadow-[0_0_45px_rgba(251,191,36,0.35)]'
                    : 'glass-card hover:border-amber-300/45'
                }`}
              >
                {/* Gift Box Graphic */}
                <motion.div
                  animate={
                    isSelected
                      ? { rotate: [0, -6, 6, 0], scale: [1, 1.08, 1] }
                      : { y: [0, -6, 0] }
                  }
                  transition={{
                    duration: isSelected ? 0.6 : 2.8 + gift.id * 0.3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="relative my-3 flex h-28 w-28 flex-col items-center justify-end"
                >
                  {/* Lid */}
                  <motion.div
                    animate={isOpened ? { y: -26, rotate: 18, opacity: 0.35 } : { y: 0, rotate: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                    className={`relative z-10 h-8 w-28 rounded-lg bg-gradient-to-r ${gift.ribbonColor} shadow-lg`}
                  >
                    <div className="absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 bg-white/40" />
                  </motion.div>
                  {/* Body */}
                  <div
                    className={`relative -mt-1 flex h-20 w-24 items-center justify-center rounded-b-xl border border-white/20 bg-gradient-to-br ${gift.boxColor} shadow-xl`}
                  >
                    <div className={`absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 bg-gradient-to-b ${gift.ribbonColor}`} />
                    <span className="relative z-10 text-3xl">
                      {isOpened ? gift.emoji : '❓'}
                    </span>
                  </div>
                </motion.div>

                <span className="mt-2 font-display text-lg font-bold text-amber-200">
                  {gift.boxLabel}
                </span>
                <span className="mt-1 text-xs text-slate-300">
                  {isOpened ? 'Opened! Tap to view' : 'Tap to unwrap ✨'}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Gift Reveal Panel */}
        <AnimatePresence mode="wait">
          {activeGift && (
            <motion.div
              key={activeGift.id}
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12 }}
              className="glass-card-strong mt-8 rounded-3xl p-6 text-center sm:p-9"
            >
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-400/15 px-4 py-1 text-xs font-semibold tracking-wider text-amber-200 uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                {activeGift.boxLabel} Unlocked!
              </div>
              <div className="my-2 text-5xl">{activeGift.emoji}</div>
              <h3 className="font-display text-2xl font-bold text-gold-glow sm:text-3xl">
                {activeGift.title}
              </h3>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                {activeGift.message.replaceAll('{name}', displayName)}
              </p>

              {/* Hilarious Virtual ₹1 Crore Cheque */}
              {activeGift.isCheque && (
                <motion.div
                  initial={{ opacity: 0, rotate: -1, scale: 0.92 }}
                  animate={{ opacity: 1, rotate: -1, scale: 1 }}
                  className="relative mx-auto mt-6 max-w-xl overflow-hidden rounded-2xl border-4 border-amber-600/80 bg-gradient-to-br from-[#fffdf2] via-[#fef3c7] to-[#fde68a] p-5 text-left text-[#2d1f16] shadow-[0_25px_60px_rgba(0,0,0,0.6)] sm:p-6"
                >
                  {/* Diagonal Dream Stamp */}
                  <div className="pointer-events-none absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-xl border-4 border-red-600/80 bg-red-50/75 px-4 py-1.5 text-center text-sm font-extrabold tracking-widest text-red-700 uppercase shadow-sm sm:text-lg">
                    ONLY VALID IN DREAMS 😂
                  </div>

                  <div className="flex items-start justify-between border-b border-amber-700/30 pb-2">
                    <div>
                      <p className="font-display text-sm font-extrabold tracking-wider text-amber-900 sm:text-base">
                        BANK OF SAPNA &amp; KHAYALI PULAO
                      </p>
                      <p className="text-[10px] font-semibold text-amber-800/75 uppercase">
                        New Year 2027 Royal Branch • IFSC: DREAM2027
                      </p>
                    </div>
                    <div className="text-right text-xs font-bold text-amber-900">
                      Date: 01/01/2027
                    </div>
                  </div>

                  <div className="mt-4 space-y-2.5 text-xs sm:text-sm">
                    <div className="flex items-baseline gap-2 border-b border-dashed border-amber-800/40 pb-1">
                      <span className="font-semibold text-amber-900">Pay:</span>
                      <span className="font-hand text-xl font-bold text-[#1e1b4b] sm:text-2xl">
                        {displayName}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-dashed border-amber-800/40 pb-1">
                      <span>
                        <strong className="text-amber-900">Rupees:</strong> One Crore Only
                      </span>
                      <span className="rounded-md border-2 border-amber-800/60 bg-white/60 px-3 py-0.5 font-mono text-sm font-extrabold text-amber-950 sm:text-base">
                        ₹ 1,00,00,000/-
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex items-end justify-between text-[11px] text-amber-900/80">
                    <span className="font-mono">002027 • 010127 • DREAM</span>
                    <div className="text-center">
                      <div className="font-hand text-lg font-bold text-indigo-900">
                        {SITE_CONFIG.creatorName}
                      </div>
                      <div className="border-t border-amber-900/40 pt-0.5 font-semibold uppercase">
                        Authorized Signatory
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <span className="text-xs text-purple-200/80">
                  Doosre boxes bhi dekhne hain? Upar kisi aur box par tap karo!
                </span>
                <button
                  type="button"
                  onClick={resetGifts}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-amber-200 transition hover:bg-white/10"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Wrap All Again
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
