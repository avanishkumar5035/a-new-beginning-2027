import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7, ease: 'easeInOut' } }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F7F5F0]"
    >
      <div className="relative flex flex-col items-center gap-6 px-6 text-center">
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.08, 1] }}
          transition={{ rotate: { duration: 7, repeat: Infinity, ease: 'linear' }, scale: { duration: 2, repeat: Infinity } }}
          className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#D4A373] bg-[#14213D] shadow-[0_14px_38px_rgba(20,33,61,0.2)]"
        >
          <Sparkles className="h-9 w-9 text-[#D4A373]" />
        </motion.div>

        <div>
          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-3xl font-bold tracking-[0.22em] text-[#212529] sm:text-4xl"
          >
            2027
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="mt-2 text-xs font-semibold tracking-[0.22em] text-[#5C677D] uppercase"
          >
            Preparing something magical...
          </motion.p>
        </div>

        <div className="h-1.5 w-48 overflow-hidden rounded-full bg-[#D4A373]/25">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#14213D] via-[#D4A373] to-[#14213D]"
          />
        </div>
      </div>
    </motion.div>
  );
}
