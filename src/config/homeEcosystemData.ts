export interface ActiveCompetitionItem {
  id: string;
  title: string;
  status: 'ACTIVE COMPETITION' | 'LIVE WORKSHOP' | 'ONGOING CHALLENGE';
  statusTone: 'amber' | 'rose' | 'mint';
  shortSummary: string;
  fullDetails: string;
  routePath: string;
}

export interface WorkPromiseItem {
  audience: string;
  badgeTone: 'primary' | 'secondary' | 'blue';
  title: string;
  description: string;
}

export interface LiveProjectTrack {
  id: string;
  title: string;
  shortDesc: string;
  badge: string;
  badgeTone: 'mint' | 'amber';
  detailDesc: string;
  cities: string[];
}

export type EcosystemCategory =
  | 'Soft Skills & Stage'
  | 'Hard Skills & Careers'
  | 'Execution & Startups'
  | 'Wellness & Global';

export interface EcosystemCardItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  category: EcosystemCategory;
  accent: 'primary' | 'secondary' | 'blue';
  routePath: string;
}

export const ACTIVE_COMPETITIONS: ActiveCompetitionItem[] = [
  {
    id: 'co-founder-social-brand',
    title: "Be a Co-Founder: Build India's Next Social Experiences Brand",
    status: 'ACTIVE COMPETITION',
    statusTone: 'amber',
    shortSummary:
      'An experiential entrepreneurship competition designed for aspiring founders to build a scalable venture in the social experiences industry.',
    fullDetails:
      "Be a Co-Founder: Build India's Next Social Experiences Brand is an experiential entrepreneurship competition by InteractUp, designed for aspiring entrepreneurs who want to move beyond business ideas and build a real, scalable venture in the social experiences industry. Participants will work on identifying market opportunities, developing innovative concepts, designing business models, planning operations, building customer acquisition strategies, and solving real-world business challenges.",
    routePath: '/startup-launch',
  },
  {
    id: 'nexus-national-hackathon',
    title: 'InteractUp NEXUS National Hackathon',
    status: 'ACTIVE COMPETITION',
    statusTone: 'amber',
    shortSummary:
      'Multi-round, project-based competition pushing UI/UX, technology, and AI with a ₹50,000 prize pool + ₹50,000 bonus.',
    fullDetails:
      "InteractUp NEXUS National Hackathon is a multi-round, project-based competition where innovation meets technology. Participants will redesign, develop and deploy a functional version of InteractUp's website, pushing the boundaries of creativity, UI/UX and technology using any tools, including AI. With a ₹50,000 prize pool, an additional ₹50,000 exceptional-work bonus and internship opportunities, NEXUS challenges aspiring innovators to turn bold ideas into real-world digital experiences.",
    routePath: '/announcements',
  },
  {
    id: 'great-debate-delimitation',
    title: 'The Great Debate: Delimitation and the Future of Political Representation',
    status: 'ACTIVE COMPETITION',
    statusTone: 'amber',
    shortSummary:
      'National-level debate examining how delimitation shapes India’s political landscape, federal fairness, and representation.',
    fullDetails:
      'The Great Debate: Delimitation and the Future of Political Representation is a national-level debate competition that invites students and young professionals to examine democratic and constitutional questions. Centred on the balance between population-based representation and federal fairness, participants test critical thinking, research, public speaking, rebuttal, and quick decision-making through assigned-side arguments, crossfire, and surprise motions.',
    routePath: '/speak-booth',
  },
  {
    id: 'impromptu-debates-stage',
    title: 'Impromptu Debates & Stage Presence',
    status: 'ACTIVE COMPETITION',
    statusTone: 'amber',
    shortSummary:
      'Ditch the stage fright: get a surprise topic, share your ideas in 2 minutes, and claim your certified winner badge.',
    fullDetails:
      'Ditch the stage fright! Register for this quick, fun impromptu speaking challenge. Get a surprise topic, share your ideas in 2 minutes, and claim your certified winner badge. 100% friendly and supportive.',
    routePath: '/speak-booth',
  },
  {
    id: 'connect-circle-wellness',
    title: 'Connect Circle Wellness Mixer',
    status: 'LIVE WORKSHOP',
    statusTone: 'rose',
    shortSummary:
      'Share stories, play bonding games, and connect with peers who support your mental health and soft-skills goals.',
    fullDetails:
      'Looking to make authentic friends? Jump into our next curated wellness session! Share stories, play bonding games, and connect with people who support your mental health and soft-skills goals.',
    routePath: '/circle-matches',
  },
  {
    id: 'collaborative-soft-skills',
    title: 'Collaborative Soft Skills Casing Challenge',
    status: 'ONGOING CHALLENGE',
    statusTone: 'mint',
    shortSummary:
      'Solve practical business and social problems in friendly groups of 3 while gaining confident collaboration experience.',
    fullDetails:
      'Solve practical business and social problems in friendly groups of 3. Excellent for learning team leadership, building active communication skills, and gaining confident collaboration experience.',
    routePath: '/immersion',
  },
];

