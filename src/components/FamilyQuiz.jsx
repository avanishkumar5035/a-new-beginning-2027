import React, { useState } from 'react';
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

  // Warm ivory stationery background
  ctx.fillStyle = '#F7F5F0';
  ctx.fillRect(0, 0, 1200, 800);

  // Subtle top navy ribbon band
  ctx.fillStyle = '#14213D';
  ctx.fillRect(0, 0, 1200, 18);
  ctx.fillRect(0, 782, 1200, 18);

  // Outer navy border
  ctx.strokeStyle = '#14213D';
  ctx.lineWidth = 8;
  ctx.strokeRect(42, 42, 1116, 716);

  // Inner accent gold border
  ctx.strokeStyle = '#D4A373';
  ctx.lineWidth = 4;
  ctx.strokeRect(58, 58, 1084, 684);

  // Corner sparkles
  ctx.fillStyle = '#D4A373';
  ctx.font = 'bold 28px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('✦', 86, 94);
  ctx.fillText('✦', 1114, 94);
  ctx.fillText('✦', 86, 722);
  ctx.fillText('✦', 1114, 722);

  // Header
  ctx.fillStyle = '#5C677D';
  ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('OFFICIAL NEW YEAR 2027 AWARD CERTIFICATE', 600, 134);

  ctx.fillStyle = '#14213D';
  ctx.font = 'bold 54px Georgia, serif';
  ctx.fillText('Family Namuna Award', 600, 204);

  // Divider
  ctx.strokeStyle = '#D4A373';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(320, 232);
  ctx.lineTo(880, 232);
  ctx.stroke();

  // Presented to
  ctx.fillStyle = '#5C677D';
  ctx.font = 'italic 25px Georgia, serif';
  ctx.fillText('This prestigious (totally funny) award is proudly presented to', 600, 290);

  // Recipient Name
  ctx.fillStyle = '#212529';
  ctx.font = 'bold 62px Georgia, serif';
  ctx.fillText(name || 'Pyare Family Member', 600, 368);

  // Award Title Badge
  ctx.fillStyle = '#14213D';
  ctx.strokeStyle = '#D4A373';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(210, 408, 780, 118, 24);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#F7F5F0';
  ctx.font = 'bold 40px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`${personality.emoji}  ${personality.title}`, 600, 466);

  ctx.fillStyle = '#D4A373';
  ctx.font = 'italic 21px Georgia, serif';
  ctx.fillText(`"${personality.tagline}"`, 600, 504);

  // Description wrapped
  ctx.fillStyle = '#5C677D';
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
  ctx.strokeStyle = '#D4A373';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(180, 690);
  ctx.lineTo(430, 690);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(770, 690);
  ctx.lineTo(1020, 690);
  ctx.stroke();

  ctx.fillStyle = '#14213D';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText(SITE_CONFIG.creatorName, 305, 678);
  ctx.fillText('1 January 2027', 895, 678);

  ctx.fillStyle = '#5C677D';
  ctx.font = '15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Certified By (With Love)', 305, 718);
  ctx.fillText(SITE_CONFIG.siteName, 895, 718);

  return canvas;
}

export default function FamilyQuiz({ visitorName }) {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState({});
  const [result, setResult] = useState(null);

  const totalQ = QUIZ_QUESTIONS.length;
  const displayName = visitorName || 'Champion';

  const handleAnswer = (type) => {
    soundEngine.playPop();
    const updated = { ...scores, [type]: (scores[type] || 0) + 1 };
    setScores(updated);

    if (step + 1 < totalQ) {
      setStep(step + 1);
    } else {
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
        colors: ['#D4A373', '#14213D', '#E8C59E'],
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
                <div className="mb-6">
                  <div className="mb-2 flex items-center justify-between text-xs font-bold text-[#14213D]">
                    <span>
                      Question {step + 1} of {totalQ}
                    </span>
                    <span className="text-[#B07D4B]">{Math.round(((step + 1) / totalQ) * 100)}%</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#D4A373]/25">
                    <motion.div
                      animate={{ width: `${((step + 1) / totalQ) * 100}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-[#14213D] to-[#D4A373]"
                    />
                  </div>
                </div>

                <h3 className="font-serif-luxury text-xl leading-snug font-bold text-[#212529] sm:text-2xl">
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
                      className="flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border border-[#D4A373]/40 bg-[#F7F5F0] px-5 py-4 text-left text-sm font-medium text-[#212529] transition hover:border-[#14213D] hover:bg-white hover:shadow-md sm:text-base"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#14213D] text-xs font-bold text-[#D4A373]">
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
                <div className="relative w-full overflow-hidden rounded-2xl border-2 border-[#14213D] bg-[#F7F5F0] p-6 shadow-[0_18px_45px_rgba(20,33,61,0.14)] ring-2 ring-[#D4A373]/60 ring-inset sm:p-8">
                  <div className="mb-2 flex items-center justify-center gap-1.5 text-[11px] font-bold tracking-[0.2em] text-[#5C677D] uppercase">
                    <Award className="h-4 w-4 text-[#D4A373]" />
                    Official 2027 Award Certificate
                    <Sparkles className="h-4 w-4 text-[#D4A373]" />
                  </div>

                  <div className="mt-3 text-6xl">{result.emoji}</div>
                  <p className="mt-3 text-xs font-semibold tracking-widest text-[#5C677D] uppercase">
                    Proudly Awarded To
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#212529] sm:text-4xl">
                    {displayName}
                  </h3>
                  <div className="my-3 inline-block rounded-full border border-[#D4A373] bg-[#14213D] px-5 py-1.5 text-lg font-extrabold text-[#F7F5F0] sm:text-xl">
                    {result.title}
                  </div>
                  <p className="text-xs italic text-[#B07D4B]">&ldquo;{result.tagline}&rdquo;</p>
                  <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-[#5C677D] sm:text-sm">
                    {result.desc}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#D4A373]/50 pt-3 text-[11px] font-semibold text-[#14213D]">
                    <span>Signed: {SITE_CONFIG.creatorName}</span>
                    <span>1 Jan 2027</span>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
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
                    className="btn-navy inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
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
