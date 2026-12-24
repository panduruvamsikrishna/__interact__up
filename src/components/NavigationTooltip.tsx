import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface NavigationTooltipProps {
  visible: boolean;
  label: string;
  tagline?: string;
}

export const NavigationTooltip: React.FC<NavigationTooltipProps> = ({
  visible,
  label,
  tagline,
}) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="tooltip"
          initial={{ opacity: 0, x: -6, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -6, scale: 0.96 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute left-[calc(100%+14px)] top-1/2 z-50 w-max max-w-[225px] -translate-y-1/2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 shadow-[0_14px_32px_rgba(32,36,58,0.12)]"
        >
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
            <span className="font-display text-xs font-semibold text-[var(--text-primary)]">
              {label}
            </span>
          </div>
          {tagline && (
            <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-secondary)]">
              {tagline}
            </p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
