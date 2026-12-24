import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Calculator,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Landmark,
  Layers,
  MapPin,
  Mic2,
  Sparkles,
  Target,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  CORE_COMPETENCIES,
  DELHI_LANDMARKS,
  EVENINGS_HIGHLIGHTS,
  FRAMEWORK_PILLARS,
  HIGH_ACCOUNTABILITY_STAGES,
  INTERACTUP_CREDITS_METRICS,
  LEARNING_OUTCOMES,
  MARKET_CHALLENGE_PILLARS,
  MODULAR_SCHEDULE_DAYS,
  POST_IMMERSION_PATHWAYS,
  PROGRAMME_COVERAGE,
} from '../config/immersionProgramme';
import { MindGamesArenaSection } from './MindGamesArenaSection';
import { ScrollReveal } from './motion/ScrollReveal';
import { useSound } from '../controllers/SoundController';

const LANDMARK_CARD_BG = {
  primary: 'bg-[#E5D8FF]/65 border-[#171815]/10',
  secondary: 'bg-[#C4F1DC]/65 border-[#171815]/10',
  blue: 'bg-[#FBE29D]/65 border-[#171815]/10',
} as const;

export const ImmersionProgrammeModules: React.FC = () => {
  const { playSound } = useSound();
  const reducedMotion = Boolean(useReducedMotion());
  const [openedPillars, setOpenedPillars] = useState<Record<string, boolean>>({});
  const [showAllLandmarks, setShowAllLandmarks] = useState(false);

  const openPillarDoor = (num: string) => {
    if (openedPillars[num]) return;
    playSound('immersionDoorOpen');
    setOpenedPillars((prev) => ({ ...prev, [num]: true }));
  };
  const [activeLandmarkIdx, setActiveLandmarkIdx] = useState<number | null>(null);
  const [landmarkDir, setLandmarkDir] = useState<number>(0);
  const [landmarkOrigin, setLandmarkOrigin] = useState<{ x: number; y: number }>({
    x: 0,
    y: 40,
  });
  const [landmarkBurstKey, setLandmarkBurstKey] = useState<number>(0);
  const [activeDayId, setActiveDayId] = useState<string>('day-2');
  const [cohortSize, setCohortSize] = useState<number>(20);
  const [durationDays, setDurationDays] = useState<number>(2);
  const [magicPulse, setMagicPulse] = useState(0);
  const [magicSparks, setMagicSparks] = useState<
    { id: number; target: 'cohort' | 'duration'; pct: number; dx: number; dy: number; color: string }[]
  >([]);
  const [proposalRequested, setProposalRequested] = useState(false);

  const spawnMagicSparks = (target: 'cohort' | 'duration', pct: number, isUp: boolean) => {
    const colors = isUp
      ? ['#6D4AFF', '#EC6FD1', '#2DD4BF', '#F59E0B', '#A855F7']
      : ['#9075E8', '#F4A261', '#60A5FA', '#EC6FD1', '#2DD4BF'];
    const baseId = Date.now() + Math.random();
    const batch = [0, 1, 2, 3, 4].map((i) => ({
      id: baseId + i * 0.01,
      target,
      pct,
      dx: (i - 2) * 16 + (Math.random() * 10 - 5),
      dy: isUp ? -26 - (i % 3) * 8 : -16 - (i % 3) * 6,
      color: colors[i % colors.length],
    }));
    setMagicSparks((prev) => [...prev.slice(-10), ...batch]);
    setMagicPulse((p) => p + 1);
    window.setTimeout(() => {
      setMagicSparks((prev) => prev.filter((s) => !batch.some((b) => b.id === s.id)));
    }, 560);
  };

  const handleCohortChange = (nextVal: number) => {
    if (nextVal === cohortSize) return;
    const isUp = nextVal > cohortSize;
    playSound(isUp ? 'magicUp' : 'magicDown');
    setCohortSize(nextVal);
    const pct = ((nextVal - 20) / (150 - 20)) * 100;
    spawnMagicSparks('cohort', pct, isUp);
  };

  const handleDurationChange = (nextVal: number) => {
    if (nextVal === durationDays) return;
    const isUp = nextVal > durationDays;
    playSound(isUp ? 'magicUp' : 'magicDown');
    setDurationDays(nextVal);
    const pct = ((nextVal - 2) / (7 - 2)) * 100;
    spawnMagicSparks('duration', pct, isUp);
  };

  useEffect(() => {
    if (activeLandmarkIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playSound('modalClose');
        setActiveLandmarkIdx(null);
      } else if (e.key === 'ArrowRight') {
        playSound('magicUp');
        setLandmarkDir(1);
        setActiveLandmarkIdx((prev) =>
          prev === null ? null : (prev + 1) % DELHI_LANDMARKS.length
        );
      } else if (e.key === 'ArrowLeft') {
        playSound('magicDown');
        setLandmarkDir(-1);
        setActiveLandmarkIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + DELHI_LANDMARKS.length) % DELHI_LANDMARKS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeLandmarkIdx, playSound]);

  const activeDay = useMemo(
    () =>
      MODULAR_SCHEDULE_DAYS.find((d) => d.id === activeDayId) ??
      MODULAR_SCHEDULE_DAYS[1],
    [activeDayId]
  );

  const visibleLandmarks = showAllLandmarks
    ? DELHI_LANDMARKS
    : DELHI_LANDMARKS.slice(0, 5);
  const remainingLandmarksCount = Math.max(0, DELHI_LANDMARKS.length - 5);

  const ratePerStudent = durationDays * 3000;
  const totalCohortEstimate = cohortSize * ratePerStudent;

  const formatINR = (n: number) => `₹${n.toLocaleString('en-IN')}`;

  return (
    <div className="space-y-12 sm:space-y-14">
      {/* 01 — Institutional Framework & Competencies */}
      <ScrollReveal>
        <section id="immersion-pedagogy" className="surface-card scroll-mt-28 rounded-[28px] p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F0FF] px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#6D4AFF]">
                <Layers className="h-3 w-3" />
                01 — Institutional Immersion Framework
              </span>
              <h2 className="mt-2.5 font-display text-2xl font-medium tracking-[-0.02em] text-[#171815] sm:text-3xl">
                Designed for Deans, IQAC & Placement Cells
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#777386] sm:text-sm">
                Where academic theory meets real-world execution—multi-day New Delhi immersion programmes combining live market challenges, strategic mind games, and structured behavioural observation.
              </p>
            </div>

            <span className="rounded-full border border-[rgba(23,24,21,0.12)] bg-[#FFF8F5] px-3.5 py-1.5 font-mono-tech text-[11px] font-semibold text-[#29253B]">
              New Delhi • 2–7 Days
            </span>
          </div>

          <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {FRAMEWORK_PILLARS.map((pillar, idx) => {
              const isOpen = Boolean(openedPillars[pillar.num]);
              return (
                <motion.div
                  key={pillar.num}
                  initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={isOpen && !reducedMotion ? { y: -4, scale: 1.015 } : undefined}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ perspective: 1200 }}
                  className="group relative min-h-[168px] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#FFF8F5]/85 p-4 transition-colors duration-200 hover:border-[#6D4AFF]/40 hover:bg-[#FAF6FF] hover:shadow-[0_10px_24px_rgba(109,74,255,0.08)]"
                >
                  {/* Revealed Framework Content */}
                  <motion.div
                    initial={false}
                    animate={
                      isOpen
                        ? { opacity: 1, scale: 1 }
                        : reducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0.2, scale: 0.96 }
                    }
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="inline-block font-mono-tech text-[11px] font-bold text-[#9075E8] transition-transform duration-200 group-hover:scale-110">
                      {pillar.num}
                    </span>
                    <h3 className="mt-1 font-display text-sm font-bold text-[#29253B]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#777386]">
                      {pillar.detail}
                    </p>
                  </motion.div>

                  {/* Bi-Parting Alabaster & Brass-Violet Sanctuary Double Doors */}
                  <button
                    type="button"
                    onClick={() => openPillarDoor(pillar.num)}
                    aria-label={`Open sanctuary doors for ${pillar.title}`}
                    aria-hidden={isOpen}
                    tabIndex={isOpen ? -1 : 0}
                    style={{
                      pointerEvents: isOpen ? 'none' : 'auto',
                      transformStyle: 'preserve-3d',
                    }}
                    className="absolute inset-0 z-10 flex cursor-pointer items-stretch text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AFF]"
                  >
                    {/* Left Door Wing */}
                    <motion.span
                      aria-hidden="true"
                      initial={false}
                      animate={
                        isOpen
                          ? reducedMotion
                            ? { opacity: 0 }
                            : { rotateY: -108, opacity: 0 }
                          : { rotateY: 0, opacity: 1 }
                      }
                      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                      style={{
                        transformOrigin: 'left center',
                        transformStyle: 'preserve-3d',
                        backfaceVisibility: 'hidden',
                        background:
                          'linear-gradient(155deg, #FBF8F1 0%, #EFE6D5 58%, #E3D4BC 100%)',
                      }}
                      className="relative h-full w-1/2 border-r border-[#C8A96A]/55 shadow-[inset_0_0_18px_rgba(109,74,255,0.06)]"
                    >
                      <span className="pointer-events-none absolute inset-2 rounded-l-lg border border-[#C8A96A]/40" />
                      {/* Left Brass-Violet Pull Handle */}
                      <span className="absolute top-1/2 right-1.5 h-7 w-1.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#E5C17A] via-[#9075E8] to-[#8C6239] shadow-xs" />
                    </motion.span>

                    {/* Right Door Wing */}
                    <motion.span
                      aria-hidden="true"
                      initial={false}
                      animate={
                        isOpen
                          ? reducedMotion
                            ? { opacity: 0 }
                            : { rotateY: 108, opacity: 0 }
                          : { rotateY: 0, opacity: 1 }
                      }
                      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                      style={{
                        transformOrigin: 'right center',
                        transformStyle: 'preserve-3d',
                        backfaceVisibility: 'hidden',
                        background:
                          'linear-gradient(205deg, #FBF8F1 0%, #EFE6D5 58%, #E3D4BC 100%)',
                      }}
                      className="relative h-full w-1/2 border-l border-[#C8A96A]/55 shadow-[inset_0_0_18px_rgba(109,74,255,0.06)]"
                    >
                      <span className="pointer-events-none absolute inset-2 rounded-r-lg border border-[#C8A96A]/40" />
                      {/* Right Brass-Violet Pull Handle */}
                      <span className="absolute top-1/2 left-1.5 h-7 w-1.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#E5C17A] via-[#9075E8] to-[#8C6239] shadow-xs" />
                    </motion.span>

                    {/* Central Seal Medallion */}
                    <motion.span
                      aria-hidden="true"
                      initial={false}
                      animate={
                        isOpen
                          ? { opacity: 0, scale: 1.16 }
                          : { opacity: 1, scale: 1 }
                      }
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C8A96A]/70 bg-[#FAF6EE]/95 font-mono-tech text-[11px] font-bold text-[#6D4AFF] shadow-sm transition-transform duration-200 group-hover:scale-110">
                        {pillar.num}
                      </span>
                      <span className="mt-2 rounded-full border border-[#C8A96A]/45 bg-[#FAF6EE]/92 px-3 py-0.5 font-display text-xs font-bold text-[#29253B] shadow-2xs">
                        {pillar.title}
                      </span>
                      <span className="mt-1.5 inline-flex items-center gap-1 font-mono-tech text-[9px] font-semibold uppercase tracking-[0.12em] text-[#6D4AFF]">
                        <Sparkles className="h-2.5 w-2.5" />
                        Tap to Open
                      </span>
                    </motion.span>
                  </button>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-5 border-t border-[rgba(23,24,21,0.08)] pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#777386]">
                12 Core Competencies & Technical Capabilities
              </p>
              <span className="text-[11px] text-[#777386]">
                Calibrated for Management, Engineering, Law & Liberal Arts
              </span>
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {CORE_COMPETENCIES.map((comp, idx) => (
                <motion.div
                  key={comp}
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{ y: -2, scale: 1.02 }}
                  transition={{
                    duration: 0.28,
                    delay: idx * 0.025,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-white/90 px-3 py-2 text-xs font-medium text-[#29253B] transition-colors duration-200 hover:border-[#6D4AFF]/45 hover:bg-[#F5F0FF] hover:shadow-xs"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#58B8A2] transition-transform duration-200 group-hover:scale-150 group-hover:bg-[#6D4AFF]" />
                  <span className="truncate">{comp}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* 02 — High-Accountability Stages & Individual Tracking */}
      <ScrollReveal>
        <section id="immersion-workshops" className="surface-card scroll-mt-28 rounded-[28px] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5D8FF]/70 px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#29253B]">
                <Mic2 className="h-3 w-3 text-[#6D4AFF]" />
                02 — Executive Stage & Soft-Skill Arenas
              </span>
              <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-[#171815]">
                High-Accountability Stages
              </h2>
              <p className="mt-1 text-xs text-[#777386]">
                Expert-led sessions on personality development, youth empowerment, soft skills, and persuasive executive communication.
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
            {HIGH_ACCOUNTABILITY_STAGES.map((stage, idx) => (
              <motion.div
                key={stage.title}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -16 : 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{
                  duration: 0.36,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[#FFF8F5]/85 p-4 transition-colors duration-200 hover:border-[#6D4AFF]/45 hover:bg-[#FAF6FF] hover:shadow-[0_10px_24px_rgba(109,74,255,0.08)]"
              >
                <h3 className="font-display text-sm font-bold text-[#29253B]">
                  {stage.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#777386]">
                  {stage.detail}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Individual Tracking & InteractUp Credits */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 rounded-2xl border border-[#171815]/12 bg-gradient-to-br from-[#F5F0FF] via-[#FAF8F4] to-[#E9F9F1] p-5"
          >
            <div className="grid gap-5 lg:grid-cols-[1.05fr_1.2fr] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6D4AFF]">
                  <Award className="h-3.5 w-3.5" />
                  Assessment System
                </span>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[#29253B]">
                  Individual Tracking & InteractUp Credits
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#55545D]">
                  Participants are observed across structured discussions, pitches, and crisis rounds. Performance earns InteractUp Credits—giving faculty clear insight into leadership, adaptability, and stage poise.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {INTERACTUP_CREDITS_METRICS.map((metric, idx) => (
                  <motion.div
                    key={metric}
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    whileHover={{ y: -3, scale: 1.03 }}
                    transition={{
                      duration: 0.28,
                      delay: idx * 0.03,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="rounded-xl border border-[rgba(23,24,21,0.10)] bg-white/95 px-3 py-2.5 text-[11px] font-semibold leading-snug text-[#29253B] transition-colors duration-200 hover:border-[#6D4AFF]/45 hover:bg-[#F5F0FF] hover:shadow-xs"
                  >
                    {metric}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>
      </ScrollReveal>

      {/* 03 — Flagship Field Simulation & Curated Mind Games */}
      <ScrollReveal>
        <section id="immersion-simulations" className="surface-card scroll-mt-28 rounded-[28px] p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.9fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C4F1DC]/75 px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#171815]">
                <Briefcase className="h-3 w-3 text-[#226B59]" />
                03 — Flagship Field Simulation
              </span>
              <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-[#171815]">
                The Real Delhi Market Challenge
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#777386] sm:text-sm">
                Teams receive a starting seed amount and are challenged to multiply its value through real-world tasks in a live market environment—applying unit economics, customer discovery, technical problem-solving, and live negotiation.
              </p>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {MARKET_CHALLENGE_PILLARS.map((item, idx) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    whileHover={{ x: 3 }}
                    transition={{
                      duration: 0.28,
                      delay: idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[#FFF8F5]/85 px-3 py-2 text-xs font-medium text-[#29253B] transition-colors hover:border-[#58B8A2]/50 hover:bg-[#F2FBF7]"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#58B8A2]" />
                    <span>{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -4, scale: 1.015 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-[#171815]/10 bg-gradient-to-br from-[#F8DCC7] via-[#FAF8F4] to-[#E5D8FF] p-5 shadow-xs transition-shadow hover:shadow-[0_14px_30px_rgba(109,74,255,0.12)]"
            >
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#171815]/70">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#6D4AFF]" />
                On-Ground Cohort Sprint
              </span>
              <p className="mt-2 font-display text-lg font-bold text-[#171815]">
                Seed Capital → Customer Discovery → Live Pitch
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#171815]/75">
                Students step outside lecture halls into real Delhi commercial hubs, returning with verified customer insights and P&L debriefs.
              </p>
            </motion.div>
          </div>

          {/* Interactive 10 Curated Mind Games */}
          <MindGamesArenaSection />
        </section>
      </ScrollReveal>

      {/* 04 — City & Cultural Exposure */}
      <ScrollReveal>
        <section id="immersion-delhi" className="surface-card scroll-mt-28 rounded-[28px] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBE29D]/75 px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#171815]">
                <Landmark className="h-3 w-3 text-[#29253B]" />
                04 — City &amp; Cultural Exposure
              </span>
              <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-[#171815]">
                Delhi Sightseeing &amp; Iconic Landmarks
              </h2>
              <p className="mt-1 text-xs text-[#777386]">
                Curated heritage, governance, and commercial landmarks across New Delhi—tailored to your cohort’s academic focus and total immersion days. Click any destination to preview.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4.5 sm:grid-cols-2">
            {visibleLandmarks.map((spot, idx) => (
              <motion.button
                key={spot.title}
                type="button"
                layout
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                whileHover={{ y: -4, scale: 1.015 }}
                transition={{
                  duration: 0.32,
                  delay: Math.min((idx % 6) * 0.04, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setLandmarkOrigin({
                    x: rect.left + rect.width / 2 - window.innerWidth / 2,
                    y: rect.top + rect.height / 2 - window.innerHeight / 2,
                  });
                  playSound('magicUp');
                  setLandmarkDir(0);
                  setLandmarkBurstKey((k) => k + 1);
                  setActiveLandmarkIdx(idx);
                }}
                className={`group flex flex-col gap-3 rounded-2xl border p-3.5 text-left transition-all hover:-translate-y-0.5 hover:shadow-md sm:flex-row sm:items-center ${LANDMARK_CARD_BG[spot.accent]} ${
                  !showAllLandmarks && idx === 4 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-xl border border-[rgba(23,24,21,0.10)] bg-[#FAF8F4] sm:h-24 sm:w-36">
                  <img
                    src={spot.imageUrl}
                    alt={spot.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                  />
                  <span className="absolute bottom-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-[#171815] opacity-0 shadow-xs transition-opacity duration-200 group-hover:opacity-100">
                    <ZoomIn className="h-3 w-3" />
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] text-[#171815]/70">
                    <MapPin className="h-3 w-3" />
                    {spot.tag}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-[#171815]">
                    {spot.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#171815]/75">
                    {spot.detail}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>

          {remainingLandmarksCount > 0 && (
            <div className="mt-4">
              <button
                type="button"
                onClick={() => {
                  playSound('tabSwitch');
                  setShowAllLandmarks((p) => !p);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(23,24,21,0.14)] bg-white px-4 py-2 text-xs font-semibold text-[#29253B] transition-colors hover:border-[#6D4AFF]/50 hover:text-[#6D4AFF]"
              >
                <span>
                  {showAllLandmarks
                    ? 'Show Fewer Destinations'
                    : `See More Destinations (+${remainingLandmarksCount})`}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    showAllLandmarks ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          )}

          {/* Evenings & Celebration + Post-Immersion Pathways */}
          <div className="mt-6 grid gap-4 border-t border-[rgba(23,24,21,0.08)] pt-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[#FFF8F5]/90 p-5">
              <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9075E8]">
                Evenings &amp; Celebration
              </span>
              <h3 className="mt-1 font-display text-xl font-bold text-[#171815]">
                Live Music, Jam &amp; Grand Finale
              </h3>
              <div className="mt-3.5 space-y-2.5">
                {EVENINGS_HIGHLIGHTS.map((item) => (
                  <p
                    key={item.label}
                    className="text-xs leading-relaxed text-[#55545D]"
                  >
                    <strong className="text-[#171815]">{item.label}:</strong>{' '}
                    {item.detail}
                  </p>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#171815]/15 bg-[#171815] p-5 text-[#FAF8F4]">
              <div>
                <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#D5F078]">
                  Beyond the Immersion
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  Post-Immersion Pathways
                </h3>
                <div className="mt-3.5 space-y-2.5">
                  {POST_IMMERSION_PATHWAYS.map((item) => (
                    <p
                      key={item.label}
                      className="text-xs leading-relaxed text-white/80"
                    >
                      <strong className="text-white">{item.label}:</strong>{' '}
                      {item.detail}
                    </p>
                  ))}
                </div>
              </div>
              <p className="mt-4 border-t border-white/10 pt-3 text-[11px] text-white/60">
                Subject to respective event eligibility &amp; selection.
              </p>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* 05 — Modular Schedule */}
      <ScrollReveal>
        <section id="immersion-itinerary" className="surface-card scroll-mt-28 rounded-[28px] p-6 sm:p-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5D8FF]/70 px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#29253B]">
              <Calendar className="h-3 w-3 text-[#6D4AFF]" />
              05 — Modular Schedule
            </span>
            <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-[#171815] sm:text-3xl">
              Flexible &amp; Extendable Programme Structure
            </h2>
            <p className="mx-auto mt-1.5 max-w-xl text-xs text-[#777386] sm:text-sm">
              Start with our signature 2-day core or extend up to 7 days with industry visits, technical sprints, and deeper Delhi circuits.
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {MODULAR_SCHEDULE_DAYS.map((day) => {
              const active = day.id === activeDay.id;
              return (
                <button
                  key={day.id}
                  type="button"
                  onClick={() => {
                    playSound('tabSwitch');
                    setActiveDayId(day.id);
                  }}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                    active
                      ? 'border-[#171815] bg-[#171815] text-white shadow-xs'
                      : 'border-[rgba(23,24,21,0.12)] bg-white text-[#55545D] hover:border-[#6D4AFF]/40 hover:text-[#171815]'
                  }`}
                >
                  {day.tab}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeDay.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-5 max-w-3xl rounded-2xl border border-[rgba(23,24,21,0.10)] bg-[#FFF8F5]/85 p-5 sm:p-6"
            >
              <h3 className="font-display text-lg font-bold text-[#171815] sm:text-xl">
                {activeDay.title}
              </h3>
              <ul className="mt-3.5 space-y-2.5">
                {activeDay.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#55545D] sm:text-sm"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6D4AFF]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </section>
      </ScrollReveal>

      {/* 06 — Cohort Budget Estimator, Coverage & Outcomes */}
      <ScrollReveal>
        <section id="immersion-investment" className="surface-card scroll-mt-28 rounded-[28px] p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.15fr]">
            {/* Interactive Cohort Budget Estimator */}
            <div className="flex flex-col justify-between rounded-2xl border border-[rgba(23,24,21,0.12)] bg-gradient-to-br from-[#F5F0FF] via-[#FAF8F4] to-[#F8DCC7]/60 p-5">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6D4AFF]">
                  <Calculator className="h-3.5 w-3.5" />
                  06 — Institutional Investment
                </span>
                <h2 className="mt-1.5 font-display text-2xl font-bold text-[#171815]">
                  Cohort Budget Estimator
                </h2>
                <p className="mt-1 text-xs text-[#55545D]">
                  All-inclusive programmes starting from <strong>₹3,000 per student per day</strong>.
                </p>

                <div className="mt-5 space-y-5">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-[#29253B]">
                      <span>Cohort Size</span>
                      <motion.span
                        key={`cohort-${cohortSize}`}
                        initial={{ scale: 1.18, color: '#EC6FD1' }}
                        animate={{ scale: 1, color: '#6D4AFF' }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="inline-flex items-center gap-1 rounded-full bg-[#6D4AFF]/10 px-2.5 py-0.5 font-mono-tech font-bold"
                      >
                        <Sparkles className="h-3 w-3" />
                        {cohortSize} students
                      </motion.span>
                    </div>
                    <div className="relative mt-2.5 flex items-center">
                      {/* Instant 1:1 Magical Aurora Track Fill (no CSS lag) */}
                      <div className="pointer-events-none relative h-2.5 w-full overflow-hidden rounded-full bg-[#E6E0F5]">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${((cohortSize - 20) / (150 - 20)) * 100}%`,
                            background:
                              'linear-gradient(90deg, #6D4AFF 0%, #EC6FD1 60%, #2DD4BF 100%)',
                          }}
                        />
                      </div>
                      <input
                        type="range"
                        min={20}
                        max={150}
                        step={5}
                        value={cohortSize}
                        onChange={(e) => handleCohortChange(Number(e.target.value))}
                        aria-label="Cohort Size"
                        className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                      />
                      {/* Instant 1:1 Glowing Magical Thumb + Pulsing Aura */}
                      <div
                        className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
                        style={{ left: `${((cohortSize - 20) / (150 - 20)) * 100}%` }}
                      >
                        <span className="absolute -inset-1.5 animate-pulse rounded-full bg-[#6D4AFF]/25" />
                        <div className="relative h-5 w-5 rounded-full border-2 border-white bg-[#6D4AFF] shadow-[0_0_16px_rgba(109,74,255,0.75)]" />
                      </div>
                      {/* Floating Sparkles */}
                      <AnimatePresence>
                        {magicSparks
                          .filter((s) => s.target === 'cohort')
                          .map((s, idx) => (
                            <motion.span
                              key={s.id}
                              initial={{ opacity: 1, scale: 0.5, x: 0, y: 0, rotate: 0 }}
                              animate={{
                                opacity: 0,
                                scale: 1.4,
                                x: s.dx,
                                y: s.dy,
                                rotate: idx % 2 === 0 ? 120 : -120,
                              }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.52, ease: 'easeOut' }}
                              style={{ left: `${s.pct}%`, backgroundColor: s.color }}
                              className={`pointer-events-none absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 shadow-sm ${
                                idx % 2 === 0 ? 'rounded-[2px]' : 'rounded-full'
                              }`}
                            />
                          ))}
                      </AnimatePresence>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-[#29253B]">
                      <span>Immersion Duration (Extendable)</span>
                      <motion.span
                        key={`dur-${durationDays}`}
                        initial={{ scale: 1.18, color: '#EC6FD1' }}
                        animate={{ scale: 1, color: '#6D4AFF' }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="inline-flex items-center gap-1 rounded-full bg-[#6D4AFF]/10 px-2.5 py-0.5 font-mono-tech font-bold"
                      >
                        <Sparkles className="h-3 w-3" />
                        {durationDays} days
                      </motion.span>
                    </div>
                    <div className="relative mt-2.5 flex items-center">
                      {/* Instant 1:1 Magical Aurora Track Fill (no CSS lag) */}
                      <div className="pointer-events-none relative h-2.5 w-full overflow-hidden rounded-full bg-[#E6E0F5]">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${((durationDays - 2) / (7 - 2)) * 100}%`,
                            background:
                              'linear-gradient(90deg, #6D4AFF 0%, #EC6FD1 60%, #2DD4BF 100%)',
                          }}
                        />
                      </div>
                      <input
                        type="range"
                        min={2}
                        max={7}
                        step={1}
                        value={durationDays}
                        onChange={(e) => handleDurationChange(Number(e.target.value))}
                        aria-label="Immersion Duration"
                        className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                      />
                      {/* Instant 1:1 Glowing Magical Thumb + Pulsing Aura */}
                      <div
                        className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
                        style={{ left: `${((durationDays - 2) / (7 - 2)) * 100}%` }}
                      >
                        <span className="absolute -inset-1.5 animate-pulse rounded-full bg-[#6D4AFF]/25" />
                        <div className="relative h-5 w-5 rounded-full border-2 border-white bg-[#6D4AFF] shadow-[0_0_16px_rgba(109,74,255,0.75)]" />
                      </div>
                      {/* Floating Sparkles */}
                      <AnimatePresence>
                        {magicSparks
                          .filter((s) => s.target === 'duration')
                          .map((s, idx) => (
                            <motion.span
                              key={s.id}
                              initial={{ opacity: 1, scale: 0.5, x: 0, y: 0, rotate: 0 }}
                              animate={{
                                opacity: 0,
                                scale: 1.4,
                                x: s.dx,
                                y: s.dy,
                                rotate: idx % 2 === 0 ? 120 : -120,
                              }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.52, ease: 'easeOut' }}
                              style={{ left: `${s.pct}%`, backgroundColor: s.color }}
                              className={`pointer-events-none absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 shadow-sm ${
                                idx % 2 === 0 ? 'rounded-[2px]' : 'rounded-full'
                              }`}
                            />
                          ))}
                      </AnimatePresence>
                    </div>
                    <div className="mt-1.5 flex justify-between font-mono-tech text-[10px] text-[#777386]">
                      <span>2 Days</span>
                      <span>4 Days</span>
                      <span>7 Days</span>
                    </div>
                  </div>
                </div>

                <motion.div
                  key={`box-${magicPulse}`}
                  initial={magicPulse > 0 ? { boxShadow: '0 0 0 2px rgba(109,74,255,0.38)' } : false}
                  animate={{ boxShadow: '0 0 0 0px rgba(109,74,255,0)' }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className="mt-5 space-y-2 rounded-2xl border border-[rgba(23,24,21,0.10)] bg-white/95 p-4"
                >
                  <div className="flex items-center justify-between text-xs text-[#777386]">
                    <span>Starting rate per student</span>
                    <motion.span
                      key={`rate-${ratePerStudent}`}
                      initial={{ scale: 1.1 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.25 }}
                      className="font-mono-tech font-semibold text-[#171815]"
                    >
                      {formatINR(ratePerStudent)}
                    </motion.span>
                  </div>
                  <div className="flex items-center justify-between border-t border-[rgba(23,24,21,0.08)] pt-2">
                    <span className="text-xs font-semibold text-[#29253B]">
                      Estimated Cohort Total (Starting)
                    </span>
                    <motion.span
                      key={`total-${totalCohortEstimate}`}
                      initial={{ scale: 1.12, color: '#EC6FD1' }}
                      animate={{ scale: 1, color: '#6D4AFF' }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="font-display text-xl font-extrabold"
                    >
                      {formatINR(totalCohortEstimate)}
                    </motion.span>
                  </div>
                </motion.div>
              </div>

              <button
                type="button"
                onClick={() => {
                  playSound('actionSuccess');
                  setProposalRequested(true);
                  window.setTimeout(() => setProposalRequested(false), 2400);
                }}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#171815] px-4 py-2.5 text-xs font-semibold text-[#FAF8F4] transition-colors hover:bg-[#6D4AFF]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  {proposalRequested
                    ? `Proposal Ready for ${cohortSize} Students (${durationDays}d)`
                    : 'Request Tailored Proposal'}
                </span>
              </button>
            </div>

            {/* Coverage & Learning Outcomes */}
            <div className="space-y-4">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[#FFF8F5]/80 p-5">
                <h3 className="font-display text-base font-bold text-[#29253B]">
                  All-Inclusive Programme Coverage
                </h3>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {PROGRAMME_COVERAGE.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 text-xs text-[#55545D]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6D4AFF]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[#FFF8F5]/80 p-5">
                <div className="flex items-center gap-2">
                  <Target className="h-4 w-4 text-[#58B8A2]" />
                  <h3 className="font-display text-base font-bold text-[#29253B]">
                    Institutional & Student Learning Outcomes
                  </h3>
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {LEARNING_OUTCOMES.map((out) => (
                    <div
                      key={out}
                      className="text-xs leading-relaxed text-[#55545D]"
                    >
                      {out}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Animated Delhi Landmark Lightbox Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeLandmarkIdx !== null && DELHI_LANDMARKS[activeLandmarkIdx] && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                onClick={() => {
                  playSound('modalClose');
                  setActiveLandmarkIdx(null);
                }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-[#171815]/72 p-4"
              >
                <motion.div
                  key="landmark-modal-shell"
                  initial={{
                    opacity: 0.2,
                    x: landmarkOrigin.x,
                    y: landmarkOrigin.y,
                    scale: 0.24,
                    boxShadow: '0 0 0 4px rgba(109, 74, 255, 0.5), 0 32px 70px rgba(109, 74, 255, 0.28)',
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    y: 0,
                    scale: 1,
                    boxShadow: '0 0 0 0px rgba(109, 74, 255, 0), 0 28px 60px -12px rgba(23, 24, 21, 0.28)',
                  }}
                  exit={{
                    opacity: 0,
                    x: landmarkOrigin.x,
                    y: landmarkOrigin.y,
                    scale: 0.22,
                  }}
                  transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-2xl overflow-hidden rounded-[28px] border border-white/40 bg-[#FAF8F4]"
                >
                  {/* Magical Aurora Burst Ring on Open / Next / Prev */}
                  <motion.div
                    key={`aurora-${landmarkBurstKey}`}
                    initial={{ scale: 0.65, opacity: 0.75 }}
                    animate={{ scale: 1.55, opacity: 0 }}
                    transition={{ duration: 0.65, ease: 'easeOut' }}
                    className="pointer-events-none absolute -inset-4 z-30 rounded-[36px] border-2 border-[#6D4AFF]/55"
                  />

                  <div style={{ perspective: 1600 }} className="relative overflow-hidden">
                    <AnimatePresence mode="wait" custom={landmarkDir}>
                      <motion.div
                        key={DELHI_LANDMARKS[activeLandmarkIdx].title}
                        custom={landmarkDir}
                        variants={{
                          enter: (dir: number) =>
                            dir === 0
                              ? {
                                  opacity: 0,
                                  rotateY: -24,
                                  scale: 0.94,
                                  transformOrigin: 'left center',
                                }
                              : dir > 0
                              ? {
                                  opacity: 0,
                                  rotateY: 76,
                                  scale: 0.95,
                                  transformOrigin: 'right center',
                                }
                              : {
                                  opacity: 0,
                                  rotateY: -76,
                                  scale: 0.95,
                                  transformOrigin: 'left center',
                                },
                          center: {
                            opacity: 1,
                            rotateY: 0,
                            scale: 1,
                            transformOrigin: 'center center',
                          },
                          exit: (dir: number) =>
                            dir >= 0
                              ? {
                                  opacity: 0,
                                  rotateY: -84,
                                  scale: 0.95,
                                  transformOrigin: 'left center',
                                }
                              : {
                                  opacity: 0,
                                  rotateY: 84,
                                  scale: 0.95,
                                  transformOrigin: 'right center',
                                },
                        }}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                        style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
                      >
                      <div className="relative h-64 w-full overflow-hidden bg-[#F2EFE8] sm:h-80">
                        <motion.img
                          initial={{ scale: 1.09 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                          src={DELHI_LANDMARKS[activeLandmarkIdx].imageUrl}
                          alt={DELHI_LANDMARKS[activeLandmarkIdx].title}
                          className="h-full w-full object-cover"
                        />
                        {/* Soft Magical Pastel Shimmer Sweep */}
                        <motion.div
                          initial={{ x: '-100%', opacity: 0.55 }}
                          animate={{ x: '200%', opacity: 0 }}
                          transition={{ duration: 0.75, ease: 'easeOut' }}
                          className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            playSound('modalClose');
                            setActiveLandmarkIdx(null);
                          }}
                          aria-label="Close landmark preview"
                          className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#171815]/80 text-white transition-transform hover:scale-105 hover:bg-[#171815]"
                        >
                          <X className="h-4 w-4" />
                        </button>
                        <motion.span
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.32, delay: 0.1 }}
                          className="absolute bottom-3 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F4]/95 px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] text-[#171815] shadow-xs"
                        >
                          <MapPin className="h-3 w-3 text-[#6D4AFF]" />
                          {DELHI_LANDMARKS[activeLandmarkIdx].location}
                        </motion.span>
                      </div>

                      <div className="p-5 sm:p-6">
                        <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#6D4AFF]">
                          {DELHI_LANDMARKS[activeLandmarkIdx].tag}
                        </span>
                        <h3 className="mt-1 font-display text-2xl font-bold text-[#171815]">
                          {DELHI_LANDMARKS[activeLandmarkIdx].title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#55545D] sm:text-sm">
                          {DELHI_LANDMARKS[activeLandmarkIdx].detail}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                  </div>

                  <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                    <div className="flex items-center justify-between border-t border-[rgba(23,24,21,0.08)] pt-4">
                      <span className="font-mono-tech text-[11px] text-[#777386]">
                        {activeLandmarkIdx + 1} / {DELHI_LANDMARKS.length}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            playSound('magicDown');
                            setLandmarkDir(-1);
                            setLandmarkBurstKey((k) => k + 1);
                            setActiveLandmarkIdx(
                              (activeLandmarkIdx - 1 + DELHI_LANDMARKS.length) %
                                DELHI_LANDMARKS.length
                            );
                          }}
                          className="inline-flex items-center gap-1 rounded-xl border border-[rgba(23,24,21,0.14)] bg-white px-3 py-1.5 text-xs font-semibold text-[#171815] transition-colors hover:border-[#6D4AFF]"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" />
                          Prev
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            playSound('magicUp');
                            setLandmarkDir(1);
                            setLandmarkBurstKey((k) => k + 1);
                            setActiveLandmarkIdx(
                              (activeLandmarkIdx + 1) % DELHI_LANDMARKS.length
                            );
                          }}
                          className="inline-flex items-center gap-1 rounded-xl bg-[#171815] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#6D4AFF]"
                        >
                          Next
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};