export const WORK_PROMISE_ITEMS: WorkPromiseItem[] = [
  {
    audience: 'STUDENTS',
    badgeTone: 'primary',
    title: 'Leadership, Careers & Real Execution',
    description:
      'Leadership skills, future-ready skills, CV building & interview crack prep, live projects, internships, freelancing opportunities, volunteering opportunities, and resource materials with the latest AI updates.',
  },
  {
    audience: 'WORKING PROFESSIONALS',
    badgeTone: 'secondary',
    title: 'Domain Circles, Wealth & Meetups',
    description:
      'Online & offline professional networking meetups, domain-specific communities across Engineering, Medical, Law, Management, Finance & Tech, a Saving & Investment Community, plus additional project & freelancing opportunities.',
  },
  {
    audience: 'STARTUPS & BUILDERS',
    badgeTone: 'blue',
    title: 'Funding, Summits & Global Testing Ground',
    description:
      'Funding opportunities, latest ecosystem exposure, startup summits, business exposure & meetups, pitching competitions, plus a testing ground where new ideas are tried & tested internationally and by interested builders.',
  },
];

export const IMPACT_METRICS = [
  { value: '6,000+', label: 'Active Student Members', sub: 'Across 45+ premier institutions' },
  { value: '120+', label: 'National Showcases', sub: 'Impromptu & parliamentary formats' },
  { value: '45+', label: 'Campus Chapters', sub: 'Tier-1 B-schools to regional universities' },
  { value: '15,000+', label: 'Peer Connections', sub: 'Zero business-card transactional bias' },
  { value: '98%', label: 'Anxiety Reduction', sub: 'Reported within first 3 speaking cohorts' },
];

export const IMPACT_PILLARS = [
  {
    title: 'Fearless Impromptu Expression',
    description:
      'Instead of rehearsed scripts, members practice spontaneous 2-minute topics with constructive feedback to build lasting stage confidence.',
  },
  {
    title: 'Non-Transactional Fellowship',
    description:
      'No formal hierarchy or networking pressure. First-year undergraduates connect as equals with MBA scholars and startup builders.',
  },
  {
    title: 'Placement & Corporate Edge',
    description:
      'Members practice spontaneous case studies, unstructured group discussions, and interview storytelling to prepare for campus placements.',
  },
  {
    title: 'Mental Wellness & Sanctuary',
    description:
      'Academic stress and isolation are real. Our weekly wellness mixers offer a supportive space to unwind, talk openly, and connect.',
  },
];

export const IMPACT_MILESTONES = [
  {
    kicker: 'FLAGSHIP EVENT',
    title: 'National Inter-College Impromptu Debate Championship',
    description:
      'Over 1,200 delegates from across 35 campuses competed in spontaneous clash rounds, adjudicated by seasoned debate masters and corporate alumni.',
  },
  {
    kicker: 'COMMUNITY OUTREACH',
    title: 'Tier-2 & Tier-3 Equal Expression Fellowship',
    description:
      'Sponsored 100% free speech coaching and English fluency cohorts for over 850 students from small-town colleges seeking equal placement footing.',
  },
  {
    kicker: 'EXECUTIVE MENTORSHIP',
    title: 'Corporate Leaders Fireside & Casing Conclave',
    description:
      'Partnered with industry directors and McKinsey/BCG alumni to deliver practical casing masterclasses and boardroom communication simulations.',
  },
];

