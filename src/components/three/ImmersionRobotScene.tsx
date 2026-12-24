import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface ImmersionRobotSceneProps {
  className?: string;
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

function createRoundedRectShape(w: number, h: number, r: number) {
  const hw = w / 2;
  const hh = h / 2;
  return { hw, hh, r };
}

export const ImmersionRobotScene: React.FC<ImmersionRobotSceneProps> = ({
  className = 'h-[320px] w-full sm:h-[360px]',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, hovered: false });
  const prefersReducedMotion = useReducedMotion();
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || prefersReducedMotion) return;

    let renderer: import('three').WebGLRenderer | null = null;
    let frameId = 0;
    let disposed = false;
    let inView = true;
    let cleanupFns: (() => void)[] = [];

    const init = async () => {
      try {
        const THREE = await import('three');
        const { RoundedBoxGeometry } = await import(
          'three/examples/jsm/geometries/RoundedBoxGeometry.js'
        );
        const { RoomEnvironment } = await import(
          'three/examples/jsm/environments/RoomEnvironment.js'
        );

        if (disposed || !container) return;

        const isMobile = window.innerWidth < 768;
        const width = container.clientWidth || 420;
        const height = container.clientHeight || 340;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 100);
        camera.position.set(0, 0.85, isMobile ? 10.6 : 9.2);
        camera.lookAt(0, 0.25, 0);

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
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        // Environment reflections via RoomEnvironment
        const pmrem = new THREE.PMREMGenerator(renderer);
        const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
        scene.environment = envTex;
        scene.environmentIntensity = 0.9;

        // Studio Lighting (NOVA spec + subtle InteractUp violet accent)
        const hemi = new THREE.HemisphereLight('#fff6ee', '#d9d2c8', 0.7);
        scene.add(hemi);

        const keyLight = new THREE.DirectionalLight('#fff3e6', 1.7);
        keyLight.position.set(-3, 5, 4);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(512, 512);
        keyLight.shadow.radius = 4;
        keyLight.shadow.bias = -0.0005;
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight('#fff0e6', 1.2);
        rimLight.position.set(4, 2, -4);
        scene.add(rimLight);

        const warmFill = new THREE.PointLight('#ff9a6a', 2.2, 6);
        warmFill.position.set(-3.2, 1.2, 0.6);
        scene.add(warmFill);

        const violetAmbient = new THREE.PointLight('#7957E8', 0.85, 8);
        violetAmbient.position.set(3.2, 1.8, 2.2);
        scene.add(violetAmbient);

        // Track geometries & textures for clean disposal
        const geos: import('three').BufferGeometry[] = [];
        const mats: import('three').Material[] = [];
        const texs: import('three').Texture[] = [];
        const trackGeo = <T extends import('three').BufferGeometry>(g: T): T => {
          geos.push(g);
          return g;
        };
        const trackMat = <T extends import('three').Material>(m: T): T => {
          mats.push(m);
          return m;
        };

        // Materials
        const shellMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: '#eeebe6',
            roughness: 0.38,
            clearcoat: 0.45,
            clearcoatRoughness: 0.3,
          })
        );
        const shellLightMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: '#f8f6f2',
            roughness: 0.34,
            clearcoat: 0.45,
            clearcoatRoughness: 0.3,
          })
        );
        const jointMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: '#1b1b1f',
            roughness: 0.55,
            metalness: 0.3,
          })
        );
        const deepDarkMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: '#0f0f12',
            roughness: 0.6,
            metalness: 0.15,
          })
        );
        const pedestalMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: '#2a2928',
            roughness: 0.9,
          })
        );

        // 512px Conic Gradient CanvasTexture for Face Ring
        const ringCanvas = document.createElement('canvas');
        ringCanvas.width = 512;
        ringCanvas.height = 512;
        const rCtx = ringCanvas.getContext('2d');
        if (rCtx) {
          const grad = rCtx.createConicGradient(Math.PI * 1.1, 256, 256);
          grad.addColorStop(0.0, '#ff3d8b');
          grad.addColorStop(0.18, '#ff5a5f');
          grad.addColorStop(0.34, '#ff8a3d');
          grad.addColorStop(0.5, '#ffb347');
          grad.addColorStop(0.66, '#ff8a3d');
          grad.addColorStop(0.82, '#ff5a5f');
          grad.addColorStop(1.0, '#ff3d8b');
          rCtx.fillStyle = grad;
          rCtx.fillRect(0, 0, 512, 512);
        }
        const ringTex = new THREE.CanvasTexture(ringCanvas);
        ringTex.colorSpace = THREE.SRGBColorSpace;
        texs.push(ringTex);

        const ringMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: ringTex,
            emissive: new THREE.Color('#ffffff'),
            emissiveMap: ringTex,
            emissiveIntensity: 0.22,
            roughness: 0.5,
            clearcoat: 0.35,
          })
        );

        // 512px Dynamic Face CanvasTexture (two glowing eyes + blink + cursor follow)
        const faceCanvas = document.createElement('canvas');
        faceCanvas.width = 512;
        faceCanvas.height = 512;
        const fCtx = faceCanvas.getContext('2d');
        const faceTex = new THREE.CanvasTexture(faceCanvas);
        faceTex.colorSpace = THREE.SRGBColorSpace;
        texs.push(faceTex);

        const screenMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: '#060608',
            roughness: 0.08,
            clearcoat: 1.0,
            clearcoatRoughness: 0.06,
            emissive: new THREE.Color('#ffffff'),
            emissiveMap: faceTex,
            emissiveIntensity: 1.6,
          })
        );

        const drawFace = (eyeX: number, eyeY: number, blinkScale: number) => {
          if (!fCtx) return;
          fCtx.fillStyle = '#000000';
          fCtx.fillRect(0, 0, 512, 512);

          fCtx.save();
          fCtx.fillStyle = '#ffffff';
          fCtx.shadowColor = '#ffffff';
          fCtx.shadowBlur = 18;

          const ox = eyeX * 14;
          const oy = eyeY * 10;

          // Left & right glowing pill eyes
          [
            [196 + ox, 262 + oy],
            [316 + ox, 252 + oy],
          ].forEach(([cx, cy]) => {
            fCtx.beginPath();
            fCtx.ellipse(
              cx,
              cy,
              30,
              Math.max(3.5, 38 * blinkScale),
              0,
              0,
              Math.PI * 2
            );
            fCtx.fill();
          });
          fCtx.restore();
          faceTex.needsUpdate = true;
        };
        drawFace(0, 0, 1);

        // Helper for rounded-rect THREE.Shape
        const makeRoundedShape = (w: number, h: number, r: number) => {
          const { hw, hh, r: rad } = createRoundedRectShape(w, h, r);
          const s = new THREE.Shape();
          s.moveTo(-hw + rad, -hh);
          s.lineTo(hw - rad, -hh);
          s.quadraticCurveTo(hw, -hh, hw, -hh + rad);
          s.lineTo(hw, hh - rad);
          s.quadraticCurveTo(hw, hh, hw - rad, hh);
          s.lineTo(-hw + rad, hh);
          s.quadraticCurveTo(-hw, hh, -hw, hh - rad);
          s.lineTo(-hw, -hh + rad);
          s.quadraticCurveTo(-hw, -hh, -hw + rad, -hh);
          return s;
        };

        // ================================================================
        // HIERARCHICAL ROBOT RIG
        // ================================================================
        const robotRoot = new THREE.Group();
        scene.add(robotRoot);

        const robotBody = new THREE.Group();
        robotRoot.add(robotBody);

        // --- PEDESTAL ---
        const pedestal = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.75, 1.5, 1.75, 3, 0.08)),
          pedestalMat
        );
        pedestal.position.set(0, -2.18, 0);
        pedestal.receiveShadow = true;
        robotRoot.add(pedestal);

        // --- HEAD PIVOT (y = 0.78) ---
        const headPivot = new THREE.Group();
        headPivot.position.set(0, 0.78, 0);
        robotBody.add(headPivot);

        const headShell = new THREE.Group();
        headShell.position.set(0, 0.78, 0);
        headPivot.add(headShell);

        // Skull (1.5 x 1.42 x 1.3, radius 0.2)
        const skull = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.5, 1.42, 1.3, 4, 0.2)),
          shellMat
        );
        skull.castShadow = true;
        headShell.add(skull);

        // Dark rear mechanical block + 26 tiny circuit bars
        const rearBlock = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.28, 1.14, 0.9, 3, 0.12)),
          jointMat
        );
        rearBlock.position.set(0, 0.02, -0.26);
        headShell.add(rearBlock);

        for (let i = 0; i < 26; i++) {
          const isTop = i < 10;
          const bar = new THREE.Mesh(
            trackGeo(
              new THREE.BoxGeometry(
                0.08 + (i % 3) * 0.04,
                0.03,
                0.04
              )
            ),
            deepDarkMat
          );
          if (isTop) {
            bar.position.set(
              ((i % 5) - 2) * 0.2,
              0.72,
              -0.25 + Math.floor(i / 5) * 0.16
            );
          } else {
            const idx = i - 10;
            bar.position.set(
              ((idx % 4) - 1.5) * 0.24,
              ((Math.floor(idx / 4) - 1.5) * 0.22),
              -0.72
            );
          }
          headShell.add(bar);
        }

        // Face Ring (Extruded rounded-rect outer 1.5x1.44 r0.3 with inner hole 1.08x1.02 r0.2)
        const ringShape = makeRoundedShape(1.5, 1.44, 0.3);
        const ringHole = makeRoundedShape(1.08, 1.02, 0.2);
        ringShape.holes.push(ringHole);

        const ringGeo = trackGeo(
          new THREE.ExtrudeGeometry(ringShape, {
            depth: 0.1,
            bevelEnabled: true,
            bevelThickness: 0.03,
            bevelSize: 0.03,
            bevelSegments: 4,
            curveSegments: 16,
          })
        );
        // Remap UVs to frame bounds so conic gradient wraps evenly
        const uvAttr = ringGeo.attributes.uv;
        const posAttr = ringGeo.attributes.position;
        for (let i = 0; i < posAttr.count; i++) {
          const x = posAttr.getX(i);
          const y = posAttr.getY(i);
          uvAttr.setXY(i, (x + 0.78) / 1.56, (y + 0.75) / 1.5);
        }
        uvAttr.needsUpdate = true;

        const faceRing = new THREE.Mesh(ringGeo, ringMat);
        faceRing.position.set(0, 0, 0.56);
        headShell.add(faceRing);

        // Inner Bezel (shellLight)
        const bezelShape = makeRoundedShape(1.1, 1.04, 0.2);
        const bezelHole = makeRoundedShape(0.92, 0.86, 0.16);
        bezelShape.holes.push(bezelHole);
        const bezelGeo = trackGeo(
          new THREE.ExtrudeGeometry(bezelShape, {
            depth: 0.06,
            bevelEnabled: true,
            bevelThickness: 0.015,
            bevelSize: 0.015,
            bevelSegments: 2,
          })
        );
        const bezel = new THREE.Mesh(bezelGeo, shellLightMat);
        bezel.position.set(0, 0, 0.6);
        headShell.add(bezel);

        // Glossy Black Face Screen
        const screenGeo = trackGeo(
          new THREE.ShapeGeometry(makeRoundedShape(0.9, 0.84, 0.14), 16)
        );
        // Normalize screen UVs to 0..1
        const sPos = screenGeo.attributes.position;
        const sUv = screenGeo.attributes.uv;
        for (let i = 0; i < sPos.count; i++) {
          sUv.setXY(
            i,
            (sPos.getX(i) + 0.45) / 0.9,
            (sPos.getY(i) + 0.42) / 0.84
          );
        }
        sUv.needsUpdate = true;

        const faceScreen = new THREE.Mesh(screenGeo, screenMat);
        faceScreen.position.set(0, 0, 0.66);
        headShell.add(faceScreen);

        // Ears + Right-side looping cable
        [-1, 1].forEach((side) => {
          const ear = new THREE.Mesh(
            trackGeo(new THREE.CylinderGeometry(0.22, 0.22, 0.18, 24)),
            jointMat
          );
          ear.rotation.z = Math.PI / 2;
          ear.position.set(side * 0.8, 0.02, -0.05);
          const cap = new THREE.Mesh(
            trackGeo(new THREE.CylinderGeometry(0.16, 0.16, 0.06, 20)),
            shellLightMat
          );
          cap.rotation.z = Math.PI / 2;
          cap.position.set(side * 0.9, 0.02, -0.05);
          headShell.add(ear, cap);
        });

        const cable = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.26, 0.032, 10, 28, Math.PI)),
          deepDarkMat
        );
        cable.position.set(0.76, -0.22, -0.08);
        cable.rotation.z = Math.PI;
        cable.rotation.y = Math.PI / 2;
        headShell.add(cable);

        // --- NECK & TORSO ---
        const neck = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.24, 0.26, 0.28, 20)),
          jointMat
        );
        neck.position.set(0, 0.68, 0);
        robotBody.add(neck);

        const torso = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.22, 1.12, 0.92, 4, 0.24)),
          shellMat
        );
        torso.position.set(0, 0.05, 0);
        torso.castShadow = true;
        robotBody.add(torso);

        const chestTop = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.96, 0.22, 0.72, 3, 0.08)),
          shellLightMat
        );
        chestTop.position.set(0, 0.54, 0.08);
        robotBody.add(chestTop);

        // 3 Illuminated Chest LEDs (#FF8A3D, #FF5A5F, #FF3D8B)
        const ledMats: import('three').MeshStandardMaterial[] = [];
        ['#FF8A3D', '#FF5A5F', '#FF3D8B'].forEach((hex, idx) => {
          const lm = trackMat(
            new THREE.MeshStandardMaterial({
              color: hex,
              emissive: new THREE.Color(hex),
              emissiveIntensity: 0.9,
              roughness: 0.25,
            })
          );
          ledMats.push(lm);
          const led = new THREE.Mesh(
            trackGeo(new THREE.SphereGeometry(0.045, 14, 14)),
            lm
          );
          led.position.set(-0.14 + idx * 0.14, 0.34, 0.47);
          robotBody.add(led);
        });

        // Two dark vertical chest slots with curved half-torus lips
        [-0.24, 0.24].forEach((x) => {
          const slot = new THREE.Mesh(
            trackGeo(new THREE.BoxGeometry(0.07, 0.28, 0.04)),
            deepDarkMat
          );
          slot.position.set(x, 0.04, 0.45);
          const lip = new THREE.Mesh(
            trackGeo(new THREE.TorusGeometry(0.06, 0.018, 8, 16, Math.PI)),
            jointMat
          );
          lip.position.set(x, 0.18, 0.46);
          robotBody.add(slot, lip);
        });

        // Dark Pelvis
        const pelvis = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.84, 0.24, 0.66, 3, 0.08)),
          jointMat
        );
        pelvis.position.set(0, -0.56, 0);
        robotBody.add(pelvis);

        // --- ARMS (Independent Left & Right Rigs) ---
        const buildArm = (side: -1 | 1) => {
          const shoulderGroup = new THREE.Group();
          shoulderGroup.position.set(side * 0.78, 0.42, 0);
          shoulderGroup.rotation.z = side * 0.16;

          const shoulderBall = new THREE.Mesh(
            trackGeo(new THREE.SphereGeometry(0.16, 16, 16)),
            jointMat
          );
          const upperArm = new THREE.Mesh(
            trackGeo(new RoundedBoxGeometry(0.24, 0.44, 0.24, 3, 0.08)),
            shellMat
          );
          upperArm.position.set(0, -0.24, 0);
          upperArm.castShadow = true;

          const elbowBall = new THREE.Mesh(
            trackGeo(new THREE.SphereGeometry(0.13, 16, 16)),
            jointMat
          );
          elbowBall.position.set(0, -0.48, 0);

          const forearmGroup = new THREE.Group();
          forearmGroup.position.set(0, -0.48, 0);
          forearmGroup.rotation.x = -0.35;

          const forearm = new THREE.Mesh(
            trackGeo(new RoundedBoxGeometry(0.22, 0.36, 0.22, 3, 0.08)),
            shellMat
          );
          forearm.position.set(0, -0.2, 0);
          forearm.castShadow = true;

          const hand = new THREE.Mesh(
            trackGeo(new RoundedBoxGeometry(0.24, 0.2, 0.26, 3, 0.07)),
            shellLightMat
          );
          hand.position.set(0, -0.42, 0.03);

          const thumb = new THREE.Mesh(
            trackGeo(new RoundedBoxGeometry(0.08, 0.12, 0.08, 2, 0.03)),
            shellLightMat
          );
          thumb.position.set(-side * 0.12, -0.38, 0.1);

          forearmGroup.add(forearm, hand, thumb);
          shoulderGroup.add(shoulderBall, upperArm, elbowBall, forearmGroup);
          robotBody.add(shoulderGroup);
          return { shoulderGroup, forearmGroup };
        };

        const leftArm = buildArm(-1);
        const rightArm = buildArm(1);

        // --- LEGS ---
        [-1, 1].forEach((side) => {
          const hip = new THREE.Mesh(
            trackGeo(new THREE.SphereGeometry(0.15, 16, 16)),
            jointMat
          );
          hip.position.set(side * 0.32, -0.68, 0);

          const leg = new THREE.Mesh(
            trackGeo(new RoundedBoxGeometry(0.3, 0.5, 0.32, 3, 0.1)),
            shellMat
          );
          leg.position.set(side * 0.32, -0.96, 0);
          leg.castShadow = true;

          const ankle = new THREE.Mesh(
            trackGeo(new THREE.SphereGeometry(0.13, 14, 14)),
            jointMat
          );
          ankle.position.set(side * 0.32, -1.22, 0);

          const foot = new THREE.Mesh(
            trackGeo(new RoundedBoxGeometry(0.36, 0.18, 0.52, 3, 0.08)),
            shellLightMat
          );
          foot.position.set(side * 0.32, -1.34, 0.08);
          foot.castShadow = true;

          robotBody.add(hip, leg, ankle, foot);
        });

        // --- IMMERSION SUPPORTING ELEMENTS (Soft Pastel UI/Lab Orbiters) ---
        const supportGroup = new THREE.Group();
        robotRoot.add(supportGroup);

        const panelViolet = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: '#E9E0FF',
            roughness: 0.25,
            transparent: true,
            opacity: 0.88,
          })
        );
        const panelPeach = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: '#F4D5C2',
            roughness: 0.28,
            transparent: true,
            opacity: 0.88,
          })
        );
        const orbLime = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: '#D5F078',
            roughness: 0.22,
          })
        );

        const aiCard = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.62, 0.44, 0.05, 2, 0.04)),
          panelViolet
        );
        aiCard.position.set(-1.55, 1.35, -0.35);
        aiCard.rotation.y = 0.32;

        const designCard = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.56, 0.4, 0.05, 2, 0.04)),
          panelPeach
        );
        designCard.position.set(1.58, 0.95, -0.25);
        designCard.rotation.y = -0.34;

        const protoOrb = new THREE.Mesh(
          trackGeo(new THREE.OctahedronGeometry(0.16, 0)),
          orbLime
        );
        protoOrb.position.set(1.38, 1.78, 0.15);

        supportGroup.add(aiCard, designCard, protoOrb);

        // ================================================================
        // ANIMATION LOOP (Single Coordinated Clock)
        // ================================================================
        const clock = new THREE.Clock();
        const introStart = performance.now();
        const INTRO_MS = 1000;

        let smoothPtrX = 0;
        let smoothPtrY = 0;
        let nextBlinkAt = 2.8;
        let blinkStart = -1;
        let lastFaceX = 99;
        let lastFaceY = 99;
        let lastBlink = -1;

        let scrollP = 0.5;
        const updateScrollP = () => {
          if (!container || !inView) return;
          const rect = container.getBoundingClientRect();
          const vh = window.innerHeight || 900;
          scrollP = Math.max(
            0,
            Math.min(1, 1 - (rect.top + rect.height * 0.5) / (vh + rect.height))
          );
        };
        updateScrollP();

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
          const introP = easeOutCubic(
            Math.min(1, (performance.now() - introStart) / INTRO_MS)
          );

          // Smooth pointer damping (6% per frame)
          smoothPtrX += (pointerRef.current.x - smoothPtrX) * 0.06;
          smoothPtrY += (pointerRef.current.y - smoothPtrY) * 0.06;

          // Intro scale & pedestal landing
          const scale = 0.55 + 0.45 * introP;
          robotBody.scale.setScalar(scale);
          robotBody.position.y = (1 - introP) * 0.45 + Math.sin(t * 1.4) * 0.025;

          // Body & Head tracking
          const isHovered = pointerRef.current.hovered;
          robotBody.rotation.y =
            -0.18 + smoothPtrX * 0.16 + (scrollP - 0.5) * 0.18;

          headPivot.rotation.y = smoothPtrX * 0.48;
          headPivot.rotation.x =
            0.05 + smoothPtrY * 0.2 + Math.sin(t * 0.9) * 0.02;
          headPivot.rotation.z =
            (isHovered ? 0.06 : 0.02) + Math.sin(t * 0.7) * 0.02;

          // Independent Arm Swing + Subtle Hover Greeting
          const greetLift = isHovered ? 0.16 : 0;
          leftArm.shoulderGroup.rotation.x = Math.sin(t * 1.4 - 1) * 0.06;
          leftArm.forearmGroup.rotation.x = -0.35 + Math.sin(t * 1.4) * 0.06;

          rightArm.shoulderGroup.rotation.x =
            Math.sin(t * 1.4 + 1) * 0.06 - greetLift;
          rightArm.forearmGroup.rotation.x =
            -0.35 + Math.sin(t * 1.4 + 0.6) * 0.06 - greetLift * 1.2;

          // Chest LED pulse
          ledMats.forEach((lm, idx) => {
            const baseGlow = isHovered ? 1.35 : 0.85;
            lm.emissiveIntensity = baseGlow + Math.sin(t * 2.2 + idx * 0.9) * 0.2;
          });

          // Blinking every 2.5 - 5.5s over 0.18s
          let blinkScale = 1;
          if (t >= nextBlinkAt && blinkStart < 0) {
            blinkStart = t;
          }
          if (blinkStart >= 0) {
            const bp = (t - blinkStart) / 0.18;
            if (bp >= 1) {
              blinkStart = -1;
              nextBlinkAt = t + 2.5 + Math.random() * 3.0;
            } else {
              blinkScale = 1 - Math.sin(bp * Math.PI) * 0.9;
            }
          }
          // Only redraw & upload face CanvasTexture when eyes or blink actually change
          if (
            Math.abs(smoothPtrX - lastFaceX) > 0.015 ||
            Math.abs(-smoothPtrY - lastFaceY) > 0.015 ||
            Math.abs(blinkScale - lastBlink) > 0.015
          ) {
            lastFaceX = smoothPtrX;
            lastFaceY = -smoothPtrY;
            lastBlink = blinkScale;
            drawFace(smoothPtrX, -smoothPtrY, blinkScale);
          }

          // Supporting Immersion Panels gentle bob
          aiCard.position.y = 1.35 + Math.sin(t * 1.1) * 0.08;
          designCard.position.y = 0.95 + Math.cos(t * 1.0) * 0.08;
          protoOrb.rotation.y = t * 0.8;
          protoOrb.position.y = 1.78 + Math.sin(t * 1.5) * 0.07;

          // Subtle camera pointer & scroll parallax
          camera.position.x = smoothPtrX * 0.24;
          camera.position.y = 0.85 - smoothPtrY * 0.12;
          camera.position.z = (isMobile ? 10.6 : 9.2) - scrollP * 0.45;
          camera.lookAt(0, 0.25, 0);

          renderer?.render(scene, camera);
        };

        renderFrame();

        const observer = new IntersectionObserver(
          (entries) => {
            inView = entries[0]?.isIntersecting ?? true;
            if (inView && !document.hidden) {
              updateScrollP();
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
        window.addEventListener('scroll', updateScrollP, {
          passive: true,
          capture: true,
        });

        const onResize = () => {
          if (!container || !renderer) return;
          const w = container.clientWidth || 420;
          const h = container.clientHeight || 340;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
          updateScrollP();
        };
        window.addEventListener('resize', onResize);

        cleanupFns.push(() => {
          stopLoop();
          observer.disconnect();
          document.removeEventListener('visibilitychange', onVisibilityChange);
          window.removeEventListener('scroll', updateScrollP, { capture: true });
          window.removeEventListener('resize', onResize);
          geos.forEach((g) => g.dispose());
          mats.forEach((m) => m.dispose());
          texs.forEach((tx) => tx.dispose());
          envTex.dispose();
          pmrem.dispose();
        });
      } catch {
        setFallback(true);
      }
    };

    // Defer heavy Three.js + PMREM shader compilation until the 850ms section
    // intro slide-in finishes so the overlay animates smoothly at 60fps.
    const introActive = document.documentElement.dataset.sectionIntro === '1';
    const startTimer = introActive ? window.setTimeout(init, 900) : 0;
    if (!introActive) {
      init();
    }

    return () => {
      disposed = true;
      if (startTimer) window.clearTimeout(startTimer);
      cancelAnimationFrame(frameId);
      cleanupFns.forEach((fn) => fn());
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || fallback) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-2xl border border-[rgba(23,24,21,0.10)] bg-[#F2EFE8]/80 p-6 ${className}`}
      >
        <div className="flex h-20 w-24 items-center justify-center rounded-2xl border-2 border-[#FF8A3D] bg-[#171815]">
          <div className="flex gap-3">
            <span className="h-4 w-3 rounded-full bg-white" />
            <span className="h-4 w-3 rounded-full bg-white" />
          </div>
        </div>
        <div className="mt-2 h-10 w-16 rounded-xl bg-[#EEEBE6] ring-1 ring-[#171815]/15" />
        <div className="mt-1 h-4 w-24 rounded bg-[#2A2928]" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerRef.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        pointerRef.current.hovered = true;
      }}
      onPointerLeave={() => {
        pointerRef.current.x = 0;
        pointerRef.current.y = 0;
        pointerRef.current.hovered = false;
      }}
      className={`cursor-pointer ${className}`}
      aria-label="Interactive 3D Immersion Studio Robot"
    />
  );
};
