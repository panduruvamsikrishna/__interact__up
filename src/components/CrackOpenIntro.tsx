import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface CrackOpenIntroProps {
  onReady?: () => void;
}

const SESSION_KEY = 'interactup_crack_intro_seen';

function playCrackOpenSound() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    // Dynamics compressor + louder master gain for punchy playback without clipping
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-12, now);
    compressor.knee.setValueAtTime(16, now);
    compressor.ratio.setValueAtTime(6, now);
    compressor.attack.setValueAtTime(0.003, now);
    compressor.release.setValueAtTime(0.2, now);

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.95, now);
    master.connect(compressor);
    compressor.connect(ctx.destination);

    // 1. Crisp tactile crack snap (filtered noise burst + sub thump)
    const snapBufSize = Math.floor(ctx.sampleRate * 0.22);
    const snapBuf = ctx.createBuffer(1, snapBufSize, ctx.sampleRate);
    const snapData = snapBuf.getChannelData(0);
    for (let i = 0; i < snapBufSize; i++) {
      snapData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.035));
    }
    const snapSrc = ctx.createBufferSource();
    snapSrc.buffer = snapBuf;

    const snapFilter = ctx.createBiquadFilter();
    snapFilter.type = 'bandpass';
    snapFilter.frequency.setValueAtTime(1750, now);
    snapFilter.Q.setValueAtTime(2.0, now);

    const snapGain = ctx.createGain();
    snapGain.gain.setValueAtTime(1.2, now);
    snapGain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);

    snapSrc.connect(snapFilter);
    snapFilter.connect(snapGain);
    snapGain.connect(master);
    snapSrc.start(now);

    const thumpOsc = ctx.createOscillator();
    const thumpGain = ctx.createGain();
    thumpOsc.type = 'sine';
    thumpOsc.frequency.setValueAtTime(165, now);
    thumpOsc.frequency.exponentialRampToValueAtTime(48, now + 0.16);
    thumpGain.gain.setValueAtTime(0.9, now);
    thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    thumpOsc.connect(thumpGain);
    thumpGain.connect(master);
    thumpOsc.start(now);
    thumpOsc.stop(now + 0.2);

    // 2. Smooth parting whoosh as halves glide apart
    const whooshDur = 1.25;
    const whooshBufSize = Math.floor(ctx.sampleRate * whooshDur);
    const whooshBuf = ctx.createBuffer(1, whooshBufSize, ctx.sampleRate);
    const whooshData = whooshBuf.getChannelData(0);
    for (let i = 0; i < whooshBufSize; i++) {
      whooshData[i] = Math.random() * 2 - 1;
    }
    const whooshSrc = ctx.createBufferSource();
    whooshSrc.buffer = whooshBuf;

    const whooshFilter = ctx.createBiquadFilter();
    whooshFilter.type = 'lowpass';
    whooshFilter.frequency.setValueAtTime(320, now + 0.18);
    whooshFilter.frequency.exponentialRampToValueAtTime(1350, now + 0.65);
    whooshFilter.frequency.exponentialRampToValueAtTime(260, now + 1.35);

    const whooshGain = ctx.createGain();
    whooshGain.gain.setValueAtTime(0.001, now);
    whooshGain.gain.linearRampToValueAtTime(0.55, now + 0.48);
    whooshGain.gain.exponentialRampToValueAtTime(0.001, now + 1.4);

    whooshSrc.connect(whooshFilter);
    whooshFilter.connect(whooshGain);
    whooshGain.connect(master);
    whooshSrc.start(now + 0.15);

    // 3. Warm editorial arrival chord
    const notes = [261.63, 329.63, 392.0, 587.33];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + 0.42 + idx * 0.055);
      gain.gain.setValueAtTime(0.0001, now + 0.42 + idx * 0.055);
      gain.gain.linearRampToValueAtTime(0.24, now + 0.54 + idx * 0.055);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.95);
      osc.connect(gain);
      gain.connect(master);
      osc.start(now + 0.42 + idx * 0.055);
      osc.stop(now + 2.0);
    });

    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 2200);
  } catch {
    // Ignore audio context restrictions
  }
}

