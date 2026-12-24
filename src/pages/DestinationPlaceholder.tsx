import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronDown,
  ExternalLink,
  MapPin,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { type NavDestination } from '../config/navigation';
import { DESTINATION_CONTENT, type DestinationTint } from '../config/destinationContent';
import {
  EXTERNAL_APPLICATION_LINKS,
  GOOGLE_FORM_URL,
  WHATSAPP_GROUP_URL,
} from '../config/externalLinks';
import { useSound } from '../controllers/SoundController';
import { ThreeSceneVisual } from '../components/ThreeSceneVisual';
import { JournalDepthCarousel } from '../components/book/JournalDepthCarousel';

const ImmersionRobotScene = lazy(() =>
  import('../components/three/ImmersionRobotScene').then((m) => ({
    default: m.ImmersionRobotScene,
  }))
);

const SpeakerBoothStudio = lazy(() =>
  import('../components/SpeakerBoothStudio').then((m) => ({
    default: m.SpeakerBoothStudio,
  }))
);

const ImmersionProgrammeModules = lazy(() =>
  import('../components/ImmersionProgrammeModules').then((m) => ({
    default: m.ImmersionProgrammeModules,
  }))
);

const StreakArenaSimulatorSection = lazy(() =>
  import('../components/StreakArenaSimulatorSection').then((m) => ({
    default: m.StreakArenaSimulatorSection,
  }))
);

const CircleMatchQuiz = lazy(() =>
  import('../components/CircleMatchQuiz').then((m) => ({
    default: m.CircleMatchQuiz,
  }))
);

const AnnouncementsHubSection = lazy(() =>
  import('../components/AnnouncementsHubSection').then((m) => ({
    default: m.AnnouncementsHubSection,
  }))
);

const ImpactShowcaseBar = lazy(() =>
  import('../components/ImpactShowcaseBar').then((m) => ({
    default: m.ImpactShowcaseBar,
  }))
);

const StartupLaunchpadSection = lazy(() =>
  import('../components/StartupLaunchpadSection').then((m) => ({
    default: m.StartupLaunchpadSection,
  }))
);

const MindNutrientsSection = lazy(() =>
  import('../components/MindNutrientsSection').then((m) => ({
    default: m.MindNutrientsSection,
  }))
);

const NationalCommitteeDirectory = lazy(() =>
  import('../components/NationalCommitteeDirectory').then((m) => ({
    default: m.NationalCommitteeDirectory,
  }))
);
const ProposalRequestModal = lazy(() =>
  import('../components/ProposalRequestModal').then((m) => ({
    default: m.ProposalRequestModal,
  }))
);
import { ChecklistAchievementOverlay } from '../components/ChecklistAchievementOverlay';
import { SendButtonRocketLaunch } from '../components/SendButtonRocketLaunch';
import { useBookReader } from '../components/book/BookReaderProvider';
import { useVortexRedirect } from '../controllers/VortexRedirectController';
import { CentralizedApplicationPortal } from '../components/CentralizedApplicationPortal';
import { PartnershipBriefSection } from '../components/PartnershipBriefSection';
import { AnimatedNavigationIcon } from '../components/icons/AnimatedNavigationIcon';
import { AnimatedActionIcon } from '../components/icons/AnimatedActionIcon';
import { MotionButton } from '../components/motion/MotionButton';
import { AnimatedCounter } from '../components/motion/AnimatedCounter';
import { ScrollReveal } from '../components/motion/ScrollReveal';
import { LiveExperienceGallery } from '../components/LiveExperienceGallery';

