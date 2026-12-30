import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7, ease: 'easeInOut' } }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050816]"
    >
      <div className="relative flex flex-col items-center gap-6 px-6 text-center">
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.12, 1] }}
          transition={{ rotate: { duration: 6, repeat: Infinity, ease: 'linear' }, scale: { duration: 2, repeat: Infinity } }}
          className="flex h-20 w-20 items-center justify-center rounded-full border border-amber-300/40 bg-gradient-to-br from-amber-400/20 via-purple-500/20 to-pink-500/20 shadow-[0_0_45px_rgba(251,191,36,0.3)]"
        >
          <Sparkles className="h-9 w-9 text-amber-300" />
        </motion.div>

        <div>
          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-2xl font-bold tracking-[0.22em] text-gold-glow sm:text-3xl"
          >
            2027
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="mt-2 text-sm tracking-widest text-purple-200/80 uppercase"
          >
            Preparing something magical...
          </motion.p>
        </div>

        <div className="h-1 w-48 overflow-hidden rounded-full bg-white/10">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full w-1/2 rounded-full bg-gradient-to-r from-amber-300 via-pink-400 to-purple-400"
          />
        </div>
      </div>
    </motion.div>
  );
}
