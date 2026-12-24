import React, { useEffect, useRef, useState } from 'react';

interface StreakArena2DFlameProps {
  className?: string;
}

interface EmberSpec {
  id: number;
  baseX: number;
  startY: number;
  travelY: number;
  swayAmp: number;
  swayFreq: number;
  speed: number;
  phase: number;
  radius: number;
  color: string;
  hoverOnly?: boolean;
}

const EMBERS: EmberSpec[] = [
  { id: 0, baseX: 118, startY: 145, travelY: 112, swayAmp: 10, swayFreq: 2.1, speed: 0.32, phase: 0.05, radius: 3.1, color: '#FFE58A' },
  { id: 1, baseX: 162, startY: 138, travelY: 118, swayAmp: 12, swayFreq: 1.8, speed: 0.28, phase: 0.24, radius: 2.6, color: '#FF852E' },
  { id: 2, baseX: 140, startY: 118, travelY: 104, swayAmp: 9, swayFreq: 2.4, speed: 0.36, phase: 0.42, radius: 2.2, color: '#FFC247' },
  { id: 3, baseX: 105, startY: 156, travelY: 120, swayAmp: 13, swayFreq: 1.6, speed: 0.25, phase: 0.61, radius: 2.8, color: '#FF641F' },
  { id: 4, baseX: 174, startY: 152, travelY: 116, swayAmp: 11, swayFreq: 2.0, speed: 0.3, phase: 0.78, radius: 2.4, color: '#FFE58A' },
  { id: 5, baseX: 132, startY: 128, travelY: 108, swayAmp: 8, swayFreq: 2.6, speed: 0.39, phase: 0.91, radius: 1.9, color: '#FFC247' },
  { id: 6, baseX: 150, startY: 136, travelY: 114, swayAmp: 10, swayFreq: 1.9, speed: 0.34, phase: 0.14, radius: 2.1, color: '#F04426' },
  { id: 7, baseX: 124, startY: 150, travelY: 112, swayAmp: 12, swayFreq: 2.2, speed: 0.29, phase: 0.52, radius: 2.5, color: '#FF852E' },
  // Extra embers that fade in gently on hover
  { id: 8, baseX: 112, startY: 134, travelY: 110, swayAmp: 11, swayFreq: 2.3, speed: 0.37, phase: 0.33, radius: 2.4, color: '#FFE58A', hoverOnly: true },
  { id: 9, baseX: 168, startY: 140, travelY: 114, swayAmp: 10, swayFreq: 2.1, speed: 0.35, phase: 0.68, radius: 2.3, color: '#FFC247', hoverOnly: true },
  { id: 10, baseX: 142, startY: 122, travelY: 106, swayAmp: 9, swayFreq: 2.5, speed: 0.41, phase: 0.85, radius: 2.0, color: '#FF641F', hoverOnly: true },
];

/**
 * Generates an organic, smoothly curved illustrated flame path anchored at the base
 * with independently flickering main tip and side flame tongues.
 */
function buildBackRedFlamePath(t: number): string {
  const tipX = 140 + Math.sin(t * 2.4) * 7 + Math.sin(t * 4.1) * 2.5;
  const tipY = 26 + Math.cos(t * 2.9) * 4;
  const leftTipX = 82 + Math.sin(t * 2.9 + 1.1) * 5;
  const leftTipY = 92 + Math.cos(t * 2.3 + 0.7) * 4;
  const rightTipX = 198 + Math.sin(t * 2.7 + 2.2) * 5;
  const rightTipY = 88 + Math.cos(t * 2.5 + 1.4) * 4;

  return [
    'M 140 226',
    `C 94 226, 68 192, 72 148`,
    `C 74 126, ${leftTipX.toFixed(1)} 108, ${leftTipX.toFixed(1)} ${leftTipY.toFixed(1)}`,
    `C ${(leftTipX + 12).toFixed(1)} ${(leftTipY + 18).toFixed(1)}, 98 118, 104 106`,
    `C 108 74, ${(tipX - 18).toFixed(1)} 52, ${tipX.toFixed(1)} ${tipY.toFixed(1)}`,
    `C ${(tipX + 20).toFixed(1)} 56, 174 78, 176 110`,
    `C 182 118, ${(rightTipX - 10).toFixed(1)} ${(rightTipY + 14).toFixed(1)}, ${rightTipX.toFixed(1)} ${rightTipY.toFixed(1)}`,
    `C ${(rightTipX + 8).toFixed(1)} 114, 208 134, 206 154`,
    'C 202 196, 178 226, 140 226 Z',
  ].join(' ');
}

