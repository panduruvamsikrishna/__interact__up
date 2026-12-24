export type SectionIntroVisualId =
  | 'home-lounge'
  | 'immersion'
  | 'speak-booth'
  | 'event-gallery'
  | 'streak-arena'
  | 'circle-matches'
  | 'announcements'
  | 'national-core-committee'
  | 'startup-launchpad'
  | 'mind-nutrients'
  | 'impact-brand';

export interface SectionIntroConfig {
  sectionId: SectionIntroVisualId;
  eyebrow: string;
  title: string;
  description: string;
  surfaceGradient: string;
  accentColor: string;
  pillBg: string;
}

export const SECTION_INTROS: Record<SectionIntroVisualId, SectionIntroConfig> = {
  'home-lounge': {
    sectionId: 'home-lounge',
    eyebrow: 'YOUR SPACE. YOUR PACE.',
    title: 'Connect on your terms.',
    description:
      'Explore the InteractUp community, find active opportunities, and build skills at your own pace.',
    surfaceGradient:
      'radial-gradient(70% 65% at 85% 20%, rgba(233, 224, 255, 0.85) 0%, transparent 70%), radial-gradient(60% 60% at 15% 88%, rgba(244, 213, 194, 0.72) 0%, transparent 70%), linear-gradient(180deg, #FAF8F4 0%, #F4EFE7 100%)',
    accentColor: '#7957E8',
    pillBg: '#E9E0FF',
  },
  immersion: {
    sectionId: 'immersion',
    eyebrow: 'LEARN BY DOING.',
    title: 'Hands-on studios and workshops.',
    description:
      'Join practical learning studios, AI experiments, and collaborative workshops with peer cohorts.',
    surfaceGradient:
      'radial-gradient(70% 65% at 82% 24%, rgba(233, 224, 255, 0.9) 0%, transparent 70%), radial-gradient(55% 55% at 18% 85%, rgba(220, 232, 213, 0.75) 0%, transparent 70%), linear-gradient(180deg, #FAF8F4 0%, #F1EDF8 100%)',
    accentColor: '#7957E8',
    pillBg: '#E9E0FF',
  },
  'speak-booth': {
    sectionId: 'speak-booth',
    eyebrow: 'FIND YOUR VOICE.',
    title: 'Confidence begins with one conversation.',
    description:
      'Challenge yourself, express your thoughts and develop your communication skills through spontaneous speaking experiences.',
    surfaceGradient:
      'radial-gradient(70% 65% at 84% 22%, rgba(244, 213, 194, 0.88) 0%, transparent 70%), radial-gradient(55% 55% at 16% 85%, rgba(246, 222, 104, 0.45) 0%, transparent 70%), linear-gradient(180deg, #FAF8F4 0%, #F8EFE7 100%)',
    accentColor: '#F2772F',
    pillBg: '#F4D5C2',
  },
  'event-gallery': {
    sectionId: 'event-gallery',
    eyebrow: 'MOMENTS THAT MATTER.',
    title: 'Every moment tells a story.',
    description:
      'Explore the events, experiences, achievements and memories created by the InteractUp community.',
    surfaceGradient:
      'radial-gradient(70% 65% at 84% 20%, rgba(240, 228, 230, 0.92) 0%, transparent 70%), radial-gradient(55% 55% at 15% 86%, rgba(233, 224, 255, 0.7) 0%, transparent 70%), linear-gradient(180deg, #FAF8F4 0%, #F5ECF0 100%)',
    accentColor: '#C564C4',
    pillBg: '#F0E4E6',
  },
  'streak-arena': {
    sectionId: 'streak-arena',
    eyebrow: 'STAY CONSISTENT.',
    title: 'Build steady daily habits.',
    description:
      'Track your check-ins, keep your streak going, and turn small daily efforts into steady progress.',
    surfaceGradient:
      'radial-gradient(70% 65% at 84% 22%, rgba(213, 240, 120, 0.52) 0%, transparent 70%), radial-gradient(55% 55% at 18% 85%, rgba(220, 232, 213, 0.8) 0%, transparent 70%), linear-gradient(180deg, #FAF8F4 0%, #F0F3E8 100%)',
    accentColor: '#3FB874',
    pillBg: '#DCE8D5',
  },
  'circle-matches': {
    sectionId: 'circle-matches',
    eyebrow: 'CONNECTIONS THAT MATTER.',
    title: 'Find your people.',
    description:
      'Discover meaningful peer connections, meet like-minded students and build your own circle.',
    surfaceGradient:
      'radial-gradient(70% 65% at 85% 22%, rgba(244, 213, 194, 0.85) 0%, transparent 70%), radial-gradient(55% 55% at 15% 86%, rgba(233, 224, 255, 0.78) 0%, transparent 70%), linear-gradient(180deg, #FAF8F4 0%, #F6EFEA 100%)',
    accentColor: '#F2772F',
    pillBg: '#F4D5C2',
  },
  announcements: {
    sectionId: 'announcements',
    eyebrow: 'STAY IN THE LOOP.',
    title: 'Never miss what matters.',
    description:
      'Discover the latest updates, opportunities, announcements and important community news.',
    surfaceGradient:
      'radial-gradient(70% 65% at 84% 20%, rgba(244, 235, 198, 0.85) 0%, transparent 70%), radial-gradient(55% 55% at 16% 86%, rgba(244, 213, 194, 0.68) 0%, transparent 70%), linear-gradient(180deg, #FAF8F4 0%, #F6F2E7 100%)',
    accentColor: '#E9C22E',
    pillBg: '#F4EBC6',
  },
  'national-core-committee': {
    sectionId: 'national-core-committee',
    eyebrow: 'LEADERSHIP & GOVERNANCE.',
    title: 'Lead beyond your campus.',
    description:
      'Discover the people, responsibilities and opportunities shaping the InteractUp community.',
    surfaceGradient:
      'radial-gradient(70% 65% at 84% 22%, rgba(233, 224, 255, 0.86) 0%, transparent 70%), radial-gradient(55% 55% at 16% 86%, rgba(220, 232, 213, 0.72) 0%, transparent 70%), linear-gradient(180deg, #FAF8F4 0%, #F2EFF7 100%)',
    accentColor: '#7957E8',
    pillBg: '#E9E0FF',
  },
  'startup-launchpad': {
    sectionId: 'startup-launchpad',
    eyebrow: 'IDEAS INTO IMPACT.',
    title: 'From dorm-room ideas to demo day.',
    description:
      'Transform your ideas into ventures through mentorship, MVP development, feedback and startup opportunities.',
    surfaceGradient:
      'radial-gradient(70% 65% at 84% 20%, rgba(244, 213, 194, 0.85) 0%, transparent 70%), radial-gradient(55% 55% at 16% 86%, rgba(213, 240, 120, 0.48) 0%, transparent 70%), linear-gradient(180deg, #FAF8F4 0%, #F7EFE9 100%)',
    accentColor: '#F2772F',
    pillBg: '#F4D5C2',
  },
  'mind-nutrients': {
    sectionId: 'mind-nutrients',
    eyebrow: 'FEED YOUR THINKING.',
    title: 'Grow through shared knowledge.',
    description:
      'Exchange ideas, explore new perspectives and learn from a community of ambitious student minds.',
    surfaceGradient:
      'radial-gradient(70% 65% at 84% 20%, rgba(220, 232, 213, 0.9) 0%, transparent 70%), radial-gradient(55% 55% at 16% 86%, rgba(233, 224, 255, 0.68) 0%, transparent 70%), linear-gradient(180deg, #FAF8F4 0%, #EFF4EC 100%)',
    accentColor: '#3FB874',
    pillBg: '#DCE8D5',
  },
  'impact-brand': {
    sectionId: 'impact-brand',
    eyebrow: 'CREATE YOUR IDENTITY.',
    title: 'Make your work speak.',
    description:
      'Explore opportunities to build your personal brand, showcase your impact and create meaningful recognition.',
    surfaceGradient:
      'radial-gradient(70% 65% at 84% 20%, rgba(236, 214, 226, 0.88) 0%, transparent 70%), radial-gradient(55% 55% at 16% 86%, rgba(244, 213, 194, 0.7) 0%, transparent 70%), linear-gradient(180deg, #FAF8F4 0%, #F5EDF2 100%)',
    accentColor: '#C564C4',
    pillBg: '#ECD6E2',
  },
};
