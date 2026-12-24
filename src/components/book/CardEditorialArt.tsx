import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const CardEyesMotif: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 36 28"
      className="h-6 w-8 shrink-0 text-[#171815]"
      fill="none"
      aria-hidden="true"
    >
      <ellipse cx="10" cy="10" rx="5.5" ry="6.5" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.6" />
      <motion.circle
        cx="11.5"
        cy="10"
        r="2.2"
        fill="currentColor"
        animate={prefersReducedMotion ? undefined : { cx: [11.5, 9.2, 11.5] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <ellipse cx="23.5" cy="10" rx="5.5" ry="6.5" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.6" />
      <motion.circle
        cx="25"
        cy="10"
        r="2.2"
        fill="currentColor"
        animate={prefersReducedMotion ? undefined : { cx: [25, 22.7, 25] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <path
        d="M14 20.5 Q17 23.5 20 20.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </motion.svg>
  );
};

type Accent = 'primary' | 'secondary' | 'blue';

const TINT: Record<Accent, string> = {
  primary: '#D2BCFF',
  secondary: '#9CE5C4',
  blue: '#F8CD6B',
};

type ThemeKind =
  | 'motion3d'
  | 'ai'
  | 'prototype'
  | 'audio'
  | 'summit'
  | 'streak'
  | 'circle'
  | 'dispatch'
  | 'editorial';

function resolveTheme(title: string, variant: Accent): ThemeKind {
  const t = title.toLowerCase();
  if (/motion|3d|design|storyteller|brand|ui|zine/.test(t)) return 'motion3d';
  if (/ai|copilot|agent|mind|nutrient|model|system/.test(t)) return 'ai';
  if (/prototype|midnight|hackathon|ideathon|startup|launch|mvp|pitch/.test(t)) return 'prototype';
  if (/speak|booth|voice|mic|fireside|debate|audio/.test(t)) return 'audio';
  if (/conclave|committee|governance|council|summit|chapter/.test(t)) return 'summit';
  if (/streak|ship|duel|habit|arena|momentum/.test(t)) return 'streak';
  if (/circle|match|peer|connect/.test(t)) return 'circle';
  if (/round|grant|bulletin|announcement|fellowship|dispatch|deadline/.test(t)) return 'dispatch';
  if (variant === 'primary') return 'editorial';
  if (variant === 'secondary') return 'ai';
  return 'prototype';
}

export const CardEditorialIllustration: React.FC<{
  title?: string;
  variant: Accent;
}> = ({ title = '', variant }) => {
  const kind = resolveTheme(title, variant);
  const fillTint = TINT[variant];

  switch (kind) {
    case 'motion3d':
      // Isometric 3D cube + Bezier pen nib
      return (
        <svg viewBox="0 0 110 92" className="h-20 w-24 text-[#171815]" fill="none" aria-hidden="true">
          <path d="M55 14L82 29V59L55 74L28 59V29L55 14Z" fill="#FAF8F4" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M55 14L82 29L55 44L28 29L55 14Z" fill={fillTint} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M55 44V74" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="28" cy="29" r="3" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="82" cy="29" r="3" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="55" cy="14" r="3" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.6" />
          <path d="M20 68Q38 82 55 74Q74 82 90 66" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" strokeLinecap="round" />
        </svg>
      );

    case 'ai':
      // Neural AI core + orbital nodes
      return (
        <svg viewBox="0 0 110 92" className="h-20 w-24 text-[#171815]" fill="none" aria-hidden="true">
          <circle cx="55" cy="46" r="28" stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 4" />
          <line x1="55" y1="18" x2="55" y2="32" stroke="currentColor" strokeWidth="1.7" />
          <line x1="30" y1="60" x2="43" y2="52" stroke="currentColor" strokeWidth="1.7" />
          <line x1="80" y1="60" x2="67" y2="52" stroke="currentColor" strokeWidth="1.7" />
          <polygon points="55,28 69,46 55,64 41,46" fill={fillTint} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="55" cy="46" r="5" fill="#FAF8F4" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="55" cy="16" r="4.5" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="28" cy="62" r="4.5" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="82" cy="62" r="4.5" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );

    case 'prototype':
      // Rocket + blueprint grid
      return (
        <svg viewBox="0 0 110 92" className="h-20 w-24 text-[#171815]" fill="none" aria-hidden="true">
          <rect x="20" y="20" width="70" height="54" rx="10" fill="#FAF8F4" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 3" />
          <path d="M55 15C65 26 67 39 64 55H46C43 39 45 26 55 15Z" fill={fillTint} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M45 44L35 55H46M65 44L75 55H64" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="55" cy="34" r="5" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.7" />
          <path d="M50 55L55 67L60 55" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );

    case 'audio':
      // Studio condenser mic + soundwaves
      return (
        <svg viewBox="0 0 110 92" className="h-20 w-24 text-[#171815]" fill="none" aria-hidden="true">
          <rect x="44" y="16" width="22" height="36" rx="11" fill={fillTint} stroke="currentColor" strokeWidth="1.8" />
          <path d="M49 26H61M49 33H61M49 40H61" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M36 38C36 49 44.5 58 55 58C65.5 58 74 49 74 38" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M55 58V73M43 73H67" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M25 28C21 34 21 44 25 50M85 28C89 34 89 44 85 50" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'summit':
      // Architectural podium & crest
      return (
        <svg viewBox="0 0 110 92" className="h-20 w-24 text-[#171815]" fill="none" aria-hidden="true">
          <path d="M24 38L55 18L86 38H24Z" fill={fillTint} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <rect x="30" y="38" width="10" height="28" fill="#FAF8F4" stroke="currentColor" strokeWidth="1.7" />
          <rect x="50" y="38" width="10" height="28" fill="#FAF8F4" stroke="currentColor" strokeWidth="1.7" />
          <rect x="70" y="38" width="10" height="28" fill="#FAF8F4" stroke="currentColor" strokeWidth="1.7" />
          <rect x="20" y="66" width="70" height="9" rx="3" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="55" cy="29" r="3.5" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'streak':
      // Ascending momentum bars + flame spark
      return (
        <svg viewBox="0 0 110 92" className="h-20 w-24 text-[#171815]" fill="none" aria-hidden="true">
          <rect x="24" y="54" width="14" height="20" rx="4" fill="#FAF8F4" stroke="currentColor" strokeWidth="1.8" />
          <rect x="46" y="42" width="14" height="32" rx="4" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.8" />
          <rect x="68" y="28" width="14" height="46" rx="4" fill={fillTint} stroke="currentColor" strokeWidth="1.8" />
          <path d="M75 10C75 10 82 16 82 21C82 24.8 78.8 27.5 75 27.5C71.2 27.5 68 24.8 68 21C68 16 75 10 75 10Z" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.6" />
          <path d="M22 44L48 28L66 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="3 3" />
        </svg>
      );

    case 'circle':
      // Interlocking peer circles
      return (
        <svg viewBox="0 0 110 92" className="h-20 w-24 text-[#171815]" fill="none" aria-hidden="true">
          <circle cx="43" cy="46" r="20" fill={fillTint} fillOpacity="0.85" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="67" cy="46" r="20" fill="#FAF8F4" fillOpacity="0.82" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="55" cy="46" r="5" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="55" cy="18" r="4" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="55" cy="74" r="4" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );

    case 'dispatch':
      // Megaphone / editorial dispatch
      return (
        <svg viewBox="0 0 110 92" className="h-20 w-24 text-[#171815]" fill="none" aria-hidden="true">
          <path d="M26 40H42L72 22V66L42 48H26V40Z" fill={fillTint} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M34 48L39 68H48L44 48" fill="#FAF8F4" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M80 34L88 30M82 44H92M80 54L88 58" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'editorial':
    default:
      // Stacked books + glowing lightbulb
      return (
        <svg viewBox="0 0 110 92" className="h-20 w-24 text-[#171815]" fill="none" aria-hidden="true">
          <path d="M55 8V14M38 14L42 18M72 14L68 18M32 28H37M73 28H78" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M46 31C46 25.5 50 21 55 21C60 21 64 25.5 64 31C64 34.5 61.5 37 60 39.5H50C48.5 37 46 34.5 46 31Z" fill="#FAF8F4" stroke="currentColor" strokeWidth="1.8" />
          <path d="M51 43H59M52.5 46.5H57.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="26" y="51" width="58" height="12" rx="3" fill={fillTint} stroke="currentColor" strokeWidth="1.8" />
          <path d="M34 57H76" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="22" y="65" width="66" height="14" rx="3.5" fill="#FAF8F4" stroke="currentColor" strokeWidth="1.8" />
          <path d="M32 72H78" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
  }
};
