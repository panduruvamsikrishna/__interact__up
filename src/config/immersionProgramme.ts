export type MindGameCategory =
  | 'Strategy & Logic'
  | 'Technical & Market'
  | 'Leadership & Ethics';

export interface MindGameItem {
  num: string;
  title: string;
  focus: string;
  category: MindGameCategory;
  audience: string;
  description: string;
  note: string;
}

export const FRAMEWORK_PILLARS = [
  {
    num: '01',
    title: 'Applied Simulation',
    detail:
      'Students navigate ambiguous briefs, live markets, and constrained resources.',
  },
  {
    num: '02',
    title: 'Facilitated Debrief',
    detail:
      'External trainers dissect decision-making, biases, and team dynamics after each round.',
  },
  {
    num: '03',
    title: '360° Observation',
    detail:
      'Continuous tracking of leadership, composure, and analytical clarity beyond grades.',
  },
  {
    num: '04',
    title: 'Faculty Insights',
    detail:
      'Partner institutions receive a qualitative cohort summary of strengths and growth areas.',
  },
];

export const CORE_COMPETENCIES = [
  'Leadership & Decision-Making',
  'Teamwork & Collaboration',
  'Critical Thinking & Logic',
  'Communication & Persuasion',
  'Creativity & Innovation',
  'Adaptability & Resilience',
  'Entrepreneurial Initiative',
  'Quantitative Reasoning',
  'Applied Technical Fluency',
  'Ethical Judgment',
  'Executive Stage Presence',
  'Crisis & Resource Management',
];

export const HIGH_ACCOUNTABILITY_STAGES = [
  {
    title: 'Personality & Leadership Workshops',
    detail:
      'Expert-led sessions with external trainers focused on self-awareness and executive presence.',
  },
  {
    title: 'AdMad',
    detail:
      'Transform an unexpected product brief into a persuasive, high-impact advertising campaign.',
  },
  {
    title: 'Business Pitch',
    detail:
      'Convert a raw concept into a structured, defensible business pitch under time constraints.',
  },
  {
    title: 'The Spotlight Arena & Creative Showdown',
    detail:
      'Spontaneous public speaking on stage alongside unconventional team execution challenges.',
  },
];

export const INTERACTUP_CREDITS_METRICS = [
  'Leadership & Ownership',
  'Confidence & Expression',
  'Initiative & Risk-Taking',
  'Emotional Intelligence',
  'Negotiation & Tact',
  'Pressure Decisions',
  'Team Accountability',
  'Final Standings & Awards',
];

export const MARKET_CHALLENGE_PILLARS = [
  'Entrepreneurial Opportunity Spotting',
  'Quantitative Pricing & Margins',
  'Live Stakeholder Negotiation',
  'Resource & Capital Optimisation',
  'Customer & Market Discovery',
  'Digital & Pitch Analytics',
];

export const MIND_GAME_CATEGORIES: readonly MindGameCategory[] = [
  'Strategy & Logic',
  'Technical & Market',
  'Leadership & Ethics',
] as const;

