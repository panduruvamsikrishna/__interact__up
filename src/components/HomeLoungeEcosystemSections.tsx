import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Flame,
  Layers,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import {
  ACTIVE_COMPETITIONS,
  ECOSYSTEM_CARDS,
  ECOSYSTEM_CATEGORIES,
  LIVE_PROJECT_TRACKS,
  WORK_PROMISE_ITEMS,
  type EcosystemCategory,
} from '../config/homeEcosystemData';
import { OurImpactModal } from './OurImpactModal';
import { CardEditorialIllustration } from './book/CardEditorialArt';
import { useBookReader } from './book/BookReaderProvider';
import { InteractiveCard } from './motion/InteractiveCard';
import { ScrollReveal } from './motion/ScrollReveal';
import { AnimatedActionIcon } from './icons/AnimatedActionIcon';
import { useSound } from '../controllers/SoundController';
import { useVortexRedirect } from '../controllers/VortexRedirectController';
import { GOOGLE_FORM_URL } from '../config/externalLinks';

const STATUS_BADGE_STYLE = {
  amber: 'border-[#F0C24B]/60 bg-[#FBE29D]/80 text-[#171815]',
  rose: 'border-[#F3B9D0]/70 bg-[#FCE7F3] text-[#171815]',
  mint: 'border-[#58B8A2]/50 bg-[#C4F1DC]/80 text-[#171815]',
} as const;

const PROMISE_BADGE_STYLE = {
  primary: 'bg-[#E5D8FF] text-[#29253B]',
  secondary: 'bg-[#C4F1DC] text-[#171815]',
  blue: 'bg-[#FBE29D] text-[#171815]',
} as const;

const CARD_PASTEL_BG = {
  primary: '!bg-[#E5D8FF] !border-[#171815]/12',
  secondary: '!bg-[#C4F1DC] !border-[#171815]/12',
  blue: '!bg-[#FBE29D] !border-[#171815]/12',
} as const;

