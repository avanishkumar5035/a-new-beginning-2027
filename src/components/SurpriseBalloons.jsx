import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RotateCcw, Sparkles } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { BALLOON_SURPRISES } from '../config/siteConfig';
import { soundEngine } from '../utils/audio';

const BALLOON_COLORS = [
  'from-rose-400 via-pink-500 to-rose-700',
  'from-amber-300 via-amber-500 to-orange-600',
  'from-purple-400 via-violet-500 to-indigo-700',
  'from-sky-300 via-cyan-500 to-blue-700',
  'from-emerald-300 via-teal-500 to-emerald-700',
  'from-fuchsia-300 via-pink-500 to-purple-700',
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
        colors: ['#fde047', '#f472b6', '#a855f7', '#38bdf8'],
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
          <div className="mb-8 min-h-[112px] rounded-2xl border border-amber-300/25 bg-black/25 p-5 text-center flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              {activeSurprise ? (
                <motion.div
                  key={activeSurprise.text}
                  initial={{ opacity: 0, scale: 0.88, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  className="flex flex-col items-center gap-1.5"
                >
                  <span className="inline-flex items-center gap-1 rounded-full bg-pink-500/20 px-3 py-0.5 text-[10px] font-bold tracking-widest text-pink-200 uppercase">
                    <Sparkles className="h-3 w-3" /> {activeSurprise.type}
                  </span>
                  <p className="text-lg font-bold text-white sm:text-xl">
                    {activeSurprise.emoji} {activeSurprise.text}
                  </p>
                </motion.div>
              ) : (
                <motion.p
                  key="prompt"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm text-purple-200/80 sm:text-base"
                >
                  Neeche se koi bhi balloon phodo! ({remaining} balloons bache hain)
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Floating Balloons Grid */}
          <div className="grid grid-cols-2 gap-y-8 gap-x-4 sm:grid-cols-4 sm:gap-y-10">
            {balloons.map((b) => (
              <div key={b.id} className="flex flex-col items-center justify-center min-h-[150px]">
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
                      whileHover={{ scale: 1.12 }}
                      whileTap={{ scale: 0.85 }}
                      exit={{ scale: 1.5, opacity: 0, transition: { duration: 0.18 } }}
                      className="group relative flex cursor-pointer flex-col items-center focus:outline-none"
                    >
                      <div
                        className={`relative h-28 w-24 rounded-full bg-gradient-to-br ${b.color} shadow-[inset_-10px_-14px_24px_rgba(0,0,0,0.28),0_12px_28px_rgba(0,0,0,0.45)] sm:h-32 sm:w-28`}
                        style={{ borderRadius: '50% 50% 50% 50% / 44% 44% 56% 56%' }}
                      >
                        {/* Glossy highlight */}
                        <div className="absolute top-4 left-4 h-8 w-4 -rotate-24 rounded-full bg-white/45 blur-[2px]" />
                        <span className="absolute inset-0 flex items-center justify-center text-2xl opacity-90 transition-transform group-hover:scale-125">
                          🎁
                        </span>
                      </div>
                      {/* Knot */}
                      <div className="h-2.5 w-3.5 -mt-0.5 rounded-b-sm bg-white/40" />
                      {/* String */}
                      <div className="h-10 w-[1.5px] bg-gradient-to-b from-white/50 to-transparent" />
                    </motion.button>
                  ) : (
                    <motion.div
                      key="popped"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center gap-1 rounded-2xl border border-dashed border-white/15 bg-white/5 p-3 text-center"
                    >
                      <span className="text-2xl">{b.surprise.emoji}</span>
                      <span className="text-[11px] font-medium text-amber-200">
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
