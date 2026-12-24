import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Play, Sparkles } from 'lucide-react';
import {
  GALLERY_ARCHIVE_CATEGORIES,
  LIVE_EXPERIENCE_ITEMS,
  type GalleryArchiveCategory,
  type LiveGalleryItem,
} from '../config/liveExperienceGallery';
import {
  CardEditorialIllustration,
  CardEyesMotif,
} from './book/CardEditorialArt';
import { InteractiveCard } from './motion/InteractiveCard';
import { AnimatedActionIcon } from './icons/AnimatedActionIcon';
import { useBookReader } from './book/BookReaderProvider';
import { useVortexRedirect } from '../controllers/VortexRedirectController';
import { useSound } from '../controllers/SoundController';

const CARD_PASTEL_BG: Record<LiveGalleryItem['accent'], string> = {
  primary: '!bg-[#E5D8FF] !border-[#171815]/12',
  secondary: '!bg-[#C4F1DC] !border-[#171815]/12',
  blue: '!bg-[#FBE29D] !border-[#171815]/12',
};

const gridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.045 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function getYouTubeTargetUrl(item: LiveGalleryItem): string {
  if (item.youtubeId) {
    return `https://www.youtube.com/watch?v=${item.youtubeId}`;
  }
  const query = item.youtubeSearchQuery ?? item.title;
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

export const LiveExperienceGallery: React.FC = () => {
  const { playSound } = useSound();
  const { openBook } = useBookReader();
  const { redirectWithVortex } = useVortexRedirect();
  const [selectedCategory, setSelectedCategory] = useState<
    'All Archive' | GalleryArchiveCategory
  >('All Archive');

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All Archive') return LIVE_EXPERIENCE_ITEMS;
    return LIVE_EXPERIENCE_ITEMS.filter(
      (item) => item.category === selectedCategory
    );
  }, [selectedCategory]);

  const handleCardAction = (
    item: LiveGalleryItem,
    e: React.MouseEvent<HTMLElement>
  ) => {
    if (item.kind === 'video') {
      redirectWithVortex(
        getYouTubeTargetUrl(item),
        'youtube',
        `Watching ${item.title} on YouTube...`
      );
      return;
    }

    openBook(
      'event-gallery',
      {
        tag: item.category,
        title: item.title,
        subtitle: item.description,
        meta: item.speakerOrHost,
        accent: item.accent,
      },
      e.currentTarget
    );
  };

  return (
    <section
      aria-label="The Live Experience Gallery"
      className="surface-card rounded-[28px] p-6 sm:p-7"
    >
      {/* Header matching InteractUp editorial style */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(23,24,21,0.12)] bg-[#FFF8F5] px-3 py-1 text-[11px] font-semibold text-[#29253B]">
            <Sparkles className="h-3 w-3 text-[#9075E8]" />
            Community Live Archive
          </span>
          <h2 className="mt-2.5 font-display text-2xl font-medium tracking-[-0.02em] text-[#171815] sm:text-3xl">
            The Live Experience Gallery
          </h2>
          <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#777386] sm:text-sm">
            Glimpses of our tech showcases, workshops, masterclasses, debate battles, and offline networking chapters.
          </p>
        </div>

        <span className="font-mono-tech text-xs font-medium text-[#777386]">
          {filteredItems.length} {filteredItems.length === 1 ? 'entry' : 'entries'}
        </span>
      </div>

      {/* Category Filter Tabs matching DestinationPlaceholder */}
      <div className="mt-5 inline-flex flex-wrap gap-1 rounded-2xl border border-[var(--border-subtle)] bg-[#FFF8F5]/80 p-1">
        {(['All Archive', ...GALLERY_ARCHIVE_CATEGORIES] as const).map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                playSound('tabSwitch');
                setSelectedCategory(cat);
              }}
              className={`relative rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? 'text-white'
                  : 'text-[#777386] hover:text-[#29253B]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="liveGalleryFilterPill"
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#6D4AFF] to-[#A855F7]"
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Pastel Cards Grid matching InteractUp UI */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCategory}
          variants={gridVariants}
          initial="hidden"
          animate="visible"
          exit={{ opacity: 0, transition: { duration: 0.14 } }}
          className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredItems.map((item) => {
            const isVideo = item.kind === 'video';
            return (
              <motion.div key={item.id} variants={cardVariants}>
                <InteractiveCard
                  onClick={(e) => handleCardAction(item, e)}
                  className={`group flex h-full cursor-pointer flex-col justify-between gap-5 rounded-[26px] border p-6 shadow-[0_8px_24px_rgba(23,24,21,0.06)] ${
                    CARD_PASTEL_BG[item.accent]
                  }`}
                >
                  {/* Top Row: Editorial Art + Eyes / YouTube Badge */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="transition-transform duration-300 group-hover:scale-105">
                      <CardEditorialIllustration
                        title={item.title}
                        variant={item.accent}
                      />
                    </div>
                    {isVideo ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#171815]/20 bg-white/85 px-2.5 py-1 font-mono-tech text-[10px] font-semibold text-[#171815]">
                        <Play className="h-3 w-3 fill-[#6D4AFF] text-[#6D4AFF]" />
                        YouTube
                      </span>
                    ) : (
                      <CardEyesMotif />
                    )}
                  </div>

                  {/* Middle: Category Pill, Italic Display Title & Description */}
                  <div>
                    <span className="inline-flex items-center rounded-full border border-[#171815]/55 px-3 py-0.5 text-[11px] font-semibold text-[#171815]">
                      {item.category}
                    </span>

                    <h3 className="mt-3 font-display text-xl font-medium italic tracking-[-0.02em] text-[#171815]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-[1.6] text-[#171815]/80">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom: Dark Pill CTA */}
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="inline-flex items-center gap-2.5 rounded-full bg-[#171815] py-1.5 pl-1.5 pr-4 text-xs font-medium text-white transition-transform duration-300 group-hover:translate-x-0.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#171815]">
                        {isVideo ? (
                          <Play className="ml-0.5 h-3 w-3 fill-current" />
                        ) : (
                          <AnimatedActionIcon kind="arrow" size={12} />
                        )}
                      </span>
                      <span>{isVideo ? 'Watch on YouTube' : 'Open Brief'}</span>
                      {isVideo && <ExternalLink className="h-3 w-3 opacity-80" />}
                    </span>

                    <span className="truncate font-mono-tech text-[10px] font-medium text-[#171815]/65">
                      {item.speakerOrHost}
                    </span>
                  </div>
                </InteractiveCard>
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};
