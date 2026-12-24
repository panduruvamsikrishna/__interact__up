import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

type CursorVariant =
  | 'default'
  | 'nav'
  | 'button'
  | 'card'
  | 'link'
  | '3d'
  | 'grab'
  | 'text';

interface ClickBurst {
  id: number;
  x: number;
  y: number;
}

const BADGE_LABEL: Partial<Record<CursorVariant, string>> = {
  '3d': 'Drag 3D',
  card: 'Explore',
};

const SPARK_ANGLES = [45, 135, 225, 315];

const TARGET_SCALE: Record<CursorVariant, number> = {
  default: 1,
  nav: 1.24,
  button: 1.38,
  card: 1.48,
  link: 1.18,
  '3d': 1.5,
  grab: 1.28,
  text: 0.45,
};

export const CustomCursor: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [visible, setVisible] = useState(false);
  const [bursts, setBursts] = useState<ClickBurst[]>([]);

  const coreRef = useRef<HTMLDivElement | null>(null);
  const coreSvgRef = useRef<SVGSVGElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const spinRef = useRef<HTMLDivElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);
  const variantRef = useRef<CursorVariant>('default');
  const pressedRef = useRef(false);

  const syncCoreScale = () => {
    if (!coreSvgRef.current) return;
    const s = pressedRef.current
      ? 0.86
      : variantRef.current === 'button'
      ? 1.08
      : 1;
    coreSvgRef.current.style.transform = `translate(-2px, -2px) scale(${s})`;
  };

  useEffect(() => {
    variantRef.current = variant;
    syncCoreScale();
  }, [variant]);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('custom-cursor-active');
      return;
    }

    document.documentElement.classList.add('custom-cursor-active');

    let mouseX = -120;
    let mouseY = -120;
    let ringX = -120;
    let ringY = -120;
    let prevRingX = -120;
    let prevRingY = -120;
    let currentScale = 1;
    let spinAngle = 0;
    let spinSpeed = 0;
    let rafId = 0;
    let lastTime = performance.now();
    let isVisible = false;
    let leaveTimer: number | null = null;

    const resolveVariant = (target: EventTarget | null): CursorVariant => {
      if (!(target instanceof Element)) return 'default';
      const customEl = target.closest('[data-cursor]');
      if (customEl) {
        const val = customEl.getAttribute('data-cursor') as CursorVariant | null;
        if (val) return val;
      }
      if (target.closest('input, textarea, select')) return 'text';
      if (target.closest('button, [role="button"]')) return 'button';
      if (target.closest('a')) return 'link';
      return 'default';
    };

    const ensureLoop = () => {
      if (rafId === 0 && !document.hidden) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      if (document.hidden) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // Frame-rate independent exponential smoothing (ultra-snappy 1:1 tracking)
      const posFactor = 1 - Math.exp(-48 * dt);
      ringX += (mouseX - ringX) * posFactor;
      ringY += (mouseY - ringY) * posFactor;

      const vx = ringX - prevRingX;
      const vy = ringY - prevRingY;
      prevRingX = ringX;
      prevRingY = ringY;

      const speed = Math.min(18, Math.hypot(vx, vy));
      const angleDeg = (Math.atan2(vy, vx) * 180) / Math.PI;
      const stretchX = 1 + speed * 0.015;
      const stretchY = Math.max(0.82, 1 - speed * 0.009);

      const activeVar = variantRef.current;
      const desiredScale = pressedRef.current ? 0.78 : TARGET_SCALE[activeVar];
      const scaleFactor = 1 - Math.exp(-24 * dt);
      currentScale += (desiredScale - currentScale) * scaleFactor;

      const desiredSpinSpeed =
        activeVar === '3d' || activeVar === 'button' || activeVar === 'card'
          ? 95
          : activeVar === 'nav'
          ? 45
          : 0;
      spinSpeed += (desiredSpinSpeed - spinSpeed) * (1 - Math.exp(-12 * dt));
      spinAngle = (spinAngle + spinSpeed * dt) % 360;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) rotate(${angleDeg}deg) scale(${stretchX * currentScale}, ${stretchY * currentScale})`;
      }

      if (spinRef.current) {
        spinRef.current.style.transform = `rotate(${spinAngle}deg)`;
      }

      if (badgeRef.current) {
        badgeRef.current.style.transform = `translate3d(${ringX + 18}px, ${ringY + 20}px, 0)`;
      }

      const settled =
        !isVisible ||
        (Math.abs(mouseX - ringX) < 0.05 &&
          Math.abs(mouseY - ringY) < 0.05 &&
          Math.abs(desiredScale - currentScale) < 0.002 &&
          desiredSpinSpeed === 0 &&
          spinSpeed < 0.5);

      if (!settled) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      // Zero-lag direct DOM update on pointermove
      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      if (!isVisible) {
        isVisible = true;
        ringX = mouseX;
        ringY = mouseY;
        prevRingX = mouseX;
        prevRingY = mouseY;
        setVisible(true);
      }
      ensureLoop();
    };

    // Debounce returning to 'default' by 55ms so gliding between adjacent icons never flickers
    const onOver = (e: PointerEvent) => {
      const next = resolveVariant(e.target);
      if (leaveTimer) {
        window.clearTimeout(leaveTimer);
        leaveTimer = null;
      }
      if (next === 'default') {
        leaveTimer = window.setTimeout(() => {
          setVariant((prev) => (prev === 'default' ? prev : 'default'));
          ensureLoop();
        }, 55);
      } else {
        setVariant((prev) => (prev === next ? prev : next));
        ensureLoop();
      }
    };

    const onDown = (e: PointerEvent) => {
      pressedRef.current = true;
      syncCoreScale();
      ensureLoop();
      const id = Date.now() + Math.random();
      setBursts((prev) => [...prev.slice(-2), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 380);
    };

    const onUp = () => {
      pressedRef.current = false;
      syncCoreScale();
      ensureLoop();
    };

    const onLeave = () => {
      isVisible = false;
      setVisible(false);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      if (leaveTimer) window.clearTimeout(leaveTimer);
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const badgeText = BADGE_LABEL[variant];

  const ringBorder =
    variant === 'button'
      ? 'rgba(109, 74, 255, 0.85)'
      : variant === 'card'
      ? 'rgba(236, 111, 209, 0.85)'
      : variant === '3d'
      ? 'rgba(109, 74, 255, 0.85)'
      : 'rgba(109, 74, 255, 0.42)';

  const ringBg =
    variant === 'button'
      ? 'rgba(237, 233, 254, 0.28)'
      : variant === 'card'
      ? 'rgba(252, 231, 243, 0.25)'
      : variant === 'nav'
      ? 'rgba(237, 233, 254, 0.22)'
      : 'rgba(255, 255, 255, 0.1)';

  return createPortal(
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden"
    >
      {/* Click Ripple + 4 Radial Sparkle Particles */}
      <AnimatePresence>
        {bursts.map((b) => (
          <React.Fragment key={b.id}>
            <motion.div
              initial={{ scale: 0.2, opacity: 0.8 }}
              animate={{ scale: 2.2, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{
                left: b.x - 16,
                top: b.y - 16,
                width: 32,
                height: 32,
              }}
              className="fixed rounded-full border-2 border-[#6D4AFF]/75 bg-[#EC6FD1]/20"
            />
            {SPARK_ANGLES.map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <motion.span
                  key={`${b.id}-${deg}`}
                  initial={{ x: b.x - 2, y: b.y - 2, scale: 1, opacity: 1 }}
                  animate={{
                    x: b.x - 2 + Math.cos(rad) * 20,
                    y: b.y - 2 + Math.sin(rad) * 20,
                    scale: 0,
                    opacity: 0,
                  }}
                  transition={{ duration: 0.34, ease: 'easeOut' }}
                  className={`fixed h-1.5 w-1.5 rounded-full ${
                    idx % 2 === 0 ? 'bg-[#6D4AFF]' : 'bg-[#2DD4BF]'
                  }`}
                />
              );
            })}
          </React.Fragment>
        ))}
      </AnimatePresence>

      {/* Smooth Delta-Time Orbital Ring */}
      <div
        ref={ringRef}
        style={{
          opacity: visible && variant !== 'text' ? 1 : 0,
          willChange: 'transform, opacity',
        }}
        className="fixed left-0 top-0 transition-opacity duration-150"
      >
        <div
          ref={spinRef}
          style={{
            width: 34,
            height: 34,
            borderColor: ringBorder,
            backgroundColor: ringBg,
            willChange: 'transform',
          }}
          className="relative rounded-full border-[1.5px] shadow-[0_0_14px_rgba(109,74,255,0.12)]"
        >
          {(variant === 'button' || variant === '3d' || variant === 'card' || variant === 'nav') && (
            <>
              <span className="absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#6D4AFF]" />
              <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#2DD4BF]" />
            </>
          )}
        </div>
      </div>

      {/* Zero-Lag Precision Sculpted SVG Crystal Pointer */}
      <div
        ref={coreRef}
        style={{
          opacity: visible ? 1 : 0,
          willChange: 'transform, opacity',
        }}
        className="fixed left-0 top-0 transition-opacity duration-150"
      >
        {variant === 'text' ? (
          <div className="-translate-x-1/2 -translate-y-1/2 h-5 w-[2px] rounded-full bg-[#6D4AFF] shadow-[0_0_8px_rgba(109,74,255,0.5)]" />
        ) : (
          <svg
            ref={coreSvgRef}
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            style={{
              transform: `translate(-2px, -2px) scale(${
                variant === 'button' ? 1.08 : 1
              })`,
            }}
            className="drop-shadow-[0_2px_6px_rgba(26,20,51,0.22)]"
          >
            <defs>
              <linearGradient id="cursorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1A1433" />
                <stop offset="60%" stopColor="#6D4AFF" />
                <stop offset="100%" stopColor="#EC6FD1" />
              </linearGradient>
            </defs>
            <path
              d="M3.5 2.5L19.5 10.2L12.2 12.6L9.8 19.8L3.5 2.5Z"
              fill="url(#cursorGrad)"
              stroke="#FFFFFF"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>

      {/* Clean Context Pill Offset Below-Right */}
      <div
        ref={badgeRef}
        style={{
          opacity: visible && badgeText ? 1 : 0,
          willChange: 'transform, opacity',
        }}
        className="fixed left-0 top-0 transition-opacity duration-150"
      >
        {badgeText && (
          <span className="inline-flex items-center rounded-full border border-white/90 bg-white/95 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-[#1A1433] shadow-[0_6px_16px_rgba(109,74,255,0.14)]">
            {badgeText}
          </span>
        )}
      </div>
    </div>,
    document.body
  );
};
