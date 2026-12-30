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
    const colors = ['#D4A373', '#14213D', '#E8C59E', '#5C677D'];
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
      {/* Royal Navy Grand Finale Bookend Card */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mx-auto max-w-4xl overflow-hidden rounded-[2.2rem] border-2 border-[#D4A373] bg-[#14213D] px-6 py-12 shadow-[0_30px_80px_rgba(20,33,61,0.3)] sm:px-12 sm:py-16"
      >
        <div className="pointer-events-none absolute -top-28 -right-28 h-64 w-64 rounded-full bg-[#D4A373]/18 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-28 h-64 w-64 rounded-full bg-[#D4A373]/14 blur-3xl" />

        <span className="relative z-10 inline-flex items-center gap-1.5 rounded-full border border-[#D4A373]/60 bg-[#D4A373]/15 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#D4A373] uppercase">
          Grand Finale • {SITE_CONFIG.siteName}
        </span>

        <motion.h2
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10 mt-6 font-display text-4xl leading-tight font-extrabold text-gold-on-dark sm:text-6xl md:text-7xl"
        >
          {FINAL_CELEBRATION.heading}
        </motion.h2>

        {visitorName && (
          <p className="relative z-10 mt-3 text-base font-medium text-[#D4A373] sm:text-lg">
            Especially for you, <span className="font-bold text-[#F7F5F0]">{visitorName}</span> ✨
          </p>
        )}

        <blockquote className="relative z-10 mx-auto mt-7 max-w-2xl font-serif-luxury text-xl leading-relaxed italic text-[#F7F5F0]/95 sm:text-2xl">
          &ldquo;{FINAL_CELEBRATION.quoteLine1}
          <br className="hidden sm:block" /> {FINAL_CELEBRATION.quoteLine2}&rdquo;
        </blockquote>

        <p className="relative z-10 mt-6 text-base font-semibold text-[#E8C59E] sm:text-lg">
          {FINAL_CELEBRATION.thankYou}
        </p>
        <p className="relative z-10 mt-2 font-hand text-3xl font-bold text-[#D4A373] sm:text-4xl">
          {FINAL_CELEBRATION.signature}
        </p>

        {/* Action Buttons */}
        <div className="relative z-10 mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:flex-wrap lg:justify-center">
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
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D4A373]/60 bg-white/10 px-6 py-3.5 text-sm font-semibold text-[#F7F5F0] transition hover:bg-[#D4A373]/25"
          >
            <Gamepad2 className="h-4 w-4 text-[#D4A373]" />
            Play Games Again
          </button>

          <button
            type="button"
            onClick={handleWhatsAppShare}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-emerald-400/50 bg-emerald-600/25 px-6 py-3.5 text-sm font-semibold text-[#F7F5F0] transition hover:bg-emerald-600/40"
          >
            <Share2 className="h-4 w-4" />
            Share on WhatsApp
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D4A373]/60 bg-white/10 px-6 py-3.5 text-sm font-semibold text-[#F7F5F0] transition hover:bg-[#D4A373]/25"
          >
            {copied ? <Check className="h-4 w-4 text-[#D4A373]" /> : <Link2 className="h-4 w-4 text-[#D4A373]" />}
            {copied ? 'Link Copied!' : 'Copy Website Link'}
          </button>
        </div>
      </motion.div>

      <footer className="relative z-10 mt-12 flex flex-col items-center gap-1 text-xs text-[#5C677D]">
        <p className="flex items-center gap-1">
          Made with <Heart className="h-3.5 w-3.5 fill-[#D4A373] text-[#D4A373]" /> by{' '}
          <span className="font-bold text-[#14213D]">{SITE_CONFIG.creatorName}</span>
        </p>
        <p>© 2027 {SITE_CONFIG.siteName} • For Family &amp; Friends</p>
      </footer>
    </section>
  );
}