export const HomeLoungeEcosystemSections: React.FC = () => {
  const { playSound } = useSound();
  const { redirectWithVortex } = useVortexRedirect();
  const { openBook } = useBookReader();
  const reducedMotion = Boolean(useReducedMotion());

  const [compIndex, setCompIndex] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [impactModalOpen, setImpactModalOpen] = useState(false);
  const [allListModalOpen, setAllListModalOpen] = useState(false);
  const [appliedIds, setAppliedIds] = useState<Record<string, boolean>>({});
  const [selectedProjectId, setSelectedProjectId] = useState('stock-audit');
  const [ecoCategory, setEcoCategory] = useState<'All' | EcosystemCategory>('All');
  const [showAllEcosystems, setShowAllEcosystems] = useState(false);

  // Auto-advance Active Competitions smoothly every 3.4s
  useEffect(() => {
    if (carouselPaused || impactModalOpen || allListModalOpen) return;
    const timer = window.setInterval(() => {
      setCompIndex((prev) => (prev + 1) % ACTIVE_COMPETITIONS.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [carouselPaused, impactModalOpen, allListModalOpen]);

  // Close modals on Escape
  useEffect(() => {
    if (!impactModalOpen && !allListModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playSound('modalClose');
        setImpactModalOpen(false);
        setAllListModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [impactModalOpen, allListModalOpen, playSound]);

  const currentComp = ACTIVE_COMPETITIONS[compIndex];

  const selectedProject = useMemo(
    () =>
      LIVE_PROJECT_TRACKS.find((t) => t.id === selectedProjectId) ??
      LIVE_PROJECT_TRACKS[2],
    [selectedProjectId]
  );

  const filteredEcosystems = useMemo(() => {
    const list =
      ecoCategory === 'All'
        ? ECOSYSTEM_CARDS
        : ECOSYSTEM_CARDS.filter((c) => c.category === ecoCategory);
    if (ecoCategory === 'All' && !showAllEcosystems) {
      return list.slice(0, 6);
    }
    return list;
  }, [ecoCategory, showAllEcosystems]);

  const handleQuickApply = (id: string) => {
    playSound('actionSuccess');
    setAppliedIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="mx-auto max-w-6xl space-y-14 px-5 pb-16 pt-4 sm:px-10 lg:px-14">
      {/* Quick Section Jump Strip for Effortless Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[rgba(23,24,21,0.10)] bg-[#FAF8F4]/90 px-4 py-2.5 backdrop-blur-sm">
        <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#777386]">
          Jump to Section
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { href: '#home-competitions', label: '01 · Competitions & Promise' },
            { href: '#home-live-projects', label: '02 · Live Projects' },
            { href: '#home-ecosystems', label: '03 · 12+ Ecosystems' },
          ].map((nav) => (
            <a
              key={nav.href}
              href={nav.href}
              className="rounded-full border border-[rgba(23,24,21,0.12)] bg-white px-3 py-1 font-mono-tech text-[10px] font-semibold text-[#29253B] transition-colors hover:border-[#6D4AFF] hover:text-[#6D4AFF]"
            >
              {nav.label}
            </a>
          ))}
        </div>
      </div>

      {/* ================================================================
          1. ACTIVE COMPETITIONS (AUTO-CAROUSEL) + OUR WORK PROMISE
         ================================================================ */}
      <ScrollReveal>
        <div id="home-competitions" className="scroll-mt-24 grid gap-7 lg:grid-cols-2">
          {/* Left: Active Competitions Auto-Rotating Carousel */}
          <section
            onMouseEnter={() => setCarouselPaused(true)}
            onMouseLeave={() => setCarouselPaused(false)}
            className="surface-card flex h-full flex-col justify-between rounded-[28px] p-6 sm:p-7"
          >
            <div className="flex flex-1 flex-col">
              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(23,24,21,0.14)] bg-[#FFF8F5] px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#C95E5A]">
                  <Flame className="h-3 w-3" />
                  Active Competitions
                </span>
                <h2 className="mt-2.5 font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#171815]">
                  Don&apos;t Just Watch.{' '}
                  <span className="border-b-[3px] border-[#6D4AFF] pb-0.5">
                    Jump In!
                  </span>
                </h2>
              </div>

              <div className="mt-5 flex flex-1 flex-col items-center justify-center overflow-hidden rounded-2xl border border-[rgba(23,24,21,0.10)] bg-[#FFF8F5]/90 p-6 text-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentComp.id}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center"
                  >
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] ${
                        STATUS_BADGE_STYLE[currentComp.statusTone]
                      }`}
                    >
                      {currentComp.status}
                    </span>

                    <h3 className="mt-4 max-w-md font-display text-lg font-extrabold uppercase leading-snug tracking-[-0.01em] text-[#171815] sm:text-xl">
                      {currentComp.title}
                    </h3>

                    <p className="mt-2.5 max-w-md text-xs leading-relaxed text-[#777386]">
                      {currentComp.shortSummary}
                    </p>

                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() =>
                          redirectWithVortex(
                            GOOGLE_FORM_URL,
                            'form',
                            `Applying for ${currentComp.title}...`
                          )
                        }
                        className="inline-flex items-center gap-2 rounded-xl bg-[#171815] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#6D4AFF]"
                      >
                        <span>Apply Now &amp; Register</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Bottom Controls: Dots + OUR IMPACT + VIEW ALL LIST */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Competition slides">
                {ACTIVE_COMPETITIONS.map((c, idx) => {
                  const active = idx === compIndex;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        playSound('tabSwitch');
                        setCompIndex(idx);
                      }}
                      aria-label={`Show ${c.title}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        active
                          ? 'w-5 bg-[#171815]'
                          : 'w-2 bg-[#171815]/20 hover:bg-[#171815]/45'
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playSound('modalOpen');
                    setImpactModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#F0C24B]/80 bg-[#FBE29D]/60 px-3 py-1.5 font-mono-tech text-[10px] font-bold uppercase tracking-[0.06em] text-[#171815] transition-colors hover:bg-[#FBE29D]"
                >
                  <Sparkles className="h-3 w-3 text-[#C97A4E]" />
                  <span>Our Impact</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playSound('modalOpen');
                    setAllListModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[rgba(23,24,21,0.18)] bg-white px-3 py-1.5 font-mono-tech text-[10px] font-bold uppercase tracking-[0.06em] text-[#171815] transition-colors hover:border-[#171815] hover:bg-[#171815] hover:text-white"
                >
                  <span>View All List</span>
                </button>
              </div>
            </div>
          </section>

          {/* Right: Our Work Promise — Development & Happiness */}
          <section className="surface-card flex flex-col justify-between rounded-[28px] p-6 sm:p-7">
            <div>
              <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#777386]">
                Our Work Promise
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#171815]">
                Development &amp; Happiness
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#777386]">
                Dedicated pathways built to accelerate career readiness, real-world execution, and authentic growth for every member.
              </p>

              <div className="mt-5 space-y-3">
                {WORK_PROMISE_ITEMS.map((item) => (
                  <div
                    key={item.audience}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[#FFF8F5]/80 p-4"
                  >
                    <span
                      className={`inline-block rounded-md px-2.5 py-0.5 font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em] ${
                        PROMISE_BADGE_STYLE[item.badgeTone]
                      }`}
                    >
                      {item.audience}
                    </span>
                    <h3 className="mt-2 font-display text-sm font-bold uppercase text-[#171815]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#777386]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </ScrollReveal>

      {/* ================================================================
          2. HANDS-ON LIVE PROJECTS BEYOND TEXTBOOKS (INTERACTIVE)
         ================================================================ */}
      <ScrollReveal>
        <section id="home-live-projects" className="scroll-mt-24 surface-card min-w-0 overflow-hidden rounded-[28px] p-5 sm:p-9">
          <div className="grid min-w-0 gap-6 lg:grid-cols-[1.05fr_1.15fr]">
            {/* Left: Selected Track Details */}
            <div className="flex min-w-0 flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(23,24,21,0.12)] bg-[#F5F0FF] px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] text-[#6D4AFF]">
                    <Layers className="h-3 w-3" />
                    Live Projects &amp; Real-World Execution
                  </span>
                  <span className="rounded-full bg-[#C4F1DC]/80 px-3 py-1 font-mono-tech text-[10px] font-semibold text-[#171815]">
                    Pan-India Reach (45+ Cities)
                  </span>
                </div>

                <h2 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.02em] text-[#171815] sm:text-3xl">
                  Hands-On{' '}
                  <span className="border-b-[3px] border-[#6D4AFF] pb-0.5">
                    Live Projects
                  </span>{' '}
                  Beyond Textbooks
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#777386] sm:text-sm">
                  Bridging academics and the real corporate world—our vetted pan-India cohorts of multidisciplinary student leaders execute structured on-ground assignments across Indian cities.
                </p>

                <motion.div
                  key={selectedProject.id}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mt-5 rounded-2xl border border-[rgba(23,24,21,0.12)] bg-[#FFF8F5]/90 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold ${
                        selectedProject.badgeTone === 'mint'
                          ? 'bg-[#C4F1DC] text-[#171815]'
                          : 'bg-[#FBE29D] text-[#171815]'
                      }`}
                    >
                      <Check className="h-3 w-3" />
                      {selectedProject.badge}
                    </span>
                    <span className="font-mono-tech text-[10px] text-[#777386]">
                      Trained Pan-India Field Audit Teams
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-[#171815]">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#55545D]">
                    {selectedProject.detailDesc}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {selectedProject.cities.map((city) => (
                      <span
                        key={city}
                        className="rounded-lg border border-[rgba(23,24,21,0.12)] bg-white px-2.5 py-1 font-mono-tech text-[10px] font-medium text-[#29253B]"
                      >
                        {city}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    redirectWithVortex(
                      GOOGLE_FORM_URL,
                      'form',
                      'Opening Live Project Collaborations Form...'
                    )
                  }
                  className="inline-flex max-w-full items-center justify-center gap-2 rounded-xl bg-[#171815] px-4 py-2.5 text-center text-[11px] font-semibold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#6D4AFF] sm:text-xs sm:tracking-[0.05em]"
                >
                  <span>Apply for Live Project Collaborations</span>
                  <AnimatedActionIcon kind="arrow" size={12} />
                </button>
                <span className="inline-flex items-center gap-2 rounded-xl border border-[rgba(23,24,21,0.14)] bg-white px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#171815] sm:text-xs sm:tracking-[0.05em]">
                  42 Active City Chapters
                </span>
              </div>
            </div>

            {/* Right: Clickable Past & Active Live Project Tracks */}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#29253B]">
                  Past &amp; Active Live Project Tracks
                </span>
                <span className="font-mono-tech text-[10px] text-[#777386]">
                  Click any track to preview
                </span>
              </div>

              <div className="mt-3 space-y-2.5">
                {LIVE_PROJECT_TRACKS.map((track) => {
                  const active = track.id === selectedProject.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => {
                        playSound('tabSwitch');
                        setSelectedProjectId(track.id);
                      }}
                      className={`flex w-full min-w-0 flex-col items-start gap-2 rounded-2xl border px-4 py-3 text-left transition-all sm:flex-row sm:items-center sm:justify-between sm:gap-3 ${
                        active
                          ? 'border-[#171815] bg-white shadow-[0_6px_18px_rgba(23,24,21,0.08)]'
                          : 'border-[var(--border-subtle)] bg-[#FFF8F5]/75 hover:border-[#9075E8]/45 hover:bg-white'
                      }`}
                    >
                      <div className="min-w-0 w-full">
                        <p className="font-display text-sm font-bold text-[#171815] sm:truncate">
                          {track.title}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-snug text-[#777386] sm:truncate">
                          {track.shortDesc}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 font-mono-tech text-[10px] font-semibold ${
                          track.badgeTone === 'mint'
                            ? 'bg-[#C4F1DC]/80 text-[#171815]'
                            : 'bg-[#FBE29D]/80 text-[#171815]'
                        }`}
                      >
                        {track.badge}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ================================================================
          3. EVERYTHING UNDER ONE ROOF (12+ SPECIALIZED ECOSYSTEMS)
         ================================================================ */}
      <ScrollReveal>
        <section id="home-ecosystems" className="scroll-mt-24 surface-card rounded-[28px] p-7 sm:p-9">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(23,24,21,0.14)] bg-[#FFF8F5] px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#C95E5A]">
              12+ Specialized Ecosystems
            </span>
            <h2 className="mt-2.5 font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#171815] sm:text-4xl">
              Everything Under One{' '}
              <span className="border-b-[3px] border-[#6D4AFF] pb-0.5">
                Roof
              </span>
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#777386] sm:text-sm">
              From conquering stage fear and financial valuation to live industry projects and global exchanges—every initiative is built for holistic growth.
            </p>

            {/* Filter Tabs */}
            <div className="mt-5 inline-flex flex-wrap justify-center gap-1 rounded-2xl border border-[var(--border-subtle)] bg-[#FFF8F5]/85 p-1">
              {(['All', ...ECOSYSTEM_CATEGORIES] as const).map((cat) => {
                const active = ecoCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      playSound('tabSwitch');
                      setEcoCategory(cat);
                    }}
                    className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#171815] text-white'
                        : 'text-[#777386] hover:text-[#171815]'
                    }`}
                  >
                    {cat === 'All' ? `All Initiatives (${ECOSYSTEM_CARDS.length})` : cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEcosystems.map((card) => (
              <div key={card.id} className="block h-full">
                <InteractiveCard
                  onClick={(e) =>
                    openBook(
                      'home-lounge',
                      {
                        tag: card.category,
                        title: card.title,
                        subtitle: card.description,
                        meta: card.badge,
                        accent: card.accent,
                      },
                      e.currentTarget,
                      'scroll'
                    )
                  }
                  className={`group flex h-full cursor-pointer flex-col justify-between gap-4 rounded-[24px] border p-5 shadow-[0_8px_24px_rgba(23,24,21,0.05)] ${
                    CARD_PASTEL_BG[card.accent]
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <CardEditorialIllustration
                      title={card.title}
                      variant={card.accent}
                    />
                    <span className="rounded-full border border-[#171815]/25 bg-white/80 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#171815]">
                      {card.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold tracking-[-0.01em] text-[#171815]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#171815]/80">
                      {card.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-1 text-[11px] font-semibold text-[#171815]">
                    <span>{card.category}</span>
                    <span className="inline-flex items-center gap-1 transition-transform duration-200 group-hover:translate-x-0.5">
                      Explore <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </InteractiveCard>
              </div>
            ))}
          </div>

          {ecoCategory === 'All' && (
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  playSound('tabSwitch');
                  setShowAllEcosystems((prev) => !prev);
                }}
                className="rounded-full border border-[rgba(23,24,21,0.16)] bg-white px-5 py-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.06em] text-[#171815] transition-colors hover:border-[#6D4AFF] hover:text-[#6D4AFF]"
              >
                {showAllEcosystems
                  ? 'Show Compact View (6)'
                  : `View All ${ECOSYSTEM_CARDS.length} Ecosystems`}
              </button>
            </div>
          )}
        </section>
      </ScrollReveal>

      {/* ================================================================
          MODAL 1: OUR IMPACT — NATIONAL IMPACT & BRAND LEGACY (PORTAL)
         ================================================================ */}
      <OurImpactModal
        open={impactModalOpen}
        onClose={() => setImpactModalOpen(false)}
      />

      {/* ================================================================
          MODAL 2: VIEW ALL LIST — ACTIVE COMPETITIONS & SHOWCASES (PORTAL)
         ================================================================ */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {allListModalOpen && (
              <div
                role="dialog"
                aria-modal="true"
                aria-label="Active Competitions & Showcases"
                className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
              >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                playSound('modalClose');
                setAllListModalOpen(false);
              }}
              className="absolute inset-0 bg-[#111322]/75 backdrop-blur-sm"
            />
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[26px] border border-[rgba(23,24,21,0.16)] bg-[#FAF8F4] text-[#171815] shadow-[0_28px_72px_rgba(11,14,26,0.45)]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[rgba(23,24,21,0.10)] bg-white px-6 py-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-[#C97A4E]" />
                    <h3 className="font-display text-lg font-extrabold uppercase tracking-[-0.01em] text-[#171815] sm:text-xl">
                      Active Competitions &amp; Showcases
                    </h3>
                  </div>
                  <p className="mt-1 text-xs text-[#777386]">
                    Browse active public speaking showcases, debate tournaments, and wellness socials inside the InteractUp ecosystem.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playSound('modalClose');
                    setAllListModalOpen(false);
                  }}
                  aria-label="Close competitions list"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[rgba(23,24,21,0.14)] bg-white text-[#171815] hover:bg-[#171815] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="overflow-y-auto p-5 sm:p-6">
                <div className="overflow-hidden rounded-2xl border border-[rgba(23,24,21,0.14)] bg-white">
                  <div className="hidden grid-cols-[1.2fr_0.75fr_1.7fr_0.7fr] gap-4 bg-[#141928] px-5 py-3 font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em] text-white md:grid">
                    <span>Competition / Event Title</span>
                    <span>Status</span>
                    <span>Details &amp; Soft Skill Focus</span>
                    <span className="text-right">Action</span>
                  </div>

                  <div className="divide-y divide-[rgba(23,24,21,0.10)]">
                    {ACTIVE_COMPETITIONS.map((comp) => {
                      const applied = Boolean(appliedIds[comp.id]);
                      return (
                        <div
                          key={comp.id}
                          className="grid gap-3 px-5 py-4 md:grid-cols-[1.2fr_0.75fr_1.7fr_0.7fr] md:items-center md:gap-4"
                        >
                          <h4 className="font-display text-sm font-extrabold uppercase leading-snug text-[#171815]">
                            {comp.title}
                          </h4>

                          <div>
                            <span
                              className={`inline-block rounded-lg border px-2.5 py-1 font-mono-tech text-[10px] font-bold uppercase leading-tight ${
                                STATUS_BADGE_STYLE[comp.statusTone]
                              }`}
                            >
                              {comp.status}
                            </span>
                          </div>

                          <p className="text-xs leading-relaxed text-[#55545D]">
                            {comp.fullDetails}
                          </p>

                          <div className="flex md:justify-end">
                            <button
                              type="button"
                              onClick={() => handleQuickApply(comp.id)}
                              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono-tech text-[10px] font-bold uppercase tracking-[0.06em] transition-colors ${
                                applied
                                  ? 'bg-[#C4F1DC] text-[#171815]'
                                  : 'bg-[#6D4AFF] text-white hover:bg-[#5B38EE]'
                              }`}
                            >
                              {applied ? (
                                <>
                                  <Check className="h-3.5 w-3.5" />
                                  <span>Applied</span>
                                </>
                              ) : (
                                <span>Quick Apply</span>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>,
          document.body
        )}
    </div>
  );
};
