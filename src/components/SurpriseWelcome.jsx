import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles } from 'lucide-react';
import { launchFireworks } from './FireworksCanvas';
import { soundEngine } from '../utils/audio';
import { SITE_CONFIG } from '../config/siteConfig';

export default function SurpriseWelcome({ onOpen }) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);

    soundEngine.startMusic();
    soundEngine.playCelebration();

    launchFireworks('grand', 12);
    const colors = ['#D4A373', '#14213D', '#E8C59E', '#5C677D', '#B07D4B'];
    confetti({ particleCount: 110, spread: 85, origin: { y: 0.56 }, colors });
    setTimeout(() => {
      confetti({ particleCount: 75, angle: 60, spread: 70, origin: { x: 0.1, y: 0.6 }, colors });
      confetti({ particleCount: 75, angle: 120, spread: 70, origin: { x: 0.9, y: 0.6 }, colors });
    }, 300);

    setTimeout(() => {
      onOpen();
    }, 1150);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: 'blur(8px)', transition: { duration: 0.85, ease: 'easeInOut' } }}
      className="fixed inset-0 z-[70] flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#F7F5F0] px-6 text-center"
    >
      {/* Subtle warm ambient halos */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4A373]/22 blur-[110px]" />
        <div className="absolute top-1/4 left-1/4 h-[280px] w-[280px] rounded-full bg-[#14213D]/6 blur-[100px]" />
        <div className="absolute right-1/4 bottom-1/4 h-[260px] w-[260px] rounded-full bg-[#D4A373]/18 blur-[100px]" />
      </div>

      {/* Subtle twinkling gold dots */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className="animate-twinkle absolute rounded-full"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              width: `${(i % 3) + 2}px`,
              height: `${(i % 3) + 2}px`,
              backgroundColor: i % 3 === 0 ? '#14213D' : '#D4A373',
              opacity: 0.4,
              '--tw-dur': `${3 + (i % 4)}s`,
              '--tw-delay': `${(i % 5) * 0.6}s`,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 mb-8"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A373] bg-[#D4A373]/15 px-4 py-1 text-[11px] font-bold tracking-[0.22em] text-[#14213D] uppercase">
          <Sparkles className="h-3.5 w-3.5 text-[#B07D4B]" />
          {SITE_CONFIG.siteName}
        </span>
      </motion.div>

      {/* Interactive 3D Navy & Champagne-Gold Gift Box */}
      <motion.button
        type="button"
        onClick={handleOpen}
        aria-label="Open your New Year 2027 surprise gift"
        whileHover={!opening ? { scale: 1.05 } : {}}
        whileTap={!opening ? { scale: 0.96 } : {}}
        className="relative z-10 mb-9 cursor-pointer select-none focus:outline-none"
      >
        <motion.div
          animate={{ scale: opening ? 2.2 : [1, 1.15, 1], opacity: opening ? 0.7 : [0.35, 0.55, 0.35] }}
          transition={{ duration: opening ? 0.7 : 2.6, repeat: opening ? 0 : Infinity }}
          className="absolute inset-0 -z-10 rounded-full bg-[#D4A373]/40 blur-2xl"
        />

        <motion.div
          animate={
            opening
              ? { scale: [1, 1.1, 1.04] }
              : { y: [0, -10, 0], rotate: [0, -1.5, 1.5, 0] }
          }
          transition={{
            duration: opening ? 0.4 : 3.2,
            repeat: opening ? 0 : Infinity,
            ease: 'easeInOut',
          }}
          className="relative flex h-44 w-44 flex-col items-center justify-end sm:h-52 sm:w-52"
        >
          <AnimatePresence>
            {opening && (
              <motion.div
                initial={{ opacity: 0, scale: 0.2, y: 10 }}
                animate={{ opacity: 1, scale: 2.2, y: -50 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="pointer-events-none absolute top-4 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-gradient-to-t from-[#D4A373] via-[#F1D3B3] to-transparent blur-xl"
              />
            )}
          </AnimatePresence>

          {/* Gift Box Lid */}
          <motion.div
            animate={
              opening
                ? { y: -155, x: 28, rotate: 28, opacity: 0 }
                : { y: 0, x: 0, rotate: 0, opacity: 1 }
            }
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 flex flex-col items-center"
          >
            {/* Satin Bow */}
            <div className="relative -mb-2 flex items-end justify-center">
              <div className="h-7 w-11 -rotate-24 rounded-full border-4 border-[#B07D4B] bg-gradient-to-br from-[#F1D3B3] to-[#D4A373] shadow-md sm:h-8 sm:w-12" />
              <div className="h-7 w-11 rotate-24 rounded-full border-4 border-[#B07D4B] bg-gradient-to-bl from-[#F1D3B3] to-[#D4A373] shadow-md sm:h-8 sm:w-12" />
              <div className="absolute bottom-0 h-5 w-5 rounded-full bg-[#B07D4B] shadow-md" />
            </div>
            {/* Lid body */}
            <div className="relative h-10 w-44 rounded-xl border border-[#D4A373]/70 bg-[#14213D] shadow-[0_12px_28px_rgba(20,33,61,0.28)] sm:h-12 sm:w-52">
              <div className="absolute top-0 bottom-0 left-1/2 w-7 -translate-x-1/2 bg-gradient-to-r from-[#B07D4B] via-[#E8C59E] to-[#D4A373]" />
            </div>
          </motion.div>

          {/* Gift Box Base */}
          <div className="relative -mt-1 h-28 w-40 overflow-hidden rounded-b-2xl border border-t-0 border-[#D4A373]/50 bg-gradient-to-br from-[#14213D] via-[#1B2B4E] to-[#0E172B] shadow-[0_24px_48px_rgba(20,33,61,0.3)] sm:h-32 sm:w-48">
            <div className="absolute top-0 bottom-0 left-1/2 w-7 -translate-x-1/2 bg-gradient-to-r from-[#B07D4B] via-[#E8C59E] to-[#D4A373]" />
            <div className="absolute top-1/2 right-0 left-0 h-5 -translate-y-1/2 bg-gradient-to-b from-[#B07D4B]/90 via-[#E8C59E]/90 to-[#D4A373]/90" />
            <div className="absolute inset-y-0 left-3 w-4 bg-white/8 blur-[2px]" />
          </div>
        </motion.div>
      </motion.button>

      {/* Heading & CTA */}
      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        className="relative z-10 max-w-xl font-serif-luxury text-2xl leading-snug font-bold text-[#212529] sm:text-4xl"
      >
        Someone special has a surprise for you ❤️
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45 }}
        className="relative z-10 mt-3 text-sm text-[#5C677D]"
      >
        Best experienced with sound on ✨
      </motion.p>

      <motion.button
        type="button"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        onClick={handleOpen}
        disabled={opening}
        className="btn-gold relative z-10 mt-7 cursor-pointer rounded-full px-8 py-4 text-base font-bold tracking-wide sm:px-10 sm:text-lg"
      >
        {opening ? 'Opening Your Magic... ✨' : 'Tap to Open Your Surprise 🎁'}
      </motion.button>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85 }}
        transition={{ delay: 0.85 }}
        className="relative z-10 mt-10 text-xs font-medium tracking-widest text-[#5C677D] uppercase"
      >
        Created with love by {SITE_CONFIG.creatorName}
      </motion.p>
    </motion.div>
  );
}
