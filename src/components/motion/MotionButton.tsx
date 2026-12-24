import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { useSound } from '../../controllers/SoundController';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

interface MotionButtonProps {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: 'primary' | 'secondary' | 'hero';
  loading?: boolean;
  magnetic?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
}

export const MotionButton: React.FC<MotionButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  loading = false,
  magnetic = true,
  className = '',
  type = 'button',
  ariaLabel,
}) => {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const { playSound } = useSound();

  const pullX = useMotionValue(0);
  const pullY = useMotionValue(0);
  const springX = useSpring(pullX, { stiffness: 320, damping: 20 });
  const springY = useSpring(pullY, { stiffness: 320, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!magnetic || prefersReducedMotion || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    pullX.set(dx * 4.5);
    pullY.set(dy * 3.5);
  };

  const handleMouseLeave = () => {
    pullX.set(0);
    pullY.set(0);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now() + Math.random();

    setRipples((prev) => [...prev.slice(-3), { id, x, y }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 550);

    playSound(variant === 'secondary' ? 'buttonClick' : 'importantAction');
    onClick?.(e);
  };

  const baseStyle =
    variant === 'hero'
      ? 'border-[1.4px] border-[#171815] bg-[#171815] text-[#FAF8F4] hover:bg-transparent hover:text-[#171815]'
      : variant === 'primary'
      ? 'border-[1.4px] border-[#171815] bg-[#171815] text-[#FAF8F4] hover:bg-[#171815]/90'
      : 'border-[1.4px] border-[#171815] bg-transparent text-[#171815] hover:bg-[#171815] hover:text-[#FAF8F4]';

  return (
    <motion.button
      ref={btnRef}
      type={type}
      data-cursor="button"
      aria-label={ariaLabel}
      disabled={loading}
      onMouseEnter={() => {
        if (variant !== 'secondary') playSound('hoverImportant');
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      style={prefersReducedMotion ? undefined : { x: springX, y: springY }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl px-5 py-2.5 text-xs font-semibold transition-shadow disabled:opacity-65 ${baseStyle} ${className}`}
    >
      {/* Animated gradient highlight sweep */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-all duration-700 group-hover:left-[145%]"
      />

      {/* Click Ripples */}
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          initial={{ scale: 0, opacity: 0.45 }}
          animate={{ scale: 4.5, opacity: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          style={{ left: r.x - 16, top: r.y - 16 }}
          className="pointer-events-none absolute h-8 w-8 rounded-full bg-white/50"
        />
      ))}

      <span className="relative z-10 inline-flex items-center gap-2">
        {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
        {children}
      </span>
    </motion.button>
  );
};
