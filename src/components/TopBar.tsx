import React from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User } from 'lucide-react';
import { NAV_DESTINATIONS } from '../config/navigation';
import { useSound } from '../controllers/SoundController';

interface TopBarProps {
  onOpenLogin: () => void;
  teamName: string | null;
}

export const TopBar: React.FC<TopBarProps> = ({
  onOpenLogin,
  teamName,
}) => {
  const location = useLocation();
  const { playSound } = useSound();

  const current =
    NAV_DESTINATIONS.find((d) =>
      d.path === '/'
        ? location.pathname === '/'
        : location.pathname.startsWith(d.path)
    ) ?? NAV_DESTINATIONS[0];

  return (
    <header className="glass-nav sticky top-0 z-20 hidden items-center justify-between gap-4 border-b border-[var(--border-subtle)] px-8 py-3 md:flex">
      {/* Left Brand + Breadcrumb */}
      <div className="inline-flex items-center gap-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-dot,var(--text-primary))]" />
        <span className="font-display text-[15px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          interactup
        </span>
        <span className="text-xs text-[var(--text-secondary)]">/</span>
        <span className="text-xs font-medium text-[var(--text-secondary)]">{current.label}</span>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2.5">
        <motion.button
          type="button"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            playSound('modalOpen');
            onOpenLogin();
          }}
          aria-label="Member profile"
          className="inline-flex h-8 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-transparent px-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors duration-200 hover:bg-[var(--text-primary)] hover:text-[var(--bg-main)]"
        >
          <User className="h-3.5 w-3.5" />
          <span>{teamName ?? 'Team Login'}</span>
        </motion.button>
      </div>
    </header>
  );
};
