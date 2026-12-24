import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bookmark,
  Check,
  Radio,
  Sparkles,
} from 'lucide-react';
import {
  EXTERNAL_APPLICATION_LINKS,
  type ExternalApplicationConfig,
} from '../config/externalLinks';
import { useSound } from '../controllers/SoundController';
import { useVortexRedirect } from '../controllers/VortexRedirectController';
import { ScrollReveal } from './motion/ScrollReveal';

type AnnouncementCategory = 'All' | 'ACTIVE SLOTS' | 'COMMUNITY UPDATE' | 'GLOBAL ACHIEVEMENT';

interface AnnouncementItem {
  id: string;
  tag: Exclude<AnnouncementCategory, 'All'>;
  date: string;
  title: string;
  description: string;
  ctaLabel?: string;
  ctaVariant?: 'solid' | 'outline';
  confirmedLabel?: string;
  externalKey?: keyof ExternalApplicationConfig;
  tagStyle: string;
}

const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'fluency-slots',
    tag: 'ACTIVE SLOTS',
    date: 'May 2026',
    title: "Mrs. Shukla's Fluency Chapters: Mon/Wed Slots Open",
    description:
      'Mrs. Shweta Shukla has opened 2 remaining slot allocations for the intensive impromptu speaking and operations coaching batches. Batch sizes are capped at 4 people so every participant receives focused feedback.',
    ctaLabel: 'BOOK SLOT ALLOCATION',
    ctaVariant: 'solid',
    confirmedLabel: 'SLOT ALLOCATION REQUESTED',
    externalKey: 'speakBoothSlotFormUrl',
    tagStyle: 'border-[#F3B9D0] bg-[#FCE7F3] text-[#831843]',
  },
  {
    id: 'bangalore-meetup',
    tag: 'COMMUNITY UPDATE',
    date: 'May 2026',
    title: 'Connect Circle: City Chapter Bangalore Meetup',
    description:
      'Announcing the offline Bangalore Chapter mixer for students and professionals across all streams next weekend. Share referrals, get CV feedback, and build genuine peer connections.',
    ctaLabel: 'REQUEST INVITE',
    ctaVariant: 'outline',
    confirmedLabel: 'INVITE REQUESTED',
    externalKey: 'circleMatchProfileFormUrl',
    tagStyle: 'border-[#C7B2FA] bg-[#F5F0FF] text-[#5736C9]',
  },
  {
    id: '5000-builders',
    tag: 'GLOBAL ACHIEVEMENT',
    date: 'May 2026',
    title: 'InteractUp Crosses 5,000 Confident Builders',
    description:
      'We are thrilled to celebrate reaching 5,000 active members in our virtual community! Together, we have solved over 400 business casing outlines and helped 300+ students conquer stage anxiety.',
    tagStyle: 'border-[#86EFAC] bg-[#DCFCE7] text-[#14532D]',
  },
];

const CATEGORIES: AnnouncementCategory[] = [
  'All',
  'ACTIVE SLOTS',
  'COMMUNITY UPDATE',
  'GLOBAL ACHIEVEMENT',
];

