import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Award, Briefcase, Handshake, Heart, Mic, Sparkles, X } from 'lucide-react';
import {
  IMPACT_METRICS,
  IMPACT_MILESTONES,
  IMPACT_PILLARS,
} from '../config/homeEcosystemData';
import { useSound } from '../controllers/SoundController';
import { useVortexRedirect } from '../controllers/VortexRedirectController';
import { GOOGLE_FORM_URL, WHATSAPP_GROUP_URL } from '../config/externalLinks';

interface OurImpactModalProps {
  open: boolean;
  onClose: () => void;
}

const PILLAR_ICONS = [Mic, Handshake, Briefcase, Heart] as const;
const SMOOTH_EASE = [0.16, 1, 0.3, 1] as const;

export const OurImpactModal: React.FC<OurImpactModalProps> = ({ open, onClose }) => {
  const { playSound } = useSound();
  const { redirectWithVortex } = useVortexRedirect();
  const reducedMotion = Boolean(useReducedMotion());
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [revealedCards, setRevealedCards] = useState<Record<string, boolean>>({});

  const revealCard = (key: string) => {
    if (revealedCards[key]) return;
    playSound('doorOpen');
    setRevealedCards((prev) => ({ ...prev, [key]: true }));
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    const bar = progressBarRef.current;
    if (!el || !bar) return;
    const max = el.scrollHeight - el.clientHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, el.scrollTop / max)) : 0;
    bar.style.transform = `scaleX(${ratio})`;
  };

  useEffect(() => {
    if (open) {
      setRevealedCards({});
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = 'scaleX(0)';
      }
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playSound('modalClose');
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, playSound]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="InteractUp National Impact & Brand Legacy"
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
        >
          {/* Clean Backdrop (no heavy blur for silky 60fps scroll inside modal) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={() => {
              playSound('modalClose');
              onClose();
            }}
            className="absolute inset-0 bg-[#111322]/65"
          />

          <motion.div
            initial={
              reducedMotion
                ? { opacity: 1 }
                : {
                    opacity: 0,
                    scale: 0.86,
                    y: 28,
                    boxShadow:
                      '0 0 0 4px rgba(109, 74, 255, 0.45), 0 32px 80px rgba(109, 74, 255, 0.25)',
                  }
            }
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              boxShadow:
                '0 0 0 0px rgba(109, 74, 255, 0), 0 28px 72px rgba(11, 14, 26, 0.42)',
            }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.9, y: 20 }
            }
            transition={{ duration: 0.44, ease: SMOOTH_EASE }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[26px] border border-[rgba(23,24,21,0.14)] bg-[#FAF8F4] text-[#171815]"
          >
            {/* Top Aurora Reading Progress Ribbon */}
            <div
              aria-hidden="true"
              className="pointer-events-none h-1 w-full shrink-0 bg-[#E6E0F5]"
            >
              <div
                ref={progressBarRef}
                style={{ transform: 'scaleX(0)', transformOrigin: 'left center' }}
                className="h-full w-full bg-gradient-to-r from-[#6D4AFF] via-[#EC6FD1] to-[#F59E0B]"
              />
            </div>

            {/* Hardware-Composited Scrollable Content */}
            <div
              ref={scrollRef}
              onScroll={handleScroll}
              style={{ transform: 'translateZ(0)' }}
              className="flex-1 overflow-y-auto overscroll-contain p-6 sm:p-8"
            >
              <motion.div
                initial={reducedMotion ? undefined : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.08, ease: SMOOTH_EASE }}
                className="flex items-start justify-between gap-4 border-b border-[rgba(23,24,21,0.10)] pb-4"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#C97A4E]">
                    <Sparkles className="h-3 w-3 text-[#6D4AFF]" />
                    Institutional Impact &amp; Brand Report
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#171815] sm:text-2xl">
                    InteractUp National Impact &amp; Brand Legacy
                  </h3>
                  <p className="mt-0.5 text-xs text-[#777386]">
                    Pan-India Ecosystem Across 6,000+ Members &amp; 45+ Campuses — Audited Execution, Leadership &amp; Industry Collaboration
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playSound('modalClose');
                    onClose();
                  }}
                  aria-label="Close impact modal"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[rgba(23,24,21,0.14)] bg-white text-[#171815] transition-transform hover:scale-105 hover:bg-[#171815] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </motion.div>

              {/* Hero Dark Banner with Shimmer Sweep */}
              <motion.div
                initial={reducedMotion ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.42, delay: 0.14, ease: SMOOTH_EASE }}
                className="relative mt-5 overflow-hidden rounded-2xl bg-[#141928] p-6 text-white shadow-lg"
              >
                {!reducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ x: '-100%', opacity: 0.45 }}
                    animate={{ x: '220%', opacity: 0 }}
                    transition={{ duration: 1.1, delay: 0.25, ease: 'easeOut' }}
                    className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />
                )}
                <span className="inline-block rounded-full border border-[#F0C24B]/40 bg-[#F0C24B]/15 px-3 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#FBE29D]">
                  Global Movement • 6,000+ Voices
                </span>
                <h4 className="mt-3 font-display text-xl font-extrabold uppercase tracking-[-0.01em] text-white sm:text-2xl">
                  Where Nervous Talkers Become National Leaders.
                </h4>
                <p className="mt-2 max-w-2xl text-xs leading-relaxed text-white/80 sm:text-sm">
                  InteractUp started with a practical goal: to help college students, MBA scholars, and young professionals overcome stage anxiety, move beyond transactional networking, and build confidence in a supportive peer-led community.
                </p>
              </motion.div>

              {/* 01 / Verifiable Scale */}
              <div className="mt-7">
                <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#58B8A2]">
                  01 / Verifiable Scale
                </p>
                <h4 className="mt-0.5 font-display text-lg font-bold text-[#171815]">
                  National Footprint &amp; Ecosystem Metrics
                </h4>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {IMPACT_METRICS.map((m, idx) => (
                    <motion.div
                      key={m.label}
                      initial={reducedMotion ? undefined : { opacity: 0, y: 16, scale: 0.94 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ root: scrollRef, once: true, amount: 0.15 }}
                      whileHover={{ y: -4, scale: 1.02 }}
                      transition={{
                        duration: 0.34,
                        delay: idx * 0.05,
                        ease: SMOOTH_EASE,
                      }}
                      className="rounded-2xl border border-[rgba(23,24,21,0.10)] bg-white p-4 transition-colors hover:border-[#6D4AFF]/45 hover:bg-[#FAF6FF] hover:shadow-[0_10px_24px_rgba(109,74,255,0.08)]"
                    >
                      <p className="font-display text-2xl font-extrabold text-[#171815]">
                        {m.value}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-[#29253B]">
                        {m.label}
                      </p>
                      <p className="mt-1 text-[11px] text-[#777386]">{m.sub}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* 02 / Institutional Foundations */}
              <div className="mt-7">
                <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#58B8A2]">
                  02 / Institutional Foundations
                </p>
                <h4 className="mt-0.5 font-display text-lg font-bold text-[#171815]">
                  The Goodwill Pillars of InteractUp
                </h4>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {IMPACT_PILLARS.map((pillar, idx) => {
                    const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                    const cardKey = `pillar-${idx}`;
                    const isRevealed = Boolean(revealedCards[cardKey]);
                    const hingeLeft = idx % 2 === 0;
                    const pillarSubtitles = [
                      '2-Min Stage · Instant Loving Feedback',
                      'Zero Ego · Pure Peer Support',
                      'Casing · GD · Executive Presence',
                      'Safe Sanctuary · Weekly Mixers',
                    ];

                    return (
                      <motion.div
                        key={pillar.title}
                        initial={reducedMotion ? undefined : { opacity: 0, y: 18, scale: 0.94 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ root: scrollRef, once: true, amount: 0.15 }}
                        transition={{
                          duration: 0.36,
                          delay: idx * 0.06,
                          ease: SMOOTH_EASE,
                        }}
                        style={{ perspective: 1100 }}
                        className="group relative min-h-[210px] overflow-hidden rounded-2xl border border-[rgba(23,24,21,0.12)] bg-white p-4 transition-colors hover:border-[#6D4AFF]/45 hover:shadow-[0_10px_24px_rgba(109,74,255,0.08)]"
                      >
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#F5F0FF] text-[#6D4AFF] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6">
                          <Icon className="h-4 w-4" />
                        </span>
                        <h5 className="mt-2.5 font-display text-sm font-bold text-[#171815]">
                          {pillar.title}
                        </h5>
                        <p className="mt-1 text-[11px] leading-relaxed text-[#777386]">
                          {pillar.description}
                        </p>

                        {/* Traditional Carved Teak & Brass Hinged Door */}
                        <motion.button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            revealCard(cardKey);
                          }}
                          initial={false}
                          animate={
                            isRevealed
                              ? reducedMotion
                                ? { opacity: 0, pointerEvents: 'none' }
                                : {
                                    rotateY: hingeLeft ? -105 : 105,
                                    opacity: 0,
                                    pointerEvents: 'none',
                                  }
                              : {
                                  rotateY: 0,
                                  opacity: 1,
                                  pointerEvents: 'auto',
                                }
                          }
                          transition={{ duration: 0.62, ease: SMOOTH_EASE }}
                          style={{
                            transformOrigin: hingeLeft ? 'left center' : 'right center',
                            transformStyle: 'preserve-3d',
                            backfaceVisibility: 'hidden',
                            background:
                              'linear-gradient(155deg, #6B3E1E 0%, #4A2811 52%, #2F1809 100%)',
                          }}
                          aria-label={`Open door for ${pillar.title}`}
                          aria-hidden={isRevealed}
                          tabIndex={isRevealed ? -1 : 0}
                          className="absolute inset-0 z-10 flex cursor-pointer flex-col justify-between border-2 border-[#C89B54]/70 p-4 text-left shadow-[inset_0_0_24px_rgba(20,10,4,0.6)]"
                        >
                          {/* Inner Carved Brass Frame */}
                          <div className="pointer-events-none absolute inset-2 rounded-lg border border-[#E5C17A]/45" />
                          {/* Brass Door Handle Ring */}
                          <span
                            aria-hidden="true"
                            className={`absolute top-1/2 h-6 w-2.5 -translate-y-1/2 rounded-full border border-[#FDE68A] bg-gradient-to-b from-[#FDE68A] to-[#9A5B13] shadow ${
                              hingeLeft ? 'right-2.5' : 'left-2.5'
                            }`}
                          />

                          <div className="relative flex items-center justify-between">
                            <span className="font-mono-tech text-[9px] font-bold uppercase tracking-[0.14em] text-[#FDE68A]">
                              Pillar 0{idx + 1}
                            </span>
                            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E5C17A]/50 bg-[#3B1E0C]/80 text-[#FDE68A]">
                              <Icon className="h-3.5 w-3.5" />
                            </span>
                          </div>

                          <div className="relative pr-3">
                            <p className="font-display text-sm font-bold leading-snug text-[#FFF6E5]">
                              {pillar.title}
                            </p>
                            <p className="mt-1 text-[10px] leading-snug text-[#E8C89B]/90">
                              {pillarSubtitles[idx % pillarSubtitles.length]}
                            </p>
                          </div>

                          <div className="relative flex items-center gap-1.5 font-mono-tech text-[9px] font-semibold uppercase tracking-[0.12em] text-[#FDE68A]">
                            <Sparkles className="h-2.5 w-2.5" />
                            <span>Tap to Open Door</span>
                          </div>
                        </motion.button>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* 03 / Institutional Track Record */}
              <div className="mt-7">
                <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#58B8A2]">
                  03 / Institutional Track Record
                </p>
                <h4 className="mt-0.5 font-display text-lg font-bold text-[#171815]">
                  Landmark Milestones &amp; Hall of Fame
                </h4>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {IMPACT_MILESTONES.map((ms, idx) => {
                    const cardKey = `milestone-${idx}`;
                    const isRevealed = Boolean(revealedCards[cardKey]);
                    const hingeLeft = idx % 2 === 0;
                    const milestoneTags = [
                      '1,200+ Delegates · 35 Campuses',
                      '850+ Sponsored Students · 100% Free',
                      'McKinsey & BCG Alumni · Live Casing',
                    ];

                    return (
                      <motion.div
                        key={ms.title}
                        initial={reducedMotion ? undefined : { opacity: 0, y: 18, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ root: scrollRef, once: true, amount: 0.15 }}
                        transition={{
                          duration: 0.36,
                          delay: idx * 0.06,
                          ease: SMOOTH_EASE,
                        }}
                        style={{ perspective: 1100 }}
                        className="relative min-h-[190px] overflow-hidden rounded-2xl border border-[rgba(23,24,21,0.12)] bg-white p-4 transition-colors hover:border-[#C97A4E]/50 hover:shadow-[0_10px_24px_rgba(201,122,78,0.1)]"
                      >
                        <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] text-[#C97A4E]">
                          <Award className="h-3 w-3" />
                          {ms.kicker}
                        </span>
                        <h5 className="mt-1.5 font-display text-sm font-bold text-[#171815]">
                          {ms.title}
                        </h5>
                        <p className="mt-1 text-[11px] leading-relaxed text-[#777386]">
                          {ms.description}
                        </p>

                        {/* Antique Parchment & Wax-Seal Hinged Archive Door */}
                        <motion.button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            revealCard(cardKey);
                          }}
                          initial={false}
                          animate={
                            isRevealed
                              ? reducedMotion
                                ? { opacity: 0, pointerEvents: 'none' }
                                : {
                                    rotateY: hingeLeft ? -105 : 105,
                                    opacity: 0,
                                    pointerEvents: 'none',
                                  }
                              : {
                                  rotateY: 0,
                                  opacity: 1,
                                  pointerEvents: 'auto',
                                }
                          }
                          transition={{ duration: 0.62, ease: SMOOTH_EASE }}
                          style={{
                            transformOrigin: hingeLeft ? 'left center' : 'right center',
                            transformStyle: 'preserve-3d',
                            backfaceVisibility: 'hidden',
                            background:
                              'linear-gradient(155deg, #F6E9CC 0%, #EAD4A6 58%, #D4B277 100%)',
                          }}
                          aria-label={`Unseal ${ms.title}`}
                          aria-hidden={isRevealed}
                          tabIndex={isRevealed ? -1 : 0}
                          className="absolute inset-0 z-10 flex cursor-pointer flex-col justify-between border-2 border-[#9B7342]/75 p-4 text-left shadow-[inset_0_0_20px_rgba(120,76,28,0.2)]"
                        >
                          <div className="pointer-events-none absolute inset-2 rounded-lg border border-[#8B5D22]/35" />
                          {/* Crimson Royal Wax Seal */}
                          <span
                            aria-hidden="true"
                            className={`absolute top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-[#FDE68A]/70 bg-gradient-to-br from-[#B91C1C] to-[#7F1D1D] text-[10px] font-bold text-[#FEF3C7] shadow-md ${
                              hingeLeft ? 'right-3' : 'left-3'
                            }`}
                          >
                            ★
                          </span>

                          <div className="relative flex items-center justify-between">
                            <span className="font-mono-tech text-[9px] font-bold uppercase tracking-[0.12em] text-[#7D4F1D]">
                              Archive 0{idx + 1} · {ms.kicker}
                            </span>
                          </div>

                          <div className="relative pr-6">
                            <p className="font-display text-sm font-bold leading-snug text-[#2A1B0E]">
                              {ms.title}
                            </p>
                            <p className="mt-1 text-[10px] font-medium text-[#5C3D1E]">
                              {milestoneTags[idx % milestoneTags.length]}
                            </p>
                          </div>

                          <div className="relative flex items-center gap-1.5 font-mono-tech text-[9px] font-bold uppercase tracking-[0.1em] text-[#7A4414]">
                            <Award className="h-3 w-3" />
                            <span>Tap to Unseal Door</span>
                          </div>
                        </motion.button>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* 04 / Member Outcomes */}
              <div className="mt-7">
                <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#58B8A2]">
                  04 / Member Outcomes
                </p>
                <h4 className="mt-0.5 font-display text-lg font-bold text-[#171815]">
                  Voices of Transformation
                </h4>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {[
                    {
                      quote:
                        'In my first week at B-school, I shook every time a professor called my name. Four weeks at InteractUp completely rewired my confidence. I ended up placing in top-bracket consulting.',
                      name: 'Arjun S.',
                      role: 'MBA Student, Class of 2026',
                      highlight: 'Top-Bracket Consulting Placement',
                    },
                    {
                      quote:
                        'Most college clubs are about ego and hierarchy. InteractUp is the complete opposite. It is an authentic safe space where people genuinely cheer for your growth.',
                      name: 'Rhea K.',
                      role: 'Undergraduate Leader, Delhi Chapter',
                      highlight: 'Zero-Ego Peer Sanctuary',
                    },
                    {
                      quote:
                        'The Connect Circles saved my mental health during placement season. Having a group of 5,000 supportive peers behind you makes you unstoppable.',
                      name: 'Tanvi M.',
                      role: 'Core Committee Member',
                      highlight: '5,000+ Supportive Peers',
                    },
                  ].map((v, idx) => {
                    const cardKey = `voice-${idx}`;
                    const isRevealed = Boolean(revealedCards[cardKey]);
                    const hingeLeft = idx % 2 === 0;

                    return (
                      <motion.div
                        key={v.name}
                        initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ root: scrollRef, once: true, amount: 0.15 }}
                        transition={{
                          duration: 0.36,
                          delay: idx * 0.06,
                          ease: SMOOTH_EASE,
                        }}
                        style={{ perspective: 1100 }}
                        className="relative flex min-h-[195px] flex-col justify-between overflow-hidden rounded-2xl border border-[rgba(23,24,21,0.12)] bg-white p-4 transition-colors hover:border-[#58B8A2]/50 hover:shadow-[0_10px_24px_rgba(88,184,162,0.1)]"
                      >
                        <p className="text-[11px] leading-relaxed text-[#55545D]">
                          &ldquo;{v.quote}&rdquo;
                        </p>
                        <div className="mt-3 border-t border-[rgba(23,24,21,0.08)] pt-2.5">
                          <p className="font-display text-xs font-bold text-[#171815]">
                            {v.name}
                          </p>
                          <p className="text-[10px] text-[#777386]">{v.role}</p>
                        </div>

                        {/* Traditional Heritage Emerald & Gold Haveli Door */}
                        <motion.button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            revealCard(cardKey);
                          }}
                          initial={false}
                          animate={
                            isRevealed
                              ? reducedMotion
                                ? { opacity: 0, pointerEvents: 'none' }
                                : {
                                    rotateY: hingeLeft ? -105 : 105,
                                    opacity: 0,
                                    pointerEvents: 'none',
                                  }
                              : {
                                  rotateY: 0,
                                  opacity: 1,
                                  pointerEvents: 'auto',
                                }
                          }
                          transition={{ duration: 0.62, ease: SMOOTH_EASE }}
                          style={{
                            transformOrigin: hingeLeft ? 'left center' : 'right center',
                            transformStyle: 'preserve-3d',
                            backfaceVisibility: 'hidden',
                            background:
                              'linear-gradient(155deg, #1E5649 0%, #143D34 55%, #0B251F 100%)',
                          }}
                          aria-label={`Open story from ${v.name}`}
                          aria-hidden={isRevealed}
                          tabIndex={isRevealed ? -1 : 0}
                          className="absolute inset-0 z-10 flex cursor-pointer flex-col justify-between border-2 border-[#D4AF37]/65 p-4 text-left shadow-[inset_0_0_24px_rgba(4,20,16,0.55)]"
                        >
                          <div className="pointer-events-none absolute inset-2 rounded-lg border border-[#FDE68A]/35" />
                          {/* Golden Latch Knob */}
                          <span
                            aria-hidden="true"
                            className={`absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border border-[#FFF3B8] bg-gradient-to-br from-[#FDE68A] to-[#B47B1B] shadow ${
                              hingeLeft ? 'right-3' : 'left-3'
                            }`}
                          />

                          <div className="relative flex items-center justify-between">
                            <span className="font-mono-tech text-[9px] font-bold uppercase tracking-[0.14em] text-[#A7F3D0]">
                              Voice 0{idx + 1}
                            </span>
                            <span className="rounded-full border border-[#FDE68A]/40 bg-[#0F2F28] px-2 py-0.5 font-mono-tech text-[8px] font-semibold text-[#FDE68A]">
                              Member Story
                            </span>
                          </div>

                          <div className="relative pr-5">
                            <p className="font-display text-sm font-bold text-[#F7FDFB]">
                              {v.name}
                            </p>
                            <p className="mt-0.5 text-[10px] text-[#A7F3D0]/85">
                              {v.role}
                            </p>
                            <p className="mt-1.5 text-[10px] font-medium text-[#FDE68A]">
                              &ldquo;{v.highlight}&rdquo;
                            </p>
                          </div>

                          <div className="relative flex items-center gap-1.5 font-mono-tech text-[9px] font-semibold uppercase tracking-[0.12em] text-[#FDE68A]">
                            <Sparkles className="h-2.5 w-2.5" />
                            <span>Tap to Open Door</span>
                          </div>
                        </motion.button>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              <motion.div
                initial={reducedMotion ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ root: scrollRef, once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease: SMOOTH_EASE }}
                className="mt-7 rounded-2xl border border-[rgba(23,24,21,0.10)] bg-gradient-to-br from-[#F5F0FF] via-white to-[#F8DCC7]/40 p-5 text-center"
              >
                <h4 className="font-display text-base font-bold text-[#171815]">
                  Ready to Experience the Movement?
                </h4>
                <p className="mt-1 text-xs text-[#777386]">
                  Join 6,000+ ambitious students across India. Participate in our next impromptu speaking challenge or bring an InteractUp chapter to your college.
                </p>
                <div className="mt-3.5 flex flex-wrap justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      redirectWithVortex(
                        WHATSAPP_GROUP_URL,
                        'whatsapp',
                        'Entering InteractUp WhatsApp...'
                      );
                    }}
                    className="rounded-xl bg-[#171815] px-4 py-2 font-mono-tech text-[10px] font-bold uppercase tracking-[0.06em] text-white transition-transform hover:scale-105 hover:bg-[#2E3546]"
                  >
                    Join Community
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      redirectWithVortex(
                        GOOGLE_FORM_URL,
                        'form',
                        'Opening Chapter Partner Form...'
                      );
                    }}
                    className="rounded-xl bg-[#6D4AFF] px-4 py-2 font-mono-tech text-[10px] font-bold uppercase tracking-[0.06em] text-white transition-transform hover:scale-105 hover:bg-[#5B38EE]"
                  >
                    Partner / Start a Chapter
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};
