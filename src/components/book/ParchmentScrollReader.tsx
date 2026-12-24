import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Sparkles, X } from 'lucide-react';
import type { BookData } from '../../config/bookContent';
import type { OriginRect } from './ThreeBookCanvas';

interface ParchmentScrollReaderProps {
  book: BookData;
  originRect: OriginRect | null;
  phase: 'opening' | 'open' | 'closing';
  onOpened: () => void;
  onClosed: () => void;
  onRequestClose: () => void;
}

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

const WoodenRoller: React.FC<{ side: 'left' | 'right' }> = ({ side }) => (
  <div
    aria-hidden="true"
    className="relative z-30 flex w-6 shrink-0 flex-col items-center justify-between select-none sm:w-16"
  >
    {/* Top Ornate Turned Wooden Finial with Brass Rings */}
    <div className="flex flex-col items-center">
      <div className="h-2.5 w-3 rounded-t-full bg-gradient-to-r from-[#341A0B] via-[#B27745] to-[#2B1408] shadow-sm sm:h-4 sm:w-6" />
      <div className="h-1.5 w-5 rounded-full border border-[#E5C17A]/75 bg-gradient-to-r from-[#7A521D] via-[#F0CE86] to-[#654214] shadow-xs sm:h-2.5 sm:w-11" />
      <div className="h-2 w-6 rounded-full border border-[#C89B54]/70 bg-gradient-to-r from-[#4B2914] via-[#A97142] to-[#341A0B] shadow-md sm:h-3.5 sm:w-14" />
      <div className="h-1.5 w-5 bg-gradient-to-r from-[#8E652B] via-[#E8C57B] to-[#6E4A1B] sm:h-2.5 sm:w-12" />
    </div>

    {/* Broad Cylindrical Wooden Stick + Rolled Parchment Cylinder */}
    <div className="relative flex w-full flex-1 items-stretch justify-center">
      {side === 'right' && (
        <div
          className="my-1.5 w-2 rounded-l-lg border-y border-l border-[#9A7140]/60 shadow-inner sm:my-2 sm:w-7"
          style={{
            background:
              'linear-gradient(90deg, #C49B63 0%, #F4E6C8 38%, #DFBE8A 75%, #9B713D 100%)',
          }}
        />
      )}
      <div
        className={`w-3.5 flex-1 sm:w-9 ${
          side === 'left'
            ? 'shadow-[4px_0_16px_rgba(23,14,6,0.4)]'
            : 'shadow-[-4px_0_16px_rgba(23,14,6,0.4)]'
        }`}
        style={{
          background:
            side === 'left'
              ? 'linear-gradient(90deg, #2B1307 0%, #7C4825 28%, #BC8252 50%, #633619 78%, #241005 100%)'
              : 'linear-gradient(90deg, #241005 0%, #633619 22%, #BC8252 50%, #7C4825 72%, #2B1307 100%)',
        }}
      />
      {side === 'left' && (
        <div
          className="my-1.5 w-2 rounded-r-lg border-y border-r border-[#9A7140]/60 shadow-inner sm:my-2 sm:w-7"
          style={{
            background:
              'linear-gradient(90deg, #9B713D 0%, #DFBE8A 25%, #F4E6C8 62%, #C49B63 100%)',
          }}
        />
      )}
    </div>

    {/* Bottom Ornate Turned Wooden Finial with Brass Rings */}
    <div className="flex flex-col items-center">
      <div className="h-1.5 w-5 bg-gradient-to-r from-[#8E652B] via-[#E8C57B] to-[#6E4A1B] sm:h-2.5 sm:w-12" />
      <div className="h-2 w-6 rounded-full border border-[#C89B54]/70 bg-gradient-to-r from-[#4B2914] via-[#A97142] to-[#341A0B] shadow-md sm:h-3.5 sm:w-14" />
      <div className="h-1.5 w-5 rounded-full border border-[#E5C17A]/75 bg-gradient-to-r from-[#7A521D] via-[#F0CE86] to-[#654214] shadow-xs sm:h-2.5 sm:w-11" />
      <div className="h-2.5 w-3 rounded-b-full bg-gradient-to-r from-[#341A0B] via-[#B27745] to-[#2B1408] shadow-sm sm:h-4 sm:w-6" />
    </div>
  </div>
);

