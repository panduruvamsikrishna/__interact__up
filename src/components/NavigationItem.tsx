import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import type { NavDestination } from '../config/navigation';
import { useIconSoundManager } from '../controllers/SoundController';
import { AnimatedNavigationIcon } from './icons/AnimatedNavigationIcon';
import { NavigationTooltip } from './NavigationTooltip';

interface NavigationItemProps {
  item: NavDestination;
  collapsed: boolean;
  isActive: boolean;
  onSelect?: () => void;
  dockScale?: number;
  onDockHover?: () => void;
  onDockLeave?: () => void;
}

export const ICON_COLOR_THEMES: Record<
  string,
  { bg: string; fg: string; activeBg: string }
> = {
  'home-lounge': {
    bg: 'bg-[#F1ECFF]',
    fg: 'text-[#8968E8]',
    activeBg: 'bg-[#8968E8] text-white',
  },
  immersion: {
    bg: 'bg-[#EAE2FF]',
    fg: 'text-[#7652DF]',
    activeBg: 'bg-[#8968E8] text-white',
  },
  'speak-booth': {
    bg: 'bg-[#FFF0F3]',
    fg: 'text-[#E86D75]',
    activeBg: 'bg-[#FF9B9F] text-white',
  },
  'event-gallery': {
    bg: 'bg-[#EEF5FF]',
    fg: 'text-[#558CE0]',
    activeBg: 'bg-[#78B7FF] text-white',
  },
  'streak-arena': {
    bg: 'bg-[#FFF1E8]',
    fg: 'text-[#DE8252]',
    activeBg: 'bg-[#FF9B9F] text-white',
  },
  'circle-matches': {
    bg: 'bg-[#EDFAF5]',
    fg: 'text-[#379C7F]',
    activeBg: 'bg-[#379C7F] text-white',
  },
  announcements: {
    bg: 'bg-[#FFF0F3]',
    fg: 'text-[#D96D94]',
    activeBg: 'bg-[#F09CB9] text-white',
  },
  'national-core-committee': {
    bg: 'bg-[#EAE2FF]',
    fg: 'text-[#302747]',
    activeBg: 'bg-[#302747] text-white',
  },
  'startup-launch': {
    bg: 'bg-[#FFF1E8]',
    fg: 'text-[#8968E8]',
    activeBg: 'bg-gradient-to-br from-[#8968E8] to-[#FF9B9F] text-white',
  },
  'mind-nutrients': {
    bg: 'bg-[#F1ECFF]',
    fg: 'text-[#379C7F]',
    activeBg: 'bg-[#379C7F] text-white',
  },
  'impact-brand': {
    bg: 'bg-[#FFF0F3]',
    fg: 'text-[#8968E8]',
    activeBg: 'bg-gradient-to-br from-[#8968E8] to-[#F09CB9] text-white',
  },
};

export const NavigationItem: React.FC<NavigationItemProps> = ({
  item,
  collapsed,
  isActive,
  onSelect,
  dockScale = 1,
  onDockHover,
  onDockLeave,
}) => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const { playIconSound } = useIconSoundManager();

  const handleClick = () => {
    setClicked(true);
    playIconSound(item.id);
    window.setTimeout(() => setClicked(false), 220);
    onSelect?.();
  };

  return (
    <div
      className="relative"
      style={{ zIndex: hovered ? 20 : 1 }}
      onMouseEnter={() => {
        setHovered(true);
        onDockHover?.();
      }}
      onMouseLeave={() => {
        setHovered(false);
        onDockLeave?.();
      }}
    >
      <NavLink
        to={item.path}
        data-cursor="nav"
        onClick={handleClick}
        aria-label={item.label}
        aria-current={isActive ? 'page' : undefined}
        className={`group relative flex items-center overflow-hidden transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E56CF]/35 ${
          collapsed
            ? 'mx-auto h-11 w-11 justify-center rounded-full'
            : 'min-h-[42px] gap-3 rounded-full px-2.5 py-1.5'
        }`}
      >
        {/* Sliding Elevated White Pill (Sidebar V11 active highlight) */}
        {isActive && (
          <motion.span
            layoutId="activeNavIndicator"
            transition={{
              type: 'spring',
              stiffness: 380,
              damping: 32,
              mass: 0.85,
            }}
            className="absolute inset-0 rounded-full border border-white bg-white shadow-[0_6px_18px_rgba(29,29,31,0.09),0_1px_3px_rgba(29,29,31,0.05)]"
          />
        )}

        {/* Translucent Hover Glass Capsule for Inactive Items */}
        {!isActive && (
          <span className="absolute inset-0 rounded-full border border-transparent bg-transparent transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-white/80 group-hover:bg-white/60 group-hover:shadow-[0_2px_8px_rgba(29,29,31,0.04)]" />
        )}

        {/* Icon Container (macOS-style dock magnification via GPU CSS transform) */}
        <span
          style={{
            transform: prefersReducedMotion
              ? 'scale(1)'
              : clicked
              ? 'scale(0.9)'
              : collapsed
              ? `scale(${dockScale})`
              : hovered && !isActive
              ? 'scale(1.08)'
              : `scale(${dockScale})`,
            transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full will-change-transform transition-colors duration-200 ${
            isActive
              ? 'bg-[#1D1D1F] text-white shadow-[0_2px_8px_rgba(29,29,31,0.18)]'
              : 'bg-white/55 text-[#1D1D1F]/70 group-hover:bg-white group-hover:text-[#1D1D1F]'
          }`}
        >
          <AnimatedNavigationIcon
            id={item.id}
            hovered={hovered}
            active={isActive}
            clicked={clicked}
            size={16}
          />
        </span>

        {/* Label & Badge */}
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex min-w-0 flex-1 items-center justify-between gap-2 pr-1"
          >
            <span
              className={`truncate text-[13px] transition-colors duration-200 ${
                isActive
                  ? 'font-semibold text-[#1D1D1F]'
                  : 'font-medium text-[#6E6E73] group-hover:text-[#1D1D1F]'
              }`}
            >
              {item.label}
            </span>

            {item.badge && (
              <motion.span
                initial={{ scale: 0.7, opacity: 0 }}
                animate={
                  item.badge === 'Live'
                    ? { scale: [1, 1.08, 1], opacity: 1 }
                    : { scale: 1, opacity: 1 }
                }
                transition={
                  item.badge === 'Live'
                    ? { duration: 2.2, repeat: Infinity }
                    : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
                }
                className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                  isActive
                    ? 'bg-[#1D1D1F] text-white'
                    : 'bg-[#E3ECE0] text-[#1D1D1F]'
                }`}
              >
                {item.badge}
              </motion.span>
            )}
          </motion.div>
        )}
      </NavLink>

      {collapsed && (
        <NavigationTooltip
          visible={hovered}
          label={item.label}
          tagline={item.tagline}
        />
      )}
    </div>
  );
};
