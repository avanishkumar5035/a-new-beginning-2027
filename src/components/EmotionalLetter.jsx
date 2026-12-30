import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MailOpen, RotateCcw, FastForward } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { FAMILY_LETTER } from '../config/siteConfig';
import { soundEngine } from '../utils/audio';

export default function EmotionalLetter() {
  const [opened, setOpened] = useState(false);
  const [charCount, setCharCount] = useState(0);

  const fullText = useMemo(() => {
    return [
      FAMILY_LETTER.greeting,
      '',
      ...FAMILY_LETTER.paragraphs.flatMap((p) => [p, '']),
      FAMILY_LETTER.closing,
      '',
      FAMILY_LETTER.signOff,
      FAMILY_LETTER.author,
    ].join('\n');
  }, []);

  useEffect(() => {
    if (!opened) return;
    if (charCount >= fullText.length) return;
    const timer = setTimeout(() => {
      setCharCount((c) => Math.min(fullText.length, c + 2));
    }, 24);
    return () => clearTimeout(timer);
  }, [opened, charCount, fullText]);

  const handleOpen = () => {
    soundEngine.playCatch(true);
    setOpened(true);
    setCharCount(0);
  };

  const isDone = charCount >= fullText.length;

  return (
    <section id="letter" className="relative z-10 overflow-hidden px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeader
          badge="Dil Se Ek Khat"
          title="Emotional Family Message"
          subtitle="Envelope par tap karo aur padho ek chhota sa pyaar bhara khat ❤️"
        />

        {/* Floating Hearts */}
        <div className="pointer-events-none relative h-0" aria-hidden="true">
          {opened &&
            Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="animate-heart-float absolute top-40"
                style={{
                  left: `${8 + i * 12}%`,
                  animationDelay: `${i * 0.55}s`,
                  fontSize: `${14 + (i % 3) * 6}px`,
                }}
              >
                ❤️
              </span>
            ))}
        </div>

        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="envelope"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30, scale: 0.92 }}
              className="flex flex-col items-center"
            >
              <motion.button
                type="button"
                onClick={handleOpen}
                whileHover={{ scale: 1.04, y: -4 }}
                whileTap={{ scale: 0.97 }}
                className="group relative flex h-60 w-full max-w-md cursor-pointer flex-col items-center justify-center overflow-hidden rounded-3xl border-2 border-[#D4A373]/70 bg-gradient-to-br from-[#14213D] via-[#1C2D52] to-[#0F182D] p-6 shadow-[0_26px_60px_rgba(20,33,61,0.28)]"
              >
                {/* Envelope triangular flap */}
                <div
                  className="pointer-events-none absolute top-0 right-0 left-0 h-32 bg-gradient-to-b from-[#D4A373]/30 to-transparent transition-transform duration-500 group-hover:-translate-y-2"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                />
                {/* Champagne Gold Wax Seal */}
                <motion.div
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                  className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#F7F5F0]/80 bg-gradient-to-br from-[#E8C59E] via-[#D4A373] to-[#B07D4B] shadow-[0_0_28px_rgba(212,163,115,0.55)]"
                >
                  <Heart className="h-9 w-9 fill-[#14213D] text-[#14213D]" />
                </motion.div>

                <p className="relative z-10 mt-5 font-hand text-3xl font-bold text-[#F7F5F0]">
                  For My Pyari Family
                </p>
                <span className="relative z-10 mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em] text-[#D4A373] uppercase">
                  <MailOpen className="h-3.5 w-3.5" />
                  Tap to open envelope
                </span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="letter-content"
              initial={{ opacity: 0, y: 40, rotateX: 12 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="letter-paper relative mx-auto max-w-2xl rounded-3xl p-7 sm:p-12"
            >
              {/* Decorative corner flourishes */}
              <div className="pointer-events-none absolute top-4 left-4 h-7 w-7 border-t-2 border-l-2 border-[#D4A373]" />
              <div className="pointer-events-none absolute top-4 right-4 h-7 w-7 border-t-2 border-r-2 border-[#D4A373]" />
              <div className="pointer-events-none absolute bottom-4 left-4 h-7 w-7 border-b-2 border-l-2 border-[#D4A373]" />
              <div className="pointer-events-none absolute right-4 bottom-4 h-7 w-7 border-r-2 border-b-2 border-[#D4A373]" />

              <div className="font-hand text-2xl leading-[1.55] font-semibold whitespace-pre-line text-[#212529] sm:text-[1.72rem]">
                {fullText.slice(0, charCount)}
                {!isDone && (
                  <span className="ml-0.5 inline-block h-6 w-0.5 animate-pulse bg-[#D4A373] align-middle" />
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#D4A373]/40 pt-5">
                <span className="text-xs font-semibold tracking-wider text-[#5C677D] uppercase">
                  New Year 2027 • Written with Love
                </span>
                <div className="flex items-center gap-2">
                  {!isDone ? (
                    <button
                      type="button"
                      onClick={() => setCharCount(fullText.length)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#D4A373]/20 px-3.5 py-1.5 text-xs font-semibold text-[#14213D] transition hover:bg-[#D4A373]/35"
                    >
                      <FastForward className="h-3.5 w-3.5" />
                      Show Full Letter
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setCharCount(0)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#D4A373]/20 px-3.5 py-1.5 text-xs font-semibold text-[#14213D] transition hover:bg-[#D4A373]/35"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Replay Typing
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setOpened(false)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#14213D]/10 px-3.5 py-1.5 text-xs font-semibold text-[#14213D] transition hover:bg-[#14213D]/20"
                  >
                    Fold Envelope
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
