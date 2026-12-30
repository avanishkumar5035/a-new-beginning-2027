import React, { useEffect, useRef } from 'react';
import { soundEngine } from '../utils/audio';

const PALETTES = [
  ['#fde047', '#f59e0b', '#fef08a', '#ffffff'],
  ['#f472b6', '#ec4899', '#fbcfe8', '#fde047'],
  ['#c084fc', '#a855f7', '#e9d5ff', '#f9a8d4'],
  ['#38bdf8', '#818cf8', '#fde047', '#ffffff'],
];

/**
 * Realistic HTML5 Canvas fireworks overlay.
 * Trigger bursts from anywhere via window.dispatchEvent(new CustomEvent('launch-fireworks', { detail: { intensity: 'grand' | 'burst' } }))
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
      const count = isMobile ? 42 : 70;
      const ringBonus = Math.random() > 0.5;
      for (let i = 0; i < count; i++) {
        const angle = ringBonus
          ? (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.1
          : Math.random() * Math.PI * 2;
        const speed = ringBonus
          ? 2.2 + Math.random() * 2.4
          : 1.2 + Math.random() * 4.8;
        const color = rocket.palette[i % rocket.palette.length];
        particlesRef.current.push({
          x: rocket.x,
          y: rocket.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.016,
          size: isMobile ? 1.8 + Math.random() * 1.5 : 2 + Math.random() * 2,
          color,
          gravity: 0.048,
        });
      }
      // Subtle boom sound only when tab active
      if (!document.hidden && Math.random() > 0.35) {
        soundEngine.playFireworkBoom();
      }
    };

    const handleLaunch = (e) => {
      if (prefersReduced) return;
      const { intensity = 'burst', count = 5 } = e.detail || {};
      const total = intensity === 'grand' ? (isMobile ? 10 : 16) : Math.min(count, isMobile ? 6 : 10);
      for (let i = 0; i < total; i++) {
        setTimeout(() => spawnRocket(), i * (intensity === 'grand' ? 240 : 180));
      }
    };

    window.addEventListener('launch-fireworks', handleLaunch);

    let autoTimer = null;
    if (autoActive && !prefersReduced) {
      autoTimer = setInterval(() => {
        if (!document.hidden && particlesRef.current.length < 240) {
          spawnRocket();
        }
      }, isMobile ? 2200 : 1500);
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update rockets
      for (let i = rocketsRef.current.length - 1; i >= 0; i--) {
        const r = rocketsRef.current[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 8) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.09;

        // Draw rocket trail
        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.8 * (t / r.trail.length), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(253, 224, 71, ${(t / r.trail.length) * 0.7})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= 0) {
          explode(r);
          rocketsRef.current.splice(i, 1);
        }
      }

      // Update particles
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.985;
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
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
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