export const LIVE_PROJECT_TRACKS: LiveProjectTrack[] = [
  {
    id: 'mystery-audit',
    title: 'Mystery Audit',
    shortDesc: 'Pan-India store, branch & customer experience audits',
    badge: 'Past Live Project',
    badgeTone: 'mint',
    detailDesc:
      'Mystery shopping, service-quality scoring, SOP compliance verification, and structured field reports delivered across retail and banking touchpoints.',
    cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Hyderabad', 'Tier-2/3 Hubs'],
  },
  {
    id: 'fixed-asset-audit',
    title: 'Fixed Asset Audit',
    shortDesc: 'Physical asset verification, tagging & location reconciliation',
    badge: 'Past Live Project',
    badgeTone: 'mint',
    detailDesc:
      'Barcode/QR asset tagging, condition checks, and register reconciliation executed by trained student audit teams across enterprise offices.',
    cities: ['Delhi NCR', 'Mumbai', 'Chennai', 'Bengaluru', 'Kolkata', 'Tier-2/3 Hubs'],
  },
  {
    id: 'stock-audit',
    title: 'Stock Audit',
    shortDesc: 'Warehouse & retail physical inventory verification',
    badge: 'Past Live Project - Pan-India',
    badgeTone: 'mint',
    detailDesc:
      'Physical inventory counting, SKU-level reconciliation, expiry/damage checks, and warehouse verification conducted across regional hubs with disciplined reporting.',
    cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Tier-2/3 Hubs'],
  },
  {
    id: 'market-youth-research',
    title: 'Pan-India Market & Youth Research',
    shortDesc: 'Primary field surveys, retail checks & youth consumer insights',
    badge: 'Pan-India Track',
    badgeTone: 'amber',
    detailDesc:
      'Primary campus and city consumer interviews, price-point testing, and structured insight decks for emerging consumer brands.',
    cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Jaipur', 'Chandigarh', 'Tier-2/3 Hubs'],
  },
  {
    id: 'campus-activation',
    title: 'Campus Activation & Youth Awareness',
    shortDesc: '45+ campus outreach, product launches & brand awareness drives',
    badge: 'Pan-India Track',
    badgeTone: 'amber',
    detailDesc:
      'On-ground student chapter activations, product sampling, workshop hosting, and measurable campus engagement campaigns.',
    cities: ['45+ Campuses', 'Delhi NCR', 'Bengaluru', 'Pune', 'Mumbai', 'Tier-2/3 Hubs'],
  },
  {
    id: 'corporate-collaborations',
    title: 'Corporate Collaborations & Competitions',
    shortDesc: 'Custom corporate collaborations, case leagues & managed competitions',
    badge: 'Pan-India Track',
    badgeTone: 'amber',
    detailDesc:
      'End-to-end corporate case challenges, talent discovery sprints, and real-world problem statements solved by vetted student cohorts.',
    cities: ['Pan-India', 'Delhi NCR', 'Bengaluru', 'Mumbai', 'Hyderabad', 'Tier-2/3 Hubs'],
  },
];

export const ECOSYSTEM_CATEGORIES: readonly EcosystemCategory[] = [
  'Soft Skills & Stage',
  'Hard Skills & Careers',
  'Execution & Startups',
  'Wellness & Global',
] as const;

