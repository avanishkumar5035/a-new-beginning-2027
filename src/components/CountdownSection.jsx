import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { PartyPopper, Sparkles, Clock } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { SITE_CONFIG } from '../config/siteConfig';
import { launchFireworks } from './FireworksCanvas';
import { soundEngine } from '../utils/audio';

function getTimeRemaining(targetISO) {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (diff <= 0) {
    return { total: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    total: diff,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownSection({ visitorName, onNewYearArrived }) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeRemaining(SITE_CONFIG.targetDateISO));
  const [previewMode, setPreviewMode] = useState(false);
  const autoCelebratedRef = useRef(false);

  const isAfterMidnight = timeLeft.total === 0;
  const showCelebration = isAfterMidnight || previewMode;

  useEffect(() => {
    const timer = setInterval(() => {
      const next = getTimeRemaining(SITE_CONFIG.targetDateISO);
      setTimeLeft(next);
      if (next.total === 0 && !autoCelebratedRef.current) {
        autoCelebratedRef.current = true;
        onNewYearArrived?.();
        launchFireworks('grand', 16);
        soundEngine.playCelebration();
        confetti({
          particleCount: 150,
          spread: 110,
          origin: { y: 0.55 },
          colors: ['#D4A373', '#14213D', '#E8C59E', '#B07D4B'],
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [onNewYearArrived]);

  const handlePreviewCelebration = () => {
    setPreviewMode(true);
    soundEngine.playCelebration();
    launchFireworks('grand', 14);
    confetti({
      particleCount: 120,
      spread: 95,
      origin: { y: 0.6 },
      colors: ['#D4A373', '#14213D', '#E8C59E', '#5C677D', '#B07D4B'],
    });
  };

  const units = [
    { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section id="countdown" className="relative z-10 px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          badge="1 January 2027 • 12:00 AM IST"
          title="New Year Countdown"
          subtitle="Har ek second humein ek naye, khushiyon bhare saal ke kareeb la raha hai ✨"
        />

        <div className="glass-card-strong overflow-hidden rounded-3xl p-6 text-center sm:p-10">
          <AnimatePresence mode="wait">
            {showCelebration ? (
              <motion.div
                key="celebrate"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex flex-col items-center gap-4 py-4"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#D4A373] bg-[#14213D] shadow-[0_10px_30px_rgba(20,33,61,0.22)]">
                  <PartyPopper className="h-8 w-8 text-[#D4A373]" />
                </div>
                <h3 className="font-display text-3xl font-extrabold text-[#212529] sm:text-5xl">
                  HAPPY NEW YEAR 2027! 🎆
                </h3>
                <p className="max-w-lg text-sm text-[#5C677D] sm:text-base">
                  {visitorName ? `Dear ${visitorName}, ` : ''}naye saal ka swagat dhoom-dhaam se karo!
                  Bhagwan kare 2027 aapke aur aapki family ke liye sabse magical saal ban jaaye! ❤️
                </p>

                <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handlePreviewCelebration}
                    className="btn-gold inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
                  >
                    <Sparkles className="h-4 w-4" />
                    Burst Fireworks Again 🎆
                  </button>
                  {!isAfterMidnight && (
                    <button
                      type="button"
                      onClick={() => setPreviewMode(false)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#14213D]/25 bg-[#F7F5F0] px-5 py-3 text-xs font-semibold text-[#14213D] transition hover:border-[#D4A373]"
                    >
                      <Clock className="h-4 w-4" />
                      Back to Live Countdown
                    </button>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="timer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
                  {units.map((u) => (
                    <div
                      key={u.label}
                      className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#D4A373]/45 bg-[#14213D] px-3 py-6 shadow-[0_14px_30px_rgba(20,33,61,0.16)] sm:py-8"
                    >
                      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#D4A373] to-transparent" />
                      <motion.span
                        key={u.value}
                        initial={{ y: -8, opacity: 0.5, scale: 0.96 }}
                        animate={{ y: 0, opacity: 1, scale: 1 }}
                        transition={{ duration: 0.28 }}
                        className="font-display text-4xl font-extrabold tabular-nums text-[#F7F5F0] sm:text-6xl"
                      >
                        {u.value}
                      </motion.span>
                      <span className="mt-2 text-[11px] font-semibold tracking-[0.22em] text-[#D4A373] uppercase">
                        {u.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-col items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handlePreviewCelebration}
                    className="btn-gold inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold"
                  >
                    <PartyPopper className="h-4 w-4" />
                    Preview New Year Celebration 🎆
                  </button>
                  <p className="text-xs text-[#5C677D]">
                    Can&apos;t wait till midnight? Tap above to launch the grand preview!
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
