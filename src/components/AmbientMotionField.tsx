import React from 'react';
import { useReducedMotion } from 'framer-motion';

export const AmbientMotionField: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden contain-strict"
    >
      {/* Drifting Soft Gradient Orbs */}
      <div className="ambient-pulse-slow absolute -left-24 top-12 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(244,198,172,0.34),transparent_68%)]" />

      <div
        style={{ animationDelay: '2s', animationDuration: '14s' }}
        className="ambient-pulse-slow absolute right-[6%] top-[14%] h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(243,185,208,0.28),transparent_70%)]"
      />

      <div className="absolute bottom-8 left-[35%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(187,217,255,0.28),transparent_70%)]" />

      {/* Floating Abstract Glass Shapes */}
      <div className="ambient-float-1 will-change-transform absolute right-[9%] top-[22%] hidden h-16 w-16 rounded-2xl border border-white/85 bg-gradient-to-br from-[#F4C6AC]/35 to-[#DCCBFF]/35 shadow-lg lg:block" />

      <div className="ambient-float-2 will-change-transform absolute bottom-[16%] right-[16%] hidden h-12 w-12 rounded-full border border-white/85 bg-gradient-to-br from-[#C7EBDD]/45 to-[#BBD9FF]/45 shadow-md md:block" />

      <div className="ambient-float-3 will-change-transform absolute bottom-[28%] left-[22%] hidden h-10 w-10 rounded-xl border border-white/80 bg-[#F3B9D0]/30 shadow-sm xl:block" />

      {/* Subtle Connecting Nodes SVG */}
      <svg
        className="absolute right-0 top-0 h-[420px] w-[420px] opacity-35"
        viewBox="0 0 420 420"
        fill="none"
      >
        <path
          d="M 80 70 Q 210 130 330 60 T 360 280"
          stroke="url(#ambientLineGrad)"
          strokeWidth="1.2"
          strokeDasharray="6 6"
          className="ambient-dash"
        />
        <circle cx="80" cy="70" r="3.5" fill="#6558E8" opacity="0.65" />
        <circle cx="330" cy="60" r="3.5" fill="#25BFC5" opacity="0.7" />
        <defs>
          <linearGradient id="ambientLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6558E8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#25BFC5" stopOpacity="0.45" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};
