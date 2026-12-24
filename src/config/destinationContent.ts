import type { ExternalApplicationConfig } from './externalLinks';

export interface DestinationCardItem {
  tag: string;
  title: string;
  subtitle: string;
  meta: string;
  accent: 'primary' | 'secondary' | 'blue';
  filterGroup?: 'groupA' | 'groupB';
}

export interface DestinationSpotlightItem {
  label: string;
  detail: string;
  status: string;
  tag: string;
}

export interface DestinationSpotlight {
  title: string;
  subtitle: string;
  badge: string;
  items: DestinationSpotlightItem[];
}

export interface DestinationIdeaPrompt {
  title: string;
  subtitle: string;
  placeholder: string;
}

export type DestinationLayoutArchetype =
  | 'bento'
  | 'split'
  | 'timeline'
  | 'editorial';

export type DestinationTint = 'peach' | 'lavender' | 'mint' | 'sky';

export interface DestinationContent {
  eyebrow: string;
  headline: string;
  description: string;
  primaryAction: string;
  layout: DestinationLayoutArchetype;
  tint: DestinationTint;
  applicationLinkKey?: keyof ExternalApplicationConfig;
  stats: { label: string; value: string }[];
  filterTabs: [string, string, string];
  cards: DestinationCardItem[];
  spotlight: DestinationSpotlight;
  milestones: [string, string, string];
  ideaPrompt: DestinationIdeaPrompt;
}

