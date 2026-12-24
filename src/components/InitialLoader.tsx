import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface InitialLoaderProps {
  onReady?: () => void;
}

const PARTICLE_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export const InitialLoader: React.FC<InitialLoaderProps> = ({ onReady }) => {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(28);

  useEffect(() => {
    let active = true;
    const start = performance.now();

    const finishLoading = async () => {
      try {
        if (document.fonts?.ready) {
          await document.fonts.ready;
        }
      } catch {
        // Proceed if font readiness rejects
      }

      if (!active) return;
      setProgress(100);

      const elapsed = performance.now() - start;
      const remaining = Math.max(0, 620 - elapsed);

      window.setTimeout(() => {
        if (!active) return;
        setVisible(false);
        onReady?.();
      }, remaining);
    };

    const raf = requestAnimationFrame(() => {
      if (active) setProgress(76);
      void finishLoading();
    });

    return () => {
      active = false;
      cancelAnimationFrame(raf);
    };
  }, [onReady]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading InteractUp"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03, filter: 'blur(8px)' }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#F8F6FF] px-6"
        >
          {/* Moving Soft Background Light */}
          <motion.div
            aria-hidden="true"
            animate={{
              scale: [1, 1.14, 1],
              rotate: [0, 18, 0],
            }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(244,198,172,0.34),rgba(220,203,255,0.26),transparent_70%)]"
          />

          {/* Orbital Rings + Particle Assembly + Logo */}
          <div className="relative flex h-32 w-32 items-center justify-center">
            {/* Orbiting Particles */}
            {PARTICLE_ANGLES.map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              const startX = Math.cos(rad) * 76;
              const startY = Math.sin(rad) * 76;
              const endX = Math.cos(rad) * 48;
              const endY = Math.sin(rad) * 48;
              return (
                <motion.span
                  key={deg}
                  initial={{ x: startX, y: startY, opacity: 0, scale: 0 }}
                  animate={{
                    x: [startX, endX],
                    y: [startY, endY],
                    opacity: [0, 1, 0.75],
                    scale: [0, 1.2, 0.9],
                  }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.035,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`absolute h-2 w-2 rounded-full ${
                    idx % 2 === 0 ? 'bg-[#9075E8]' : 'bg-[#F3B9D0]'
                  }`}
                />
              );
            })}

            {/* Outer Glowing Orbital Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border-2 border-[#F4C6AC]/45 border-t-[#F3B9D0]"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-3 rounded-full border-2 border-[#9075E8]/25 border-b-[#9075E8]"
            />

            {/* Central Assembling Crystal Logo */}
            <motion.svg
              viewBox="0 0 48 48"
              className="relative h-14 w-14 drop-shadow-[0_8px_18px_rgba(144,117,232,0.25)]"
              initial={{ scale: 0.65, opacity: 0, rotate: -18 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
              fill="none"
            >
              <polygon
                points="24,5 41,24 24,43 7,24"
                stroke="#9075E8"
                strokeWidth="2.2"
                fill="rgba(220, 203, 255, 0.32)"
              />
              <polygon
                points="24,13 34,24 24,35 14,24"
                stroke="#F6A9A6"
                strokeWidth="1.6"
                fill="rgba(244, 198, 172, 0.28)"
              />
              <circle cx="24" cy="24" r="3.2" fill="#29253B" />
            </motion.svg>
          </div>

          {/* Smooth Wordmark Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.38, delay: 0.08 }}
            className="relative mt-6 text-center"
          >
            <h1 className="font-display text-2xl font-bold tracking-tight text-[#29253B]">
              Interact<span className="text-[#9075E8]">Up</span>
            </h1>
            <p className="mt-1 text-xs font-medium text-[#777386]">
              Preparing your student community space
            </p>
          </motion.div>

          {/* Animated Progress Indicator */}
          <div className="relative mt-5 h-1.5 w-48 overflow-hidden rounded-full bg-[#F5F0FF]">
            <motion.div
              initial={{ width: '16%' }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-[#9075E8] via-[#F3B9D0] to-[#F4C6AC]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
