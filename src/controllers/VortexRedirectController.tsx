import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FileText, MessageCircle, Play, Sparkles } from 'lucide-react';
import { useSound } from './SoundController';

export type VortexTargetKind = 'whatsapp' | 'form' | 'youtube';

interface VortexState {
  active: boolean;
  url: string;
  kind: VortexTargetKind;
  label: string;
}

interface VortexContextValue {
  redirectWithVortex: (url: string, kind: VortexTargetKind, label?: string) => void;
  stageRef: React.RefObject<HTMLDivElement | null>;
}

const VortexContext = createContext<VortexContextValue | null>(null);

export function useVortexRedirect() {
  const ctx = useContext(VortexContext);
  if (!ctx) {
    throw new Error('useVortexRedirect must be used inside VortexRedirectProvider');
  }
  return ctx;
}

const WIND_STREAKS = Array.from({ length: 24 }, (_, idx) => ({
  id: idx,
  angle: idx * 15,
  radius: 150 + (idx % 5) * 62,
  delay: (idx % 5) * 0.04,
  length: 30 + (idx % 4) * 16,
  isStar: idx % 3 === 0,
}));

const ORBIT_SPARKLES = [0, 60, 120, 180, 240, 300];

export const VortexRedirectProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const { playSound } = useSound();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const busyRef = useRef(false);

  const [vortex, setVortex] = useState<VortexState | null>(null);

  const redirectWithVortex = useCallback(
    (url: string, kind: VortexTargetKind, label?: string) => {
      if (busyRef.current) return;

      if (prefersReducedMotion) {
        playSound('importantAction');
        window.open(url, '_blank', 'noopener,noreferrer');
        return;
      }

      busyRef.current = true;
      playSound('vortexPortal');

      const resolvedLabel =
        label ??
        (kind === 'whatsapp'
          ? 'Entering InteractUp WhatsApp...'
          : kind === 'youtube'
          ? 'Launching on YouTube...'
          : 'Opening Application Form...');

      setVortex({ active: true, url, kind, label: resolvedLabel });

      // Swirl the entire website into the bright magical toofan center
      const stageEl = stageRef.current;
      if (stageEl) {
        stageEl.style.transition =
          'transform 1.02s cubic-bezier(0.55, 0.04, 0.68, 0.45), opacity 0.92s ease-in, border-radius 0.75s ease-in';
        stageEl.style.transformOrigin = '50% 50%';
        stageEl.style.willChange = 'transform, opacity';
        void stageEl.offsetWidth;
        stageEl.style.transform = 'scale(0.02) rotate(620deg)';
        stageEl.style.opacity = '0';
        stageEl.style.borderRadius = '999px';
      }

      window.setTimeout(() => {
        // Open without 'noopener' feature string so browsers return the WindowProxy when allowed
        // (passing 'noopener' always returns null per HTML spec, making blocked vs allowed indistinguishable).
        const popup = window.open(url, '_blank');
        if (popup) {
          popup.opener = null;
        } else {
          // Popup was blocked by the browser on deployed origin — fall back to direct navigation
          window.location.assign(url);
        }

        // Smoothly restore the website in-place without refreshing or resetting scroll
        window.setTimeout(() => {
          if (stageEl) {
            stageEl.style.transition = 'transform 0.42s ease-out, opacity 0.35s ease-out';
            stageEl.style.transform = 'scale(1) rotate(0deg)';
            stageEl.style.opacity = '1';
            stageEl.style.borderRadius = '0px';
            window.setTimeout(() => {
              stageEl.style.willChange = 'auto';
              stageEl.style.transition = '';
            }, 450);
          }
          setVortex(null);
          busyRef.current = false;
        }, 300);
      }, 880);
    },
    [prefersReducedMotion, playSound]
  );

  const isWhatsApp = vortex?.kind === 'whatsapp';
  const isYouTube = vortex?.kind === 'youtube';
  const primaryGlow = isWhatsApp
    ? '#3FB874'
    : isYouTube
    ? '#FF3B5C'
    : '#6D4AFF';
  const secondaryGlow = isWhatsApp
    ? '#2DD4BF'
    : isYouTube
    ? '#FB923C'
    : '#EC6FD1';
  const tertiaryGlow = isWhatsApp
    ? '#A7F3D0'
    : isYouTube
    ? '#FDE68A'
    : '#F4C6AC';

  return (
    <VortexContext.Provider value={{ redirectWithVortex, stageRef }}>
      {children}

      <AnimatePresence>
        {vortex?.active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            aria-live="polite"
            style={{
              background: isWhatsApp
                ? 'radial-gradient(circle at 50% 50%, rgba(250,248,244,0.97) 0%, rgba(217,247,232,0.92) 48%, rgba(237,233,254,0.9) 100%)'
                : isYouTube
                ? 'radial-gradient(circle at 50% 50%, rgba(250,248,244,0.97) 0%, rgba(255,228,230,0.92) 46%, rgba(254,215,170,0.9) 78%, rgba(248,220,199,0.88) 100%)'
                : 'radial-gradient(circle at 50% 50%, rgba(250,248,244,0.97) 0%, rgba(237,233,254,0.92) 46%, rgba(252,231,243,0.9) 76%, rgba(248,220,199,0.88) 100%)',
            }}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
          >
            {/* Radiant Pastel Light Burst Rays */}
            <motion.div
              initial={{ scale: 0.35, rotate: 0, opacity: 0 }}
              animate={{ scale: [0.4, 1.25, 1.5], rotate: 140, opacity: [0, 0.7, 0] }}
              transition={{ duration: 1.02, ease: 'easeOut' }}
              style={{
                background: `conic-gradient(from 0deg, transparent 0deg, ${primaryGlow}22 25deg, transparent 50deg, ${secondaryGlow}26 85deg, transparent 115deg, #F59E0B22 150deg, transparent 180deg, ${primaryGlow}22 210deg, transparent 245deg, ${secondaryGlow}26 285deg, transparent 325deg)`,
              }}
              className="pointer-events-none absolute h-[760px] w-[760px] rounded-full"
            />

            {/* 5 Concentric Counter-Rotating Magical Toofan Rings */}
            <motion.div
              initial={{ scale: 2.4, rotate: 0, opacity: 0.2 }}
              animate={{ scale: 0.14, rotate: 760, opacity: [0.25, 0.95, 0] }}
              transition={{ duration: 1.02, ease: [0.55, 0.05, 0.7, 0.45] }}
              style={{ borderColor: primaryGlow }}
              className="pointer-events-none absolute h-[620px] w-[620px] rounded-full border-[5px] border-dashed"
            />
            <motion.div
              initial={{ scale: 2.0, rotate: 0, opacity: 0.28 }}
              animate={{ scale: 0.12, rotate: -680, opacity: [0.35, 0.95, 0] }}
              transition={{ duration: 0.98, ease: [0.55, 0.05, 0.7, 0.45] }}
              style={{ borderColor: secondaryGlow }}
              className="pointer-events-none absolute h-[470px] w-[470px] rounded-full border-4 border-dotted"
            />
            <motion.div
              initial={{ scale: 1.6, rotate: 0, opacity: 0.35 }}
              animate={{ scale: 0.1, rotate: 580, opacity: [0.4, 1, 0] }}
              transition={{ duration: 0.94, ease: [0.55, 0.05, 0.7, 0.45] }}
              style={{ borderColor: tertiaryGlow }}
              className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border-[3px] border-dashed"
            />
            <motion.div
              initial={{ scale: 1.25, rotate: 0, opacity: 0.4 }}
              animate={{ scale: 0.08, rotate: -500, opacity: [0.45, 1, 0] }}
              transition={{ duration: 0.9, ease: [0.55, 0.05, 0.7, 0.45] }}
              style={{ borderColor: '#F59E0B' }}
              className="pointer-events-none absolute h-[220px] w-[220px] rounded-full border-2 border-dotted"
            />

            {/* 24 Spiraling Pastel Wind Streaks & Stardust Stars */}
            {WIND_STREAKS.map((streak) => (
              <motion.div
                key={streak.id}
                initial={{
                  rotate: streak.angle,
                  x: Math.cos((streak.angle * Math.PI) / 180) * streak.radius,
                  y: Math.sin((streak.angle * Math.PI) / 180) * streak.radius,
                  scale: 1.25,
                  opacity: 0.95,
                }}
                animate={{
                  rotate: streak.angle + 480,
                  x: 0,
                  y: 0,
                  scale: 0.18,
                  opacity: 0,
                }}
                transition={{
                  duration: 0.94,
                  delay: streak.delay,
                  ease: [0.55, 0.05, 0.68, 0.53],
                }}
                style={
                  streak.isStar
                    ? { backgroundColor: '#F59E0B' }
                    : {
                        width: streak.length,
                        background: `linear-gradient(90deg, ${primaryGlow}, ${secondaryGlow})`,
                      }
                }
                className={
                  streak.isStar
                    ? 'pointer-events-none absolute h-2.5 w-2.5 rotate-45 rounded-[2px] shadow-xs'
                    : 'pointer-events-none absolute h-1.5 rounded-full shadow-xs'
                }
              />
            ))}

            {/* Expanding Climax Portal Shockwave Ripple */}
            <motion.div
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{ scale: [0.2, 1.8, 2.8], opacity: [0, 0.85, 0] }}
              transition={{ duration: 0.52, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{ borderColor: primaryGlow }}
              className="pointer-events-none absolute h-32 w-32 rounded-full border-4"
            />

            {/* Luminous Pearl-White Center Portal Eye with Orbiting Sparkles */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: [0.68, 1.12, 1.24], opacity: [0, 1, 1] }}
              transition={{ duration: 0.98, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="relative flex items-center justify-center">
                {/* Orbiting Mini-Sparkles Around Portal Orb */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
                  className="pointer-events-none absolute h-28 w-28"
                >
                  {ORBIT_SPARKLES.map((deg, i) => {
                    const rad = (deg * Math.PI) / 180;
                    return (
                      <span
                        key={deg}
                        style={{
                          left: `${50 + Math.cos(rad) * 46}%`,
                          top: `${50 + Math.sin(rad) * 46}%`,
                          backgroundColor:
                            i % 3 === 0
                              ? primaryGlow
                              : i % 3 === 1
                              ? secondaryGlow
                              : '#F59E0B',
                        }}
                        className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-xs"
                      />
                    );
                  })}
                </motion.div>

                <div
                  style={{
                    boxShadow: `0 16px 44px ${primaryGlow}4D, 0 0 70px ${secondaryGlow}55`,
                    borderColor: `${primaryGlow}77`,
                  }}
                  className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 bg-[#FAF8F4] shadow-xl"
                >
                  {isWhatsApp ? (
                    <MessageCircle className="h-9 w-9 text-[#25A55F]" />
                  ) : isYouTube ? (
                    <Play className="ml-1 h-9 w-9 fill-[#FF3B5C] text-[#FF3B5C]" />
                  ) : (
                    <FileText className="h-9 w-9 text-[#6D4AFF]" />
                  )}
                </div>
              </div>

              <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[rgba(23,24,21,0.12)] bg-[#FAF8F4]/95 px-4 py-1.5 font-mono-tech text-xs font-semibold tracking-wide text-[#171815] shadow-md">
                <Sparkles className="h-3.5 w-3.5 text-[#6D4AFF]" />
                <span>{vortex.label}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </VortexContext.Provider>
  );
};