function buildMainOrangeFlamePath(t: number): string {
  const tipX = 142 + Math.sin(t * 2.7 + 0.6) * 8 + Math.cos(t * 4.6) * 2.5;
  const tipY = 34 + Math.sin(t * 3.2 + 0.4) * 4.5;
  const leftLickX = 94 + Math.sin(t * 3.1 + 1.8) * 4.5;
  const leftLickY = 104 + Math.cos(t * 2.6 + 0.5) * 3.5;
  const rightLickX = 188 + Math.sin(t * 2.8 + 2.7) * 4.5;
  const rightLickY = 108 + Math.cos(t * 2.4 + 1.9) * 3.5;

  return [
    'M 140 222',
    'C 102 222, 80 192, 84 152',
    `C 86 132, ${leftLickX.toFixed(1)} 118, ${leftLickX.toFixed(1)} ${leftLickY.toFixed(1)}`,
    `C ${(leftLickX + 12).toFixed(1)} ${(leftLickY + 16).toFixed(1)}, 108 124, 114 112`,
    `C 116 82, ${(tipX - 16).toFixed(1)} 58, ${tipX.toFixed(1)} ${tipY.toFixed(1)}`,
    `C ${(tipX + 18).toFixed(1)} 64, 168 88, 170 116`,
    `C 174 124, ${(rightLickX - 8).toFixed(1)} ${(rightLickY + 14).toFixed(1)}, ${rightLickX.toFixed(1)} ${rightLickY.toFixed(1)}`,
    'C 198 130, 198 152, 194 166',
    'C 190 198, 170 222, 140 222 Z',
  ].join(' ');
}

function buildMidBrightFlamePath(t: number): string {
  const tipX = 138 + Math.sin(t * 3.1 + 1.4) * 6.5;
  const tipY = 62 + Math.cos(t * 3.5 + 0.9) * 4;
  const sideX = 172 + Math.sin(t * 2.9 + 2.1) * 4;
  const sideY = 128 + Math.cos(t * 2.7 + 1.2) * 3;

  return [
    'M 140 218',
    'C 110 218, 94 192, 98 158',
    `C 102 126, ${(tipX - 16).toFixed(1)} 92, ${tipX.toFixed(1)} ${tipY.toFixed(1)}`,
    `C ${(tipX + 16).toFixed(1)} 96, 158 118, 160 134`,
    `C 164 140, ${(sideX - 4).toFixed(1)} ${(sideY + 10).toFixed(1)}, ${sideX.toFixed(1)} ${sideY.toFixed(1)}`,
    'C 182 148, 182 172, 178 186',
    'C 172 206, 158 218, 140 218 Z',
  ].join(' ');
}

function buildGoldenInnerPath(t: number): string {
  const tipX = 140 + Math.sin(t * 3.4 + 2.2) * 5;
  const tipY = 98 + Math.cos(t * 3.8 + 1.1) * 4;
  const pulse = 1 + Math.sin(t * 2.9) * 0.035;
  const leftW = 30 * pulse;
  const rightW = 30 * pulse;

  return [
    'M 140 214',
    `C ${(140 - leftW).toFixed(1)} 214, ${(140 - leftW - 6).toFixed(1)} 188, ${(140 - leftW + 4).toFixed(1)} 160`,
    `C ${(140 - leftW + 10).toFixed(1)} 136, ${(tipX - 12).toFixed(1)} 116, ${tipX.toFixed(1)} ${tipY.toFixed(1)}`,
    `C ${(tipX + 12).toFixed(1)} 118, ${(140 + rightW - 10).toFixed(1)} 138, ${(140 + rightW - 4).toFixed(1)} 162`,
    `C ${(140 + rightW + 6).toFixed(1)} 188, ${(140 + rightW).toFixed(1)} 214, 140 214 Z`,
  ].join(' ');
}

