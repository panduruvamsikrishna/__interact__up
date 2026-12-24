import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

interface AnimatedCounterProps {
  value: string;
}

const INTRO_SESSION_KEY = 'interactup_crack_intro_seen';

function isIntroCleared(): boolean {
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1';
  } catch {
    return true;
  }
}

function isSectionIntroActive(): boolean {
  try {
    return document.documentElement.dataset.sectionIntro === '1';
  } catch {
    return false;
  }
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ value }) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReducedMotion = Boolean(useReducedMotion());

  const parsed = useMemo(() => {
    const match = value.match(/^([^\d]*)([\d,.]+)(.*)$/);
    if (!match) return null;
    const prefix = match[1] ?? '';
    const numStr = match[2] ?? '0';
    const suffix = match[3] ?? '';
    const hasComma = numStr.includes(',');
    const target = parseFloat(numStr.replace(/,/g, ''));
    const isFloat = numStr.includes('.');
    if (!Number.isFinite(target)) return null;
    return { prefix, suffix, hasComma, target, isFloat };
  }, [value]);

  const startText =
    !prefersReducedMotion && parsed && !parsed.isFloat && parsed.target >= 1
      ? `${parsed.prefix}1${parsed.suffix}`
      : value;

  const [display, setDisplay] = useState(startText);
  const [introReady, setIntroReady] = useState<boolean>(() => isIntroCleared());
  const [sectionReady, setSectionReady] = useState<boolean>(
    () => !isSectionIntroActive()
  );

  useEffect(() => {
    if (introReady) return;
    const onIntroReady = () => setIntroReady(true);
    window.addEventListener('interactup:intro-ready', onIntroReady);
    if (isIntroCleared()) setIntroReady(true);
    return () => {
      window.removeEventListener('interactup:intro-ready', onIntroReady);
    };
  }, [introReady]);

  useEffect(() => {
    const syncSection = () => setSectionReady(!isSectionIntroActive());
    const onRevealed = () => setSectionReady(true);
    // Re-check one tick after mount in case route transition just activated SectionIntroOverlay
    const tid = window.setTimeout(syncSection, 0);
    window.addEventListener('interactup:section-revealed', onRevealed);
    return () => {
      window.clearTimeout(tid);
      window.removeEventListener('interactup:section-revealed', onRevealed);
    };
  }, [value]);

  useEffect(() => {
    if (prefersReducedMotion || !parsed) {
      setDisplay(value);
      return;
    }

    if (!inView || !introReady || !sectionReady) {
      setDisplay(startText);
      return;
    }

    const { prefix, suffix, hasComma, target, isFloat } = parsed;
    const startVal = !isFloat && target >= 1 ? 1 : 0;
    const duration = 1250;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = startVal + (target - startVal) * eased;

      let formatted: string;
      if (isFloat) {
        formatted = current.toFixed(1);
      } else {
        const rounded = Math.round(current);
        formatted = hasComma ? rounded.toLocaleString() : String(rounded);
      }

      setDisplay(`${prefix}${formatted}${suffix}`);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, introReady, parsed, prefersReducedMotion, sectionReady, startText, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
};
