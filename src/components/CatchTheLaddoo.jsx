import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Play, RotateCcw, Trophy, Timer } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { LADDOO_GAME_CONFIG } from '../config/siteConfig';
import { soundEngine } from '../utils/audio';
import { storage } from '../utils/storage';

const CANVAS_W = 540;
const CANVAS_H = 440;
const BASKET_W = 92;
const BASKET_H = 38;

function pickRandomItem() {
  const r = Math.random();
  let acc = 0;
  for (const item of LADDOO_GAME_CONFIG.items) {
    acc += item.weight;
    if (r <= acc) return item;
  }
  return LADDOO_GAME_CONFIG.items[0];
}

function getTier(score) {
  return (
    LADDOO_GAME_CONFIG.tiers.find((t) => score >= t.minScore) ||
    LADDOO_GAME_CONFIG.tiers[LADDOO_GAME_CONFIG.tiers.length - 1]
  );
}

export default function CatchTheLaddoo({ visitorName }) {
  const canvasRef = useRef(null);
  const [status, setStatus] = useState('idle');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => storage.getLaddooHighScore());
  const [timeLeft, setTimeLeft] = useState(LADDOO_GAME_CONFIG.durationSeconds);

  const stateRef = useRef({
    basketX: CANVAS_W / 2,
    items: [],
    popups: [],
    score: 0,
    timeLeft: LADDOO_GAME_CONFIG.durationSeconds,
    elapsed: 0,
    spawnTimer: 0,
    keys: { left: false, right: false },
    running: false,
  });

  const startGame = useCallback(() => {
    const s = stateRef.current;
    s.basketX = CANVAS_W / 2;
    s.items = [];
    s.popups = [];
    s.score = 0;
    s.timeLeft = LADDOO_GAME_CONFIG.durationSeconds;
    s.elapsed = 0;
    s.spawnTimer = 0.2;
    s.running = true;

    setScore(0);
    setTimeLeft(LADDOO_GAME_CONFIG.durationSeconds);
    setStatus('playing');
    soundEngine.playCatch(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (!stateRef.current.running) return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        stateRef.current.keys.left = true;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        stateRef.current.keys.right = true;
      }
    };
    const onKeyUp = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        stateRef.current.keys.left = false;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        stateRef.current.keys.right = false;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let rafId = null;
    let lastTime = performance.now();

    const drawBasket = (x, y) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.shadowColor = 'rgba(212, 163, 115, 0.55)';
      ctx.shadowBlur = 14;

      const grad = ctx.createLinearGradient(-BASKET_W / 2, 0, BASKET_W / 2, BASKET_H);
      grad.addColorStop(0, '#E8C59E');
      grad.addColorStop(0.5, '#D4A373');
      grad.addColorStop(1, '#9E6B3B');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(-BASKET_W / 2, 0);
      ctx.lineTo(BASKET_W / 2, 0);
      ctx.lineTo(BASKET_W / 2 - 14, BASKET_H);
      ctx.lineTo(-BASKET_W / 2 + 14, BASKET_H);
      ctx.closePath();
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(20, 33, 61, 0.4)';
      ctx.lineWidth = 2;
      for (let i = -24; i <= 24; i += 16) {
        ctx.beginPath();
        ctx.moveTo(i, 4);
        ctx.lineTo(i * 0.72, BASKET_H - 3);
        ctx.stroke();
      }
      ctx.fillStyle = '#F7F5F0';
      ctx.beginPath();
      ctx.roundRect(-BASKET_W / 2 - 4, -6, BASKET_W + 8, 10, 6);
      ctx.fill();
      ctx.restore();
    };

    const drawBackground = () => {
      const bg = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
      bg.addColorStop(0, '#14213D');
      bg.addColorStop(0.65, '#1D2F54');
      bg.addColorStop(1, '#101A30');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      ctx.fillStyle = 'rgba(212, 163, 115, 0.35)';
      for (let i = 0; i < 18; i++) {
        const px = (i * 67 + 25) % CANVAS_W;
        const py = (i * 43 + 18) % (CANVAS_H - 120);
        ctx.beginPath();
        ctx.arc(px, py, (i % 2) + 1.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.strokeStyle = 'rgba(212, 163, 115, 0.4)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, CANVAS_H - 16);
      ctx.lineTo(CANVAS_W, CANVAS_H - 16);
      ctx.stroke();
    };

    const endGame = () => {
      const s = stateRef.current;
      s.running = false;
      setStatus('over');
      setScore(s.score);
      if (s.score > storage.getLaddooHighScore()) {
        storage.setLaddooHighScore(s.score);
        setHighScore(s.score);
      }
      if (s.score >= 100) {
        soundEngine.playCelebration();
        confetti({
          particleCount: 100,
          spread: 85,
          origin: { y: 0.6 },
          colors: ['#D4A373', '#14213D', '#E8C59E'],
        });
      }
    };

    const loop = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const s = stateRef.current;
      drawBackground();

      if (s.running) {
        s.elapsed += dt;
        const remaining = Math.max(0, LADDOO_GAME_CONFIG.durationSeconds - s.elapsed);
        if (Math.ceil(remaining) !== Math.ceil(s.timeLeft)) {
          setTimeLeft(Math.ceil(remaining));
        }
        s.timeLeft = remaining;

        if (remaining <= 0) {
          endGame();
        } else {
          const moveSpeed = 420;
          if (s.keys.left) s.basketX -= moveSpeed * dt;
          if (s.keys.right) s.basketX += moveSpeed * dt;
          s.basketX = Math.max(BASKET_W / 2 + 6, Math.min(CANVAS_W - BASKET_W / 2 - 6, s.basketX));

          const difficulty = 1 + s.elapsed / 18;
          s.spawnTimer -= dt;
          if (s.spawnTimer <= 0) {
            const def = pickRandomItem();
            s.items.push({
              ...def,
              x: 34 + Math.random() * (CANVAS_W - 68),
              y: -30,
              vy: (155 + Math.random() * 85) * difficulty,
              rot: Math.random() * Math.PI * 2,
              vRot: (Math.random() - 0.5) * 4,
            });
            s.spawnTimer = Math.max(0.32, 0.78 / Math.pow(difficulty, 0.65));
          }

          const basketTop = CANVAS_H - BASKET_H - 18;

          for (let i = s.items.length - 1; i >= 0; i--) {
            const it = s.items[i];
            it.y += it.vy * dt;
            it.rot += it.vRot * dt;

            const hitX = Math.abs(it.x - s.basketX) < BASKET_W / 2 + 16;
            const hitY = it.y + 16 >= basketTop && it.y - 12 <= basketTop + BASKET_H;

            if (hitX && hitY) {
              s.score += it.points;
              setScore(s.score);
              s.popups.push({
                x: it.x,
                y: basketTop - 10,
                text: it.points > 0 ? `+${it.points}` : `${it.points}`,
                color: it.points > 0 ? '#E8C59E' : '#F28482',
                life: 0.75,
              });
              if (it.points > 0) {
                soundEngine.playCatch(it.points >= 20);
              } else {
                soundEngine.playPenalty();
              }
              s.items.splice(i, 1);
              continue;
            }

            if (it.y > CANVAS_H + 40) {
              s.items.splice(i, 1);
              continue;
            }

            ctx.save();
            ctx.translate(it.x, it.y);
            ctx.rotate(it.rot * 0.25);
            ctx.font = '34px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(it.emoji, 0, 0);
            ctx.restore();
          }

          for (let i = s.popups.length - 1; i >= 0; i--) {
            const p = s.popups[i];
            p.y -= 55 * dt;
            p.life -= dt;
            if (p.life <= 0) {
              s.popups.splice(i, 1);
              continue;
            }
            ctx.save();
            ctx.globalAlpha = Math.max(0, p.life / 0.75);
            ctx.font = 'bold 22px "Plus Jakarta Sans", sans-serif';
            ctx.fillStyle = p.color;
            ctx.textAlign = 'center';
            ctx.fillText(p.text, p.x, p.y);
            ctx.restore();
          }
        }
      } else {
        ctx.font = '36px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
        ctx.textAlign = 'center';
        const bob = Math.sin(now / 500) * 8;
        ctx.fillText('🍬', 130, 130 + bob);
        ctx.fillText('🥟', 270, 95 - bob);
        ctx.fillText('🥒', 410, 135 + bob);
        ctx.fillText('🩴', 200, 195 - bob);
      }

      drawBasket(s.basketX, CANVAS_H - BASKET_H - 18);
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const updatePointerX = (clientX) => {
    const canvas = canvasRef.current;
    if (!canvas || !stateRef.current.running) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_W / rect.width;
    const x = (clientX - rect.left) * scaleX;
    stateRef.current.basketX = Math.max(BASKET_W / 2 + 6, Math.min(CANVAS_W - BASKET_W / 2 - 6, x));
  };

  const tier = getTier(score);

  return (
    <section id="laddoo" className="relative z-10 px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          badge="Funny Game 2"
          title="Catch The Laddoo 🍬"
          subtitle="Laddoo (+10) aur Samosa (+20) pakdo, Karela (-15) aur Flying Chappal (-25) se bacho! 30 second ka full hungama!"
        />

        <div className="glass-card-strong mx-auto max-w-[600px] rounded-3xl p-4 sm:p-6">
          {/* Top HUD */}
          <div className="mb-4 grid grid-cols-3 gap-2 text-center sm:gap-3">
            <div className="rounded-2xl border border-[#D4A373]/40 bg-[#F7F5F0] px-3 py-2.5">
              <div className="text-[10px] font-bold tracking-wider text-[#5C677D] uppercase">
                Score
              </div>
              <div className="font-display text-2xl font-bold text-[#14213D]">{score}</div>
            </div>
            <div className="rounded-2xl border border-[#D4A373]/40 bg-[#F7F5F0] px-3 py-2.5">
              <div className="flex items-center justify-center gap-1 text-[10px] font-bold tracking-wider text-[#5C677D] uppercase">
                <Timer className="h-3 w-3 text-[#B07D4B]" /> Time
              </div>
              <div
                className={`font-display text-2xl font-bold ${
                  timeLeft <= 7 && status === 'playing' ? 'text-rose-600 animate-pulse' : 'text-[#212529]'
                }`}
              >
                {timeLeft}s
              </div>
            </div>
            <div className="rounded-2xl border border-[#D4A373]/40 bg-[#F7F5F0] px-3 py-2.5">
              <div className="flex items-center justify-center gap-1 text-[10px] font-bold tracking-wider text-[#5C677D] uppercase">
                <Trophy className="h-3 w-3 text-[#B07D4B]" /> Best
              </div>
              <div className="font-display text-2xl font-bold text-[#B07D4B]">{highScore}</div>
            </div>
          </div>

          {/* Canvas Container */}
          <div className="relative mx-auto overflow-hidden rounded-2xl border-2 border-[#D4A373]/70 bg-[#14213D] shadow-lg">
            <canvas
              ref={canvasRef}
              width={CANVAS_W}
              height={CANVAS_H}
              onMouseMove={(e) => updatePointerX(e.clientX)}
              onTouchMove={(e) => {
                if (e.touches[0]) {
                  updatePointerX(e.touches[0].clientX);
                }
              }}
              onTouchStart={(e) => {
                if (e.touches[0]) {
                  updatePointerX(e.touches[0].clientX);
                }
              }}
              className="block h-auto w-full touch-none select-none"
            />

            {/* Overlays */}
            <AnimatePresence>
              {status === 'idle' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-[#14213D]/80 p-5 text-center backdrop-blur-[2px]"
                >
                  <div className="mb-4 flex flex-wrap justify-center gap-2 text-xs font-semibold">
                    <span className="rounded-full border border-[#D4A373]/50 bg-[#D4A373]/20 px-3 py-1 text-[#F7F5F0]">🍬 +10</span>
                    <span className="rounded-full border border-[#D4A373]/50 bg-[#D4A373]/20 px-3 py-1 text-[#F7F5F0]">🥟 +20</span>
                    <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[#F7F5F0]">🥒 -15</span>
                    <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[#F7F5F0]">🩴 -25</span>
                  </div>
                  <h3 className="font-serif-luxury text-2xl font-bold text-[#F7F5F0] sm:text-3xl">
                    Ready to Catch Mithai?
                  </h3>
                  <p className="mt-1.5 text-xs text-[#F7F5F0]/80 sm:text-sm">
                    Mouse, touch-drag ya Arrow keys (← →) se basket chalao!
                  </p>
                  <button
                    type="button"
                    onClick={startGame}
                    className="btn-gold mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full px-8 py-3 text-sm font-bold"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    Start Game
                  </button>
                </motion.div>
              )}

              {status === 'over' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-[#14213D]/90 p-5 text-center backdrop-blur-sm"
                >
                  <div className="text-4xl">{tier.emoji}</div>
                  <span className="mt-2 rounded-full border border-[#D4A373]/60 bg-[#D4A373]/20 px-3 py-0.5 text-[11px] font-semibold tracking-wider text-[#D4A373] uppercase">
                    {visitorName ? `${visitorName}'s Title` : 'Your Title'}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#F7F5F0] sm:text-3xl">
                    {tier.title}
                  </h3>
                  <p className="mt-1 text-sm font-bold text-[#D4A373]">Final Score: {score}</p>
                  <p className="mt-2 max-w-xs text-xs text-[#F7F5F0]/80 sm:text-sm">
                    {tier.comment}
                  </p>
                  <button
                    type="button"
                    onClick={startGame}
                    className="btn-gold mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-2.5 text-sm font-bold"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Play Again
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {status === 'playing' && (
            <div className="mt-3 flex items-center justify-between gap-3 sm:hidden">
              <button
                type="button"
                onTouchStart={() => (stateRef.current.keys.left = true)}
                onTouchEnd={() => (stateRef.current.keys.left = false)}
                onMouseDown={() => (stateRef.current.keys.left = true)}
                onMouseUp={() => (stateRef.current.keys.left = false)}
                className="flex-1 rounded-2xl border border-[#D4A373] bg-[#14213D] py-3 text-sm font-bold text-[#F7F5F0] active:bg-[#D4A373] active:text-[#14213D]"
              >
                ← Left
              </button>
              <button
                type="button"
                onTouchStart={() => (stateRef.current.keys.right = true)}
                onTouchEnd={() => (stateRef.current.keys.right = false)}
                onMouseDown={() => (stateRef.current.keys.right = true)}
                onMouseUp={() => (stateRef.current.keys.right = false)}
                className="flex-1 rounded-2xl border border-[#D4A373] bg-[#14213D] py-3 text-sm font-bold text-[#F7F5F0] active:bg-[#D4A373] active:text-[#14213D]"
              >
                Right →
              </button>
            </div>
          )}

          <p className="mt-3 text-center text-[11px] text-[#5C677D]">
            Desktop: Mouse move ya ← / → keys • Mobile: Basket ko drag karo ya buttons use karo
          </p>
        </div>
      </div>
    </section>
  );
}
