import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, VolumeX, Volume2, Compass, X, Sparkles } from 'lucide-react';
import { NAV_SECTIONS } from '../config/siteConfig';
import { launchFireworks } from './FireworksCanvas';

export default function FloatingControls({
  musicPlaying,
  onToggleMusic,
  sfxEnabled,
  onToggleSfx,
}) {
  const [navOpen, setNavOpen] = useState(false);

  const jumpTo = (id) => {
    setNavOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="fixed right-3 bottom-4 z-50 flex flex-col items-end gap-2.5 sm:right-5 sm:bottom-5">
      <AnimatePresence>
        {navOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            className="mb-1 max-h-[60vh] w-48 overflow-y-auto rounded-2xl border border-[#D4A373]/50 bg-[#14213D] p-2 shadow-[0_18px_45px_rgba(20,33,61,0.38)]"
          >
            <div className="mb-1 flex items-center justify-between px-2.5 py-1.5 text-[11px] font-semibold tracking-wider text-[#D4A373] uppercase">
              <span>Jump to section</span>
              <button
                onClick={() => setNavOpen(false)}
                aria-label="Close navigation menu"
                className="cursor-pointer text-[#F7F5F0]/70 hover:text-[#F7F5F0]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="flex flex-col gap-0.5">
              {NAV_SECTIONS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => jumpTo(s.id)}
                  className="cursor-pointer rounded-xl px-3 py-2 text-left text-xs font-medium text-[#F7F5F0]/90 transition hover:bg-[#D4A373]/20 hover:text-[#D4A373]"
                >
                  {s.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Fireworks Spark Button */}
      <button
        onClick={() => launchFireworks('burst', 4)}
        title="Launch Fireworks"
        aria-label="Launch fireworks burst"
        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D4A373]/60 bg-[#14213D] text-[#D4A373] shadow-[0_8px_22px_rgba(20,33,61,0.28)] transition hover:scale-110 hover:bg-[#D4A373] hover:text-[#14213D]"
      >
        <Sparkles className="h-4.5 w-4.5" />
      </button>

      {/* Sound Effects Toggle */}
      <button
        onClick={onToggleSfx}
        title={sfxEnabled ? 'Mute sound effects' : 'Enable sound effects'}
        aria-label={sfxEnabled ? 'Mute sound effects' : 'Enable sound effects'}
        className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border bg-[#14213D] shadow-[0_8px_22px_rgba(20,33,61,0.28)] transition hover:scale-110 ${
          sfxEnabled
            ? 'border-[#D4A373]/50 text-[#F7F5F0] hover:border-[#D4A373]'
            : 'border-slate-500/50 text-slate-400'
        }`}
      >
        {sfxEnabled ? <Volume2 className="h-4.5 w-4.5" /> : <VolumeX className="h-4.5 w-4.5" />}
      </button>

      {/* Background Music Toggle */}
      <button
        onClick={onToggleMusic}
        title={musicPlaying ? 'Pause background music' : 'Play background music'}
        aria-label={musicPlaying ? 'Pause background music' : 'Play background music'}
        className={`relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 shadow-[0_10px_28px_rgba(20,33,61,0.3)] transition hover:scale-110 ${
          musicPlaying
            ? 'border-[#14213D] bg-[#D4A373] text-[#14213D]'
            : 'border-[#D4A373]/60 bg-[#14213D] text-[#F7F5F0]'
        }`}
      >
        <Music className={`h-5 w-5 ${musicPlaying ? 'animate-pulse' : ''}`} />
        {!musicPlaying && (
          <span className="absolute h-0.5 w-6 rotate-45 rounded-full bg-[#D4A373]" />
        )}
      </button>

      {/* Section Navigator */}
      <button
        onClick={() => setNavOpen((prev) => !prev)}
        title="Navigate sections"
        aria-label="Open section navigator"
        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D4A373]/60 bg-[#14213D] text-[#D4A373] shadow-[0_8px_22px_rgba(20,33,61,0.28)] transition hover:scale-110 hover:bg-[#D4A373] hover:text-[#14213D]"
      >
        <Compass className="h-5 w-5" />
      </button>
    </div>
  );
}
