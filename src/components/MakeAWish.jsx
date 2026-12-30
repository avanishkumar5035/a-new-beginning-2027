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
            <div className="relative flex h-20 w-16 items-center justify-center rounded-t-full rounded-b-lg border-2 border-[#14213D]/30 bg-gradient-to-b from-[#F1D3B3] via-[#D4A373] to-[#B07D4B] shadow-[0_12px_35px_rgba(212,163,115,0.65)]">
              <div className="h-5 w-4 rounded-full bg-white/80 blur-[2px]" />
            </div>
            <div className="mt-0.5 h-1.5 w-8 rounded-full bg-[#14213D]" />
            <span className="mt-2 max-w-[140px] truncate rounded-full bg-[#14213D] px-3 py-0.5 text-[11px] font-medium text-[#F7F5F0] shadow-md">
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
            <label htmlFor="wish-input" className="text-sm font-bold text-[#14213D]">
              {visitorName ? `${visitorName}, 2027` : '2027'} ke liye apni wish likho:
            </label>
            <textarea
              id="wish-input"
              rows={3}
              maxLength={180}
              value={wishText}
              onChange={(e) => setWishText(e.target.value)}
              placeholder="e.g., Meri family hamesha khush aur healthy rahe, aur mera dream goal poora ho... ❤️"
              className="w-full resize-none rounded-2xl border border-[#D4A373]/60 bg-[#F7F5F0] p-4 text-sm text-[#212529] placeholder-[#5C677D]/70 transition outline-none focus:border-[#14213D] focus:bg-white focus:ring-2 focus:ring-[#D4A373]/40 sm:text-base"
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#5C677D]">{wishText.length}/180 characters</span>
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
                className="mt-6 flex items-center justify-center gap-2 rounded-2xl border border-[#D4A373] bg-[#D4A373]/18 px-5 py-3.5 text-center text-sm font-bold text-[#14213D] sm:text-base"
              >
                <Sparkles className="h-4 w-4 shrink-0 text-[#B07D4B]" />
                May all your dreams come true ❤️
              </motion.div>
            )}
          </AnimatePresence>

          {wishes.length > 0 && (
            <div className="mt-8 border-t border-[#D4A373]/40 pt-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xs font-bold tracking-[0.2em] text-[#14213D] uppercase">
                  Your Saved Wishes ({wishes.length})
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    storage.clearWishes();
                    setWishes([]);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium text-[#5C677D] transition hover:text-rose-600"
                >
                  <Trash2 className="h-3 w-3" />
                  Clear
                </button>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {wishes.map((w) => (
                  <div
                    key={w.id}
                    className="rounded-2xl border border-[#D4A373]/45 bg-[#F7F5F0] px-4 py-3 text-left"
                  >
                    <p className="text-sm font-medium text-[#212529]">🏮 {w.text}</p>
                    <p className="mt-1 text-[11px] text-[#5C677D]">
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