// Jagged vertical crack seam from top (y=0) to bottom (y=100) in SVG 0..100 coordinates
const SEAM_POINTS: [number, number][] = [
  [49.4, 0],
  [48.9, 5],
  [50.3, 10],
  [49.2, 15],
  [50.8, 20],
  [48.8, 25],
  [49.9, 30],
  [51.1, 35],
  [49.0, 40],
  [50.5, 45],
  [48.7, 50],
  [50.7, 55],
  [49.2, 60],
  [50.9, 65],
  [48.9, 70],
  [50.4, 75],
  [48.6, 80],
  [49.9, 85],
  [48.3, 90],
  [50.2, 95],
  [49.3, 100],
];

const LEFT_CLIP = `polygon(0% 0%, ${SEAM_POINTS.map(([x, y]) => `${x}% ${y}%`).join(', ')}, 0% 100%)`;
const RIGHT_CLIP = `polygon(${[...SEAM_POINTS]
  .reverse()
  .map(([x, y]) => `${x}% ${y}%`)
  .join(', ')}, 100% 0%, 100% 100%)`;

const SEAM_SVG_PATH = SEAM_POINTS.map(
  ([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x} ${y}`
).join(' ');

const CRUMB_CHIPS = [
  { x: '49.2%', y: '18%', size: 7, delay: 0.08, dx: -16, dy: 44 },
  { x: '50.8%', y: '34%', size: 9, delay: 0.14, dx: 18, dy: 58 },
  { x: '48.8%', y: '52%', size: 6, delay: 0.11, dx: -18, dy: 48 },
  { x: '50.6%', y: '68%', size: 8, delay: 0.18, dx: 14, dy: 62 },
  { x: '49.5%', y: '82%', size: 6, delay: 0.22, dx: -12, dy: 40 },
];

const ThreeEmblemCenterpiece: React.FC<{
  phase: 'idle' | 'cracking' | 'parting';
}> = ({ phase }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: import('three').WebGLRenderer | null = null;
    let frameId = 0;
    let disposed = false;
    const cleanupFns: (() => void)[] = [];

    const init = async () => {
      const THREE = await import('three');
      const { RoomEnvironment } = await import(
        'three/examples/jsm/environments/RoomEnvironment.js'
      );
      if (disposed || !container) return;

      const size = Math.min(window.innerWidth * 0.72, 340);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
      camera.position.set(0, 0, 5.4);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(size, size);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      scene.environmentIntensity = 1.2;

      // Warm Amber & Ivory Studio Lights
      scene.add(new THREE.HemisphereLight('#FFF5E8', '#2B1105', 0.9));
      const keyLight = new THREE.DirectionalLight('#FFF9F0', 2.2);
      keyLight.position.set(-3, 4, 5);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight('#E8A25C', 4.5, 14);
      rimLight.position.set(2.5, -1.8, 3.2);
      scene.add(rimLight);

      const rootGroup = new THREE.Group();
      scene.add(rootGroup);

      // Materials (transparent: true from creation so fading never triggers shader recompilation)
      const brushedBronzeMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#D9A77E'),
        metalness: 0.82,
        roughness: 0.22,
        clearcoat: 0.85,
        clearcoatRoughness: 0.12,
        transparent: true,
        opacity: 1,
      });

      const darkAmberGlassMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#3A1808'),
        metalness: 0.15,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        iridescence: 0.25,
        iridescenceIOR: 1.32,
        transparent: true,
        opacity: 1,
      });

      const pearlGoldMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#FFF5E8'),
        metalness: 0.45,
        roughness: 0.18,
        emissive: new THREE.Color('#E8C29B'),
        emissiveIntensity: 0.22,
        transparent: true,
        opacity: 1,
      });

      // Left & Right halves of the 3D Emblem (split cleanly when cracking/parting!)
      const leftHalf = new THREE.Group();
      const rightHalf = new THREE.Group();
      rootGroup.add(leftHalf, rightHalf);

      // Diamond crest Left Half
      const leftDiamondShape = new THREE.Shape();
      leftDiamondShape.moveTo(0, 0.95);
      leftDiamondShape.lineTo(-0.95, 0);
      leftDiamondShape.lineTo(0, -0.95);
      leftDiamondShape.closePath();

      const leftDiamondGeo = new THREE.ExtrudeGeometry(leftDiamondShape, {
        depth: 0.16,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.04,
        bevelSegments: 3,
      });
      leftDiamondGeo.translate(0, 0, -0.08);
      leftHalf.add(new THREE.Mesh(leftDiamondGeo, darkAmberGlassMat));

      // Diamond crest Right Half
      const rightDiamondShape = new THREE.Shape();
      rightDiamondShape.moveTo(0, 0.95);
      rightDiamondShape.lineTo(0.95, 0);
      rightDiamondShape.lineTo(0, -0.95);
      rightDiamondShape.closePath();

      const rightDiamondGeo = new THREE.ExtrudeGeometry(rightDiamondShape, {
        depth: 0.16,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.04,
        bevelSegments: 3,
      });
      rightDiamondGeo.translate(0, 0, -0.08);
      rightHalf.add(new THREE.Mesh(rightDiamondGeo, darkAmberGlassMat));

      // Raised "i" pillar + pearl sphere on Left Half
      const stemGeo = new THREE.BoxGeometry(0.16, 0.56, 0.14);
      const stemMesh = new THREE.Mesh(stemGeo, pearlGoldMat);
      stemMesh.position.set(-0.26, -0.1, 0.16);
      leftHalf.add(stemMesh);

      const dotGeo = new THREE.SphereGeometry(0.095, 24, 24);
      const dotMesh = new THREE.Mesh(dotGeo, pearlGoldMat);
      dotMesh.position.set(-0.26, 0.34, 0.16);
      leftHalf.add(dotMesh);

      // Raised upward "U" / Chevron arc on Right Half
      const uCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.08, 0.18, 0.16),
        new THREE.Vector3(0.1, -0.26, 0.16),
        new THREE.Vector3(0.28, -0.36, 0.16),
        new THREE.Vector3(0.45, -0.22, 0.16),
        new THREE.Vector3(0.46, 0.28, 0.16),
      ]);
      const uGeo = new THREE.TubeGeometry(uCurve, 28, 0.072, 12, false);
      rightHalf.add(new THREE.Mesh(uGeo, brushedBronzeMat));

      const chevGeo = new THREE.ConeGeometry(0.13, 0.22, 4);
      const chevMesh = new THREE.Mesh(chevGeo, pearlGoldMat);
      chevMesh.position.set(0.46, 0.36, 0.16);
      chevMesh.rotation.y = Math.PI / 4;
      rightHalf.add(chevMesh);

      // Outer Counter-Rotating Gyroscopic Brushed-Bronze Rings
      const ring1Geo = new THREE.TorusGeometry(1.22, 0.018, 16, 96);
      const ring1 = new THREE.Mesh(ring1Geo, brushedBronzeMat);
      ring1.rotation.x = 0.42;
      rootGroup.add(ring1);

      const ring2Geo = new THREE.TorusGeometry(1.36, 0.012, 16, 96);
      const ring2 = new THREE.Mesh(ring2Geo, pearlGoldMat);
      ring2.rotation.y = 0.55;
      rootGroup.add(ring2);

      const pointer = { x: 0, y: 0 };
      const onPointerMove = (e: PointerEvent) => {
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      const start = performance.now();
      let prevTime = start;
      let crackStart: number | null = null;
      let partStart: number | null = null;

      const loop = () => {
        if (disposed) return;
        frameId = requestAnimationFrame(loop);
        if (document.hidden) return;

        const now = performance.now();
        const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000));
        prevTime = now;
        const t = (now - start) / 1000;
        const curPhase = phaseRef.current;

        // Gentle 3D entrance & frame-rate independent mouse tilt
        const introScale = Math.min(1, t / 0.55);
        const easedScale = 0.84 + 0.16 * (1 - Math.pow(1 - introScale, 3));
        const tiltFactor = 1 - Math.exp(-6.5 * dt);

        rootGroup.rotation.y += (pointer.x * 0.28 + Math.sin(t * 1.1) * 0.14 - rootGroup.rotation.y) * tiltFactor;
        rootGroup.rotation.x += (-pointer.y * 0.2 + Math.cos(t * 0.9) * 0.08 - rootGroup.rotation.x) * tiltFactor;
        rootGroup.position.y = Math.sin(t * 1.6) * 0.05;

        ring1.rotation.z = t * 0.55;
        ring1.rotation.y = Math.sin(t * 0.7) * 0.35;
        ring2.rotation.z = -t * 0.4;
        ring2.rotation.x = Math.cos(t * 0.6) * 0.45;

        if (curPhase === 'cracking') {
          if (crackStart === null) crackStart = now;
          const cp = Math.min(1, (now - crackStart) / 340);
          const ecp = 1 - Math.pow(1 - cp, 3);
          leftHalf.position.x = -0.03 * ecp;
          rightHalf.position.x = 0.03 * ecp;
          rootGroup.scale.setScalar(easedScale * (1 + 0.04 * ecp));
        } else if (curPhase === 'parting') {
          if (partStart === null) partStart = now;
          const p = Math.min(1, (now - partStart) / 900);
          const ep = 1 - Math.pow(1 - p, 4);
          leftHalf.position.x = -0.03 - ep * 2.8;
          leftHalf.rotation.y = -ep * 0.6;
          rightHalf.position.x = 0.03 + ep * 2.8;
          rightHalf.rotation.y = ep * 0.6;
          ring1.scale.setScalar(1 + ep * 0.45);
          ring2.scale.setScalar(1 + ep * 0.55);
          const fade = Math.max(0, 1 - ep);
          brushedBronzeMat.opacity = fade;
          darkAmberGlassMat.opacity = fade;
          pearlGoldMat.opacity = fade;
        } else {
          rootGroup.scale.setScalar(easedScale);
        }

        renderer?.render(scene, camera);
      };

      loop();

      cleanupFns.push(() => {
        window.removeEventListener('pointermove', onPointerMove);
        leftDiamondGeo.dispose();
        rightDiamondGeo.dispose();
        stemGeo.dispose();
        dotGeo.dispose();
        uGeo.dispose();
        chevGeo.dispose();
        ring1Geo.dispose();
        ring2Geo.dispose();
        brushedBronzeMat.dispose();
        darkAmberGlassMat.dispose();
        pearlGoldMat.dispose();
        envTex.dispose();
        pmrem.dispose();
      });
    };

    void init();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      cleanupFns.forEach((fn) => fn());
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none relative z-30 flex items-center justify-center"
    />
  );
};

export const CrackOpenIntro: React.FC<CrackOpenIntroProps> = ({ onReady }) => {
  const prefersReducedMotion = useReducedMotion();
  const [active, setActive] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [phase, setPhase] = useState<'idle' | 'cracking' | 'parting'>('idle');

  const completeIntro = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    setActive(false);
    window.dispatchEvent(new Event('interactup:intro-ready'));
    onReady?.();
  }, [onReady]);

  const startCrack = useCallback(() => {
    if (phase !== 'idle') return;
    playCrackOpenSound();
    if (prefersReducedMotion) {
      completeIntro();
      return;
    }
    setPhase('cracking');
  }, [phase, prefersReducedMotion, completeIntro]);

  useEffect(() => {
    if (!active) return;
    if (prefersReducedMotion) {
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        startCrack();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active, prefersReducedMotion, startCrack]);

  useEffect(() => {
    if (phase === 'cracking') {
      const tPart = window.setTimeout(() => setPhase('parting'), 340);
      return () => window.clearTimeout(tPart);
    }
    if (phase === 'parting') {
      const tDone = window.setTimeout(completeIntro, 1180);
      return () => window.clearTimeout(tDone);
    }
  }, [phase, completeIntro]);

  if (!active) return null;

  const isCracking = phase === 'cracking';
  const isParting = phase === 'parting';

  const panelBg = {
    background:
      'radial-gradient(circle at 50% 50%, #7C3813 0%, #431B09 40%, #160802 82%, #0B0401 100%)',
  };

  return (
    <div
      role="dialog"
      aria-label="InteractUp Opening"
      onClick={startCrack}
      className="fixed inset-0 z-[70] flex cursor-pointer items-center justify-center overflow-hidden select-none"
    >
      {/* LEFT HALF PANEL */}
      <motion.div
        initial={{ x: '0vw' }}
        animate={{ x: isParting ? '-54vw' : '0vw' }}
        transition={{
          duration: 1.15,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="absolute inset-0 will-change-transform"
        style={{
          ...panelBg,
          clipPath: LEFT_CLIP,
          backfaceVisibility: 'hidden',
          transform: 'translateZ(0)',
        }}
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <path
            d={SEAM_SVG_PATH}
            fill="none"
            stroke="rgba(23, 12, 6, 0.45)"
            strokeWidth="1.6"
            strokeLinejoin="round"
            style={{
              opacity: isCracking || isParting ? 1 : 0,
              transition: 'opacity 0.22s ease',
            }}
          />
          <path
            d={SEAM_SVG_PATH}
            fill="none"
            stroke="#FAF8F4"
            strokeWidth="0.95"
            strokeLinejoin="round"
            style={{
              opacity: isCracking || isParting ? 0.96 : 0,
              transition: 'opacity 0.22s ease',
            }}
          />
        </svg>
      </motion.div>

      {/* RIGHT HALF PANEL */}
      <motion.div
        initial={{ x: '0vw' }}
        animate={{ x: isParting ? '54vw' : '0vw' }}
        transition={{
          duration: 1.15,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="absolute inset-0 will-change-transform"
        style={{
          ...panelBg,
          clipPath: RIGHT_CLIP,
          backfaceVisibility: 'hidden',
          transform: 'translateZ(0)',
        }}
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <path
            d={SEAM_SVG_PATH}
            fill="none"
            stroke="rgba(23, 12, 6, 0.45)"
            strokeWidth="1.6"
            strokeLinejoin="round"
            style={{
              opacity: isCracking || isParting ? 1 : 0,
              transition: 'opacity 0.22s ease',
            }}
          />
          <path
            d={SEAM_SVG_PATH}
            fill="none"
            stroke="#FAF8F4"
            strokeWidth="0.95"
            strokeLinejoin="round"
            style={{
              opacity: isCracking || isParting ? 0.96 : 0,
              transition: 'opacity 0.22s ease',
            }}
          />
        </svg>
      </motion.div>

      {/* Hairline luminous crack trace */}
      {isCracking && (
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
          aria-hidden="true"
        >
          <motion.path
            d={SEAM_SVG_PATH}
            fill="none"
            stroke="#FFF9F0"
            strokeWidth="0.45"
            initial={{ pathLength: 0, opacity: 0.9 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
      )}

      {/* True 3D Three.js Beveled Bronze-Amber Medallion Centerpiece */}
      {!prefersReducedMotion && (
        <div className="pointer-events-none relative z-30 flex flex-col items-center">
          <ThreeEmblemCenterpiece phase={phase} />
          <motion.div
            animate={{ opacity: isParting ? 0 : 1, y: isParting ? 8 : 0 }}
            transition={{ duration: 0.4 }}
            className="text-center"
          >
            <p className="font-mono-tech text-xs font-semibold tracking-[0.26em] text-[#F4E4D3]">
              INTERACTUP
            </p>
            <p className="mt-1 font-mono-tech text-[10px] tracking-[0.18em] text-[#E8C29B]/65">
              NATIONAL STUDENT COLLECTIVE
            </p>
            {phase === 'idle' && (
              <motion.p
                animate={{ opacity: [0.45, 0.95, 0.45] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="mt-5 font-mono-tech text-[10px] tracking-[0.2em] text-[#F4E4D3]/80"
              >
                TAP OR CLICK TO ENTER
              </motion.p>
            )}
          </motion.div>
        </div>
      )}

      {/* Tiny drifting amber fragments inside the opening */}
      {isParting &&
        CRUMB_CHIPS.map((c, idx) => (
          <motion.span
            key={idx}
            aria-hidden="true"
            initial={{ x: 0, y: 0, scale: 0.6, opacity: 0.95, rotate: 0 }}
            animate={{
              x: c.dx,
              y: c.dy,
              scale: 0.2,
              opacity: 0,
              rotate: idx % 2 === 0 ? 95 : -95,
            }}
            transition={{ duration: 0.95, delay: c.delay, ease: 'easeOut' }}
            className="pointer-events-none absolute z-20 rounded-[2px] bg-[#E8C29B]"
            style={{
              left: c.x,
              top: c.y,
              width: c.size,
              height: c.size,
            }}
          />
        ))}
    </div>
  );
};