interface DestinationPlaceholderProps {
  destination: NavDestination;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.02,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const TINT_HERO_GRADIENTS: Record<DestinationTint, string> = {
  peach: 'from-[#F8DCC7] to-[#F9CBA9]',
  lavender: 'from-[#F0E4E6] to-[#E9E0FF]',
  mint: 'from-[#E9EBE0] to-[#DCE8D5]',
  sky: 'from-[#F2ECDF] to-[#F4EBC6]',
};

const CARD_PASTEL_BG = {
  primary: '!bg-[#E5D8FF] !border-[#171815]/12',
  secondary: '!bg-[#C4F1DC] !border-[#171815]/12',
  blue: '!bg-[#FBE29D] !border-[#171815]/12',
} as const;

const CHAPTER_REGIONS = [
  'All India Chapters',
  'Bengaluru Hub',
  'Delhi NCR Hub',
  'Mumbai Hub',
];

export const DestinationPlaceholder: React.FC<DestinationPlaceholderProps> = ({
  destination,
}) => {
  const { playSound } = useSound();
  const { openBook } = useBookReader();
  const { redirectWithVortex } = useVortexRedirect();
  const content =
    DESTINATION_CONTENT[destination.id] ?? DESTINATION_CONTENT['immersion'];
  const [actionState, setActionState] = useState<'idle' | 'loading' | 'done'>('idle');
  const [activeTabIdx, setActiveTabIdx] = useState<0 | 1 | 2>(0);
  const [regionOpen, setRegionOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState(CHAPTER_REGIONS[0]);
  const [checkedSteps, setCheckedSteps] = useState<boolean[]>([true, false, false]);
  const [showAchievement, setShowAchievement] = useState(false);
  const [quickNote, setQuickNote] = useState('');
  const [noteStatus, setNoteStatus] = useState<'idle' | 'error' | 'sent'>('idle');
  const [rocketLaunchKey, setRocketLaunchKey] = useState(0);
  const [proposalModalOpen, setProposalModalOpen] = useState(false);
  const [immersionHeaderVisible, setImmersionHeaderVisible] = useState(true);
  const immersionNavRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (destination.id !== 'immersion') {
      setImmersionHeaderVisible(true);
      return;
    }

    const scrollContainer =
      (immersionNavRef.current?.closest('main') as HTMLElement | null) ??
      document.querySelector('main');

    const getScrollY = () => {
      if (scrollContainer && window.innerWidth >= 768) {
        return scrollContainer.scrollTop;
      }
      return window.scrollY;
    };

    let lastY = getScrollY();
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const currentY = getScrollY();
        const delta = currentY - lastY;

        if (currentY < 72) {
          setImmersionHeaderVisible(true);
        } else if (delta > 12) {
          setImmersionHeaderVisible(false);
        } else if (delta < -12) {
          setImmersionHeaderVisible(true);
        }

        lastY = currentY;
        ticking = false;
      });
    };

    scrollContainer?.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      scrollContainer?.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [destination.id]);
  const [isLaunching, setIsLaunching] = useState(false);
  const launchTimersRef = useRef<number[]>([]);

  useEffect(() => {
    setActiveTabIdx(0);
    setCheckedSteps([true, false, false]);
    setShowAchievement(false);
    setQuickNote('');
    setNoteStatus('idle');
  }, [destination.id]);

  const configuredFormUrl = content.applicationLinkKey
    ? EXTERNAL_APPLICATION_LINKS[content.applicationLinkKey]
    : null;

  const handlePrimaryAction = () => {
    if (configuredFormUrl) {
      redirectWithVortex(
        configuredFormUrl,
        'form',
        `Opening ${content.primaryAction}...`
      );
      return;
    }
    const actionLower = content.primaryAction.toLowerCase();
    if (actionLower.includes('join')) {
      redirectWithVortex(
        WHATSAPP_GROUP_URL,
        'whatsapp',
        'Entering InteractUp WhatsApp...'
      );
      return;
    }
    if (
      actionLower.includes('apply') ||
      actionLower.includes('enroll') ||
      actionLower.includes('submit')
    ) {
      redirectWithVortex(
        GOOGLE_FORM_URL,
        'form',
        `Opening ${content.primaryAction}...`
      );
      return;
    }
    if (destination.id === 'streak-arena') {
      window.dispatchEvent(new Event('interactup:streak-flame-boost'));
    }
    if (actionState !== 'idle') return;
    setActionState('loading');
    window.setTimeout(() => {
      setActionState('done');
      playSound('actionSuccess');
      window.setTimeout(() => setActionState('idle'), 1700);
    }, 340);
  };

  const toggleRegionMenu = () => {
    playSound(regionOpen ? 'dropdownClose' : 'dropdownOpen');
    setRegionOpen((prev) => !prev);
  };

  const selectRegion = (region: string) => {
    playSound('dropdownClose');
    setSelectedRegion(region);
    setRegionOpen(false);
  };

  const toggleMilestone = (idx: number) => {
    setCheckedSteps((prev) => {
      const next = prev.map((v, i) => (i === idx ? !v : v));
      if (next.every(Boolean)) {
        playSound('achievement');
      } else {
        playSound(next[idx] ? 'toggleOn' : 'toggleOff');
      }
      return next;
    });
  };

  useEffect(() => {
    return () => {
      launchTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleQuickNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLaunching) return;
    if (!quickNote.trim()) {
      playSound('errorGentle');
      setNoteStatus('error');
      window.setTimeout(() => setNoteStatus('idle'), 1500);
      return;
    }
    playSound('formSubmit');
    setQuickNote('');
    setIsLaunching(true);
    setRocketLaunchKey((k) => k + 1);

    launchTimersRef.current.forEach((id) => window.clearTimeout(id));
    const tDelivered = window.setTimeout(() => {
      setNoteStatus('sent');
      setIsLaunching(false);
      playSound('actionSuccess');
    }, 1050);
    const tReset = window.setTimeout(() => {
      setNoteStatus('idle');
    }, 3400);
    launchTimersRef.current = [tDelivered, tReset];
  };

  const completedCount = checkedSteps.filter(Boolean).length;
  const progressPct = Math.round(
    (completedCount / content.milestones.length) * 100
  );
  const prevProgressRef = useRef(progressPct);

  useEffect(() => {
    if (prevProgressRef.current < 100 && progressPct === 100) {
      setShowAchievement(true);
    }
    prevProgressRef.current = progressPct;
  }, [progressPct]);

  const visibleCards =
    activeTabIdx === 0
      ? content.cards
      : activeTabIdx === 1
      ? content.cards.filter((c) => c.filterGroup === 'groupA')
      : content.cards.filter((c) => c.filterGroup === 'groupB');

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="mx-auto max-w-6xl space-y-10 px-5 py-8 sm:px-9 sm:py-11"
    >
      {/* Top Eyebrow & Quick Action Strip */}
      <motion.div
        variants={itemVariants}
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/92 px-3.5 py-1.5 shadow-[0_8px_24px_rgba(109,74,255,0.08)]">
            <motion.span
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ duration: 2.4, repeat: Infinity }}
              className="h-2 w-2 rounded-full bg-[#2DD4BF]"
            />
            <span className="text-xs font-semibold text-[#1A1433]">
              {content.eyebrow}
            </span>
          </div>

          <div className="relative">
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={toggleRegionMenu}
              aria-expanded={regionOpen}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/92 px-3 py-1.5 text-xs font-medium text-[#29253B] shadow-xs transition-colors hover:border-[#9075E8]/40"
            >
              <MapPin className="h-3.5 w-3.5 text-[#F6A9A6]" />
              <span>{selectedRegion}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-[#777386] transition-transform duration-200 ${
                  regionOpen ? 'rotate-180' : ''
                }`}
              />
            </motion.button>

            <AnimatePresence>
              {regionOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.96 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 top-[calc(100%+6px)] z-30 w-48 rounded-2xl border border-[var(--border-subtle)] bg-white p-1.5 shadow-[0_18px_40px_rgba(41,37,59,0.12)]"
                >
                  {CHAPTER_REGIONS.map((region) => (
                    <button
                      key={region}
                      type="button"
                      onClick={() => selectRegion(region)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors ${
                        selectedRegion === region
                          ? 'bg-[#F5F0FF] font-semibold text-[#9075E8]'
                          : 'text-[#777386] hover:bg-[#FFF8F5] hover:text-[#29253B]'
                      }`}
                    >
                      <span>{region}</span>
                      {selectedRegion === region && (
                        <Check className="h-3.5 w-3.5 text-[#58B8A2]" />
                      )}
                    </button>
                  ))}
                  {/* Tailored Institutional Proposal Form Modal */}
      {proposalModalOpen && (
        <Suspense fallback={null}>
          <ProposalRequestModal
            open={proposalModalOpen}
            onClose={() => setProposalModalOpen(false)}
          />
        </Suspense>
      )}
    </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        {/* Tailored Institutional Proposal Form Modal */}
      {proposalModalOpen && (
        <Suspense fallback={null}>
          <ProposalRequestModal
            open={proposalModalOpen}
            onClose={() => setProposalModalOpen(false)}
          />
        </Suspense>
      )}
    </motion.div>

      {/* Apple-style Liquid Glass Immersion Labs Section Header (Hide on scroll down, reveal on scroll up) */}
      {destination.id === 'immersion' && (
        <motion.nav
          ref={immersionNavRef}
          aria-label="Immersion Labs sections"
          initial={false}
          animate={{
            y: immersionHeaderVisible ? 0 : -112,
            opacity: immersionHeaderVisible ? 1 : 0,
          }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          style={{ pointerEvents: immersionHeaderVisible ? 'auto' : 'none' }}
          className="glass-nav sticky top-2 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/85 px-4 py-2.5 shadow-[0_10px_34px_rgba(23,24,21,0.08),inset_0_1px_0_rgba(255,255,255,0.9)] md:top-16 sm:px-5"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/90 bg-white/85 shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-[#6D4AFF]" />
            </span>
            <div className="leading-none">
              <p className="font-display text-xs font-bold tracking-[-0.01em] text-[#171815]">
                INTERACT<span className="text-[#6D4AFF]">UP</span>
              </p>
              <p className="mt-0.5 font-mono-tech text-[9px] font-semibold uppercase tracking-[0.12em] text-[#B85A2A]">
                Academic Immersion
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1">
            {[
              { id: 'immersion-pedagogy', label: 'Pedagogy' },
              { id: 'immersion-workshops', label: 'Workshops' },
              { id: 'immersion-simulations', label: 'Simulations' },
              { id: 'immersion-delhi', label: 'Delhi Exposure' },
              { id: 'immersion-itinerary', label: 'Itinerary' },
              { id: 'immersion-investment', label: 'Investment' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  playSound('tabSwitch');
                  document
                    .getElementById(item.id)
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#55545D] transition-colors hover:bg-white/80 hover:text-[#171815]"
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              playSound('modalOpen');
              setProposalModalOpen(true);
            }}
            className="rounded-xl bg-[#171815] px-3.5 py-1.5 text-xs font-semibold text-[#FAF8F4] transition-colors hover:bg-[#6D4AFF]"
          >
            Request Proposal
          </button>
        </motion.nav>
      )}

      {/* Speaker Booth gets its dedicated simulated waveform studio; all other sections get tailored pastel hero + interactive 3D */}
      {destination.id === 'speak-booth' ? (
        <motion.div variants={itemVariants}>
          <Suspense
            fallback={
              <div className="surface-card h-[420px] w-full animate-pulse rounded-3xl" />
            }
          >
            <SpeakerBoothStudio />
          </Suspense>
          {/* Tailored Institutional Proposal Form Modal */}
      {proposalModalOpen && (
        <Suspense fallback={null}>
          <ProposalRequestModal
            open={proposalModalOpen}
            onClose={() => setProposalModalOpen(false)}
          />
        </Suspense>
      )}
    </motion.div>
      ) : (
        <motion.section
          variants={itemVariants}
          className={`relative overflow-hidden rounded-3xl border border-[rgba(23,24,21,0.10)] bg-gradient-to-br ${
            TINT_HERO_GRADIENTS[content.tint]
          } p-6 sm:p-9`}
        >
          <div aria-hidden="true" className="vela-grain absolute inset-0" />

          <div
            className={`relative grid items-center gap-8 ${
              content.layout === 'split'
                ? 'lg:grid-cols-[1fr_1.15fr]'
                : 'lg:grid-cols-[1.25fr_0.95fr]'
            }`}
          >
            <div className="space-y-5">
              <motion.div
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[rgba(23,24,21,0.12)] bg-white/92 text-[#171815]"
              >
                <AnimatedNavigationIcon id={destination.id} active size={24} />
                {/* Tailored Institutional Proposal Form Modal */}
      {proposalModalOpen && (
        <Suspense fallback={null}>
          <ProposalRequestModal
            open={proposalModalOpen}
            onClose={() => setProposalModalOpen(false)}
          />
        </Suspense>
      )}
    </motion.div>

              <div>
                <h1 className="font-display text-3xl font-medium tracking-[-0.03em] text-[#171815] sm:text-5xl">
                  {content.headline}
                </h1>
                <p className="mt-3 max-w-2xl text-[15px] leading-[1.6] text-[#171815]/70">
                  {content.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <MotionButton
                  variant="hero"
                  loading={actionState === 'loading'}
                  onClick={handlePrimaryAction}
                >
                  {actionState === 'done' ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Saved to Your Space</span>
                    </>
                  ) : (
                    <>
                      <span>{content.primaryAction}</span>
                      {configuredFormUrl ? (
                        <ExternalLink className="h-3.5 w-3.5" />
                      ) : (
                        <AnimatedActionIcon kind="arrow" size={14} />
                      )}
                    </>
                  )}
                </MotionButton>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2 sm:max-w-lg">
                {content.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[rgba(23,24,21,0.10)] bg-white/92 px-3.5 py-2.5"
                  >
                    <p className="font-display text-lg font-medium text-[#171815] sm:text-xl">
                      <AnimatedCounter value={stat.value} />
                    </p>
                    <p className="text-[11px] font-medium text-[#77766F]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex flex-col items-center gap-2.5">
              <div className="w-full rounded-2xl border border-[rgba(23,24,21,0.10)] bg-[#FAF8F4]/92 p-2">
                {destination.id === 'immersion' ? (
                  <Suspense
                    fallback={
                      <div className="h-[310px] w-full animate-pulse rounded-xl bg-[#FAF8F4]/60 sm:h-[340px]" />
                    }
                  >
                    <ImmersionRobotScene className="h-[310px] w-full sm:h-[340px]" />
                  </Suspense>
                ) : (
                  <ThreeSceneVisual
                    variant={destination.id}
                    className="h-[220px] w-full"
                  />
                )}
              </div>
              <p className="text-center text-[11px] font-medium text-[#171815]/65">
                {destination.label} • {selectedRegion} •{' '}
                {destination.id === 'immersion'
                  ? 'Move cursor to interact with the Studio Bot'
                  : 'Drag or move cursor to interact'}
              </p>
            </div>
          </div>
        </motion.section>
      )}

      {/* 01 · Curated Journals & Tracks (hidden on custom-hub routes) */}
      {destination.id !== 'immersion' &&
        destination.id !== 'event-gallery' &&
        destination.id !== 'streak-arena' &&
        destination.id !== 'circle-matches' &&
        destination.id !== 'announcements' &&
        destination.id !== 'impact-brand' &&
        destination.id !== 'startup-launch' &&
        destination.id !== 'mind-nutrients' &&
        destination.id !== 'national-core-committee' && (
      <div className="space-y-5 pt-2">
        <div className="flex items-center gap-3">
          <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#777386]">
            01 · Curated Journals &amp; Tracks
          </span>
          <div className="h-px flex-1 bg-[rgba(23,24,21,0.08)]" />
        </div>

        {/* Interactive Filter Tabs */}
      <motion.div
        variants={itemVariants}
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <div className="inline-flex rounded-2xl border border-white/85 bg-white/92 p-1 shadow-xs">
          {content.filterTabs.map((tab, idx) => {
            const tabIndex = idx as 0 | 1 | 2;
            const active = activeTabIdx === tabIndex;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  playSound('tabSwitch');
                  setActiveTabIdx(tabIndex);
                }}
                className={`relative rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'text-white'
                    : 'text-[#777386] hover:text-[#29253B]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeFilterPill"
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#6D4AFF] to-[#A855F7]"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        <span className="flex items-center gap-1.5 text-xs font-medium text-[#777386]">
          <Sparkles className="h-3.5 w-3.5 text-[#9075E8]" />
          {visibleCards.length} curated items
        </span>
        {/* Tailored Institutional Proposal Form Modal */}
      {proposalModalOpen && (
        <Suspense fallback={null}>
          <ProposalRequestModal
            open={proposalModalOpen}
            onClose={() => setProposalModalOpen(false)}
          />
        </Suspense>
      )}
    </motion.div>

      {/* Journal / Book Depth Carousel (preserves original covers, content & 3D reader) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${destination.id}-${activeTabIdx}-depth-carousel`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28 }}
          className="py-2"
        >
          <JournalDepthCarousel
            cards={visibleCards}
            cardPastelBg={CARD_PASTEL_BG}
            onOpenCard={(card, el) => openBook(destination.id, card, el)}
            sectionKey={`${destination.id}-${activeTabIdx}`}
          />
          {proposalModalOpen && (
            <Suspense fallback={null}>
              <ProposalRequestModal
                open={proposalModalOpen}
                onClose={() => setProposalModalOpen(false)}
              />
            </Suspense>
          )}
        </motion.div>
      </AnimatePresence>
      </div>
      )}

      {/* Event Gallery: Live Experience Gallery (Videos + Info Archive Cards) */}
      {destination.id === 'event-gallery' && <LiveExperienceGallery />}

      {/* Circle Matches: Interactive 3-Question Matcher Quiz */}
      {destination.id === 'circle-matches' && (
        <Suspense fallback={null}>
          <CircleMatchQuiz />
        </Suspense>
      )}

      {/* Announcements: Live Hub Console (Announcements & Newsletters) */}
      {destination.id === 'announcements' && (
        <Suspense fallback={null}>
          <AnnouncementsHubSection />
        </Suspense>
      )}

      {/* Impact & Brand: Stylish Our Impact Bar + Modal */}
      {destination.id === 'impact-brand' && (
        <Suspense fallback={null}>
          <ImpactShowcaseBar />
        </Suspense>
      )}

      {/* Startup Launch: Builders Launchpad */}
      {destination.id === 'startup-launch' && (
        <Suspense fallback={null}>
          <StartupLaunchpadSection />
        </Suspense>
      )}

      {/* Mind Nutrients: Peer Intellectual Hub */}
      {destination.id === 'mind-nutrients' && (
        <Suspense fallback={null}>
          <MindNutrientsSection />
        </Suspense>
      )}

      {/* National Core Committee: 3D AR Member Directory */}
      {destination.id === 'national-core-committee' && (
        <Suspense fallback={null}>
          <NationalCommitteeDirectory />
        </Suspense>
      )}

      {/* 02 · Section-Specific Curated Pulse / Schedule / Brief (hidden on custom-hub routes) */}
      {destination.id !== 'immersion' &&
        destination.id !== 'streak-arena' &&
        destination.id !== 'circle-matches' &&
        destination.id !== 'announcements' &&
        destination.id !== 'startup-launch' &&
        destination.id !== 'mind-nutrients' &&
        destination.id !== 'national-core-committee' && (
      <ScrollReveal>
        <div className="mb-3 flex items-center gap-3">
          <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#777386]">
            02 · Live Pulse &amp; Schedule
          </span>
          <div className="h-px flex-1 bg-[rgba(23,24,21,0.08)]" />
        </div>
        <section className="surface-card rounded-[28px] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-[#29253B]">
                {content.spotlight.title}
              </h2>
              <p className="mt-0.5 text-xs text-[#777386]">
                {content.spotlight.subtitle}
              </p>
            </div>
            <span className="rounded-full bg-[#F5F0FF] px-3 py-1 font-mono-tech text-xs font-semibold text-[#9075E8]">
              {content.spotlight.badge}
            </span>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {content.spotlight.items.map((item) => (
              <div
                key={item.label}
                className="flex flex-col justify-between gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[#FFF8F5]/75 p-4"
              >
                <div>
                  <span className="inline-flex items-center rounded-full border border-[#171815]/15 bg-white/85 px-2.5 py-0.5 text-[10px] font-semibold text-[#171815]">
                    {item.tag}
                  </span>
                  <h3 className="mt-2 font-display text-sm font-bold text-[#29253B]">
                    {item.label}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#777386]">
                    {item.detail}
                  </p>
                </div>
                <span className="font-mono-tech text-[11px] font-semibold text-[#58B8A2]">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>
      )}

      {/* Immersion Institutional Programme Details (Framework, Mind Games, Landmarks & Estimator) */}
      {destination.id === 'immersion' && (
        <Suspense fallback={null}>
          <ImmersionProgrammeModules />
        </Suspense>
      )}

      {/* Streak Arena Certificate Simulator, Slingshot Trajectory Game & LinkedIn Builder */}
      {destination.id === 'streak-arena' && (
        <Suspense fallback={null}>
          <StreakArenaSimulatorSection />
        </Suspense>
      )}

      {/* Scroll-Triggered Interactive Momentum & Quick Idea Note */}
      <ScrollReveal>
        <section className="surface-card relative overflow-hidden rounded-[28px] p-6 sm:p-7">
          {showAchievement && (
            <ChecklistAchievementOverlay
              onComplete={() => setShowAchievement(false)}
            />
          )}
          <div className="grid gap-6 lg:grid-cols-[1.25fr_0.9fr]">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F0FF] text-[#9075E8]">
                    <Trophy className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-bold text-[#29253B]">
                      Chapter Momentum Checklist
                    </h2>
                    <p className="text-xs text-[#777386]">
                      Complete your onboarding steps to unlock your chapter badge
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-[#F5F0FF] px-3 py-1 font-mono-tech text-xs font-semibold text-[#9075E8]">
                  {progressPct}% Complete
                </span>
              </div>

              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#F5F0FF]">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                  className="h-full rounded-full bg-gradient-to-r from-[#9075E8] via-[#F3B9D0] to-[#F4C6AC]"
                />
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                {content.milestones.map((label, idx) => {
                  const checked = checkedSteps[idx];
                  return (
                    <motion.button
                      key={label}
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => toggleMilestone(idx)}
                      className={`flex items-start gap-2.5 rounded-2xl border p-3.5 text-left transition-colors ${
                        checked
                          ? 'border-[#C7EBDD] bg-[#C7EBDD]/30'
                          : 'border-[var(--border-subtle)] bg-[#FFF8F5]/75 hover:border-[#9075E8]/35'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          checked
                            ? 'border-[#58B8A2] bg-[#58B8A2] text-white'
                            : 'border-[var(--border-subtle)] bg-white'
                        }`}
                      >
                        {checked && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 500, damping: 24 }}
                          >
                            <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                          </motion.span>
                        )}
                      </span>
                      <span
                        className={`text-xs font-medium leading-snug ${
                          checked ? 'text-[#29253B]' : 'text-[#777386]'
                        }`}
                      >
                        {label}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <form
              onSubmit={handleQuickNoteSubmit}
              className={`relative flex flex-col justify-between rounded-2xl border p-4 transition-colors duration-500 ${
                noteStatus === 'sent'
                  ? 'border-[#58B8A2]/45 bg-[#C7EBDD]/20'
                  : 'border-[var(--border-subtle)] bg-[#FFF8F5]/75'
              }`}
            >
              <div>
                <h3 className="font-display text-sm font-bold text-[#29253B]">
                  {content.ideaPrompt.title}
                </h3>
                <p className="mt-1 text-[11px] text-[#777386]">
                  {content.ideaPrompt.subtitle} • {selectedRegion}
                </p>
                <input
                  type="text"
                  value={quickNote}
                  onChange={(e) => setQuickNote(e.target.value)}
                  placeholder={content.ideaPrompt.placeholder}
                  className={`mt-3 w-full rounded-xl border bg-white px-3.5 py-2 text-xs text-[#29253B] outline-none transition-colors ${
                    noteStatus === 'error'
                      ? 'border-[#F6A9A6] ring-2 ring-[#F6A9A6]/30'
                      : 'border-[var(--border-subtle)] focus:border-[#9075E8]'
                  }`}
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-2">
                <span className="min-h-[28px] text-[11px] font-medium text-[#777386]">
                  {noteStatus === 'error' && (
                    <span className="text-[#C95E5A]">Type a quick idea first</span>
                  )}
                  {noteStatus === 'sent' && (
                    <motion.span
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-flex items-center gap-2"
                    >
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#58B8A2] text-white">
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                      <span className="leading-tight">
                        <strong className="block font-mono-tech text-[10px] tracking-[0.08em] text-[#226B59]">
                          IDEA LAUNCHED!
                        </strong>
                        <span className="text-[10px] text-[#777386]">
                          Your idea is ready to make an impact.
                        </span>
                      </span>
                    </motion.span>
                  )}
                </span>
                <SendButtonRocketLaunch
                  launchKey={rocketLaunchKey}
                  isLaunching={isLaunching}
                  isDelivered={noteStatus === 'sent'}
                />
              </div>
            </form>
          </div>
        </section>
      </ScrollReveal>

      {/* Structured College & Brand Partnership Presentations */}
      {destination.id === 'national-core-committee' && (
        <PartnershipBriefSection variant="college" />
      )}
      {destination.id === 'impact-brand' && (
        <PartnershipBriefSection variant="brand" />
      )}

      {/* Reusable Section-End Centralized Application Portal */}
      <CentralizedApplicationPortal sectionId={destination.id} />
      {/* Tailored Institutional Proposal Form Modal */}
      {proposalModalOpen && (
        <Suspense fallback={null}>
          <ProposalRequestModal
            open={proposalModalOpen}
            onClose={() => setProposalModalOpen(false)}
          />
        </Suspense>
      )}
    </motion.div>
  );
};
