import React from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

interface ScrollProgressBarProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

export const ScrollProgressBar: React.FC<ScrollProgressBarProps> = ({
  containerRef,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    container: containerRef,
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[2.5px] bg-transparent md:left-auto"
    >
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="h-full w-full bg-gradient-to-r from-[#7957E8] via-[#B49AF5] to-[#D5F078]"
      />
    </div>
  );
};