export const ECOSYSTEM_CARDS: EcosystemCardItem[] = [
  {
    id: 'core-student-community',
    badge: 'Mock Interviews & Contests',
    title: 'Core Student Community',
    description:
      'Mock interviews, national speaking competitions, and peer learning across every academic stream to build real-world confidence.',
    category: 'Soft Skills & Stage',
    accent: 'primary',
    routePath: '/speak-booth',
  },
  {
    id: 'interactup-professionals',
    badge: 'Networking & Career Moves',
    title: 'InteractUp Professionals',
    description:
      'Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions, and insights.',
    category: 'Hard Skills & Careers',
    accent: 'secondary',
    routePath: '/circle-matches',
  },
  {
    id: 'fluency-weekend-sessions',
    badge: 'Soft & Interpersonal Skills',
    title: 'Fluency & Weekend Sessions',
    description:
      'Weekly certified fluency batches, impromptu debates, and interpersonal skill circles built to help students overcome stage fear—100% free.',
    category: 'Soft Skills & Stage',
    accent: 'blue',
    routePath: '/speak-booth',
  },
  {
    id: 'mind-nutrients-eco',
    badge: 'Valuations, AI & Strategy',
    title: 'Mind Nutrients',
    description:
      'Invite-only peer sessions teaching hard skills including financial valuations, latest AI updates, AI tools, and practical business strategy.',
    category: 'Hard Skills & Careers',
    accent: 'primary',
    routePath: '/mind-nutrients',
  },
  {
    id: 'live-projects-eco',
    badge: 'Audits, Research & Corporate',
    title: 'Live Projects',
    description:
      'Multi-city industry assignments including stock audits, mystery & fixed asset audits, market research, and direct corporate collaborations.',
    category: 'Execution & Startups',
    accent: 'secondary',
    routePath: '/immersion',
  },
  {
    id: 'inspire-talk-eco',
    badge: 'Leaders & Founders',
    title: 'InspireTalk (Leadership)',
    description:
      'Curated speaker sessions where industry leaders, VPs, and founders share candid execution lessons and career advice.',
    category: 'Hard Skills & Careers',
    accent: 'blue',
    routePath: '/event-gallery',
  },
  {
    id: 'theatre-group-eco',
    badge: 'Stage Acting & Expression',
    title: 'Theatre Group',
    description:
      'Expressive stage acting, storytelling, and scriptwriting collectives that build vocal projection and natural stage presence.',
    category: 'Soft Skills & Stage',
    accent: 'primary',
    routePath: '/speak-booth',
  },
  {
    id: 'linkedin-branding-eco',
    badge: 'Profile & Audience Growth',
    title: 'LinkedIn Personal Branding',
    description:
      'Structured profile optimization, organic LinkedIn reach growth, CV reviews, and collaborative professional visibility.',
    category: 'Hard Skills & Careers',
    accent: 'secondary',
    routePath: '/impact-brand',
  },
  {
    id: 'blueprint-syndicate-eco',
    badge: 'Build & Test New Ideas',
    title: 'Blueprint Syndicate',
    description:
      'Collaborative innovation syndicate where builders design business models, prototype concepts, and test new ideas live.',
    category: 'Execution & Startups',
    accent: 'blue',
    routePath: '/startup-launch',
  },
  {
    id: 'startup-group-eco',
    badge: 'Funding Expos & Summits',
    title: 'Start-Up Group',
    description:
      'Founder ecosystem connecting early-stage startups with funding expos, venture capital pathways, pitch arenas, and business exposure.',
    category: 'Execution & Startups',
    accent: 'primary',
    routePath: '/startup-launch',
  },
  {
    id: 'connect-circle-eco',
    badge: 'Friendships & Wellbeing',
    title: 'Connect Circle',
    description:
      'Supportive peer circles where students build genuine friendships and find steady company through stressful academic seasons.',
    category: 'Wellness & Global',
    accent: 'secondary',
    routePath: '/circle-matches',
  },
  {
    id: 'interactup-social-eco',
    badge: 'Schools & Community Care',
    title: 'InteractUp Social',
    description:
      'Grassroots social welfare drives across schools and local communities delivering education support and civic impact.',
    category: 'Wellness & Global',
    accent: 'blue',
    routePath: '/impact-brand',
  },
];