export const AnnouncementsHubSection: React.FC = () => {
  const { playSound } = useSound();
  const { redirectWithVortex } = useVortexRedirect();
  const [activeCategory, setActiveCategory] = useState<AnnouncementCategory>('All');
  const [actionedIds, setActionedIds] = useState<Record<string, boolean>>({});
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [celebrated, setCelebrated] = useState(false);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'All') return ANNOUNCEMENTS;
    return ANNOUNCEMENTS.filter((item) => item.tag === activeCategory);
  }, [activeCategory]);

  const handleAction = (item: AnnouncementItem) => {
    const url = item.externalKey ? EXTERNAL_APPLICATION_LINKS[item.externalKey] : null;
    if (url) {
      redirectWithVortex(url, 'form', `Opening ${item.title}...`);
      return;
    }
    playSound('actionSuccess');
    setActionedIds((prev) => ({ ...prev, [item.id]: true }));
  };

  const toggleSave = (id: string) => {
    playSound(savedIds[id] ? 'toggleOff' : 'toggleOn');
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <ScrollReveal>
      <section className="surface-card rounded-[28px] border border-[rgba(23,24,21,0.12)] bg-gradient-to-b from-white via-[#FAF8F4]/75 to-white p-6 sm:p-10">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#171815]/80 bg-white px-3.5 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-[0.12em] text-[#171815] shadow-[0_2px_0_#171815]">
            <Radio className="h-3 w-3 text-[#6D4AFF]" />
            LIVE HUB CONSOLE
          </span>

          <h2 className="mt-4 font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#171815] sm:text-4xl">
            ANNOUNCEMENTS &amp;{' '}
            <span className="underline decoration-[#6D4AFF] decoration-[3px] underline-offset-4">
              NEWSLETTERS
            </span>
          </h2>

          <p className="mt-2.5 text-xs leading-relaxed text-[#777386] sm:text-sm">
            Stay updated with live community milestones, debate schedules, and open workshop slots.
          </p>

          {/* Interactive Category Filter Pills */}
          <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-[rgba(23,24,21,0.10)] bg-white/90 p-1.5 shadow-xs">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    playSound('tabSwitch');
                    setActiveCategory(cat);
                  }}
                  className={`rounded-xl px-3 py-1.5 font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em] transition-all ${
                    active
                      ? 'bg-[#171815] text-white shadow-xs'
                      : 'text-[#777386] hover:bg-[#FAF8F4] hover:text-[#171815]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Interactive Cards */}
        <motion.div
          layout
          className={`mt-8 grid gap-5 ${
            visibleItems.length === 1
              ? 'mx-auto max-w-md grid-cols-1'
              : visibleItems.length === 2
                ? 'mx-auto max-w-4xl md:grid-cols-2'
                : 'lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => {
              const isActioned = Boolean(actionedIds[item.id]);
              const isSaved = Boolean(savedIds[item.id]);

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{
                    duration: 0.26,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4 }}
                  className="flex flex-col justify-between rounded-2xl border-[1.5px] border-[#171815]/85 bg-white p-5 shadow-[0_4px_0_#171815] transition-shadow hover:shadow-[0_6px_0_#6D4AFF]"
                >
                  <div>
                    {/* Top Row: Tag + Date + Bookmark */}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-md border px-2.5 py-0.5 font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em] ${item.tagStyle}`}
                      >
                        {item.tag}
                      </span>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-[#777386]">
                          {item.date}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleSave(item.id)}
                          aria-label={isSaved ? 'Remove bookmark' : 'Save announcement'}
                          className={`flex h-7 w-7 items-center justify-center rounded-lg border transition-colors ${
                            isSaved
                              ? 'border-[#6D4AFF]/40 bg-[#F5F0FF] text-[#6D4AFF]'
                              : 'border-[rgba(23,24,21,0.10)] bg-[#FAF8F4] text-[#777386] hover:text-[#171815]'
                          }`}
                        >
                          <Bookmark
                            className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`}
                          />
                        </button>
                      </div>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-extrabold leading-snug text-[#171815]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#55545D] sm:text-[13px]">
                      {item.description}
                    </p>
                  </div>

                  {/* Card Action */}
                  <div className="mt-6">
                    {item.ctaLabel ? (
                      <button
                        type="button"
                        onClick={() => handleAction(item)}
                        className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-mono-tech text-[11px] font-bold uppercase tracking-[0.08em] transition-all ${
                          isActioned
                            ? 'border-[1.5px] border-[#226B59] bg-[#C4F1DC]/70 text-[#14532D]'
                            : item.ctaVariant === 'solid'
                              ? 'bg-[#171815] text-white hover:bg-[#6D4AFF]'
                              : 'border-[1.5px] border-[#171815] bg-white text-[#171815] hover:bg-[#171815] hover:text-white'
                        }`}
                      >
                        {isActioned ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>{item.confirmedLabel}</span>
                          </>
                        ) : (
                          <>
                            <span>{item.ctaLabel}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </>
                        )}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          playSound('achievement');
                          setCelebrated(true);
                          window.setTimeout(() => setCelebrated(false), 2200);
                        }}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#86EFAC] bg-[#DCFCE7]/50 px-4 py-2.5 font-mono-tech text-[11px] font-bold uppercase tracking-[0.08em] text-[#14532D] transition-colors hover:bg-[#DCFCE7]"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>
                          {celebrated ? 'Celebrated! 5,000+ Strong' : 'Celebrate Milestone'}
                        </span>
                      </button>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>
    </ScrollReveal>
  );
};