export const MIND_GAMES: MindGameItem[] = [
  {
    num: '01',
    title: 'The Sealed Brief',
    focus: 'Information-Driven Strategy',
    category: 'Strategy & Logic',
    audience: 'For Management & Engineering',
    description:
      'Teams decode incomplete market briefs under strict time pressure to formulate a coherent execution plan.',
    note: 'Calibrated to your department’s academic goals before the cohort arrives.',
  },
  {
    num: '02',
    title: 'Blind Commander',
    focus: 'Communication & Coordination',
    category: 'Leadership & Ethics',
    audience: 'For Management & Engineering',
    description:
      'Tests clarity, trust, and precision when operational instructions must flow without direct visual contact.',
    note: 'Many more custom formats calibrated to your department’s academic goals before the cohort arrives.',
  },
  {
    num: '03',
    title: 'Survival Simulation',
    focus: 'Resource Management',
    category: 'Strategy & Logic',
    audience: 'All Streams',
    description:
      'High-stakes prioritization where squads allocate scarce supplies, roles, and time across shifting constraints.',
    note: 'Reveals natural team leaders and calm decision-makers under pressure.',
  },
  {
    num: '04',
    title: 'Build Under Pressure',
    focus: 'Creative & Technical Execution',
    category: 'Technical & Market',
    audience: 'For Engineering & Design',
    description:
      'Rapid physical and digital prototyping sprints testing ingenuity with constrained materials and strict deadlines.',
    note: 'Includes live facilitator scoring on feasibility and craft.',
  },
  {
    num: '05',
    title: 'The Great Negotiator',
    focus: 'Strategic Decision-Making',
    category: 'Leadership & Ethics',
    audience: 'For Commerce & Management',
    description:
      'Multi-party deal-making rounds balancing competing incentives, alliances, and win-win outcomes.',
    note: 'Followed by a structured debrief on persuasion and active listening.',
  },
  {
    num: '06',
    title: 'The Final Code',
    focus: 'Observation & Logic',
    category: 'Strategy & Logic',
    audience: 'All Streams',
    description:
      'Pattern recognition, deductive reasoning, and collaborative puzzle-solving against a ticking cohort clock.',
    note: 'Rewards lateral thinking and cross-team information sharing.',
  },
  {
    num: '07',
    title: 'The Market Pulse',
    focus: 'Quantitative & Pricing',
    category: 'Technical & Market',
    audience: 'For Management & Economics',
    description:
      'Dynamic supply-and-demand simulation where teams adjust pricing, margins, and inventory in real time.',
    note: 'Connects classroom economics directly to live customer behavior.',
  },
  {
    num: '08',
    title: 'BigTech Tech Sprint',
    focus: 'Applied Technical Fluency',
    category: 'Technical & Market',
    audience: 'For Engineering & Product',
    description:
      'Translate an ambiguous product problem into system architecture, user flow, and a crisp 3-minute demo.',
    note: 'Evaluated on clarity of trade-offs and user empathy.',
  },
  {
    num: '09',
    title: 'Crisis Room Simulation',
    focus: 'Crisis Leadership',
    category: 'Leadership & Ethics',
    audience: 'All Streams',
    description:
      'Simulated PR, operational, and stakeholder emergencies requiring rapid composure and unified team response.',
    note: 'Trains students to stay grounded when variables change mid-flight.',
  },
  {
    num: '10',
    title: 'Boardroom Ethics Dilemma',
    focus: 'Ethical Judgment',
    category: 'Leadership & Ethics',
    audience: 'All Streams',
    description:
      'Debate and resolve grey-area governance dilemmas where short-term profit clashes with long-term trust.',
    note: 'Builds principled reasoning for future campus and corporate leaders.',
  },
];

export interface DelhiLandmarkItem {
  tag: string;
  title: string;
  detail: string;
  imageUrl: string;
  location: string;
  accent: 'primary' | 'secondary' | 'blue';
}

export const DELHI_LANDMARKS: DelhiLandmarkItem[] = [
  {
    tag: 'National Landmark',
    title: 'India Gate',
    detail:
      'Iconic civic monument along Kartavya Path offering historical context and evening reflection.',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/India_Gate,_New_Delhi.jpg?width=900',
    location: 'Kartavya Path, New Delhi',
    accent: 'primary',
  },
  {
    tag: 'UNESCO World Heritage',
    title: 'Qutub Minar',
    detail:
      '12th-century sandstone tower and archaeological complex showcasing Delhi’s architectural evolution.',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Qutub_Minar_in_Delhi_03-2016.jpg?width=900',
    location: 'Mehrauli, New Delhi',
    accent: 'secondary',
  },
  {
    tag: 'UNESCO World Heritage',
    title: "Humayun's Tomb",
    detail:
      'Celebrated Mughal garden-tomb architecture providing rich historical and design perspective.',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Tomb_of_Humayun,_Delhi.jpg?width=900',
    location: 'Nizamuddin East, New Delhi',
    accent: 'blue',
  },
  {
    tag: 'Architectural Icon',
    title: 'Lotus Temple',
    detail:
      'Expressionist white marble landmark surrounded by reflecting pools and quiet landscaped grounds.',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Lotus_temple_Delhi.jpg?width=900',
    location: 'Kalkaji, New Delhi',
    accent: 'primary',
  },
  {
    tag: 'UNESCO World Heritage',
    title: 'Red Fort (Lal Qila)',
    detail:
      'Historic Mughal citadel and national symbol of India’s heritage (subject to itinerary timing).',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Red_Fort,_Delhi_(Lal_Qila).jpg?width=900',
    location: 'Old Delhi',
    accent: 'secondary',
  },
  {
    tag: 'Civic & Governance',
    title: 'Rashtrapati Bhavan & Kartavya Path',
    detail:
      'Ceremonial avenue and presidential estate framing India’s constitutional and civic heritage.',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Rashtrapati_Bhavan_Wide_New_Delhi_India.jpg?width=900',
    location: 'Raisina Hill, New Delhi',
    accent: 'blue',
  },
  {
    tag: 'Commercial Hub',
    title: 'Connaught Place (CP)',
    detail:
      'Iconic Georgian-style commercial circle ideal for live consumer discovery and market sprints.',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Connaught_Place,_New_Delhi.jpg?width=900',
    location: 'Central Delhi',
    accent: 'primary',
  },
  {
    tag: 'Astronomical Heritage',
    title: 'Jantar Mantar',
    detail:
      '18th-century astronomical observatory featuring monumental masonry instruments for celestial tracking.',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Jantar_Mantar,_New_Delhi.jpg?width=900',
    location: 'Sansad Marg, New Delhi',
    accent: 'secondary',
  },
  {
    tag: 'Cultural Complex',
    title: 'Akshardham Temple',
    detail:
      'Grand spiritual-cultural campus showcasing traditional Indian stone craftsmanship and exhibitions.',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Akshardham_Delhi.jpg?width=900',
    location: 'Noida Mor, New Delhi',
    accent: 'blue',
  },
  {
    tag: 'Mughal Heritage',
    title: 'Jama Masjid',
    detail:
      '17th-century grand sandstone and marble mosque overlooking Old Delhi’s historic civic spine.',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Jama_Masjid,_Delhi.jpg?width=900',
    location: 'Old Delhi',
    accent: 'primary',
  },
  {
    tag: 'Architectural Stepwell',
    title: 'Agrasen ki Baoli',
    detail:
      '14th-century 108-step stone stepwell tucked beside Connaught Place, blending quiet geometry and history.',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Agrasen_ki_Baoli_Delhi.jpg?width=900',
    location: 'Hailey Road, New Delhi',
    accent: 'secondary',
  },
  {
    tag: 'Heritage Monument',
    title: "Safdarjung's Tomb",
    detail:
      'Late-Mughal sandstone and marble garden mausoleum set amidst symmetrical Charbagh lawns.',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Safdarjung_Tomb,_Delhi.jpg?width=900',
    location: 'Lodhi Estate, New Delhi',
    accent: 'blue',
  },
];

