import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Compass,
  HeartHandshake,
  Mic,
  Orbit,
  Sparkles,
} from 'lucide-react';
import { NAV_DESTINATIONS } from '../config/navigation';
import { DESTINATION_CONTENT } from '../config/destinationContent';
import { WHATSAPP_GROUP_URL } from '../config/externalLinks';
import { useIconSoundManager } from '../controllers/SoundController';
import { useVortexRedirect } from '../controllers/VortexRedirectController';
import { HeroOrbitalScene } from '../components/HeroOrbitalScene';
import { ThreeSceneVisual } from '../components/ThreeSceneVisual';
import { CentralizedApplicationPortal } from '../components/CentralizedApplicationPortal';
import { AnimatedActionIcon } from '../components/icons/AnimatedActionIcon';
import { AnimatedCounter } from '../components/motion/AnimatedCounter';
import { ScrollReveal } from '../components/motion/ScrollReveal';
import { useBookReader } from '../components/book/BookReaderProvider';

const HomeLoungeEcosystemSections = lazy(() =>
  import('../components/HomeLoungeEcosystemSections').then((m) => ({
    default: m.HomeLoungeEcosystemSections,
  }))
);

interface HeroSlot {
  word: string;
  iconUrl: string;
  tint: string;
  baseFrom: string;
  baseTo: string;
  glow1: string;
  glow2: string;
}

const HERO_SLOTS: HeroSlot[] = [
  {
    word: 'Speak',
    iconUrl:
      'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/83de7c35-dd91-4e56-bfb8-0ffafc83d0e0.webp',
    tint: '#E9C22E',
    baseFrom: '#F2ECDF',
    baseTo: '#F4EBC6',
    glow1: 'rgba(246, 222, 104, 0.78)',
    glow2: 'rgba(246, 222, 104, 0.36)',
  },
  {
    word: 'Connect',
    iconUrl:
      'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/4d952211-0474-48cc-af48-58f68b3b7525.webp',
    tint: '#F2772F',
    baseFrom: '#F8DCC7',
    baseTo: '#F9CBA9',
    glow1: 'rgba(249, 150, 84, 0.78)',
    glow2: 'rgba(249, 150, 84, 0.38)',
  },
  {
    word: 'Lead',
    iconUrl:
      'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/e2e91fca-5b3f-4e0e-a437-8a581592e407.webp',
    tint: '#3FB874',
    baseFrom: '#E9EBE0',
    baseTo: '#DFE9D4',
    glow1: 'rgba(150, 206, 150, 0.80)',
    glow2: 'rgba(150, 206, 150, 0.38)',
  },
  {
    word: 'Create',
    iconUrl:
      'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/6b32bb47-4ad6-4938-a637-c997b373c68b.webp',
    tint: '#C564C4',
    baseFrom: '#F0E4E6',
    baseTo: '#ECD6E2',
    glow1: 'rgba(222, 150, 200, 0.78)',
    glow2: 'rgba(222, 150, 200, 0.38)',
  },
];

