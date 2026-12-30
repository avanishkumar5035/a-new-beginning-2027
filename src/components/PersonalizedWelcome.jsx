import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, PencilLine, Check, Sparkles, ArrowDown } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { launchFireworks } from './FireworksCanvas';
import { soundEngine } from '../utils/audio';

export default function PersonalizedWelcome({
  visitorName,
  onSaveName,
  forceEditTrigger,
}) {
  const [inputVal, setInputVal] = useState(visitorName || '');
  const [editing, setEditing] = useState(!visitorName);
  const inputRef = useRef(null);

  useEffect(() => {
    if (forceEditTrigger > 0) {
      setInputVal(visitorName || '');
      setEditing(true);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 350);
    }
  }, [forceEditTrigger, visitorName]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = inputVal.trim();
    if (!cleaned) return;
    onSaveName(cleaned);
    setEditing(false);
    soundEngine.playCatch(true);
    launchFireworks('burst', 4);
  };

  return (
    <section
      id="welcome"
      className="relative z-10 flex min-h-[94vh] flex-col items-center justify-center px-4 pt-24 pb-16 sm:px-6"
    >
      <div className="mx-auto w-full max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D4A373]/70 bg-[#D4A373]/15 px-4 py-1.5 text-xs font-bold tracking-[0.18em] text-[#14213D] uppercase"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#B07D4B]" />
          {SITE_CONFIG.siteName}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="mb-6"
        >
          <div className="font-display text-6xl font-extrabold tracking-tight text-gold-glow sm:text-8xl md:text-9xl">
            2027
          </div>
          <p className="mt-2 font-serif-luxury text-lg italic text-[#5C677D] sm:text-2xl">
            A New Beginning • Created with love by {SITE_CONFIG.creatorName}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="glass-card-strong mx-auto mt-8 max-w-xl rounded-3xl p-6 sm:p-9"
        >
          <AnimatePresence mode="wait">
            {editing || !visitorName ? (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onSubmit={handleSubmit}
                className="flex flex-col items-center gap-5"
              >
                <div>
                  <h2 className="font-serif-luxury text-2xl font-bold text-[#212529] sm:text-3xl">
                    Sabse pehle apna naam batao 😁
                  </h2>
                  <p className="mt-2 text-xs text-[#5C677D] sm:text-sm">
                    Taaki ye poori New Year gift website sirf aapke naam se saj sake!
                  </p>
                </div>

                <div className="flex w-full flex-col gap-3 sm:flex-row">
                  <input
                    ref={inputRef}
                    type="text"
                    maxLength={28}
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    placeholder="Apna pyara naam likho..."
                    aria-label="Enter your name"
                    className="flex-1 rounded-2xl border border-[#D4A373]/60 bg-[#F7F5F0] px-5 py-3.5 text-center text-base font-medium text-[#212529] placeholder-[#5C677D]/70 transition outline-none focus:border-[#14213D] focus:bg-white focus:ring-2 focus:ring-[#D4A373]/40 sm:text-left"
                  />
                  <button
                    type="submit"
                    disabled={!inputVal.trim()}
                    className="btn-gold inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Check className="h-4 w-4" />
                    Let&apos;s Go!
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="greeting"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                className="flex flex-col items-center gap-4"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#D4A373]/60 bg-[#D4A373]/18 text-[#14213D]">
                  <Heart className="h-6 w-6 fill-[#D4A373] text-[#14213D]" />
                </span>
                <h2 className="font-serif-luxury text-2xl leading-snug font-bold text-[#212529] sm:text-4xl">
                  Dear <span className="text-magic-gradient">{visitorName}</span>,
                  <br />
                  Happy New Year 2027 ❤️
                </h2>
                <p className="max-w-md text-sm text-[#5C677D]">
                  Ye website special aapke liye banayi gayi hai — neeche scroll karke
                  emotional letter, family wishes, funny games, certificate aur mystery gifts enjoy karo!
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setInputVal(visitorName);
                    setEditing(true);
                    setTimeout(() => inputRef.current?.focus(), 100);
                  }}
                  className="mt-1 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#14213D]/20 bg-[#14213D]/5 px-4 py-1.5 text-xs font-semibold text-[#14213D] transition hover:border-[#D4A373] hover:bg-[#D4A373]/15"
                >
                  <PencilLine className="h-3.5 w-3.5 text-[#B07D4B]" />
                  Change Name
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.a
          href="#countdown"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ opacity: { delay: 0.8 }, y: { duration: 2, repeat: Infinity } }}
          className="mt-10 inline-flex flex-col items-center gap-1.5 text-xs font-semibold tracking-[0.2em] text-[#5C677D] uppercase transition hover:text-[#14213D]"
        >
          <span>Scroll to celebrate</span>
          <ArrowDown className="h-4 w-4 text-[#D4A373]" />
        </motion.a>
      </div>
    </section>
  );
}
