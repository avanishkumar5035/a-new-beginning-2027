import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Trash2, Sparkles } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { storage } from '../utils/storage';
import { soundEngine } from '../utils/audio';

export default function MakeAWish({ visitorName }) {
  const [wishText, setWishText] = useState('');
  const [wishes, setWishes] = useState(() => storage.getWishes());
  const [justReleased, setJustReleased] = useState(false);
  const [flyingLanterns, setFlyingLanterns] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = wishText.trim();
    if (!cleaned) return;

    const newWish = {
      id: Date.now(),
      text: cleaned,
      author: visitorName || 'Anonymous',
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    const updated = storage.addWish(newWish);
    setWishes(updated);
    setWishText('');
    setJustReleased(true);
    soundEngine.playCatch(true);

    // Spawn rising sky lantern animation
    const lanternId = Date.now() + Math.random();
    const leftPct = 18 + Math.random() * 64;
    setFlyingLanterns((prev) => [...prev, { id: lanternId, text: cleaned, left: `${leftPct}%` }]);
    setTimeout(() => {
      setFlyingLanterns((prev) => prev.filter((l) => l.id !== lanternId));
    }, 11500);
  };

  return (
    <section id="wish-lantern" className="relative z-10 overflow-hidden px-4 py-20 sm:px-6 sm:py-24">
      {/* Floating Rising Sky Lanterns */}
      <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
        {flyingLanterns.map((l) => (
          <div
            key={l.id}
            style={{ left: l.left, bottom: '-20px' }}
            className="animate-lantern-rise absolute flex flex-col items-center"
          >
            <div className="relative flex h-20 w-16 items-center justify-center rounded-t-full rounded-b-lg border border-amber-200/70 bg-gradient-to-b from-amber-300 via-orange-400 to-rose-500 shadow-[0_0_45px_rgba(251,191,36,0.9)]">
              <div className="h-5 w-4 rounded-full bg-yellow-100 blur-[3px]" />
            </div>
            <div className="mt-0.5 h-1.5 w-8 rounded-full bg-amber-900/70" />
            <span className="mt-2 max-w-[140px] truncate rounded-full bg-black/50 px-2.5 py-0.5 text-[11px] font-medium text-amber-100 backdrop-blur-xs">
              {l.text}
            </span>
          </div>
        ))}
      </div>

      <div className="mx-auto max-w-3xl">
        <SectionHeader
          badge="Sky Lantern Ritual"
          title="Make a Wish for 2027 🏮"
          subtitle="Apna sabse pyara sapna likho aur ek glowing paper lantern aasman mein chhodo ✨"
        />

        <div className="glass-card-strong rounded-3xl p-6 sm:p-9">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label htmlFor="wish-input" className="text-sm font-medium text-amber-200">
              {visitorName ? `${visitorName}, 2027` : '2027'} ke liye apni wish likho:
            </label>
            <textarea
              id="wish-input"
              rows={3}
              maxLength={180}
              value={wishText}
              onChange={(e) => setWishText(e.target.value)}
              placeholder="e.g., Meri family hamesha khush aur healthy rahe, aur mera dream goal poora ho... ❤️"
              className="w-full resize-none rounded-2xl border border-white/20 bg-white/10 p-4 text-sm text-white placeholder-slate-400 transition outline-none focus:border-amber-300 focus:bg-white/15 focus:ring-2 focus:ring-amber-300/30 sm:text-base"
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-400">{wishText.length}/180 characters</span>
              <button
                type="submit"
                disabled={!wishText.trim()}
                className="btn-gold inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                Release Lantern 🏮
              </button>
            </div>
          </form>

          <AnimatePresence>
            {justReleased && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-6 flex items-center justify-center gap-2 rounded-2xl border border-amber-300/35 bg-amber-400/15 px-5 py-3.5 text-center text-sm font-semibold text-amber-100 sm:text-base"
              >
                <Sparkles className="h-4 w-4 shrink-0 text-amber-300" />
                May all your dreams come true ❤️
              </motion.div>
            )}
          </AnimatePresence>

          {/* Saved Local Wishes */}
          {wishes.length > 0 && (
            <div className="mt-8 border-t border-white/10 pt-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xs font-bold tracking-[0.2em] text-purple-200 uppercase">
                  Your Saved Wishes ({wishes.length})
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    storage.clearWishes();
                    setWishes([]);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 text-[11px] text-slate-400 transition hover:text-rose-300"
                >
                  <Trash2 className="h-3 w-3" />
                  Clear
                </button>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {wishes.map((w) => (
                  <div
                    key={w.id}
                    className="rounded-2xl border border-amber-300/15 bg-white/5 px-4 py-3 text-left"
                  >
                    <p className="text-sm text-amber-50">🏮 {w.text}</p>
                    <p className="mt-1 text-[11px] text-slate-400">
                      — {w.author} • {w.createdAt}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
