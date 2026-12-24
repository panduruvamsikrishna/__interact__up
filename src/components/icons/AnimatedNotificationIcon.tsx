import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Bell } from 'lucide-react';
import { useInteractionSoundManager } from '../../controllers/SoundController';

interface AnimatedNotificationIconProps {
  count?: string | number;
  active?: boolean;
  size?: number;
  className?: string;
  onClick?: () => void;
}

export const AnimatedNotificationIcon: React.FC<AnimatedNotificationIconProps> = ({
  count,
  active = false,
  size = 16,
  className = '',
  onClick,
}) => {
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { playInteraction } = useInteractionSoundManager();

  return (
    <motion.span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => {
        playInteraction('notification');
        onClick?.();
      }}
      className={`relative inline-flex items-center justify-center ${className}`}
    >
      <motion.span
        style={{ originY: '2px' }}
        animate={
          !prefersReducedMotion && (hovered || active)
            ? { rotate: [0, -14, 12, -8, 4, 0] }
            : { rotate: 0 }
        }
        transition={{ duration: 0.55 }}
        className="inline-flex"
      >
        <Bell style={{ width: size, height: size }} />
      </motion.span>

      {count !== undefined && (
        <motion.span
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 480, damping: 20 }}
          className="absolute -right-1.5 -top-1.5 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-[#6558E8] px-1 text-[9px] font-bold text-white shadow-xs"
        >
          {count}
        </motion.span>
      )}
    </motion.span>
  );
};
