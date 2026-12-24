import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import { useSound } from '../controllers/SoundController';

const LAMP_VISIBLE_MS = 10_000;
const GENIE_SHOW_MS = 4_000;
const GENIE_USED_KEY = 'interactup_genie_clicked_v1';
const SMOOTH_EASE = [0.16, 1, 0.3, 1] as const;

function hasUsedGenie(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(GENIE_USED_KEY) === '1';
  } catch {
    return false;
  }
}

const GENIE_SPARKLES = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2;
  const radius = 140 + (i % 4) * 55;
  const colors = ['#FDE68A', '#C4B5FD', '#F9A8D4', '#99F6E4', '#FFFFFF'];
  return {
    id: i,
    x: Math.cos(angle) * radius,
    y: Math.sin(angle) * radius - 20,
    size: 6 + (i % 3) * 4,
    delay: 0.25 + (i % 5) * 0.08,
    color: colors[i % colors.length],
  };
});

export const GenieLampCompanion: React.FC = () => {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const { playSound } = useSound();

  const [lampVisible, setLampVisible] = useState(false);
  const [genieOpen, setGenieOpen] = useState(false);
  const lampTimerRef = useRef<number | null>(null);
  const genieTimerRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (lampTimerRef.current) {
      window.clearTimeout(lampTimerRef.current);
      lampTimerRef.current = null;
    }
    if (genieTimerRef.current) {
      window.clearTimeout(genieTimerRef.current);
      genieTimerRef.current = null;
    }
  }, []);

  // Show the golden lamp only until the user clicks it once
  useEffect(() => {
    clearTimers();
    if (hasUsedGenie()) {
      setGenieOpen(false);
      setLampVisible(false);
      return;
    }
    setGenieOpen(false);
    setLampVisible(true);

    lampTimerRef.current = window.setTimeout(() => {
      setLampVisible(false);
    }, LAMP_VISIBLE_MS);

    return clearTimers;
  }, [location.pathname, clearTimers]);

  const closeGenie = useCallback(() => {
    if (genieTimerRef.current) {
      window.clearTimeout(genieTimerRef.current);
      genieTimerRef.current = null;
    }
    setGenieOpen(false);
    setLampVisible(false);
  }, []);

  const summonGenie = useCallback(() => {
    if (genieOpen) return;
    if (lampTimerRef.current) {
      window.clearTimeout(lampTimerRef.current);
      lampTimerRef.current = null;
    }
    try {
      window.localStorage.setItem(GENIE_USED_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    playSound('genieAppear');
    setGenieOpen(true);

    genieTimerRef.current = window.setTimeout(() => {
      closeGenie();
    }, GENIE_SHOW_MS);
  }, [genieOpen, playSound, closeGenie]);

  useEffect(() => {
    if (!genieOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeGenie();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [genieOpen, closeGenie]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <>
      {/* Bottom-Right Golden Genie Lamp (Visible for 10s per page) */}
      <AnimatePresence>
        {lampVisible && !genieOpen && (
          <motion.button
            key={`lamp-${location.pathname}`}
            type="button"
            aria-label="Summon Genie from Magic Lamp"
            onClick={summonGenie}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 26, scale: 0.75 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    y: [0, -6, 0],
                    scale: 1,
                  }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 22, scale: 0.75 }
            }
            transition={{
              duration: 0.45,
              ease: SMOOTH_EASE,
              y: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' },
            }}
            whileHover={{ scale: 1.09, rotate: -4 }}
            whileTap={{ scale: 0.94 }}
            className="group fixed bottom-5 right-5 z-[65] flex cursor-pointer flex-col items-center focus:outline-none sm:bottom-7 sm:right-7"
          >
            {/* Soft Golden Ambient Halo */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 rounded-full bg-gradient-to-tr from-[#F59E0B]/30 via-[#A855F7]/20 to-[#FDE68A]/35 opacity-80 transition-opacity duration-300 group-hover:opacity-100"
            />

            {/* Ornate Golden Aladdin Lamp SVG */}
            <div className="relative flex h-16 w-20 items-center justify-center sm:h-18 sm:w-22">
              {/* Rising Magical Wisp from Spout */}
              {!prefersReducedMotion && (
                <motion.span
                  aria-hidden="true"
                  animate={{ y: [-2, -10, -2], opacity: [0.45, 0.95, 0.45], scale: [0.85, 1.15, 0.85] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute right-0.5 top-2 h-3.5 w-3.5 rounded-full bg-gradient-to-tr from-[#A855F7] via-[#EC6FD1] to-[#FDE68A]"
                />
              )}

              <svg
                viewBox="0 0 120 76"
                fill="none"
                className="h-full w-full drop-shadow-[0_10px_18px_rgba(154,91,19,0.42)]"
              >
                <defs>
                  <linearGradient id="lampGoldBody" x1="18" y1="20" x2="98" y2="66" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFF3B8" />
                    <stop offset="32%" stopColor="#F5B942" />
                    <stop offset="72%" stopColor="#C87A19" />
                    <stop offset="100%" stopColor="#7C4308" />
                  </linearGradient>
                  <linearGradient id="lampGoldHighlight" x1="35" y1="28" x2="78" y2="48" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFBE6" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.1" />
                  </linearGradient>
                </defs>

                {/* Ornate Curved Handle */}
                <path
                  d="M34 36 C16 24, 10 42, 22 50 C28 54, 34 50, 32 45"
                  stroke="url(#lampGoldBody)"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Pedestal Base */}
                <path
                  d="M42 64 L72 64 L66 57 L48 57 Z"
                  fill="url(#lampGoldBody)"
                  stroke="#7C4308"
                  strokeWidth="1.2"
                />
                <ellipse cx="57" cy="65.5" rx="18" ry="3.5" fill="#9A5B13" />

                {/* Main Lamp Belly + Long Spout */}
                <path
                  d="M32 40 C32 30, 44 26, 58 26 C70 26, 84 32, 108 22 C112 20, 114 23, 109 27 C96 37, 84 55, 62 58 C44 60, 32 51, 32 40 Z"
                  fill="url(#lampGoldBody)"
                  stroke="#7C4308"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                {/* Specular Gold Rim Highlight */}
                <path
                  d="M40 37 C46 31, 62 31, 76 35"
                  stroke="url(#lampGoldHighlight)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                {/* Lid Dome & Finial */}
                <ellipse cx="56" cy="26" rx="11" ry="3.5" fill="#D98B26" stroke="#7C4308" strokeWidth="1" />
                <path
                  d="M49 25 C50 18, 62 18, 63 25 Z"
                  fill="url(#lampGoldBody)"
                  stroke="#7C4308"
                  strokeWidth="1.1"
                />
                <circle cx="56" cy="15.5" r="3" fill="#FFF3B8" stroke="#9A5B13" strokeWidth="1.1" />
              </svg>
            </div>

            <span className="mt-0.5 rounded-full border border-[#F59E0B]/40 bg-[#FAF8F4]/95 px-2.5 py-0.5 font-mono-tech text-[9px] font-bold uppercase tracking-[0.1em] text-[#7C4308] shadow-sm transition-colors group-hover:bg-[#7C4308] group-hover:text-[#FFF8E7]">
              Tap Lamp ✨
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Full-Screen Magical Genie Emergence & "Hi!" Greeting */}
      <AnimatePresence>
        {genieOpen && (
          <motion.div
            key="genie-stage"
            role="dialog"
            aria-modal="true"
            aria-label="Genie Greeting"
            onClick={closeGenie}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.38, ease: 'easeInOut' }}
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(243,232,255,0.95) 0%, rgba(167,139,250,0.88) 42%, rgba(76,29,149,0.88) 82%, rgba(30,27,75,0.92) 100%)',
            }}
            className="fixed inset-0 z-[110] flex items-center justify-center overflow-hidden select-none"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeGenie}
              aria-label="Close Genie"
              className="fixed right-6 top-6 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white transition-colors hover:bg-white hover:text-[#2E1065]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Crescent Moon & Starry Aura in Sky */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7, rotate: -20 }}
              animate={{ opacity: 0.9, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.7, ease: SMOOTH_EASE }}
              className="pointer-events-none absolute left-[12%] top-[12%] h-20 w-20 sm:h-24 sm:w-24"
            >
              <svg viewBox="0 0 80 80" fill="none" className="h-full w-full drop-shadow-[0_0_24px_rgba(253,230,138,0.8)]">
                <path
                  d="M48 12 C28 14, 16 32, 22 50 C27 64, 44 70, 58 63 C42 66, 30 54, 30 39 C30 25, 38 16, 48 12 Z"
                  fill="#FDE68A"
                />
              </svg>
            </motion.div>

            {/* Swirling Smoke Ribbon Trail from Bottom-Right Lamp -> Center */}
            <svg
              viewBox="0 0 1000 700"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <defs>
                <linearGradient id="genieSmokeGrad" x1="920" y1="640" x2="500" y2="320" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.95" />
                  <stop offset="45%" stopColor="#EC6FD1" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
                </linearGradient>
              </defs>
              <motion.path
                d="M 920 640 C 860 520, 740 590, 680 480 C 620 380, 560 440, 500 350"
                fill="none"
                stroke="url(#genieSmokeGrad)"
                strokeWidth="26"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: [0, 0.9, 0.45] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.95, ease: SMOOTH_EASE }}
              />
            </svg>

            {/* Orbiting Magical Sparkles */}
            {GENIE_SPARKLES.map((sp) => (
              <motion.span
                key={sp.id}
                initial={{ x: 0, y: 80, scale: 0, opacity: 0 }}
                animate={{
                  x: sp.x,
                  y: sp.y,
                  scale: [0, 1.3, 0.7, 0],
                  opacity: [0, 1, 0.8, 0],
                }}
                transition={{
                  duration: 2.2,
                  delay: sp.delay,
                  ease: SMOOTH_EASE,
                }}
                style={{
                  width: sp.size,
                  height: sp.size,
                  backgroundColor: sp.color,
                  boxShadow: `0 0 12px ${sp.color}`,
                }}
                className="pointer-events-none absolute rounded-full"
              />
            ))}

            {/* Center Genie Character + "Hi!" Greeting */}
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.16, y: 180, x: 160 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, y: 0, x: 0 }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.25, y: 160, x: 140 }
              }
              transition={{ duration: 0.82, ease: SMOOTH_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative z-20 flex flex-col items-center px-4 text-center"
            >
              {/* Floating "Hi!" Speech Bubble */}
              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.75 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.55, ease: SMOOTH_EASE }}
                className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#FDE68A]/70 bg-white/95 px-6 py-2.5 shadow-[0_14px_38px_rgba(76,29,149,0.35)]"
              >
                <Sparkles className="h-5 w-5 text-[#7C3AED]" />
                <span className="font-display text-2xl font-extrabold tracking-tight text-[#2E1065] sm:text-3xl">
                  Hi!
                </span>
                <span className="text-sm font-semibold text-[#5B21B6]">
                  Welcome to InteractUp ✨
                </span>
              </motion.div>

              {/* Stylized Genie SVG Emerging from Swirling Smoke */}
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [0, -10, 0] }
                }
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative h-64 w-64 sm:h-80 sm:w-80"
              >
                <svg
                  viewBox="0 0 260 280"
                  fill="none"
                  className="h-full w-full drop-shadow-[0_20px_42px_rgba(46,16,101,0.45)]"
                >
                  <defs>
                    <linearGradient id="genieSkin" x1="80" y1="40" x2="180" y2="190" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#A78BFA" />
                      <stop offset="55%" stopColor="#7C3AED" />
                      <stop offset="100%" stopColor="#4C1D95" />
                    </linearGradient>
                    <linearGradient id="genieTail" x1="130" y1="160" x2="185" y2="275" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.95" />
                      <stop offset="55%" stopColor="#A855F7" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#FDE68A" stopOpacity="0.15" />
                    </linearGradient>
                    <linearGradient id="genieVest" x1="90" y1="110" x2="170" y2="175" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#6D28D9" />
                      <stop offset="100%" stopColor="#3B0764" />
                    </linearGradient>
                  </defs>

                  {/* Swirling Magical Smoke Tail */}
                  <path
                    d="M100 175 C95 215, 145 215, 155 240 C165 262, 195 265, 215 274 C170 278, 128 265, 118 242 C105 212, 165 210, 160 175 Z"
                    fill="url(#genieTail)"
                  />

                  {/* Waving Left Arm */}
                  <motion.g
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { rotate: [0, 18, -8, 18, 0] }
                    }
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transformOrigin: '92px 128px' }}
                  >
                    <path
                      d="M95 128 C70 116, 52 94, 48 76"
                      stroke="url(#genieSkin)"
                      strokeWidth="18"
                      strokeLinecap="round"
                    />
                    <rect x="44" y="84" width="14" height="8" rx="3" transform="rotate(-14 44 84)" fill="#F59E0B" />
                    <circle cx="45" cy="72" r="10" fill="#A78BFA" />
                  </motion.g>

                  {/* Right Welcoming Arm */}
                  <path
                    d="M165 128 C190 118, 206 102, 214 86"
                    stroke="url(#genieSkin)"
                    strokeWidth="18"
                    strokeLinecap="round"
                  />
                  <rect x="199" y="90" width="14" height="8" rx="3" transform="rotate(24 199 90)" fill="#F59E0B" />
                  <circle cx="217" cy="82" r="10" fill="#A78BFA" />

                  {/* Torso & Royal Gold-Trimmed Vest */}
                  <path
                    d="M94 114 C94 104, 166 104, 166 114 L158 175 C140 184, 120 184, 102 175 Z"
                    fill="url(#genieVest)"
                    stroke="#FDE68A"
                    strokeWidth="2.5"
                  />
                  {/* Golden Sash */}
                  <path
                    d="M101 168 Q130 180 159 168 L156 178 Q130 190 104 178 Z"
                    fill="#F59E0B"
                  />

                  {/* Head & Friendly Smile */}
                  <circle cx="130" cy="80" r="26" fill="url(#genieSkin)" />
                  <circle cx="103" cy="84" r="4.5" stroke="#FDE68A" strokeWidth="2.5" />
                  <circle cx="157" cy="84" r="4.5" stroke="#FDE68A" strokeWidth="2.5" />
                  <path d="M117 77 Q121 73 125 77" stroke="#1E1B4B" strokeWidth="2.6" strokeLinecap="round" />
                  <path d="M135 77 Q139 73 143 77" stroke="#1E1B4B" strokeWidth="2.6" strokeLinecap="round" />
                  <path d="M120 88 Q130 97 140 88" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
                  <path d="M126 102 L130 112 L134 102 Z" fill="#3B0764" />

                  {/* Jeweled Turban & Feather */}
                  <path
                    d="M128 32 C122 14, 138 8, 146 22 C136 24, 132 30, 132 38 Z"
                    fill="#F9A8D4"
                  />
                  <path
                    d="M100 66 C100 40, 160 40, 160 66 C148 56, 112 56, 100 66 Z"
                    fill="#8B5CF6"
                    stroke="#FDE68A"
                    strokeWidth="2"
                  />
                  <circle cx="130" cy="52" r="5.5" fill="#F43F5E" stroke="#FDE68A" strokeWidth="2" />
                </svg>
              </motion.div>

              <p className="mt-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-white/80">
                Tap anywhere to continue
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>,
    document.body
  );
};
