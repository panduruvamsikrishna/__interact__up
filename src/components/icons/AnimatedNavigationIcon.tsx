import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface AnimatedNavigationIconProps {
  id: string;
  hovered?: boolean;
  active?: boolean;
  clicked?: boolean;
  size?: number;
  className?: string;
}

export const AnimatedNavigationIcon: React.FC<AnimatedNavigationIconProps> = ({
  id,
  hovered = false,
  active = false,
  clicked = false,
  size = 18,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const engaged = !prefersReducedMotion && (hovered || active);

  const clickAnim = !prefersReducedMotion && clicked ? { scale: 0.84 } : { scale: 1 };

  switch (id) {
    // 1. Home Lounge: House scales up, roof draws, welcoming glow
    case 'home-lounge':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={
            prefersReducedMotion
              ? undefined
              : clicked
                ? { scale: 0.86 }
                : hovered
                  ? { scale: 1.08, y: -1 }
                  : active
                    ? { scale: 1.04 }
                    : { scale: 1, y: 0 }
          }
          transition={{ type: 'spring', stiffness: 380, damping: 20 }}
          className={className}
        >
          {engaged && (
            <motion.circle
              cx="12"
              cy="13"
              r="7"
              fill="currentColor"
              stroke="none"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.06, 0.16, 0.06] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            />
          )}
          <motion.path
            d="M3 10.5 12 3l9 7.5"
            initial={false}
            animate={
              hovered && !prefersReducedMotion
                ? { pathLength: [0.3, 1], strokeWidth: 2.2 }
                : { pathLength: 1, strokeWidth: 1.9 }
            }
            transition={{ duration: 0.42, ease: 'easeOut' }}
          />
          <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
          <motion.path
            d="M9.5 21v-6a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6"
            animate={engaged ? { scaleY: [1, 1.08, 1] } : { scaleY: 1 }}
            transition={{ duration: 0.6 }}
          />
        </motion.svg>
      );

    // 2. Immersion: Sparkle particles burst outward, star rotates & fades
    case 'immersion':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={clickAnim}
          className={className}
        >
          <motion.path
            d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"
            style={{ originX: '12px', originY: '10px' }}
            animate={
              hovered && !prefersReducedMotion
                ? { rotate: 20, scale: 1.08 }
                : active && !prefersReducedMotion
                  ? { rotate: [0, 8, 0], scale: 1.04 }
                  : { rotate: 0, scale: 1 }
            }
            transition={{ type: 'spring', stiffness: 280, damping: 18 }}
          />
          {/* Bursting outer sparkle dots */}
          <motion.circle
            cx="19"
            cy="5"
            r="1.3"
            fill="currentColor"
            stroke="none"
            animate={
              hovered && !prefersReducedMotion
                ? { x: [0, 2.5], y: [0, -2.5], opacity: [0.3, 1, 0], scale: [0.6, 1.2, 0.5] }
                : { x: 0, y: 0, opacity: 0.75, scale: 1 }
            }
            transition={{ duration: 0.55 }}
          />
          <motion.circle
            cx="5"
            cy="19"
            r="1.2"
            fill="currentColor"
            stroke="none"
            animate={
              hovered && !prefersReducedMotion
                ? { x: [0, -2], y: [0, 2], opacity: [0.3, 1, 0], scale: [0.6, 1.2, 0.5] }
                : { x: 0, y: 0, opacity: 0.75, scale: 1 }
            }
            transition={{ duration: 0.55 }}
          />
        </motion.svg>
      );

    // 3. Speak Booth: Mic pulses, animated audio waves, recording dot when active
    case 'speak-booth':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={clickAnim}
          className={className}
        >
          <motion.rect
            x="9"
            y="3"
            width="6"
            height="10"
            rx="3"
            animate={
              engaged
                ? { scale: [1, 1.08, 1] }
                : { scale: 1 }
            }
            transition={{ duration: 1.1, repeat: engaged ? Infinity : 0 }}
          />
          <path d="M5 10a7 7 0 0 0 14 0" />
          <path d="M12 17v4M8 21h8" />
          {/* Left & Right animated audio waves */}
          <motion.path
            d="M3.2 7.5a5 5 0 0 0 0 5"
            animate={
              engaged
                ? { opacity: [0.25, 1, 0.25], x: [0, -1, 0] }
                : { opacity: 0 }
            }
            transition={{ duration: 0.85, repeat: engaged ? Infinity : 0 }}
          />
          <motion.path
            d="M20.8 7.5a5 5 0 0 1 0 5"
            animate={
              engaged
                ? { opacity: [0.25, 1, 0.25], x: [0, 1, 0] }
                : { opacity: 0 }
            }
            transition={{ duration: 0.85, repeat: engaged ? Infinity : 0 }}
          />
          {/* Small recording indicator when active */}
          {active && (
            <motion.circle
              cx="19.5"
              cy="4.5"
              r="2"
              fill="#25BFC5"
              stroke="none"
              animate={prefersReducedMotion ? undefined : { opacity: [1, 0.35, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />
          )}
        </motion.svg>
      );

    // 4. Event Gallery: Frames slide, subtle 3D flip, image reveal
    case 'event-gallery':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ transformPerspective: 200 }}
          animate={
            prefersReducedMotion
              ? undefined
              : clicked
                ? { scale: 0.86 }
                : hovered
                  ? { rotateY: 12, scale: 1.06 }
                  : { rotateY: 0, scale: 1 }
          }
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className={className}
        >
          <motion.rect
            x="3"
            y="4"
            width="18"
            height="16"
            rx="3"
            animate={hovered && !prefersReducedMotion ? { x: [1.5, 0] } : { x: 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.circle
            cx="8.5"
            cy="9.5"
            r="1.5"
            fill="currentColor"
            stroke="none"
            animate={engaged ? { scale: [0.8, 1.2, 1] } : { scale: 1 }}
            transition={{ duration: 0.35 }}
          />
          <motion.path
            d="m21 15-4.5-4.5a1.5 1.5 0 0 0-2.1 0L6 19"
            animate={engaged ? { pathLength: [0.4, 1] } : { pathLength: 1 }}
            transition={{ duration: 0.4 }}
          />
        </motion.svg>
      );

    // 5. Streak Arena: Flame flicker + floating sparks
    case 'streak-arena':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={clickAnim}
          className={className}
        >
          <motion.path
            d="M12 2.5c1.2 3.2 4.5 5.2 4.5 9.2a4.5 4.5 0 1 1-9 0c0-2.2 1.1-4.1 2.5-5.6.3 1.4 1.3 2.1 2 2.1 0-2.1.4-4 0-5.7Z"
            style={{ originX: '12px', originY: '18px' }}
            animate={
              engaged
                ? { scaleY: [1, 1.06, 0.98, 1.04, 1], rotate: [-1, 1.5, -0.5, 0] }
                : { scaleY: 1, rotate: 0 }
            }
            transition={{ duration: 0.9, repeat: engaged ? Infinity : 0 }}
          />
          {/* Floating sparks */}
          <motion.circle
            cx="8"
            cy="5"
            r="1.1"
            fill="currentColor"
            stroke="none"
            animate={
              engaged
                ? { y: [2, -4], opacity: [0, 1, 0] }
                : { y: 0, opacity: 0 }
            }
            transition={{ duration: 0.85, repeat: engaged ? Infinity : 0 }}
          />
          <motion.circle
            cx="16.5"
            cy="6"
            r="1"
            fill="#25BFC5"
            stroke="none"
            animate={
              engaged
                ? { y: [2, -3.5], opacity: [0, 1, 0] }
                : { y: 0, opacity: 0 }
            }
            transition={{ duration: 0.95, delay: 0.25, repeat: engaged ? Infinity : 0 }}
          />
        </motion.svg>
      );

    // 6. Circle Matches: Orbiting nodes + animating connection lines + pulse
    case 'circle-matches':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={clickAnim}
          className={className}
        >
          <motion.path
            d="M7.5 14.5 12 7.5l4.5 7Z"
            animate={
              engaged
                ? { pathLength: [0.3, 1], opacity: [0.4, 1] }
                : { pathLength: 1, opacity: 0.85 }
            }
            transition={{ duration: 0.45 }}
          />
          <motion.g
            style={{ originX: '12px', originY: '12px' }}
            animate={
              hovered && !prefersReducedMotion
                ? { rotate: 36 }
                : active && !prefersReducedMotion
                  ? { rotate: 360 }
                  : { rotate: 0 }
            }
            transition={
              active
                ? { duration: 8, repeat: Infinity, ease: 'linear' }
                : { type: 'spring', stiffness: 220, damping: 18 }
            }
          >
            <circle cx="12" cy="6" r="2.2" fill="currentColor" stroke="none" />
            <circle cx="6.5" cy="16.5" r="2.2" fill="currentColor" stroke="none" />
            <circle cx="17.5" cy="16.5" r="2.2" fill="#25BFC5" stroke="none" />
          </motion.g>
        </motion.svg>
      );

    // 7. Announcements: Megaphone gentle shake + notification wave
    case 'announcements':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ originX: '7px', originY: '14px' }}
          animate={
            prefersReducedMotion
              ? undefined
              : clicked
                ? { scale: 0.86 }
                : hovered
                  ? { rotate: [0, -5, 4, -2, 0] }
                  : { rotate: 0 }
          }
          transition={{ duration: 0.48 }}
          className={className}
        >
          <path d="m3 11 14-5v12L3 13v-2Z" />
          <path d="M7 14.5 8.5 20h2.5l-1.2-5" />
          <motion.path
            d="M20 8.5a4 4 0 0 1 0 7"
            animate={engaged ? { opacity: [0.3, 1, 0.3], x: [0, 1.5, 0] } : { opacity: 0.7 }}
            transition={{ duration: 0.8, repeat: engaged ? Infinity : 0 }}
          />
        </motion.svg>
      );

    // 8. National Core Committee: Shield protective glow + border highlight
    case 'national-core-committee':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={
            prefersReducedMotion
              ? undefined
              : clicked
                ? { scale: 0.88 }
                : hovered
                  ? { scale: 1.1 }
                  : { scale: 1 }
          }
          transition={{ type: 'spring', stiffness: 360, damping: 20 }}
          className={className}
        >
          {engaged && (
            <motion.path
              d="M12 3 4.5 6.2v5.3c0 4.9 3.2 8.7 7.5 10 4.3-1.3 7.5-5.1 7.5-10V6.2L12 3Z"
              fill="currentColor"
              stroke="none"
              animate={{ opacity: [0.06, 0.16, 0.06] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
          )}
          <motion.path
            d="M12 3 4.5 6.2v5.3c0 4.9 3.2 8.7 7.5 10 4.3-1.3 7.5-5.1 7.5-10V6.2L12 3Z"
            animate={
              hovered && !prefersReducedMotion
                ? { pathLength: [0.25, 1] }
                : { pathLength: 1 }
            }
            transition={{ duration: 0.55 }}
          />
          <motion.path
            d="m9.2 12.2 2 2 3.8-4"
            animate={engaged ? { scale: [0.9, 1.12, 1] } : { scale: 1 }}
            transition={{ duration: 0.35 }}
          />
        </motion.svg>
      );

    // 9. Startup Launch: Rocket moves upward + animated exhaust particles
    case 'startup-launch':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={clickAnim}
          className={className}
        >
          <motion.g
            animate={
              hovered && !prefersReducedMotion
                ? { x: 1.5, y: -1.5, scale: 1.08 }
                : active && !prefersReducedMotion
                  ? { y: [0, -1.2, 0] }
                  : { x: 0, y: 0, scale: 1 }
            }
            transition={
              active && !hovered
                ? { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }
                : { type: 'spring', stiffness: 320, damping: 18 }
            }
          >
            <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z" />
            <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" />
            <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
            <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
          </motion.g>
          {/* Exhaust particle */}
          <motion.circle
            cx="4"
            cy="20"
            r="1.3"
            fill="#25BFC5"
            stroke="none"
            animate={
              engaged
                ? { x: [0, -2.5], y: [0, 2.5], opacity: [0.9, 0], scale: [1, 0.4] }
                : { opacity: 0 }
            }
            transition={{ duration: 0.65, repeat: engaged ? Infinity : 0 }}
          />
        </motion.svg>
      );

    // 10. Mind Nutrients: Brain gentle pulse + neural connection lines
    case 'mind-nutrients':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={
            prefersReducedMotion
              ? undefined
              : clicked
                ? { scale: 0.86 }
                : engaged
                  ? { scale: [1, 1.09, 1] }
                  : { scale: 1 }
          }
          transition={{ duration: 1.4, repeat: engaged ? Infinity : 0 }}
          className={className}
        >
          <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
          <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
          {/* Neural connection line */}
          <motion.path
            d="M9 10.5h6M12 7v8"
            animate={
              engaged
                ? { pathLength: [0.2, 1], opacity: [0.4, 1, 0.4] }
                : { pathLength: 1, opacity: 0.7 }
            }
            transition={{ duration: 1.1, repeat: engaged ? Infinity : 0 }}
          />
        </motion.svg>
      );

    // 11. Impact & Brand: Star rotates smoothly + soft expanding ripple
    case 'impact-brand':
    default:
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={clickAnim}
          className={className}
        >
          {engaged && (
            <motion.circle
              cx="12"
              cy="12"
              r="7"
              stroke="#25BFC5"
              strokeWidth="1.4"
              animate={{ scale: [0.7, 1.45], opacity: [0.7, 0] }}
              transition={{ duration: 1.1, repeat: Infinity }}
            />
          )}
          <motion.path
            d="m12 3 2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.3l-4.8 2.6.9-5.4-3.9-3.8 5.4-.8L12 3Z"
            style={{ originX: '12px', originY: '11px' }}
            animate={
              hovered && !prefersReducedMotion
                ? { rotate: 28, scale: 1.08 }
                : active && !prefersReducedMotion
                  ? { rotate: [0, 10, 0] }
                  : { rotate: 0, scale: 1 }
            }
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          />
        </motion.svg>
      );
  }
};
