import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CornerDownLeft, Search, Volume2, VolumeX, X } from 'lucide-react';
import { NAV_DESTINATIONS } from '../config/navigation';
import { useIconSoundManager, useSound } from '../controllers/SoundController';
import { AnimatedNavigationIcon } from './icons/AnimatedNavigationIcon';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenLogin: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onOpenLogin,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();
  const { playIconSound } = useIconSoundManager();
  const { soundEnabled, toggleSound, playSound } = useSound();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return NAV_DESTINATIONS;
    return NAV_DESTINATIONS.filter(
      (d) =>
        d.label.toLowerCase().includes(q) ||
        d.tagline.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playSound('modalClose');
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        const target = filtered[selectedIndex];
        playIconSound(target.id);
        navigate(target.path);
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, selectedIndex, navigate, onClose, playIconSound, playSound]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => {
            playSound('modalClose');
            onClose();
          }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#1A1433]/25 px-4 pt-[12vh] backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation command palette"
            initial={{ opacity: 0, y: -14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[rgba(23,24,21,0.14)] bg-[#FAF8F4] shadow-[0_24px_60px_rgba(23,24,21,0.18)]"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 border-b border-[rgba(23,24,21,0.10)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[#171815]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to any InteractUp space..."
                className="w-full bg-transparent text-sm font-medium text-[#171815] placeholder-[#77766F] outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  playSound('modalClose');
                  onClose();
                }}
                aria-label="Close search"
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F2EFE8] text-[#77766F] transition-colors hover:bg-[#171815] hover:text-[#FAF8F4]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[340px] space-y-1 overflow-y-auto p-2.5">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs font-medium text-[#4B4668]">
                  No spaces match "{query}"
                </div>
              ) : (
                filtered.map((dest, idx) => {
                  const selected = idx === selectedIndex;
                  return (
                    <button
                      key={dest.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        playIconSound(dest.id);
                        navigate(dest.path);
                        onClose();
                      }}
                      className={`flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-left transition-all duration-200 ${
                        selected
                          ? 'bg-gradient-to-r from-[#6D4AFF] to-[#A855F7] text-white shadow-[0_8px_20px_rgba(109,74,255,0.24)]'
                          : 'text-[#1A1433] hover:bg-[#EDE9FE]/60'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                            selected
                              ? 'bg-white/20 text-white'
                              : 'bg-[#EDE9FE] text-[#6D4AFF]'
                          }`}
                        >
                          <AnimatedNavigationIcon
                            id={dest.id}
                            hovered={selected}
                            size={16}
                          />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold">
                            {dest.label}
                          </p>
                          <p
                            className={`truncate text-[11px] ${
                              selected ? 'text-white/85' : 'text-[#4B4668]'
                            }`}
                          >
                            {dest.tagline}
                          </p>
                        </div>
                      </div>

                      {selected && (
                        <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-white/90" />
                      )}
                    </button>
                  );
                })
              )}
            </div>

            {/* Quick Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#6D4AFF]/10 bg-[#F6F4FF]/80 px-4 py-2.5 text-[11px] font-medium text-[#4B4668]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleSound}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 text-[#1A1433] shadow-xs transition-colors hover:bg-[#EDE9FE]"
                >
                  {soundEnabled ? (
                    <Volume2 className="h-3 w-3 text-[#6D4AFF]" />
                  ) : (
                    <VolumeX className="h-3 w-3 text-[#4B4668]" />
                  )}
                  <span>Audio: {soundEnabled ? 'ON' : 'OFF'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    playSound('modalOpen');
                    onOpenLogin();
                  }}
                  className="rounded-lg bg-white px-2.5 py-1 text-[#1A1433] shadow-xs transition-colors hover:bg-[#EDE9FE]"
                >
                  Member Sign In
                </button>
              </div>

              <span className="hidden sm:inline font-mono-tech text-[10px]">
                ↑↓ Navigate • Enter Open • Esc Close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
