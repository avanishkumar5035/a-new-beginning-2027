import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RotateCw, Sparkles, Info } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { WHEEL_PREDICTIONS } from '../config/siteConfig';
import { soundEngine } from '../utils/audio';
import { storage } from '../utils/storage';

const SLICE_COUNT = WHEEL_PREDICTIONS.length;
const SLICE_ANGLE = 360 / SLICE_COUNT;

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeSlice(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
}

export default function FortuneWheel({ visitorName }) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(() => storage.getLastFortune());
  const tickTimerRef = useRef(null);

  const spinWheel = () => {
    if (spinning) return;
    setSpinning(true);
    setResult(null);

    const chosenIdx = Math.floor(Math.random() * SLICE_COUNT);
    const sliceCenter = chosenIdx * SLICE_ANGLE + SLICE_ANGLE / 2;
    const extraSpins = 6 + Math.floor(Math.random() * 3);
    const currentMod = ((rotation % 360) + 360) % 360;
    const desiredMod = (360 - sliceCenter + 360) % 360;
    const delta = extraSpins * 360 + ((desiredMod - currentMod + 360) % 360);
    const finalRotation = rotation + delta;

    // Play realistic slowing tick sounds during spin
    let tickCount = 0;
    const scheduleTick = (delay) => {
      tickTimerRef.current = setTimeout(() => {
        soundEngine.playTick();
        tickCount += 1;
        if (tickCount < 28) {
          scheduleTick(delay + tickCount * 6.5);
        }
      }, delay);
    };
    scheduleTick(60);

    setRotation(finalRotation);

    setTimeout(() => {
      if (tickTimerRef.current) clearTimeout(tickTimerRef.current);
      const picked = WHEEL_PREDICTIONS[chosenIdx];
      setResult(picked);
      storage.setLastFortune(picked);
      setSpinning(false);
      soundEngine.playCelebration();
      confetti({
        particleCount: 85,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#fde047', '#ec4899', '#a855f7', '#38bdf8'],
      });
    }, 4650);
  };

  return (
    <section id="wheel" className="relative z-10 px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          badge="Funny Game 1"
          title="2027 Mein Tumhare Saath Kya Hoga?"
          subtitle={`${visitorName ? `${visitorName}, ` : ''}wheel ghumao aur jaano 2027 ki sabse accurate (zero percent scientific 😂) bhavishyavani!`}
        />

        <div className="grid items-center gap-10 lg:grid-cols-2">
          {/* Wheel Area */}
          <div className="relative mx-auto flex w-full max-w-[360px] flex-col items-center sm:max-w-[400px]">
            {/* Pointer Triangle */}
            <div className="z-20 -mb-4 drop-shadow-[0_4px_12px_rgba(251,191,36,0.7)]">
              <div
                className="h-9 w-8 bg-gradient-to-b from-yellow-200 via-amber-400 to-amber-600"
                style={{ clipPath: 'polygon(50% 100%, 0 0, 100% 0)' }}
              />
            </div>

            {/* Outer glowing ring */}
            <div className="relative rounded-full border-[6px] border-amber-300/80 bg-[#0d102a] p-2 shadow-[0_0_55px_rgba(251,191,36,0.3),0_20px_50px_rgba(0,0,0,0.6)]">
              <svg
                viewBox="0 0 400 400"
                className="h-[290px] w-[290px] sm:h-[340px] sm:w-[340px]"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transition: spinning
                    ? 'transform 4.6s cubic-bezier(0.14, 0.85, 0.16, 1)'
                    : 'none',
                }}
              >
                {WHEEL_PREDICTIONS.map((item, i) => {
                  const startAngle = i * SLICE_ANGLE;
                  const endAngle = startAngle + SLICE_ANGLE;
                  const midAngle = startAngle + SLICE_ANGLE / 2;
                  const textPos = polarToCartesian(200, 200, 128, midAngle);
                  return (
                    <g key={item.label}>
                      <path
                        d={describeSlice(200, 200, 195, startAngle, endAngle)}
                        fill={item.color}
                        stroke="rgba(255,255,255,0.28)"
                        strokeWidth="2"
                      />
                      <text
                        x={textPos.x}
                        y={textPos.y}
                        fill="#ffffff"
                        fontSize="13.5"
                        fontWeight="700"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        transform={`rotate(${midAngle - 90}, ${textPos.x}, ${textPos.y})`}
                        style={{ textShadow: '0 1px 4px rgba(0,0,0,0.75)' }}
                      >
                        {item.label}
                      </text>
                    </g>
                  );
                })}
                {/* Center cap */}
                <circle cx="200" cy="200" r="34" fill="#0d102a" stroke="#fde047" strokeWidth="5" />
                <text
                  x="200"
                  y="201"
                  fill="#fde047"
                  fontSize="14"
                  fontWeight="800"
                  textAnchor="middle"
                  dominantBaseline="middle"
                >
                  2027
                </text>
              </svg>

              {/* Decorative rim bulbs */}
              {Array.from({ length: 12 }).map((_, i) => {
                const pos = polarToCartesian(50, 50, 49.5, i * 30);
                return (
                  <span
                    key={i}
                    className={`pointer-events-none absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${
                      i % 2 === 0 ? 'bg-amber-200' : 'bg-pink-300'
                    } ${spinning ? 'animate-pulse' : ''}`}
                    style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={spinWheel}
              disabled={spinning}
              className="btn-gold mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full px-9 py-3.5 text-base font-bold disabled:cursor-not-allowed disabled:opacity-70"
            >
              <RotateCw className={`h-5 w-5 ${spinning ? 'animate-spin' : ''}`} />
              {spinning ? 'Kismat ghoom rahi hai...' : result ? 'Spin Again 🎡' : 'Spin The Wheel 🎡'}
            </button>
          </div>

          {/* Result Panel */}
          <div className="glass-card-strong flex min-h-[270px] flex-col items-center justify-center rounded-3xl p-7 text-center sm:p-9">
            <AnimatePresence mode="wait">
              {spinning ? (
                <motion.div
                  key="spinning"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-3"
                >
                  <Sparkles className="h-12 w-12 animate-spin text-amber-300" />
                  <h3 className="font-serif-luxury text-2xl font-bold text-white">
                    Sitare match ho rahe hain...
                  </h3>
                  <p className="text-sm text-purple-200/80">
                    Bas 2 second, tumhara 2027 reveal hone wala hai!
                  </p>
                </motion.div>
              ) : result ? (
                <motion.div
                  key={result.full}
                  initial={{ opacity: 0, scale: 0.85, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col items-center gap-4"
                >
                  <span className="rounded-full border border-amber-300/40 bg-amber-400/15 px-4 py-1 text-xs font-semibold tracking-widest text-amber-200 uppercase">
                    {visitorName ? `${visitorName}'s 2027 Prediction` : 'Your 2027 Prediction'}
                  </span>
                  <h3 className="font-serif-luxury text-2xl leading-snug font-bold text-white sm:text-3xl">
                    &ldquo;{result.full}&rdquo;
                  </h3>
                  <div
                    className="h-1.5 w-24 rounded-full"
                    style={{ backgroundColor: result.color }}
                  />
                  <button
                    type="button"
                    onClick={spinWheel}
                    className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-xs font-semibold text-amber-200 transition hover:bg-white/15"
                  >
                    <RotateCw className="h-3.5 w-3.5" />
                    Ek Baar Aur Ghuma Do!
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center gap-3"
                >
                  <span className="text-5xl">🔮</span>
                  <h3 className="font-serif-luxury text-2xl font-bold text-white">
                    Ready for your future?
                  </h3>
                  <p className="max-w-sm text-sm text-slate-300">
                    Shaadi, crorepati plan, free samose ya gym membership — spin button dabao
                    aur apni 2027 prophecy check karo!
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="mt-6 flex items-center gap-1.5 text-[11px] text-slate-400">
              <Info className="h-3.5 w-3.5 shrink-0 text-amber-300/70" />
              Disclaimer: Ye saari predictions sirf hasi-mazaak (just for fun) ke liye hain! 😄
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
