import {
  Home,
  Sparkles,
  Mic,
  Images,
  Flame,
  Orbit,
  Megaphone,
  ShieldCheck,
  Rocket,
  Brain,
  Award,
  type LucideIcon,
} from 'lucide-react';

export interface NavDestination {
  id: string;
  label: string;
  path: string;
  icon: LucideIcon;
  section: 'core' | 'community' | 'leadership';
  tagline: string;
  accent: 'violet' | 'aqua' | 'blue';
  badge?: string;
}

export const NAV_DESTINATIONS: NavDestination[] = [
  {
    id: 'home-lounge',
    label: 'Home Lounge',
    path: '/',
    icon: Home,
    section: 'core',
    tagline: 'Central command & live community pulse',
    accent: 'violet',
  },
  {
    id: 'immersion',
    label: 'Immersion',
    path: '/immersion',
    icon: Sparkles,
    section: 'core',
    tagline: 'Deep interactive labs & experiential zones',
    accent: 'aqua',
    badge: 'Live',
  },
  {
    id: 'speak-booth',
    label: 'Speak Booth',
    path: '/speak-booth',
    icon: Mic,
    section: 'core',
    tagline: 'Voice rooms, open debates & creator pitches',
    accent: 'blue',
  },
  {
    id: 'event-gallery',
    label: 'Event Gallery',
    path: '/event-gallery',
    icon: Images,
    section: 'core',
    tagline: 'Curated visual archive of Nexus moments',
    accent: 'violet',
  },
  {
    id: 'streak-arena',
    label: 'Streak Arena',
    path: '/streak-arena',
    icon: Flame,
    section: 'community',
    tagline: 'Daily momentum, challenges & leaderboards',
    accent: 'aqua',
  },
  {
    id: 'circle-matches',
    label: 'Circle Matches',
    path: '/circle-matches',
    icon: Orbit,
    section: 'community',
    tagline: 'Smart peer matching across skills & passions',
    accent: 'violet',
  },
  {
    id: 'announcements',
    label: 'Announcements',
    path: '/announcements',
    icon: Megaphone,
    section: 'community',
    tagline: 'National dispatches, schedules & alerts',
    accent: 'blue',
    badge: '3',
  },
  {
    id: 'national-core-committee',
    label: 'National Core Committee',
    path: '/national-core-committee',
    icon: ShieldCheck,
    section: 'leadership',
    tagline: 'Governance, council directors & chapters',
    accent: 'violet',
  },
  {
    id: 'startup-launch',
    label: 'Startup Launch',
    path: '/startup-launch',
    icon: Rocket,
    section: 'leadership',
    tagline: 'Youth venture incubator & demo showcase',
    accent: 'aqua',
  },
  {
    id: 'mind-nutrients',
    label: 'Mind Nutrients',
    path: '/mind-nutrients',
    icon: Brain,
    section: 'leadership',
    tagline: 'Curated essays, mental models & frameworks',
    accent: 'blue',
  },
  {
    id: 'impact-brand',
    label: 'Impact & Brand',
    path: '/impact-brand',
    icon: Award,
    section: 'leadership',
    tagline: 'National footprint, metrics & identity kit',
    accent: 'aqua',
  },
];

export const NAV_SECTIONS: { key: NavDestination['section']; title: string }[] = [
  { key: 'core', title: 'Core Spaces' },
  { key: 'community', title: 'Community & Pulse' },
  { key: 'leadership', title: 'Ventures & Impact' },
];
