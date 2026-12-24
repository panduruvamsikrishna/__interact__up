import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

export type SoundEffectType =
  // A. Navigation Sounds
  | 'navClick'
  | 'pageChange'
  | 'sidebarOpen'
  | 'sidebarClose'
  // B. Icon-Specific Sounds
  | 'navHome'
  | 'navImmersion'
  | 'navSpeakBooth'
  | 'navEventGallery'
  | 'navStreakArena'
  | 'navCircleMatches'
  | 'navAnnouncements'
  | 'navCommittee'
  | 'navStartupLaunch'
  | 'navMindNutrients'
  | 'navImpactBrand'
  // C. Button Sounds
  | 'buttonClick'
  | 'hoverImportant'
  | 'importantAction'
  | 'actionSuccess'
  | 'errorGentle'
  | 'loginConfirm'
  // D. UI Interaction Sounds
  | 'toggleOn'
  | 'toggleOff'
  | 'dropdownOpen'
  | 'dropdownClose'
  | 'modalOpen'
  | 'modalClose'
  | 'tabSwitch'
  | 'notification'
  | 'formSubmit'
  | 'copyConfirm'
  // E. Special Effects
  | 'achievement'
  | 'successChime'
  | 'loadComplete'
  | 'scrollOpen'
  | 'scrollClose'
  | 'magicUp'
  | 'magicDown'
  | 'vortexPortal'
  | 'genieAppear'
  | 'doorOpen'
  | 'immersionDoorOpen'
  | 'arenaHover'
  | 'arenaSelect'
  | 'arenaCategory'
  | 'arenaEntrance'
  // Compatibility aliases
  | 'toggle'
  | 'success'
  | 'dropdown'
  | 'sidebarToggle'
  | 'pageTransition';

interface SoundContextValue {
  soundEnabled: boolean;
  volume: number;
  isPlaying: boolean;
  toggleSound: () => void;
  setSoundEnabled: (enabled: boolean) => void;
  setVolume: (vol: number) => void;
  playSound: (type: SoundEffectType) => void;
}

interface AudioBus {
  ctx: AudioContext;
  dryBus: GainNode;
  wetBus: GainNode;
  masterGain: GainNode;
}

const SOUND_STORAGE_KEY = 'interactup_audio_v2';
const VOLUME_STORAGE_KEY = 'interactup_volume_v2';
const SoundContext = createContext<SoundContextValue | null>(null);

export const DESTINATION_SOUND_MAP: Record<string, SoundEffectType> = {
  'home-lounge': 'navHome',
  immersion: 'navImmersion',
  'speak-booth': 'navSpeakBooth',
  'event-gallery': 'navEventGallery',
  'streak-arena': 'navStreakArena',
  'circle-matches': 'navCircleMatches',
  announcements: 'navAnnouncements',
  'national-core-committee': 'navCommittee',
  'startup-launch': 'navStartupLaunch',
  'mind-nutrients': 'navMindNutrients',
  'impact-brand': 'navImpactBrand',
};

const DEFAULT_COOLDOWN = 55;
const SOUND_COOLDOWNS: Partial<Record<SoundEffectType, number>> = {
  hoverImportant: 220,
  sidebarOpen: 190,
  sidebarClose: 190,
  pageChange: 180,
  actionSuccess: 220,
  achievement: 350,
  loadComplete: 450,
  scrollOpen: 350,
  scrollClose: 250,
  magicUp: 45,
  magicDown: 45,
  vortexPortal: 600,
  genieAppear: 800,
  doorOpen: 160,
  immersionDoorOpen: 140,
  arenaHover: 160,
  arenaSelect: 90,
  arenaCategory: 120,
  arenaEntrance: 2500,
};

