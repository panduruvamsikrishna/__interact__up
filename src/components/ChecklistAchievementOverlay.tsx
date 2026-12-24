import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';

interface ChecklistAchievementOverlayProps {
  onComplete: () => void;
}

type CelebrationPhase = 'anticipation' | 'entering' | 'revealed' | 'exiting';

const PARTICLES = [
  { angle: -150, dist: 92, size: 4, delay: 0.04, color: '#9075E8' },
  { angle: -120, dist: 108, size: 3, delay: 0.1, color: '#58B8A2' },
  { angle: -85, dist: 86, size: 3.5, delay: 0.06, color: '#F4C6AC' },
  { angle: -50, dist: 114, size: 4, delay: 0.12, color: '#B79FF6' },
  { angle: -20, dist: 96, size: 3, delay: 0.08, color: '#9075E8' },
  { angle: 15, dist: 106, size: 3.5, delay: 0.14, color: '#58B8A2' },
  { angle: 45, dist: 90, size: 4, delay: 0.05, color: '#F3B9D0' },
  { angle: 80, dist: 112, size: 3, delay: 0.11, color: '#9075E8' },
  { angle: 115, dist: 94, size: 3.5, delay: 0.09, color: '#58B8A2' },
  { angle: 148, dist: 104, size: 3, delay: 0.15, color: '#B79FF6' },
  { angle: 175, dist: 88, size: 3.5, delay: 0.07, color: '#F4C6AC' },
  { angle: -170, dist: 100, size: 3, delay: 0.13, color: '#9075E8' },
];

export const ChecklistAchievementOverlay: React.FC<
  ChecklistAchievementOverlayProps