function buildCoreYellowPath(t: number): string {
  const tipX = 140 + Math.sin(t * 3.9 + 0.3) * 3.5;
  const tipY = 138 + Math.cos(t * 4.2 + 0.8) * 3;
  const pulse = 1 + Math.sin(t * 3.4 + 0.5) * 0.045;
  const w = 18 * pulse;

  return [
    'M 140 208',
    `C ${(140 - w).toFixed(1)} 208, ${(140 - w - 3).toFixed(1)} 188, ${(140 - w + 4).toFixed(1)} 170`,
    `C ${(140 - w + 8).toFixed(1)} 156, ${(tipX - 7).toFixed(1)} 146, ${tipX.toFixed(1)} ${tipY.toFixed(1)}`,
    `C ${(tipX + 7).toFixed(1)} 146, ${(140 + w - 8).toFixed(1)} 156, ${(140 + w - 4).toFixed(1)} 170`,
    `C ${(140 + w + 3).toFixed(1)} 188, ${(140 + w).toFixed(1)} 208, 140 208 Z`,
  ].join(' ');
}

export const StreakArena2DFlame: React.FC<StreakArena2DFlameProps> = ({
  className = 'h-[220px] w-full',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const backPathRef = useRef<SVGPathElement | null>(null);
  const mainPathRef = useRef<SVGPathElement | null>(null);
  const midPathRef = useRef<SVGPathElement | null>(null);
  const innerPathRef = useRef<SVGPathElement | null>(null);
  const corePathRef = useRef<SVGPathElement | null>(null);
  const highlightPathRef = useRef<SVGPathElement | null>(null);
  const glowRef = useRef<SVGEllipseElement | null>(null);

  const backLayerRef = useRef<SVGGElement | null>(null);
  const midLayerRef = useRef<SVGGElement | null>(null);
  const coreLayerRef = useRef<SVGGElement | null>(null);
  const emberRefs = useRef<(SVGCircleElement | null)[]>([]);

  const pointerRef = useRef({ x: 0, y: 0, hovered: false });
  const boostRef = useRef(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const onBoost = () => {
      boostRef.current = 1.0;
    };
    window.addEventListener('interactup:streak-flame-boost', onBoost);
    return () => window.removeEventListener('interactup:streak-flame-boost', onBoost);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let inView = true;
    let disposed = false;
    const startTime = performance.now();
    let smoothPx = 0;
    let smoothPy = 0;
    let smoothHover = 0;

    const loop = () => {
      rafId = 0;
      if (disposed || !inView || document.hidden) return;
      rafId = requestAnimationFrame(loop);
      const t = (performance.now() - startTime) / 1000;
      renderFrame(t);
    };

    const startLoop = () => {
      if (disposed || rafId !== 0 || !inView || document.hidden || prefersReducedMotion) {
        return;
      }
      rafId = requestAnimationFrame(loop);
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
        if (inView && !document.hidden) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const renderFrame = (t: number) => {
      const targetHover = pointerRef.current.hovered ? 1 : 0;
      smoothHover += (targetHover - smoothHover) * 0.1;
      smoothPx += (pointerRef.current.x - smoothPx) * 0.08;
      smoothPy += (pointerRef.current.y - smoothPy) * 0.08;

      boostRef.current *= 0.968;
      const ignition = boostRef.current;

      // Natural ignition flicker & brightness surge without enlarging flame dimensions
      const animT = t * (1 + ignition * 0.45);
      backPathRef.current?.setAttribute('d', buildBackRedFlamePath(animT));
      const mainD = buildMainOrangeFlamePath(animT);
      mainPathRef.current?.setAttribute('d', mainD);
      highlightPathRef.current?.setAttribute('d', mainD);
      midPathRef.current?.setAttribute('d', buildMidBrightFlamePath(animT));
      innerPathRef.current?.setAttribute('d', buildGoldenInnerPath(animT));
      corePathRef.current?.setAttribute('d', buildCoreYellowPath(animT));

      // Subtle brightness & ambient glow breath + natural ignition flare
      const breath = 0.5 + 0.5 * Math.sin(animT * 2.8);
      if (glowRef.current) {
        glowRef.current.setAttribute(
          'opacity',
          Math.min(0.9, 0.32 + breath * 0.1 + smoothHover * 0.14 + ignition * 0.45).toFixed(3)
        );
      }

      if (coreLayerRef.current) {
        coreLayerRef.current.setAttribute(
          'opacity',
          Math.min(1, 0.9 + ignition * 0.1).toFixed(3)
        );
      }

      // Gentle multi-layer 2D parallax on pointer move
      backLayerRef.current?.setAttribute(
        'transform',
        `translate(${(smoothPx * 3).toFixed(2)}, ${(smoothPy * 2).toFixed(2)})`
      );
      midLayerRef.current?.setAttribute(
        'transform',
        `translate(${(smoothPx * 5.5).toFixed(2)}, ${(smoothPy * 3.5).toFixed(2)})`
      );
      coreLayerRef.current?.setAttribute(
        'transform',
        `translate(${(smoothPx * 8).toFixed(2)}, ${(smoothPy * 5).toFixed(2)})`
      );

      // Continuous rising embers (bursts naturally during ignition)
      EMBERS.forEach((em, idx) => {
        const el = emberRefs.current[idx];
        if (!el) return;
        const life = ((animT * em.speed + em.phase) % 1 + 1) % 1;
        const x =
          em.baseX +
          Math.sin(life * Math.PI * em.swayFreq + em.phase * 6) * em.swayAmp +
          smoothPx * 4;
        const y = em.startY - life * em.travelY;
        const fade = Math.sin(life * Math.PI);
        const hoverScale = em.hoverOnly ? Math.max(smoothHover, ignition) : 1;
        const opacity = fade * Math.min(1, 0.88 + smoothHover * 0.12 + ignition * 0.18) * hoverScale;
        const r = em.radius * (0.55 + fade * 0.6);

        el.setAttribute('cx', x.toFixed(2));
        el.setAttribute('cy', y.toFixed(2));
        el.setAttribute('r', r.toFixed(2));
        el.setAttribute('opacity', opacity.toFixed(3));
      });
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (inView) {
        startLoop();
      }
    };

    if (prefersReducedMotion) {
      renderFrame(0.4);
    } else {
      document.addEventListener('visibilitychange', onVisibilityChange);
      loop();
    }

    return () => {
      disposed = true;
      stopLoop();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      observer.disconnect();
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current.x = Math.max(-1, Math.min(1, nx));
    pointerRef.current.y = Math.max(-1, Math.min(1, ny));
    if (!pointerRef.current.hovered) {
      pointerRef.current.hovered = true;
      setHovered(true);
    }
  };

  const handlePointerLeave = () => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
    pointerRef.current.hovered = false;
    setHovered(false);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Live Illustrated Streak Fire"
      className={`relative flex items-center justify-center select-none ${className}`}
    >
      <svg
        viewBox="0 0 280 250"
        className={`h-full w-full max-w-[290px] overflow-visible transition-[filter] duration-300 ${
          hovered ? 'brightness-105' : 'brightness-100'
        }`}
        role="img"
        aria-label="Animated Streak Arena Flame"
      >
        <defs>
          {/* Ambient warm glow behind the flame */}
          <radialGradient id="streakGlowGrad" cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="#FFE58A" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#FF852E" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FF641F" stopOpacity="0" />
          </radialGradient>

          {/* Soft base grounding shadow */}
          <radialGradient id="streakBaseShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C92F25" stopOpacity="0.24" />
            <stop offset="55%" stopColor="#FF641F" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#FF641F" stopOpacity="0" />
          </radialGradient>

          {/* Layer 1: Deep Red to Fiery Red-Orange */}
          <linearGradient id="flameBackRed" x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#C92F25" />
            <stop offset="55%" stopColor="#F04426" />
            <stop offset="100%" stopColor="#FF641F" />
          </linearGradient>

          {/* Layer 2: Main Vibrant Orange */}
          <linearGradient id="flameMainOrange" x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#F04426" />
            <stop offset="42%" stopColor="#FF641F" />
            <stop offset="85%" stopColor="#FF852E" />
            <stop offset="100%" stopColor="#FFC247" />
          </linearGradient>

          {/* Layer 3: Bright Orange & Coral-Gold */}
          <linearGradient id="flameMidBright" x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#FF641F" />
            <stop offset="55%" stopColor="#FF852E" />
            <stop offset="100%" stopColor="#FFC247" />
          </linearGradient>

          {/* Layer 4: Golden Yellow Inner Flame */}
          <linearGradient id="flameInnerGold" x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#FF852E" />
            <stop offset="45%" stopColor="#FFC247" />
            <stop offset="100%" stopColor="#FFE58A" />
          </linearGradient>

          {/* Layer 5: Warm Yellow Core */}
          <linearGradient id="flameCoreYellow" x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#FFC247" />
            <stop offset="100%" stopColor="#FFE58A" />
          </linearGradient>

          {/* Subtle illustrated edge highlight gradient */}
          <linearGradient id="flameEdgeHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE58A" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#FFC247" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#FF641F" stopOpacity="0" />
          </linearGradient>

          {/* Subtle illustrated paper/grain texture */}
          <filter id="flameIllustTexture" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 1  0 0 0 0 0.85  0 0 0 0 0.55  0 0 0 0.08 0"
              in="noise"
              result="warmNoise"
            />
            <feComposite in="warmNoise" in2="SourceGraphic" operator="atop" />
          </filter>
        </defs>

        {/* Soft warm ambient illumination (blends naturally into ivory container) */}
        <ellipse
          ref={glowRef}
          cx="140"
          cy="148"
          rx="92"
          ry="84"
          fill="url(#streakGlowGrad)"
          opacity="0.36"
        />

        {/* Grounding warm hearth shadow */}
        <ellipse cx="140" cy="226" rx="68" ry="12" fill="url(#streakBaseShadow)" />

        {/* Back deep-red & fiery coral flame layer */}
        <g ref={backLayerRef}>
          <path
            ref={backPathRef}
            d={buildBackRedFlamePath(0)}
            fill="url(#flameBackRed)"
          />
        </g>

        {/* Main vibrant orange + bright orange layered flames (no per-frame feTurbulence CPU filter) */}
        <g ref={midLayerRef}>
          <path
            ref={mainPathRef}
            d={buildMainOrangeFlamePath(0)}
            fill="url(#flameMainOrange)"
          />
          <path
            ref={highlightPathRef}
            d={buildMainOrangeFlamePath(0)}
            fill="none"
            stroke="url(#flameEdgeHighlight)"
            strokeWidth="2"
          />
          <path
            ref={midPathRef}
            d={buildMidBrightFlamePath(0)}
            fill="url(#flameMidBright)"
          />
        </g>

        {/* Golden-yellow inner flame & warm yellow breathing core */}
        <g ref={coreLayerRef}>
          <path
            ref={innerPathRef}
            d={buildGoldenInnerPath(0)}
            fill="url(#flameInnerGold)"
          />
          <path
            ref={corePathRef}
            d={buildCoreYellowPath(0)}
            fill="url(#flameCoreYellow)"
          />
        </g>

        {/* Continuously rising glowing embers */}
        <g>
          {EMBERS.map((em, idx) => (
            <circle
              key={em.id}
              ref={(el) => {
                emberRefs.current[idx] = el;
              }}
              cx={em.baseX}
              cy={em.startY}
              r={em.radius}
              fill={em.color}
              opacity={0}
            />
          ))}
        </g>
      </svg>
    </div>
  );
};