export const EVENINGS_HIGHLIGHTS = [
  {
    label: 'Live Singer & Jamming',
    detail: 'Invited artist performance followed by an interactive student sing-along.',
  },
  {
    label: 'Open-Stage Showcase',
    detail: 'Informal platform for student expression and cross-team bonding.',
  },
  {
    label: 'Grand Finale & Awards',
    detail: 'Recognition of standout performers and InteractUp Credit honours.',
  },
];

export const POST_IMMERSION_PATHWAYS = [
  {
    label: 'International Youth Summit (Dec Edition)',
    detail: 'Global themes, discussions, and cross-university collaboration.',
  },
  {
    label: "Special Winners' Arena",
    detail: 'Top performers compete alongside winners from other InteractUp platforms.',
  },
];

export const MODULAR_SCHEDULE_DAYS = [
  {
    id: 'day-1',
    tab: 'Day 1',
    title: 'Day 1 — Cohort Arrival, Orientation & Executive Stages',
    bullets: [
      'Cohort check-in, team formation & InteractUp Credits briefing',
      'Personality, Leadership & Soft-Skills workshops with external trainers',
      'High-accountability AdMad & Business Pitch arena rounds',
      'Structured debriefs and evening ice-breaker jam session',
    ],
  },
  {
    id: 'day-2',
    tab: 'Day 2',
    title: 'Day 2 — Market Mastery, Mind Games & Grand Finale',
    bullets: [
      'Practical market-based challenge execution & team competitions',
      'Curated mind games, technical sprints, and decision-making arenas',
      'Guided Delhi sightseeing & city exposure across key landmarks',
      'Open-stage student talent showcase & fun performances',
      'Grand Finale closing ceremony with awards, prizes & InteractUp Credits',
    ],
  },
  {
    id: 'day-3',
    tab: 'Day 3 (Standard Check-Out)',
    title: 'Day 3 — Reflections, Faculty Insights & Standard Check-Out',
    bullets: [
      'Morning reflection circle and cohort leadership debrief',
      'Distribution of cohort insights & participation certificates',
      'Optional morning landmark stopover (itinerary-dependent)',
      'Standard cohort check-out and departure coordination',
    ],
  },
  {
    id: 'extendable',
    tab: 'Extendable Days (Day 3–7+)',
    title: 'Extendable Days — Industry Visits, Tech Sprints & Deeper Delhi Circuits',
    bullets: [
      'Curated Delhi/NCR startup, corporate, and incubator visits',
      'Department-specific technical hackathons or case study sprints',
      'Extended heritage, governance & cultural exposure circuits',
      'Customised academic evaluation workshops with faculty mentors',
    ],
  },
];

export const PROGRAMME_COVERAGE = [
  'Student accommodation arrangements',
  'Meals throughout the programme',
  'Structured immersion & market challenges',
  'Expert-led workshops & facilitators',
  'Behavioural tracking & InteractUp Credits',
  'Curated mind games & technical sprints',
  'Guided Delhi sightseeing itinerary',
  'On-ground coordination & all materials',
];

export const LEARNING_OUTCOMES = [
  '01. Stronger confidence & public communication',
  '02. Practical teamwork & leadership',
  '03. Sharper analytical decision-making',
  '04. Adaptability in unfamiliar environments',
  '05. Entrepreneurial & quantitative thinking',
  '06. Clear awareness of personal strengths',
  '07. Cross-campus & metropolitan exposure',
  '08. Access to future summits & arenas',
];
