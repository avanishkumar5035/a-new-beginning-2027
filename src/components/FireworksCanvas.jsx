import React, { useEffect, useRef } from 'react';
import { soundEngine } from '../utils/audio';

// Rich jewel-toned festive palettes that pop vividly on #F7F5F0 light background
const PALETTES = [
  ['#D4A373', '#B07D4B', '#14213D', '#E8C59E'],
  ['#14213D', '#2A4275', '#D4A373', '#5C677D'],
  ['#B8536B', '#D4A373', '#14213D', '#E08B9F'],
  ['#9E6B3B', '#D4A373', '#2E5E60', '#14213D'],
];

/**
 * HTML5 Canvas fireworks overlay.
 */
export function launchFireworks(intensity = 'burst', count = 5) {
  window.dispatchEvent(
    new CustomEvent('launch-fireworks', { detail: { intensity, count } })
  );
}

export default function FireworksCanvas({ autoActive = false }) {
  const canvasRef = useRef(null);
  const rocketsRef = useRef([]);
  const particlesRef = useRef([]);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const isMobile = window.innerWidth < 640;

    const spawnRocket = (customX) => {
      const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];
      const x = customX ?? (0.12 + Math.random() * 0.76) * canvas.width;
      const targetY = (0.12 + Math.random() * 0.36) * canvas.height;
      rocketsRef.current.push({
        x,
        y: canvas.height + 10,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -(8.5 + Math.random() * 4.5),
        targetY,
        color: palette[0],
        palette,
        trail: [],
      });
    };

    const explode = (rocket) => {
      const count = isMobile ? 42 : 68;
      const ringBonus = Math.random() > 0.5;
      for (let i = 0; i < count; i++) {
        const angle = ringBonus
          ? (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.1
          : Math.random() * Math.PI * 2;
        const speed = ringBonus
          ? 2.2 + Math.random() * 2.4
          : 1.2 + Math.random() * 4.6;
        const color = rocket.palette[i % rocket.palette.length];
        particlesRef.current.push({
          x: rocket.x,
          y: rocket.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.95,
          decay: 0.013 + Math.random() * 0.016,
          size: isMobile ? 2 + Math.random() * 1.6 : 2.3 + Math.random() * 2.1,
          color,
          gravity: 0.05,
        });
      }
      if (!document.hidden && Math.random() > 0.35) {
        soundEngine.playFireworkBoom();
      }
    };

    const handleLaunch = (e) => {
      if (prefersReduced) return;
      const { intensity = 'burst', count = 5 } = e.detail || {};
      const total = intensity === 'grand' ? (isMobile ? 10 : 15) : Math.min(count, isMobile ? 6 : 9);
      for (let i = 0; i < total; i++) {
        setTimeout(() => spawnRocket(), i * (intensity === 'grand' ? 240 : 180));
      }
    };

    window.addEventListener('launch-fireworks', handleLaunch);

    let autoTimer = null;
    if (autoActive && !prefersReduced) {
      autoTimer = setInterval(() => {
        if (!document.hidden && particlesRef.current.length < 220) {
          spawnRocket();
        }
      }, isMobile ? 2600 : 1900);
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = rocketsRef.current.length - 1; i >= 0; i--) {
        const r = rocketsRef.current[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 8) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.09;

        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.9 * (t / r.trail.length), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(212, 163, 115, ${(t / r.trail.length) * 0.7})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= 0) {
          explode(r);
          rocketsRef.current.splice(i, 1);
        }
      }

      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.984;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particlesRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      if (autoTimer) clearInterval(autoTimer);
      window.removeEventListener('resize', resize);
      window.removeEventListener('launch-fireworks', handleLaunch);
    };
  }, [autoActive]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
      aria-hidden="true"
    />
  );
}
