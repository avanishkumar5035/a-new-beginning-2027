import React, { useMemo } from 'react';

/**
 * Lightweight CSS-only animated stars & floating golden/pink particles.
 * Optimized for low-end mobile devices by capping count based on viewport width.
 */
export default function BackgroundEffects() {
  const { stars, orbs } = useMemo(() => {
    const isSmall = typeof window !== 'undefined' && window.innerWidth < 640;
    const starCount = isSmall ? 42 : 82;
    const orbCount = isSmall ? 6 : 12;

    const generatedStars = Array.from({ length: starCount }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 2.4 + 1,
      dur: `${3 + Math.random() * 5}s`,
      delay: `${Math.random() * 5}s`,
      color: i % 7 === 0 ? '#fde68a' : i % 11 === 0 ? '#f9a8d4' : '#ffffff',
    }));

    const generatedOrbs = Array.from({ length: orbCount }, (_, i) => ({
      id: i,
      left: `${5 + Math.random() * 90}%`,
      top: `${5 + Math.random() * 90}%`,
      size: 6 + Math.random() * 10,
      dur: `${6 + Math.random() * 7}s`,
      delay: `${Math.random() * 4}s`,
      color:
        i % 3 === 0
          ? 'rgba(253, 224, 71, 0.22)'
          : i % 3 === 1
          ? 'rgba(244, 114, 182, 0.20)'
          : 'rgba(167, 139, 250, 0.22)',
    }));

    return { stars: generatedStars, orbs: generatedOrbs };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Ambient nebula glows */}
      <div className="absolute -top-32 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-purple-700/20 blur-[120px]" />
      <div className="absolute top-[40%] -right-32 h-[380px] w-[380px] rounded-full bg-pink-600/15 blur-[120px]" />
      <div className="absolute bottom-[10%] -left-24 h-[360px] w-[360px] rounded-full bg-amber-500/12 blur-[110px]" />

      {/* Twinkling stars */}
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
            boxShadow: `0 0 ${s.size * 3}px ${s.color}`,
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
