import React, {
  Suspense,
  createContext,
  lazy,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { DestinationCardItem } from '../../config/destinationContent';
import { getBookForCard, type BookData } from '../../config/bookContent';
import { useSound } from '../../controllers/SoundController';
import type { OriginRect } from './ThreeBookCanvas';

const ThreeBookCanvas = lazy(() =>
  import('./ThreeBookCanvas').then((m) => ({ default: m.ThreeBookCanvas }))
);

const ParchmentScrollReader = lazy(() =>
  import('./ParchmentScrollReader').then((m) => ({
    default: m.ParchmentScrollReader,
  }))
);

interface BookReaderContextValue {
  openBook: (
    sectionId: string,
    card: DestinationCardItem,
    originEl?: HTMLElement | null,
    presentationOverride?: 'book' | 'scroll'
  ) => void;
  closeBook: () => void;
}

const BookReaderContext = createContext<BookReaderContextValue | null>(null);

export function useBookReader() {
  const ctx = useContext(BookReaderContext);
  if (!ctx) {
    throw new Error('useBookReader must be used inside BookReaderProvider');
  }
  return ctx;
}

export const BookReaderProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const { playSound } = useSound();

  const [activeBook, setActiveBook] = useState<BookData | null>(null);
  const [originRect, setOriginRect] = useState<OriginRect | null>(null);
  const [phase, setPhase] = useState<'opening' | 'open' | 'closing'>('opening');
  const [spreadIdx, setSpreadIdx] = useState(0);
  const [turnDir, setTurnDir] = useState<'next' | 'prev' | null>(null);
  const [turnSeq, setTurnSeq] = useState(0);
  const [isMobileView, setIsMobileView] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobileView(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const openBook = useCallback(
    (
      sectionId: string,
      card: DestinationCardItem,
      originEl?: HTMLElement | null,
      presentationOverride?: 'book' | 'scroll'
    ) => {
      if (activeBook && phase !== 'open') return;
      const rect = originEl?.getBoundingClientRect();
      setOriginRect(
        rect
          ? {
              left: rect.left,
              top: rect.top,
              width: rect.width,
              height: rect.height,
            }
          : null
      );
      const baseBook = getBookForCard(sectionId, card);
      const book = presentationOverride
        ? { ...baseBook, presentation: presentationOverride }
        : baseBook;
      playSound(book.presentation === 'scroll' ? 'scrollOpen' : 'modalOpen');
      setActiveBook(book);
      setSpreadIdx(0);
      setTurnDir(null);
      setTurnSeq(0);
      setPhase(prefersReducedMotion ? 'open' : 'opening');
    },
    [activeBook, phase, prefersReducedMotion, playSound]
  );

  const closeBook = useCallback(() => {
    if (!activeBook || phase === 'closing') return;
    playSound(activeBook.presentation === 'scroll' ? 'scrollClose' : 'modalClose');
    if (prefersReducedMotion) {
      setActiveBook(null);
      return;
    }
    setPhase('closing');
  }, [activeBook, phase, prefersReducedMotion, playSound]);

  const goNext = useCallback(() => {
    if (!activeBook || phase !== 'open') return;
    if (spreadIdx >= activeBook.spreads.length - 1) return;
    playSound('pageChange');
    setTurnDir('next');
    setTurnSeq((s) => s + 1);
    window.setTimeout(() => {
      setSpreadIdx((i) => Math.min(activeBook.spreads.length - 1, i + 1));
    }, 340);
  }, [activeBook, phase, spreadIdx, playSound]);

  const goPrev = useCallback(() => {
    if (!activeBook || phase !== 'open') return;
    if (spreadIdx <= 0) return;
    playSound('pageChange');
    setTurnDir('prev');
    setTurnSeq((s) => s + 1);
    window.setTimeout(() => {
      setSpreadIdx((i) => Math.max(0, i - 1));
    }, 340);
  }, [activeBook, phase, spreadIdx, playSound]);

  useEffect(() => {
    if (!activeBook) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeBook();
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeBook, closeBook, goNext, goPrev]);

  const handleOpened = useCallback(() => setPhase('open'), []);
  const handleClosed = useCallback(() => setActiveBook(null), []);

  const hasMultipleSpreads = (activeBook?.spreads.length ?? 0) > 1;
  const reducedSpread = activeBook?.spreads[spreadIdx];
  const isScrollPresentation = activeBook?.presentation === 'scroll';

  return (
    <BookReaderContext.Provider value={{ openBook, closeBook }}>
      {children}

      {activeBook && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeBook.title}
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden p-3 sm:p-6"
        >
          {/* Rich backdrop so page behind never bleeds through */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === 'closing' ? 0 : 1 }}
            transition={{ duration: 0.28 }}
            onClick={closeBook}
            className="absolute inset-0 bg-[#171815]/68"
          />

          {isScrollPresentation ? (
            <Suspense fallback={null}>
              <ParchmentScrollReader
                book={activeBook}
                originRect={originRect}
                phase={phase}
                onOpened={handleOpened}
                onClosed={handleClosed}
                onRequestClose={closeBook}
              />
            </Suspense>
          ) : (
            <>
              {/* Desktop/Tablet: 3D Hardcover Book. Mobile: Crystal-clear native HTML Book Page */}
              {!prefersReducedMotion && !isMobileView ? (
                <div className="pointer-events-none absolute inset-0 z-10">
                  <Suspense fallback={null}>
                    <ThreeBookCanvas
                      book={activeBook}
                      spreadIdx={spreadIdx}
                      originRect={originRect}
                      phase={phase}
                      turnDirection={turnDir}
                      turnSeq={turnSeq}
                      onOpened={handleOpened}
                      onClosed={handleClosed}
                    />
                  </Suspense>
                </div>
              ) : (
                reducedSpread && (
                  <motion.div
                    initial={{ opacity: 0, y: 18, scale: 0.96 }}
                    animate={{
                      opacity: phase === 'closing' ? 0 : 1,
                      y: phase === 'closing' ? 14 : 0,
                      scale: phase === 'closing' ? 0.96 : 1,
                    }}
                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    onAnimationComplete={() => {
                      if (phase === 'opening') handleOpened();
                      else if (phase === 'closing') handleClosed();
                    }}
                    onClick={(e) => e.stopPropagation()}
                    className={`relative z-20 mx-auto flex max-h-[76dvh] w-full max-w-4xl flex-col overflow-y-auto overscroll-contain rounded-2xl border-[6px] bg-[#FAF5EB] p-5 text-[#171815] shadow-2xl md:grid md:grid-cols-2 md:gap-6 md:p-7 ${
                      activeBook.accent === 'secondary'
                        ? 'border-[#B8E6CF]'
                        : activeBook.accent === 'blue'
                        ? 'border-[#F4DC9B]'
                        : 'border-[#DCCBFF]'
                    }`}
                  >
                    <div className="border-b border-[#171815]/10 pb-5 md:border-b-0 md:border-r md:pb-0 md:pr-6">
                      <p className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.12em] text-[#6D4AFF]">
                        {reducedSpread.left.kicker}
                      </p>
                      <h2 className="mt-1.5 font-display text-xl font-bold leading-snug text-[#171815] sm:text-2xl">
                        {reducedSpread.left.heading}
                      </h2>
                      <div className="mt-3 space-y-2.5 text-[13px] leading-relaxed text-[#3A3934]">
                        {reducedSpread.left.body.map((para, i) => (
                          <p key={i}>{para}</p>
                        ))}
                      </div>
                      {reducedSpread.left.bullets && reducedSpread.left.bullets.length > 0 && (
                        <ul className="mt-3 space-y-1.5 text-[12.5px] text-[#3A3934]">
                          {reducedSpread.left.bullets.map((b, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6D4AFF]" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {reducedSpread.left.quote && (
                        <blockquote className="mt-4 rounded-xl border-l-2 border-[#6D4AFF] bg-white/75 px-3.5 py-2.5 text-xs italic text-[#3A3934]">
                          {reducedSpread.left.quote}
                        </blockquote>
                      )}
                    </div>

                    <div className="pt-5 md:pt-0">
                      <p className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.12em] text-[#77766F]">
                        {reducedSpread.right.kicker}
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-[#171815] sm:text-xl">
                        {reducedSpread.right.heading}
                      </h3>
                      {reducedSpread.right.stats && reducedSpread.right.stats.length > 0 && (
                        <div className="mt-3 grid grid-cols-2 gap-2.5">
                          {reducedSpread.right.stats.map((m) => (
                            <div
                              key={m.label}
                              className="rounded-xl border border-[#171815]/10 bg-white/80 p-3"
                            >
                              <p className="font-display text-base font-bold text-[#171815]">
                                {m.value}
                              </p>
                              <p className="mt-0.5 text-[10px] text-[#55544E]">
                                {m.label}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                      {reducedSpread.right.highlights && reducedSpread.right.highlights.length > 0 && (
                        <ul className="mt-3 space-y-1.5 text-[12.5px] text-[#3A3934]">
                          {reducedSpread.right.highlights.map((h, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3FB874]" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {reducedSpread.right.timeline && reducedSpread.right.timeline.length > 0 && (
                        <div className="mt-3 space-y-2">
                          {reducedSpread.right.timeline.map((t) => (
                            <div
                              key={t.step}
                              className="rounded-xl border border-[#171815]/10 bg-white/80 p-3"
                            >
                              <p className="text-[11px] font-bold text-[#171815]">
                                {t.step}
                              </p>
                              <p className="mt-0.5 text-[11px] leading-snug text-[#55544E]">
                                {t.detail}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                      {reducedSpread.right.takeaway && (
                        <div className="mt-3 rounded-xl border-l-2 border-[#3FB874] bg-white/80 px-3.5 py-2.5">
                          <p className="font-mono-tech text-[9px] font-bold uppercase tracking-[0.1em] text-[#226B59]">
                            {reducedSpread.right.takeaway.label}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#3A3934]">
                            {reducedSpread.right.takeaway.text}
                          </p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )
              )}

              {/* Minimal Floating Close Button */}
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: phase === 'closing' ? 0 : 1, scale: 1 }}
                onClick={closeBook}
                aria-label="Close book"
                className="fixed right-4 top-4 z-[90] flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(23,24,21,0.16)] bg-[#FAF8F4] text-[#171815] shadow-lg transition-colors hover:bg-[#171815] hover:text-white sm:right-6 sm:top-6"
              >
                <X className="h-4 w-4" />
              </motion.button>

              {/* Minimal Floating Page Turn Controls (shown only when book has > 1 spread) */}
              {phase === 'open' && hasMultipleSpreads && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  className="fixed bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-[rgba(23,24,21,0.14)] bg-[#FAF8F4]/95 px-3.5 py-2 shadow-lg backdrop-blur-md sm:gap-3 sm:px-4"
                >
                  <button
                    type="button"
                    onClick={goPrev}
                    disabled={spreadIdx === 0}
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium text-[#171815] transition-colors hover:bg-[#171815] hover:text-white disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-[#171815]"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>Prev</span>
                  </button>

                  <span className="shrink-0 whitespace-nowrap font-mono-tech text-[11px] font-medium text-[#55544E]">
                    {spreadIdx + 1} / {activeBook.spreads.length}
                  </span>

                  <button
                    type="button"
                    onClick={goNext}
                    disabled={spreadIdx >= activeBook.spreads.length - 1}
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium text-[#171815] transition-colors hover:bg-[#171815] hover:text-white disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-[#171815]"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </motion.div>
              )}
            </>
          )}
        </div>
      )}
    </BookReaderContext.Provider>
  );
};
