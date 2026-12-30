import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Download, RotateCcw, Award, Sparkles } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { QUIZ_QUESTIONS, QUIZ_PERSONALITIES, SITE_CONFIG } from '../config/siteConfig';
import { soundEngine } from '../utils/audio';

function drawCertificateCanvas(name, personality) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 800;
  const ctx = canvas.getContext('2d');

  // Deep midnight luxury background
  const bg = ctx.createLinearGradient(0, 0, 1200, 800);
  bg.addColorStop(0, '#090d28');
  bg.addColorStop(0.5, '#1b1140');
  bg.addColorStop(1, '#090d28');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1200, 800);

  // Subtle decorative stars
  for (let i = 0; i < 65; i++) {
    const sx = (i * 193) % 1200;
    const sy = (i * 97) % 800;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(253, 224, 71, 0.55)' : 'rgba(255,255,255,0.35)';
    ctx.beginPath();
    ctx.arc(sx, sy, (i % 3) + 1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Outer golden border
  ctx.strokeStyle = '#fde047';
  ctx.lineWidth = 10;
  ctx.strokeRect(36, 36, 1128, 728);

  // Inner subtle border
  ctx.strokeStyle = 'rgba(244, 114, 182, 0.6)';
  ctx.lineWidth = 3;
  ctx.strokeRect(56, 56, 1088, 688);

  // Corner sparkles
  ctx.fillStyle = '#fde047';
  ctx.font = 'bold 28px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('✦', 82, 92);
  ctx.fillText('✦', 1118, 92);
  ctx.fillText('✦', 82, 726);
  ctx.fillText('✦', 1118, 726);

  // Top Header
  ctx.fillStyle = '#f9a8d4';
  ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('OFFICIAL NEW YEAR 2027 AWARD CERTIFICATE', 600, 130);

  ctx.fillStyle = '#fde047';
  ctx.font = 'bold 54px Georgia, serif';
  ctx.fillText('Family Namuna Award', 600, 200);

  // Divider
  const lineGrad = ctx.createLinearGradient(250, 0, 950, 0);
  lineGrad.addColorStop(0, 'transparent');
  lineGrad.addColorStop(0.5, '#fde047');
  lineGrad.addColorStop(1, 'transparent');
  ctx.strokeStyle = lineGrad;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(250, 232);
  ctx.lineTo(950, 232);
  ctx.stroke();

  // Presented to
  ctx.fillStyle = '#cbd5e1';
  ctx.font = 'italic 26px Georgia, serif';
  ctx.fillText('This prestigious (totally funny) award is proudly presented to', 600, 290);

  // Recipient name
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 62px Georgia, serif';
  ctx.fillText(name || 'Pyare Family Member', 600, 368);

  // Award Title Badge
  ctx.fillStyle = 'rgba(253, 224, 71, 0.14)';
  ctx.strokeStyle = personality.color || '#fde047';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(220, 408, 760, 118, 28);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = personality.color || '#fde047';
  ctx.font = 'bold 42px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`${personality.emoji}  ${personality.title}`, 600, 466);

  ctx.fillStyle = '#fde68a';
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText(`"${personality.tagline}"`, 600, 504);

  // Description wrapped
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '21px "Plus Jakarta Sans", sans-serif';
  const words = personality.desc.split(' ');
  let line = '';
  let y = 578;
  for (let i = 0; i < words.length; i++) {
    const test = `${line}${words[i]} `;
    if (ctx.measureText(test).width > 860 && line) {
      ctx.fillText(line.trim(), 600, y);
      line = `${words[i]} `;
      y += 32;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line.trim(), 600, y);

  // Footer Signatures
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(180, 690);
  ctx.lineTo(430, 690);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(770, 690);
  ctx.lineTo(1020, 690);
  ctx.stroke();

  ctx.fillStyle = '#fde68a';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText(SITE_CONFIG.creatorName, 305, 678);
  ctx.fillText('1 January 2027', 895, 678);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '16px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Certified By (With Love)', 305, 718);
  ctx.fillText(SITE_CONFIG.siteName, 895, 718);

  return canvas;
}

export default function FamilyQuiz({ visitorName }) {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState({});
  const [result, setResult] = useState(null);
  const downloadHintRef = useRef(null);

  const totalQ = QUIZ_QUESTIONS.length;
  const displayName = visitorName || 'Champion';

  const handleAnswer = (type) => {
    soundEngine.playPop();
    const updated = { ...scores, [type]: (scores[type] || 0) + 1 };
    setScores(updated);

    if (step + 1 < totalQ) {
      setStep(step + 1);
    } else {
      // Calculate winner
      const keys = Object.keys(QUIZ_PERSONALITIES);
      let winnerKey = 'comedian';
      let maxVal = -1;
      for (const k of keys) {
        const val = updated[k] || 0;
        if (val > maxVal) {
          maxVal = val;
          winnerKey = k;
        }
      }
      setResult(QUIZ_PERSONALITIES[winnerKey]);
      soundEngine.playCelebration();
      confetti({
        particleCount: 110,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#fde047', '#ec4899', '#a855f7', '#38bdf8'],
      });
    }
  };

  const resetQuiz = () => {
    setStep(0);
    setScores({});
    setResult(null);
  };

  const downloadCertificate = () => {
    if (!result) return;
    soundEngine.playCatch(true);
    const canvas = drawCertificateCanvas(displayName, result);
    const link = document.createElement('a');
    link.download = `${displayName.toLowerCase().replace(/\s+/g, '-')}-2027-award-certificate.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const currentQ = QUIZ_QUESTIONS[step];

  return (
    <section id="quiz" className="relative z-10 px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeader
          badge="Funny Game 3 • Downloadable Certificate"
          title="Family Ka Sabse Bada Namuna Kaun Hai?"
          subtitle="8 mazedaar sawalon ke jawab do aur apna official 2027 Award Certificate PNG download karo! 🏆"
        />

        <div className="glass-card-strong overflow-hidden rounded-3xl p-6 sm:p-9">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key={`q-${step}`}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.35 }}
              >
                {/* Progress bar */}
                <div className="mb-6">
                  <div className="mb-2 flex items-center justify-between text-xs font-semibold text-amber-200">
                    <span>
                      Question {step + 1} of {totalQ}
                    </span>
                    <span>{Math.round(((step + 1) / totalQ) * 100)}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      animate={{ width: `${((step + 1) / totalQ) * 100}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-amber-300 via-pink-400 to-purple-500"
                    />
                  </div>
                </div>

                <h3 className="font-serif-luxury text-xl leading-snug font-bold text-white sm:text-2xl">
                  {currentQ.q}
                </h3>

                <div className="mt-6 grid gap-3">
                  {currentQ.options.map((opt, idx) => (
                    <motion.button
                      key={idx}
                      type="button"
                      whileHover={{ x: 4, scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => handleAnswer(opt.type)}
                      className="flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-left text-sm font-medium text-slate-100 transition hover:border-amber-300/50 hover:bg-amber-400/10 sm:text-base"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-300/15 text-xs font-bold text-amber-200">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt.text}</span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="quiz-result"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center text-center"
              >
                {/* Live Preview Certificate Card */}
                <div
                  className={`relative w-full overflow-hidden rounded-2xl border-2 border-amber-300/70 bg-gradient-to-br ${result.bg} p-6 shadow-[0_0_50px_rgba(251,191,36,0.2)] sm:p-8`}
                >
                  <div className="mb-2 flex items-center justify-center gap-1.5 text-[11px] font-bold tracking-[0.2em] text-amber-200 uppercase">
                    <Award className="h-4 w-4" />
                    Official 2027 Award Certificate
                    <Sparkles className="h-4 w-4" />
                  </div>

                  <div className="mt-3 text-6xl">{result.emoji}</div>
                  <p className="mt-3 text-xs tracking-widest text-slate-300 uppercase">
                    Proudly Awarded To
                  </p>
                  <h3 className="font-display text-2xl font-bold text-white sm:text-4xl">
                    {displayName}
                  </h3>
                  <div className="my-3 inline-block rounded-full border border-amber-300/40 bg-black/30 px-5 py-1.5 text-lg font-extrabold text-gold-glow sm:text-xl">
                    {result.title}
                  </div>
                  <p className="text-xs italic text-pink-200">&ldquo;{result.tagline}&rdquo;</p>
                  <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-slate-200 sm:text-sm">
                    {result.desc}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-3 text-[11px] text-amber-200/80">
                    <span>Signed: {SITE_CONFIG.creatorName}</span>
                    <span>1 Jan 2027</span>
                  </div>
                </div>

                <div ref={downloadHintRef} className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={downloadCertificate}
                    className="btn-gold inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold"
                  >
                    <Download className="h-4 w-4" />
                    Download Certificate (PNG)
                  </button>
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Retake Quiz
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
