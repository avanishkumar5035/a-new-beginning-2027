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
    <>
      <div className="fixed right-3 bottom-4 z-50 flex flex-col items-end gap-2.5 sm:right-5 sm:bottom-5">
        <AnimatePresence>
          {navOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.92 }}
              className="glass-card-strong mb-1 max-h-[60vh] w-48 overflow-y-auto rounded-2xl p-2"
            >
              <div className="mb-1 flex items-center justify-between px-2.5 py-1.5 text-[11px] font-semibold tracking-wider text-amber-300/90 uppercase">
                <span>Jump to section</span>
                <button
                  onClick={() => setNavOpen(false)}
                  aria-label="Close navigation menu"
                  className="text-slate-400 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="flex flex-col gap-0.5">
                {NAV_SECTIONS.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => jumpTo(s.id)}
                    className="rounded-xl px-3 py-2 text-left text-xs font-medium text-slate-200 transition hover:bg-white/10 hover:text-amber-300"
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
          className="glass-card flex h-11 w-11 items-center justify-center rounded-full text-amber-300 transition hover:scale-110 hover:border-amber-300/50 hover:shadow-[0_0_20px_rgba(251,191,36,0.35)]"
        >
          <Sparkles className="h-4.5 w-4.5" />
        </button>

        {/* Sound Effects Toggle */}
        <button
          onClick={onToggleSfx}
          title={sfxEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          aria-label={sfxEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          className={`glass-card flex h-11 w-11 items-center justify-center rounded-full transition hover:scale-110 ${
            sfxEnabled ? 'text-purple-200 hover:border-purple-300/50' : 'text-slate-500'
          }`}
        >
          {sfxEnabled ? <Volume2 className="h-4.5 w-4.5" /> : <VolumeX className="h-4.5 w-4.5" />}
        </button>

        {/* Background Music Toggle */}
        <button
          onClick={onToggleMusic}
          title={musicPlaying ? 'Pause background music' : 'Play background music'}
          aria-label={musicPlaying ? 'Pause background music' : 'Play background music'}
          className={`glass-card relative flex h-12 w-12 items-center justify-center rounded-full transition hover:scale-110 ${
            musicPlaying
              ? 'border-amber-300/60 text-amber-300 shadow-[0_0_25px_rgba(251,191,36,0.35)]'
              : 'text-slate-300'
          }`}
        >
          <Music className={`h-5 w-5 ${musicPlaying ? 'animate-pulse' : ''}`} />
          {!musicPlaying && (
            <span className="absolute h-0.5 w-6 rotate-45 rounded-full bg-rose-400" />
          )}
        </button>

        {/* Section Navigator */}
        <button
          onClick={() => setNavOpen((prev) => !prev)}
          title="Navigate sections"
          aria-label="Open section navigator"
          className="glass-card flex h-11 w-11 items-center justify-center rounded-full text-pink-300 transition hover:scale-110 hover:border-pink-300/50"
        >
          <Compass className="h-5 w-5" />
        </button>
      </div>
    </>
  );
}
