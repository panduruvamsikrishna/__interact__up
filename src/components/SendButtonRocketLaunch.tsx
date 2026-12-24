import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Send, Sparkles } from 'lucide-react';
import { MotionButton } from './motion/MotionButton';

interface SendButtonRocketLaunchProps {
  launchKey: number;
  isLaunching: boolean;
  isDelivered: boolean;
}

interface LaunchCoords {
  startX: number;
  startY: number;
  centerX: number;
  centerY: number;
}

const STAR_SPARKLES = Array.from({ length: 20 }, (_, i) => {
  const angle = (i / 20) * Math.PI * 2 + (i % 3) * 0.09;
  const dist = 170 + ((i * 67) % 240);
  const colors = ['#9075E8', '#58B8A2', '#F4C6AC', '#B79FF6', '#FFFFFF', '#F3B9D0'];
  return {
    id: i,
    tx: Math.cos(angle) * dist,
    ty: Math.sin(angle) * dist + 14,
    size: 12 + (i % 4) * 5,
    delay: (i % 4) * 0.03,
    duration: 1.25 + (i % 3) * 0.22,
    spin: (i % 2 === 0 ? 1 : -1) * (90 + (i % 3) * 45),
    color: colors[i % colors.length],
  };
});

const STARDUST_MOTES = Array.from({ length: 22 }, (_, i) => {
  const angle = ((i + 0.5) / 22) * Math.PI * 2;
  const dist = 85 + ((i * 41) % 210);
  const colors = ['#E9E0FF', '#C7EBDD', '#F4C6AC', '#9075E8', '#58B8A2', '#FFFFFF'];
  return {
    id: i,
    tx: Math.cos(angle) * dist,
    ty: Math.sin(angle) * dist + 34,
    size: 4 + (i % 3) * 2.5,
    delay: 0.06 + (i % 5) * 0.04,
    duration: 1.45 + (i % 4) * 0.2,
    color: colors[i % colors.length],
  };
});

const LIGHT_RAYS = Array.from({ length: 12 }, (_, i) => ({
  deg: i * 30 + (i % 2 === 0 ? 0 : 8),
  length: i % 2 === 0 ? 150 : 105,
  color: i % 3 === 0 ? '#9075E8' : i % 3 === 1 ? '#58B8A2' : '#F4C6AC',
  delay: (i % 3) * 0.025,
}));

export const SendButtonRocketLaunch: React.FC<
  SendButtonRocketLaunchProps
