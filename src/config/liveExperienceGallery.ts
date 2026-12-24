export type GalleryArchiveCategory =
  | 'Leader Talks'
  | 'Debates & Battles'
  | 'Reels & Clips'
  | 'Workshops & Meetups';

export interface LiveGalleryItem {
  id: string;
  kind: 'video' | 'info';
  category: GalleryArchiveCategory;
  title: string;
  description: string;
  speakerOrHost: string;
  highlights: string[];
  accent: 'primary' | 'secondary' | 'blue';
  /**
   * Optional 11-character YouTube Video ID (e.g. "dQw4w9WgXcQ").
   * Used on `kind: 'video'` items to load the YouTube thumbnail and 16:9 embed.
   */
  youtubeId: string | null;
  youtubeSearchQuery?: string;
}

export const GALLERY_ARCHIVE_CATEGORIES: readonly GalleryArchiveCategory[] = [
  'Leader Talks',
  'Debates & Battles',
  'Reels & Clips',
  'Workshops & Meetups',
] as const;

export function getYouTubeThumbUrl(videoId: string): string {
  return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
}

export function getYouTubeFallbackThumbUrl(videoId: string): string {
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

export function getYouTubeEmbedSrc(videoId: string, autoplay = true): string {
  return `https://www.youtube.com/embed/${videoId}?autoplay=${autoplay ? 1 : 0}&rel=0&modestbranding=1`;
}

export function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  const match = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

export const LIVE_EXPERIENCE_ITEMS: LiveGalleryItem[] = [
  // ── Reels & Clips (Video Cards — Tech & Speaking) ─────────────────────────
  {
    id: 'tech-showcase-ai-builders',
    kind: 'video',
    category: 'Reels & Clips',
    title: 'Tech Showcase: AI Product Demos',
    description:
      'Student-built AI prototypes and hackathon demos showing rapid iteration, problem framing, and practical engineering.',
    speakerOrHost: 'InteractUp Tech & Immersion Track',
    highlights: [
      'End-to-end student AI prototypes demonstrated live',
      'Practical evaluation loops and usability testing notes',
      'Rapid technical Q&A with mentors and peer builders',
    ],
    accent: 'primary',
    youtubeId: 'agVyB4HJGPw',
    youtubeSearchQuery: 'student AI hackathon product demo showcase',
  },
  {
    id: 'tech-workshop-system-design',
    kind: 'video',
    category: 'Reels & Clips',
    title: 'Tech Workshop: Web & System Design',
    description:
      'A practical technical session walking through modern frontend architecture, interactive UI workflows, and scalable system basics.',
    speakerOrHost: 'InteractUp Engineering & Design Circle',
    highlights: [
      'Breaking ambiguous product briefs into clean system diagrams',
      'Hands-on modern web architecture and performance habits',
      'Live peer code and architecture critique',
    ],
    accent: 'secondary',
    youtubeId: '2qtgegNSUoE',
    youtubeSearchQuery: 'web development system design workshop for students',
  },
  {
    id: 'reel-jam-speaking-clash',
    kind: 'video',
    category: 'Reels & Clips',
    title: 'Reel: JAM 2.0 Speaking Clash',
    description:
      'Recap of student participants building speaking confidence through 60-second impromptu rounds.',
    speakerOrHost: 'JAM 2.0 National Chapter',
    highlights: [
      '60-second uninterrupted speaking rounds with zero hesitation',
      'Live buzzer challenges for wit, fluency, and articulation',
      'Cross-campus student finalists competing head-to-head',
    ],
    accent: 'blue',
    youtubeId: 'yYXLkgu_UsA',
    youtubeSearchQuery: 'InteractUp JAM 2.0 Speaking Clash',
  },
  {
    id: 'reel-2-jam-speaking-clash',
    kind: 'video',
    category: 'Reels & Clips',
    title: 'Reel 2: JAM 2.0 Speaking Clash',
    description:
      'Fast-paced Just A Minute (JAM) rounds showcasing rapid upskilling and stage presence.',
    speakerOrHost: 'JAM 2.0 Finals',
    highlights: [
      'Instant topic draws testing adaptability and storytelling',
      'Audience cheer & peer-scored stage confidence metrics',
      'Highlights from regional chapter qualifiers',
    ],
    accent: 'primary',
    youtubeId: 'Jatd_hIptm8',
    youtubeSearchQuery: 'Just A Minute JAM speaking clash InteractUp',
  },

  // ── Leader Talks (Information Cards) ──────────────────────────────────────
  {
    id: 'inspire-talk-agam-agarwal',
    kind: 'info',
    category: 'Leader Talks',
    title: 'Inspire Talk: Agam Agarwal',
    description:
      'Tech Lead Agam Agarwal shares keys to scaling operations and cracking software mastermind frameworks.',
    speakerOrHost: 'Cofounder - Anyway • CA Final AIR 31 • EY-Parthenon',
    highlights: [
      'The founder leap taken at peak security — CA finalist & ranker',
      'How a startup idea was validated and built even when it felt too soon',
      'How momentum became the backup stronger than any Plan B',
    ],
    accent: 'primary',
    youtubeId: null,
  },
  {
    id: 'inspire-talk-rajeev-tiwary',
    kind: 'info',
    category: 'Leader Talks',
    title: 'Inspire Talk: Rajeev Tiwary',
    description:
      'VP-level strategic insights on leading teams, driving execution, and launching soft-skill growth hubs.',
    speakerOrHost: 'Strategy Consultant • IIMA • Harvard Business School',
    highlights: [
      'His journey & real consulting experiences across M&A',
      'How to break into consulting from any academic background',
      'Resume and interview tactics that top firms look for today',
    ],
    accent: 'secondary',
    youtubeId: null,
  },
  {
    id: 'leader-talk-ca-cfa-elite',
    kind: 'info',
    category: 'Leader Talks',
    title: 'Leader Talk: CA & CFA Elite',
    description:
      'An open masterclass exploring operational rigor and structured corporate problem-solving, welcoming learners across every stream.',
    speakerOrHost: 'CA Sai Charan & Unnati Jain',
    highlights: [
      'Real-world comparisons of CA, CFA, and Investment Banking tracks',
      'How to prepare for finance interviews & corporate case rounds',
      'Building a standout personal brand on LinkedIn while in college',
    ],
    accent: 'blue',
    youtubeId: null,
  },
  {
    id: 'leader-talk-hr-volvo',
    kind: 'info',
    category: 'Leader Talks',
    title: 'Leader Talk: HR Lead, Volvo India',
    description:
      'Deep dive into recruitment psychology, resume casing reviews, and building corporate communication value.',
    speakerOrHost: 'Aravind Warrier • HR Lead, Volvo India',
    highlights: [
      '20+ years of HR leadership insights across IT & manufacturing',
      'What hiring panels actually evaluate in campus interviews',
      'Turning student leadership projects into measurable resume impact',
    ],
    accent: 'primary',
    youtubeId: null,
  },
  {
    id: 'leader-talk-vp-paytm',
    kind: 'info',
    category: 'Leader Talks',
    title: 'Leader Talk: VP, Paytm',
    description:
      'Tech operations, scaling customer products, and starting up as early-stage Gen-Z builders.',
    speakerOrHost: 'Ashish Agarwal • Vice President, Paytm',
    highlights: [
      'Essential skills for C-level product and growth roles',
      'Resume & communication frameworks for high-ownership teams',
      'Building leadership habits early in university life',
    ],
    accent: 'secondary',
    youtubeId: null,
  },
  {
    id: 'leader-talk-darpan-vashishtha',
    kind: 'info',
    category: 'Leader Talks',
    title: 'Leader Talk: Darpan Vashishtha',
    description:
      'Corporate career blueprints, imposter syndrome elimination, and structured personal branding strategies.',
    speakerOrHost: 'CEO, Chaudhary Group • Ex-CFO BIBA & Hero Motors',
    highlights: [
      '20+ years of global leadership & financial stewardship lessons',
      'Insider tips to crack executive-level interviews',
      'Overcoming imposter syndrome when stepping into big rooms',
    ],
    accent: 'blue',
    youtubeId: null,
  },
  {
    id: 'leader-talk-vp-bain',
    kind: 'info',
    category: 'Leader Talks',
    title: 'Leader Talk: VP, Bain & Company',
    description:
      'Case interview frameworks, casing essentials, and operations mastery from a top-tier consulting leader.',
    speakerOrHost: 'Shailendra Singh • Vice President, Bain & Company',
    highlights: [
      'Breaking myths around non-conventional career paths',
      'Structured problem-solving used across MBB consulting',
      'Real leadership habits that compound over a decade',
    ],
    accent: 'primary',
    youtubeId: null,
  },

  // ── Debates & Battles (Information Cards) ─────────────────────────────────
  {
    id: 'intense-speaking-battle',
    kind: 'info',
    category: 'Debates & Battles',
    title: 'Intense Speaking Battle',
    description:
      'An impromptu debating tournament designed to help students build speaking confidence through live rounds.',
    speakerOrHost: 'Debate • Turncoat • JAM • Mock Press',
    highlights: [
      'Formal two-side argumentative battle on a live motion',
      'Turncoat rounds switching For & Against on command',
      'JAM 1-minute uninterrupted speaking with wit and fluency',
    ],
    accent: 'secondary',
    youtubeId: null,
  },
  {
    id: 'weekly-speaking-battle',
    kind: 'info',
    category: 'Debates & Battles',
    title: 'Weekly Speaking Battle',
    description:
      "Weekend active showcases where builders practice impromptu debates under Mrs. Shweta Shukla's coaching.",
    speakerOrHost: 'Battle of Nations • 10 Teams, 10 Nations',
    highlights: [
      'Mock UN × Debate Battle × Live Cross-Examination format',
      'Every team gets a turn as Defending Orator & Rebuttal Spy',
      'Structured coaching feedback after every round',
    ],
    accent: 'blue',
    youtubeId: null,
  },
  {
    id: 'orators-arena-tournament',
    kind: 'info',
    category: 'Debates & Battles',
    title: "The Orator's Arena Tournament",
    description:
      'Public speaking battles structured with dynamic topics and peer-evaluated scoring feedback.',
    speakerOrHost: 'Battle of Minds • Virtual Arena',
    highlights: [
      'Public speaking challenges & critical thinking drills',
      'Extempore sparks, intense discussions, and case battles',
      'Peer-evaluated scoring with certificate & LOA for winners',
    ],
    accent: 'primary',
    youtubeId: null,
  },
  {
    id: 'turncoat-debate-challenge',
    kind: 'info',
    category: 'Debates & Battles',
    title: 'Turncoat Debate Challenge',
    description:
      'Impromptu turncoat round practice to sharpen quick thinking and build stage confidence over 3 days.',
    speakerOrHost: 'Speak For & Against the Same Topic',
    highlights: [
      'Rapid perspective-switching on command mid-speech',
      'Builds spontaneity, balanced reasoning, and stage composure',
      'Friendly practice grounds for first-time speakers',
    ],
    accent: 'secondary',
    youtubeId: null,
  },

  // ── Workshops & Meetups (Information Cards) ───────────────────────────────
  {
    id: 'conclave-bengaluru-chapter',
    kind: 'info',
    category: 'Workshops & Meetups',
    title: 'InteractUp Conclave Bengaluru',
    description:
      '650+ student delegates, 18 live product demos, and offline networking chapters across campus hubs.',
    speakerOrHost: 'Bengaluru Offline Chapter',
    highlights: [
      '18 student-built AI and hardware demo tables',
      'Keynote panels with founders and campus leads',
      'Cross-university peer networking & photo archive',
    ],
    accent: 'primary',
    youtubeId: null,
  },
  {
    id: 'designers-storytellers-circle',
    kind: 'info',
    category: 'Workshops & Meetups',
    title: 'Designers & Storytellers Meetup',
    description:
      'Zine-making tables, live UI teardowns, and community photography workshops.',
    speakerOrHost: 'Mumbai Creative Circle',
    highlights: [
      'Hands-on zine & editorial layout sprint',
      'Live UI/UX portfolio teardowns with senior fellows',
      'Golden-hour campus photography & storytelling walk',
    ],
    accent: 'blue',
    youtubeId: null,
  },
];
