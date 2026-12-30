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
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#D4A373]/60 bg-[#D4A373]/15 px-4 py-1 text-[11px] font-bold tracking-[0.2em] text-[#14213D] uppercase">
          {badge}
        </span>
      )}
      <h2 className="font-display text-3xl leading-tight font-bold text-[#212529] sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <div className="mx-auto mt-3 h-[2px] w-16 rounded-full bg-[#D4A373]" />
      {subtitle && (
        <p className="mt-4 text-sm leading-relaxed text-[#5C677D] sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
