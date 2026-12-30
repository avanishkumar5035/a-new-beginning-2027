import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { PartyPopper, Gamepad2, Share2, Link2, Check, Heart } from 'lucide-react';
import { FINAL_CELEBRATION, SITE_CONFIG } from '../config/siteConfig';
import { launchFireworks } from './FireworksCanvas';
import { soundEngine } from '../utils/audio';

export default function FinalCelebration({ visitorName }) {
  const [copied, setCopied] = useState(false);

  const handleCelebrateAgain = () => {
    soundEngine.playCelebration();
    launchFireworks('grand', 16);
    const colors = ['#fde047', '#f59e0b', '#ec4899', '#a855f7', '#38bdf8'];
    confetti({ particleCount: 140, spread: 100, origin: { y: 0.6 }, colors });
    setTimeout(() => {
      confetti({ particleCount: 80, angle: 60, spread: 70, origin: { x: 0.05, y: 0.65 }, colors });
      confetti({ particleCount: 80, angle: 120, spread: 70, origin: { x: 0.95, y: 0.65 }, colors });
    }, 320);
  };

  const handlePlayAgain = () => {
    const el = document.getElementById('wheel');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleWhatsAppShare = () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    const text = `${SITE_CONFIG.whatsappShareMessage}\n${url}`;
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyLink = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      soundEngine.playPop();
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback textarea copy
      const ta = document.createElement('textarea');
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      id="finale"
      className="relative z-10 flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-4 py-24 text-center sm:px-6"
    >
      {/* Grand glow aura */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-amber-500/20 via-pink-500/20 to-purple-600/25 blur-[130px]" />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="glass-card-strong relative z-10 mx-auto max-w-4xl rounded-[2.2rem] px-6 py-12 sm:px-12 sm:py-16"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-400/10 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-amber-200 uppercase">
          Grand Finale • {SITE_CONFIG.siteName}
        </span>

        <motion.h2
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-6 font-display text-4xl leading-tight font-extrabold text-gold-glow sm:text-6xl md:text-7xl"
        >
          {FINAL_CELEBRATION.heading}
        </motion.h2>

        {visitorName && (
          <p className="mt-3 text-base font-medium text-pink-200 sm:text-lg">
            Especially for you, <span className="font-bold text-white">{visitorName}</span> ✨
          </p>
        )}

        <blockquote className="mx-auto mt-7 max-w-2xl font-serif-luxury text-xl leading-relaxed italic text-amber-50 sm:text-2xl">
          &ldquo;{FINAL_CELEBRATION.quoteLine1}
          <br className="hidden sm:block" /> {FINAL_CELEBRATION.quoteLine2}&rdquo;
        </blockquote>

        <p className="mt-6 text-base font-semibold text-rose-200 sm:text-lg">
          {FINAL_CELEBRATION.thankYou}
        </p>
        <p className="mt-2 font-hand text-3xl font-bold text-amber-300 sm:text-4xl">
          {FINAL_CELEBRATION.signature}
        </p>

        {/* Action Buttons */}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:flex-wrap lg:justify-center">
          <button
            type="button"
            onClick={handleCelebrateAgain}
            className="btn-gold inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold"
          >
            <PartyPopper className="h-4 w-4" />
            Celebrate Again
          </button>

          <button
            type="button"
            onClick={handlePlayAgain}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-purple-300/35 bg-purple-500/20 px-6 py-3.5 text-sm font-semibold text-purple-100 transition hover:bg-purple-500/30"
          >
            <Gamepad2 className="h-4 w-4" />
            Play Games Again
          </button>

          <button
            type="button"
            onClick={handleWhatsAppShare}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-emerald-400/45 bg-emerald-500/20 px-6 py-3.5 text-sm font-semibold text-emerald-100 transition hover:bg-emerald-500/35"
          >
            <Share2 className="h-4 w-4" />
            Share on WhatsApp
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-amber-100 transition hover:bg-white/15"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Link2 className="h-4 w-4" />}
            {copied ? 'Link Copied!' : 'Copy Website Link'}
          </button>
        </div>
      </motion.div>

      <footer className="relative z-10 mt-12 flex flex-col items-center gap-1 text-xs text-slate-400">
        <p className="flex items-center gap-1">
          Made with <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" /> by{' '}
          <span className="font-semibold text-amber-200">{SITE_CONFIG.creatorName}</span>
        </p>
        <p>© 2027 {SITE_CONFIG.siteName} • For Family &amp; Friends</p>
      </footer>
    </section>
  );
}