const SLOT_DURATION = 1750; // ms
const TOTAL_CYCLE = SLOT_DURATION * HERO_SLOTS.length; // 7000 ms
const ENTER_MS = 500;
const ICON_DELAY_MS = 60;
const LEAVE_MS = 420;
const COLOR_FADE_HALF = 385; // 0.77s window straddling each word change

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInCubic = (t: number) => t * t * t;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export const HomeLoungePage: React.FC = () => {
  const { redirectWithVortex } = useVortexRedirect();
  const { playIconSound } = useIconSoundManager();
  const { openBook } = useBookReader();
  const prefersReducedMotion = useReducedMotion();
  const [joined, setJoined] = useState(false);

  // Refs driven by one unified Web Animation clock
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const clockRef = useRef<Animation | null>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const iconWrapRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const primaryCtaRef = useRef<HTMLAnchorElement | null>(null);

  const content = DESTINATION_CONTENT['home-lounge'];
  const featured = content.cards[0];
  const secondaryCards = content.cards.slice(1);

  const handleJoin = () => {
    setJoined(true);
    window.setTimeout(() => setJoined(false), 1800);
    redirectWithVortex(
      WHATSAPP_GROUP_URL,
      'whatsapp',
      'Entering InteractUp WhatsApp...'
    );
  };

  useEffect(() => {
    if (prefersReducedMotion) {
      // Static "Connect" state when reduced motion is preferred
      HERO_SLOTS.forEach((_, idx) => {
        const layer = layerRefs.current[idx];
        const word = wordRefs.current[idx];
        const icon = iconWrapRefs.current[idx];
        const active = idx === 1;
        if (layer) layer.style.opacity = active ? '1' : '0';
        if (word) {
          word.style.opacity = active ? '1' : '0';
          word.style.transform = 'none';
          word.style.filter = 'none';
        }
        if (icon) {
          icon.style.opacity = active ? '1' : '0';
          icon.style.transform = 'none';
        }
      });
      return;
    }

    // Single Web Animation clock
    const dummy = document.createElement('div');
    const anim = dummy.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 1000 * 60 * 60,
      iterations: Infinity,
    });
    clockRef.current = anim;

    let rafId = 0;
    let inView = true;
    let disposed = false;
    let lastTick = 0;
    let prevHoldingCreate = false;

    const startLoop = () => {
      if (disposed || rafId !== 0 || !inView || document.hidden) return;
      anim.play();
      rafId = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      anim.pause();
    };

    const tick = (now = performance.now()) => {
      rafId = 0;
      if (disposed || !inView || document.hidden) return;
      const rawTime = Number(anim.currentTime ?? 0);
      const cycleTime = ((rawTime % TOTAL_CYCLE) + TOTAL_CYCLE) % TOTAL_CYCLE;
      const activeIdx = Math.floor(cycleTime / SLOT_DURATION);
      const slotProgress = cycleTime - activeIdx * SLOT_DURATION;

      const inTransition =
        slotProgress < ENTER_MS + ICON_DELAY_MS + 100 ||
        slotProgress > SLOT_DURATION - LEAVE_MS - 100;
      if (!inTransition && now - lastTick < 32) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      lastTick = now;

      // Ambient idle float
      const floatY = Math.sin(rawTime * 0.0024) * 0.028; // em
      const floatRot = Math.cos(rawTime * 0.0019) * 3; // deg

      // Gradient layer crossfade & drift
      HERO_SLOTS.forEach((_, idx) => {
        const layer = layerRefs.current[idx];
        if (!layer) return;

        // Crossfade opacity over 0.77s straddling each boundary
        let alpha = 0;
        if (idx === activeIdx) {
          if (slotProgress < COLOR_FADE_HALF) {
            alpha = 0.5 + 0.5 * (slotProgress / COLOR_FADE_HALF);
          } else if (slotProgress > SLOT_DURATION - COLOR_FADE_HALF) {
            const rem = SLOT_DURATION - slotProgress;
            alpha = 0.5 + 0.5 * (rem / COLOR_FADE_HALF);
          } else {
            alpha = 1;
          }
        } else {
          const prevIdx = (activeIdx - 1 + HERO_SLOTS.length) % HERO_SLOTS.length;
          const nextIdx = (activeIdx + 1) % HERO_SLOTS.length;
          if (idx === prevIdx && slotProgress < COLOR_FADE_HALF) {
            alpha = 0.5 * (1 - slotProgress / COLOR_FADE_HALF);
          } else if (idx === nextIdx && slotProgress > SLOT_DURATION - COLOR_FADE_HALF) {
            const intoNext = slotProgress - (SLOT_DURATION - COLOR_FADE_HALF);
            alpha = 0.5 * (intoNext / COLOR_FADE_HALF);
          }
        }
        const clampedAlpha = clamp01(alpha);
        layer.style.opacity = clampedAlpha.toFixed(3);
        if (clampedAlpha > 0.001) {
          const driftX = Math.sin(rawTime * 0.00045 + idx * 1.4) * 2.2;
          const driftY = Math.cos(rawTime * 0.00038 + idx * 1.1) * 1.6;
          layer.style.transform = `scale(1.08) translate3d(${driftX.toFixed(2)}%, ${driftY.toFixed(2)}%, 0)`;
        }
      });

      // Word & Icon enter/leave
      HERO_SLOTS.forEach((_, idx) => {
        const word = wordRefs.current[idx];
        const icon = iconWrapRefs.current[idx];
        if (!word || !icon) return;

        if (idx !== activeIdx) {
          word.style.opacity = '0';
          word.style.pointerEvents = 'none';
          icon.style.opacity = '0';
          return;
        }

        word.style.pointerEvents = 'auto';

        // Word enter (0..500ms) / hold / leave (last 420ms) — GPU transform/opacity only (no per-frame blur)
        let wOpacity = 1;
        let wY = 0;
        let wScale = 1;

        if (slotProgress < ENTER_MS) {
          const p = easeOutCubic(clamp01(slotProgress / ENTER_MS));
          wOpacity = p;
          wY = (1 - p) * 0.32;
          wScale = 0.96 + 0.04 * p;
        } else if (slotProgress > SLOT_DURATION - LEAVE_MS) {
          const p = easeInCubic(
            clamp01((slotProgress - (SLOT_DURATION - LEAVE_MS)) / LEAVE_MS)
          );
          wOpacity = 1 - p;
          wY = -0.16 * p;
        }

        word.style.opacity = wOpacity.toFixed(3);
        word.style.transform = `translate3d(0, ${wY.toFixed(3)}em, 0) scale(${wScale.toFixed(3)})`;

        // Icon follows 60ms later, scaling 0.7->1 and untwisting from -14deg
        let iOpacity = 1;
        let iScale = 1;
        let iRot = floatRot;
        let iY = floatY;

        if (slotProgress < ICON_DELAY_MS) {
          iOpacity = 0;
          iScale = 0.7;
          iRot = -14;
        } else if (slotProgress < ICON_DELAY_MS + ENTER_MS) {
          const p = easeOutCubic(
            clamp01((slotProgress - ICON_DELAY_MS) / ENTER_MS)
          );
          iOpacity = p;
          iScale = 0.7 + 0.3 * p;
          iRot = -14 * (1 - p) + floatRot * p;
          iY = (1 - p) * 0.22 + floatY * p;
        } else if (slotProgress > SLOT_DURATION - LEAVE_MS) {
          const p = easeInCubic(
            clamp01((slotProgress - (SLOT_DURATION - LEAVE_MS)) / LEAVE_MS)
          );
          iOpacity = 1 - p;
          iY = floatY - 0.14 * p;
        }

        icon.style.opacity = iOpacity.toFixed(3);
        icon.style.transform = `translateY(${iY.toFixed(3)}em) scale(${iScale.toFixed(3)}) rotate(${iRot.toFixed(2)}deg)`;
      });

      // Primary CTA button fills black while "Create" (4th slot) holds
      if (primaryCtaRef.current) {
        const isHoldingCreate =
          activeIdx === 3 &&
          slotProgress > 220 &&
          slotProgress < SLOT_DURATION - 220;
        if (isHoldingCreate !== prevHoldingCreate) {
          prevHoldingCreate = isHoldingCreate;
          if (isHoldingCreate) {
            primaryCtaRef.current.dataset.activeFill = 'true';
          } else {
            delete primaryCtaRef.current.dataset.activeFill;
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else if (inView) {
        startLoop();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry?.isIntersecting ?? true;
        if (inView && !document.hidden) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.02 }
    );
    if (heroSectionRef.current) {
      observer.observe(heroSectionRef.current);
    }

    document.addEventListener('visibilitychange', handleVisibility);
    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      stopLoop();
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      anim.cancel();
    };
  }, [prefersReducedMotion]);

  return (
    <div className="min-h-full bg-[#FAF8F4] text-[#171815]">
      {/* ================================================================
          1. VELA-INSPIRED HERO + CURVED S-NOTCH STATS STRIP
         ================================================================ */}
      <section ref={heroSectionRef} className="relative overflow-hidden">
        {/* Top Hero Pastel Panel */}
        <div className="relative min-h-[560px] overflow-hidden px-5 pt-10 pb-24 sm:px-10 sm:pt-14 sm:pb-28 lg:px-14">
          {/* Four Stacked Pastel Gradient Layers */}
          {HERO_SLOTS.map((slot, idx) => (
            <div
              key={slot.word}
              ref={(el) => {
                layerRefs.current[idx] = el;
              }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-none will-change-[opacity,transform]"
              style={{
                opacity: idx === 0 ? 1 : 0,
                backgroundImage: `
                  radial-gradient(65% 75% at 86% 76%, ${slot.glow1} 0%, transparent 70%),
                  radial-gradient(55% 65% at 32% 105%, ${slot.glow2} 0%, transparent 72%),
                  linear-gradient(180deg, ${slot.baseFrom} 0%, ${slot.baseTo} 100%)
                `,
              }}
            />
          ))}

          {/* SVG Fractal-Noise Grain Overlay */}
          <div aria-hidden="true" className="vela-grain absolute inset-0" />

          {/* Hero Foreground Content */}
          <div className="relative z-10 mx-auto max-w-6xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[rgba(23,24,21,0.12)] bg-[#FAF8F4]/92 px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#7957E8]" />
              <span className="text-xs font-medium tracking-tight text-[#171815]">
                {content.eyebrow}
              </span>
            </div>

            {/* Oversized Tight Grotesk Headline with Cycling Verb + Tinted 3D Icon */}
            <h1 className="font-display text-[clamp(44px,8.2vw,112px)] font-medium leading-[0.88] tracking-[-0.032em] text-[#0D0D0C]">
              <span className="relative block h-[1.12em]">
                {HERO_SLOTS.map((slot, idx) => (
                  <span
                    key={slot.word}
                    ref={(el) => {
                      wordRefs.current[idx] = el;
                    }}
                    className="absolute inset-0 flex items-center gap-[0.18em]"
                    style={{ opacity: idx === 0 ? 1 : 0 }}
                  >
                    <span
                      ref={(el) => {
                        iconWrapRefs.current[idx] = el;
                      }}
                      className="vela-icon-wrap"
                    >
                      <img src={slot.iconUrl} alt="" loading="eager" />
                      <span
                        className="vela-icon-tint"
                        style={{
                          backgroundColor: slot.tint,
                          WebkitMaskImage: `url(${slot.iconUrl})`,
                          maskImage: `url(${slot.iconUrl})`,
                        }}
                      />
                    </span>
                    <span>{slot.word}</span>
                  </span>
                ))}
              </span>
              <span className="mt-1 block">on your terms.</span>
            </h1>

            <p className="mt-5 max-w-2xl font-display text-lg font-medium tracking-[-0.015em] text-[#171815]/85 sm:text-xl">
              You don&apos;t have to be great to start. But you have to start to be great.
            </p>

            {/* Action Row: Outlined CTAs + 2-line Caption */}
            <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  ref={(el) => {
                    primaryCtaRef.current = el as unknown as HTMLAnchorElement | null;
                  }}
                  onClick={() => {
                    playIconSound('circle-matches');
                    document
                      .getElementById('home-ecosystem-section')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex h-[52px] items-center gap-2 rounded-lg border-[1.4px] border-[#171815] bg-transparent px-5 text-sm font-medium text-[#171815] transition-colors duration-200 hover:bg-[#171815] hover:text-[#FAF8F4] data-[active-fill=true]:bg-[#171815] data-[active-fill=true]:text-[#FAF8F4]"
                >
                  <Orbit className="h-4 w-4" />
                  <span>Explore Circles</span>
                </button>

                <button
                  type="button"
                  onClick={handleJoin}
                  className="inline-flex h-[52px] items-center gap-2 rounded-lg border-[1.4px] border-[#171815] bg-transparent px-5 text-sm font-medium text-[#171815] transition-colors duration-200 hover:bg-[#171815] hover:text-[#FAF8F4]"
                >
                  {joined ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Welcome to InteractUp</span>
                    </>
                  ) : (
                    <>
                      <span>Explore Community</span>
                      <AnimatedActionIcon kind="arrow" size={14} />
                    </>
                  )}
                </button>
              </div>

              <p className="max-w-md text-[14.5px] leading-[1.45] text-[#171815]/60">
                InteractUp is a student community, speaker arena, and launchpad built for
                ambitious young builders across 42+ chapters.
              </p>
            </div>
          </div>
        </div>

        {/* Curved S-Notch Cream Stats Strip */}
        <div className="relative z-10 -mt-14 bg-[#FBF6EF]">
          {/* S-Curve Notch SVG */}
          <div className="pointer-events-none relative -top-[42px] h-[42px] w-full overflow-hidden sm:-top-[61px] sm:h-[62px]">
            <svg
              viewBox="0 0 1440 62"
              preserveAspectRatio="none"
              className="h-full w-full fill-[#FBF6EF]"
              aria-hidden="true"
            >
              <path d="M0 62 H1062 C1092 62 1098 54 1116 34 C1138 9 1146 1 1178 1 H1440 V62 Z" />
            </svg>
            <span className="absolute right-6 bottom-2 hidden items-center gap-1.5 text-[13px] font-medium text-[#0D0D0C]/45 sm:inline-flex lg:right-14">
              <ArrowDown className="h-3.5 w-3.5" />
              Scroll to learn more
            </span>
          </div>

          <div className="mx-auto -mt-8 max-w-6xl px-5 pb-10 sm:-mt-10 sm:px-10 lg:px-14">
            <div className="grid items-center gap-8 border-b border-[rgba(23,24,21,0.10)] pb-10 lg:grid-cols-[1fr_auto_auto_auto_auto] lg:gap-12">
              <p className="font-display text-2xl font-medium leading-[1.15] tracking-[-0.02em] text-[#171815] sm:text-[28px]">
                Nothing great is
                <br />
                made alone
              </p>

              {[
                { value: '14+', label: 'Inclusive Initiatives' },
                { value: '5000+', label: 'Community Members' },
                { value: '100%', label: 'Free Community' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-4xl font-medium tracking-[-0.03em] text-[#171815] sm:text-[46px]">
                    <AnimatedCounter value={stat.value} />
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#77766F] sm:text-[13.5px]">
                    {stat.label}
                  </p>
                </div>
              ))}

              {/* Editorial Botanical Medallion Sprout */}
              <motion.div
                className="group relative hidden justify-self-end lg:flex lg:items-center lg:justify-center"
                aria-hidden="true"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              >
                {/* Soft breathing warm-mint & champagne halo */}
                <motion.span
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { scale: [0.94, 1.06, 0.94], opacity: [0.35, 0.65, 0.35] }
                  }
                  transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute -inset-2 rounded-full bg-gradient-to-tr from-[#C7EBDD]/65 via-[#F7F0E7]/50 to-[#E9E0FF]/50 blur-lg"
                />

                {/* Glassmorphic circular seal */}
                <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border border-[rgba(23,24,21,0.10)] bg-[#FAF8F4]/70 shadow-[0_6px_18px_rgba(23,24,21,0.05),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-sm transition-colors duration-300 group-hover:border-[#3FB874]/40">
                  {/* Subtle hover specular sweep */}
                  {!prefersReducedMotion && (
                    <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 transition-all duration-500 group-hover:left-[150%] group-hover:opacity-100" />
                  )}

                  {/* Slowly rotating architectural ring */}
                  <svg
                    viewBox="0 0 64 64"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    fill="none"
                  >
                    <motion.circle
                      cx="32"
                      cy="32"
                      r="29"
                      stroke="rgba(23,24,21,0.12)"
                      strokeWidth="0.9"
                      strokeDasharray="2.5 5.5"
                      style={{ transformOrigin: '32px 32px' }}
                      animate={
                        prefersReducedMotion ? undefined : { rotate: 360 }
                      }
                      transition={{
                        duration: 28,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                    />
                  </svg>

                  {/* Botanical Sprout SVG */}
                  <svg
                    width="44"
                    height="44"
                    viewBox="0 0 54 54"
                    fill="none"
                    className="relative text-[#171815]"
                  >
                    <defs>
                      <linearGradient
                        id="sproutLeafGrad"
                        x1="13"
                        y1="13"
                        x2="41"
                        y2="35"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%" stopColor="rgba(63, 184, 116, 0.28)" />
                        <stop offset="100%" stopColor="rgba(199, 235, 221, 0.14)" />
                      </linearGradient>
                    </defs>

                    {/* Horizon ground line */}
                    <motion.path
                      d="M12 43.5H42"
                      stroke="currentColor"
                      strokeWidth="1.35"
                      strokeLinecap="round"
                      initial={
                        prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }
                      }
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    />

                    {/* Swaying stem, veined leaves, and blooming apex bud */}
                    <motion.g
                      style={{ transformOrigin: '27px 43.5px' }}
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : { rotate: [-1.4, 1.8, -1.4] }
                      }
                      transition={{
                        duration: 5.4,
                        delay: 1.0,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      {/* Stem */}
                      <motion.path
                        d="M27 43.5V19.5"
                        stroke="currentColor"
                        strokeWidth="1.35"
                        strokeLinecap="round"
                        initial={prefersReducedMotion ? false : { pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{
                          duration: 0.6,
                          delay: 0.2,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />

                      {/* Left Leaf + Midrib Vein */}
                      <motion.g
                        style={{ transformOrigin: '27px 29.5px' }}
                        initial={
                          prefersReducedMotion
                            ? false
                            : { scale: 0.5, rotate: -12, opacity: 0 }
                        }
                        animate={{ scale: 1, rotate: 0, opacity: 1 }}
                        transition={{
                          duration: 0.7,
                          delay: 0.42,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <motion.path
                          d="M27 29.5C27 22.5 20 17.5 13 18.5C13 25.5 19 30.5 27 29.5Z"
                          stroke="currentColor"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="url(#sproutLeafGrad)"
                          initial={prefersReducedMotion ? false : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{
                            duration: 0.65,
                            delay: 0.42,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        />
                        <motion.path
                          d="M26.5 29.2Q21 25 16.5 21"
                          stroke="#3FB874"
                          strokeWidth="1"
                          strokeLinecap="round"
                          initial={prefersReducedMotion ? false : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.45, delay: 0.72 }}
                        />
                      </motion.g>

                      {/* Right Leaf + Midrib Vein */}
                      <motion.g
                        style={{ transformOrigin: '27px 23.5px' }}
                        initial={
                          prefersReducedMotion
                            ? false
                            : { scale: 0.5, rotate: 12, opacity: 0 }
                        }
                        animate={{ scale: 1, rotate: 0, opacity: 1 }}
                        transition={{
                          duration: 0.7,
                          delay: 0.58,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <motion.path
                          d="M27 23.5C27 16.5 34 11.5 41 12.5C41 19.5 35 24.5 27 23.5Z"
                          stroke="currentColor"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="url(#sproutLeafGrad)"
                          initial={prefersReducedMotion ? false : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{
                            duration: 0.65,
                            delay: 0.58,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        />
                        <motion.path
                          d="M27.5 23.2Q33 19 37.5 15"
                          stroke="#3FB874"
                          strokeWidth="1"
                          strokeLinecap="round"
                          initial={prefersReducedMotion ? false : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.45, delay: 0.88 }}
                        />
                      </motion.g>

                      {/* Blooming Apex Bud */}
                      <motion.circle
                        cx="27"
                        cy="16.5"
                        r="2.1"
                        fill="#7957E8"
                        initial={
                          prefersReducedMotion
                            ? false
                            : { scale: 0, opacity: 0 }
                        }
                        animate={
                          prefersReducedMotion
                            ? { scale: 1, opacity: 1 }
                            : { scale: [0, 1.2, 1], opacity: 1 }
                        }
                        transition={{ duration: 0.5, delay: 0.96, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </motion.g>
                  </svg>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          2. ABOUT & COMMUNITY IMPACT (Asymmetric Editorial Pillars)
         ================================================================ */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-10 lg:px-14">
        <ScrollReveal>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1.4fr] lg:items-start">
            <div className="space-y-4">
              <span className="inline-block rounded-full border border-[rgba(23,24,21,0.12)] bg-[#F2EFE8] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.08em] text-[#171815]">
                Community Philosophy
              </span>
              <h2 className="font-display text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-[#171815] sm:text-5xl">
                More than a community.
                <br />
                A place to become more.
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-[#77766F]">
                Built for students who learn by speaking, shipping, and showing up for
                one another—without gatekeeping or membership fees.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: 'Supportive Peer Network',
                  desc: 'Matched circles across campuses so no builder grows in isolation.',
                  tint: 'bg-[#E9E0FF]/55',
                  icon: HeartHandshake,
                },
                {
                  title: 'Fearless Impromptu Expression',
                  desc: '30-second speaking booths and live debates that turn hesitation into clarity.',
                  tint: 'bg-[#F4D5C2]/55',
                  icon: Mic,
                },
                {
                  title: 'Wellness & Authentic Bonds',
                  desc: 'Mind Nutrients and support circles that balance ambition with mental clarity.',
                  tint: 'bg-[#DCE8D5]/65',
                  icon: Compass,
                },
              ].map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className={`flex flex-col justify-between rounded-2xl border border-[rgba(23,24,21,0.10)] p-5 transition-transform duration-300 hover:-translate-y-1 ${pillar.tint}`}
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[rgba(23,24,21,0.10)] bg-white text-[#171815]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="mt-8">
                      <h3 className="font-display text-base font-medium text-[#171815]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#171815]/70">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ================================================================
          3. INITIATIVES BENTO + INTERACTIVE 3D CRYSTAL SPOTLIGHT
         ================================================================ */}
      <section
        id="home-ecosystem-section"
        className="mx-auto max-w-6xl px-5 pb-14 sm:px-10 lg:px-14"
      >
        <ScrollReveal>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#77766F]">
                Initiatives &amp; Spaces
              </p>
              <h2 className="mt-1 font-display text-2xl font-medium tracking-[-0.025em] text-[#171815] sm:text-3xl">
                Explore the InteractUp Ecosystem
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(23,24,21,0.12)] bg-[#FAF8F4] px-3 py-1 text-xs font-medium text-[#171815]">
              <span>42 Active Campus Chapters</span>
            </span>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
            {/* Left Featured Editorial Card */}
            <div
              role="button"
              tabIndex={0}
              onClick={(e) => openBook('home-lounge', featured, e.currentTarget)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openBook('home-lounge', featured, e.currentTarget);
                }
              }}
              className="surface-card group flex cursor-pointer flex-col justify-between gap-5 p-6 sm:p-8"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D5F078] px-3 py-1 text-[11px] font-medium text-[#171815]">
                  {featured.tag}
                </span>
                <h3 className="mt-3 font-display text-2xl font-medium text-[#171815]">
                  {featured.title}
                </h3>
                <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[#77766F]">
                  {featured.subtitle}
                </p>
              </div>

              <div
                role="button"
                tabIndex={0}
                onClick={(e) => {
                  e.stopPropagation();
                  openBook('home-lounge', featured, e.currentTarget);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    e.stopPropagation();
                    openBook('home-lounge', featured, e.currentTarget);
                  }
                }}
                aria-label={`Open ${featured.title} journal book`}
                className="relative cursor-pointer rounded-2xl border border-[rgba(23,24,21,0.08)] bg-[#F2EFE8]/60 p-2 transition-colors hover:border-[#6D4AFF]/40"
              >
                <ThreeSceneVisual variant="home-lounge" className="h-44 w-full" />
                <span className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-[rgba(23,24,21,0.12)] bg-white/90 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#171815] shadow-xs">
                  Click to Open Book →
                </span>
              </div>

              <div className="flex items-center justify-between border-t border-[rgba(23,24,21,0.08)] pt-4">
                <span className="text-xs font-medium text-[#77766F]">
                  {featured.meta}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#171815]">
                  <span>Read Story</span>
                  <AnimatedActionIcon kind="arrow" size={14} />
                </span>
              </div>
            </div>

            {/* Right Interactive 3D Crystal + Supporting Cards */}
            <div className="flex flex-col gap-5">
              <div className="surface-card flex flex-col items-center justify-center bg-[#F2EFE8]/70 p-5">
                <HeroOrbitalScene />
                <p className="mt-2 text-center text-[11px] font-medium text-[#77766F]">
                  Interactive 3D Community Core • Drag to orbit
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {secondaryCards.map((card, i) => (
                  <div
                    key={card.title}
                    role="button"
                    tabIndex={0}
                    onClick={(e) => openBook('home-lounge', card, e.currentTarget)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openBook('home-lounge', card, e.currentTarget);
                      }
                    }}
                    className={`group flex cursor-pointer flex-col justify-between rounded-2xl border border-[rgba(23,24,21,0.10)] p-5 transition-transform duration-200 hover:-translate-y-1 ${
                      i === 0 ? 'bg-[#F4D5C2]/45' : 'bg-[#DCE8D5]/55'
                    }`}
                  >
                    <div>
                      <span className="inline-block rounded-full bg-white/80 px-2.5 py-0.5 text-[10px] font-medium text-[#171815]">
                        {card.tag}
                      </span>
                      <h4 className="mt-2.5 font-display text-base font-medium text-[#171815]">
                        {card.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#171815]/70">
                        {card.subtitle}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#171815]">
                      <span>Read Story</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ================================================================
          4. LIGHT EDITORIAL BAND: VENTURES & GOVERNANCE
         ================================================================ */}
      <section className="mx-auto max-w-6xl px-5 pb-14 sm:px-10 lg:px-14">
        <ScrollReveal>
          <div className="rounded-3xl border border-[rgba(23,24,21,0.10)] bg-gradient-to-br from-[#F2EFE8] via-[#FAF8F4] to-[#E9E0FF]/55 p-7 text-[#171815] shadow-[0_12px_32px_rgba(23,24,21,0.04)] sm:p-10">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(23,24,21,0.12)] bg-[#D5F078]/65 px-3 py-1 text-[11px] font-medium text-[#171815]">
                  <Sparkles className="h-3 w-3 text-[#7957E8]" />
                  Ventures &amp; Governance
                </span>
                <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.025em] text-[#171815] sm:text-4xl">
                  From campus ideas to national leadership.
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#77766F]">
                  Pitch your MVP at Startup Launchpad, join the National Core Committee,
                  or exchange mental models inside Mind Nutrients.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  {
                    kind: 'rocket' as const,
                    title: 'Startup Launchpad',
                    desc: 'MVP testing, co-founder matching & pitch deck reviews.',
                    to: '/startup-launch',
                    tint: 'bg-[#F4D5C2]/45',
                  },
                  {
                    kind: 'shield' as const,
                    title: 'National Core Committee',
                    desc: 'Tenure leadership, governance & chapter directors.',
                    to: '/national-core-committee',
                    tint: 'bg-[#E9E0FF]/55',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className={`group flex flex-col justify-between rounded-2xl border border-[rgba(23,24,21,0.10)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(23,24,21,0.24)] hover:shadow-[0_10px_24px_rgba(23,24,21,0.06)] ${item.tint}`}
                  >
                    <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-[rgba(23,24,21,0.10)] bg-white text-[#171815] shadow-xs transition-all duration-300 group-hover:border-[#7957E8]/35 group-hover:shadow-[0_4px_14px_rgba(121,87,232,0.18)]">
                      {/* Subtle hover sheen */}
                      {!prefersReducedMotion && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#E9E0FF]/70 to-transparent opacity-0 transition-all duration-500 group-hover:left-[150%] group-hover:opacity-100"
                        />
                      )}

                      {item.kind === 'rocket' ? (
                        <motion.svg
                          viewBox="0 0 24 24"
                          fill="none"
                          className="relative h-5 w-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[1.5px] group-hover:-translate-y-[2px] group-hover:rotate-[4deg]"
                          animate={
                            prefersReducedMotion
                              ? undefined
                              : { y: [0, -1.5, 0], x: [0, 0.8, 0] }
                          }
                          transition={{
                            duration: 3.4,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                        >
                          {/* Thruster exhaust flicker */}
                          <motion.path
                            d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"
                            stroke="#F2772F"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            fill="rgba(242, 119, 47, 0.18)"
                            style={{ transformOrigin: '6px 18px' }}
                            animate={
                              prefersReducedMotion
                                ? undefined
                                : { scale: [0.9, 1.15, 0.9], opacity: [0.7, 1, 0.7] }
                            }
                            transition={{
                              duration: 1.6,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                          />
                          {/* Rocket body & fins */}
                          <path
                            d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"
                            stroke="#7957E8"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            fill="rgba(233, 224, 255, 0.45)"
                          />
                          <path
                            d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"
                            stroke="#7957E8"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </motion.svg>
                      ) : (
                        <motion.svg
                          viewBox="0 0 24 24"
                          fill="none"
                          className="relative h-5 w-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                          animate={
                            prefersReducedMotion
                              ? undefined
                              : { scale: [1, 1.05, 1] }
                          }
                          transition={{
                            duration: 3.8,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                        >
                          <path
                            d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                            stroke="#7957E8"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            fill="rgba(233, 224, 255, 0.45)"
                          />
                          <motion.path
                            d="m9 12 2 2 4-4"
                            stroke="#3FB874"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={prefersReducedMotion ? false : { pathLength: 0.7 }}
                            animate={
                              prefersReducedMotion
                                ? undefined
                                : { pathLength: [0.75, 1, 0.75] }
                            }
                            transition={{
                              duration: 2.8,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                          />
                        </motion.svg>
                      )}
                    </span>
                    <div className="mt-6">
                      <p className="font-display text-base font-medium text-[#171815]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#171815]/70">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ================================================================
          4A. ACTIVE COMPETITIONS, WORK PROMISE, LIVE PROJECTS & ECOSYSTEM
         ================================================================ */}
      <Suspense fallback={null}>
        <HomeLoungeEcosystemSections />
      </Suspense>

      {/* ================================================================
          4B. CENTRALIZED APPLICATION PORTAL
         ================================================================ */}
      <section className="mx-auto max-w-6xl px-5 pb-14 sm:px-10 lg:px-14">
        <CentralizedApplicationPortal sectionId="home-lounge" />
      </section>

      {/* ================================================================
          5. ALL SPACES DIRECTORY + DARK EDITORIAL FOOTER
         ================================================================ */}
      <footer className="border-t border-[rgba(23,24,21,0.10)] bg-[#171815] px-5 py-12 text-[#FAF8F4] sm:px-10 lg:px-14">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-8 border-b border-white/12 pb-10 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="h-3 w-3 rounded-full bg-[#D5F078]" />
                <span className="font-display text-xl font-semibold tracking-[-0.02em] text-white">
                  interactup
                </span>
              </div>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-white/60">
                National student community &amp; initiative platform. Built for speaking,
                connecting, leading, and creating on your terms.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {NAV_DESTINATIONS.slice(1, 7).map((dest) => (
                <span
                  key={dest.id}
                  className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-white/80"
                >
                  {dest.label}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-white/50">
            <p>© 2026 InteractUp. All rights reserved.</p>
            <p>14+ Initiatives • 42 Chapters • 100% Free Community</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