function createReverbImpulse(ctx: AudioContext, duration = 0.55, decay = 3.2): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * duration);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const channelData = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      const env = Math.pow(1 - i / length, decay);
      channelData[i] = (Math.random() * 2 - 1) * env;
    }
  }
  return impulse;
}

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [soundEnabled, setSoundEnabledState] = useState<boolean>(() => {
    try {
      return localStorage.getItem(SOUND_STORAGE_KEY) !== 'false';
    } catch {
      return true;
    }
  });

  const [volume, setVolumeState] = useState<number>(() => {
    try {
      const saved = parseFloat(localStorage.getItem(VOLUME_STORAGE_KEY) ?? '0.85');
      return Number.isFinite(saved) ? Math.min(1, Math.max(0, saved)) : 0.85;
    } catch {
      return 0.85;
    }
  });

  const [isPlaying, setIsPlaying] = useState(false);

  const busRef = useRef<AudioBus | null>(null);
  const hasUserInteractedRef = useRef<boolean>(false);
  const lastPlayedRef = useRef<Partial<Record<SoundEffectType, number>>>({});
  const playingTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const markInteracted = () => {
      hasUserInteractedRef.current = true;
      if (busRef.current && busRef.current.ctx.state === 'suspended') {
        void busRef.current.ctx.resume().catch(() => {});
      }
    };

    window.addEventListener('pointerdown', markInteracted, { passive: true });
    window.addEventListener('keydown', markInteracted, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', markInteracted);
      window.removeEventListener('keydown', markInteracted);
      if (playingTimerRef.current) window.clearTimeout(playingTimerRef.current);
      if (busRef.current) {
        void busRef.current.ctx.close().catch(() => {});
        busRef.current = null;
      }
    };
  }, []);

  const getBus = useCallback((): AudioBus | null => {
    if (!hasUserInteractedRef.current || typeof window === 'undefined') {
      return null;
    }

    if (!busRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;

      const ctx = new AudioCtx();
      const masterGain = ctx.createGain();
      masterGain.gain.value = 1.0;

      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.004;
      compressor.release.value = 0.14;

      const dryBus = ctx.createGain();
      dryBus.gain.value = 1.0;

      const wetBus = ctx.createGain();
      wetBus.gain.value = 0.32;

      const convolver = ctx.createConvolver();
      convolver.buffer = createReverbImpulse(ctx, 0.52, 3.0);

      dryBus.connect(compressor);
      wetBus.connect(convolver);
      convolver.connect(compressor);
      compressor.connect(masterGain);
      masterGain.connect(ctx.destination);

      busRef.current = { ctx, dryBus, wetBus, masterGain };
    }

    if (busRef.current.ctx.state === 'suspended') {
      void busRef.current.ctx.resume().catch(() => {});
    }

    return busRef.current;
  }, []);

  const pulseVisualizer = useCallback((durationMs = 260) => {
    setIsPlaying(true);
    if (playingTimerRef.current) {
      window.clearTimeout(playingTimerRef.current);
    }
    playingTimerRef.current = window.setTimeout(() => {
      setIsPlaying(false);
    }, durationMs);
  }, []);

  const synthesize = useCallback(
    (bus: AudioBus, type: SoundEffectType, masterVol: number) => {
      const { ctx, dryBus, wetBus } = bus;
      const now = ctx.currentTime;
      const scale = Math.max(0, Math.min(1, masterVol));
      if (scale <= 0.01) return;

      // Lush FM Glass / Marimba Pluck
      const playGlassPluck = (
        freq: number,
        duration: number,
        gainAmt: number,
        delay = 0,
        brightness = 2.0,
        reverbSend = 0.55
      ) => {
        const t = now + delay;
        const carrier = ctx.createOscillator();
        const mod = ctx.createOscillator();
        const modGain = ctx.createGain();
        const env = ctx.createGain();
        const wetSend = ctx.createGain();

        carrier.type = 'sine';
        carrier.frequency.setValueAtTime(freq, t);

        mod.type = 'sine';
        mod.frequency.setValueAtTime(freq * brightness, t);

        // FM index decays quickly for realistic mallet/glass transient
        modGain.gain.setValueAtTime(freq * 0.42, t);
        modGain.gain.exponentialRampToValueAtTime(0.5, t + Math.min(0.08, duration * 0.45));

        const peak = Math.min(0.55, gainAmt * scale);
        env.gain.setValueAtTime(0.0001, t);
        env.gain.linearRampToValueAtTime(peak, t + 0.007);
        env.gain.exponentialRampToValueAtTime(0.0001, t + duration);

        wetSend.gain.setValueAtTime(reverbSend, t);

        mod.connect(modGain);
        modGain.connect(carrier.frequency);
        carrier.connect(env);
        env.connect(dryBus);
        env.connect(wetSend);
        wetSend.connect(wetBus);

        mod.start(t);
        carrier.start(t);
        mod.stop(t + duration + 0.03);
        carrier.stop(t + duration + 0.03);
      };

      // Warm Tactile Wood/Sub Pop (for clicks, toggles, mic pop)
      const playTactilePop = (
        freqStart: number,
        freqEnd: number,
        duration: number,
        gainAmt: number,
        delay = 0
      ) => {
        const t = now + delay;
        const osc = ctx.createOscillator();
        const env = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freqStart, t);
        osc.frequency.exponentialRampToValueAtTime(Math.max(45, freqEnd), t + duration);

        const peak = Math.min(0.58, gainAmt * scale);
        env.gain.setValueAtTime(0.0001, t);
        env.gain.linearRampToValueAtTime(peak, t + 0.005);
        env.gain.exponentialRampToValueAtTime(0.0001, t + duration);

        osc.connect(env);
        env.connect(dryBus);

        osc.start(t);
        osc.stop(t + duration + 0.02);
      };

      // Velvet Filtered Whoosh
      const playVelvetWhoosh = (
        freqStart: number,
        freqEnd: number,
        duration: number,
        gainAmt: number,
        delay = 0
      ) => {
        const t = now + delay;
        const bufferSize = Math.floor(ctx.sampleRate * duration);
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        // Pink-ish smoothed noise
        let b0 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.86 * b0 + white * 0.14;
          data[i] = b0 * 1.8;
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.Q.setValueAtTime(1.8, t);
        filter.frequency.setValueAtTime(freqStart, t);
        filter.frequency.exponentialRampToValueAtTime(Math.max(120, freqEnd), t + duration);

        const env = ctx.createGain();
        const peak = Math.min(0.48, gainAmt * scale);
        env.gain.setValueAtTime(0.0001, t);
        env.gain.linearRampToValueAtTime(peak, t + duration * 0.35);
        env.gain.exponentialRampToValueAtTime(0.0001, t + duration);

        noise.connect(filter);
        filter.connect(env);
        env.connect(dryBus);
        env.connect(wetBus);

        noise.start(t);
        noise.stop(t + duration + 0.02);
      };

      switch (type) {
        // --- A. Navigation ---
        case 'navClick':
          playTactilePop(580, 230, 0.06, 0.3);
          playGlassPluck(784, 0.14, 0.15, 0.006, 1.8, 0.4);
          pulseVisualizer(180);
          break;

        case 'pageChange':
        case 'pageTransition':
          playGlassPluck(523.25, 0.16, 0.09, 0, 2.0, 0.6);
          pulseVisualizer(200);
          break;

        case 'sidebarOpen':
        case 'sidebarToggle':
          playVelvetWhoosh(220, 740, 0.22, 0.38);
          playGlassPluck(440.0, 0.24, 0.34, 0.025, 1.15, 0.65);
          pulseVisualizer(240);
          break;

        case 'sidebarClose':
          playVelvetWhoosh(700, 200, 0.21, 0.36);
          playGlassPluck(329.63, 0.22, 0.32, 0.02, 1.15, 0.62);
          pulseVisualizer(230);
          break;

        // --- B. Individual Icon Sounds (11 Distinct Signatures) ---
        case 'navHome':
          // Warm welcoming major-9th kalimba chord
          playGlassPluck(392.0, 0.24, 0.16, 0, 2.0, 0.65);
          playGlassPluck(493.88, 0.26, 0.15, 0.045, 2.0, 0.65);
          playGlassPluck(587.33, 0.3, 0.14, 0.09, 2.0, 0.7);
          playGlassPluck(880.0, 0.32, 0.09, 0.13, 3.0, 0.8);
          pulseVisualizer(320);
          break;

        case 'navImmersion':
          // Magical shimmering pentatonic bell cascade
          playGlassPluck(783.99, 0.22, 0.13, 0, 3.0, 0.75);
          playGlassPluck(1046.5, 0.24, 0.12, 0.04, 3.0, 0.8);
          playGlassPluck(1318.51, 0.28, 0.11, 0.08, 3.0, 0.85);
          playGlassPluck(1567.98, 0.34, 0.09, 0.12, 2.0, 0.9);
          pulseVisualizer(340);
          break;

        case 'navSpeakBooth':
          // Studio mic pop + crisp dual-chime readiness
          playTactilePop(240, 95, 0.06, 0.26, 0);
          playGlassPluck(659.25, 0.16, 0.14, 0.035, 2.0, 0.45);
          playGlassPluck(880.0, 0.18, 0.11, 0.07, 2.0, 0.5);
          pulseVisualizer(240);
          break;

        case 'navEventGallery':
          // Crisp two-stage mechanical camera shutter
          playVelvetWhoosh(2400, 800, 0.038, 0.24, 0);
          playTactilePop(950, 320, 0.032, 0.2, 0.012);
          playVelvetWhoosh(1800, 600, 0.04, 0.18, 0.055);
          pulseVisualizer(180);
          break;

        case 'navStreakArena':
          // Energetic rising flame triad
          playGlassPluck(440.0, 0.14, 0.15, 0, 2.5, 0.45);
          playGlassPluck(587.33, 0.16, 0.15, 0.045, 2.5, 0.5);
          playGlassPluck(880.0, 0.24, 0.15, 0.09, 2.0, 0.65);
          pulseVisualizer(260);
          break;

        case 'navCircleMatches':
          // Friendly dual-node harmonic fifth chime
          playGlassPluck(523.25, 0.22, 0.16, 0, 2.0, 0.6);
          playGlassPluck(783.99, 0.28, 0.15, 0.06, 2.0, 0.7);
          pulseVisualizer(270);
          break;

        case 'navAnnouncements':
          // Pure crystal notification bell
          playGlassPluck(987.77, 0.26, 0.15, 0, 3.0, 0.75);
          playGlassPluck(1318.51, 0.3, 0.12, 0.05, 2.0, 0.8);
          pulseVisualizer(280);
          break;

        case 'navCommittee':
          // Grounded, poised council chord
          playGlassPluck(329.63, 0.24, 0.17, 0, 1.5, 0.55);
          playGlassPluck(493.88, 0.26, 0.15, 0.03, 2.0, 0.6);
          playGlassPluck(659.25, 0.28, 0.12, 0.06, 2.0, 0.65);
          pulseVisualizer(280);
          break;

        case 'navStartupLaunch':
          // Smooth upward launch whoosh + bright apex chime
          playVelvetWhoosh(280, 2200, 0.2, 0.24, 0);
          playGlassPluck(523.25, 0.16, 0.12, 0.04, 2.0, 0.5);
          playGlassPluck(1046.5, 0.26, 0.14, 0.11, 2.0, 0.75);
          pulseVisualizer(320);
          break;

        case 'navMindNutrients':
          // Warm neural synapse pluck pair
          playGlassPluck(493.88, 0.2, 0.15, 0, 2.0, 0.6);
          playGlassPluck(739.99, 0.24, 0.14, 0.055, 2.0, 0.7);
          pulseVisualizer(260);
          break;

        case 'navImpactBrand':
          // Celebratory radiant star chord
          playGlassPluck(587.33, 0.22, 0.15, 0, 2.0, 0.65);
          playGlassPluck(880.0, 0.26, 0.14, 0.05, 2.0, 0.75);
          playGlassPluck(1174.66, 0.32, 0.12, 0.1, 2.5, 0.85);
          pulseVisualizer(320);
          break;

        // --- C. Buttons ---
        case 'buttonClick':
          playTactilePop(500, 175, 0.055, 0.32);
          playGlassPluck(660, 0.11, 0.13, 0.004, 1.5, 0.32);
          pulseVisualizer(140);
          break;

        case 'hoverImportant':
          playGlassPluck(740, 0.1, 0.08, 0, 1.5, 0.38);
          break;

        case 'importantAction':
          playTactilePop(420, 160, 0.058, 0.32);
          playGlassPluck(523.25, 0.18, 0.2, 0.01, 1.8, 0.6);
          playGlassPluck(783.99, 0.24, 0.18, 0.055, 1.8, 0.68);
          pulseVisualizer(240);
          break;

        case 'errorGentle':
          playGlassPluck(329.63, 0.16, 0.14, 0, 1.5, 0.35);
          playGlassPluck(277.18, 0.2, 0.13, 0.07, 1.5, 0.4);
          pulseVisualizer(220);
          break;

        case 'loginConfirm':
        case 'formSubmit':
          playGlassPluck(440.0, 0.18, 0.15, 0, 2.0, 0.55);
          playGlassPluck(554.37, 0.2, 0.15, 0.055, 2.0, 0.6);
          playGlassPluck(659.25, 0.28, 0.16, 0.11, 2.0, 0.75);
          pulseVisualizer(320);
          break;

        case 'actionSuccess':
        case 'success':
        case 'copyConfirm':
          playGlassPluck(587.33, 0.18, 0.15, 0, 2.0, 0.55);
          playGlassPluck(880.0, 0.26, 0.16, 0.06, 2.0, 0.7);
          pulseVisualizer(280);
          break;

        // --- D. UI Interactions ---
        case 'toggle':
        case 'toggleOn':
          playTactilePop(420, 680, 0.06, 0.3);
          playGlassPluck(659.25, 0.13, 0.16, 0.015, 1.8, 0.48);
          pulseVisualizer(180);
          break;

        case 'toggleOff':
          playTactilePop(600, 280, 0.06, 0.28);
          playGlassPluck(440.0, 0.12, 0.14, 0.015, 1.5, 0.38);
          pulseVisualizer(170);
          break;

        case 'dropdown':
        case 'dropdownOpen':
        case 'tabSwitch':
          playTactilePop(520, 240, 0.048, 0.26);
          playGlassPluck(698.46, 0.12, 0.15, 0.008, 1.8, 0.4);
          pulseVisualizer(150);
          break;

        case 'dropdownClose':
          playTactilePop(450, 210, 0.045, 0.24);
          playGlassPluck(523.25, 0.1, 0.13, 0.008, 1.5, 0.35);
          pulseVisualizer(140);
          break;

        case 'modalOpen':
          playVelvetWhoosh(320, 1100, 0.14, 0.14);
          playGlassPluck(523.25, 0.2, 0.14, 0.02, 2.0, 0.65);
          playGlassPluck(783.99, 0.24, 0.12, 0.07, 2.0, 0.75);
          pulseVisualizer(260);
          break;

        case 'modalClose':
          playVelvetWhoosh(1000, 280, 0.12, 0.12);
          playGlassPluck(523.25, 0.16, 0.12, 0.01, 1.5, 0.5);
          pulseVisualizer(200);
          break;

        case 'notification':
          playGlassPluck(783.99, 0.18, 0.15, 0, 2.5, 0.65);
          playGlassPluck(1046.5, 0.26, 0.15, 0.065, 2.5, 0.75);
          pulseVisualizer(260);
          break;

        // --- E. Special Effects ---
        case 'achievement':
          playGlassPluck(523.25, 0.18, 0.16, 0, 2.0, 0.6);
          playGlassPluck(659.25, 0.2, 0.16, 0.065, 2.0, 0.65);
          playGlassPluck(783.99, 0.24, 0.16, 0.13, 2.0, 0.75);
          playGlassPluck(1046.5, 0.36, 0.18, 0.195, 2.5, 0.85);
          pulseVisualizer(420);
          break;

        case 'successChime':
        case 'loadComplete':
          playGlassPluck(440.0, 0.2, 0.13, 0, 2.0, 0.6);
          playGlassPluck(659.25, 0.24, 0.14, 0.07, 2.0, 0.7);
          playGlassPluck(880.0, 0.32, 0.13, 0.14, 2.5, 0.8);
          pulseVisualizer(360);
          break;

        case 'scrollOpen': {
          // Tactile wooden-roller turns + silky parchment glide + warm acoustic fifth resolve (louder)
          const rollerTaps = [220.0, 261.63, 293.66, 349.23, 392.0];
          rollerTaps.forEach((freq, idx) => {
            playTactilePop(freq * 1.15, freq * 0.85, 0.04, 0.34, 0.04 + idx * 0.068);
          });
          playVelvetWhoosh(420, 1350, 0.58, 0.42, 0.03);
          playGlassPluck(293.66, 0.55, 0.38, 0.36, 1.25, 0.65);
          playGlassPluck(440.0, 0.6, 0.32, 0.4, 1.25, 0.7);
          pulseVisualizer(720);
          break;
        }

        case 'scrollClose': {
          // Descending wooden-roller turns + downward silk glide as it merges into the icon (louder)
          const closeTaps = [392.0, 329.63, 261.63];
          closeTaps.forEach((freq, idx) => {
            playTactilePop(freq * 1.1, freq * 0.82, 0.04, 0.32, 0.03 + idx * 0.075);
          });
          playVelvetWhoosh(1050, 340, 0.44, 0.36, 0.02);
          playGlassPluck(293.66, 0.42, 0.28, 0.16, 1.2, 0.6);
          pulseVisualizer(520);
          break;
        }

        case 'magicUp':
          playGlassPluck(880.0, 0.16, 0.26, 0, 2.6, 0.68);
          playGlassPluck(1318.51, 0.22, 0.22, 0.032, 3.0, 0.8);
          pulseVisualizer(180);
          break;

        case 'magicDown':
          playGlassPluck(783.99, 0.15, 0.24, 0, 2.2, 0.62);
          playGlassPluck(587.33, 0.2, 0.2, 0.032, 2.0, 0.72);
          pulseVisualizer(170);
          break;

        case 'vortexPortal': {
          // Rising swirling tornado/toofan wind + ascending portal chord climax
          playVelvetWhoosh(180, 1900, 0.88, 0.48, 0);
          playVelvetWhoosh(320, 2400, 0.75, 0.32, 0.12);
          const portalNotes = [261.63, 329.63, 392.0, 523.25, 783.99];
          portalNotes.forEach((freq, idx) => {
            playGlassPluck(
              freq,
              0.45,
              0.24 + idx * 0.02,
              0.08 + idx * 0.11,
              1.6,
              0.78
            );
          });
          pulseVisualizer(900);
          break;
        }

        case 'genieAppear': {
          // Slow, silky magical smoke whoosh + sparkling musical notes rising from the lamp
          playVelvetWhoosh(200, 1250, 1.35, 0.34, 0);
          playVelvetWhoosh(480, 1650, 1.05, 0.22, 0.25);
          const genieNotes = [293.66, 369.99, 440.0, 554.37, 659.25, 739.99, 880.0, 1108.73];
          genieNotes.forEach((freq, idx) => {
            playGlassPluck(
              freq,
              0.68,
              0.24 + idx * 0.01,
              0.08 + idx * 0.115,
              1.6,
              0.82
            );
          });
          pulseVisualizer(1300);
          break;
        }

        case 'doorOpen': {
          // Smooth cinematic wooden door unlatch + airy breeze + dreamy Lydian-9th chorus shimmer
          const lpf = ctx.createBiquadFilter();
          lpf.type = 'lowpass';
          lpf.frequency.setValueAtTime(920, now);
          lpf.connect(dryBus);
          lpf.connect(wetBus);

          // 1. Soft warm wooden door unlatch resonance
          const latchOsc = ctx.createOscillator();
          const latchEnv = ctx.createGain();
          latchOsc.type = 'sine';
          latchOsc.frequency.setValueAtTime(174.61, now);
          latchOsc.frequency.exponentialRampToValueAtTime(108.0, now + 0.22);
          latchEnv.gain.setValueAtTime(0.0001, now);
          latchEnv.gain.linearRampToValueAtTime(Math.max(0.2, 0.28 * scale), now + 0.03);
          latchEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
          latchOsc.connect(latchEnv);
          latchEnv.connect(lpf);
          latchOsc.start(now);
          latchOsc.stop(now + 0.28);

          // 2. Silky door-swing air breeze
          playVelvetWhoosh(180, 640, 0.52, 0.22, 0.02);

          // 3. Dreamy Cmaj9#11 cinematic shimmer (detuned sine pairs for warm chorus bloom)
          const wonderChord = [261.63, 392.0, 493.88, 587.33, 739.99];
          wonderChord.forEach((freq, idx) => {
            const tStart = now + 0.04 + idx * 0.045;
            [1, 1.0035].forEach((detune) => {
              const osc = ctx.createOscillator();
              const env = ctx.createGain();
              const wetSend = ctx.createGain();
              osc.type = 'sine';
              osc.frequency.setValueAtTime(freq * detune, tStart);
              const peak = Math.max(0.08, (0.13 - idx * 0.012) * scale);
              env.gain.setValueAtTime(0.0001, tStart);
              env.gain.linearRampToValueAtTime(peak, tStart + 0.12);
              env.gain.exponentialRampToValueAtTime(0.0001, tStart + 0.95);
              wetSend.gain.setValueAtTime(0.8, tStart);
              osc.connect(env);
              env.connect(lpf);
              env.connect(wetSend);
              wetSend.connect(wetBus);
              osc.start(tStart);
              osc.stop(tStart + 1.0);
            });
          });
          pulseVisualizer(750);
          break;
        }

        case 'immersionDoorOpen': {
          // Unique twin-bolt ivory-and-brass double-door release + Dmaj9 harp cascade
          const lpf = ctx.createBiquadFilter();
          lpf.type = 'lowpass';
          lpf.frequency.setValueAtTime(1650, now);
          lpf.connect(dryBus);
          lpf.connect(wetBus);

          // 1. Twin staggered brass-bolt unlatch clicks
          [
            { delay: 0, startFreq: 1480, endFreq: 880 },
            { delay: 0.055, startFreq: 1760, endFreq: 1040 },
          ].forEach(({ delay, startFreq, endFreq }) => {
            const t = now + delay;
            const boltOsc = ctx.createOscillator();
            const boltEnv = ctx.createGain();
            boltOsc.type = 'triangle';
            boltOsc.frequency.setValueAtTime(startFreq, t);
            boltOsc.frequency.exponentialRampToValueAtTime(endFreq, t + 0.08);
            boltEnv.gain.setValueAtTime(0.0001, t);
            boltEnv.gain.linearRampToValueAtTime(Math.max(0.11, 0.16 * scale), t + 0.008);
            boltEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
            boltOsc.connect(boltEnv);
            boltEnv.connect(lpf);
            boltOsc.start(t);
            boltOsc.stop(t + 0.13);
          });

          // 2. Smooth twin-wing air glide
          playVelvetWhoosh(240, 880, 0.56, 0.18, 0.03);

          // 3. Uplifting Dmaj9 harp cascade (D4, F#4, A4, C#5, E5)
          const dMaj9 = [293.66, 369.99, 440.0, 554.37, 659.25];
          dMaj9.forEach((freq, idx) => {
            const tStart = now + 0.045 + idx * 0.038;
            const osc = ctx.createOscillator();
            const harm = ctx.createOscillator();
            const env = ctx.createGain();
            const harmGain = ctx.createGain();
            const wetSend = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, tStart);
            harm.type = 'sine';
            harm.frequency.setValueAtTime(freq * 2, tStart);

            const peak = Math.max(0.075, (0.14 - idx * 0.012) * scale);
            env.gain.setValueAtTime(0.0001, tStart);
            env.gain.linearRampToValueAtTime(peak, tStart + 0.025);
            env.gain.exponentialRampToValueAtTime(0.0001, tStart + 0.78);

            harmGain.gain.setValueAtTime(0.18, tStart);
            wetSend.gain.setValueAtTime(0.72, tStart);

            osc.connect(env);
            harm.connect(harmGain);
            harmGain.connect(env);
            env.connect(lpf);
            env.connect(wetSend);
            wetSend.connect(wetBus);

            osc.start(tStart);
            harm.start(tStart);
            osc.stop(tStart + 0.82);
            harm.stop(tStart + 0.82);
          });
          pulseVisualizer(980);
          break;
        }

        case 'arenaHover':
          // Delicate crystal chime on card hover
          playGlassPluck(1174.66, 0.14, 0.09, 0, 2.2, 0.55);
          break;

        case 'arenaSelect':
          // Subtle ascending magical sparkle on competition selection
          playGlassPluck(659.25, 0.18, 0.14, 0, 2.0, 0.6);
          playGlassPluck(987.77, 0.22, 0.13, 0.045, 2.2, 0.68);
          playGlassPluck(1318.51, 0.26, 0.11, 0.09, 2.4, 0.75);
          pulseVisualizer(240);
          break;

        case 'arenaCategory':
          // Soft airy whoosh on category switch
          playVelvetWhoosh(320, 920, 0.18, 0.16, 0);
          playGlassPluck(783.99, 0.14, 0.09, 0.02, 1.6, 0.45);
          pulseVisualizer(180);
          break;

        case 'arenaEntrance':
          // Short subtle magical shimmer on section entrance
          playGlassPluck(523.25, 0.24, 0.08, 0, 1.8, 0.65);
          playGlassPluck(783.99, 0.28, 0.08, 0.06, 2.0, 0.7);
          playGlassPluck(1046.5, 0.34, 0.07, 0.12, 2.2, 0.75);
          break;
      }
    },
    [pulseVisualizer]
  );

  const playSound = useCallback(
    (type: SoundEffectType) => {
      if (!soundEnabled) return;
      const nowMs = performance.now();
      const cooldown = SOUND_COOLDOWNS[type] ?? DEFAULT_COOLDOWN;
      const last = lastPlayedRef.current[type] ?? 0;
      if (nowMs - last < cooldown) return;

      const bus = getBus();
      if (!bus) return;

      lastPlayedRef.current[type] = nowMs;
      if (bus.ctx.state === 'suspended') {
        void bus.ctx.resume().then(() => {
          synthesize(bus, type, volume);
        }).catch(() => {});
        return;
      }
      synthesize(bus, type, volume);
    },
    [soundEnabled, volume, getBus, synthesize]
  );

  const setSoundEnabled = useCallback((enabled: boolean) => {
    setSoundEnabledState(enabled);
    try {
      localStorage.setItem(SOUND_STORAGE_KEY, String(enabled));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setVolume = useCallback((vol: number) => {
    const clamped = Math.min(1, Math.max(0, vol));
    setVolumeState(clamped);
    try {
      localStorage.setItem(VOLUME_STORAGE_KEY, String(clamped));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleSound = useCallback(() => {
    hasUserInteractedRef.current = true;
    setSoundEnabledState((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SOUND_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      if (next) {
        const bus = getBus();
        if (bus) {
          synthesize(bus, 'toggleOn', volume);
        }
      }
      return next;
    });
  }, [getBus, synthesize, volume]);

  return (
    <SoundContext.Provider
      value={{
        soundEnabled,
        volume,
        isPlaying,
        toggleSound,
        setSoundEnabled,
        setVolume,
        playSound,
      }}
    >
      {children}
    </SoundContext.Provider>
  );
};

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) {
    throw new Error('useSound must be used inside a SoundProvider');
  }
  return ctx;
}

export function useIconSoundManager() {
  const { playSound } = useSound();
  return useMemo(
    () => ({
      playIconSound: (destinationId: string) => {
        const mapped = DESTINATION_SOUND_MAP[destinationId] ?? 'navClick';
        playSound(mapped);
      },
    }),
    [playSound]
  );
}

export function useInteractionSoundManager() {
  const { playSound } = useSound();
  return useMemo(
    () => ({
      playInteraction: (type: SoundEffectType) => playSound(type),
    }),
    [playSound]
  );
}
