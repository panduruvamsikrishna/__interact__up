import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  CheckCircle2,
  Mic,
  RefreshCw,
  Sparkles,
  Square,
  Timer,
} from 'lucide-react';
import { useSound } from '../controllers/SoundController';

type StudioState = 'ready' | 'recording' | 'completed';

const TOPICS = [
  'Why student communities outlast solo hustle',
  'One failure that reshaped how you lead a team',
  'How AI tools should augment—not replace—human voice',
  'Pitch an initiative your campus needs right now',
];

const BAR_COUNT = 44;

const BAR_WIDTHS = Array.from({ length: BAR_COUNT }, (_, i) =>
  i % 5 === 0 ? 3.5 : i % 2 === 0 ? 2.5 : 2
);

const ORB_PARTICLES = [
  { size: 4, radius: 68, duration: 14, delay: 0, color: '#E9E0FF' },
  { size: 3, radius: 74, duration: 19, delay: 2.2, color: '#BAD9E6' },
  { size: 3.5, radius: 62, duration: 16, delay: 4.5, color: '#FFFFFF' },
  { size: 2.5, radius: 78, duration: 22, delay: 1.1, color: '#B79FF6' },
  { size: 3, radius: 66, duration: 17, delay: 6.0, color: '#BAD9E6' },
  { size: 2.5, radius: 72, duration: 21, delay: 3.4, color: '#E9E0FF' },
];

