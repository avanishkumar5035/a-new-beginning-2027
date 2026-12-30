import React, { useMemo } from 'react';

/**
 * Subtle warm champagne-gold & navy ambient sparkles on #F7F5F0 ivory background.
 */
export default function BackgroundEffects() {
  const { stars, orbs } = useMemo(() => {
    const isSmall = typeof window !== 'undefined' && window.innerWidth < 640;
    const starCount = isSmall ? 26 : 48;
    const orbCount = isSmall ? 5 : 9;

    const generatedStars = Array.from({ length: starCount }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 2.6 + 1.4,
      dur: `${3.5 + Math.random() * 4.5}s`,
      delay: `${Math.random() * 5}s`,
      color: i % 3 === 0 ? '#D4A373' : i % 5 === 0 ? '#14213D' : '#B58353',
    }));

    const generatedOrbs = Array.from({ length: orbCount }, (_, i) => ({
      id: i,
      left: `${5 + Math.random() * 90}%`,
      top: `${5 + Math.random() * 90}%`,
      size: 10 + Math.random() * 14,
      dur: `${6 + Math.random() * 7}s`,
      delay: `${Math.random() * 4}s`,
      color:
        i % 2 === 0
          ? 'rgba(212, 163, 115, 0.20)'
          : 'rgba(20, 33, 61, 0.06)',
    }));

    return { stars: generatedStars, orbs: generatedOrbs };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle warm ambient glows */}
      <div className="absolute -top-32 left-1/2 h-[420px] w-[640px] -translate-x-1/2 rounded-full bg-[#D4A373]/18 blur-[120px]" />
      <div className="absolute top-[42%] -right-32 h-[380px] w-[380px] rounded-full bg-[#14213D]/6 blur-[120px]" />
      <div className="absolute bottom-[10%] -left-24 h-[360px] w-[360px] rounded-full bg-[#D4A373]/16 blur-[110px]" />

      {/* Subtle twinkling gold & navy dust */}
      {stars.map((s) => (
        <span
          key={s.id}
          className="animate-twinkle absolute rounded-full"
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            backgroundColor: s.color,
            opacity: 0.45,
            '--tw-dur': s.dur,
            '--tw-delay': s.delay,
          }}
        />
      ))}

      {/* Soft floating bokeh particles */}
      {orbs.map((o) => (
        <span
          key={o.id}
          className="animate-float-slow absolute rounded-full blur-[2px]"
          style={{
            left: o.left,
            top: o.top,
            width: `${o.size}px`,
            height: `${o.size}px`,
            backgroundColor: o.color,
            animationDuration: o.dur,
            animationDelay: o.delay,
          }}
        />
      ))}
    </div>
  );
}
