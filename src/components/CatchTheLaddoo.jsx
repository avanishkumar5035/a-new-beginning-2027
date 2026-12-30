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
  const [status, setStatus] = useState('idle'); // 'idle' | 'playing' | 'over'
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

  // Keyboard listeners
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

  // Game Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let rafId = null;
    let lastTime = performance.now();

    const drawBasket = (x, y) => {
      ctx.save();
      ctx.translate(x, y);
      // Warm glow
      ctx.shadowColor = 'rgba(251, 191, 36, 0.45)';
      ctx.shadowBlur = 16;

      // Basket rim
      const grad = ctx.createLinearGradient(-BASKET_W / 2, 0, BASKET_W / 2, BASKET_H);
      grad.addColorStop(0, '#fde047');
      grad.addColorStop(0.5, '#f59e0b');
      grad.addColorStop(1, '#b45309');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(-BASKET_W / 2, 0);
      ctx.lineTo(BASKET_W / 2, 0);
      ctx.lineTo(BASKET_W / 2 - 14, BASKET_H);
      ctx.lineTo(-BASKET_W / 2 + 14, BASKET_H);
      ctx.closePath();
      ctx.fill();

      // Woven cross lines
      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(120, 53, 15, 0.45)';
      ctx.lineWidth = 2;
      for (let i = -24; i <= 24; i += 16) {
        ctx.beginPath();
        ctx.moveTo(i, 4);
        ctx.lineTo(i * 0.72, BASKET_H - 3);
        ctx.stroke();
      }
      // Top rim highlight
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.roundRect(-BASKET_W / 2 - 4, -6, BASKET_W + 8, 10, 6);
      ctx.fill();
      ctx.restore();
    };

    const drawBackground = () => {
      const bg = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
      bg.addColorStop(0, '#070b22');
      bg.addColorStop(0.6, '#141038');
      bg.addColorStop(1, '#20103a');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      // Subtle festive dots
      ctx.fillStyle = 'rgba(253, 224, 71, 0.25)';
      for (let i = 0; i < 18; i++) {
        const px = (i * 67 + 25) % CANVAS_W;
        const py = (i * 43 + 18) % (CANVAS_H - 120);
        ctx.beginPath();
        ctx.arc(px, py, (i % 2) + 1.1, 0, Math.PI * 2);
        ctx.fill();
      }

      // Ground glow line
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.25)';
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
          colors: ['#fde047', '#ec4899', '#a855f7'],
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
          // Move basket via keyboard
          const moveSpeed = 420;
          if (s.keys.left) s.basketX -= moveSpeed * dt;
          if (s.keys.right) s.basketX += moveSpeed * dt;
          s.basketX = Math.max(BASKET_W / 2 + 6, Math.min(CANVAS_W - BASKET_W / 2 - 6, s.basketX));

          // Escalating difficulty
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

          // Update & draw falling items
          for (let i = s.items.length - 1; i >= 0; i--) {
            const it = s.items[i];
            it.y += it.vy * dt;
            it.rot += it.vRot * dt;

            // Check catch
            const hitX = Math.abs(it.x - s.basketX) < BASKET_W / 2 + 16;
            const hitY = it.y + 16 >= basketTop && it.y - 12 <= basketTop + BASKET_H;

            if (hitX && hitY) {
              s.score += it.points;
              setScore(s.score);
              s.popups.push({
                x: it.x,
                y: basketTop - 10,
                text: it.points > 0 ? `+${it.points}` : `${it.points}`,
                color: it.points > 0 ? '#fde047' : '#fb7185',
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

          // Popups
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
        // Gentle idle showcase emojis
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
            <div className="rounded-2xl border border-amber-300/20 bg-white/5 px-3 py-2.5">
              <div className="text-[10px] font-semibold tracking-wider text-amber-200/80 uppercase">
                Score
              </div>
              <div className="font-display text-2xl font-bold text-gold-glow">{score}</div>
            </div>
            <div className="rounded-2xl border border-pink-300/20 bg-white/5 px-3 py-2.5">
              <div className="flex items-center justify-center gap-1 text-[10px] font-semibold tracking-wider text-pink-200/80 uppercase">
                <Timer className="h-3 w-3" /> Time
              </div>
              <div
                className={`font-display text-2xl font-bold ${
                  timeLeft <= 7 && status === 'playing' ? 'text-rose-400 animate-pulse' : 'text-white'
                }`}
              >
                {timeLeft}s
              </div>
            </div>
            <div className="rounded-2xl border border-purple-300/20 bg-white/5 px-3 py-2.5">
              <div className="flex items-center justify-center gap-1 text-[10px] font-semibold tracking-wider text-purple-200/80 uppercase">
                <Trophy className="h-3 w-3" /> Best
              </div>
              <div className="font-display text-2xl font-bold text-purple-200">{highScore}</div>
            </div>
          </div>

          {/* Canvas Container */}
          <div className="relative mx-auto overflow-hidden rounded-2xl border border-white/15 bg-[#070b22] shadow-inner">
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
                  className="absolute inset-0 flex flex-col items-center justify-center bg-[#050816]/75 p-5 text-center backdrop-blur-[3px]"
                >
                  <div className="mb-4 flex flex-wrap justify-center gap-2 text-xs font-medium">
                    <span className="rounded-full bg-amber-400/20 px-3 py-1 text-amber-200">🍬 +10</span>
                    <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-emerald-200">🥟 +20</span>
                    <span className="rounded-full bg-rose-400/20 px-3 py-1 text-rose-200">🥒 -15</span>
                    <span className="rounded-full bg-red-500/25 px-3 py-1 text-red-200">🩴 -25</span>
                  </div>
                  <h3 className="font-serif-luxury text-2xl font-bold text-white sm:text-3xl">
                    Ready to Catch Mithai?
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-300 sm:text-sm">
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
                  className="absolute inset-0 flex flex-col items-center justify-center bg-[#050816]/85 p-5 text-center backdrop-blur-sm"
                >
                  <div className="text-4xl">{tier.emoji}</div>
                  <span className="mt-2 rounded-full border border-amber-300/35 bg-amber-400/15 px-3 py-0.5 text-[11px] font-semibold tracking-wider text-amber-200 uppercase">
                    {visitorName ? `${visitorName}'s Title` : 'Your Title'}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-gold-glow sm:text-3xl">
                    {tier.title}
                  </h3>
                  <p className="mt-1 text-sm font-bold text-white">Final Score: {score}</p>
                  <p className="mt-2 max-w-xs text-xs text-slate-300 sm:text-sm">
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

          {/* Mobile Friendly Arrow Hint / Buttons */}
          {status === 'playing' && (
            <div className="mt-3 flex items-center justify-between gap-3 sm:hidden">
              <button
                type="button"
                onTouchStart={() => (stateRef.current.keys.left = true)}
                onTouchEnd={() => (stateRef.current.keys.left = false)}
                onMouseDown={() => (stateRef.current.keys.left = true)}
                onMouseUp={() => (stateRef.current.keys.left = false)}
                className="flex-1 rounded-2xl border border-white/15 bg-white/10 py-3 text-sm font-bold text-white active:bg-amber-400/30"
              >
                ← Left
              </button>
              <button
                type="button"
                onTouchStart={() => (stateRef.current.keys.right = true)}
                onTouchEnd={() => (stateRef.current.keys.right = false)}
                onMouseDown={() => (stateRef.current.keys.right = true)}
                onMouseUp={() => (stateRef.current.keys.right = false)}
                className="flex-1 rounded-2xl border border-white/15 bg-white/10 py-3 text-sm font-bold text-white active:bg-amber-400/30"
              >
                Right →
              </button>
            </div>
          )}

          <p className="mt-3 text-center text-[11px] text-slate-400">
            Desktop: Mouse move ya ← / → keys • Mobile: Basket ko drag karo ya buttons use karo
          </p>
        </div>
      </div>
    </section>
  );
}
