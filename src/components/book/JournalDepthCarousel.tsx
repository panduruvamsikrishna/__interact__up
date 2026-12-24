import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { DestinationCardItem } from '../../config/destinationContent';
import { useSound } from '../../controllers/SoundController';
import { CardEditorialIllustration, CardEyesMotif } from './CardEditorialArt';
import { AnimatedActionIcon } from '../icons/AnimatedActionIcon';

interface JournalDepthCarouselProps {
  cards: DestinationCardItem[];
  cardPastelBg: Record<DestinationCardItem['accent'], string>;
  onOpenCard: (card: DestinationCardItem, originEl: HTMLElement | null) => void;
  sectionKey: string;
}

export const JournalDepthCarousel: React.FC<JournalDepthCarouselProps> = ({
  cards,
  cardPastelBg,
  onOpenCard,
  sectionKey,
}) => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { playSound } = useSound();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  const pointerStartX = useRef<number | null>(null);
  const pointerStartY = useRef<number | null>(null);
  const didSwipe = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsCompact(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Reset active journal when route or filter tab changes
  useEffect(() => {
    setActiveIndex(0);
  }, [sectionKey, cards.length]);

  const count = cards.length;
  const safeActive = count > 0 ? Math.min(activeIndex, count - 1) : 0;

  const goPrev = useCallback(() => {
    if (count <= 1) return;
    playSound('tabSwitch');
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count, playSound]);

  const goNext = useCallback(() => {
    if (count <= 1) return;
    playSound('tabSwitch');
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count, playSound]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
    pointerStartY.current = e.clientY;
    didSwipe.current = false;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null || pointerStartY.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    const dy = e.clientY - pointerStartY.current;
    pointerStartX.current = null;
    pointerStartY.current = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      didSwipe.current = true;
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  if (count === 0) return null;

  return (
    <div
      className="relative w-full select-none outline-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="Curated journals"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      {/* 3D Perspective Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        style={{ perspective: prefersReducedMotion ? undefined : 1200 }}
        className="relative mx-auto flex h-[320px] w-full max-w-4xl touch-pan-y items-center justify-center overflow-x-clip sm:h-[360px]"
      >
        {cards.map((card, idx) => {
          // Compute shortest circular signed offset from active index
          let offset = idx - safeActive;
          if (count > 2) {
            if (offset > count / 2) offset -= count;
            if (offset < -count / 2) offset += count;
          }
          const absOffset = Math.abs(offset);
          const isActive = offset === 0;
          const isVisible = absOffset <= 2;

          // Responsive layered depth geometry (fits cleanly on 360px–430px phones)
          const translateX =
            offset === 0
              ? 0
              : Math.sign(offset) *
                (isCompact
                  ? absOffset === 1
                    ? 26
                    : 44
                  : absOffset === 1
                  ? 210
                  : 320);
          const scale = isActive
            ? 1
            : isCompact
            ? absOffset === 1
              ? 0.92
              : 0.85
            : absOffset === 1
            ? 0.87
            : 0.76;
          const rotateY = prefersReducedMotion
            ? 0
            : offset === 0
            ? 0
            : Math.sign(offset) *
              (isCompact
                ? absOffset === 1
                  ? -6
                  : -10
                : absOffset === 1
                ? -14
                : -22);
          const opacity = !isVisible ? 0 : isActive ? 1 : absOffset === 1 ? 0.82 : 0.45;
          const zIndex = 30 - absOffset * 10;

          return (
            <motion.div
              key={card.title}
              initial={false}
              animate={{
                x: translateX,
                scale,
                rotateY,
                opacity,
              }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.15 }
                  : {
                      duration: 0.34,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              style={{
                zIndex,
                pointerEvents: isVisible ? 'auto' : 'none',
                transformStyle: 'preserve-3d',
              }}
              onClick={(e) => {
                if (didSwipe.current) {
                  didSwipe.current = false;
                  return;
                }
                if (isActive) {
                  onOpenCard(card, e.currentTarget);
                } else {
                  playSound('tabSwitch');
                  setActiveIndex(idx);
                }
              }}
              role="button"
              tabIndex={isActive ? 0 : -1}
              aria-label={
                isActive
                  ? `Open ${card.title} journal`
                  : `Focus ${card.title} journal`
              }
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (isActive) {
                    onOpenCard(card, e.currentTarget);
                  } else {
                    playSound('tabSwitch');
                    setActiveIndex(idx);
                  }
                }
              }}
              className={`group absolute w-[86%] max-w-[400px] cursor-pointer rounded-[26px] border p-6 will-change-transform transition-shadow duration-300 ${
                cardPastelBg[card.accent]
              } ${
                isActive
                  ? 'shadow-[0_24px_54px_rgba(23,24,21,0.14),0_6px_16px_rgba(23,24,21,0.06)]'
                  : 'shadow-[0_12px_28px_rgba(23,24,21,0.08)] hover:brightness-[0.99]'
              }`}
            >
              <div className="flex h-full min-h-[268px] flex-col justify-between gap-5">
                {/* Original Top Row: Editorial Line-Art Illustration + Minimal Eyes */}
                <div className="flex items-start justify-between gap-3">
                  <div className="transition-transform duration-300 group-hover:scale-105">
                    <CardEditorialIllustration
                      title={card.title}
                      variant={card.accent}
                    />
                  </div>
                  <CardEyesMotif />
                </div>

                {/* Original Middle: Outlined Category Pill, Editorial Title & Subtitle */}
                <div>
                  <span className="inline-flex items-center rounded-full border border-[#171815]/55 px-3 py-0.5 text-[11px] font-semibold text-[#171815]">
                    {card.tag}
                  </span>

                  <h2 className="mt-3 font-display text-xl font-medium italic tracking-[-0.02em] text-[#171815] sm:text-2xl">
                    {card.title}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-[1.6] text-[#171815]/80">
                    {card.subtitle}
                  </p>
                </div>

                {/* Original Bottom: Dark Pill CTA with White Circular Arrow */}
                <div className="flex items-center justify-between pt-1">
                  <span className="inline-flex items-center gap-2.5 rounded-full bg-[#171815] py-1.5 pl-1.5 pr-4 text-xs font-medium text-white transition-transform duration-300 group-hover:translate-x-0.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#171815]">
                      <AnimatedActionIcon kind="arrow" size={12} />
                    </span>
                    <span>{isActive ? 'Open Journal' : 'Preview'}</span>
                  </span>
                  <span className="font-mono-tech text-[11px] font-medium text-[#171815]/65">
                    {card.meta}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Navigation Arrows & Active Indicator */}
      {count > 1 && (
        <div className="mt-4 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous journal"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1D1D1F]/12 bg-white/90 text-[#1D1D1F] shadow-[0_4px_12px_rgba(29,29,31,0.06)] backdrop-blur-md transition-all hover:scale-105 hover:bg-[#1D1D1F] hover:text-white active:scale-95"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Select journal">
            {cards.map((c, idx) => {
              const active = idx === safeActive;
              return (
                <button
                  key={c.title}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`View ${c.title}`}
                  onClick={() => {
                    playSound('tabSwitch');
                    setActiveIndex(idx);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active
                      ? 'w-6 bg-[#1D1D1F]'
                      : 'w-2 bg-[#1D1D1F]/20 hover:bg-[#1D1D1F]/45'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next journal"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1D1D1F]/12 bg-white/90 text-[#1D1D1F] shadow-[0_4px_12px_rgba(29,29,31,0.06)] backdrop-blur-md transition-all hover:scale-105 hover:bg-[#1D1D1F] hover:text-white active:scale-95"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};