> = ({ onComplete }) => {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<CelebrationPhase>('anticipation');
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (prefersReducedMotion) {
      setPhase('revealed');
      const t = window.setTimeout(() => onCompleteRef.current(), 2000);
      return () => window.clearTimeout(t);
    }

    const tEnter = window.setTimeout(() => setPhase('entering'), 280);
    const tReveal = window.setTimeout(() => setPhase('revealed'), 760);
    const tExit = window.setTimeout(() => setPhase('exiting'), 3600);
    const tDone = window.setTimeout(() => onCompleteRef.current(), 4380);

    return () => {
      window.clearTimeout(tEnter);
      window.clearTimeout(tReveal);
      window.clearTimeout(tExit);
      window.clearTimeout(tDone);
    };
  }, [prefersReducedMotion]);

  const isEnteringOrBeyond =
    phase === 'entering' || phase === 'revealed' || phase === 'exiting';
  const isRevealed = phase === 'revealed';
  const isExiting = phase === 'exiting';

  const ringCircumference = 2 * Math.PI * 56;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="100% Completed! Chapter Momentum Unlocked"
      className="pointer-events-auto absolute inset-0 z-30 overflow-hidden rounded-[28px]"
    >
      {/* Phase 1: Soft warm anticipation veil */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: isExiting ? 0 : 1 }}
        transition={{ duration: 0.28 }}
        className="absolute inset-0 bg-[#FAF8F4]/65 backdrop-blur-[2px]"
      />

      {!prefersReducedMotion && phase === 'anticipation' && (
        <motion.div
          aria-hidden="true"
          initial={{ x: '-10%', opacity: 0 }}
          animate={{ x: '110%', opacity: [0, 0.85, 0] }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-[#9075E8]/25 to-transparent"
        />
      )}

      {/* Phase 2 & Exit: Warm Ivory & Lavender Celebration Surface sweeping Left -> Right */}
      <motion.div
        initial={
          prefersReducedMotion
            ? { opacity: 0 }
            : { clipPath: 'inset(0 100% 0 0)' }
        }
        animate={
          prefersReducedMotion
            ? { opacity: isExiting ? 0 : 1 }
            : isExiting
              ? { clipPath: 'inset(0 0 0 100%)' }
              : isEnteringOrBeyond
                ? { clipPath: 'inset(0 0% 0 0)' }
                : { clipPath: 'inset(0 100% 0 0)' }
        }
        transition={{
          duration: isExiting ? 0.76 : 0.8,
          ease: isExiting ? [0.76, 0, 0.24, 1] : [0.22, 1, 0.36, 1],
        }}
        className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[28px] border border-[#9075E8]/20 px-6 py-6 text-[#29253B] shadow-[0_12px_32px_rgba(41,37,59,0.08)]"
        style={{
          background:
            'linear-gradient(135deg, rgba(250, 248, 244, 0.98) 0%, rgba(245, 240, 255, 0.97) 52%, rgba(255, 248, 245, 0.98) 100%)',
          willChange: 'clip-path, opacity',
        }}
      >
        {/* Subtle InteractUp pastel ambient highlights */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-12 -top-12 h-48 w-48 rounded-full bg-[#E9E0FF]/70 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-14 -right-10 h-48 w-48 rounded-full bg-[#C7EBDD]/55 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F4D5C2]/30 blur-2xl"
        />

        {/* Delicate luminous edge following the reveal */}
        {!prefersReducedMotion && phase === 'entering' && (
          <motion.div
            aria-hidden="true"
            initial={{ left: '0%', opacity: 0.85 }}
            animate={{ left: '100%', opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-y-0 w-1 bg-gradient-to-b from-[#9075E8]/60 via-white to-[#58B8A2]/60 shadow-[0_0_16px_rgba(144,117,232,0.45)]"
          />
        )}

        {/* Subtle glass light sweep */}
        {!prefersReducedMotion && isRevealed && (
          <motion.div
            aria-hidden="true"
            initial={{ x: '-120%', opacity: 0 }}
            animate={{ x: '220%', opacity: [0, 0.65, 0] }}
            transition={{ duration: 1.25, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/75 to-transparent"
          />
        )}

        {/* Main Achievement Content */}
        <motion.div
          animate={
            isExiting
              ? { y: -12, opacity: 0 }
              : { y: 0, opacity: isRevealed || prefersReducedMotion ? 1 : 0.9 }
          }
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex w-full max-w-2xl flex-col items-center justify-center gap-5 text-center sm:flex-row sm:gap-8 sm:text-left"
        >
          {/* Achievement Ring + 100% + Brand-Colored Particles */}
          <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
            {!prefersReducedMotion &&
              isRevealed &&
              PARTICLES.map((p, idx) => {
                const rad = (p.angle * Math.PI) / 180;
                const tx = Math.cos(rad) * p.dist;
                const ty = Math.sin(rad) * p.dist;
                return (
                  <motion.span
                    key={idx}
                    aria-hidden="true"
                    initial={{ x: 0, y: 0, scale: 0.4, opacity: 0 }}
                    animate={{
                      x: tx,
                      y: ty,
                      scale: [0.4, 1.05, 0.2],
                      opacity: [0, 0.85, 0],
                    }}
                    transition={{
                      duration: 1.4,
                      delay: p.delay,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="pointer-events-none absolute rounded-full"
                    style={{
                      width: p.size,
                      height: p.size,
                      backgroundColor: p.color,
                    }}
                  />
                );
              })}

            {/* SVG Circular Completion Ring */}
            <svg
              aria-hidden="true"
              viewBox="0 0 128 128"
              className="absolute inset-0 h-full w-full -rotate-90 drop-shadow-[0_4px_12px_rgba(144,117,232,0.18)]"
            >
              <circle
                cx="64"
                cy="64"
                r="56"
                fill="rgba(255,255,255,0.85)"
                stroke="rgba(144,117,232,0.16)"
                strokeWidth="3"
              />
              <motion.circle
                cx="64"
                cy="64"
                r="56"
                fill="none"
                stroke="url(#achieveRingGradIvory)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                initial={{ strokeDashoffset: ringCircumference }}
                animate={{
                  strokeDashoffset: isEnteringOrBeyond ? 0 : ringCircumference,
                }}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              />
              <defs>
                <linearGradient
                  id="achieveRingGradIvory"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#9075E8" />
                  <stop offset="55%" stopColor="#B79FF6" />
                  <stop offset="100%" stopColor="#58B8A2" />
                </linearGradient>
              </defs>
            </svg>

            {/* Orbiting Light Particle */}
            {!prefersReducedMotion && isRevealed && (
              <motion.span
                aria-hidden="true"
                initial={{ rotate: 0, opacity: 0 }}
                animate={{ rotate: 360, opacity: [0, 1, 0.8] }}
                transition={{ duration: 2.6, ease: 'linear', repeat: Infinity }}
                className="pointer-events-none absolute inset-0"
              >
                <span className="absolute left-1/2 top-1.5 h-2 w-2 -translate-x-1/2 rounded-full bg-[#9075E8] shadow-[0_0_8px_rgba(144,117,232,0.65)]" />
              </motion.span>
            )}

            {/* 100% Number Animation */}
            <motion.div
              initial={{ scale: 0.82, opacity: 0 }}
              animate={{
                scale: isEnteringOrBeyond ? 1 : 0.82,
                opacity: isEnteringOrBeyond ? 1 : 0,
              }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.15 }}
              className="relative flex items-baseline font-display font-semibold tracking-[-0.04em] text-[#29253B]"
            >
              <span className="text-4xl sm:text-[42px]">100</span>
              <motion.span
                initial={{ opacity: 0, y: 4 }}
                animate={{
                  opacity: isEnteringOrBeyond ? 1 : 0,
                  y: isEnteringOrBeyond ? 0 : 4,
                }}
                transition={{ duration: 0.35, delay: 0.32 }}
                className="ml-0.5 text-xl text-[#9075E8]"
              >
                %
              </motion.span>
            </motion.div>
          </div>

          {/* Staggered Completion Message */}
          <div className="space-y-2">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{
                opacity: isEnteringOrBeyond ? 1 : 0,
                y: isEnteringOrBeyond ? 0 : 8,
              }}
              transition={{ duration: 0.4, delay: 0.18 }}
              className="font-mono-tech text-[11px] font-semibold tracking-[0.16em] text-[#9075E8]"
            >
              COMPLETED!
            </motion.p>

            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={{
                opacity: isEnteringOrBeyond ? 1 : 0,
                y: isEnteringOrBeyond ? 0 : 10,
              }}
              transition={{ duration: 0.45, delay: 0.28 }}
              className="font-display text-xl font-semibold tracking-[-0.02em] text-[#29253B] sm:text-2xl"
            >
              CHAPTER MOMENTUM UNLOCKED
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{
                opacity: isEnteringOrBeyond ? 1 : 0,
                y: isEnteringOrBeyond ? 0 : 10,
              }}
              transition={{ duration: 0.45, delay: 0.38 }}
              className="text-xs leading-relaxed text-[#777386] sm:text-sm"
            >
              “Three small steps. One powerful milestone.”
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{
                opacity: isEnteringOrBeyond ? 1 : 0,
                scale: isEnteringOrBeyond ? 1 : 0.94,
              }}
              transition={{ duration: 0.4, delay: 0.48 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#C7EBDD] bg-[#C7EBDD]/40 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.08em] text-[#226B59]"
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#58B8A2] text-white">
                <Check className="h-2.5 w-2.5" strokeWidth={3} />
              </span>
              <span>ALL MILESTONES ACHIEVED</span>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};
