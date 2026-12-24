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
          className="fixed inset-0 z-[75] flex items-center justify-center overflow-hidden"
        >
          {/* Translucent dashboard dim (no heavy blur for smooth 60fps WebGL) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === 'closing' ? 0 : 1 }}
            transition={{ duration: 0.35 }}
            onClick={closeBook}
            className="absolute inset-0 bg-[#171815]/36"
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
              {/* 3D Hardcover Book (details rendered directly onto the 3D pages!) */}
              {!prefersReducedMotion ? (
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
                  <div className="relative z-20 mx-4 grid max-w-4xl gap-6 rounded-2xl border border-[rgba(23,24,21,0.14)] bg-[#FAF5EB] p-6 shadow-2xl md:grid-cols-2">
                    <div>
                      <p className="font-mono-tech text-xs font-semibold text-[#7957E8]">
                        {reducedSpread.left.kicker}
                      </p>
                      <h2 className="mt-2 font-display text-2xl font-semibold text-[#171815]">
                        {reducedSpread.left.heading}
                      </h2>
                      <p className="mt-3 text-sm text-[#4A4943]">
                        {reducedSpread.left.body[0]}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono-tech text-xs text-[#77766F]">
                        {reducedSpread.right.kicker}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-medium text-[#171815]">
                        {reducedSpread.right.heading}
                      </h3>
                    </div>
                  </div>
                )
              )}

              {/* Minimal Floating Close Button */}
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: phase === 'closing' ? 0 : 1, scale: 1 }}
                onClick={closeBook}
                aria-label="Close book"
                className="fixed right-6 top-6 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(23,24,21,0.16)] bg-[#FAF8F4]/95 text-[#171815] shadow-md backdrop-blur-md transition-colors hover:bg-[#171815] hover:text-white"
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
