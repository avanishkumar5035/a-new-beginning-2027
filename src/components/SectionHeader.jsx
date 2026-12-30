import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeader({ badge, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      className="mx-auto mb-10 max-w-2xl text-center sm:mb-14"
    >
      {badge && (
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-400/10 px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-amber-200 uppercase">
          {badge}
        </span>
      )}
      <h2 className="font-display text-3xl leading-tight font-bold text-gold-glow sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
