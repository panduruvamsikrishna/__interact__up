import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Sparkles, Volume2, VolumeX } from 'lucide-react';
import {
  MIND_GAMES,
  MIND_GAME_CATEGORIES,
  type MindGameCategory,
} from '../config/immersionProgramme';
import { useSound } from '../controllers/SoundController';

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

const ATMOSPHERE_MOTES = [
  { left: '8%', top: '18%', size: 4, color: '#9075E8', delay: '0s', dur: '7s' },
  { left: '24%', top: '76%', size: 3, color: '#58B8A2', delay: '1.2s', dur: '8.5s' },
  { left: '42%', top: '26%', size: 3.5, color: '#F4C6AC', delay: '0.6s', dur: '6.5s' },
  { left: '61%', top: '82%', size: 4, color: '#9075E8', delay: '2.1s', dur: '9s' },
  { left: '78%', top: '16%', size: 3, color: '#58B8A2', delay: '1.5s', dur: '7.5s' },
  { left: '91%', top: '62%', size: 3.5, color: '#E5D8FF', delay: '0.8s', dur: '8s' },
  { left: '15%', top: '48%', size: 2.5, color: '#58B8A2', delay: '2.8s', dur: '6.8s' },
  { left: '85%', top: '38%', size: 3, color: '#F4C6AC', delay: '1.9s', dur: '7.8s' },
];

interface CursorSpark {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
}

