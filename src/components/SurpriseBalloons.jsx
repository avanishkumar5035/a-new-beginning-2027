import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RotateCcw, Sparkles } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { BALLOON_SURPRISES } from '../config/siteConfig';
import { soundEngine } from '../utils/audio';

const BALLOON_COLORS = [
  'from-[#263C6B] via-[#14213D] to-[#0C1528]',
  'from-[#E8C59E] via-[#D4A373] to-[#A4713E]',
  'from-[#78859E] via-[#5C677D] to-[#3B4454]',
  'from-[#C99B6B] via-[#B07D4B] to-[#875B32]',
  'from-[#314B7D] via-[#1C2E52] to-[#111C33]',
  'from-[#DFB487] via-[#C9925D] to-[#9B6B3B]',
];

function createBalloonDeck() {
  const shuffled = [...BALLOON_SURPRISES].sort(() => Math.random() - 0.5).slice(0, 8);
  return shuffled.map((surprise, idx) => ({
    id: `b-${Date.now()}-${idx}`,
    popped: false,
    color: BALLOON_COLORS[idx % BALLOON_COLORS.length],
    surprise,
    bobDelay: (idx * 0.35).toFixed(2),
    bobDuration: (3.2 + (idx % 3) * 0.6).toFixed(2),
  }));
}

export default function SurpriseBalloons() {
  const [balloons, setBalloons] = useState(() => createBalloonDeck());
  const [activeSurprise, setActiveSurprise] = useState(null);

  const popBalloon = useCallback((id) => {
    setBalloons((prev) => {
      const target = prev.find((b) => b.id === id);
      if (!target || target.popped) return prev;
      soundEngine.playPop();
      setActiveSurprise(target.surprise);
      confetti({
        particleCount: 38,
        spread: 60,
        origin: { y: 0.62 },
        colors: ['#D4A373', '#14213D', '#E8C59E', '#5C677D'],
      });
      return prev.map((b) => (b.id === id ? { ...b, popped: true } : b));
    });
  }, []);

  const refill = () => {
    soundEngine.playCatch(true);
    setBalloons(createBalloonDeck());
    setActiveSurprise(null);
  };

  const remaining = balloons.filter((b) => !b.popped).length;

  return (
    <section id="balloons" className="relative z-10 px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          badge="Funny Game 4"
          title="Pop The Surprise Balloons 🎈"
          subtitle="Kisi bhi balloon par tap karo, burst karo aur apna funny challenge, joke ya blessing jeeto!"
        />

        <div className="glass-card-strong rounded-3xl p-6 sm:p-9">
          {/* Reveal Banner */}
          <div className="mb-8 flex min-h-[112px] flex-col items-center justify-center rounded-2xl border border-[#D4A373]/55 bg-[#F7F5F0] p-5 text-center">
            <AnimatePresence mode="wait">
              {activeSurprise ? (
                <motion.div
                  key={activeSurprise.text}
                  initial={{ opacity: 0, scale: 0.88, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  className="flex flex-col items-center gap-1.5"
                >
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#14213D] px-3 py-0.5 text-[10px] font-bold tracking-widest text-[#D4A373] uppercase">
                    <Sparkles className="h-3 w-3" /> {activeSurprise.type}
                  </span>
                  <p className="text-lg font-bold text-[#212529] sm:text-xl">
                    {activeSurprise.emoji} {activeSurprise.text}
                  </p>
                </motion.div>
              ) : (
                <motion.p
                  key="prompt"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm font-medium text-[#5C677D] sm:text-base"
                >
                  Neeche se koi bhi balloon phodo! ({remaining} balloons bache hain)
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Floating Balloons Grid */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 sm:gap-y-10">
            {balloons.map((b) => (
              <div key={b.id} className="flex min-h-[150px] flex-col items-center justify-center">
                <AnimatePresence mode="wait">
                  {!b.popped ? (
                    <motion.button
                      key="intact"
                      type="button"
                      onClick={() => popBalloon(b.id)}
                      aria-label="Pop balloon"
                      animate={{ y: [0, -14, 0] }}
                      transition={{
                        duration: Number(b.bobDuration),
                        delay: Number(b.bobDelay),
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.85 }}
                      exit={{ scale: 1.5, opacity: 0, transition: { duration: 0.18 } }}
                      className="group relative flex cursor-pointer flex-col items-center focus:outline-none"
                    >
                      <div
                        className={`relative h-28 w-24 bg-gradient-to-br ${b.color} shadow-[inset_-10px_-14px_22px_rgba(0,0,0,0.22),0_14px_26px_rgba(20,33,61,0.22)] sm:h-32 sm:w-28`}
                        style={{ borderRadius: '50% 50% 50% 50% / 44% 44% 56% 56%' }}
                      >
                        <div className="absolute top-4 left-4 h-8 w-4 -rotate-24 rounded-full bg-white/35 blur-[2px]" />
                        <span className="absolute inset-0 flex items-center justify-center text-2xl transition-transform group-hover:scale-125">
                          🎁
                        </span>
                      </div>
                      <div className="-mt-0.5 h-2.5 w-3.5 rounded-b-sm bg-[#D4A373]" />
                      <div className="h-10 w-[1.5px] bg-gradient-to-b from-[#D4A373] to-transparent" />
                    </motion.button>
                  ) : (
                    <motion.div
                      key="popped"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center gap-1 rounded-2xl border border-dashed border-[#D4A373] bg-[#F7F5F0] p-3 text-center"
                    >
                      <span className="text-2xl">{b.surprise.emoji}</span>
                      <span className="text-[11px] font-bold text-[#14213D]">
                        {b.surprise.type}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center">
            <button
              type="button"
              onClick={refill}
              className="btn-gold inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3 text-sm font-bold"
            >
              <RotateCcw className="h-4 w-4" />
              {remaining === 0 ? 'Refill New Balloons 🎈' : 'Shuffle Fresh Balloons'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
