import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { createStudioMaterials } from './SceneMaterials';
import { setupStudioLighting } from './SceneLighting';
import { buildSectionComposition } from './SectionCompositions';

interface InteractiveSceneProps {
  variant: string;
  className?: string;
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export const InteractiveScene: React.FC<InteractiveSceneProps> = ({
  variant,
  className = 'h-56 w-full',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, ndcX: 0, ndcY: 0, hovered: false, dirty: false });
  const prefersReducedMotion = useReducedMotion();
  const [fallback, setFallback] = useState(false);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || prefersReducedMotion) return;

    let renderer: import('three').WebGLRenderer | null = null;
    let frameId = 0;
    let disposed = false;
    let inView = true;
    let cleanupResize: (() => void) | null = null;
    let observer: IntersectionObserver | null = null;
    let disposeScene: (() => void) | null = null;

    const init = async () => {
      try {
        const THREE = await import('three');
        if (disposed || !container) return;

        const isMobile = window.innerWidth < 768;
        const width = container.clientWidth || 340;
        const height = container.clientHeight || 220;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
        camera.position.set(0, 0, 5.2);

        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: 'low-power',
        });
        renderer.setPixelRatio(
          Math.min(window.devicePixelRatio || 1, 1.25)
        );
        renderer.setSize(width, height);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;
        renderer.outputColorSpace = THREE.SRGBColorSpace;

        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        setupStudioLighting(scene);
        const mats = createStudioMaterials();
        const comp = buildSectionComposition(variant, mats, isMobile);
        scene.add(comp.root);

        const raycaster = new THREE.Raycaster();
        const pointerVec = new THREE.Vector2();
        const clock = new THREE.Clock();
        const introStart = performance.now();
        const INTRO_MS = 950;
        let lastLabel: string | null = null;

        let scrollProgress = 0.5;
        const updateScrollProgress = () => {
          if (!container || !inView) return;
          const rect = container.getBoundingClientRect();
          const vh = window.innerHeight || 900;
          scrollProgress = Math.max(
            0,
            Math.min(1, 1 - (rect.top + rect.height * 0.5) / (vh + rect.height))
          );
        };
        updateScrollProgress();

        const startLoop = () => {
          if (disposed || frameId !== 0 || !inView || document.hidden) return;
          frameId = requestAnimationFrame(renderFrame);
        };

        const stopLoop = () => {
          if (frameId !== 0) {
            cancelAnimationFrame(frameId);
            frameId = 0;
          }
        };

        let lastRender = 0;
        const renderFrame = (now = performance.now()) => {
          frameId = 0;
          if (disposed || !inView || document.hidden) return;
          frameId = requestAnimationFrame(renderFrame);
          if (now - lastRender < 27) return;
          lastRender = now;

          const t = clock.getElapsedTime();
          const introProgress = Math.min(1, (performance.now() - introStart) / INTRO_MS);
          const introScale = 0.78 + 0.22 * easeOutCubic(introProgress);

          // Raycast hover detection only when pointer actually moved (avoids per-frame overhead)
          let activeLabel: string | null = lastLabel;
          if (
            !isMobile &&
            pointerRef.current.dirty &&
            comp.interactiveTargets.length > 0
          ) {
            pointerRef.current.dirty = false;
            if (!pointerRef.current.hovered) {
              activeLabel = null;
            } else {
              pointerVec.set(pointerRef.current.ndcX, pointerRef.current.ndcY);
              raycaster.setFromCamera(pointerVec, camera);
              const targetObjs = comp.interactiveTargets.map((it) => it.object);
              const hits = raycaster.intersectObjects(targetObjs, true);
              activeLabel = null;
              if (hits.length > 0) {
                const hitObj = hits[0].object;
                const matched = comp.interactiveTargets.find(
                  (it) => it.object === hitObj || it.object.children.includes(hitObj)
                );
                if (matched) activeLabel = matched.label;
              }
            }
          }

          if (activeLabel !== lastLabel) {
            lastLabel = activeLabel;
            setHoveredLabel(activeLabel);
          }

          // Smooth pointer + scroll interpolation on root
          const targetRotY =
            pointerRef.current.x * 0.42 + t * 0.22 + (scrollProgress - 0.5) * 0.45;
          const targetRotX =
            pointerRef.current.y * 0.26 + Math.sin(t * 0.55) * 0.08;
          const hoverBoost = pointerRef.current.hovered ? 1.04 : 1.0;

          comp.root.rotation.y += (targetRotY - comp.root.rotation.y) * 0.06;
          comp.root.rotation.x += (targetRotX - comp.root.rotation.x) * 0.06;
          comp.root.position.y = Math.sin(t * 1.05) * 0.07;
          comp.root.scale.setScalar(
            comp.root.scale.x + (introScale * hoverBoost - comp.root.scale.x) * 0.1
          );

          // Subtle scroll-linked camera depth
          const targetCamZ = 5.35 - scrollProgress * 0.42;
          camera.position.z += (targetCamZ - camera.position.z) * 0.06;

          // Independent orbiter motion
          comp.orbiters.forEach((o) => {
            const a = t * o.speed + o.phase;
            o.object.position.set(
              Math.cos(a) * o.radius,
              Math.sin(a * 1.3) * o.yAmp,
              Math.sin(a) * o.radius
            );
          });

          // Interactive target hover response (scale + bring slightly forward)
          comp.interactiveTargets.forEach((target) => {
            const isHovered = activeLabel === target.label;
            const desiredScale = target.baseScale * (isHovered ? 1.14 : 1.0);
            const desiredZ = target.basePosition.z + (isHovered ? 0.2 : 0);
            target.object.scale.setScalar(
              target.object.scale.x + (desiredScale - target.object.scale.x) * 0.12
            );
            target.object.position.z +=
              (desiredZ - target.object.position.z) * 0.12;
          });

          comp.updateCustom?.(t, scrollProgress, activeLabel);

          renderer?.render(scene, camera);
        };

        renderFrame();

        observer = new IntersectionObserver(
          (entries) => {
            inView = entries[0]?.isIntersecting ?? true;
            if (inView && !document.hidden) {
              updateScrollProgress();
              startLoop();
            } else {
              stopLoop();
            }
          },
          { threshold: 0.05 }
        );
        observer.observe(container);

        const onVisibilityChange = () => {
          if (document.hidden) {
            stopLoop();
          } else if (inView) {
            startLoop();
          }
        };
        document.addEventListener('visibilitychange', onVisibilityChange);
        window.addEventListener('scroll', updateScrollProgress, {
          passive: true,
          capture: true,
        });

        const onResize = () => {
          if (!container || !renderer) return;
          const w = container.clientWidth || 340;
          const h = container.clientHeight || 220;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
          updateScrollProgress();
        };

        window.addEventListener('resize', onResize);
        cleanupResize = () => {
          stopLoop();
          document.removeEventListener('visibilitychange', onVisibilityChange);
          window.removeEventListener('scroll', updateScrollProgress, { capture: true });
          window.removeEventListener('resize', onResize);
        };
        disposeScene = () => {
          comp.geometries.forEach((g) => g.dispose());
          mats.dispose();
        };
      } catch {
        setFallback(true);
      }
    };

    const introActive = document.documentElement.dataset.sectionIntro === '1';
    const startTimer = introActive ? window.setTimeout(init, 900) : 0;
    if (!introActive) {
      init();
    }

    return () => {
      disposed = true;
      if (startTimer) window.clearTimeout(startTimer);
      cancelAnimationFrame(frameId);
      observer?.disconnect();
      cleanupResize?.();
      disposeScene?.();
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, [variant, prefersReducedMotion]);

  if (prefersReducedMotion || fallback) {
    return (
      <div
        className={`flex items-center justify-center rounded-2xl border border-[rgba(23,24,21,0.10)] bg-[#F2EFE8]/70 ${className}`}
      >
        <div className="flex items-center gap-3">
          <span className="h-10 w-10 rounded-full bg-[#E9E0FF] ring-1 ring-[#7957E8]/30" />
          <span className="h-14 w-14 rounded-2xl bg-[#F4D5C2] ring-1 ring-[#171815]/10" />
          <span className="h-8 w-8 rounded-full bg-[#D5F078] ring-1 ring-[#171815]/10" />
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <div
        ref={containerRef}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
          pointerRef.current.x = nx;
          pointerRef.current.y = -ny;
          pointerRef.current.ndcX = nx;
          pointerRef.current.ndcY = ny;
          pointerRef.current.hovered = true;
          pointerRef.current.dirty = true;
        }}
        onPointerLeave={() => {
          pointerRef.current.x = 0;
          pointerRef.current.y = 0;
          pointerRef.current.hovered = false;
          pointerRef.current.dirty = true;
          setHoveredLabel(null);
        }}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        aria-label={`Interactive 3D composition for ${variant}`}
      />
      {hoveredLabel && (
        <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-[rgba(23,24,21,0.12)] bg-[#FAF8F4]/95 px-3 py-1 text-[11px] font-medium text-[#171815] shadow-xs backdrop-blur-sm">
          {hoveredLabel}
        </div>
      )}
    </div>
  );
};
