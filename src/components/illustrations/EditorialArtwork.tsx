import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface EditorialArtworkProps {
  variant: string;
  className?: string;
}

export const EditorialArtwork: React.FC<EditorialArtworkProps> = ({
  variant,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden rounded-[24px] bg-gradient-to-br from-white/80 via-[#F6F4FF]/90 to-[#FDF2F8]/90 p-4 backdrop-blur-md ${className}`}
    >
      <svg
        viewBox="0 0 320 180"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="violetPinkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6D4AFF" />
            <stop offset="55%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#EC6FD1" />
          </linearGradient>
          <linearGradient id="softVioletWash" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EDE9FE" />
            <stop offset="100%" stopColor="#FCE7F3" />
          </linearGradient>
          <linearGradient id="mintAquaWash" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#CCFBF1" />
            <stop offset="100%" stopColor="#EDE9FE" />
          </linearGradient>
        </defs>

        {/* Soft Layered Horizon Waves */}
        <path
          d="M0 140 Q 80 104 165 130 T 320 112 L 320 180 L 0 180 Z"
          fill="url(#softVioletWash)"
          opacity="0.72"
        />
        <path
          d="M0 156 Q 110 124 210 148 T 320 138 L 320 180 L 0 180 Z"
          fill="url(#mintAquaWash)"
          opacity="0.52"
        />

        {(variant === 'speak-booth' || variant === 'announcements') && (
          <g>
            <motion.path
              d="M36 92 Q 95 44 160 92 T 284 92"
              stroke="url(#violetPinkGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              animate={prefersReducedMotion ? undefined : { pathLength: [0.4, 1, 0.4] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M52 108 Q 112 66 168 108 T 270 108"
              stroke="#6D4AFF"
              strokeOpacity="0.35"
              strokeWidth="2.5"
              strokeLinecap="round"
              animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 3.6, repeat: Infinity }}
            />
            <circle cx="160" cy="88" r="20" fill="#FFFFFF" fillOpacity="0.92" />
            <circle cx="160" cy="88" r="8.5" fill="url(#violetPinkGrad)" />
            <circle cx="192" cy="64" r="5" fill="#2DD4BF" />
          </g>
        )}

        {(variant === 'event-gallery' || variant === 'immersion') && (
          <g>
            <motion.rect
              x="44"
              y="30"
              width="116"
              height="88"
              rx="20"
              fill="url(#softVioletWash)"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.rect
              x="126"
              y="44"
              width="142"
              height="94"
              rx="22"
              fill="#FFFFFF"
              fillOpacity="0.88"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle cx="164" cy="76" r="14" fill="url(#violetPinkGrad)" opacity="0.88" />
            <path d="M148 122 L182 90 L212 114 L232 98 L248 122 Z" fill="#2DD4BF" opacity="0.45" />
          </g>
        )}

        {(variant === 'streak-arena' || variant === 'startup-launch') && (
          <g>
            <circle cx="242" cy="54" r="28" fill="url(#violetPinkGrad)" opacity="0.22" />
            <rect x="46" y="106" width="44" height="44" rx="14" fill="#EDE9FE" />
            <rect x="104" y="82" width="44" height="68" rx="14" fill="#DDD6FE" />
            <rect x="162" y="54" width="44" height="96" rx="14" fill="url(#mintAquaWash)" />
            <motion.path
              d="M64 96 Q 130 56 242 48"
              stroke="url(#violetPinkGrad)"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeDasharray="6 6"
              animate={prefersReducedMotion ? undefined : { strokeDashoffset: [0, -24] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />
            <circle cx="242" cy="48" r="6" fill="#2DD4BF" />
          </g>
        )}

        {(variant === 'circle-matches' || variant === 'national-core-committee') && (
          <g>
            <motion.circle
              cx="118"
              cy="86"
              r="40"
              fill="#EDE9FE"
              fillOpacity="0.85"
              animate={prefersReducedMotion ? undefined : { x: [-3, 3, -3] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.circle
              cx="164"
              cy="76"
              r="42"
              fill="#FCE7F3"
              fillOpacity="0.82"
              animate={prefersReducedMotion ? undefined : { y: [-3, 3, -3] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.circle
              cx="204"
              cy="92"
              r="36"
              fill="#CCFBF1"
              fillOpacity="0.72"
              animate={prefersReducedMotion ? undefined : { x: [3, -3, 3] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle cx="160" cy="84" r="11" fill="#FFFFFF" />
            <circle cx="160" cy="84" r="5" fill="#6D4AFF" />
          </g>
        )}

        {(variant === 'mind-nutrients' || variant === 'impact-brand' || variant === 'home-lounge') && (
          <g>
            <motion.rect
              x="44"
              y="34"
              width="126"
              height="94"
              rx="22"
              fill="#FFFFFF"
              fillOpacity="0.88"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle cx="74" cy="64" r="12" fill="url(#violetPinkGrad)" opacity="0.88" />
            <rect x="96" y="56" width="52" height="8" rx="4" fill="#EDE9FE" />
            <rect x="96" y="72" width="38" height="6" rx="3" fill="#FCE7F3" />
            <rect x="64" y="94" width="84" height="14" rx="7" fill="url(#mintAquaWash)" />

            <motion.circle
              cx="236"
              cy="78"
              r="34"
              fill="url(#softVioletWash)"
              opacity="0.9"
              animate={prefersReducedMotion ? undefined : { scale: [1, 1.06, 1] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle cx="236" cy="78" r="14" fill="#FFFFFF" fillOpacity="0.95" />
            <circle cx="236" cy="78" r="6" fill="#2DD4BF" />
          </g>
        )}
      </svg>
    </div>
  );
};
