import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { StudioMaterialSet } from './SceneMaterials';

export interface InteractiveTarget {
  object: THREE.Object3D;
  label: string;
  basePosition: THREE.Vector3;
  baseScale: number;
}

export interface OrbiterItem {
  object: THREE.Object3D;
  radius: number;
  speed: number;
  phase: number;
  yAmp: number;
  tilt: number;
}

export interface SectionComposition {
  root: THREE.Group;
  heroObject: THREE.Object3D;
  interactiveTargets: InteractiveTarget[];
  orbiters: OrbiterItem[];
  geometries: THREE.BufferGeometry[];
  updateCustom?: (t: number, scroll: number, hoveredLabel: string | null) => void;
}

export function buildSectionComposition(
  variant: string,
  mats: StudioMaterialSet,
  isMobile: boolean
): SectionComposition {
  const root = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const interactiveTargets: InteractiveTarget[] = [];
  const orbiters: OrbiterItem[] = [];
  let heroObject: THREE.Object3D = root;
  let updateCustom: SectionComposition['updateCustom'];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };

  const addInteractive = (object: THREE.Object3D, label: string) => {
    interactiveTargets.push({
      object,
      label,
      basePosition: object.position.clone(),
      baseScale: object.scale.x,
    });
  };

  if (variant === 'immersion') {
    // IMMERSION — INTERACTIVE INNOVATION WORKSPACE
    const workspace = new THREE.Group();
    heroObject = workspace;
    root.add(workspace);

    // Circular studio platform
    const platform = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(1.75, 1.85, 0.14, isMobile ? 24 : 44)),
      mats.cream
    );
    platform.position.y = -0.82;
    workspace.add(platform);

    // Central floating workstation / laptop
    const laptop = new THREE.Group();
    const base = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.15, 0.08, 0.78)),
      mats.ink
    );
    const screen = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.12, 0.72, 0.06)),
      mats.violet
    );
    screen.position.set(0, 0.36, -0.36);
    screen.rotation.x = -0.22;
    const screenGlass = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(0.98, 0.58)),
      mats.lavender
    );
    screenGlass.position.set(0, 0.36, -0.325);
    screenGlass.rotation.x = -0.22;
    laptop.add(base, screen, screenGlass);
    laptop.position.set(0, -0.25, 0);
    workspace.add(laptop);
    addInteractive(laptop, 'Central Studio');

    // Module 1: AI Lab (Neural Cluster)
    const aiLab = new THREE.Group();
    aiLab.position.set(-1.35, 0.55, 0.35);
    const aiCore = new THREE.Mesh(
      trackGeo(new THREE.IcosahedronGeometry(0.28, 0)),
      mats.violet
    );
    const aiRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.42, 0.025, 10, 36)),
      mats.lime
    );
    aiRing.rotation.x = Math.PI / 2.5;
    aiLab.add(aiCore, aiRing);
    workspace.add(aiLab);
    addInteractive(aiLab, 'AI Lab Module');

    // Module 2: Product Design (Layered UI Canvas)
    const designMod = new THREE.Group();
    designMod.position.set(1.38, 0.52, 0.25);
    const panelBack = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.68, 0.48, 0.05)),
      mats.peach
    );
    const panelFront = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.46, 0.32, 0.05)),
      mats.glass
    );
    panelFront.position.set(0.14, 0.1, 0.12);
    designMod.add(panelBack, panelFront);
    workspace.add(designMod);
    addInteractive(designMod, 'Product Design');

    // Module 3: Prototype Studio (Assembling Blocks)
    const protoMod = new THREE.Group();
    protoMod.position.set(0, 1.05, -0.35);
    const b1 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 0.28, 0.28)), mats.sage);
    b1.position.set(-0.18, 0, 0);
    const b2 = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.22, 0)), mats.lime);
    b2.position.set(0.18, 0.06, 0);
    protoMod.add(b1, b2);
    workspace.add(protoMod);
    addInteractive(protoMod, 'Prototype Studio');

    updateCustom = (t, _scroll, hovered) => {
      aiLab.rotation.y = t * 0.65;
      designMod.rotation.y = Math.sin(t * 0.8) * 0.25;
      protoMod.rotation.y = -t * 0.5;
      if (hovered === 'Prototype Studio') {
        b1.position.x = -0.11;
        b2.position.x = 0.11;
      } else {
        b1.position.x = -0.18 + Math.sin(t * 1.4) * 0.04;
        b2.position.x = 0.18 - Math.sin(t * 1.4) * 0.04;
      }
    };
  } else if (variant === 'startup-launch') {
    // STARTUP LAUNCHPAD — SHINY VENTURE CORE & MILESTONE PODIUM
    const venture = new THREE.Group();
    heroObject = venture;
    root.add(venture);

    // Sculpted iridescent violet torus-knot core inside a crystal-gloss sphere
    const knotCore = new THREE.Mesh(
      trackGeo(new THREE.TorusKnotGeometry(0.34, 0.105, 140, 28, 2, 3)),
      mats.shinyViolet
    );
    knotCore.position.y = 0.28;
    venture.add(knotCore);
    addInteractive(knotCore, 'Venture Core');

    const glassAura = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.72, 36, 36)),
      mats.crystal
    );
    glassAura.position.y = 0.28;
    venture.add(glassAura);

    // Three mirror-chrome & champagne-gold gyroscopic halo rings
    const haloSpecs = [
      { radius: 0.92, tube: 0.024, tiltX: Math.PI / 2.2, tiltY: 0.4, mat: mats.chrome },
      { radius: 1.14, tube: 0.028, tiltX: Math.PI / 2.6, tiltY: -0.5, mat: mats.champagneGold },
      { radius: 1.34, tube: 0.02, tiltX: Math.PI / 1.75, tiltY: 0.25, mat: mats.shinyViolet },
    ];
    haloSpecs.forEach((cfg) => {
      const halo = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(cfg.radius, cfg.tube, 24, 96)),
        cfg.mat
      );
      halo.position.y = 0.28;
      halo.rotation.set(cfg.tiltX, cfg.tiltY, 0);
      venture.add(halo);
    });

    // Circular two-tier chrome & champagne-gold launch podium base
    const podiumBase = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(1.16, 1.24, 0.08, 56)),
      mats.chrome
    );
    podiumBase.position.y = -0.96;
    const podiumInlay = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.92, 0.92, 0.09, 56)),
      mats.shinyViolet
    );
    podiumInlay.position.y = -0.955;
    const podiumRim = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.2, 0.024, 20, 84)),
      mats.champagneGold
    );
    podiumRim.rotation.x = Math.PI / 2;
    podiumRim.position.y = -0.92;
    venture.add(podiumBase, podiumInlay, podiumRim);

    // Seven ascending glossy capsule traction pillars with jewel cap pearls
    const pillarMats = [
      mats.chrome,
      mats.shinyViolet,
      mats.champagneGold,
      mats.lime,
      mats.champagneGold,
      mats.shinyViolet,
      mats.chrome,
    ];
    for (let i = 0; i < 7; i++) {
      const angle = ((i - 3) / 3) * 0.95;
      const arcR = 0.88;
      const x = Math.sin(angle) * arcR;
      const z = Math.cos(angle) * arcR * 0.55 - 0.1;
      const bodyLen = 0.12 + (3 - Math.abs(i - 3)) * 0.14;

      const pillarGroup = new THREE.Group();
      const cap = new THREE.Mesh(
        trackGeo(new THREE.CapsuleGeometry(0.068, bodyLen, 12, 24)),
        pillarMats[i]
      );
      const topBead = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.052, 20, 20)),
        i === 3 ? mats.champagneGold : mats.chrome
      );
      topBead.position.y = bodyLen / 2 + 0.11;
      pillarGroup.add(cap, topBead);
      pillarGroup.position.set(x, -0.88 + bodyLen / 2, z);
      venture.add(pillarGroup);
      addInteractive(pillarGroup, `Launch Stage ${i + 1}`);
    }

    // Four independent orbiting venture pearls
    const orbSpecs = [
      { radius: 1.05, speed: 0.72, phase: 0.3, yAmp: 0.32, size: 0.095, mat: mats.champagneGold, label: 'MVP Testing' },
      { radius: 1.28, speed: -0.52, phase: 2.1, yAmp: 0.38, size: 0.085, mat: mats.chrome, label: 'Co-Founder Match' },
      { radius: 1.18, speed: 0.44, phase: 4.2, yAmp: 0.25, size: 0.08, mat: mats.shinyViolet, label: 'Pitch Deck' },
      { radius: 0.95, speed: -0.85, phase: 5.4, yAmp: 0.22, size: 0.07, mat: mats.lime, label: 'Demo Day' },
    ];
    orbSpecs.forEach((o) => {
      const pearl = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(o.size, 24, 24)),
        o.mat
      );
      pearl.position.set(Math.cos(o.phase) * o.radius, 0.28, Math.sin(o.phase) * o.radius);
      root.add(pearl);
      orbiters.push({ object: pearl, radius: o.radius, speed: o.speed, phase: o.phase, yAmp: o.yAmp, tilt: 0.2 });
      addInteractive(pearl, o.label);
    });
  } else if (variant === 'national-core-committee') {
    // NATIONAL CORE COMMITTEE — LEADERSHIP CONSTELLATION
    const constellation = new THREE.Group();
    heroObject = constellation;
    root.add(constellation);

    const core = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.4, 28, 28)), mats.violet);
    constellation.add(core);
    addInteractive(core, 'Council Core');

    const positions = [
      [-1.35, 0.65, 0.25],
      [1.35, 0.55, -0.2],
      [-1.05, -0.82, -0.35],
      [1.1, -0.78, 0.35],
      [0, 1.3, -0.25],
      [0, -1.25, 0.2],
    ];
    const nodeMats = [mats.peach, mats.sage, mats.lavender, mats.lime, mats.peach, mats.sage];
    positions.forEach(([x, y, z], i) => {
      const node = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.21, 22, 22)), nodeMats[i]);
      node.position.set(x, y, z);
      constellation.add(node);
      addInteractive(node, `Chapter Node ${i + 1}`);
      const line = new THREE.Line(
        trackGeo(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(x, y, z)])),
        mats.line
      );
      constellation.add(line);
    });

    const halo = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.7, 0.024, 12, 64)), mats.violet);
    halo.rotation.x = Math.PI / 2.6;
    constellation.add(halo);
  } else if (variant === 'mind-nutrients') {
    // MIND NUTRIENTS — SHINY OPEN WISDOM CODEX & CRYSTAL INSIGHT
    const wisdom = new THREE.Group();
    heroObject = wisdom;
    root.add(wisdom);

    // Open hardcover codex tilted forward gently
    const codex = new THREE.Group();
    codex.position.set(0, -0.22, 0);
    codex.rotation.set(0.28, 0, 0);

    const spineRod = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.05, 0.05, 0.92, 20)),
      mats.champagneGold
    );
    const leftCover = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.76, 0.94, 0.06, 3, 0.03)),
      mats.shinyViolet
    );
    leftCover.position.set(-0.39, 0, -0.06);
    leftCover.rotation.y = 0.28;

    const rightCover = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.76, 0.94, 0.06, 3, 0.03)),
      mats.shinyViolet
    );
    rightCover.position.set(0.39, 0, -0.06);
    rightCover.rotation.y = -0.28;

    const leftPage = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.66, 0.84, 0.05, 3, 0.02)),
      mats.cream
    );
    leftPage.position.set(-0.37, 0, -0.01);
    leftPage.rotation.y = 0.28;

    const rightPage = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.66, 0.84, 0.05, 3, 0.02)),
      mats.cream
    );
    rightPage.position.set(0.37, 0, -0.01);
    rightPage.rotation.y = -0.28;

    // Subtle raised editorial bars on pages
    const leftBar = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.42, 0.14, 0.03, 2, 0.01)),
      mats.peach
    );
    leftBar.position.set(-0.37, 0.18, 0.03);
    leftBar.rotation.y = 0.28;

    const rightBar = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.42, 0.14, 0.03, 2, 0.01)),
      mats.lavender
    );
    rightBar.position.set(0.37, 0.18, 0.03);
    rightBar.rotation.y = -0.28;

    codex.add(spineRod, leftCover, rightCover, leftPage, rightPage, leftBar, rightBar);
    wisdom.add(codex);
    addInteractive(codex, 'Wisdom Codex');

    // Levitating shiny glass & gold Idea Lightbulb above the open book
    const ideaBulb = new THREE.Group();
    ideaBulb.position.set(0, 0.54, 0.08);

    const bulbGlobe = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.29, 32, 32)),
      mats.crystal
    );
    bulbGlobe.position.y = 0.08;

    const bulbCore = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.11, 0.026, 16, 48)),
      mats.flameGold
    );
    bulbCore.position.y = 0.08;

    const bulbCenterSpark = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.065, 20, 20)),
      mats.flameAmber
    );
    bulbCenterSpark.position.y = 0.08;

    const bulbNeck = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.12, 0.095, 0.14, 28)),
      mats.chrome
    );
    bulbNeck.position.y = -0.17;

    const bulbCap = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.1, 0.02, 14, 40)),
      mats.champagneGold
    );
    bulbCap.rotation.x = Math.PI / 2;
    bulbCap.position.y = -0.24;

    ideaBulb.add(bulbGlobe, bulbCore, bulbCenterSpark, bulbNeck, bulbCap);
    wisdom.add(ideaBulb);
    addInteractive(ideaBulb, 'Idea Spark');

    // Matching two-tier chrome & violet podium base
    const podiumBase = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(1.12, 1.2, 0.08, 56)),
      mats.chrome
    );
    podiumBase.position.y = -0.96;
    const podiumInlay = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.88, 0.88, 0.09, 56)),
      mats.shinyViolet
    );
    podiumInlay.position.y = -0.955;
    const podiumRim = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.16, 0.022, 20, 84)),
      mats.champagneGold
    );
    podiumRim.rotation.x = Math.PI / 2;
    podiumRim.position.y = -0.92;
    wisdom.add(podiumBase, podiumInlay, podiumRim);

    // Four orbiting insight pearls
    const orbSpecs = [
      { radius: 1.22, speed: 0.62, phase: 0.4, yAmp: 0.34, size: 0.085, mat: mats.champagneGold, label: 'Mental Model' },
      { radius: 1.34, speed: -0.48, phase: 2.1, yAmp: 0.38, size: 0.075, mat: mats.chrome, label: 'Playbook' },
      { radius: 1.16, speed: 0.54, phase: 3.9, yAmp: 0.28, size: 0.08, mat: mats.shinyViolet, label: 'Field Note' },
      { radius: 1.28, speed: -0.6, phase: 5.3, yAmp: 0.3, size: 0.07, mat: mats.flameGold, label: 'Daily Insight' },
    ];
    orbSpecs.forEach((o) => {
      const pearl = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(o.size, 22, 22)),
        o.mat
      );
      pearl.position.set(Math.cos(o.phase) * o.radius, 0.22, Math.sin(o.phase) * o.radius);
      root.add(pearl);
      orbiters.push({ object: pearl, radius: o.radius, speed: o.speed, phase: o.phase, yAmp: o.yAmp, tilt: 0.24 });
      addInteractive(pearl, o.label);
    });
  } else if (variant === 'circle-matches') {
    // CIRCLE MATCHES — INTERCONNECTED HUMAN NETWORK
    const net = new THREE.Group();
    heroObject = net;
    root.add(net);

    const r1 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.2, 0.032, 14, 60)), mats.violet);
    r1.rotation.set(Math.PI / 3, 0.35, 0);
    const r2 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.2, 0.032, 14, 60)), mats.peach);
    r2.rotation.set(-Math.PI / 3, -0.35, 0);
    net.add(r1, r2);

    const peerA = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.32, 24, 24)), mats.sage);
    peerA.position.set(-0.72, 0.14, 0.22);
    const peerB = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.32, 24, 24)), mats.violet);
    peerB.position.set(0.72, -0.14, -0.22);
    const peerC = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.24, 22, 22)), mats.lime);
    peerC.position.set(0, 0.78, 0.1);
    net.add(peerA, peerB, peerC);
    addInteractive(peerA, 'Peer Circle A');
    addInteractive(peerB, 'Peer Circle B');
    addInteractive(peerC, 'Shared Match');

    const link = new THREE.Line(
      trackGeo(new THREE.BufferGeometry().setFromPoints([peerA.position, peerC.position, peerB.position])),
      mats.line
    );
    net.add(link);
  } else if (variant === 'streak-arena') {
    // STREAK ARENA — SCULPTED 3D STREAK FLAME & ARENA PODIUM
    const arena = new THREE.Group();
    heroObject = arena;
    root.add(arena);

    // Classic asymmetric S-curved flame silhouette via Bezier Shape + smooth rounded bevels
    const buildFlameGeo = (scale: number, depth: number, bevel: number) => {
      const s = new THREE.Shape();
      s.moveTo(0, -0.58 * scale);
      s.bezierCurveTo(
        0.48 * scale,
        -0.58 * scale,
        0.64 * scale,
        -0.12 * scale,
        0.36 * scale,
        0.3 * scale
      );
      s.bezierCurveTo(
        0.22 * scale,
        0.52 * scale,
        0.16 * scale,
        0.74 * scale,
        0.04 * scale,
        0.96 * scale
      );
      s.bezierCurveTo(
        -0.06 * scale,
        0.68 * scale,
        -0.14 * scale,
        0.54 * scale,
        -0.28 * scale,
        0.4 * scale
      );
      s.bezierCurveTo(
        -0.2 * scale,
        0.52 * scale,
        -0.2 * scale,
        0.66 * scale,
        -0.3 * scale,
        0.74 * scale
      );
      s.bezierCurveTo(
        -0.64 * scale,
        0.34 * scale,
        -0.56 * scale,
        -0.58 * scale,
        0,
        -0.58 * scale
      );

      const geo = new THREE.ExtrudeGeometry(s, {
        depth,
        bevelEnabled: true,
        bevelThickness: bevel,
        bevelSize: bevel * 0.85,
        bevelSegments: 12,
        curveSegments: 32,
      });
      geo.center();
      return trackGeo(geo);
    };

    // Main glossy amber-orange flame body
    const outerFlame = new THREE.Mesh(
      buildFlameGeo(1.0, 0.14, 0.14),
      mats.flameAmber
    );
    outerFlame.position.set(0, 0.14, 0);
    arena.add(outerFlame);
    addInteractive(outerFlame, 'Daily Streak Flame');

    // Radiant golden inner flame core (front & back relief for 360° depth)
    const innerFlameFront = new THREE.Mesh(
      buildFlameGeo(0.56, 0.1, 0.09),
      mats.flameGold
    );
    innerFlameFront.position.set(0.02, -0.04, 0.15);
    const innerFlameBack = new THREE.Mesh(
      buildFlameGeo(0.56, 0.1, 0.09),
      mats.flameGold
    );
    innerFlameBack.position.set(0.02, -0.04, -0.15);
    arena.add(innerFlameFront, innerFlameBack);
    addInteractive(innerFlameFront, 'Streak Heart');

    // Frosted crystal aura shell wrapping the flame
    const crystalShell = new THREE.Mesh(
      buildFlameGeo(1.16, 0.22, 0.18),
      mats.crystal
    );
    crystalShell.position.set(0, 0.14, 0);
    arena.add(crystalShell);

    // Two sleek angled orbital rings matching Startup Launch aesthetic
    const ring1 = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.06, 0.024, 20, 88)),
      mats.chrome
    );
    ring1.position.y = 0.14;
    ring1.rotation.set(Math.PI / 2.25, 0.35, 0);

    const ring2 = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.26, 0.022, 20, 88)),
      mats.champagneGold
    );
    ring2.position.y = 0.14;
    ring2.rotation.set(Math.PI / 2.55, -0.45, 0);
    arena.add(ring1, ring2);

    // Matching two-tier chrome & violet podium base with glowing ember rim
    const podiumBase = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(1.14, 1.22, 0.08, 56)),
      mats.chrome
    );
    podiumBase.position.y = -0.96;
    const podiumInlay = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.9, 0.9, 0.09, 56)),
      mats.shinyViolet
    );
    podiumInlay.position.y = -0.955;
    const podiumRim = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.18, 0.024, 20, 84)),
      mats.flameAmber
    );
    podiumRim.rotation.x = Math.PI / 2;
    podiumRim.position.y = -0.92;
    arena.add(podiumBase, podiumInlay, podiumRim);

    // Four floating jewel ember pearls orbiting the flame
    const emberSpecs = [
      { radius: 1.06, speed: 0.78, phase: 0.3, yAmp: 0.34, size: 0.085, mat: mats.flameGold, label: '7-Day Ember' },
      { radius: 1.26, speed: -0.58, phase: 2.0, yAmp: 0.4, size: 0.08, mat: mats.flameAmber, label: '30-Day Streak' },
      { radius: 0.95, speed: 0.65, phase: 3.8, yAmp: 0.28, size: 0.07, mat: mats.chrome, label: 'Focus Pod' },
      { radius: 1.18, speed: -0.48, phase: 5.1, yAmp: 0.3, size: 0.075, mat: mats.shinyViolet, label: 'Sunday Ship' },
    ];
    emberSpecs.forEach((e) => {
      const spark = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(e.size, 24, 24)),
        e.mat
      );
      spark.position.set(Math.cos(e.phase) * e.radius, 0.14, Math.sin(e.phase) * e.radius);
      root.add(spark);
      orbiters.push({ object: spark, radius: e.radius, speed: e.speed, phase: e.phase, yAmp: e.yAmp, tilt: 0.22 });
      addInteractive(spark, e.label);
    });
  } else if (variant === 'event-gallery') {
    // EVENT GALLERY — SHINY 3D PICTURE-FRAME & SNAPSHOT SHOWCASE
    const gallery = new THREE.Group();
    heroObject = gallery;
    root.add(gallery);

    // Centerpiece: Rounded chrome & champagne-gold museum frame matching the Event Gallery icon
    const centerGroup = new THREE.Group();
    centerGroup.position.y = 0.16;

    const outerFrame = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(1.48, 1.06, 0.14, 4, 0.07)),
      mats.chrome
    );
    const goldBezel = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(1.3, 0.88, 0.155, 3, 0.04)),
      mats.champagneGold
    );
    const artCanvas = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(1.18, 0.76, 0.17, 3, 0.03)),
      mats.lavender
    );
    const glassCover = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(1.24, 0.82, 0.22, 3, 0.04)),
      mats.crystal
    );

    // Sculpted 3D mountain & sun motif inside the frame (front & back relief)
    const sunOrb = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.125, 24, 24)),
      mats.flameGold
    );
    sunOrb.position.set(0.28, 0.17, 0.095);
    const sunOrbBack = sunOrb.clone();
    sunOrbBack.position.z = -0.095;

    const peakMain = new THREE.Mesh(
      trackGeo(new THREE.ConeGeometry(0.28, 0.42, 4)),
      mats.shinyViolet
    );
    peakMain.rotation.y = Math.PI / 4;
    peakMain.scale.set(1.15, 1, 0.32);
    peakMain.position.set(-0.14, -0.14, 0.09);
    const peakMainBack = peakMain.clone();
    peakMainBack.position.z = -0.09;

    const peakSub = new THREE.Mesh(
      trackGeo(new THREE.ConeGeometry(0.22, 0.3, 4)),
      mats.champagneGold
    );
    peakSub.rotation.y = Math.PI / 4;
    peakSub.scale.set(1.1, 1, 0.32);
    peakSub.position.set(0.18, -0.2, 0.09);
    const peakSubBack = peakSub.clone();
    peakSubBack.position.z = -0.09;

    centerGroup.add(
      outerFrame,
      goldBezel,
      artCanvas,
      glassCover,
      sunOrb,
      sunOrbBack,
      peakMain,
      peakMainBack,
      peakSub,
      peakSubBack
    );
    gallery.add(centerGroup);
    addInteractive(centerGroup, 'Event Gallery Frame');

    // Two fanned glossy snapshot cards flanking the centerpiece
    const leftSnap = new THREE.Group();
    const leftBase = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.72, 0.56, 0.07, 3, 0.04)),
      mats.cream
    );
    const leftArt = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.58, 0.42, 0.085, 2, 0.02)),
      mats.peach
    );
    leftSnap.add(leftBase, leftArt);
    leftSnap.position.set(-1.18, 0.36, -0.26);
    leftSnap.rotation.set(0.08, 0.42, -0.1);

    const rightSnap = new THREE.Group();
    const rightBase = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.72, 0.56, 0.07, 3, 0.04)),
      mats.cream
    );
    const rightArt = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.58, 0.42, 0.085, 2, 0.02)),
      mats.sage
    );
    rightSnap.add(rightBase, rightArt);
    rightSnap.position.set(1.18, -0.14, -0.22);
    rightSnap.rotation.set(-0.06, -0.42, 0.1);

    gallery.add(leftSnap, rightSnap);
    addInteractive(leftSnap, 'Conclave Album');
    addInteractive(rightSnap, 'Chapter Highlights');

    // Circular chrome & champagne-gold gallery podium base
    const podiumBase = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(1.12, 1.2, 0.08, 56)),
      mats.chrome
    );
    podiumBase.position.y = -0.96;
    const podiumInlay = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.88, 0.88, 0.09, 56)),
      mats.shinyViolet
    );
    podiumInlay.position.y = -0.955;
    const podiumRim = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.16, 0.022, 20, 84)),
      mats.champagneGold
    );
    podiumRim.rotation.x = Math.PI / 2;
    podiumRim.position.y = -0.92;
    gallery.add(podiumBase, podiumInlay, podiumRim);

    // Three orbiting jewel spheres around the gallery frame
    const orbSpecs = [
      { radius: 1.24, speed: 0.65, phase: 0.4, yAmp: 0.32, size: 0.085, mat: mats.champagneGold, label: 'Live Reel' },
      { radius: 1.36, speed: -0.48, phase: 2.5, yAmp: 0.36, size: 0.075, mat: mats.shinyViolet, label: 'Summit Clip' },
      { radius: 1.16, speed: 0.52, phase: 4.5, yAmp: 0.28, size: 0.07, mat: mats.chrome, label: 'Photo Archive' },
    ];
    orbSpecs.forEach((o) => {
      const pearl = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(o.size, 22, 22)),
        o.mat
      );
      pearl.position.set(Math.cos(o.phase) * o.radius, 0.16, Math.sin(o.phase) * o.radius);
      root.add(pearl);
      orbiters.push({ object: pearl, radius: o.radius, speed: o.speed, phase: o.phase, yAmp: o.yAmp, tilt: 0.22 });
      addInteractive(pearl, o.label);
    });
  } else if (variant === 'announcements') {
    // ANNOUNCEMENTS — SHINY 3D MEGAPHONE & BROADCAST DISPATCH SCULPTURE
    const dispatch = new THREE.Group();
    heroObject = dispatch;
    root.add(dispatch);

    // Sculpted 3D megaphone tilted cleanly toward the viewer
    const megaphone = new THREE.Group();
    megaphone.position.set(-0.08, 0.22, 0);
    megaphone.rotation.set(0.08, -0.32, 0.18);

    const hornBody = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.46, 0.14, 0.82, 44)),
      mats.chrome
    );
    hornBody.rotation.z = -Math.PI / 2;

    const hornLip = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.46, 0.03, 20, 72)),
      mats.champagneGold
    );
    hornLip.rotation.y = Math.PI / 2;
    hornLip.position.x = 0.41;

    const rearCap = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.16, 24, 24)),
      mats.shinyViolet
    );
    rearCap.position.x = -0.42;

    const gripHandle = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.14, 0.36, 0.11, 3, 0.04)),
      mats.shinyViolet
    );
    gripHandle.position.set(-0.18, -0.3, 0);
    gripHandle.rotation.z = -0.22;

    const soundOrb = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.13, 24, 24)),
      mats.flameGold
    );
    soundOrb.position.x = 0.42;

    // Three radiating sound-wave arcs from the megaphone mouth
    const wave1 = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.32, 0.018, 16, 48, Math.PI * 0.65)),
      mats.champagneGold
    );
    wave1.position.x = 0.58;
    wave1.rotation.z = -Math.PI * 0.325;

    const wave2 = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.48, 0.016, 16, 56, Math.PI * 0.65)),
      mats.flameAmber
    );
    wave2.position.x = 0.72;
    wave2.rotation.z = -Math.PI * 0.325;

    const wave3 = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.64, 0.014, 16, 64, Math.PI * 0.65)),
      mats.crystal
    );
    wave3.position.x = 0.86;
    wave3.rotation.z = -Math.PI * 0.325;

    megaphone.add(
      hornBody,
      hornLip,
      rearCap,
      gripHandle,
      soundOrb,
      wave1,
      wave2,
      wave3
    );
    dispatch.add(megaphone);
    addInteractive(megaphone, 'National Broadcast');

    // Two floating dispatch bulletin cards
    const cardA = new THREE.Group();
    const cardABase = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.66, 0.48, 0.06, 3, 0.03)),
      mats.cream
    );
    const cardABar = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.54, 0.14, 0.075, 2, 0.02)),
      mats.peach
    );
    cardABar.position.y = 0.11;
    cardA.add(cardABase, cardABar);
    cardA.position.set(-1.16, 0.42, -0.24);
    cardA.rotation.set(0.08, 0.4, -0.08);

    const cardB = new THREE.Group();
    const cardBBase = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.66, 0.48, 0.06, 3, 0.03)),
      mats.cream
    );
    const cardBBar = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.54, 0.14, 0.075, 2, 0.02)),
      mats.lavender
    );
    cardBBar.position.y = 0.11;
    cardB.add(cardBBase, cardBBar);
    cardB.position.set(1.16, -0.18, -0.22);
    cardB.rotation.set(-0.06, -0.4, 0.08);

    dispatch.add(cardA, cardB);
    addInteractive(cardA, 'Live Dispatch');
    addInteractive(cardB, 'Grant Window');

    // Circular chrome & violet podium base
    const podiumBase = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(1.12, 1.2, 0.08, 56)),
      mats.chrome
    );
    podiumBase.position.y = -0.96;
    const podiumInlay = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.88, 0.88, 0.09, 56)),
      mats.shinyViolet
    );
    podiumInlay.position.y = -0.955;
    const podiumRim = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.16, 0.022, 20, 84)),
      mats.champagneGold
    );
    podiumRim.rotation.x = Math.PI / 2;
    podiumRim.position.y = -0.92;
    dispatch.add(podiumBase, podiumInlay, podiumRim);

    // Three orbiting alert pearls
    const orbSpecs = [
      { radius: 1.24, speed: 0.7, phase: 0.5, yAmp: 0.3, size: 0.082, mat: mats.flameGold, label: 'Priority Alert' },
      { radius: 1.34, speed: -0.5, phase: 2.6, yAmp: 0.34, size: 0.075, mat: mats.champagneGold, label: 'Fellowship Drop' },
      { radius: 1.15, speed: 0.55, phase: 4.6, yAmp: 0.26, size: 0.07, mat: mats.chrome, label: 'Chapter Update' },
    ];
    orbSpecs.forEach((o) => {
      const pearl = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(o.size, 22, 22)),
        o.mat
      );
      pearl.position.set(Math.cos(o.phase) * o.radius, 0.2, Math.sin(o.phase) * o.radius);
      root.add(pearl);
      orbiters.push({ object: pearl, radius: o.radius, speed: o.speed, phase: o.phase, yAmp: o.yAmp, tilt: 0.2 });
      addInteractive(pearl, o.label);
    });
  } else if (variant === 'impact-brand') {
    // IMPACT & BRAND — CREATIVE IDENTITY COMPOSITION
    const brand = new THREE.Group();
    heroObject = brand;
    root.add(brand);

    const monolith = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.65, 1.35, 0.22)), mats.ink);
    const pill = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.24, 0.55, 8, 20)), mats.lime);
    pill.position.set(0.82, 0.22, 0.28);
    const sphere = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.32, 24, 24)), mats.violet);
    sphere.position.set(-0.82, -0.22, 0.28);
    brand.add(monolith, pill, sphere);
    addInteractive(monolith, 'Identity Core');
    addInteractive(pill, 'Growth Emblem');
    addInteractive(sphere, 'Brand Orbit');
  } else {
    // HOME LOUNGE — FLOATING JOURNAL & GOLDEN RIBBON SPIRE
    const universe = new THREE.Group();
    heroObject = universe;
    root.add(universe);

    // Floating angled 3D hardcover journal centerpiece
    const bookGroup = new THREE.Group();
    bookGroup.position.set(0, 0.22, 0);
    bookGroup.rotation.set(0.22, -0.35, -0.14);

    const coverFront = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.92, 1.18, 0.06, 4, 0.03)),
      mats.shinyViolet
    );
    coverFront.position.z = 0.095;

    const coverBack = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.92, 1.18, 0.06, 4, 0.03)),
      mats.shinyViolet
    );
    coverBack.position.z = -0.095;

    const spineBand = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.12, 1.19, 0.26, 4, 0.04)),
      mats.champagneGold
    );
    spineBand.position.x = -0.44;

    const pageBlock = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.84, 1.1, 0.14, 3, 0.02)),
      mats.cream
    );
    pageBlock.position.x = 0.02;

    // Raised golden emblem medallion on cover front & back
    const crestFront = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.18, 0.18, 0.03, 32)),
      mats.flameGold
    );
    crestFront.rotation.x = Math.PI / 2;
    crestFront.position.set(0.04, 0.12, 0.13);

    const crestBack = crestFront.clone();
    crestBack.position.z = -0.13;

    // Floating bookmark ribbon extending cleanly from bottom
    const bookmark = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.1, 0.34, 0.025, 2, 0.01)),
      mats.flameAmber
    );
    bookmark.position.set(0.18, -0.66, 0.02);
    bookmark.rotation.z = 0.08;

    bookGroup.add(
      coverFront,
      coverBack,
      spineBand,
      pageBlock,
      crestFront,
      crestBack,
      bookmark
    );
    universe.add(bookGroup);
    addInteractive(bookGroup, 'Open Journal');

    // Sleek sculpted chrome & gold spiral ring framing the book
    const spiralRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.14, 0.024, 20, 88)),
      mats.chrome
    );
    spiralRing.position.y = 0.2;
    spiralRing.rotation.set(Math.PI / 2.3, 0.32, 0);
    universe.add(spiralRing);

    // Matching two-tier chrome & violet circular podium base
    const podiumBase = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(1.12, 1.2, 0.08, 56)),
      mats.chrome
    );
    podiumBase.position.y = -0.96;
    const podiumInlay = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.88, 0.88, 0.09, 56)),
      mats.shinyViolet
    );
    podiumInlay.position.y = -0.955;
    const podiumRim = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.16, 0.022, 20, 84)),
      mats.champagneGold
    );
    podiumRim.rotation.x = Math.PI / 2;
    podiumRim.position.y = -0.92;
    universe.add(podiumBase, podiumInlay, podiumRim);

    // Four orbiting jewel spheres (Speak, Connect, Lead, Create)
    const orbSpecs = [
      { radius: 1.14, speed: 0.68, phase: 0.2, yAmp: 0.3, size: 0.088, mat: mats.flameGold, label: 'Speak' },
      { radius: 1.26, speed: -0.52, phase: 1.8, yAmp: 0.34, size: 0.08, mat: mats.chrome, label: 'Connect' },
      { radius: 1.18, speed: 0.56, phase: 3.4, yAmp: 0.28, size: 0.084, mat: mats.shinyViolet, label: 'Lead' },
      { radius: 1.22, speed: -0.64, phase: 5.0, yAmp: 0.32, size: 0.076, mat: mats.champagneGold, label: 'Create' },
    ];
    orbSpecs.forEach((o) => {
      const orb = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(o.size, 24, 24)),
        o.mat
      );
      orb.position.set(Math.cos(o.phase) * o.radius, 0.2, Math.sin(o.phase) * o.radius);
      root.add(orb);
      orbiters.push({ object: orb, radius: o.radius, speed: o.speed, phase: o.phase, yAmp: o.yAmp, tilt: 0.22 });
      addInteractive(orb, o.label);
    });
  }

  return {
    root,
    heroObject,
    interactiveTargets,
    orbiters,
    geometries,
    updateCustom,
  };
}