export const ParchmentScrollReader: React.FC<ParchmentScrollReaderProps> = ({
  book,
  originRect,
  phase,
  onOpened,
  onClosed,
  onRequestClose,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const scrollAreaRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const parchmentRef = useRef<HTMLDivElement | null>(null);
  const [parchmentWidth, setParchmentWidth] = useState(760);
  const onOpenedRef = useRef(onOpened);
  const onClosedRef = useRef(onClosed);
  onOpenedRef.current = onOpened;
  onClosedRef.current = onClosed;

  const handleManuscriptScroll = () => {
    const el = scrollAreaRef.current;
    const bar = progressBarRef.current;
    if (!el || !bar) return;
    const max = el.scrollHeight - el.clientHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, el.scrollTop / max)) : 0;
    bar.style.transform = `scaleX(${ratio})`;
  };

  const scrollToSection = (idx: number) => {
    const target = sectionRefs.current[idx];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Measure unscaled layout width (offsetWidth is immune to parent transform: scale)
  useLayoutEffect(() => {
    const el = parchmentRef.current;
    if (!el) return;
    const updateWidth = () => {
      const w = el.offsetWidth;
      if (w > 0) setParchmentWidth(w);
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Vector from viewport center to the clicked book icon/card
  const originTransform = useMemo(() => {
    if (!originRect || typeof window === 'undefined') {
      return { x: 0, y: 24, scale: 0.22 };
    }
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const targetX = originRect.left + originRect.width / 2;
    const targetY = originRect.top + originRect.height / 2;
    return {
      x: targetX - centerX,
      y: targetY - centerY,
      scale: 0.16,
    };
  }, [originRect]);

  useEffect(() => {
    if (phase === 'opening') {
      if (prefersReducedMotion) {
        onOpenedRef.current();
        return;
      }
      const t = window.setTimeout(() => {
        onOpenedRef.current();
      }, 1020);
      return () => window.clearTimeout(t);
    }

    if (phase === 'closing') {
      if (prefersReducedMotion) {
        onClosedRef.current();
        return;
      }
      const t = window.setTimeout(() => {
        onClosedRef.current();
      }, 1420);
      return () => window.clearTimeout(t);
    }
  }, [phase, prefersReducedMotion]);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = 0;
    }
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = 'scaleX(0)';
    }
  }, [book.id]);

  const isClosing = phase === 'closing';
  const halfWidth = parchmentWidth / 2;

  return (
    <div
      onClick={onRequestClose}
      className="relative z-20 flex h-full w-full cursor-pointer items-center justify-center px-2.5 py-10 sm:px-6 sm:py-10"
    >
      {/* Stage: glides from clicked icon -> center before unrolling; rolls to middle first, then slowly merges into respective icon */}
      <motion.div
        initial={
          prefersReducedMotion
            ? { opacity: 1, x: 0, y: 0, scale: 1 }
            : {
                opacity: 0.35,
                x: originTransform.x,
                y: originTransform.y,
                scale: originTransform.scale,
              }
        }
        animate={
          prefersReducedMotion
            ? { opacity: 1, x: 0, y: 0, scale: 1 }
            : isClosing
            ? {
                opacity: [1, 1, 0],
                x: originTransform.x,
                y: originTransform.y,
                scale: originTransform.scale,
              }
            : {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
              }
        }
        transition={
          isClosing
            ? {
                duration: 0.68,
                delay: 0.72,
                ease: SMOOTH_EASE,
                opacity: {
                  duration: 0.68,
                  delay: 0.72,
                  times: [0, 0.76, 1],
                  ease: 'easeInOut',
                },
              }
            : {
                duration: 0.34,
                delay: 0,
                ease: SMOOTH_EASE,
              }
        }
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-[min(78dvh,720px)] w-full max-w-[920px] items-stretch justify-center will-change-transform"
      >
        {/* Left Wooden Roller (Opens outward from center -> left; Rolls back left -> center on close) */}
        <motion.div
          initial={prefersReducedMotion ? { x: 0 } : { x: halfWidth }}
          animate={
            prefersReducedMotion
              ? { x: 0 }
              : isClosing
              ? { x: halfWidth }
              : { x: 0 }
          }
          transition={{
            duration: isClosing ? 0.56 : 0.64,
            delay: isClosing ? 0.14 : 0.34,
            ease: SMOOTH_EASE,
          }}
          className="relative z-30 flex items-stretch will-change-transform"
        >
          <WoodenRoller side="left" />
        </motion.div>

        {/* Aged Ancient Parchment Sheet (Unrolls outward from middle; Rolls inward to middle on close) */}
        <motion.div
          ref={parchmentRef}
          initial={
            prefersReducedMotion
              ? { clipPath: 'none' }
              : { clipPath: 'inset(0% 50% 0% 50%)' }
          }
          animate={
            prefersReducedMotion || phase === 'open'
              ? { clipPath: 'none' }
              : isClosing
              ? { clipPath: 'inset(0% 50% 0% 50%)' }
              : { clipPath: 'inset(0% 0% 0% 0%)' }
          }
          transition={{
            duration: isClosing ? 0.56 : 0.64,
            delay: isClosing ? 0.14 : 0.34,
            ease: SMOOTH_EASE,
          }}
          className={`relative z-20 -mx-3 my-3.5 flex flex-1 flex-col overflow-hidden border-y-2 border-[#9B7342]/80 shadow-[0_20px_48px_rgba(18,12,6,0.34)] sm:my-4.5 ${
            phase === 'open' ? '' : 'will-change-[clip-path]'
          }`}
          style={{
            backgroundColor: '#F5E6C8',
          }}
        >
          {/* Lightweight Left & Right Edge Shading */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-[#5A391E]/20 to-transparent sm:w-9"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-[#5A391E]/20 to-transparent sm:w-9"
          />

          {/* Royal Border Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 rounded-xs border border-[#9B7342]/45 sm:inset-3.5"
          />

          {/* Accessible Close Button ('X') */}
          <button
            type="button"
            onClick={onRequestClose}
            aria-label="Close parchment scroll"
            className="absolute right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-[#7E5727]/50 bg-[#FAF0DC]/95 text-[#3B2816] shadow-sm transition-colors hover:bg-[#3B2816] hover:text-[#FAF0DC] sm:right-6 sm:top-6"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Golden Scroll Reading Progress Ribbon */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-30 h-1 bg-[#9B7342]/15"
          >
            <div
              ref={progressBarRef}
              style={{ transform: 'scaleX(0)', transformOrigin: 'left center' }}
              className="h-full w-full bg-gradient-to-r from-[#8B5D22] via-[#C89B54] to-[#8B5D22]"
            />
          </div>

          {/* Hardware-Composited Scrollable Manuscript Content */}
          <motion.div
            ref={scrollAreaRef}
            onScroll={handleManuscriptScroll}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={isClosing ? { opacity: 0 } : { opacity: 1 }}
            transition={{
              duration: isClosing ? 0.16 : 0.34,
              delay: isClosing || prefersReducedMotion ? 0 : 0.5,
              ease: 'easeOut',
            }}
            style={{
              transform: 'translateZ(0)',
              contain: 'layout paint',
              scrollBehavior: 'smooth',
            }}
            className="relative z-20 flex-1 overflow-y-auto overscroll-contain px-6 py-7 sm:px-12 sm:py-9"
          >
            {/* Parchment Header / Royal Seal */}
            <div className="mx-auto max-w-2xl border-b border-[#9B7342]/40 pb-6 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#9B7342]/50 bg-[#EAD4AB]/80 px-3.5 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5B3C19]">
                <Sparkles className="h-3 w-3 text-[#8B5D22]" />
                <span>{book.category}</span>
                <span className="opacity-50">•</span>
                <span>{book.meta}</span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-[#24180D] sm:text-3xl">
                {book.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#543D26] sm:text-base">
                {book.subtitle}
              </p>

              {/* Quick-Jump Scroll Section Pills */}
              {book.spreads.length > 1 && (
                <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                  {book.spreads.map((sp, sIdx) => (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => scrollToSection(sIdx)}
                      className="rounded-full border border-[#9B7342]/45 bg-[#FAF0DC]/85 px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] text-[#5B3C19] transition-colors hover:bg-[#8B5D22] hover:text-[#FAF0DC]"
                    >
                      0{sIdx + 1} · {sp.left.heading.slice(0, 22)}
                      {sp.left.heading.length > 22 ? '…' : ''}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Manuscript Chapters with GPU-Composited Scroll Reveal */}
            <div className="mx-auto mt-7 max-w-2xl space-y-8 pb-6">
              {book.spreads.map((spread, idx) => (
                <motion.article
                  key={spread.id}
                  ref={(el) => {
                    sectionRefs.current[idx] = el;
                  }}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ root: scrollAreaRef, once: true, amount: 0.12 }}
                  transition={{ duration: 0.36, ease: SMOOTH_EASE }}
                  className="rounded-xl border border-[#9B7342]/35 bg-[#FAF0DA]/75 p-5 shadow-[0_2px_12px_rgba(90,57,30,0.06)] sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#9B7342]/28 pb-3">
                    <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7D5529]">
                      Scroll Section 0{idx + 1} · {spread.left.kicker}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#6E4A22]">
                      <BookOpen className="h-3 w-3" />
                      {spread.right.kicker}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-[#24180D] sm:text-2xl">
                    {spread.left.heading}
                  </h3>

                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#382717] sm:text-[15px]">
                    {spread.left.body.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>

                  {spread.left.bullets && spread.left.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2 rounded-lg border border-[#9B7342]/28 bg-[#EEDBB6]/60 p-4 text-xs text-[#342313] sm:text-sm">
                      {spread.left.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5D22]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {spread.left.quote && (
                    <blockquote className="mt-4 border-l-2 border-[#8B5D22] pl-4 italic text-[#4E3822] sm:text-base">
                      {spread.left.quote}
                    </blockquote>
                  )}

                  {/* Structured Highlights / Stats / Timeline */}
                  <div className="mt-6 border-t border-[#9B7342]/28 pt-5">
                    <h4 className="font-display text-base font-semibold text-[#24180D] sm:text-lg">
                      {spread.right.heading}
                    </h4>

                    {spread.right.stats && spread.right.stats.length > 0 && (
                      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        {spread.right.stats.map((stat) => (
                          <div
                            key={stat.label}
                            className="rounded-lg border border-[#9B7342]/35 bg-[#F6E8CA] px-3 py-2.5 text-center"
                          >
                            <div className="font-display text-base font-bold text-[#24180D] sm:text-lg">
                              {stat.value}
                            </div>
                            <div className="mt-0.5 font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#6E4A22]">
                              {stat.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {spread.right.highlights && spread.right.highlights.length > 0 && (
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {spread.right.highlights.map((hl, hIdx) => (
                          <li
                            key={hIdx}
                            className="rounded-lg border border-[#9B7342]/28 bg-[#F6E8CA]/85 px-3 py-2 text-xs leading-relaxed text-[#382717] sm:text-sm"
                          >
                            {hl}
                          </li>
                        ))}
                      </ul>
                    )}

                    {spread.right.timeline && spread.right.timeline.length > 0 && (
                      <div className="mt-3 space-y-2.5">
                        {spread.right.timeline.map((item, tIdx) => (
                          <div
                            key={tIdx}
                            className="flex items-start gap-3 rounded-lg border border-[#9B7342]/28 bg-[#F6E8CA]/80 px-3.5 py-2.5"
                          >
                            <span className="mt-0.5 font-mono-tech text-[11px] font-bold text-[#7D5529]">
                              {item.step}
                            </span>
                            <p className="text-xs leading-relaxed text-[#382717] sm:text-sm">
                              {item.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {spread.right.takeaway && (
                      <div className="mt-4 rounded-lg border border-[#8B5D22]/40 bg-[#EAD4AB]/85 px-4 py-3">
                        <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.12em] text-[#6B4517]">
                          {spread.right.takeaway.label}
                        </span>
                        <p className="mt-1 text-xs leading-relaxed text-[#291B0E] sm:text-sm">
                          {spread.right.takeaway.text}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Right Wooden Roller (Opens outward from center -> right; Rolls back right -> center on close) */}
        <motion.div
          initial={prefersReducedMotion ? { x: 0 } : { x: -halfWidth }}
          animate={
            prefersReducedMotion
              ? { x: 0 }
              : isClosing
              ? { x: -halfWidth }
              : { x: 0 }
          }
          transition={{
            duration: isClosing ? 0.56 : 0.64,
            delay: isClosing ? 0.14 : 0.34,
            ease: SMOOTH_EASE,
          }}
          className="relative z-30 flex items-stretch will-change-transform"
        >
          <WoodenRoller side="right" />
        </motion.div>
      </motion.div>
    </div>
  );
};
