import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useSound } from '../controllers/SoundController';

interface HeroOrbitalSceneProps {
  accentHex?: string;
}

export const HeroOrbitalScene: React.FC<HeroOrbitalSceneProps> = ({
  accentHex = '#8968E8',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pulseBoostRef = useRef<number>(0);
  const dragVelocityRef = useRef({ vx: 0, vy: 0 });
  const isDraggingRef = useRef(false);
  const lastDragPosRef = useRef({ x: 0, y: 0 });
  const dragDistanceRef = useRef(0);

  const [webglFailed, setWebglFailed] = useState(false);
  const [pulsed, setPulsed] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { playSound } = useSound();

  useEffect(() => {
    const container = containerRef.current;
    if (!container || prefersReducedMotion) return;

    let renderer: import('three').WebGLRenderer | null = null;
    let frameId = 0;
    let isDisposed = false;
    let isVisible = true;
    let cleanupFns: (() => void) | null = null;

    const init = async () => {
      try {
        const THREE = await import('three');
        if (isDisposed || !container) return;

        const width = container.clientWidth || 280;
        const height = container.clientHeight || 250;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
        camera.position.z = 5.4;

        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: 'low-power',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
        renderer.setSize(width, height);
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        const rootGroup = new THREE.Group();
        scene.add(rootGroup);

        // Iridescent reflective glass crystal
        const coreGeo = new THREE.IcosahedronGeometry(0.98, 1);
        const coreMat = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(accentHex),
          emissive: new THREE.Color('#DCCBFF'),
          emissiveIntensity: 0.24,
          roughness: 0.12,
          metalness: 0.06,
          clearcoat: 1.0,
          clearcoatRoughness: 0.08,
          iridescence: 0.9,
          iridescenceIOR: 1.35,
          transparent: true,
          opacity: 0.92,
        });
        const coreMesh = new THREE.Mesh(coreGeo, coreMat);
        rootGroup.add(coreMesh);

        // Inner luminous core
        const innerGeo = new THREE.OctahedronGeometry(0.45, 0);
        const innerMat = new THREE.MeshBasicMaterial({
          color: new THREE.Color('#F4C6AC'),
          transparent: true,
          opacity: 0.85,
        });
        const innerMesh = new THREE.Mesh(innerGeo, innerMat);
        rootGroup.add(innerMesh);

        // Outer wireframe lattice
        const latticeGeo = new THREE.IcosahedronGeometry(1.26, 0);
        const latticeMat = new THREE.MeshBasicMaterial({
          color: new THREE.Color('#BBD9FF'),
          wireframe: true,
          transparent: true,
          opacity: 0.45,
        });
        const latticeMesh = new THREE.Mesh(latticeGeo, latticeMat);
        rootGroup.add(latticeMesh);

        // 3 Translucent Orbital Rings
        const ring1Geo = new THREE.TorusGeometry(1.62, 0.03, 16, 64);
        const ring1Mat = new THREE.MeshBasicMaterial({
          color: new THREE.Color('#F3B9D0'),
          transparent: true,
          opacity: 0.78,
        });
        const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
        ring1.rotation.x = Math.PI / 2.6;
        ring1.rotation.y = Math.PI / 6;
        rootGroup.add(ring1);

        const ring2Geo = new THREE.TorusGeometry(1.42, 0.024, 14, 56);
        const ring2Mat = new THREE.MeshBasicMaterial({
          color: new THREE.Color('#9075E8'),
          transparent: true,
          opacity: 0.56,
        });
        const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
        ring2.rotation.x = -Math.PI / 3;
        ring2.rotation.y = -Math.PI / 4;
        rootGroup.add(ring2);

        const ring3Geo = new THREE.TorusGeometry(1.8, 0.018, 12, 64);
        const ring3Mat = new THREE.MeshBasicMaterial({
          color: new THREE.Color('#C7EBDD'),
          transparent: true,
          opacity: 0.65,
        });
        const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
        ring3.rotation.x = Math.PI / 4.2;
        ring3.rotation.y = -Math.PI / 5;
        rootGroup.add(ring3);

        // Instanced 3D Satellite Orbs (single GPU draw call!)
        const orbCount = 42;
        const orbGeo = new THREE.SphereGeometry(0.068, 12, 12);
        const orbMat = new THREE.MeshBasicMaterial({ color: '#FFFFFF' });
        const instancedOrbs = new THREE.InstancedMesh(orbGeo, orbMat, orbCount);
        const dummy = new THREE.Object3D();
        const orbPalette = [
          new THREE.Color('#8968E8'),
          new THREE.Color('#FF9B9F'),
          new THREE.Color('#F09CB9'),
          new THREE.Color('#BCE8D8'),
        ];

        const orbMeta = Array.from({ length: orbCount }, (_, i) => {
          const theta = (i / orbCount) * Math.PI * 2;
          const phi = Math.acos(2 * ((i * 0.6180339) % 1) - 1);
          const r = 1.68 + (i % 5) * 0.19;
          instancedOrbs.setColorAt(i, orbPalette[i % orbPalette.length]);
          return { theta, phi, r, speed: 0.25 + (i % 4) * 0.08 };
        });
        if (instancedOrbs.instanceColor) {
          instancedOrbs.instanceColor.needsUpdate = true;
        }
        rootGroup.add(instancedOrbs);

        // Multi-colored Studio Lights for Iridescence
        scene.add(new THREE.AmbientLight('#FFFFFF', 1.65));
        const p1 = new THREE.PointLight('#6558E8', 4.5, 14);
        p1.position.set(3.2, 3.2, 4);
        scene.add(p1);

        const p2 = new THREE.PointLight('#25C9C0', 4.0, 14);
        p2.position.set(-3.2, -2.2, 3.5);
        scene.add(p2);

        const p3 = new THREE.PointLight('#FF9B9B', 2.8, 12);
        p3.position.set(2.4, -2.8, 2.5);
        scene.add(p3);

        let targetX = 0;
        let targetY = 0;
        let cachedRect = container.getBoundingClientRect();

        const updateRect = () => {
          if (container) cachedRect = container.getBoundingClientRect();
        };

        const onPointerMove = (e: PointerEvent) => {
          if (isDraggingRef.current || !isVisible) return;
          const cx = cachedRect.left + cachedRect.width / 2;
          const cy = cachedRect.top + cachedRect.height / 2;
          const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 300));
          const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 300));
          targetY = dx * 0.92;
          targetX = dy * 0.68;
        };

        window.addEventListener('pointermove', onPointerMove, { passive: true });
        window.addEventListener('scroll', updateRect, { passive: true, capture: true });

        const onResize = () => {
          if (!container || !renderer) return;
          const w = container.clientWidth || 280;
          const h = container.clientHeight || 250;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
          updateRect();
        };
        window.addEventListener('resize', onResize);

        const clock = new THREE.Clock();
        let accumulatedSpin = 0;
        let dragRotX = 0;
        let dragRotY = 0;

        const startLoop = () => {
          if (isDisposed || frameId !== 0 || !isVisible || document.hidden) return;
          frameId = requestAnimationFrame(animate);
        };

        const stopLoop = () => {
          if (frameId !== 0) {
            cancelAnimationFrame(frameId);
            frameId = 0;
          }
        };

        const observer = new IntersectionObserver(
          ([entry]) => {
            isVisible = entry?.isIntersecting ?? true;
            if (entry?.boundingClientRect) {
              cachedRect = entry.boundingClientRect;
            }
            if (isVisible && !document.hidden) {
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
          } else if (isVisible) {
            startLoop();
          }
        };
        document.addEventListener('visibilitychange', onVisibilityChange);

        let lastRender = 0;
        const animate = (now = performance.now()) => {
          frameId = 0;
          if (isDisposed || !isVisible || document.hidden) return;
          frameId = requestAnimationFrame(animate);
          const minInterval = isDraggingRef.current ? 16 : 28;
          if (now - lastRender < minInterval) return;
          lastRender = now;

          const t = clock.getElapsedTime();
          if (pulseBoostRef.current > 0.005) {
            accumulatedSpin += pulseBoostRef.current * 0.16;
            pulseBoostRef.current *= 0.92;
          }

          dragRotY += dragVelocityRef.current.vx;
          dragRotX += dragVelocityRef.current.vy;
          dragVelocityRef.current.vx *= 0.93;
          dragVelocityRef.current.vy *= 0.93;

          coreMesh.rotation.y = t * 0.65 + accumulatedSpin;
          coreMesh.rotation.x = Math.sin(t * 0.7) * 0.34;
          innerMesh.rotation.y = -t * 1.1;
          latticeMesh.rotation.y = -t * 0.42 + accumulatedSpin * 0.55;

          ring1.rotation.z = t * 0.55 + accumulatedSpin * 0.65;
          ring2.rotation.z = -t * 0.46;
          ring3.rotation.z = t * 0.38;

          for (let i = 0; i < orbCount; i++) {
            const m = orbMeta[i];
            const ang = m.theta + t * m.speed * 1.45;
            dummy.position.set(
              m.r * Math.sin(m.phi) * Math.cos(ang),
              m.r * Math.sin(m.phi) * Math.sin(ang),
              m.r * Math.cos(m.phi)
            );
            const s = 0.8 + 0.45 * Math.sin(t * 2.6 + i);
            dummy.scale.setScalar(s);
            dummy.updateMatrix();
            instancedOrbs.setMatrixAt(i, dummy.matrix);
          }
          instancedOrbs.instanceMatrix.needsUpdate = true;

          const pulseScale = 1.08 + pulseBoostRef.current * 0.28;
          coreMesh.scale.setScalar(pulseScale);

          rootGroup.position.y = Math.sin(t * 1.65) * 0.14;
          rootGroup.rotation.x += (targetX + dragRotX - rootGroup.rotation.x) * 0.1;
          rootGroup.rotation.y += (targetY + dragRotY - rootGroup.rotation.y) * 0.1;

          renderer?.render(scene, camera);
        };
        animate();

        cleanupFns = () => {
          stopLoop();
          observer.disconnect();
          document.removeEventListener('visibilitychange', onVisibilityChange);
          window.removeEventListener('pointermove', onPointerMove);
          window.removeEventListener('scroll', updateRect, { capture: true });
          window.removeEventListener('resize', onResize);
          coreGeo.dispose();
          coreMat.dispose();
          innerGeo.dispose();
          innerMat.dispose();
          latticeGeo.dispose();
          latticeMat.dispose();
          ring1Geo.dispose();
          ring1Mat.dispose();
          ring2Geo.dispose();
          ring2Mat.dispose();
          ring3Geo.dispose();
          ring3Mat.dispose();
          orbGeo.dispose();
          orbMat.dispose();
          renderer?.dispose();
          if (renderer?.domElement && container.contains(renderer.domElement)) {
            container.removeChild(renderer.domElement);
          }
        };
      } catch {
        if (!isDisposed) setWebglFailed(true);
      }
    };

    void init();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      cleanupFns?.();
    };
  }, [accentHex, prefersReducedMotion]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    dragDistanceRef.current = 0;
    lastDragPosRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastDragPosRef.current.x;
    const dy = e.clientY - lastDragPosRef.current.y;
    dragDistanceRef.current += Math.abs(dx) + Math.abs(dy);
    dragVelocityRef.current.vx = dx * 0.012;
    dragVelocityRef.current.vy = dy * 0.012;
    lastDragPosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
    if (dragDistanceRef.current < 8) {
      pulseBoostRef.current = 1;
      setPulsed(true);
      playSound('importantAction');
      window.setTimeout(() => setPulsed(false), 450);
    }
  };

  const useFallback = webglFailed || Boolean(prefersReducedMotion);

  return (
    <motion.div
      data-cursor="3d"
      role="button"
      tabIndex={0}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          pulseBoostRef.current = 1;
          setPulsed(true);
          playSound('importantAction');
          window.setTimeout(() => setPulsed(false), 450);
        }
      }}
      whileTap={{ scale: 0.985 }}
      aria-label="Interactive 3D Nexus sculpture — drag to orbit or click to pulse"
      className="group relative flex h-[230px] w-full max-w-full touch-pan-y select-none items-center justify-center overflow-hidden rounded-[28px] border border-white/80 bg-gradient-to-br from-[#FFFFFF] via-[#FFF8F5] to-[#F5F0FF] shadow-[inset_0_2px_18px_rgba(144,117,232,0.06)] transition-colors hover:border-[var(--border-active)] sm:h-[250px]"
    >
      {pulsed && (
        <motion.span
          initial={{ scale: 0.4, opacity: 0.55 }}
          animate={{ scale: 2.3, opacity: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="pointer-events-none absolute h-24 w-24 rounded-full border-2 border-[#25C9C0]"
        />
      )}

      {!useFallback ? (
        <div ref={containerRef} className="h-full w-full" aria-hidden="true" />
      ) : (
        <div
          className="relative flex h-full w-full items-center justify-center"
          style={{ perspective: '420px' }}
          aria-hidden="true"
        >
          <div className="css-orbit-ring absolute h-32 w-32 rounded-full border-2 border-[var(--accent-secondary)]/55" />
          <div className="css-orbit-ring-reverse absolute h-24 w-24 rounded-full border-2 border-[var(--accent-primary)]/45" />
          <div className="h-12 w-12 rotate-45 rounded-2xl bg-gradient-to-br from-[#6558E8] to-[#25C9C0] shadow-lg" />
        </div>
      )}
    </motion.div>
  );
};
