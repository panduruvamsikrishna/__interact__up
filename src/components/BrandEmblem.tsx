import React, { useId } from 'react';
import { motion } from 'framer-motion';

interface BrandEmblemProps {
  collapsed?: boolean;
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
}

const SIZE_MAP = {
  sm: 38,
  md: 44,
  lg: 88,
};

export const BrandEmblem: React.FC<BrandEmblemProps> = ({
  collapsed = false,
  size = 'md',
  showWordmark = true,
}) => {
  const pxSize = SIZE_MAP[size];
  const uid = useId().replace(/:/g, '');
  const gradPrimary = `iu-grad-primary-${uid}`;
  const gradAccent = `iu-grad-accent-${uid}`;
  const gradBg = `iu-grad-bg-${uid}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="flex items-center gap-3 select-none"
    >
      <motion.div
        whileHover={{ scale: 1.03 }}
        transition={{ type: 'spring', stiffness: 380, damping: 26 }}
        className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-[13px] border border-white/15 shadow-[0_6px_16px_rgba(23,24,21,0.14),inset_0_1px_0_rgba(255,255,255,0.18)]"
        style={{
          width: pxSize,
          height: pxSize,
          background: 'linear-gradient(145deg, #211F2C 0%, #13131A 100%)',
        }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 40 40"
          className="h-[72%] w-[72%]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id={gradBg} cx="30%" cy="22%" r="75%">
              <stop offset="0%" stopColor="rgba(185, 163, 255, 0.24)" />
              <stop offset="100%" stopColor="rgba(185, 163, 255, 0)" />
            </radialGradient>
            <linearGradient
              id={gradPrimary}
              x1="10"
              y1="30"
              x2="31"
              y2="9"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#E9E0FF" />
              <stop offset="55%" stopColor="#9D7FF5" />
              <stop offset="100%" stopColor="#58B8A2" />
            </linearGradient>
            <linearGradient
              id={gradAccent}
              x1="12"
              y1="10"
              x2="12"
              y2="30"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#D6CCFA" />
            </linearGradient>
          </defs>

          {/* Subtle ambient top-left sheen */}
          <circle cx="20" cy="20" r="19" fill={`url(#${gradBg})`} />

          {/* Left precision pillar ("i" stem) */}
          <rect
            x="9.5"
            y="16"
            width="4.2"
            height="14.5"
            rx="2.1"
            fill={`url(#${gradAccent})`}
          />
          {/* Luminous node ("i" dot) */}
          <circle cx="11.6" cy="10.8" r="2.5" fill="#58B8A2" />

          {/* Interlocking upward "U" / momentum arc */}
          <path
            d="M17.5 16.5 V23.2 C17.5 27.1 20.4 30 24.3 30 C28.2 30 31 27.1 31 23.2 V13.2"
            stroke={`url(#${gradPrimary})`}
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Upward directional apex chevron */}
          <path
            d="M27.4 13.6 L31 9.6 L34.2 13.6"
            stroke="#FAF8F4"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>

      {showWordmark && !collapsed && (
        <motion.div
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -6 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 flex-1"
        >
          <span className="font-display text-[17px] font-semibold tracking-[-0.03em] text-[#171815]">
            interact<span className="text-[#7957E8]">up</span>
          </span>
          <div className="mt-0.5 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#3FB874]" />
            <span className="text-[11px] font-medium tracking-[0.01em] text-[#77766F]">
              Student Collective
            </span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};
