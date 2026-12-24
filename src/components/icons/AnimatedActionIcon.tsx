import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  LogIn,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  useInteractionSoundManager,
  type SoundEffectType,
} from '../../controllers/SoundController';

export type ActionIconKind =
  | 'arrow'
  | 'copy'
  | 'check'
  | 'login'
  | 'sparkles'
  | 'trophy'
  | 'collapse'
  | 'expand';

interface AnimatedActionIconProps {
  kind: ActionIconKind;
  size?: number;
  className?: string;
  sound?: SoundEffectType;
}

export const AnimatedActionIcon: React.FC<AnimatedActionIconProps> = ({
  kind,
  size = 16,
  className = '',
  sound,
}) => {
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { playInteraction } = useInteractionSoundManager();

  const iconEl = (() => {
    switch (kind) {
      case 'arrow':
        return <ArrowRight style={{ width: size, height: size }} />;
      case 'copy':
        return <Copy style={{ width: size, height: size }} />;
      case 'check':
        return <Check style={{ width: size, height: size }} />;
      case 'login':
        return <LogIn style={{ width: size, height: size }} />;
      case 'sparkles':
        return <Sparkles style={{ width: size, height: size }} />;
      case 'trophy':
        return <Trophy style={{ width: size, height: size }} />;
      case 'collapse':
        return <PanelLeftClose style={{ width: size, height: size }} />;
      case 'expand':
        return <PanelLeftOpen style={{ width: size, height: size }} />;
    }
  })();

  const hoverAnim = (() => {
    if (prefersReducedMotion) return undefined;
    switch (kind) {
      case 'arrow':
        return { x: 3 };
      case 'copy':
        return { scale: 1.15, rotate: -6 };
      case 'check':
        return { scale: 1.18 };
      case 'login':
        return { x: 2, scale: 1.1 };
      case 'sparkles':
        return { rotate: 24, scale: 1.16 };
      case 'trophy':
        return { y: -2, rotate: -8, scale: 1.12 };
      case 'collapse':
        return { x: -2, scale: 1.08 };
      case 'expand':
        return { x: 2, scale: 1.08 };
    }
  })();

  return (
    <motion.span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => {
        if (sound) playInteraction(sound);
      }}
      animate={hovered ? hoverAnim : { x: 0, y: 0, rotate: 0, scale: 1 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.86 }}
      transition={{ type: 'spring', stiffness: 420, damping: 20 }}
      className={`inline-flex items-center justify-center ${className}`}
    >
      {iconEl}
    </motion.span>
  );
};