export const MindGamesArenaSection: React.FC = () => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { soundEnabled, toggleSound, playSound } = useSound();

  const [gameCategory, setGameCategory] = useState<'All' | MindGameCategory>('All');
  const [selectedGameNum, setSelectedGameNum] = useState<string>('01');
  const [selectionSeq, setSelectionSeq] = useState<number>(0);
  const [cursorSparks, setCursorSparks] = useState<CursorSpark[]>([]);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const lastSparkTimeRef = useRef<number>(0);
  const entrancePlayedRef = useRef<boolean>(false);

  const filteredGames = useMemo(() => {
    if (gameCategory === 'All') return MIND_GAMES;
    return MIND_GAMES.filter((g) => g.category === gameCategory);
  }, [gameCategory]);

  const activeGame = useMemo(() => {
    return (
      filteredGames.find((g) => g.num === selectedGameNum) ??
      filteredGames[0] ??
      MIND_GAMES[0]
    );
  }, [filteredGames, selectedGameNum]);

  const handleSectionPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const now = performance.now();
    if (now - lastSparkTimeRef.current < 55) return;
    lastSparkTimeRef.current = now;

    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const palette = ['#9075E8', '#58B8A2', '#F4C6AC', '#B79FF6'];
    const id = now + Math.random();
    const spark: CursorSpark = {
      id,
      x,
      y,
      color: palette[Math.floor(Math.random() * palette.length)],
      size: 3 + (Math.floor(now) % 3),
    };

    setCursorSparks((prev) => [...prev.slice(-6), spark]);
    window.setTimeout(() => {
      setCursorSparks((prev) => prev.filter((s) => s.id !== id));
    }, 460);
  };

  const handleSelectGame = (num: string) => {
    if (num === activeGame.num) {
      playSound('buttonClick');
      return;
    }
    playSound('arenaSelect');
    setSelectedGameNum(num);
    setSelectionSeq((s) => s + 1);
  };

  const handleCategoryChange = (cat: 'All' | MindGameCategory) => {
    if (cat === gameCategory) return;
    playSound('arenaCategory');
    setGameCategory(cat);
    setSelectionSeq((s) => s + 1);
  };

  return (
    <motion.div
      ref={containerRef}
      onPointerMove={handleSectionPointerMove}
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      onViewportEnter={() => {
        if (!entrancePlayedRef.current) {
          entrancePlayedRef.current = true;
          playSound('arenaEntrance');
        }
      }}
      transition={{ duration: 0.48, ease: SMOOTH_EASE }}
      className="relative mt-7 overflow-hidden border-t border-[rgba(23,24,21,0.08)] pt-6"
    >
      {/* Subtle CSS Keyframes for Gentle Floating Atmosphere */}
      <style>{`
        @keyframes mindArenaFloat {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); opacity: 0.35; }
          50% { transform: translate3d(4px, -10px, 0) scale(1.25); opacity: 0.75; }
        }
      `}</style>

      {/* 1. Lightweight Magical Particle Atmosphere (Website Palette) */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {ATMOSPHERE_MOTES.map((mote, i) => (
            <span
              key={i}
              style={{
                left: mote.left,
                top: mote.top,
                width: mote.size,
                height: mote.size,
                backgroundColor: mote.color,
                animation: `mindArenaFloat ${mote.dur} ease-in-out ${mote.delay} infinite`,
              }}
              className="absolute rounded-full opacity-40"
            />
          ))}
        </div>
      )}

      {/* 4. Scoped Interactive Cursor Sparkle Trail */}
      {!prefersReducedMotion &&
        cursorSparks.map((sp) => (
          <motion.span
            key={sp.id}
            aria-hidden="true"
            initial={{ opacity: 0.85, scale: 1, y: 0 }}
            animate={{ opacity: 0, scale: 0.2, y: -12 }}
            transition={{ duration: 0.44, ease: 'easeOut' }}
            style={{
              left: sp.x,
              top: sp.y,
              width: sp.size,
              height: sp.size,
              backgroundColor: sp.color,
              boxShadow: `0 0 6px ${sp.color}`,
            }}
            className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2 rounded-full"
          />
        ))}

      {/* Header Row: Heading + Category Filter + Visible Audio Toggle */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: SMOOTH_EASE }}
        >
          <p className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9075E8]">
            <Sparkles className="h-3 w-3" />
            Strategic &amp; Technical Competitions
          </p>
          <h3 className="mt-0.5 font-display text-xl font-bold text-[#29253B]">
            Curated Mind Games &amp; Applied Arenas
          </h3>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.08, ease: SMOOTH_EASE }}
          className="flex flex-wrap items-center gap-2"
        >
          {/* Category Filter Pills */}
          <div className="inline-flex flex-wrap gap-1 rounded-2xl border border-[var(--border-subtle)] bg-[#FFF8F5] p-1">
            {(['All', ...MIND_GAME_CATEGORIES] as const).map((cat) => {
              const active = gameCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`rounded-xl px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                    active
                      ? 'bg-gradient-to-r from-[#6D4AFF] to-[#A855F7] text-white shadow-xs'
                      : 'text-[#777386] hover:text-[#29253B]'
                  }`}
                >
                  {cat === 'All' ? `All (${MIND_GAMES.length})` : cat}
                </button>
              );
            })}
          </div>

          {/* Visible Sound ON/OFF Control Matching Existing UI */}
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? 'Mute Arena Audio' : 'Enable Arena Audio'}
            className={`inline-flex items-center gap-1.5 rounded-2xl border px-3 py-2 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.06em] transition-colors ${
              soundEnabled
                ? 'border-[#6D4AFF]/35 bg-[#F5F0FF] text-[#6D4AFF]'
                : 'border-[var(--border-subtle)] bg-[#FFF8F5] text-[#777386] hover:text-[#29253B]'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span>{soundEnabled ? 'Sound On' : 'Muted'}</span>
          </button>
        </motion.div>
      </div>

      {/* Main Split Grid: Competition Cards List + Animated Detail Panel */}
      <div className="relative z-10 mt-4 grid gap-4 lg:grid-cols-[1fr_1.15fr]">
        {/* Left: Competition Cards with Staggered Entrance & Travelling Light Hover */}
        <div className="space-y-1.5">
          {filteredGames.map((game, idx) => {
            const isSelected = activeGame.num === game.num;
            return (
              <motion.button
                key={game.num}
                type="button"
                initial={prefersReducedMotion ? undefined : { opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.3,
                  delay: Math.min(idx * 0.03, 0.24),
                  ease: SMOOTH_EASE,
                }}
                onMouseEnter={() => {
                  if (!isSelected) playSound('arenaHover');
                }}
                onClick={() => handleSelectGame(game.num)}
                className={`group relative flex w-full items-center justify-between gap-3 overflow-hidden rounded-xl border px-3.5 py-2.5 text-left text-xs transition-all duration-200 hover:-translate-y-[2px] ${
                  isSelected
                    ? 'border-[#6D4AFF] bg-[#F5F0FF] font-semibold text-[#29253B] shadow-[0_6px_18px_rgba(109,74,255,0.12)]'
                    : 'border-[var(--border-subtle)] bg-white/90 text-[#777386] hover:border-[#9075E8]/55 hover:text-[#29253B] hover:shadow-[0_6px_16px_rgba(109,74,255,0.08)]'
                }`}
              >
                {/* Travelling Light Sheen on Hover */}
                {!prefersReducedMotion && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#E5D8FF]/45 to-transparent opacity-0 transition-all duration-500 group-hover:left-[150%] group-hover:opacity-100"
                  />
                )}

                <span className="relative flex items-center gap-2 truncate">
                  {isSelected && (
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#6D4AFF]" />
                  )}
                  <span className="truncate">
                    {game.num}. {game.title}
                  </span>
                </span>
                <span className="relative shrink-0 font-mono-tech text-[10px] opacity-75">
                  {game.focus}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Right: Information Panel with Circular Magical Ripple & Sequential Reveal */}
        <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[rgba(23,24,21,0.10)] bg-[#FFF8F5]/95 p-5">
          {/* Circular Magical Ripple on Selection */}
          {!prefersReducedMotion && selectionSeq > 0 && (
            <motion.span
              key={`ripple-${selectionSeq}`}
              aria-hidden="true"
              initial={{ scale: 0.25, opacity: 0.55 }}
              animate={{ scale: 2.2, opacity: 0 }}
              transition={{ duration: 0.55, ease: SMOOTH_EASE }}
              className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#9075E8]/45 bg-[#E5D8FF]/20"
            />
          )}

          {/* Soft Entrance / Switch Light Sweep */}
          {!prefersReducedMotion && (
            <motion.span
              key={`sweep-${activeGame.num}`}
              aria-hidden="true"
              initial={{ x: '-120%', opacity: 0.55 }}
              animate={{ x: '220%', opacity: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/75 to-transparent"
            />
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={activeGame.num}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.26, ease: SMOOTH_EASE }}
              className="relative z-10 flex h-full flex-col justify-between"
            >
              <div>
                <motion.div
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: 0.04, ease: SMOOTH_EASE }}
                  className="flex flex-wrap items-center justify-between gap-2"
                >
                  <span className="rounded-full bg-[#E5D8FF] px-3 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] text-[#29253B]">
                    {activeGame.focus}
                  </span>
                  <span className="rounded-full border border-[rgba(23,24,21,0.12)] bg-white px-2.5 py-0.5 text-[10px] font-medium text-[#777386]">
                    {activeGame.audience}
                  </span>
                </motion.div>

                <motion.h4
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.34, delay: 0.09, ease: SMOOTH_EASE }}
                  className="mt-3 font-display text-2xl font-bold text-[#171815]"
                >
                  {activeGame.title}
                </motion.h4>

                <motion.p
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.36, delay: 0.14, ease: SMOOTH_EASE }}
                  className="mt-2 text-xs leading-relaxed text-[#55545D] sm:text-sm"
                >
                  {activeGame.description}
                </motion.p>
              </div>

              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.36, delay: 0.2, ease: SMOOTH_EASE }}
                className="mt-5 border-t border-[rgba(23,24,21,0.08)] pt-3 text-[11px] text-[#777386]"
              >
                {activeGame.note}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};
