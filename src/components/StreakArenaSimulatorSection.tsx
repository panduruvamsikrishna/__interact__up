import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Copy,
  Crosshair,
  RotateCcw,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { DESTINATION_CONTENT } from '../config/destinationContent';
import { useBookReader } from './book/BookReaderProvider';
import { ScrollReveal } from './motion/ScrollReveal';
import { useSound } from '../controllers/SoundController';

interface StreakTier {
  id: string;
  label: string;
  badge: string;
  dotColor: string;
}

const STREAK_TIERS: StreakTier[] = [
  { id: 'gold-1', label: 'GOLD 1', badge: 'Gold Medal Level 1 (Max)', dotColor: '#6D4AFF' },
  { id: 'gold-2', label: 'GOLD 2', badge: 'Gold Medal Level 2', dotColor: '#F59E0B' },
  { id: 'silver-1', label: 'SILVER 1', badge: 'Silver Medal Level 1', dotColor: '#94A3B8' },
  { id: 'silver-2', label: 'SILVER 2', badge: 'Silver Medal Level 2', dotColor: '#CBD5E1' },
  { id: 'bronze-1', label: 'BRONZE 1', badge: 'Bronze Medal Level 1', dotColor: '#D97706' },
  { id: 'bronze-2', label: 'BRONZE 2', badge: 'Bronze Medal Level 2', dotColor: '#B45309' },
];

interface AccomplishmentTheme {
  id: string;
  label: string;
  formatPost: (win: string, levelLabel: string, streak: number) => string;
}

const ACCOMPLISHMENT_THEMES: AccomplishmentTheme[] = [
  {
    id: 'case-study',
    label: 'Solved a corporate case study casing challenge',
    formatPost: (win, levelLabel, streak) =>
      [
        `Stepping outside textbook theory and into real-world problem solving with @InteractUp.`,
        ``,
        `This week's milestone (${levelLabel} • ${streak}-win streak): ${win}`,
        ``,
        `Collaborating in a timed casing squad taught me how fast structured thinking, clear communication, and peer feedback turn ambiguous prompts into sharp recommendations.`,
        ``,
        `Grateful for a community where students push each other to execute, not just watch. #InteractUp #CaseStudy #StudentLeadership #Growth`,
      ].join('\n'),
  },
  {
    id: 'stage-fear',
    label: 'Conquered stage fear in a 2-minute impromptu debate',
    formatPost: (win, levelLabel, streak) =>
      [
        `You don't have to be great to start—you just have to start to be great.`,
        ``,
        `Big personal win inside the @InteractUp Speak Booth (${levelLabel} • ${streak}-win streak): ${win}`,
        ``,
        `Two minutes on the clock with zero rehearsed notes felt intimidating at first, but supportive peer feedback made all the difference. Confidence is a muscle built one round at a time.`,
        ``,
        `#InteractUp #PublicSpeaking #ImpromptuDebate #Confidence`,
      ].join('\n'),
  },
  {
    id: 'buildathon',
    label: 'Shipped a live prototype in 48-hour buildathon',
    formatPost: (win, levelLabel, streak) =>
      [
        `From blank canvas to a working demo in 48 hours with my @InteractUp cohort.`,
        ``,
        `What we shipped (${levelLabel} • ${streak}-win streak): ${win}`,
        ``,
        `Nothing beats the energy of late-night debugging, live usability critiques, and shipping something tangible alongside builders across chapters.`,
        ``,
        `#InteractUp #BuildInPublic #StudentBuilders #ProductDesign`,
      ].join('\n'),
  },
  {
    id: 'mock-press',
    label: 'Led a campus chapter event or Mock Press',
    formatPost: (win, levelLabel, streak) =>
      [
        `Leadership is learned on your feet—especially when the room asks tough questions.`,
        ``,
        `Proud to share a milestone from @InteractUp (${levelLabel} • ${streak}-win streak): ${win}`,
        ``,
        `Handling live cross-examination and coordinating with student chapters across cities sharpened my composure, empathy, and storytelling.`,
        ``,
        `#InteractUp #CampusLeadership #MockPress #Community`,
      ].join('\n'),
  },
];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

const MOTIVATIONAL_WINS = [
  'UNSTOPPABLE! Consistency turns small sparks into mastery.',
  'FEAR CONQUERED! Every bold shot builds unshakable confidence.',
  'NEXT LEVEL! Champions show up even when the wind pushes back.',
  'MOMENTUM LOCKED! You are outgrowing yesterday’s limits.',
  'PRECISION & GRIT! Keep lighting the path forward.',
];