> = ({ launchKey, isLaunching, isDelivered }) => {
  const prefersReducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState<LaunchCoords | null>(null);
  const [showOverlay, setShowOverlay] = useState(false);

  useEffect(() => {
    if (!launchKey || prefersReducedMotion) return;

    const rect = wrapperRef.current?.getBoundingClientRect();
    const startX = rect ? rect.left + rect.width / 2 : window.innerWidth * 0.75;
    const startY = rect ? rect.top + rect.height / 2 : window.innerHeight * 0.75;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    setCoords({ startX, startY, centerX, centerY });
    setShowOverlay(true);

    const hideTimer = window.setTimeout(() => {
      setShowOverlay(false);
    }, 3400);

    return () => {
      window.clearTimeout(hideTimer);
    };
  }, [launchKey, prefersReducedMotion]);

  // Build 48-point Archimedean circular spiral from Send button -> screen center
  const spiral = useMemo(() => {
    if (!coords) return null;
    const steps = 48;
    const r0 = Math.max(
      140,
      Math.hypot(coords.startX - coords.centerX, coords.startY - coords.centerY)
    );
    const theta0 = Math.atan2(
      coords.startY - coords.centerY,
      coords.startX - coords.centerX
    );
    const totalSpin = Math.PI * 2 * 2.15; // 2.15 full circles spiraling inward

    const xs: number[] = [];
    const ys: number[] = [];
    const scales: number[] = [];
    const opacities: number[] = [];
    const rots: number[] = [];
    const times: number[] = [];

    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const r = r0 * Math.pow(1 - u, 1.05);
      const theta = theta0 + u * totalSpin;
      const x = coords.centerX + r * Math.cos(theta);
      const y = coords.centerY + r * Math.sin(theta);
      xs.push(x);
      ys.push(y);
      scales.push(u < 0.08 ? 0.55 + (u / 0.08) * 0.55 : u > 0.92 ? 1.15 - ((u - 0.92) / 0.08) * 0.9 : 1.1);
      opacities.push(u < 0.05 ? u / 0.05 : u > 0.96 ? (1 - u) / 0.04 : 1);
      times.push(u);
    }

    // Continuous tangent angles so rotation never jumps across +/-180
    let prevDeg = 0;
    for (let i = 0; i <= steps; i++) {
      const nextIdx = Math.min(steps, i + 1);
      const prevIdx = Math.max(0, i - 1);
      const vx = xs[nextIdx] - xs[prevIdx];
      const vy = ys[nextIdx] - ys[prevIdx];
      let deg = (Math.atan2(vy, vx) * 180) / Math.PI + 90;
      if (i > 0) {
        while (deg - prevDeg > 180) deg -= 360;
        while (deg - prevDeg < -180) deg += 360;
      }
      prevDeg = deg;
      rots.push(deg);
    }

    const path = xs
      .map((x, i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${ys[i].toFixed(1)}`)
      .join(' ');

    return { xs, ys, scales, opacities, rots, times, path };
  }, [coords]);

  return (
    <div ref={wrapperRef} className="relative inline-flex items-center justify-center">
      {/* Button compression & spring release */}
      <motion.div
        animate={
          launchKey > 0 && isLaunching && !prefersReducedMotion
            ? { scale: [1, 0.91, 1.04, 1] }
            : { scale: 1 }
        }
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      >
        <MotionButton
          type="submit"
          variant="secondary"
          className={`px-3.5 py-2 transition-colors duration-300 ${
            isDelivered
              ? 'border-[#58B8A2]/60 bg-[#C7EBDD]/55 text-[#226B59]'
              : isLaunching
                ? 'pointer-events-none opacity-90'
                : ''
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            {isDelivered ? (
              <motion.span
                key="done"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className="inline-flex items-center gap-1.5"
              >
                <Check className="h-3.5 w-3.5 text-[#226B59]" strokeWidth={2.6} />
                <span>Launched</span>
              </motion.span>
            ) : (
              <motion.span
                key="send"
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.85, opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="inline-flex items-center gap-1.5"
              >
                <Send className="h-3.5 w-3.5 text-[#9075E8]" />
                <span>Send</span>
              </motion.span>
            )}
          </AnimatePresence>
        </MotionButton>
      </motion.div>

      {/* Full-Viewport Paper Rocket Circular Spiral & Center-Page Celebration Blast */}
      {typeof document !== 'undefined' &&
        showOverlay &&
        coords &&
        spiral &&
        !prefersReducedMotion &&
        createPortal(
          <div
            key={`portal-launch-${launchKey}`}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
          >
            {/* Full-page soft pastel aurora wash on blast */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: [0, 0.55, 0], scale: [0.85, 1.12, 1.2] }}
              transition={{ duration: 1.75, delay: 1.44, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 50%, rgba(233, 224, 255, 0.85) 0%, rgba(199, 235, 221, 0.55) 32%, rgba(244, 213, 194, 0.35) 55%, rgba(250, 248, 244, 0) 80%)',
              }}
            />

            {/* Circular Spiral Ribbon Trail from Send Button -> Center */}
            <svg className="absolute inset-0 h-full w-full overflow-visible">
              <motion.path
                d={spiral.path}
                fill="none"
                stroke="url(#fullPageTrailGrad)"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{
                  pathLength: [0, 1, 1],
                  opacity: [0, 0.85, 0],
                }}
                transition={{
                  duration: 1.65,
                  delay: 0.04,
                  times: [0, 0.82, 1],
                  ease: 'linear',
                }}
              />
              <defs>
                <linearGradient
                  id="fullPageTrailGrad"
                  x1={coords.startX}
                  y1={coords.startY}
                  x2={coords.centerX}
                  y2={coords.centerY}
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="rgba(88, 184, 162, 0)" />
                  <stop offset="45%" stopColor="#58B8A2" />
                  <stop offset="85%" stopColor="#9075E8" />
                  <stop offset="100%" stopColor="#E9E0FF" />
                </linearGradient>
              </defs>
            </svg>

            {/* Origami Paper Rocket forming circles inward -> Screen Center */}
            <motion.div
              initial={{
                x: spiral.xs[0],
                y: spiral.ys[0],
                scale: 0.55,
                opacity: 0,
                rotate: spiral.rots[0],
              }}
              animate={{
                x: spiral.xs,
                y: spiral.ys,
                scale: spiral.scales,
                opacity: spiral.opacities,
                rotate: spiral.rots,
              }}
              transition={{
                duration: 1.46,
                delay: 0.04,
                times: spiral.times,
                ease: 'linear',
              }}
              className="absolute -ml-6 -mt-6 h-12 w-12 drop-shadow-[0_10px_22px_rgba(144,117,232,0.42)]"
            >
              <svg viewBox="0 0 40 40" fill="none" className="h-full w-full">
                <motion.path
                  d="M17 31 L20 39 L23 31 Z"
                  fill="url(#fpExhaust)"
                  animate={{ scaleY: [0.85, 1.35, 0.9] }}
                  transition={{ duration: 0.14, repeat: Infinity }}
                  style={{ transformOrigin: '20px 31px' }}
                />
                <path
                  d="M20 3 L6 31 L16.5 27.5 Z"
                  fill="#FAF8F4"
                  stroke="#9075E8"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                <path
                  d="M20 3 L34 31 L23.5 27.5 Z"
                  fill="#F2EEFF"
                  stroke="#9075E8"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                <path
                  d="M20 3 L16.5 27.5 L20 33 L23.5 27.5 Z"
                  fill="#C7EBDD"
                  stroke="#58B8A2"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <defs>
                  <linearGradient
                    id="fpExhaust"
                    x1="20"
                    y1="31"
                    x2="20"
                    y2="39"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#9075E8" />
                    <stop offset="55%" stopColor="#58B8A2" />
                    <stop offset="100%" stopColor="transparent" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>

            {/* Center-Page Blast: Triple Shockwaves + 12 Light Rays + 20 4-Point Star Sparkles + 22 Twinkling Motes */}
            <div
              className="absolute"
              style={{ left: coords.centerX, top: coords.centerY }}
            >
              {/* Shockwave Ring 1 (Pearl White) */}
              <motion.span
                initial={{ scale: 0.08, opacity: 0 }}
                animate={{ scale: [0.08, 2.2, 3.2], opacity: [0, 0.9, 0] }}
                transition={{ duration: 1.0, delay: 1.44, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -left-24 -top-24 h-48 w-48 rounded-full border-2 border-white/90 shadow-[0_0_24px_rgba(255,255,255,0.8)]"
              />
              {/* Shockwave Ring 2 (Lavender) */}
              <motion.span
                initial={{ scale: 0.08, opacity: 0 }}
                animate={{ scale: [0.08, 2.0, 2.9], opacity: [0, 0.75, 0] }}
                transition={{ duration: 1.2, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -left-24 -top-24 h-48 w-48 rounded-full border-2 border-[#9075E8]/65"
              />
              {/* Shockwave Ring 3 (Mint) */}
              <motion.span
                initial={{ scale: 0.08, opacity: 0 }}
                animate={{ scale: [0.08, 1.7, 2.5], opacity: [0, 0.7, 0] }}
                transition={{ duration: 1.35, delay: 1.56, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -left-24 -top-24 h-48 w-48 rounded-full border-[1.5px] border-[#58B8A2]/65"
              />

              {/* Luminous Core Flash */}
              <motion.span
                initial={{ scale: 0.2, opacity: 0 }}
                animate={{ scale: [0.2, 2.6, 0.7], opacity: [0, 0.95, 0] }}
                transition={{ duration: 0.85, delay: 1.44, ease: 'easeOut' }}
                className="absolute -left-16 -top-16 h-32 w-32 rounded-full bg-gradient-to-br from-white via-[#E9E0FF] to-[#C7EBDD] blur-md"
              />

              {/* 12 Tapered Radial Light Rays */}
              {LIGHT_RAYS.map((ray, idx) => (
                <div
                  key={`ray-${idx}`}
                  className="absolute left-0 top-0"
                  style={{ transform: `rotate(${ray.deg}deg)` }}
                >
                  <motion.span
                    initial={{ scaleY: 0, opacity: 0, y: -12 }}
                    animate={{
                      scaleY: [0, 1.15, 0.2],
                      opacity: [0, 0.85, 0],
                      y: [-12, -ray.length * 0.65, -ray.length],
                    }}
                    transition={{
                      duration: 0.9,
                      delay: 1.46 + ray.delay,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="block w-[2.5px] rounded-full"
                    style={{
                      height: ray.length * 0.55,
                      marginLeft: -1.25,
                      background: `linear-gradient(180deg, ${ray.color}, transparent)`,
                      transformOrigin: 'center bottom',
                    }}
                  />
                </div>
              ))}

              {/* 20 Crisp 4-Pointed Star Sparkles */}
              {STAR_SPARKLES.map((sp) => (
                <motion.svg
                  key={`star-${sp.id}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  initial={{ x: 0, y: 0, scale: 0, opacity: 0, rotate: 0 }}
                  animate={{
                    x: sp.tx,
                    y: sp.ty,
                    scale: [0, 1.25, 0.9, 0],
                    opacity: [0, 1, 0.85, 0],
                    rotate: sp.spin,
                  }}
                  transition={{
                    duration: sp.duration,
                    delay: 1.45 + sp.delay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="absolute drop-shadow-[0_0_8px_rgba(255,255,255,0.85)]"
                  style={{
                    width: sp.size,
                    height: sp.size,
                    marginLeft: -sp.size / 2,
                    marginTop: -sp.size / 2,
                  }}
                >
                  <path
                    d="M12 0 C13.2 8 16 10.8 24 12 C16 13.2 13.2 16 12 24 C10.8 16 8 13.2 0 12 C8 10.8 10.8 8 12 0 Z"
                    fill={sp.color}
                  />
                </motion.svg>
              ))}

              {/* 22 Twinkling Floating Stardust Motes */}
              {STARDUST_MOTES.map((m) => (
                <motion.span
                  key={`mote-${m.id}`}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                  animate={{
                    x: m.tx,
                    y: m.ty,
                    scale: [0, 1.3, 0.6, 1, 0],
                    opacity: [0, 0.95, 0.45, 0.9, 0],
                  }}
                  transition={{
                    duration: m.duration,
                    delay: 1.48 + m.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute rounded-full"
                  style={{
                    width: m.size,
                    height: m.size,
                    marginLeft: -m.size / 2,
                    marginTop: -m.size / 2,
                    backgroundColor: m.color,
                    boxShadow: `0 0 10px ${m.color}`,
                  }}
                />
              ))}

              {/* Center Celebration Badge with Glass Sheen */}
              <motion.div
                initial={{ scale: 0.7, y: 12, opacity: 0 }}
                animate={{
                  scale: [0.7, 1.04, 1, 0.96],
                  y: [12, 0, 0, -14],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 1.7,
                  delay: 1.5,
                  times: [0, 0.22, 0.78, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative -translate-x-1/2 -translate-y-1/2 overflow-hidden whitespace-nowrap rounded-2xl border border-[#9075E8]/25 bg-[#FAF8F4]/95 px-6 py-4 text-center shadow-[0_20px_50px_rgba(41,37,59,0.16)] backdrop-blur-md"
              >
                <motion.span
                  aria-hidden="true"
                  initial={{ x: '-120%' }}
                  animate={{ x: '220%' }}
                  transition={{ duration: 0.9, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent"
                />
                <div className="relative mx-auto mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-[#C7EBDD]/60 px-3 py-1 text-[11px] font-semibold tracking-[0.08em] text-[#226B59]">
                  <Sparkles className="h-3 w-3 text-[#58B8A2]" />
                  <span>IDEA LAUNCHED!</span>
                </div>
                <p className="relative font-display text-base font-semibold text-[#29253B]">
                  Your idea is ready to make an impact
                </p>
              </motion.div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