export const SpeakerBoothStudio: React.FC = () => {
  const { playSound } = useSound();
  const prefersReducedMotion = useReducedMotion();

  const [studioState, setStudioState] = useState<StudioState>('ready');
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [topicIdx, setTopicIdx] = useState(0);
  const [rippleKey, setRippleKey] = useState(0);

  const mainBarRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mirrorBarRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pulseRef = useRef<HTMLDivElement | null>(null);
  const studioStateRef = useRef<StudioState>(studioState);
  studioStateRef.current = studioState;

  // Simulated visual countdown (no microphone permissions)
  useEffect(() => {
    if (studioState !== 'recording') return;

    const countdownId = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setStudioState('completed');
          playSound('actionSuccess');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      window.clearInterval(countdownId);
    };
  }, [studioState, playSound]);

  // 60fps GPU-friendly organic waveform loop via direct DOM refs (zero React re-renders)
  useEffect(() => {
    const amplitudes = new Float32Array(BAR_COUNT);
    for (let i = 0; i < BAR_COUNT; i++) {
      const env = Math.sin((i / (BAR_COUNT - 1)) * Math.PI);
      amplitudes[i] = 16 + env * 22;
    }

    if (prefersReducedMotion) {
      for (let i = 0; i < BAR_COUNT; i++) {
        const h = `${amplitudes[i].toFixed(1)}%`;
        if (mainBarRefs.current[i]) mainBarRefs.current[i]!.style.height = h;
        if (mirrorBarRefs.current[i]) mirrorBarRefs.current[i]!.style.height = h;
      }
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (document.hidden) return;

      const t = (now - start) / 1000;
      const mode = studioStateRef.current;
      const isActive = mode === 'recording';
      const isDone = mode === 'completed';

      // Traveling glow pulse position across waveform when active
      if (pulseRef.current) {
        if (isActive) {
          const pulsePct = ((t * 0.45) % 1.4) - 0.2;
          pulseRef.current.style.opacity = '1';
          pulseRef.current.style.transform = `translate3d(${pulsePct * 100}%, 0, 0)`;
        } else {
          pulseRef.current.style.opacity = '0';
        }
      }

      for (let i = 0; i < BAR_COUNT; i++) {
        const norm = i / (BAR_COUNT - 1);
        const centerEnvelope = 0.35 + 0.65 * Math.sin(norm * Math.PI);

        // Multi-harmonic organic wave
        const w1 = Math.sin(t * (isActive ? 4.4 : 1.5) + i * 0.32);
        const w2 = Math.cos(t * (isActive ? 6.8 : 2.1) - i * 0.51);
        const w3 = Math.sin(t * (isActive ? 9.2 : 0.9) + i * 0.87);
        const organic = 0.5 + 0.26 * w1 + 0.16 * w2 + 0.08 * w3;

        const target = isActive
          ? (16 + organic * 78) * centerEnvelope
          : isDone
            ? (12 + organic * 24) * centerEnvelope
            : (14 + organic * 34) * centerEnvelope;

        const lerpRate = isActive ? 0.2 : 0.08;
        amplitudes[i] += (target - amplitudes[i]) * lerpRate;

        const clamped = Math.max(8, Math.min(98, amplitudes[i]));
        const hStr = `${clamped.toFixed(1)}%`;

        const mainBar = mainBarRefs.current[i];
        const mirrorBar = mirrorBarRefs.current[i];
        if (mainBar) {
          mainBar.style.height = hStr;
          mainBar.style.boxShadow =
            isActive && clamped > 68
              ? '0 0 10px rgba(121, 87, 232, 0.45)'
              : 'none';
        }
        if (mirrorBar) {
          mirrorBar.style.height = hStr;
        }
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion]);

  const startChallenge = () => {
    playSound('importantAction');
    setRippleKey((k) => k + 1);
    setSecondsLeft(30);
    setStudioState('recording');
  };

  const finishEarly = () => {
    playSound('actionSuccess');
    setRippleKey((k) => k + 1);
    setStudioState('completed');
  };

  const resetChallenge = () => {
    playSound('buttonClick');
    setSecondsLeft(30);
    setStudioState('ready');
  };

  const nextTopic = () => {
    playSound('toggleOn');
    setTopicIdx((prev) => (prev + 1) % TOPICS.length);
  };

  const isActive = studioState === 'recording';
  const isCompleted = studioState === 'completed';
  const progressRatio = (30 - secondsLeft) / 30;
  const ringCircumference = 2 * Math.PI * 58;

  return (
    <section className="relative overflow-hidden rounded-3xl border border-[rgba(23,24,21,0.10)] bg-[#FAF8F4] p-6 sm:p-10">
      {/* Subtle ambient glow during simulated recording */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full blur-3xl transition-opacity duration-700 ${
          isActive
            ? 'bg-[#E9E0FF] opacity-90'
            : isCompleted
              ? 'bg-[#DCE8D5] opacity-80'
              : 'bg-[#F4D5C2]/60 opacity-60'
        }`}
      />

      <div className="relative grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center">
        {/* LEFT COLUMN */}
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(23,24,21,0.12)] bg-[#F4D5C2]/60 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#171815]">
            <Sparkles className="h-3 w-3 text-[#7957E8]" />
            STAGE ANXIETY ANNIHILATOR
          </span>

          <div>
            <h1 className="font-display text-3xl font-medium leading-[1.02] tracking-[-0.03em] text-[#171815] sm:text-5xl">
              THE 30-SECOND SPEAKER BOOTH
            </h1>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#77766F]">
              Step up to a spontaneous prompt, deliver your sharpest 30-second take,
              and build stage-ready poise through calm, visual studio rhythm.
            </p>
          </div>

          <div className="space-y-3 pt-1">
            {[
              {
                icon: Activity,
                title: 'Real-time waveform visualization',
                desc: 'Smooth studio-grade audio bar dynamics as you pace your delivery.',
              },
              {
                icon: Timer,
                title: '30-second speaking challenge',
                desc: 'Focused countdown discipline that sharpens clarity under pressure.',
              },
              {
                icon: CheckCircle2,
                title: 'Communication confidence insights',
                desc: 'Instant visual completion summary to track poise and cadence.',
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-[rgba(23,24,21,0.08)] bg-white/80 p-3.5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E9E0FF] text-[#7957E8]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-[#171815]">
                      {feat.title}
                    </p>
                    <p className="text-xs text-[#77766F]">{feat.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: AI AUDIO STUDIO PANEL */}
        <div
          className={`relative overflow-hidden rounded-3xl border p-6 transition-all duration-700 sm:p-8 ${
            isActive
              ? 'border-[#7957E8]/35 bg-gradient-to-br from-[#FAF8F4] via-[#F2EFF9] to-[#E9E0FF]/55 shadow-[0_22px_54px_rgba(121,87,232,0.16)]'
              : isCompleted
                ? 'border-[#3FB874]/30 bg-gradient-to-br from-[#FAF8F4] via-[#F3F5F0] to-[#DCE8D5]/45 shadow-[0_14px_36px_rgba(63,184,116,0.10)]'
                : 'border-[rgba(23,24,21,0.12)] bg-[#F2EFE8]/80 shadow-[0_12px_32px_rgba(23,24,21,0.05)]'
          }`}
        >
          {/* Top Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(23,24,21,0.08)] pb-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(23,24,21,0.10)] bg-white/90 px-3 py-1 text-xs font-medium text-[#171815] backdrop-blur-sm">
              {isActive ? (
                <>
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[#7957E8]" />
                  <span>Studio Active</span>
                </>
              ) : isCompleted ? (
                <>
                  <span className="h-2 w-2 rounded-full bg-[#3FB874]" />
                  <span>Challenge completed</span>
                </>
              ) : (
                <>
                  <span className="h-2 w-2 rounded-full bg-[#7957E8]/75" />
                  <span>AI Audio Core Ready</span>
                </>
              )}
            </div>

            <div className="font-mono-tech text-sm font-semibold text-[#171815]">
              00:{String(secondsLeft).padStart(2, '0')}
            </div>
          </div>

          {/* Topic Display */}
          <div className="mt-5 rounded-2xl border border-[rgba(23,24,21,0.08)] bg-white/90 p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#77766F]">
                Spontaneous Prompt
              </span>
              <button
                type="button"
                onClick={nextTopic}
                disabled={isActive}
                className="text-[11px] font-medium text-[#7957E8] hover:underline disabled:opacity-40"
              >
                Shuffle topic
              </button>
            </div>
            <p className="mt-1.5 font-display text-lg font-medium text-[#171815]">
              “{TOPICS[topicIdx]}”
            </p>
          </div>

          {/* LIVING AUDIO CORE (CENTERPIECE ORB) */}
          <div className="relative mt-5 flex flex-col items-center justify-center py-4">
            <div className="relative flex h-40 w-40 items-center justify-center sm:h-44 sm:w-44">
              {/* Soft Ambient Illumination */}
              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        scale: isActive ? [1, 1.14, 1] : [0.96, 1.04, 0.96],
                        opacity: isActive ? [0.65, 0.9, 0.65] : [0.4, 0.58, 0.4],
                      }
                }
                transition={{
                  duration: isActive ? 2.2 : 4.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="pointer-events-none absolute inset-1 rounded-full blur-2xl"
                style={{
                  background: isCompleted
                    ? 'radial-gradient(circle, rgba(63,184,116,0.34), rgba(186,217,230,0.22), transparent 72%)'
                    : 'radial-gradient(circle, rgba(121,87,232,0.38), rgba(186,217,230,0.28), transparent 72%)',
                }}
              />

              {/* Outer Translucent Rotating Rings */}
              <motion.div
                aria-hidden="true"
                animate={{
                  scale: isActive ? 1.12 : isCompleted ? 0.94 : 1,
                  rotate: prefersReducedMotion ? 0 : 360,
                }}
                transition={{
                  scale: { type: 'spring', stiffness: 120, damping: 18 },
                  rotate: { duration: 28, repeat: Infinity, ease: 'linear' },
                }}
                className="pointer-events-none absolute inset-2 rounded-full border border-[#7957E8]/25"
                style={{
                  borderTopColor: 'rgba(186, 217, 230, 0.75)',
                  borderRightColor: 'rgba(233, 224, 255, 0.65)',
                }}
              />

              <motion.div
                aria-hidden="true"
                animate={{
                  scale: isActive ? 1.08 : isCompleted ? 0.92 : 1,
                  rotate: prefersReducedMotion ? 0 : -360,
                }}
                transition={{
                  scale: { type: 'spring', stiffness: 120, damping: 18 },
                  rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
                }}
                className="pointer-events-none absolute inset-5 rounded-full border border-[#BAD9E6]/45"
                style={{
                  borderBottomColor: 'rgba(121, 87, 232, 0.5)',
                  borderLeftColor: 'rgba(255, 255, 255, 0.8)',
                }}
              />

              {/* Countdown Progress Arc (Active State) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 128 128"
                className="pointer-events-none absolute inset-2 h-[calc(100%-16px)] w-[calc(100%-16px)] -rotate-90"
              >
                <circle
                  cx="64"
                  cy="64"
                  r="58"
                  fill="none"
                  stroke="rgba(23,24,21,0.06)"
                  strokeWidth="1.5"
                />
                {isActive && (
                  <motion.circle
                    cx="64"
                    cy="64"
                    r="58"
                    fill="none"
                    stroke="url(#orbProgressGrad)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    animate={{
                      strokeDashoffset:
                        ringCircumference * (1 - progressRatio),
                    }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  />
                )}
                <defs>
                  <linearGradient
                    id="orbProgressGrad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#7957E8" />
                    <stop offset="55%" stopColor="#B79FF6" />
                    <stop offset="100%" stopColor="#93C5FD" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Delicate Floating Orbital Particles */}
              {!prefersReducedMotion &&
                ORB_PARTICLES.map((p, idx) => (
                  <motion.span
                    key={idx}
                    aria-hidden="true"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: isActive ? p.duration * 0.65 : p.duration,
                      delay: p.delay,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    className="pointer-events-none absolute inset-0"
                  >
                    <span
                      className="absolute left-1/2 top-1/2 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.85)]"
                      style={{
                        width: p.size,
                        height: p.size,
                        backgroundColor: p.color,
                        transform: `translate(-50%, -50%) translateY(-${p.radius}px)`,
                        opacity: isActive ? 0.92 : 0.55,
                      }}
                    />
                  </motion.span>
                ))}

              {/* Central Breathing Glass Sphere */}
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        scale: isActive
                          ? [1, 1.09, 1]
                          : isCompleted
                            ? [1, 1.02, 1]
                            : [0.97, 1.03, 0.97],
                      }
                }
                transition={{
                  duration: isActive ? 1.8 : 3.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/75 shadow-[inset_0_2px_14px_rgba(255,255,255,0.9),0_14px_32px_rgba(121,87,232,0.22)] sm:h-28 sm:w-28"
                style={{
                  background: isCompleted
                    ? 'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #DCE8D5 42%, #86EFAC 82%, #3FB874 100%)'
                    : isActive
                      ? 'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #E9E0FF 35%, #9B7CF2 72%, #7957E8 100%)'
                      : 'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #EFEAFF 42%, #C4B5FD 78%, #A5B4FC 100%)',
                }}
              >
                {/* Glass specular highlight */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-3 h-6 w-10 -rotate-25 rounded-full bg-white/70 blur-[1px]"
                />
                {/* Inner luminous core */}
                <span
                  aria-hidden="true"
                  className={`h-5 w-5 rounded-full transition-all duration-500 ${
                    isActive
                      ? 'scale-110 bg-white shadow-[0_0_20px_rgba(255,255,255,0.95)]'
                      : isCompleted
                        ? 'bg-white/95 shadow-[0_0_12px_rgba(63,184,116,0.5)]'
                        : 'bg-white/85 shadow-[0_0_12px_rgba(255,255,255,0.8)]'
                  }`}
                />
              </motion.div>
            </div>
          </div>

          {/* PREMIUM 44-BAR MIRRORED AUDIO SPECTRUM */}
          <div
            aria-label="Simulated studio waveform"
            className="relative mt-2 flex h-32 flex-col items-center justify-center overflow-hidden rounded-2xl border border-[rgba(23,24,21,0.08)] bg-white/90 px-3 py-3 backdrop-blur-sm"
          >
            {/* Traveling Glow Pulse (Active State) */}
            <div
              ref={pulseRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 opacity-0 transition-opacity duration-500"
              style={{
                background:
                  'linear-gradient(90deg, transparent, rgba(121,87,232,0.14), rgba(147,197,253,0.16), transparent)',
              }}
            />

            {/* Main Upper Spectrum */}
            <div className="relative z-10 flex h-16 w-full items-end justify-center gap-[3px] sm:gap-1">
              {BAR_WIDTHS.map((widthPx, idx) => (
                <div
                  key={`m-${idx}`}
                  ref={(el) => {
                    mainBarRefs.current[idx] = el;
                  }}
                  className="rounded-full transition-colors duration-500"
                  style={{
                    width: widthPx,
                    height: '24%',
                    background: isCompleted
                      ? 'linear-gradient(180deg, #86EFAC 0%, #3FB874 100%)'
                      : isActive
                        ? 'linear-gradient(180deg, #93C5FD 0%, #7957E8 60%, #B79FF6 100%)'
                        : 'linear-gradient(180deg, #BAD9E6 0%, #B79FF6 65%, #D9CEF9 100%)',
                  }}
                />
              ))}
            </div>

            {/* Mirrored Reflection */}
            <div
              aria-hidden="true"
              className="relative z-10 mt-0.5 flex h-9 w-full items-start justify-center gap-[3px] opacity-25 sm:gap-1"
              style={{
                maskImage: 'linear-gradient(180deg, black 0%, transparent 95%)',
                WebkitMaskImage:
                  'linear-gradient(180deg, black 0%, transparent 95%)',
              }}
            >
              {BAR_WIDTHS.map((widthPx, idx) => (
                <div
                  key={`r-${idx}`}
                  ref={(el) => {
                    mirrorBarRefs.current[idx] = el;
                  }}
                  className="rounded-full"
                  style={{
                    width: widthPx,
                    height: '24%',
                    background: isCompleted
                      ? 'linear-gradient(0deg, #86EFAC 0%, #3FB874 100%)'
                      : 'linear-gradient(0deg, #93C5FD 0%, #7957E8 100%)',
                  }}
                />
              ))}
            </div>
          </div>

          {/* State 3 Completion Summary OR Floating Circular Mic Control */}
          {isCompleted ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 rounded-2xl border border-[#3FB874]/30 bg-[#DCE8D5]/55 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-display text-base font-medium text-[#171815]">
                    Challenge completed
                  </p>
                  <p className="text-xs text-[#171815]/70">
                    Simulated studio cadence preview finished • Ready for another take
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetChallenge}
                  className="inline-flex items-center gap-2 rounded-lg border-[1.4px] border-[#171815] bg-[#171815] px-4 py-2 text-xs font-medium text-[#FAF8F4] transition-colors hover:bg-transparent hover:text-[#171815]"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Replay Animation</span>
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                {/* Floating Circular Microphone Control */}
                <div className="group relative flex items-center justify-center">
                  {/* Concentric hover-reactive outer rings */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -inset-2.5 rounded-full border transition-all duration-300 ${
                      isActive
                        ? 'scale-110 border-[#7957E8]/40'
                        : 'border-[#7957E8]/20 group-hover:scale-110 group-hover:border-[#7957E8]/45'
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -inset-4 rounded-full border transition-all duration-500 ${
                      isActive
                        ? 'scale-105 border-[#BAD9E6]/50'
                        : 'border-[#BAD9E6]/25 group-hover:scale-110 group-hover:border-[#BAD9E6]/55'
                    }`}
                  />

                  {/* Click Ripple */}
                  <AnimatePresence>
                    {rippleKey > 0 && !prefersReducedMotion && (
                      <motion.span
                        key={rippleKey}
                        aria-hidden="true"
                        initial={{ scale: 0.9, opacity: 0.55 }}
                        animate={{ scale: 1.9, opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                        className="pointer-events-none absolute inset-0 rounded-full border border-[#7957E8]"
                      />
                    )}
                  </AnimatePresence>

                  <motion.button
                    type="button"
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    onClick={isActive ? finishEarly : startChallenge}
                    aria-label={
                      isActive
                        ? 'Stop challenge simulation'
                        : 'Start challenge simulation'
                    }
                    className={`relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border backdrop-blur-md transition-shadow duration-300 ${
                      isActive
                        ? 'border-[#7957E8] bg-[#171815] text-white shadow-[0_0_28px_rgba(121,87,232,0.45)]'
                        : 'border-white/25 bg-[#171815]/90 text-[#FAF8F4] shadow-[0_8px_24px_rgba(121,87,232,0.22)] group-hover:shadow-[0_10px_30px_rgba(121,87,232,0.38)]'
                    }`}
                  >
                    {/* Subtle glass light reflection */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-2 left-2 h-5 w-8 -rotate-12 rounded-full bg-white/20 blur-[1px]"
                    />
                    <AnimatePresence mode="wait" initial={false}>
                      {isActive ? (
                        <motion.span
                          key="stop"
                          initial={{ scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.6, opacity: 0 }}
                          transition={{ duration: 0.18 }}
                        >
                          <Square className="h-4 w-4 fill-current text-[#E9E0FF]" />
                        </motion.span>
                      ) : (
                        <motion.span
                          key="mic"
                          initial={{ scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.6, opacity: 0 }}
                          transition={{ duration: 0.18 }}
                        >
                          <Mic className="h-5 w-5 text-[#FAF8F4]" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </div>

                <div>
                  <p className="text-sm font-medium text-[#171815]">
                    {isActive ? 'Studio Active' : 'Studio Ready'}
                  </p>
                  <p className="text-xs text-[#77766F]">
                    {isActive
                      ? 'Visual-only AI audio core & spectrum active'
                      : 'Click Start Challenge to preview the 30s studio flow'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={isActive ? finishEarly : startChallenge}
                className="inline-flex h-11 items-center gap-2 rounded-lg border-[1.4px] border-[#171815] bg-transparent px-5 text-xs font-medium text-[#171815] transition-colors hover:bg-[#171815] hover:text-[#FAF8F4]"
              >
                {isActive ? 'Finish Preview' : 'Start Challenge'}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
