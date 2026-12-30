import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shuffle, BookmarkCheck, Bookmark, Copy, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import SectionHeader from './SectionHeader';
import { FUNNY_RESOLUTIONS } from '../config/siteConfig';
import { soundEngine } from '../utils/audio';
import { storage } from '../utils/storage';

export default function ResolutionGenerator({ visitorName }) {
  const [current, setCurrent] = useState(() => storage.getSavedResolution());
  const [rolling, setRolling] = useState(false);
  const [saved, setSaved] = useState(() => Boolean(storage.getSavedResolution()));
  const [copied, setCopied] = useState(false);

  const generate = () => {
    if (rolling) return;
    setRolling(true);
    setSaved(false);
    let ticks = 0;

    const interval = setInterval(() => {
      const rand = FUNNY_RESOLUTIONS[Math.floor(Math.random() * FUNNY_RESOLUTIONS.length)];
      setCurrent(rand);
      soundEngine.playTick();
      ticks += 1;
      if (ticks >= 10) {
        clearInterval(interval);
        const finalPick =
          FUNNY_RESOLUTIONS[Math.floor(Math.random() * FUNNY_RESOLUTIONS.length)];
        setCurrent(finalPick);
        setRolling(false);
        soundEngine.playCatch(true);
        confetti({
          particleCount: 55,
          spread: 70,
          origin: { y: 0.65 },
          colors: ['#D4A373', '#14213D', '#E8C59E'],
        });
      }
    }, 85);
  };

  const handleSave = () => {
    if (!current) return;
    storage.setSavedResolution(current);
    setSaved(true);
    soundEngine.playPop();
  };

  const handleCopy = async () => {
    if (!current) return;
    const text = `My 2027 New Year Resolution: "${current.text}" 😂 (${current.sub})`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <section id="resolutions" className="relative z-10 px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeader
          badge="100% Honest Generator"
          title="New Year Resolution Generator"
          subtitle="Khud se jhoot mat bolo — machine ko apna asli 2027 resolution decide karne do! 😂"
        />

        <div className="glass-card-strong flex flex-col items-center rounded-3xl p-7 text-center sm:p-10">
          <div className="mb-7 flex min-h-[160px] w-full flex-col items-center justify-center rounded-2xl border border-[#D4A373]/55 bg-[#F7F5F0] px-6 py-7">
            <AnimatePresence mode="wait">
              {current ? (
                <motion.div
                  key={current.text}
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.96 }}
                  transition={{ duration: 0.16 }}
                  className="flex flex-col items-center"
                >
                  <span className="text-4xl">{current.emoji}</span>
                  <h3 className="mt-3 font-serif-luxury text-2xl font-bold text-[#212529] sm:text-3xl">
                    &ldquo;{current.text}&rdquo;
                  </h3>
                  <p className="mt-2 max-w-md text-xs text-[#5C677D] sm:text-sm">
                    {current.sub}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center gap-2 text-[#5C677D]"
                >
                  <span className="text-4xl">📝</span>
                  <p className="text-sm sm:text-base">
                    {visitorName ? `${visitorName}, ` : ''}neeche button dabao aur apna
                    2027 resolution unlock karo!
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={generate}
            disabled={rolling}
            className="btn-gold inline-flex cursor-pointer items-center gap-2.5 rounded-full px-8 py-4 text-sm font-bold sm:text-base disabled:opacity-75"
          >
            <Shuffle className={`h-4.5 w-4.5 ${rolling ? 'animate-spin' : ''}`} />
            {rolling ? 'Deciding your fate...' : '2027 Ka Resolution Decide Karo'}
          </button>

          {current && !rolling && (
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={handleSave}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  saved
                    ? 'border-[#14213D] bg-[#14213D] text-[#F7F5F0]'
                    : 'border-[#D4A373]/60 bg-[#F7F5F0] text-[#14213D] hover:bg-[#D4A373]/20'
                }`}
              >
                {saved ? <BookmarkCheck className="h-3.5 w-3.5 text-[#D4A373]" /> : <Bookmark className="h-3.5 w-3.5 text-[#B07D4B]" />}
                {saved ? 'Saved on Device' : 'Lock This Resolution'}
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D4A373]/60 bg-[#F7F5F0] px-4 py-2 text-xs font-semibold text-[#14213D] transition hover:bg-[#D4A373]/20"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#14213D]" /> : <Copy className="h-3.5 w-3.5 text-[#B07D4B]" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
