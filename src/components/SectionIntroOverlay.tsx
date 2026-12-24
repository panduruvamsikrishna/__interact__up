import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { SectionIntroVisualId } from '../config/sectionIntros';

export interface SectionIntroOverlayProps {
  sectionId: SectionIntroVisualId;
  eyebrow: string;
  title: string;
  description: string;
  surfaceGradient?: string;
  accentColor?: string;
  pillBg?: string;
  visual?: React.ReactNode;
  onComplete: () => void;
}

type OverlayPhase = 'entering' | 'holding' | 'exiting';

const ENTRY_MS = 850;
const HOLD_MS = 800;
const EXIT_MS = 680;

const SectionIntroVisual: React.FC<{
  sectionId: SectionIntroVisualId;
  accentColor: string;
}> = ({ sectionId, accentColor }) => {
  switch (sectionId) {
    case 'home-lounge':
      return (
        <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-2 rounded-full border border-dashed border-[#7957E8]/35"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-8 rounded-full border border-[#F2772F]/40"
          />
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[rgba(23,24,21,0.12)] bg-white shadow-sm"
          >
            <span className="h-4 w-4 rounded-full bg-[#7957E8]" />
          </motion.div>
        </div>
      );

    case 'immersion':
      return (
        <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              initial={{ y: 14, opacity: 0.4 }}
              animate={{ y: [0, -8, 0], opacity: 1 }}
              transition={{
                duration: 2.2,
                delay: i * 0.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute h-24 w-24 rounded-2xl border border-[rgba(23,24,21,0.14)] shadow-sm"
              style={{
                background:
                  i === 0
                    ? '#E9E0FF'
                    : i === 1
                      ? '#DCE8D5'
                      : '#FFFFFF',
                transform: `rotate(${(i - 1) * 12}deg) translate(${(i - 1) * 14}px, ${(i - 1) * -6}px)`,
              }}
            />
          ))}
          <span className="relative z-10 h-3.5 w-3.5 rounded-full bg-[#7957E8]" />
        </div>
      );

    case 'speak-booth':
      return (
        <div className="flex h-44 w-48 items-center justify-center gap-2.5 sm:h-52">
          {[0.45, 0.85, 1, 0.65, 0.9, 0.5].map((h, i) => (
            <motion.span
              key={i}
              animate={{ scaleY: [h, 0.35 + ((i * 0.17) % 0.65), h] }}
              transition={{
                duration: 1.1,
                delay: i * 0.1,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="h-24 w-3 rounded-full"
              style={{ backgroundColor: i % 2 === 0 ? '#F2772F' : '#E9C22E' }}
            />
          ))}
        </div>
      );

    case 'event-gallery':
      return (
        <div className="relative flex h-44 w-48 items-center justify-center sm:h-52">
          <motion.div
            animate={{ rotate: [-8, -5, -8] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute h-32 w-24 -translate-x-7 rounded-2xl border border-[rgba(23,24,21,0.12)] bg-[#F0E4E6] p-2 shadow-sm"
          >
            <div className="h-20 w-full rounded-xl bg-white/80" />
          </motion.div>
          <motion.div
            animate={{ rotate: [8, 5, 8] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-10 h-34 w-26 translate-x-6 rounded-2xl border border-[rgba(23,24,21,0.14)] bg-white p-2.5 shadow-md"
          >
            <div className="h-22 w-full rounded-xl bg-gradient-to-br from-[#F0E4E6] to-[#E9E0FF]" />
          </motion.div>
        </div>
      );

    case 'streak-arena':
      return (
        <div className="flex h-44 w-48 items-end justify-center gap-3 pb-8 sm:h-52">
          {[42, 64, 84, 112].map((height, i) => (
            <motion.div
              key={i}
              initial={{ scaleY: 0.4 }}
              animate={{ scaleY: [0.85, 1.05, 0.85] }}
              transition={{
                duration: 1.6,
                delay: i * 0.12,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                height,
                transformOrigin: 'bottom',
                backgroundColor: i === 3 ? '#D5F078' : '#3FB874',
              }}
              className="w-6 rounded-t-xl border border-[rgba(23,24,21,0.12)]"
            />
          ))}
        </div>
      );

    case 'circle-matches':
      return (
        <div className="relative flex h-44 w-48 items-center justify-center sm:h-52">
          <motion.div
            animate={{ x: [-18, -12, -18] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            className="h-24 w-24 rounded-full border border-[rgba(23,24,21,0.14)] bg-[#F4D5C2]/75"
          />
          <motion.div
            animate={{ x: [18, 12, 18] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute h-24 w-24 rounded-full border border-[rgba(23,24,21,0.14)] bg-[#E9E0FF]/75"
          />
        </div>
      );

    case 'announcements':
      return (
        <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={{ scale: [0.6, 1.35], opacity: [0.7, 0] }}
              transition={{
                duration: 2.1,
                delay: i * 0.6,
                repeat: Infinity,
                ease: 'easeOut',
              }}
              className="absolute h-28 w-28 rounded-full border-2 border-[#E9C22E]"
            />
          ))}
          <span className="relative z-10 h-6 w-6 rounded-full bg-[#E9C22E] shadow-sm" />
        </div>
      );

    case 'national-core-committee':
      return (
        <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
          <motion.svg
            viewBox="0 0 120 120"
            className="h-32 w-32 text-[#7957E8]"
            animate={{ rotate: [0, 12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle
              cx="60"
              cy="60"
              r="46"
              fill="#FFFFFF"
              stroke="rgba(23,24,21,0.14)"
              strokeWidth="2"
            />
            <path
              d="M60 22 L69 51 L98 60 L69 69 L60 98 L51 69 L22 60 L51 51 Z"
              fill="#E9E0FF"
              stroke="#7957E8"
              strokeWidth="2"
            />
            <circle cx="60" cy="60" r="6" fill="#171815" />
          </motion.svg>
        </div>
      );

    case 'startup-launchpad':
      return (
        <div className="relative flex h-44 w-48 items-center justify-center sm:h-52">
          <svg viewBox="0 0 160 120" className="h-32 w-40">
            <path
              d="M20 98 Q 75 88 134 24"
              fill="none"
              stroke="rgba(23,24,21,0.18)"
              strokeWidth="2.5"
              strokeDasharray="5 5"
            />
            <motion.circle
              cx="134"
              cy="24"
              r="10"
              fill="#F2772F"
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle cx="20" cy="98" r="6" fill="#171815" />
          </svg>
        </div>
      );

    case 'mind-nutrients':
      return (
        <div className="relative flex h-44 w-48 items-center justify-center sm:h-52">
          <svg viewBox="0 0 160 120" className="h-32 w-40">
            <line x1="40" y1="60" x2="80" y2="28" stroke="rgba(23,24,21,0.18)" strokeWidth="2" />
            <line x1="80" y1="28" x2="120" y2="60" stroke="rgba(23,24,21,0.18)" strokeWidth="2" />
            <line x1="40" y1="60" x2="80" y2="92" stroke="rgba(23,24,21,0.18)" strokeWidth="2" />
            <line x1="80" y1="92" x2="120" y2="60" stroke="rgba(23,24,21,0.18)" strokeWidth="2" />
            {[
              [40, 60, '#DCE8D5'],
              [80, 28, '#3FB874'],
              [120, 60, '#E9E0FF'],
              [80, 92, '#D5F078'],
            ].map(([cx, cy, fill], i) => (
              <motion.circle
                key={i}
                cx={cx}
                cy={cy}
                r="11"
                fill={String(fill)}
                stroke="rgba(23,24,21,0.16)"
                strokeWidth="1.5"
                animate={{ scale: [1, 1.12, 1] }}
                transition={{ duration: 2, delay: i * 0.25, repeat: Infinity }}
              />
            ))}
          </svg>
        </div>
      );

    case 'impact-brand':
    default:
      return (
        <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
          <motion.div
            animate={{ rotate: [0, 6, 0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-28 w-28 items-center justify-center rounded-3xl border border-[rgba(23,24,21,0.14)] bg-white shadow-md"
          >
            <div
              className="h-14 w-14 rounded-2xl"
              style={{
                background: `linear-gradient(135deg, ${accentColor}, #E9E0FF)`,
              }}
            />
          </motion.div>
        </div>
      );
  }
};

export const SectionIntroOverlay: React.FC<SectionIntroOverlayProps> = ({
  sectionId,
  eyebrow,
  title,
  description,
  surfaceGradient,
  accentColor = '#7957E8',
  pillBg = '#E9E0FF',
  visual,
  onComplete,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<OverlayPhase>('entering');
  const [entered, setEntered] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (prefersReducedMotion) {
      onCompleteRef.current();
      return;
    }

    setPhase('entering');
    setEntered(false);

    let raf1 = 0;
    let raf2 = 0;
    let holdTimer = 0;
    let exitTimer = 0;
    let doneTimer = 0;

    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setEntered(true);
      });
    });

    holdTimer = window.setTimeout(() => {
      setPhase('holding');
    }, ENTRY_MS);

    exitTimer = window.setTimeout(() => {
      setPhase('exiting');
    }, ENTRY_MS + HOLD_MS);

    doneTimer = window.setTimeout(() => {
      onCompleteRef.current();
    }, ENTRY_MS + HOLD_MS + EXIT_MS);

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      window.clearTimeout(holdTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [sectionId, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  const transform =
    phase === 'exiting'
      ? 'translate3d(0, -100%, 0)'
      : entered
        ? 'translate3d(0, 0, 0)'
        : 'translate3d(0, 100%, 0)';

  const transition =
    phase === 'exiting'
      ? `transform ${EXIT_MS}ms cubic-bezier(0.76, 0, 0.24, 1)`
      : `transform ${ENTRY_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`${eyebrow} ${title}`}
      className="pointer-events-auto fixed inset-0 z-50 flex h-dvh w-full items-center justify-center overflow-hidden px-5 py-8 sm:px-12 md:absolute md:h-auto md:z-30"
      style={{
        background: surfaceGradient ?? '#FAF8F4',
        transform,
        transition,
        willChange: 'transform',
        contain: 'layout style paint',
      }}
    >
      <div aria-hidden="true" className="vela-grain absolute inset-0" />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center gap-6 text-center md:flex-row md:items-center md:justify-between md:gap-8 md:text-left">
        <div className="max-w-xl">
          <div
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(23,24,21,0.12)] px-3.5 py-1.5"
            style={{ backgroundColor: pillBg }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: accentColor }}
            />
            <span className="font-mono-tech text-[11px] font-semibold tracking-[0.12em] text-[#171815]">
              {eyebrow}
            </span>
          </div>

          <h2 className="mt-4 font-display text-2xl leading-[1.08] font-medium tracking-[-0.03em] text-[#0D0D0C] sm:mt-5 sm:text-5xl">
            {title}
          </h2>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#55544E] sm:text-base">
            {description}
          </p>
        </div>

        <div className="shrink-0">
          {visual ?? (
            <SectionIntroVisual
              sectionId={sectionId}
              accentColor={accentColor}
            />
          )}
        </div>
      </div>
    </div>
  );
};