export const DESTINATION_CONTENT: Record<string, DestinationContent> = {
  'home-lounge': {
    eyebrow: 'National Student Collective',
    headline: 'A Space Where Students Connect, Practice & Lead',
    description:
      'InteractUp brings students together across campuses so no one has to grow alone. Home Lounge is the main hub for campus initiatives, peer circles, speaking sessions, and national student programs.',
    primaryAction: 'Explore Active Circles',
    layout: 'bento',
    tint: 'peach',
    stats: [
      { label: 'Active Students', value: '12,480' },
      { label: 'Campus Chapters', value: '42' },
      { label: 'Live Initiatives', value: '186' },
    ],
    filterTabs: ['All Highlights', 'Featured', 'Community Picks'],
    cards: [
      {
        tag: 'Featured Sprint',
        title: 'Nexus National Ideathon',
        subtitle: 'Cross-campus teams co-designing civic & edtech prototypes.',
        meta: '320 teams participating',
        accent: 'primary',
        filterGroup: 'groupA',
      },
      {
        tag: 'Live Audio',
        title: 'Founder Fireside in Speak Booth',
        subtitle: 'Student founders sharing zero-to-one campus launch playbooks.',
        meta: 'Starting in 18 mins',
        accent: 'secondary',
        filterGroup: 'groupB',
      },
      {
        tag: 'Community Pulse',
        title: 'Weekly Peer Matchmaking',
        subtitle: 'Pair with designers, engineers, and storytellers across India.',
        meta: '94% match satisfaction',
        accent: 'blue',
        filterGroup: 'groupB',
      },
      {
        tag: 'Chapter Spotlight',
        title: 'Campus Builders Welcome Kit',
        subtitle: 'Everything new members need to join circles, labs, and weekly jams.',
        meta: 'Updated weekly',
        accent: 'primary',
        filterGroup: 'groupA',
      },
    ],
    spotlight: {
      title: 'Live Lounge Pulse',
      subtitle: 'Active rooms, sprints, and peer circles happening across chapters right now',
      badge: '42 Chapters Live',
      items: [
        {
          label: 'Sunday Ship Circle',
          detail: 'Weekly demo thread for student prototypes & essays',
          status: '148 check-ins',
          tag: 'Active',
        },
        {
          label: 'Bengaluru x Delhi Design Jam',
          detail: 'Cross-chapter Figma & interactive UI critique session',
          status: 'Tonight • 7:30 PM',
          tag: 'Upcoming',
        },
        {
          label: 'First-Year Creator Cohort',
          detail: 'Guided onboarding with senior campus fellows',
          status: 'Open to join',
          tag: 'Onboarding',
        },
      ],
    },
    milestones: [
      'Explore the interactive art & cards',
      'Switch filter tabs & chapter region',
      'Enable studio audio in the sidebar',
    ],
    ideaPrompt: {
      title: 'Drop a Chapter Idea',
      subtitle: 'Share a topic or initiative for your local campus lounge',
      placeholder: 'e.g. Weekend AI Design Jam...',
    },
  },
  immersion: {
    eyebrow: 'Hands-On Labs',
    headline: 'Practical Immersion Studios & Live Workshops',
    description:
      'InteractUp bridges the gap between classroom theory and practical work. Join interactive learning sessions where student cohorts collaborate on AI systems, product design, and rapid prototyping together.',
    primaryAction: 'Join Next Studio',
    layout: 'split',
    tint: 'lavender',
    applicationLinkKey: 'immersionCohortFormUrl',
    stats: [
      { label: 'Live Labs', value: '14' },
      { label: 'Mentors Online', value: '28' },
      { label: 'Projects Shipped', value: '410' },
    ],
    filterTabs: ['All Studios', 'Design & 3D', 'AI & Product'],
    cards: [
      {
        tag: 'Design Lab',
        title: 'Interactive Motion & 3D Web',
        subtitle: 'Craft expressive interfaces with Framer Motion, shaders, and WebGL.',
        meta: 'Cohort 04 • Open',
        accent: 'primary',
        filterGroup: 'groupA',
      },
      {
        tag: 'AI Studio',
        title: 'Campus Copilot Builders',
        subtitle: 'Build practical student tools with structured evaluation loops.',
        meta: '64 builders enrolled',
        accent: 'secondary',
        filterGroup: 'groupB',
      },
      {
        tag: 'Product Jam',
        title: '48-Hour Prototype Critique',
        subtitle: 'Rapid peer feedback and usability testing with senior fellows.',
        meta: 'Every Saturday',
        accent: 'blue',
        filterGroup: 'groupB',
      },
      {
        tag: 'Creative Tech',
        title: 'Spatial Storytelling & Audio',
        subtitle: 'Design tactile web experiences combining Web Audio and 3D scenes.',
        meta: '12 lab seats left',
        accent: 'primary',
        filterGroup: 'groupA',
      },
    ],
    spotlight: {
      title: 'Immersion Lab Schedule & Tracks',
      subtitle: 'Live studio sessions, mentor office hours, and cohort deliverables this week',
      badge: 'Cohort 04 Active',
      items: [
        {
          label: 'Studio 01: WebGL & Three.js Basics',
          detail: 'Hands-on geometry, lighting, and interactive camera rigs',
          status: 'Thu • 6:30 PM',
          tag: 'Design & 3D',
        },
        {
          label: 'Studio 02: Prompt-to-Product Eval',
          detail: 'Testing real student workflows with lightweight LLM evals',
          status: 'Fri • 8:00 PM',
          tag: 'AI Studio',
        },
        {
          label: 'Weekend Crit: Micro-Interactions',
          detail: 'Live teardown of 10 student-submitted motion prototypes',
          status: 'Sat • 5:00 PM',
          tag: 'Critique',
        },
      ],
    },
    milestones: [
      'Interact with the 3D Studio Bot above',
      'Pick a Design or AI Studio track',
      'Reserve a seat for Saturday Critique',
    ],
    ideaPrompt: {
      title: 'Propose an Immersion Lab',
      subtitle: 'Suggest a hands-on workshop or technical studio to run',
      placeholder: 'e.g. Interactive Shader & Motion Lab...',
    },
  },
  'speak-booth': {
    eyebrow: 'Open Mic & Debates',
    headline: 'Speak Booth: Open Practice for Student Speakers',
    description:
      'InteractUp gives students a welcoming stage where every voice is heard and encouraged. Join live voice rooms, practice startup pitches, and debate ideas to build real everyday confidence.',
    primaryAction: 'Reserve Mic Slot',
    layout: 'editorial',
    tint: 'peach',
    applicationLinkKey: 'speakBoothSlotFormUrl',
    stats: [
      { label: 'Live Rooms', value: '6' },
      { label: 'Weekly Speakers', value: '145' },
      { label: 'Avg. Listeners', value: '82' },
    ],
    filterTabs: ['All Sessions', 'Pitch', 'Storytelling'],
    cards: [
      {
        tag: 'Live Room',
        title: 'Pitch Practice: 3-Minute Hook',
        subtitle: 'Test your problem statement and get crisp clarity feedback.',
        meta: '12 speakers queued',
        accent: 'primary',
        filterGroup: 'groupA',
      },
      {
        tag: 'Voice Prompt',
        title: '60-Second Storytelling Sprint',
        subtitle: 'Practice pacing, vocal warmth, and memorable closing lines.',
        meta: 'Daily at 9:00 PM',
        accent: 'secondary',
        filterGroup: 'groupB',
      },
    ],
    spotlight: {
      title: 'Speak Booth Mic Queue & Prompts',
      subtitle: 'Tonight’s live speaking prompts, room hosts, and 30-second challenge rules',
      badge: '6 Rooms Live',
      items: [
        {
          label: 'Prompt #14: Explain Your Project to a 10-Year-Old',
          detail: '30-second clarity drill with instant peer warmth score',
          status: '12 queued',
          tag: '30s Drill',
        },
        {
          label: 'Debate Table: AI Tutors vs. Peer Study Circles',
          detail: 'Moderated 2v2 student perspective exchange',
          status: 'Tonight • 8:00 PM',
          tag: 'Debate',
        },
        {
          label: 'Founder Hot-Seat: Cold-Email Teardowns',
          detail: 'Live voice feedback on outreach & pitch openings',
          status: 'Tomorrow • 7:00 PM',
          tag: 'Pitch',
        },
      ],
    },
    milestones: [
      'Run a 30-second Speak Booth warm-up',
      'Pick a live room or debate prompt',
      'Enable studio audio for ambient feedback',
    ],
    ideaPrompt: {
      title: 'Pitch a Speak Booth Topic',
      subtitle: 'Propose a debate motion, fireside theme, or 30s voice prompt',
      placeholder: 'e.g. Should every student ship a public project?...',
    },
  },
  'event-gallery': {
    eyebrow: 'Visual Archive',
    headline: 'Moments That Defined Our Chapters',
    description:
      'Relive national summits, late-night buildathons, and regional showcase highlights captured by student creators nationwide.',
    primaryAction: 'Browse Curated Albums',
    layout: 'bento',
    tint: 'sky',
    stats: [
      { label: 'Albums Curated', value: '96' },
      { label: 'Cities Featured', value: '24' },
      { label: 'Creator Credits', value: '310' },
    ],
    filterTabs: ['All Albums', 'National Summits', 'Campus Hubs'],
    cards: [
      {
        tag: 'National Summit',
        title: 'InteractUp Conclave Bengaluru',
        subtitle: '650+ student delegates, 18 live demos, and keynote panels.',
        meta: '142 highlights',
        accent: 'primary',
        filterGroup: 'groupA',
      },
      {
        tag: 'Buildathon',
        title: 'Midnight Prototype Showcase',
        subtitle: 'Behind-the-scenes snapshots from 12 regional campus hubs.',
        meta: '88 highlights',
        accent: 'secondary',
        filterGroup: 'groupB',
      },
      {
        tag: 'Culture',
        title: 'Designers & Storytellers Meetup',
        subtitle: 'Zine-making, UI teardowns, and community photography.',
        meta: '64 highlights',
        accent: 'blue',
        filterGroup: 'groupB',
      },
      {
        tag: 'Regional Fest',
        title: 'Delhi NCR Creators Unconference',
        subtitle: 'Lightning talks, campus founder booths, and polaroid walls.',
        meta: '76 highlights',
        accent: 'primary',
        filterGroup: 'groupA',
      },
    ],
    spotlight: {
      title: 'Archive Highlights by Chapter City',
      subtitle: 'Most-viewed visual reels and photographer credits from recent gatherings',
      badge: '24 Cities',
      items: [
        {
          label: 'Bengaluru Conclave Reel',
          detail: 'Keynote stage, 18 hardware & AI demo tables, and closing jam',
          status: '142 photos',
          tag: 'Summit',
        },
        {
          label: 'Mumbai Coastal Design Walk',
          detail: 'Sketchbooks, typography zines, and sunset critique circle',
          status: '54 photos',
          tag: 'Culture',
        },
        {
          label: 'Hyderabad 24h Buildathon',
          detail: '3 AM whiteboard sprints and final 2-minute jury demos',
          status: '91 photos',
          tag: 'Buildathon',
        },
      ],
    },
    milestones: [
      'Open a Conclave journal album above',
      'Filter between Summits & Campus Hubs',
      'Tag your city chapter in the dropdown',
    ],
    ideaPrompt: {
      title: 'Submit an Event Album',
      subtitle: 'Nominate a chapter meetup or buildathon gallery to archive',
      placeholder: 'e.g. Pune Campus Demo Day Snapshots...',
    },
  },
  'streak-arena': {
    eyebrow: 'Daily Momentum',
    headline: 'Build Consistency in the Streak Arena',
    description:
      'Turn small daily creative habits into lasting momentum. Log progress, cheer on your chapter squad, and unlock milestone badges.',
    primaryAction: 'Log Today’s Progress',
    layout: 'timeline',
    tint: 'mint',
    stats: [
      { label: 'Active Streaks', value: '3,420' },
      { label: 'Longest Streak', value: '128d' },
      { label: 'Weekly Check-ins', value: '18.2k' },
    ],
    filterTabs: ['All Guides', '100-Day Track', 'Consistency Rituals'],
    cards: [
      {
        tag: '100-Day Consistency',
        title: '100 Days of Campus Craft',
        subtitle:
          'Daily 30-minute logs across code, writing, and visual design without breaking the chain.',
        meta: '1,120 logs this week',
        accent: 'secondary',
        filterGroup: 'groupA',
      },
      {
        tag: 'Consistency Guide',
        title: 'Daily Consistency & Zero-Zero-Day Protocol',
        subtitle:
          'The 2-minute minimum rule and weekly streak recovery playbook for 100-day builders.',
        meta: '840 builders active',
        accent: 'primary',
        filterGroup: 'groupB',
      },
    ],
    spotlight: {
      title: 'Season 04 Arena Standings',
      subtitle: 'Live chapter consistency race and active Pomodoro co-working blocks',
      badge: '18.2k Check-ins',
      items: [
        {
          label: 'Bengaluru Hub • 94% Weekly Consistency',
          detail: 'Leading the inter-chapter build streak for 3 straight weeks',
          status: '1,240 logs',
          tag: '#1 Chapter',
        },
        {
          label: 'Delhi NCR Hub • 91% Weekly Consistency',
          detail: 'Strongest Sunday Ship participation across design & AI tracks',
          status: '1,085 logs',
          tag: '#2 Chapter',
        },
        {
          label: 'Evening Focus Pod (9:00 PM IST)',
          detail: 'Two 45-minute silent sprints with 5-minute demo wrap-up',
          status: '38 joined',
          tag: 'Live Pod',
        },
      ],
    },
    milestones: [
      'Log today’s build or study check-in',
      'Join an active Deep Work Pomodoro Pod',
      'Cheer on your chapter duel squad',
    ],
    ideaPrompt: {
      title: 'Suggest a Streak Challenge',
      subtitle: 'Propose a 7-day or 30-day habit sprint for your chapter',
      placeholder: 'e.g. 14-Day Micro-UI Animation Sprint...',
    },
  },
  'circle-matches': {
    eyebrow: 'Peer Discovery',
    headline: 'Find Project Partners Through Circle Matches',
    description:
      'InteractUp turns solo learners into collaborative teams by matching students across skills and campuses for hackathons, research, and side projects.',
    primaryAction: 'Update Match Profile',
    layout: 'split',
    tint: 'lavender',
    applicationLinkKey: 'circleMatchProfileFormUrl',
    stats: [
      { label: 'Matches Made', value: '4,890' },
      { label: 'Active Circles', value: '215' },
      { label: 'Repeat Collaborations', value: '68%' },
    ],
    filterTabs: ['All Matches', 'Co-Builders', 'Micro-Circles'],
    cards: [
      {
        tag: 'Suggested Match',
        title: 'Product Designer + Full-Stack Pair',
        subtitle: 'Looking for a frontend storyteller for climate-tech sprint.',
        meta: '96% skill synergy',
        accent: 'primary',
        filterGroup: 'groupA',
      },
      {
        tag: 'Micro-Circle',
        title: 'EdTech & Accessibility Guild',
        subtitle: '5 students designing inclusive study tools for regional campuses.',
        meta: '2 spots open',
        accent: 'secondary',
        filterGroup: 'groupB',
      },
      {
        tag: 'Coffee Chat',
        title: '15-Min Cross-Campus Intro',
        subtitle: 'Get paired with a fellow builder outside your home city.',
        meta: 'Weekly Thursday',
        accent: 'blue',
        filterGroup: 'groupA',
      },
      {
        tag: 'Research Pod',
        title: 'Applied AI & Systems Reading Circle',
        subtitle: 'Weekly paper breakdowns and tiny weekend implementations.',
        meta: '14 members active',
        accent: 'primary',
        filterGroup: 'groupB',
      },
    ],
    spotlight: {
      title: 'Weekly Matching Cycle',
      subtitle: 'How Thursday peer pairings work and currently open micro-circles',
      badge: '96% Synergy',
      items: [
        {
          label: 'Cycle #42 Match Drops',
          detail: 'New 1:1 and 4-person squad pairings released every Thursday',
          status: 'Thu • 6:00 PM',
          tag: 'Weekly Drop',
        },
        {
          label: 'Climate & Civic Tech Pod',
          detail: 'Seeking 1 data visualization builder & 1 backend engineer',
          status: '2 spots left',
          tag: 'Open Squad',
        },
        {
          label: 'First-Time Hackathon Buddies',
          detail: 'Low-pressure starter circles for newcomers shipping first demos',
          status: '34 matched',
          tag: 'Beginner',
        },
      ],
    },
    milestones: [
      'Review your skill & interest tags',
      'Explore open Micro-Circles & Research Pods',
      'Opt in for Thursday 15-min Coffee Chat',
    ],
    ideaPrompt: {
      title: 'Request a Micro-Circle',
      subtitle: 'Describe the peer group or co-builder skill set you are looking for',
      placeholder: 'e.g. Looking for a 3D artist for a campus game jam...',
    },
  },
  announcements: {
    eyebrow: 'National Dispatches',
    headline: 'Official Updates & Upcoming Deadlines',
    description:
      'Stay aligned with national core announcements, fellowship openings, hackathon timelines, and chapter grant windows.',
    primaryAction: 'Subscribe to Alerts',
    layout: 'timeline',
    tint: 'peach',
    applicationLinkKey: 'chapterLeadApplicationUrl',
    stats: [
      { label: 'Unread Bulletins', value: '3' },
      { label: 'Upcoming Events', value: '11' },
      { label: 'Open Grants', value: '4' },
    ],
    filterTabs: ['All Dispatches', 'Deadlines', 'Grants & Fellowships'],
    cards: [
      {
        tag: 'Important',
        title: 'Nexus National Hackathon: Round 2',
        subtitle: 'Submission portal opens Friday with mentor office hours.',
        meta: 'Posted 2 hours ago',
        accent: 'primary',
        filterGroup: 'groupA',
      },
      {
        tag: 'Fellowship',
        title: 'Winter Chapter Lead Applications',
        subtitle: 'Nominate student organizers to launch InteractUp on campus.',
        meta: 'Closes Dec 18',
        accent: 'secondary',
        filterGroup: 'groupB',
      },
      {
        tag: 'Grant Window',
        title: 'Micro-Grants for Student Initiatives',
        subtitle: 'Apply for up to ₹25,000 in seed support for campus projects.',
        meta: 'Rolling review',
        accent: 'blue',
        filterGroup: 'groupB',
      },
      {
        tag: 'Schedule',
        title: 'Q1 National Townhall & Roadmap',
        subtitle: 'Open Q&A with National Core directors and regional stewards.',
        meta: 'Dec 22 • 7:00 PM',
        accent: 'primary',
        filterGroup: 'groupA',
      },
    ],
    spotlight: {
      title: 'Key Deadlines & Grant Windows',
      subtitle: 'Verified dates for fellowships, hackathon rounds, and campus micro-grants',
      badge: '4 Open Grants',
      items: [
        {
          label: 'Nexus Hackathon Round 2 Portal',
          detail: 'Upload demo video (90s max) and live prototype link',
          status: 'Opens Friday',
          tag: 'Deadline',
        },
        {
          label: 'Winter Chapter Lead Cohort',
          detail: 'Interviews for 12 new campus chapter founding teams',
          status: 'Closes Dec 18',
          tag: 'Fellowship',
        },
        {
          label: 'Student Initiative Micro-Grants',
          detail: 'Hardware parts, workshop venues, and community zine printing',
          status: 'Up to ₹25,000',
          tag: 'Grant',
        },
      ],
    },
    milestones: [
      'Check Round 2 hackathon submission dates',
      'Toggle Updates bell for instant bulletins',
      'Review Winter Chapter Lead eligibility',
    ],
    ideaPrompt: {
      title: 'Submit a Chapter Dispatch',
      subtitle: 'Share a campus milestone or event for the national bulletin',
      placeholder: 'e.g. IIT Madras Chapter Designathon Registrations...',
    },
  },
  'national-core-committee': {
    eyebrow: 'Student Governance & Campus Chapters',
    headline: 'Meet the National Core Committee',
    description:
      'Student leadership guiding chapter operations, community standards, partnerships, and national programs. Colleges can start an InteractUp club to give students structured speaking, project, and leadership opportunities while gaining a managed chapter supported by playbooks, event kits, regional stewards, and cohort insights—apply through the onboarding desk to get started.',
    primaryAction: 'View Chapter Directory',
    layout: 'editorial',
    tint: 'sky',
    stats: [
      { label: 'Council Directors', value: '16' },
      { label: 'Regional Hubs', value: '8' },
      { label: 'Townhalls / Yr', value: '24' },
    ],
    filterTabs: ['All Councils', 'Operations', 'Programs & Culture'],
    cards: [
      {
        tag: 'Operations',
        title: 'Chapter Enablement Council',
        subtitle: 'Supporting 42 student leads with playbooks and event kits.',
        meta: '6 regional leads',
        accent: 'primary',
        filterGroup: 'groupA',
      },
      {
        tag: 'Programs',
        title: 'Hackathon & Fellowship Board',
        subtitle: 'Curating judges, problem tracks, and mentorship pairings.',
        meta: '5 program chairs',
        accent: 'secondary',
        filterGroup: 'groupB',
      },
      {
        tag: 'Community',
        title: 'Culture & Inclusivity Desk',
        subtitle: 'Ensuring welcoming, safe spaces across every digital room.',
        meta: 'Open office hours',
        accent: 'blue',
        filterGroup: 'groupB',
      },
      {
        tag: 'Governance',
        title: 'Treasury & Micro-Grant Stewards',
        subtitle: 'Transparent monthly ledger and rapid approvals for campus events.',
        meta: 'Public audit log',
        accent: 'primary',
        filterGroup: 'groupA',
      },
    ],
    spotlight: {
      title: 'Council Office Hours & Charter',
      subtitle: 'Connect directly with student directors for chapter support and grant reviews',
      badge: '8 Regional Hubs',
      items: [
        {
          label: 'Chapter Onboarding Desk',
          detail: '1:1 guidance for launching an official InteractUp campus circle',
          status: 'Tue • 6:00 PM',
          tag: 'Operations',
        },
        {
          label: 'Program & Jury Coordination',
          detail: 'Partnering with alumni mentors for regional buildathons',
          status: 'Thu • 7:30 PM',
          tag: 'Programs',
        },
        {
          label: 'Monthly Open Townhall',
          detail: 'Community feedback, budget transparency, and roadmap votes',
          status: 'Last Sunday',
          tag: 'Governance',
        },
      ],
    },
    milestones: [
      'Explore all 4 Core Committee councils',
      'Select your regional hub to filter contacts',
      'Bookmark weekly Council Office Hours',
    ],
    ideaPrompt: {
      title: 'Send a Council Proposal',
      subtitle: 'Suggest a governance improvement or cross-chapter initiative',
      placeholder: 'e.g. Regional Inter-College Demo Exchange...',
    },
  },
  'startup-launch': {
    eyebrow: 'Student Ventures',
    headline: 'Startup Launch: From Campus Idea to Demo Day',
    description:
      'InteractUp stands beside student founders from their very first draft—offering early user testing, alumni mentorship, and national showcase stages to turn campus ideas into real ventures.',
    primaryAction: 'Submit Venture Deck',
    layout: 'bento',
    tint: 'mint',
    applicationLinkKey: 'startupLaunchPitchUrl',
    stats: [
      { label: 'Ventures Incubated', value: '54' },
      { label: 'Demo Day Teams', value: '18' },
      { label: 'Alumni Mentors', value: '35' },
    ],
    filterTabs: ['All Ventures', 'Active Cohorts', 'Mentor Clinics'],
    cards: [
      {
        tag: 'Cohort 03',
        title: 'CampusGrid Logistics',
        subtitle: 'Peer-to-peer textbook and lab gear sharing across universities.',
        meta: '1,200 active users',
        accent: 'primary',
        filterGroup: 'groupA',
      },
      {
        tag: 'Demo Track',
        title: 'Verda: Smart Hostel Energy',
        subtitle: 'IoT dashboards helping student residences cut wasted power.',
        meta: 'Pilot in 3 campuses',
        accent: 'secondary',
        filterGroup: 'groupA',
      },
      {
        tag: 'Mentor Hours',
        title: 'Legal & Incorporation Clinic',
        subtitle: 'Practical guidance on IP, co-founder splits, and grants.',
        meta: 'Every Wednesday',
        accent: 'blue',
        filterGroup: 'groupB',
      },
      {
        tag: 'Founder Lab',
        title: 'Zero-to-100 Campus User Testing',
        subtitle: 'Structured beta drops with 50+ student early adopters in 72 hours.',
        meta: 'Weekly beta drops',
        accent: 'secondary',
        filterGroup: 'groupB',
      },
    ],
    spotlight: {
      title: 'Cohort 03 Demo Day Runway',
      subtitle: 'Weekly milestones from prototype validation to live student founder pitches',
      badge: '18 Demo Teams',
      items: [
        {
          label: 'Week 1–2: Campus Problem Discovery',
          detail: '25 student interviews and rapid landing-page validation',
          status: 'Completed',
          tag: 'Stage 01',
        },
        {
          label: 'Week 3–5: MVP & Beta Drop',
          detail: 'First 100 active campus users with alumni mentor teardowns',
          status: 'In Progress',
          tag: 'Stage 02',
        },
        {
          label: 'Week 6: National Demo Day Stage',
          detail: '4-minute live pitch to founders, angels, and grant partners',
          status: 'Jan 18 • Live',
          tag: 'Demo Day',
        },
      ],
    },
    milestones: [
      'Inspect Cohort 03 venture case studies',
      'Book a Wednesday Legal & IP Clinic slot',
      'Submit your venture deck for Demo Day',
    ],
    ideaPrompt: {
      title: 'Pitch a Student Venture',
      subtitle: 'Share your one-line startup hypothesis for mentor feedback',
      placeholder: 'e.g. Peer-to-peer lab equipment rental for Tier-2 colleges...',
    },
  },
  'mind-nutrients': {
    eyebrow: 'Shared Learning',
    headline: 'Mind Nutrients: Practical Frameworks for Clear Thinking',
    description:
      'InteractUp fosters a culture where students lift each other up by sharing what they know—through short essays, mental models, and reflection prompts curated by senior fellows.',
    primaryAction: 'Browse Reading List',
    layout: 'editorial',
    tint: 'lavender',
    stats: [
      { label: 'Curated Guides', value: '78' },
      { label: 'Avg. Read Time', value: '4 min' },
      { label: 'Weekly Readers', value: '5,100' },
    ],
    filterTabs: ['All Guides', 'Mental Models', 'Playbooks'],
    cards: [
      {
        tag: 'Mental Model',
        title: 'The Art of Small, Reversible Bets',
        subtitle: 'How student builders ship faster by lowering the cost of trying.',
        meta: '4 min read',
        accent: 'primary',
        filterGroup: 'groupA',
      },
      {
        tag: 'Playbook',
        title: 'Running High-Trust Student Teams',
        subtitle: 'Clear ownership, async rituals, and celebrating small wins.',
        meta: '6 min read',
        accent: 'secondary',
        filterGroup: 'groupB',
      },
      {
        tag: 'Reflection',
        title: 'Avoiding Comparison Traps in Tech',
        subtitle: 'Building your own pace of mastery during university years.',
        meta: '3 min read',
        accent: 'blue',
        filterGroup: 'groupA',
      },
      {
        tag: 'Field Notes',
        title: 'Designing Calm Digital Spaces',
        subtitle: 'Why tactile warmth and clear hierarchy beat noisy dashboards.',
        meta: '5 min read',
        accent: 'primary',
        filterGroup: 'groupB',
      },
    ],
    spotlight: {
      title: 'This Week’s Thinking Digest',
      subtitle: 'Three distilled takeaways from senior fellows and student essayists',
      badge: '5,100 Readers',
      items: [
        {
          label: 'Takeaway 01: Bias Toward Toy Prototypes',
          detail: 'A weekend toy you can show beats a 20-page doc nobody reads',
          status: '4 min essay',
          tag: 'Mental Model',
        },
        {
          label: 'Takeaway 02: Write Your Decision Logs',
          detail: 'Record why you chose a path so future teammates learn fast',
          status: '6 min guide',
          tag: 'Playbook',
        },
        {
          label: 'Takeaway 03: Protect Unstructured Curiosity',
          detail: 'Keep one evening a week for weird experiments without KPIs',
          status: '3 min note',
          tag: 'Reflection',
        },
      ],
    },
    milestones: [
      'Read one Mental Model journal spread',
      'Save a team playbook for your chapter',
      'Share a reflection prompt with your circle',
    ],
    ideaPrompt: {
      title: 'Nominate a Mind Nutrient',
      subtitle: 'Suggest an essay topic, book takeaway, or mental model',
      placeholder: 'e.g. How to Run Blameless Post-Mortems in Clubs...',
    },
  },
  'impact-brand': {
    eyebrow: 'Impact, College & Brand Partnerships',
    headline: 'Measuring Our National Community Impact',
    description:
      'Explore chapter outcomes, social initiatives, and the InteractUp visual identity kit. Brands and colleges collaborate with our student community through campus activations, case competitions, workshops, hackathons, and field research—submit a partner inquiry to start a conversation.',
    primaryAction: 'Partner With Us',
    layout: 'split',
    tint: 'peach',
    applicationLinkKey: 'partnerInquiryFormUrl',
    stats: [
      { label: 'Volunteer Hours', value: '46,000+' },
      { label: 'Partner Orgs', value: '32' },
      { label: 'States Reached', value: '19' },
    ],
    filterTabs: ['All Reports', 'Impact Ledger', 'Brand & Partners'],
    cards: [
      {
        tag: 'Annual Report',
        title: '2026 Youth Impact Ledger',
        subtitle: 'Transparent metrics on scholarships, workshops, and outreach.',
        meta: 'Verified Q4 data',
        accent: 'primary',
        filterGroup: 'groupA',
      },
      {
        tag: 'Identity Kit',
        title: 'Logos, Typography & Motion Spec',
        subtitle: 'Ready-to-use templates for campus posters and slide decks.',
        meta: 'v3.0 Pastel System',
        accent: 'secondary',
        filterGroup: 'groupB',
      },
      {
        tag: 'Partnerships',
        title: 'Host an InteractUp Initiative',
        subtitle: 'Collaborate with our student chapters on national challenges.',
        meta: 'Partner inquiry open',
        accent: 'blue',
        filterGroup: 'groupB',
      },
      {
        tag: 'Social Outreach',
        title: 'Rural Digital Literacy Bridges',
        subtitle: 'Student-led weekend coding and design camps in 19 states.',
        meta: '12,400+ learners',
        accent: 'primary',
        filterGroup: 'groupA',
      },
    ],
    spotlight: {
      title: '2026 National Footprint & Brand Kit',
      subtitle: 'Verified community reach alongside official pastel design system tokens',
      badge: '19 States',
      items: [
        {
          label: 'Community Outreach & Literacy Camps',
          detail: '46,000+ student volunteer hours logged across regional hubs',
          status: 'Verified Q4',
          tag: 'Impact',
        },
        {
          label: 'Pastel Identity Tokens (v3.0)',
          detail: 'Warm Ivory #FAF8F4, Lavender #7957E8, Mint #3FB874, Champagne #E8C29B',
          status: 'Figma + SVG',
          tag: 'Brand Spec',
        },
        {
          label: 'Campus Partner Collaborations',
          detail: '32 ecosystem partners backing student hackathons and micro-grants',
          status: 'Open for Q1',
          tag: 'Partners',
        },
      ],
    },
    milestones: [
      'Review the 2026 Youth Impact Ledger',
      'Explore the v3.0 Pastel Identity Kit',
      'Share the Partner Inquiry link with sponsors',
    ],
    ideaPrompt: {
      title: 'Propose an Impact Initiative',
      subtitle: 'Suggest a social outreach drive or campus brand collaboration',
      placeholder: 'e.g. Regional High-School Design Mentorship Day...',
    },
  },
};