export const StreakArenaSimulatorSection: React.FC = () => {
  const { playSound } = useSound();
  const { openBook } = useBookReader();
  const guideBooks = DESTINATION_CONTENT['streak-arena'].cards;
  const [guideOpen, setGuideOpen] = useState(false);

  // Tier index: 5 = BRONZE 2 (start), 0 = GOLD 1 (max)
  const [tierIdx, setTierIdx] = useState<number>(5);
  const [winStreak, setWinStreak] = useState<number>(0);
  const [feed, setFeed] = useState<
    { id: number; type: 'win' | 'lose' | 'reset'; text: string }[]
  >([
    {
      id: 1,
      type: 'reset',
      text: 'READY: Pull back the slingshot orb and hit the Victory Target—or use Win/Lose controls.',
    },
  ]);

  // LinkedIn Portfolio Builder state
  const [selectedThemeId, setSelectedThemeId] = useState<string>(
    ACCOMPLISHMENT_THEMES[0].id
  );
  const [winSentence, setWinSentence] = useState<string>(
    'I finally conquered my stage fear and spoke for 2 minutes straight without hesitation!'
  );
  const [generatedPost, setGeneratedPost] = useState<string>('');
  const [copiedPost, setCopiedPost] = useState<boolean>(false);

  // Slingshot aim controls (synced with drag & sliders)
  const [launchAngle, setLaunchAngle] = useState<number>(42);
  const [launchPower, setLaunchPower] = useState<number>(78);
  const launchTriggerRef = useRef<(() => void) | null>(null);
  const angleRef = useRef<number>(42);
  const powerRef = useRef<number>(78);
  angleRef.current = launchAngle;
  powerRef.current = launchPower;

  const currentTier = STREAK_TIERS[tierIdx];

  const pushFeed = useCallback(
    (type: 'win' | 'lose' | 'reset', text: string) => {
      setFeed((prev) => [{ id: Date.now() + Math.random(), type, text }, ...prev].slice(0, 12));
    },
    []
  );

  const handleWinMatch = useCallback(
    (source: 'button' | 'slingshot' = 'button') => {
      playSound('achievement');
      setWinStreak((prevStreak) => {
        const nextStreak = prevStreak + 1;
        setTierIdx((prevTier) => {
          const nextTier = Math.max(0, prevTier - 1);
          const tierName = STREAK_TIERS[nextTier].label;
          const prefix = source === 'slingshot' ? 'DIRECT HIT! ' : '';
          if (nextTier === 0 && prevTier === 0) {
            pushFeed(
              'win',
              `${prefix}WIN: Excellent! Win streak continues at maximum level: ${tierName}. Streak: ${nextStreak}`
            );
          } else {
            pushFeed(
              'win',
              `${prefix}WIN: Promoted to ${tierName}! Win Streak: ${nextStreak}`
            );
          }
          return nextTier;
        });
        return nextStreak;
      });
    },
    [playSound, pushFeed]
  );

  const handleLoseMatch = useCallback(
    (source: 'button' | 'slingshot' = 'button') => {
      playSound('errorGentle');
      setWinStreak(0);
      setTierIdx((curr) => {
        const tierName = STREAK_TIERS[curr].label;
        const prefix = source === 'slingshot' ? 'MISSED TARGET! ' : '';
        pushFeed(
          'lose',
          `${prefix}PAUSE: Streak paused at ${tierName}. Your rank is safely preserved!`
        );
        return curr;
      });
    },
    [playSound, pushFeed]
  );

  const handleReset = useCallback(() => {
    playSound('tabSwitch');
    setTierIdx(5);
    setWinStreak(0);
    pushFeed('reset', 'RESET: Returned to Bronze 2. Ready for a fresh climb!');
  }, [playSound, pushFeed]);

  // =========================================================================
  // ANGRY-BIRDS-STYLE 2D PHYSICS SLINGSHOT MINI-GAME
  // =========================================================================
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const winRef = useRef(handleWinMatch);
  const loseRef = useRef(handleLoseMatch);
  winRef.current = handleWinMatch;
  loseRef.current = handleLoseMatch;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 760;
    const H = 330;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const ANCHOR_X = 118;
    const ANCHOR_Y = 212;
    const MAX_PULL = 90;
    const GRAVITY = 520; // px/s^2
    const LAUNCH_SPEED_MAX = 720;
    const GROUND_Y = 286;

    // Beacon Tower Socket on Right Cliff
    const TOWER_X = 626;
    const SOCKET_X = TOWER_X;
    const SOCKET_Y = 128;
    const SOCKET_R = 23;

    // Floating Doubt Barrier between cliffs
    const OBSTACLE_X = 375;
    const OBSTACLE_Y = 188;
    const OBSTACLE_W = 30;
    const OBSTACLE_H = 88;

    // Atmospheric drifting clouds
    const clouds = [
      { x: 90, y: 64, scale: 1.05, speed: 9, alpha: 0.72 },
      { x: 280, y: 44, scale: 0.85, speed: 6.5, alpha: 0.55 },
      { x: 470, y: 74, scale: 1.15, speed: 11, alpha: 0.65 },
      { x: 650, y: 52, scale: 0.9, speed: 7.5, alpha: 0.5 },
    ];

    let orbX = ANCHOR_X;
    let orbY = ANCHOR_Y;
    let vx = 0;
    let vy = 0;
    let state: 'ready' | 'dragging' | 'flying' | 'cooldown' = 'ready';
    let cooldownTimer = 0;
    let beaconLitTimer = 0;
    let shockwaveR = 0;
    let shockwaveAlpha = 0;
    let floatText = '';
    let floatY = SOCKET_Y;
    let floatAlpha = 0;
    let bannerText = '';
    let bannerSubtext = '';
    let bannerColor = '#171815';
    let bannerAlpha = 0;
    let winQuoteIdx = 0;
    const particles: Particle[] = [];
    const trail: { x: number; y: number }[] = [];

    const spawnBurst = (cx: number, cy: number, colors: string[], count: number) => {
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const spd = 70 + Math.random() * 200;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 45,
          life: 0,
          maxLife: 0.7 + Math.random() * 0.35,
          color: colors[i % colors.length],
          size: 3 + Math.random() * 4,
        });
      }
    };

    const getVelocityFromSliders = () => {
      const rad = (angleRef.current * Math.PI) / 180;
      const speed = (powerRef.current / 100) * LAUNCH_SPEED_MAX;
      return {
        pvx: Math.cos(rad) * speed,
        pvy: -Math.sin(rad) * speed,
      };
    };

    launchTriggerRef.current = () => {
      if (state !== 'ready') return;
      const { pvx, pvy } = getVelocityFromSliders();
      vx = pvx;
      vy = pvy;
      orbX = ANCHOR_X;
      orbY = ANCHOR_Y;
      trail.length = 0;
      state = 'flying';
    };

    const getCanvasCoords = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((clientX - rect.left) / rect.width) * W,
        y: ((clientY - rect.top) / rect.height) * H,
      };
    };

    const onPointerDown = (e: PointerEvent) => {
      if (state !== 'ready') return;
      const pt = getCanvasCoords(e.clientX, e.clientY);
      const dist = Math.hypot(pt.x - orbX, pt.y - orbY);
      if (dist <= 48) {
        state = 'dragging';
        canvas.setPointerCapture(e.pointerId);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (state !== 'dragging') return;
      const pt = getCanvasCoords(e.clientX, e.clientY);
      let dx = pt.x - ANCHOR_X;
      let dy = pt.y - ANCHOR_Y;
      const dist = Math.hypot(dx, dy);
      if (dist > MAX_PULL) {
        dx = (dx / dist) * MAX_PULL;
        dy = (dy / dist) * MAX_PULL;
      }
      orbX = ANCHOR_X + dx;
      orbY = ANCHOR_Y + dy;

      // Sync sliders with drag aim
      const pullX = ANCHOR_X - orbX;
      const pullY = ANCHOR_Y - orbY;
      if (pullX > 8) {
        const deg = Math.round((Math.atan2(-pullY, pullX) * 180) / Math.PI);
        const pct = Math.round((Math.min(MAX_PULL, Math.hypot(pullX, pullY)) / MAX_PULL) * 100);
        setLaunchAngle(Math.max(10, Math.min(80, deg)));
        setLaunchPower(Math.max(25, Math.min(100, pct)));
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (state !== 'dragging') return;
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
      const dx = ANCHOR_X - orbX;
      const dy = ANCHOR_Y - orbY;
      const pullDist = Math.hypot(dx, dy);
      if (pullDist < 14) {
        orbX = ANCHOR_X;
        orbY = ANCHOR_Y;
        state = 'ready';
        return;
      }
      const speed = (Math.min(MAX_PULL, pullDist) / MAX_PULL) * LAUNCH_SPEED_MAX;
      const ang = Math.atan2(dy, dx);
      vx = Math.cos(ang) * speed;
      vy = Math.sin(ang) * speed;
      trail.length = 0;
      state = 'flying';
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);

    let rafId = 0;
    let lastTime = performance.now();

    const drawCloud = (cx: number, cy: number, s: number, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(cx, cy, 20 * s, 0, Math.PI * 2);
      ctx.arc(cx + 18 * s, cy - 8 * s, 24 * s, 0, Math.PI * 2);
      ctx.arc(cx + 40 * s, cy - 2 * s, 19 * s, 0, Math.PI * 2);
      ctx.arc(cx + 54 * s, cy + 7 * s, 14 * s, 0, Math.PI * 2);
      ctx.arc(cx - 16 * s, cy + 7 * s, 14 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const loop = (now: number) => {
      rafId = requestAnimationFrame(loop);
      const dt = Math.min(0.035, (now - lastTime) / 1000);
      lastTime = now;
      const t = now / 1000;

      clouds.forEach((cl) => {
        cl.x += cl.speed * dt;
        if (cl.x > W + 70) cl.x = -90;
      });

      if (state === 'flying') {
        vy += GRAVITY * dt;
        orbX += vx * dt;
        orbY += vy * dt;
        trail.push({ x: orbX, y: orbY });
        if (trail.length > 28) trail.shift();

        // Check Beacon Socket hit
        const distSocket = Math.hypot(orbX - SOCKET_X, orbY - SOCKET_Y);
        if (distSocket <= SOCKET_R + 14) {
          state = 'cooldown';
          cooldownTimer = 1.65;
          beaconLitTimer = 1.8;
          shockwaveR = 14;
          shockwaveAlpha = 1;
          floatText = '+1 STREAK!';
          floatY = SOCKET_Y - 12;
          floatAlpha = 1;
          const quote = MOTIVATIONAL_WINS[winQuoteIdx % MOTIVATIONAL_WINS.length];
          winQuoteIdx += 1;
          bannerText = 'VICTORY BEACON LIT!';
          bannerSubtext = quote;
          bannerColor = '#226B59';
          bannerAlpha = 1;
          spawnBurst(
            SOCKET_X,
            SOCKET_Y,
            ['#FFE58A', '#FFC247', '#FF641F', '#58B8A2', '#6D4AFF'],
            34
          );
          winRef.current('slingshot');
        } else if (
          orbX + 14 > OBSTACLE_X &&
          orbX - 14 < OBSTACLE_X + OBSTACLE_W &&
          orbY + 14 > OBSTACLE_Y &&
          orbY - 14 < OBSTACLE_Y + OBSTACLE_H
        ) {
          vx = -vx * 0.45;
          vy = -Math.abs(vy) * 0.42;
          orbX = OBSTACLE_X - 15;
          spawnBurst(orbX, orbY, ['#E5D8FF', '#9075E8'], 10);
        } else if (orbY >= GROUND_Y + 16 || orbX > W + 30 || orbX < -30) {
          state = 'cooldown';
          cooldownTimer = 0.95;
          bannerText = 'STREAK PAUSED • RANK SAVED';
          bannerSubtext = 'Adjust your angle and try again—your progress is safe.';
          bannerColor = '#C95E5A';
          bannerAlpha = 1;
          spawnBurst(
            Math.min(W - 20, Math.max(20, orbX)),
            GROUND_Y,
            ['#F6A9A6', '#CBD5E1'],
            12
          );
          loseRef.current('slingshot');
        }
      } else if (state === 'cooldown') {
        cooldownTimer -= dt;
        if (cooldownTimer <= 0) {
          orbX = ANCHOR_X;
          orbY = ANCHOR_Y;
          vx = 0;
          vy = 0;
          trail.length = 0;
          state = 'ready';
        }
      }

      if (beaconLitTimer > 0) beaconLitTimer = Math.max(0, beaconLitTimer - dt);
      if (shockwaveAlpha > 0) {
        shockwaveR += 170 * dt;
        shockwaveAlpha = Math.max(0, shockwaveAlpha - dt * 1.15);
      }
      if (floatAlpha > 0) {
        floatY -= 26 * dt;
        floatAlpha = Math.max(0, floatAlpha - dt * 0.75);
      }
      if (bannerAlpha > 0) bannerAlpha = Math.max(0, bannerAlpha - dt * 0.42);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += dt;
        p.vy += GRAVITY * 0.52 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.life >= p.maxLife) particles.splice(i, 1);
      }

      // ---- RENDER MODERN PASTEL ATMOSPHERIC SCENE ----
      ctx.clearRect(0, 0, W, H);

      // Soft pastel dawn sky matching InteractUp UI
      const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
      skyGrad.addColorStop(0, '#E6DFFB');
      skyGrad.addColorStop(0.48, '#FBF1E8');
      skyGrad.addColorStop(1, '#E2ECE0');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, H);

      // Warm dawn sun halo behind distant hills
      const sunHalo = ctx.createRadialGradient(380, 180, 16, 380, 180, 210);
      sunHalo.addColorStop(0, 'rgba(255, 226, 157, 0.55)');
      sunHalo.addColorStop(0.5, 'rgba(248, 220, 199, 0.25)');
      sunHalo.addColorStop(1, 'rgba(248, 220, 199, 0)');
      ctx.fillStyle = sunHalo;
      ctx.beginPath();
      ctx.arc(380, 180, 210, 0, Math.PI * 2);
      ctx.fill();

      // Far & near parallax hills
      ctx.fillStyle = 'rgba(196, 214, 192, 0.45)';
      ctx.beginPath();
      ctx.moveTo(0, 260);
      ctx.quadraticCurveTo(160, 196, 360, 248);
      ctx.quadraticCurveTo(560, 198, W, 248);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(176, 202, 174, 0.55)';
      ctx.beginPath();
      ctx.moveTo(0, 276);
      ctx.quadraticCurveTo(220, 224, 420, 268);
      ctx.quadraticCurveTo(610, 232, W, 270);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();

      // Drifting layered clouds
      clouds.forEach((cl) => drawCloud(cl.x, cl.y, cl.scale, cl.alpha));

      // Calm valley water + subtle shimmering reflections
      const waterGrad = ctx.createLinearGradient(0, GROUND_Y - 6, 0, H);
      waterGrad.addColorStop(0, '#CBE2DA');
      waterGrad.addColorStop(1, '#B6D6CC');
      ctx.fillStyle = waterGrad;
      ctx.fillRect(0, GROUND_Y - 4, W, H - GROUND_Y + 4);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.lineWidth = 1.5;
      for (let wLine = 0; wLine < 4; wLine++) {
        const lx = 240 + wLine * 72 + Math.sin(t * 1.4 + wLine) * 8;
        const ly = GROUND_Y + 8 + wLine * 7;
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(lx + 42, ly);
        ctx.stroke();
      }

      // Left Cliff Platform with faceted rock shadow
      ctx.fillStyle = '#CFC3B4';
      ctx.beginPath();
      ctx.moveTo(0, 246);
      ctx.lineTo(195, 246);
      ctx.lineTo(224, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#BFAEA0';
      ctx.beginPath();
      ctx.moveTo(155, 246);
      ctx.lineTo(195, 246);
      ctx.lineTo(224, H);
      ctx.lineTo(175, H);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#A8C6A2';
      ctx.fillRect(0, 240, 197, 9);

      // Right Cliff Platform with faceted rock shadow
      ctx.fillStyle = '#CFC3B4';
      ctx.beginPath();
      ctx.moveTo(525, 242);
      ctx.lineTo(W, 242);
      ctx.lineTo(W, H);
      ctx.lineTo(498, H);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#BFAEA0';
      ctx.beginPath();
      ctx.moveTo(525, 242);
      ctx.lineTo(562, 242);
      ctx.lineTo(540, H);
      ctx.lineTo(498, H);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#A8C6A2';
      ctx.fillRect(523, 236, W - 523, 9);

      // Stage Fear Barrier in center valley
      ctx.fillStyle = '#E5D8FF';
      ctx.strokeStyle = '#6D4AFF';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(OBSTACLE_X, OBSTACLE_Y, OBSTACLE_W, OBSTACLE_H, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#29253B';
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('FEAR', OBSTACLE_X + OBSTACLE_W / 2, OBSTACLE_Y - 8);

      // ---- BEACON TOWER / LIGHTHOUSE ON RIGHT CLIFF ----
      // Sweeping golden-mint light beam when hit!
      if (beaconLitTimer > 0) {
        ctx.save();
        ctx.globalAlpha = Math.min(0.6, beaconLitTimer * 0.55);
        const beamGrad = ctx.createLinearGradient(SOCKET_X, SOCKET_Y, SOCKET_X - 380, SOCKET_Y - 40);
        beamGrad.addColorStop(0, 'rgba(255, 210, 102, 0.85)');
        beamGrad.addColorStop(1, 'rgba(88, 184, 162, 0)');
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(SOCKET_X, SOCKET_Y - 10);
        ctx.lineTo(SOCKET_X - 420, SOCKET_Y - 95);
        ctx.lineTo(SOCKET_X - 420, SOCKET_Y + 65);
        ctx.lineTo(SOCKET_X, SOCKET_Y + 10);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Tower body
      ctx.fillStyle = '#FAF8F4';
      ctx.strokeStyle = '#171815';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(TOWER_X - 30, 238);
      ctx.lineTo(TOWER_X - 20, 148);
      ctx.lineTo(TOWER_X + 20, 148);
      ctx.lineTo(TOWER_X + 30, 238);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Tower accent stripe
      ctx.fillStyle = '#6D4AFF';
      ctx.beginPath();
      ctx.moveTo(TOWER_X - 25, 198);
      ctx.lineTo(TOWER_X - 22, 174);
      ctx.lineTo(TOWER_X + 22, 174);
      ctx.lineTo(TOWER_X + 25, 198);
      ctx.closePath();
      ctx.fill();

      // Lantern room + glowing target socket
      ctx.fillStyle = '#141928';
      ctx.beginPath();
      ctx.roundRect(TOWER_X - 24, SOCKET_Y - 22, 48, 44, 8);
      ctx.fill();

      // Roof cap
      ctx.fillStyle = '#E8C29B';
      ctx.strokeStyle = '#171815';
      ctx.beginPath();
      ctx.moveTo(TOWER_X - 28, SOCKET_Y - 22);
      ctx.lineTo(TOWER_X, SOCKET_Y - 46);
      ctx.lineTo(TOWER_X + 28, SOCKET_Y - 22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Glowing target aura + bullseye socket
      const pulse = 0.5 + 0.5 * Math.sin(t * 3.4);
      const sAura = ctx.createRadialGradient(SOCKET_X, SOCKET_Y, 4, SOCKET_X, SOCKET_Y, SOCKET_R + 18 + pulse * 6);
      sAura.addColorStop(0, beaconLitTimer > 0 ? 'rgba(255, 225, 138, 0.9)' : 'rgba(88, 184, 162, 0.55)');
      sAura.addColorStop(1, 'rgba(88, 184, 162, 0)');
      ctx.fillStyle = sAura;
      ctx.beginPath();
      ctx.arc(SOCKET_X, SOCKET_Y, SOCKET_R + 24, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = beaconLitTimer > 0 ? '#FFE58A' : '#58B8A2';
      ctx.beginPath();
      ctx.arc(SOCKET_X, SOCKET_Y, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FAF8F4';
      ctx.beginPath();
      ctx.arc(SOCKET_X, SOCKET_Y, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#171815';
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.fillText('VICTORY BEACON', SOCKET_X, SOCKET_Y - 54);

      // ---- PARABOLIC TRAJECTORY PREVIEW (both when dragging AND subtle ready aim) ----
      if (state === 'dragging' || state === 'ready') {
        let pvx = 0;
        let pvy = 0;
        if (state === 'dragging') {
          const pullDist = Math.min(MAX_PULL, Math.hypot(ANCHOR_X - orbX, ANCHOR_Y - orbY));
          const speed = (pullDist / MAX_PULL) * LAUNCH_SPEED_MAX;
          const ang = Math.atan2(ANCHOR_Y - orbY, ANCHOR_X - orbX);
          pvx = Math.cos(ang) * speed;
          pvy = Math.sin(ang) * speed;
        } else {
          const sl = getVelocityFromSliders();
          pvx = sl.pvx;
          pvy = sl.pvy;
        }
        const dotCount = state === 'dragging' ? 20 : 12;
        const maxAlpha = state === 'dragging' ? 0.85 : 0.38;
        for (let step = 1; step <= dotCount; step++) {
          const st = step * 0.052;
          const px = orbX + pvx * st;
          const py = orbY + pvy * st + 0.5 * GRAVITY * st * st;
          if (py > GROUND_Y) break;
          ctx.fillStyle = `rgba(109, 74, 255, ${Math.max(0.08, maxAlpha - step * 0.03)})`;
          ctx.beginPath();
          ctx.arc(px, py, Math.max(2, 4.2 - step * 0.12), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Flight trail
      trail.forEach((pt, idx) => {
        const alpha = (idx / trail.length) * 0.55;
        ctx.fillStyle = `rgba(255, 100, 31, ${alpha})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 3.6, 0, Math.PI * 2);
        ctx.fill();
      });

      // Slingshot back band
      if (state === 'ready' || state === 'dragging') {
        ctx.strokeStyle = '#6D4AFF';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(ANCHOR_X + 10, ANCHOR_Y - 4);
        ctx.lineTo(orbX, orbY);
        ctx.stroke();
      }

      // Stylish Slingshot Pedestal on Left Cliff
      ctx.strokeStyle = '#29253B';
      ctx.lineWidth = 6.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ANCHOR_X, 242);
      ctx.lineTo(ANCHOR_X, ANCHOR_Y + 14);
      ctx.lineTo(ANCHOR_X - 11, ANCHOR_Y - 4);
      ctx.moveTo(ANCHOR_X, ANCHOR_Y + 14);
      ctx.lineTo(ANCHOR_X + 10, ANCHOR_Y - 4);
      ctx.stroke();

      // Glowing Streak Orb
      if (state !== 'cooldown') {
        const orbGrad = ctx.createRadialGradient(orbX - 4, orbY - 4, 2, orbX, orbY, 16);
        orbGrad.addColorStop(0, '#FFE58A');
        orbGrad.addColorStop(0.55, '#FF641F');
        orbGrad.addColorStop(1, '#C92F25');
        ctx.fillStyle = orbGrad;
        ctx.beginPath();
        ctx.arc(orbX, orbY, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#171815';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Slingshot front band
      if (state === 'ready' || state === 'dragging') {
        ctx.strokeStyle = '#9075E8';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(ANCHOR_X - 11, ANCHOR_Y - 4);
        ctx.lineTo(orbX, orbY);
        ctx.stroke();
      }

      // Expanding shockwave ring on beacon hit
      if (shockwaveAlpha > 0) {
        ctx.save();
        ctx.globalAlpha = shockwaveAlpha;
        ctx.strokeStyle = '#FFC247';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(SOCKET_X, SOCKET_Y, shockwaveR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Floating "+1 STREAK!" reward pop-up
      if (floatAlpha > 0) {
        ctx.save();
        ctx.globalAlpha = floatAlpha;
        ctx.fillStyle = '#226B59';
        ctx.font = '800 16px "Inter Tight", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(floatText, SOCKET_X, floatY - 38);
        ctx.restore();
      }

      // Burst particles
      particles.forEach((p) => {
        const alpha = 1 - p.life / p.maxLife;
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      if (bannerAlpha > 0) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, bannerAlpha * 1.4);
        ctx.fillStyle = 'rgba(250, 248, 244, 0.94)';
        ctx.strokeStyle = bannerColor;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.roundRect(W / 2 - 235, 14, 470, 52, 14);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = bannerColor;
        ctx.font = '800 13px "Inter Tight", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(bannerText, W / 2, 34);

        ctx.fillStyle = '#29253B';
        ctx.font = '500 11px Inter, sans-serif';
        ctx.fillText(bannerSubtext, W / 2, 53);
        ctx.restore();
      } else if (state === 'ready') {
        ctx.fillStyle = 'rgba(23,24,21,0.58)';
        ctx.font = '600 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText('PULL BACK ORB OR AIM BELOW TO LIGHT THE VICTORY BEACON', 20, 26);
      }
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const handleGeneratePost = (e: React.FormEvent) => {
    e.preventDefault();
    const theme =
      ACCOMPLISHMENT_THEMES.find((t) => t.id === selectedThemeId) ??
      ACCOMPLISHMENT_THEMES[0];
    const cleanWin =
      winSentence.trim() ||
      'I stepped outside my comfort zone and completed a live InteractUp challenge!';
    setGeneratedPost(theme.formatPost(cleanWin, currentTier.label, winStreak));
    setCopiedPost(false);
    playSound('actionSuccess');
  };

  const handleCopyPost = async () => {
    if (!generatedPost) return;
    try {
      await navigator.clipboard?.writeText(generatedPost);
    } catch {
      // ignore clipboard errors
    }
    playSound('copyConfirm');
    setCopiedPost(true);
    window.setTimeout(() => setCopiedPost(false), 2000);
  };

  return (
    <div className="space-y-7">
      {/* ================================================================
          0. WANT A GUIDE? — SLIDES LEFT TO REVEAL 2 REAL 3D FLOATING BOOKS
         ================================================================ */}
      <ScrollReveal>
        <section className="surface-card relative overflow-hidden rounded-[28px] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(23,24,21,0.12)] bg-[#C4F1DC]/60 px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#171815]">
                <BookOpen className="h-3 w-3 text-[#226B59]" />
                Consistency Guide
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#171815] sm:text-3xl">
                100-Day Consistency Playbooks
              </h2>
            </div>

            {guideOpen && (
              <button
                type="button"
                onClick={() => {
                  playSound('tabSwitch');
                  setGuideOpen(false);
                }}
                className="rounded-full border border-[rgba(23,24,21,0.14)] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#55545D] transition-colors hover:border-[#171815] hover:text-[#171815]"
              >
                ← Close Guide
              </button>
            )}
          </div>

          <div className="relative mt-5 min-h-[290px]" style={{ perspective: 1200 }}>
            {/* Revealed 2 Realistic 3D Floating Hardcover Books */}
            <div className="grid gap-8 py-3 md:grid-cols-2">
              {guideBooks.map((book, idx) => {
                const isMint = book.accent === 'secondary';
                const coverGradient = isMint
                  ? 'linear-gradient(145deg, #D9F7E8 0%, #9EE3C4 100%)'
                  : 'linear-gradient(145deg, #EEE5FF 0%, #C7B2FA 100%)';
                const spineColor = isMint ? '#2C7A63' : '#5736C9';
                const ribbonColor = isMint ? '#171815' : '#F4D5C2';

                return (
                  <motion.div
                    key={book.title}
                    animate={
                      guideOpen
                        ? {
                            y: [0, -10, 0],
                            rotateX: [4, 7, 4],
                            rotateY: idx === 0 ? [-8, -4, -8] : [8, 4, 8],
                          }
                        : { y: 8, opacity: 0.4 }
                    }
                    transition={
                      guideOpen
                        ? {
                            duration: 4.4,
                            delay: idx * 0.45,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }
                        : { duration: 0.3 }
                    }
                    style={{ transformStyle: 'preserve-3d' }}
                    className="flex justify-center will-change-transform"
                  >
                    <button
                      type="button"
                      onClick={(e) => openBook('streak-arena', book, e.currentTarget)}
                      className="group relative flex h-[250px] w-full max-w-[330px] cursor-pointer text-left transition-transform duration-300 hover:-translate-y-2 hover:scale-[1.02]"
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      {/* Soft 3D drop shadow underneath the floating book */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-4 left-6 right-4 h-5 rounded-full bg-[#171815]/15 blur-md transition-all duration-300 group-hover:bg-[#171815]/25"
                      />

                      {/* Left 3D Hardcover Spine */}
                      <div
                        className="relative h-full w-6 shrink-0 rounded-l-lg shadow-inner"
                        style={{
                          background: spineColor,
                          boxShadow: 'inset -3px 0 6px rgba(0,0,0,0.25)',
                        }}
                      >
                        <div className="mt-6 h-px w-full bg-white/30" />
                        <div className="mt-2 h-px w-full bg-white/20" />
                        <div className="absolute bottom-6 h-px w-full bg-white/30" />
                      </div>

                      {/* Main Hardcover Front */}
                      <div
                        className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-r-xl border border-[#171815]/15 p-5 shadow-[0_14px_28px_rgba(23,24,21,0.16)]"
                        style={{ background: coverGradient }}
                      >
                        {/* Bookmark ribbon */}
                        <span
                          aria-hidden="true"
                          className="absolute right-5 top-0 h-8 w-3 rounded-b-sm shadow-xs"
                          style={{ backgroundColor: ribbonColor }}
                        />

                        {/* Subtle cover sheen */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent opacity-60"
                        />

                        <div className="relative z-10 pr-6">
                          <span className="inline-block rounded-full border border-[#171815]/25 bg-white/75 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] text-[#171815]">
                            {book.tag}
                          </span>
                          <h3 className="mt-3 font-display text-xl font-bold leading-snug text-[#171815]">
                            {book.title}
                          </h3>
                          <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#171815]/75">
                            {book.subtitle}
                          </p>
                        </div>

                        <div className="relative z-10 flex items-center justify-between border-t border-[#171815]/12 pt-3">
                          <span className="font-mono-tech text-[10px] font-semibold text-[#171815]/70">
                            {book.meta}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#171815] px-3 py-1 text-[11px] font-semibold text-white transition-transform duration-200 group-hover:translate-x-0.5">
                            Read Book
                            <ArrowRight className="h-3 w-3" />
                          </span>
                        </div>
                      </div>

                      {/* Right 3D Paper Pages Thickness Edge */}
                      <div
                        aria-hidden="true"
                        className="my-1.5 w-2.5 shrink-0 rounded-r-md border-y border-r border-[#171815]/15 bg-[#FAF8F4]"
                        style={{
                          backgroundImage:
                            'repeating-linear-gradient(90deg, #FAF8F4 0px, #FAF8F4 1.5px, #E3DED4 1.5px, #E3DED4 3px)',
                        }}
                      />
                    </button>
                  </motion.div>
                );
              })}
            </div>

            {/* Full-Component Front Cover Overlay ("Want a Guide?") that slides left on click */}
            <AnimatePresence>
              {!guideOpen && (
                <motion.button
                  type="button"
                  initial={{ x: 0, opacity: 1 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: '-105%', opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => {
                    playSound('sidebarOpen');
                    setGuideOpen(true);
                  }}
                  className="group absolute inset-0 z-20 flex w-full cursor-pointer flex-col items-center justify-center gap-4 rounded-2xl border border-[rgba(23,24,21,0.12)] bg-gradient-to-br from-[#F5F0FF] via-[#FAF8F4] to-[#E9F9F1] p-6 text-center shadow-[0_12px_32px_rgba(23,24,21,0.08)]"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[rgba(23,24,21,0.12)] bg-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <BookOpen className="h-6 w-6 text-[#6D4AFF]" />
                  </div>
                  <div>
                    <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6D4AFF]">
                      Interactive Playbooks
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#171815] sm:text-3xl">
                      Want a Guide?
                    </h3>
                    <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-[#55545D] sm:text-sm">
                      Click here to slide open our 2 floating 3D consistency books — 100 Days of Campus Craft &amp; the Zero-Zero-Day Protocol.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#171815] px-5 py-2.5 text-xs font-semibold text-[#FAF8F4] transition-all duration-200 group-hover:bg-[#6D4AFF]">
                    <span>Open 3D Guide Books</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </section>
      </ScrollReveal>

      {/* ================================================================
          1. CERTIFICATE STREAK SYSTEM + ANGRY-BIRDS SLINGSHOT SIMULATOR
         ================================================================ */}
      <ScrollReveal>
        <section className="surface-card rounded-[28px] p-6 sm:p-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(23,24,21,0.12)] bg-[#FFF8F5] px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#29253B]">
              <Trophy className="h-3 w-3 text-[#6D4AFF]" />
              Streak Rewards Ladder
            </span>
            <h2 className="mt-2.5 font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#171815] sm:text-3xl">
              Certificate Streak System
            </h2>
            <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-[#777386] sm:text-sm">
              Consistent winning requires extreme discipline. Win soft-skill competitions, fluency debates, and active showcases to move up the ladder and claim secure, verified achievement certificates.
            </p>

            <div className="mt-3 space-y-1 text-xs text-[#55545D]">
              <p>
                <strong>Pauses on Loss:</strong> Losing does NOT reset your rank! Your level is saved.
              </p>
              <p>
                <strong>Resume Journey:</strong> Your next victory picks up exactly where your streak paused.
              </p>
              <p>
                <strong>LinkedIn Verification:</strong> Every certificate includes a secure database verification ID for resumes and job applications.
              </p>
            </div>
          </div>

          {/* Slingshot Physics Game + Ladder Simulator Box */}
          <div className="mt-6 rounded-2xl border border-[rgba(23,24,21,0.14)] bg-white/95 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F5F0FF] text-[#6D4AFF]">
                  <Crosshair className="h-4 w-4" />
                </span>
                <h3 className="font-display text-sm font-extrabold uppercase tracking-[0.04em] text-[#171815]">
                  Streak Simulator &amp; Trajectory Arena
                </h3>
              </div>
              <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] text-[#58B8A2]">
                Physics Slingshot • Hit Target to Level Up
              </span>
            </div>

            {/* Interactive Angry-Birds-Style Trajectory Canvas + Aim Controls */}
            <div className="mt-4 overflow-hidden rounded-2xl border border-[rgba(23,24,21,0.12)] bg-[#FAF8F4]">
              <canvas
                ref={canvasRef}
                className="block h-[240px] w-full cursor-grab touch-none active:cursor-grabbing sm:h-[285px]"
                aria-label="Interactive Streak Slingshot Game"
              />
              <div className="grid gap-4 border-t border-[rgba(23,24,21,0.08)] bg-white/85 px-4 py-3 sm:grid-cols-[1fr_1fr_auto] sm:items-center">
                <div>
                  <div className="flex justify-between font-mono-tech text-[10px] font-semibold uppercase text-[#777386]">
                    <span>Launch Angle</span>
                    <span className="text-[#171815]">{launchAngle}°</span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={75}
                    value={launchAngle}
                    onChange={(e) => setLaunchAngle(Number(e.target.value))}
                    aria-label="Launch Angle"
                    className="mt-1 w-full accent-[#6D4AFF]"
                  />
                </div>
                <div>
                  <div className="flex justify-between font-mono-tech text-[10px] font-semibold uppercase text-[#777386]">
                    <span>Launch Power</span>
                    <span className="text-[#171815]">{launchPower}%</span>
                  </div>
                  <input
                    type="range"
                    min={30}
                    max={100}
                    value={launchPower}
                    onChange={(e) => setLaunchPower(Number(e.target.value))}
                    aria-label="Launch Power"
                    className="mt-1 w-full accent-[#58B8A2]"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => launchTriggerRef.current?.()}
                  className="rounded-xl bg-[#6D4AFF] px-4 py-2 font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#5B38EE]"
                >
                  Launch Shot
                </button>
              </div>
            </div>

            {/* Ladder Tiers */}
            <div className="mt-5 space-y-2">
              {STREAK_TIERS.map((tier, idx) => {
                const isActive = idx === tierIdx;
                return (
                  <div
                    key={tier.id}
                    className={`flex items-center justify-between rounded-xl border px-4 py-2.5 text-xs transition-all ${
                      isActive
                        ? 'border-2 border-[#171815] bg-[#FAF8F4] font-bold text-[#171815] shadow-xs'
                        : 'border-[rgba(23,24,21,0.08)] bg-[#FFF8F5]/60 text-[#777386]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: tier.dotColor }}
                      />
                      <span className="font-mono-tech tracking-[0.04em]">
                        {tier.label}
                      </span>
                    </span>
                    <span className="text-[11px]">{tier.badge}</span>
                  </div>
                );
              })}
            </div>

            {/* Manual Match Controls + Current Level Banner */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleWinMatch('button')}
                className="rounded-xl bg-[#171815] px-4 py-2 font-mono-tech text-[11px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#58B8A2] hover:text-[#171815]"
              >
                Win Match
              </button>
              <button
                type="button"
                onClick={() => handleLoseMatch('button')}
                className="rounded-xl border border-[rgba(23,24,21,0.16)] bg-[#FFF8F5] px-4 py-2 font-mono-tech text-[11px] font-bold uppercase tracking-[0.06em] text-[#171815] transition-colors hover:border-[#C95E5A] hover:text-[#C95E5A]"
              >
                Lose Match
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[rgba(23,24,21,0.16)] bg-white px-4 py-2 font-mono-tech text-[11px] font-bold uppercase tracking-[0.06em] text-[#777386] transition-colors hover:text-[#171815]"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[rgba(23,24,21,0.14)] bg-[#FAF8F4] px-4 py-3">
              <span className="font-mono-tech text-[11px] font-semibold uppercase text-[#777386]">
                Current Level:
              </span>
              <span className="border-b-2 border-[#6D4AFF] font-display text-base font-extrabold uppercase text-[#171815]">
                {currentTier.label}
              </span>
              <span className="font-mono-tech text-xs font-bold text-[#171815]">
                Win Streak: {winStreak}
              </span>
            </div>

            {/* Simulation Feed */}
            <div className="mt-4 overflow-hidden rounded-xl border border-[rgba(23,24,21,0.14)]">
              <div className="bg-[#141928] px-4 py-2 font-mono-tech text-[10px] font-bold uppercase tracking-[0.1em] text-white">
                Simulation Feed
              </div>
              <div className="max-h-36 space-y-1.5 overflow-y-auto bg-white p-3.5 text-xs">
                {feed.map((entry) => (
                  <p
                    key={entry.id}
                    className={`flex items-start gap-2 ${
                      entry.type === 'win'
                        ? 'font-medium text-[#226B59]'
                        : entry.type === 'lose'
                        ? 'font-medium text-[#C95E5A]'
                        : 'text-[#777386]'
                    }`}
                  >
                    <Award className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>{entry.text}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ================================================================
          2. VIRAL LINKEDIN PORTFOLIO BUILDER
         ================================================================ */}
      <ScrollReveal>
        <section className="surface-card rounded-[28px] p-6 sm:p-8">
          <div className="flex items-center gap-2.5 border-b border-[rgba(23,24,21,0.10)] pb-4">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#0A66C2] font-display text-xs font-extrabold text-white">
              in
            </span>
            <h2 className="font-display text-lg font-extrabold uppercase tracking-[-0.01em] text-[#171815] sm:text-xl">
              Viral LinkedIn Portfolio Builder
            </h2>
          </div>

          <p className="mt-3 text-xs text-[#777386] sm:text-sm">
            Convert your upskilling streaks and weekly casing wins into highly engaging personal branding content instantly.
          </p>

          <div className="mt-5 grid gap-5 lg:grid-cols-[1.05fr_1fr]">
            {/* Left: Theme Selector + 1-Sentence Win Input */}
            <form onSubmit={handleGeneratePost} className="space-y-4">
              <div>
                <label
                  htmlFor="accomplishment-theme"
                  className="block font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em] text-[#29253B]"
                >
                  Select Your Accomplishment Theme
                </label>
                <select
                  id="accomplishment-theme"
                  value={selectedThemeId}
                  onChange={(e) => {
                    playSound('tabSwitch');
                    setSelectedThemeId(e.target.value);
                  }}
                  className="mt-1.5 w-full rounded-xl border border-[rgba(23,24,21,0.16)] bg-white px-3.5 py-2.5 text-xs font-medium text-[#171815] outline-none focus:border-[#6D4AFF]"
                >
                  {ACCOMPLISHMENT_THEMES.map((theme) => (
                    <option key={theme.id} value={theme.id}>
                      {theme.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="win-sentence"
                  className="block font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em] text-[#29253B]"
                >
                  Describe Your Win in 1 Sentence
                </label>
                <input
                  id="win-sentence"
                  type="text"
                  value={winSentence}
                  onChange={(e) => setWinSentence(e.target.value)}
                  placeholder="e.g. I finally conquered my stage fear and spoke for 2 minutes straight..."
                  className="mt-1.5 w-full rounded-xl border border-[rgba(23,24,21,0.16)] bg-white px-3.5 py-2.5 text-xs text-[#171815] outline-none focus:border-[#6D4AFF]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[#171815] px-5 py-2.5 font-mono-tech text-[11px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#6D4AFF]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Generate Copywriter Post</span>
              </button>
            </form>

            {/* Right: InteractUp Student Builder Output Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-[rgba(23,24,21,0.14)] bg-white p-4">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#141928] font-display text-xs font-bold text-white">
                    IB
                  </span>
                  <div>
                    <p className="font-display text-xs font-bold text-[#171815]">
                      InteractUp Student Builder
                    </p>
                    <p className="text-[10px] text-[#777386]">
                      Upskilling in Soft Skills &amp; Impromptu Debating
                    </p>
                  </div>
                </div>

                <textarea
                  readOnly
                  value={generatedPost}
                  placeholder='Click "Generate Copywriter Post" to format your custom personal branding post...'
                  rows={6}
                  className="mt-3 w-full resize-none rounded-xl border border-[rgba(23,24,21,0.10)] bg-[#FAF8F4] p-3 text-xs leading-relaxed text-[#29253B] outline-none"
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleCopyPost}
                  disabled={!generatedPost}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[rgba(23,24,21,0.18)] bg-white px-4 py-2 font-mono-tech text-[10px] font-bold uppercase tracking-[0.06em] text-[#171815] transition-colors hover:border-[#171815] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  {copiedPost ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#58B8A2]" />
                      <span className="text-[#226B59]">Copied Post!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Post Content</span>
                    </>
                  )}
                </button>
                <span className="font-mono-tech text-[10px] text-[#777386]">
                  {currentTier.label} • {winStreak} Streak
                </span>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
};
