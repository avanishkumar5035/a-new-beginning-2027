import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RotateCcw, Sparkles } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { MYSTERY_GIFTS, SITE_CONFIG } from '../config/siteConfig';
import { soundEngine } from '../utils/audio';

const BOX_STYLES = [
  { ribbon: 'from-[#E8C59E] to-[#B07D4B]', body: 'from-[#14213D] to-[#1D3058]' },
  { ribbon: 'from-[#D4A373] to-[#9E6B3B]', body: 'from-[#1B2B4E] to-[#0F1A30]' },
  { ribbon: 'from-[#F1D3B3] to-[#D4A373]', body: 'from-[#213358] to-[#14213D]' },
];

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
      colors: ['#D4A373', '#14213D', '#E8C59E', '#5C677D'],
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
          {MYSTERY_GIFTS.map((gift, i) => {
            const isSelected = openedId === gift.id;
            const isOpened = peekedIds.includes(gift.id);
            const style = BOX_STYLES[i % BOX_STYLES.length];
            return (
              <motion.button
                key={gift.id}
                type="button"
                onClick={() => openGift(gift.id)}
                whileHover={{ y: -8, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`group relative flex cursor-pointer flex-col items-center overflow-hidden rounded-3xl border-2 p-7 transition ${
                  isSelected
                    ? 'border-[#14213D] bg-white shadow-[0_22px_50px_rgba(20,33,61,0.18)] ring-2 ring-[#D4A373]/70'
                    : 'glass-card hover:border-[#D4A373]'
                }`}
              >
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
                  <motion.div
                    animate={isOpened ? { y: -26, rotate: 18, opacity: 0.35 } : { y: 0, rotate: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                    className={`relative z-10 h-8 w-28 rounded-lg bg-gradient-to-r ${style.ribbon} shadow-md`}
                  >
                    <div className="absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 bg-white/35" />
                  </motion.div>
                  <div
                    className={`relative -mt-1 flex h-20 w-24 items-center justify-center rounded-b-xl border border-[#D4A373]/50 bg-gradient-to-br ${style.body} shadow-lg`}
                  >
                    <div className={`absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 bg-gradient-to-b ${style.ribbon}`} />
                    <span className="relative z-10 text-3xl text-[#F7F5F0]">
                      {isOpened ? gift.emoji : '❓'}
                    </span>
                  </div>
                </motion.div>

                <span className="mt-2 font-display text-lg font-bold text-[#212529]">
                  {gift.boxLabel}
                </span>
                <span className="mt-1 text-xs font-medium text-[#5C677D]">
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
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#D4A373] bg-[#D4A373]/18 px-4 py-1 text-xs font-bold tracking-wider text-[#14213D] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#B07D4B]" />
                {activeGift.boxLabel} Unlocked!
              </div>
              <div className="my-2 text-5xl">{activeGift.emoji}</div>
              <h3 className="font-display text-2xl font-bold text-[#212529] sm:text-3xl">
                {activeGift.title}
              </h3>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#5C677D] sm:text-base">
                {activeGift.message.replaceAll('{name}', displayName)}
              </p>

              {/* Hilarious Virtual ₹1 Crore Cheque */}
              {activeGift.isCheque && (
                <motion.div
                  initial={{ opacity: 0, rotate: -1, scale: 0.92 }}
                  animate={{ opacity: 1, rotate: -1, scale: 1 }}
                  className="relative mx-auto mt-6 max-w-xl overflow-hidden rounded-2xl border-4 border-[#14213D] bg-gradient-to-br from-white via-[#F7F5F0] to-[#F3E5D0] p-5 text-left text-[#212529] shadow-[0_20px_50px_rgba(20,33,61,0.2)] ring-2 ring-[#D4A373] ring-inset sm:p-6"
                >
                  <div className="pointer-events-none absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-xl border-4 border-red-600/80 bg-white/85 px-4 py-1.5 text-center text-sm font-extrabold tracking-widest text-red-700 uppercase shadow-sm sm:text-lg">
                    ONLY VALID IN DREAMS 😂
                  </div>

                  <div className="flex items-start justify-between border-b border-[#D4A373] pb-2">
                    <div>
                      <p className="font-display text-sm font-extrabold tracking-wider text-[#14213D] sm:text-base">
                        BANK OF SAPNA &amp; KHAYALI PULAO
                      </p>
                      <p className="text-[10px] font-semibold text-[#5C677D] uppercase">
                        New Year 2027 Royal Branch • IFSC: DREAM2027
                      </p>
                    </div>
                    <div className="text-right text-xs font-bold text-[#14213D]">
                      Date: 01/01/2027
                    </div>
                  </div>

                  <div className="mt-4 space-y-2.5 text-xs sm:text-sm">
                    <div className="flex items-baseline gap-2 border-b border-dashed border-[#D4A373] pb-1">
                      <span className="font-bold text-[#14213D]">Pay:</span>
                      <span className="font-hand text-2xl font-bold text-[#14213D]">
                        {displayName}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-dashed border-[#D4A373] pb-1">
                      <span>
                        <strong className="text-[#14213D]">Rupees:</strong> One Crore Only
                      </span>
                      <span className="rounded-md border-2 border-[#14213D] bg-white px-3 py-0.5 font-mono text-sm font-extrabold text-[#14213D] sm:text-base">
                        ₹ 1,00,00,000/-
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex items-end justify-between text-[11px] text-[#5C677D]">
                    <span className="font-mono">002027 • 010127 • DREAM</span>
                    <div className="text-center">
                      <div className="font-hand text-lg font-bold text-[#14213D]">
                        {SITE_CONFIG.creatorName}
                      </div>
                      <div className="border-t border-[#14213D]/40 pt-0.5 font-semibold uppercase">
                        Authorized Signatory
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <span className="text-xs text-[#5C677D]">
                  Doosre boxes bhi dekhne hain? Upar kisi aur box par tap karo!
                </span>
                <button
                  type="button"
                  onClick={resetGifts}
                  className="btn-navy inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-[#D4A373]" />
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
