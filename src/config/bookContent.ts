import {
  DESTINATION_CONTENT,
  type DestinationCardItem,
  type DestinationContent,
} from './destinationContent';

export interface BookSpread {
  id: string;
  left: {
    kicker: string;
    heading: string;
    body: string[];
    bullets?: string[];
    quote?: string;
  };
  right: {
    kicker: string;
    heading: string;
    layout: 'stats-gallery' | 'highlights' | 'timeline' | 'showcase';
    stats?: { label: string; value: string }[];
    highlights?: string[];
    timeline?: { step: string; detail: string }[];
    photos?: {
      id: string;
      title: string;
      caption: string;
      gradient: string;
    }[];
    takeaway?: {
      label: string;
      text: string;
    };
  };
}

export interface BookData {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  meta: string;
  accent: 'primary' | 'secondary' | 'blue';
  accentHex: string;
  coverTintHex: string;
  presentation?: 'book' | 'scroll';
  spreads: BookSpread[];
}

const ACCENT_HEX: Record<'primary' | 'secondary' | 'blue', string> = {
  primary: '#7957E8',
  secondary: '#3FB874',
  blue: '#F2772F',
};

const COVER_TINT: Record<'primary' | 'secondary' | 'blue', string> = {
  primary: '#E9E0FF',
  secondary: '#DCE8D5',
  blue: '#F4D5C2',
};

const SPECIAL_BOOKS: Record<string, BookData> = {
  'InteractUp Conclave Bengaluru': {
    id: 'conclave-bengaluru',
    title: 'InteractUp Conclave Bengaluru',
    subtitle: 'A gathering of ideas, innovation and community.',
    category: 'National Summit',
    meta: '142 highlights',
    accent: 'primary',
    accentHex: '#7957E8',
    coverTintHex: '#E9E0FF',
    presentation: 'scroll',
    spreads: [
      {
        id: 'overview',
        left: {
          kicker: 'About the Event · National Summit',
          heading: 'Event Overview',
          body: [
            'Bringing together 650+ student delegates, 18 live demonstrations and inspiring keynote panels, InteractUp Conclave Bengaluru celebrates collaboration, creativity and emerging innovation.',
            'Hosted across flagship campus studios, the summit connects builders, designers, and student chapter leads for a full day of live product critiques and peer exchange.',
            'From 9 AM prototype tables to sunset fireside reflections, delegates leave with new co-builders, actionable feedback, and renewed conviction to ship.',
          ],
          bullets: [
            'Category: National Summit · Bengaluru Flagship',
            'Format: Keynotes, 18 live demos & peer roundtables',
            '142 curated community highlights & field notes',
            'Delegates from 24 cities and 42 campus chapters',
          ],
          quote: '“When ambitious students share one room, ideas stop being theoretical and start becoming real.”',
        },
        right: {
          kicker: 'Event Highlights',
          heading: 'Conclave in Numbers',
          layout: 'stats-gallery',
          stats: [
            { label: 'Student Delegates', value: '650+' },
            { label: 'Live Demos', value: '18' },
            { label: 'Keynote Panels', value: '6' },
            { label: 'Event Highlights', value: '142' },
          ],
          photos: [
            {
              id: 'cb-1',
              title: 'Main Auditorium Opening',
              caption: '650+ student delegates gathering for the morning keynote.',
              gradient: 'from-[#E9E0FF] via-[#F7F0E7] to-[#F4D5C2]',
            },
            {
              id: 'cb-2',
              title: 'Live Demo Floor',
              caption: '18 student teams presenting working prototypes.',
              gradient: 'from-[#DCE8D5] via-[#FAF8F4] to-[#E9E0FF]',
            },
          ],
        },
      },
      {
        id: 'keynotes-demos',
        left: {
          kicker: 'Chapter 02 · Keynote Sessions',
          heading: 'Ideas That Sparked Debate',
          body: [
            'Founders, student fellows, and design leads unpacked how campus communities turn weekend experiments into lasting ventures.',
            'Interactive Q&A sessions kept the floor open for first-time builders to test their assumptions directly with mentors.',
            'Speakers emphasized clarity of craft, generous peer feedback, and the courage to launch imperfect first versions in public.',
          ],
          bullets: [
            'Keynote I: Designing Student Products That Last',
            'Keynote II: Building High-Trust Campus Chapters',
            'Live Fireside: From Dorm Prototype to 1,000 Users',
          ],
          quote: '“The best student products start in small circles that refuse to wait for permission.”',
        },
        right: {
          kicker: 'Live Demonstrations',
          heading: 'From Concept to Stage',
          layout: 'timeline',
          timeline: [
            { step: '01 · Keynote Panels', detail: 'Opening dialogue on AI tools, campus leadership, and creative agency.' },
            { step: '02 · Live Demonstrations', detail: '18 working hardware and software builds tested live by delegates.' },
            { step: '03 · Community Interactions', detail: 'Cross-chapter roundtables pairing builders across 24 cities.' },
            { step: '04 · Closing Circle', detail: 'Chapter badge handoffs and commitments for the next 30-day sprint.' },
          ],
          photos: [
            {
              id: 'cb-mid',
              title: 'Stage & Demo Hall',
              caption: 'Delegates testing prototypes and trading notes between panels.',
              gradient: 'from-[#E9E0FF] via-[#FAF8F4] to-[#F4D5C2]',
            },
          ],
        },
      },
      {
        id: 'moments-gallery',
        left: {
          kicker: 'Chapter 03 · Memorable Moments',
          heading: 'Community Interactions',
          body: [
            'Between formal sessions, hallway whiteboards, spontaneous Speak Booth pitches, and collaborative sketchbooks captured the energy of the conclave.',
            'Every photograph in this archive reflects student creators showing up for one another—celebrating first demos, bold questions, and lasting friendships.',
            'Carry this momentum back to your home campus chapter and keep building in the open.',
          ],
          bullets: [
            'Open hallway whiteboard & critique corners',
            'Spontaneous 30-second Speak Booth spotlights',
            'Cross-chapter co-builder introductions',
          ],
          quote: '“Community is the multiplier that turns a solo late-night idea into a shared movement.”',
        },
        right: {
          kicker: 'Photo Gallery',
          heading: 'Captured Highlights',
          layout: 'stats-gallery',
          photos: [
            {
              id: 'cb-3',
              title: 'Keynote Panel Fireside',
              caption: 'Cross-disciplinary student leaders sharing field notes.',
              gradient: 'from-[#F4D5C2] via-[#FAF8F4] to-[#E9E0FF]',
            },
            {
              id: 'cb-4',
              title: 'Evening Community Circle',
              caption: 'Closing reflections and chapter badge handoffs.',
              gradient: 'from-[#E9E0FF] via-[#DCE8D5] to-[#F7F0E7]',
            },
          ],
        },
      },
    ],
  },

  'Midnight Prototype Showcase': {
    id: 'midnight-prototype',
    title: 'Midnight Prototype Showcase',
    subtitle: 'Where ideas become working prototypes.',
    category: 'Buildathon',
    meta: '88 highlights',
    accent: 'secondary',
    accentHex: '#3FB874',
    coverTintHex: '#DCE8D5',
    spreads: [
      {
        id: 'intro',
        left: {
          kicker: 'About the Showcase · Buildathon',
          heading: 'Showcase Introduction',
          body: [
            'Explore the behind-the-scenes journey of student builders, creative experiments and prototype development across 12 regional campus hubs.',
            'Built overnight with zero slide decks—every team had to demonstrate a live, interactive build before sunrise.',
          ],
          bullets: [
            'Category: Buildathon',
            '88 curated build highlights',
            '12 regional campus hubs participating',
          ],
        },
        right: {
          kicker: 'Highlights',
          heading: 'Buildathon Pulse',
          layout: 'highlights',
          stats: [
            { label: 'Regional Hubs', value: '12' },
            { label: 'Highlights', value: '88' },
          ],
          highlights: [
            'Prototype development from scratch in 18 hours',
            'Cross-functional team collaboration across code & design',
            'Behind-the-scenes debugging & midnight demo rehearsals',
          ],
          photos: [
            {
              id: 'mp-1',
              title: 'Midnight Sprint Tables',
              caption: 'Builders iterating on live prototypes across 12 hubs.',
              gradient: 'from-[#DCE8D5] via-[#FAF8F4] to-[#F4D5C2]',
            },
          ],
        },
      },
      {
        id: 'prototypes',
        left: {
          kicker: 'Chapter 02 · Featured Prototypes',
          heading: 'Team Stories & Process',
          body: [
            'From local AI study copilots to spatial 3D campus maps, teams documented every pivot, broken build, and breakthrough.',
            'Peer mentors rotated every two hours to unblock architecture and sharpen product storytelling.',
          ],
        },
        right: {
          kicker: 'Development Process',
          heading: 'Overnight Milestones',
          layout: 'timeline',
          timeline: [
            { step: '22:00 · Problem Framing', detail: 'Rapid scoping and team pairing around real campus friction.' },
            { step: '02:00 · Core Build Loop', detail: 'Shipping the first end-to-end working prototype.' },
            { step: '07:00 · Sunrise Demos', detail: 'Live 3-minute walkthroughs with no slides allowed.' },
          ],
          photos: [
            {
              id: 'mp-2',
              title: 'Sunrise Demo Stage',
              caption: 'Live prototype walkthroughs at dawn.',
              gradient: 'from-[#F4D5C2] via-[#FAF8F4] to-[#DCE8D5]',
            },
          ],
        },
      },
      {
        id: 'community-notes',
        left: {
          kicker: 'Chapter 03 · Behind the Scenes',
          heading: 'What Builders Learned',
          body: [
            'Working through midnight constraints forced teams to prioritize one working core loop over sprawling feature lists.',
            'Several prototypes from the showcase graduated directly into Startup Launchpad mentorship sprints.',
          ],
          quote: '“Shipping an imperfect working demo beats polishing a slide deck every single time.”',
        },
        right: {
          kicker: 'Showcase Takeaways',
          heading: 'Key Highlights',
          layout: 'highlights',
          highlights: [
            '100% live browser & hardware demos at sunrise',
            'Cross-campus team pairing across 12 regional hubs',
            'Direct feedback loops with alumni founders & mentors',
          ],
          photos: [
            {
              id: 'mp-3',
              title: 'Builder Circle Recap',
              caption: 'Morning reflections and next-step cohort invites.',
              gradient: 'from-[#E9E0FF] via-[#FAF8F4] to-[#DCE8D5]',
            },
          ],
        },
      },
    ],
  },

  'Designers & Storytellers Meetup': {
    id: 'designers-storytellers',
    title: 'Designers & Storytellers Meetup',
    subtitle: 'Creativity, culture and community.',
    category: 'Culture',
    meta: '64 highlights',
    accent: 'blue',
    accentHex: '#F2772F',
    coverTintHex: '#F4D5C2',
    presentation: 'scroll',
    spreads: [
      {
        id: 'intro',
        left: {
          kicker: 'About the Meetup · Culture',
          heading: 'Meetup Introduction',
          body: [
            'An immersive gathering celebrating visual storytelling, design thinking, creative expression and community photography.',
            'Students brought zines, interface teardowns, and film rolls to exchange craft in an unhurried studio setting.',
          ],
          bullets: [
            'Category: Culture',
            '64 community highlights',
            'Zine-making, UI teardowns & photography',
          ],
        },
        right: {
          kicker: 'Highlights',
          heading: 'Creative Sessions',
          layout: 'highlights',
          stats: [
            { label: 'Highlights', value: '64' },
            { label: 'Format', value: 'Studio' },
          ],
          highlights: [
            'Hands-on zine-making & editorial layout tables',
            'Live UI teardowns focused on typography & motion',
            'Community photography wall & visual critiques',
          ],
          photos: [
            {
              id: 'ds-1',
              title: 'Zine & Print Table',
              caption: 'Collaborative editorial spreads assembled on-site.',
              gradient: 'from-[#F4D5C2] via-[#FAF8F4] to-[#E9E0FF]',
            },
          ],
        },
      },
      {
        id: 'showcases',
        left: {
          kicker: 'Chapter 02 · Creative Showcases',
          heading: 'Community Stories',
          body: [
            'Each participant shared one visual artifact—a poster, a micro-interaction, or a photo series—and the story behind why they made it.',
            'The afternoon closed with an open gallery walk celebrating student creative voices.',
          ],
          quote: '“Good design makes complex ideas feel human; good stories make them unforgettable.”',
        },
        right: {
          kicker: 'Photo Gallery',
          heading: 'Studio Archive',
          layout: 'stats-gallery',
          photos: [
            {
              id: 'ds-2',
              title: 'UI Teardown Session',
              caption: 'Inspecting rhythm, spacing, and tactile micro-interactions.',
              gradient: 'from-[#E9E0FF] via-[#FAF8F4] to-[#F4D5C2]',
            },
            {
              id: 'ds-3',
              title: 'Community Photo Wall',
              caption: 'Student photography pinned across the studio.',
              gradient: 'from-[#F4D5C2] via-[#DCE8D5] to-[#FAF8F4]',
            },
          ],
        },
      },
      {
        id: 'zine-notes',
        left: {
          kicker: 'Chapter 03 · Craft & Expression',
          heading: 'Editorial Takeaways',
          body: [
            'Participants traded hand-bound mini zines, typography specimens, and candid 35mm contact sheets.',
            'Every session reinforced how visual storytelling turns student projects into memorable cultural artifacts.',
          ],
          bullets: [
            'Zine-making & print layout basics',
            'Motion & micro-interaction critiques',
            'Open community photography archive',
          ],
        },
        right: {
          kicker: 'Session Timeline',
          heading: 'Afternoon Flow',
          layout: 'timeline',
          timeline: [
            { step: '14:00 · Zine Table', detail: 'Cutting, folding, and laying out 8-page collaborative booklets.' },
            { step: '15:30 · UI Teardowns', detail: 'Live critique of student portfolios and motion prototypes.' },
            { step: '17:00 · Photo Walk', detail: 'Open gallery review and community storytelling circle.' },
          ],
        },
      },
    ],
  },
};

const SECTION_THEMATIC_MATTER: Record<
  string,
  {
    leftBody: string[];
    bullets: string[];
    quote: string;
    fourthStat: { label: string; value: string };
    timelineSteps: [string, string, string, string];
    chapterTwoBody: string[];
    chapterThreeBody: string[];
  }
> = {
  'home-lounge': {
    leftBody: [
      'Home Lounge is the beating heart of InteractUp—a warm, unhurried gathering space where student creators, thinkers, and first-time builders meet across 42 campus chapters.',
      'Whether you arrive to join a weekend ideathon, listen in on a founder fireside, or find your next co-builder, every circle is built around generosity, curiosity, and real execution.',
      'Start small, share what you are making, and let consistent community energy carry your ideas further than working alone ever could.',
    ],
    bullets: [
      '42 active campus chapters connected in one shared lounge',
      'Weekly peer matchmaking & Sunday Ship showcase threads',
      'Direct pathways into Immersion Labs & Speak Booth rooms',
      'Welcoming culture designed for first-time student builders',
    ],
    quote: '“Every meaningful student journey begins in a room where curiosity is met with encouragement.”',
    fourthStat: { label: 'Match Score', value: '94%' },
    timelineSteps: [
      'Step into Home Lounge and pick an active sprint or circle.',
      'Introduce your craft and connect with peers across chapters.',
      'Join a live Speak Booth fireside or Immersion studio.',
      'Share your first Sunday Ship update with the collective.',
    ],
    chapterTwoBody: [
      'Inside Home Lounge, ideas move rapidly from casual conversation to collaborative action. Students pair across design, engineering, and storytelling without rigid gatekeeping.',
      'Each week brings fresh prompts, open critique tables, and cross-campus sprints that help you build a visible body of work while still in college.',
    ],
    chapterThreeBody: [
      'The strength of InteractUp lies in its members showing up for one another—celebrating early prototypes, offering honest feedback, and opening doors across cities.',
      'Explore the initiatives on the right page to jump straight into what is happening live across the network today.',
    ],
  },
  'event-gallery': {
    leftBody: [
      'Every photograph and reel in the Event Gallery captures the energy of students building, debating, and celebrating together across 24 Indian cities.',
      'From 650-delegate national conclaves and midnight buildathons to intimate coastal design walks, this archive preserves the human stories behind every milestone.',
      'Revisit standout moments, study how chapters run unforgettable gatherings, and bring that same spirit to your own campus hub.',
    ],
    bullets: [
      '96 curated visual albums & live experience reels',
      '310+ student photographers, speakers, and storytellers credited',
      'Coverage spanning Mock Press, JAM 2.0, Leader Talks & Conclaves',
      'Open archive inspiring new campus chapter events nationwide',
    ],
    quote: '“Memories of what we built together are the fuel that inspires the next cohort to begin.”',
    fourthStat: { label: 'Live Reels', value: '48+' },
    timelineSteps: [
      'Browse national summits, buildathons, and city chapter reels.',
      'Explore Mock Press simulations and JAM 2.0 speaking highlights.',
      'Study speaker frameworks from Leader Talks & Debates.',
      'Submit your own campus chapter album to the national archive.',
    ],
    chapterTwoBody: [
      'Behind every highlight card is a student organizing team that turned a blank campus hall or virtual room into an electric learning experience.',
      'Use these field notes as blueprints for hosting your own local design walk, speaking clash, or prototype showcase.',
    ],
    chapterThreeBody: [
      'Whether you are stepping onto a stage for the first time or documenting a 24-hour buildathon, your story belongs in this collective memory.',
      'Discover related albums and live experience chapters on the opposite page.',
    ],
  },
  'streak-arena': {
    leftBody: [
      'Consistency compounds faster than intensity. In the Streak Arena, student builders commit to visible weekly shipping—whether a code commit, UI prototype, research note, or spoken pitch.',
      'Each Sunday check-in logs your progress with your regional squad, unlocks milestone badges, and keeps your chapter’s collective momentum alive.',
      'When motivation dips mid-semester, your accountability pod and silent Pomodoro co-working blocks keep you moving forward one focused hour at a time.',
    ],
    bullets: [
      'Weekly Sunday ship-log cadence across 42 chapters',
      'Peer accountability pods of 4–6 student builders',
      'Automated milestone badges at 7, 14, 30, and 100 days',
      'Live inter-chapter leaderboard & silent Pomodoro focus pods',
    ],
    quote: '“Small weekly ships build the creative confidence that overnight sprints never can.”',
    fourthStat: { label: 'Completion Rate', value: '89%' },
    timelineSteps: [
      'Pick one focused weekly deliverable every Monday morning.',
      'Join a silent 45-minute Pomodoro pod to make steady headway.',
      'Share a mid-week work-in-progress draft with your chapter squad.',
      'Publish your Sunday ship-log to extend your active streak.',
    ],
    chapterTwoBody: [
      'The secret of the Streak Arena is lowering the barrier to starting. You do not need a finished startup—just one honest, visible step forward every week.',
      'Over a single semester, thirty small weekly ships transform into a portfolio that speaks louder than any resume.',
    ],
    chapterThreeBody: [
      'Friendly North vs. South chapter duels turn solo discipline into a shared team sport, where every check-in lifts your entire campus hub.',
      'Check out the active tracks and focus rituals on the right to start your streak today.',
    ],
  },
  immersion: {
    leftBody: [
      'Immersion Studios pair hands-on experimentation with live mentor feedback. Instead of passive lectures, cohorts build working AI tools, interactive 3D interfaces, and tactile prototypes in real time.',
      'Every lab session ends with a live peer critique so builders leave with sharper architecture, cleaner craft, and tested usability.',
      'Designed for curious learners who want to learn by shipping—you leave every studio with a tangible artifact you can demo and refine.',
    ],
    bullets: [
      '90-minute guided studio sprints with senior fellows',
      'Hands-on sandboxes for AI, WebGL, and interactive motion craft',
      'Structured peer critique & usability teardown loops',
      'Direct pathway from weekend lab prototypes to Demo Day',
    ],
    quote: '“You learn fastest when your hands are on the canvas and peers are testing your build live.”',
    fourthStat: { label: 'Avg. Rating', value: '4.9★' },
    timelineSteps: [
      'Enter a live studio room and fork the starter sandbox.',
      'Build alongside cohort peers with live mentor office hours.',
      'Present your working build in the final 15-minute showcase.',
      'Iterate on peer critique and publish to your portfolio.',
    ],
    chapterTwoBody: [
      'Each Immersion cohort is intentionally small so every participant gets real-time feedback on their code, visuals, and product thinking.',
      'Whether you are exploring shaders for the first time or evaluating an AI copilot workflow, you build side-by-side with peers.',
    ],
    chapterThreeBody: [
      'Many of InteractUp’s flagship student ventures began as a 90-minute experiment inside an Immersion Lab.',
      'Explore the companion studios on the right to pick your next hands-on cohort.',
    ],
  },
  'speak-booth': {
    leftBody: [
      'Speak Booth is built to turn stage anxiety into calm, persuasive delivery. Through 30-second spontaneous prompts, Mock Press simulations, and live founder firesides, students practice thinking clearly under pressure.',
      'Every session emphasizes vocal pacing, crisp storytelling, and supportive peer feedback across campus chapters.',
      'The goal is not perfection—it is building the courage to unmute, articulate an original thought, and hold a room with warmth and clarity.',
    ],
    bullets: [
      '30-second spontaneous prompt studio rounds',
      'Live founder fireside Q&A, JAM clashes & pitch rehearsals',
      'Cadence, clarity & pause self-review after every take',
      'Safe, high-trust listener rooms across 42 chapters',
    ],
    quote: '“Confidence is not a personality trait—it is a muscle trained one 30-second take at a time.”',
    fourthStat: { label: 'Avg. Duration', value: '30s' },
    timelineSteps: [
      'Draw a spontaneous prompt inside the Speak Booth studio.',
      'Deliver your sharpest 30-second perspective without notes.',
      'Review pacing insights and structure with listener feedback.',
      'Step up to 3-minute founder pitches and debate tables.',
    ],
    chapterTwoBody: [
      'Great communicators are made through repetition in encouraging rooms. Speak Booth removes the fear of judgment so you can experiment with tone, hooks, and storytelling.',
      'From 60-second JAM rounds to intense Mock Press cross-examinations, every format sharpens real-world presence.',
    ],
    chapterThreeBody: [
      'Strong communication amplifies every skill you have—whether pitching a startup, leading a chapter, or acing an interview.',
      'Reserve a mic slot or explore tonight’s live speaking rooms on the opposite page.',
    ],
  },
  'circle-matches': {
    leftBody: [
      'Great projects rarely happen in isolation. Circle Matches pairs designers, engineers, researchers, and storytellers based on complementary skills, shared curiosity, and availability.',
      'Whether you need a co-founder for a weekend buildathon or a study partner for deep systems work, your circle starts with one warm introduction.',
      'Every Thursday match drop removes awkward cold outreach and connects you directly with peers who are equally eager to build.',
    ],
    bullets: [
      'Skill-complement pairing across design, code & product',
      'Curated weekly 1:1 and small-group Thursday coffee intros',
      'Shared project briefs to kick off collaboration fast',
      '94% peer match satisfaction across 215 active circles',
    ],
    quote: '“One right peer introduction can change the trajectory of your entire semester.”',
    fourthStat: { label: 'Active Pods', value: '215' },
    timelineSteps: [
      'Select your core craft strengths and what you want to learn.',
      'Receive curated peer matches from across India’s chapters.',
      'Hop on a 15-minute Thursday intro call to align on goals.',
      'Kick off a 2-week mini-build or accountability circle.',
    ],
    chapterTwoBody: [
      'Instead of endless group chats where nothing gets shipped, Circle Matches intentionally forms tight 2-to-5 person pods with clear shared interests.',
      'Sixty-eight percent of matched pairs go on to collaborate on a second hackathon, research paper, or campus initiative.',
    ],
    chapterThreeBody: [
      'Your next favorite teammate might be studying two states away—waiting for the same kind of problem to solve.',
      'Browse active micro-circles and matching tracks on the right page.',
    ],
  },
  announcements: {
    leftBody: [
      'Stay aligned with national InteractUp dispatches—from hackathon round openings and fellowship deadlines to chapter grant windows and regional summit schedules.',
      'Every bulletin includes clear eligibility, submission links, and mentor office-hour slots so you never miss a key milestone.',
      'Bookmark upcoming grant windows and turn on chapter alerts to stay ahead of every national opportunity.',
    ],
    bullets: [
      'Verified national & regional chapter dispatches',
      'Clear submission deadlines and micro-grant timelines',
      'Direct links to mentor office hours & prep sessions',
      'Priority updates for active chapter contributors',
    ],
    quote: '“Clarity on what’s next lets student builders focus on shipping their best work.”',
    fourthStat: { label: 'Hubs Reached', value: '42' },
    timelineSteps: [
      'Review the bulletin brief and key submission requirements.',
      'Join the scheduled prep office hours with chapter leads.',
      'Refine your prototype or proposal with peer feedback.',
      'Submit your entry ahead of the national deadline.',
    ],
    chapterTwoBody: [
      'Every announcement is vetted by the National Core Committee to ensure transparent timelines, fair judging criteria, and accessible student support.',
      'Whether applying for a ₹25,000 campus micro-grant or nominating a Winter Chapter Lead, all steps are laid out clearly.',
    ],
    chapterThreeBody: [
      'Don’t wait until the final hour—use the office hours and prep circles linked in each dispatch to put your strongest work forward.',
      'See the full list of active bulletins and deadlines on the right.',
    ],
  },
  'national-core-committee': {
    leftBody: [
      'The National Core Committee is a student-led governance council dedicated to keeping InteractUp open, energetic, and deeply supportive across 8 regional hubs.',
      'Sixteen council directors oversee chapter enablement, hackathon curation, transparent micro-grant stewardship, and welcoming community standards.',
      'Through monthly open townhalls and weekly office hours, every student member has a direct voice in shaping where the collective goes next.',
    ],
    bullets: [
      '16 student council directors across 8 regional hubs',
      'Transparent monthly treasury & micro-grant audit logs',
      '24 open community townhalls hosted every year',
      'Dedicated playbooks & event kits for new campus leads',
    ],
    quote: '“True student leadership is measured by how many peers you empower to step up beside you.”',
    fourthStat: { label: 'Chapters', value: '42' },
    timelineSteps: [
      'Explore the Operations, Programs, and Culture desks.',
      'Drop into Tuesday or Thursday Council Office Hours.',
      'Propose a cross-chapter initiative or campus event.',
      'Join the monthly townhall to vote on collective priorities.',
    ],
    chapterTwoBody: [
      'Governance at InteractUp is built on stewardship rather than hierarchy. Regional leads work hand-in-hand with campus organizers to remove friction.',
      'Need funding for a venue, judges for a buildathon, or onboarding help? The Core Committee desks are built to unblock you fast.',
    ],
    chapterThreeBody: [
      'Every national director started as an active campus contributor who cared about making their local circle stronger.',
      'Connect with the active councils and governance desks highlighted on the right.',
    ],
  },
  'startup-launch': {
    leftBody: [
      'Startup Launch is an incubator runway built specifically for student founders—turning dorm-room hypotheses into tested, user-loved products.',
      'Across a focused six-week sprint, teams run real campus user interviews, ship rapid MVPs to 50+ early adopters, and rehearse live pitches with alumni mentors.',
      'With 54 ventures incubated and 35 active alumni mentors, you never have to figure out product-market fit, legal basics, or demo day storytelling alone.',
    ],
    bullets: [
      '6-week structured runway from dorm idea to Demo Day',
      'Weekly Legal, IP & Co-Founder Clinic every Wednesday',
      '72-hour campus beta drops with 50+ student testers',
      '35 alumni founders & angels mentoring active cohorts',
    ],
    quote: '“The best time to test a bold idea is before you have anything to lose—surrounded by peers who want you to win.”',
    fourthStat: { label: 'Beta Users', value: '1.2k+' },
    timelineSteps: [
      'Validate the problem with 25 candid student interviews.',
      'Ship a working MVP and run a 72-hour campus beta drop.',
      'Refine metrics and unit economics in mentor clinics.',
      'Deliver a crisp 4-minute pitch on the National Demo Day stage.',
    ],
    chapterTwoBody: [
      'Student ventures thrive when they solve real, immediate campus problems first—from peer textbook logistics to smart hostel energy monitoring.',
      'Instead of perfecting pitch decks in secret, Startup Launch pushes you to put working software in real students’ hands within days.',
    ],
    chapterThreeBody: [
      'Even if your first venture pivots, the founder instincts, user research habits, and mentor relationships you gain stay with you for life.',
      'Inspect active Cohort 03 ventures and mentor clinics on the opposite page.',
    ],
  },
  'mind-nutrients': {
    leftBody: [
      'Mind Nutrients is InteractUp’s curated library of sharp mental models, team playbooks, and honest reflections written by senior fellows and student builders.',
      'Designed as 4-to-6 minute reads, each essay distills hard-won lessons on shipping reversible bets, running high-trust teams, and avoiding comparison traps.',
      'Read one piece with your morning coffee, share a takeaway in your chapter circle, and apply one new framework to what you are building today.',
    ],
    bullets: [
      '78+ concise guides averaging a 4-minute focused read',
      'Practical mental models for builders & student leads',
      'Honest reflections on burnout, craft, and steady mastery',
      'Read by 5,100+ students across chapters every week',
    ],
    quote: '“One clear mental model at the right moment can save you six months of spinning in circles.”',
    fourthStat: { label: 'Chapters', value: '42' },
    timelineSteps: [
      'Pick a Mental Model or Team Playbook that fits this week.',
      'Read the core framework and save one actionable prompt.',
      'Test the idea inside your current project or study circle.',
      'Share your own field notes back with the community.',
    ],
    chapterTwoBody: [
      'In a noisy internet full of hype, Mind Nutrients prioritizes calm, durable wisdom—ideas that actually hold up when you are leading a team at 11 PM before a deadline.',
      'Every guide is paired with reflection questions you can discuss directly inside your chapter’s weekly meetup.',
    ],
    chapterThreeBody: [
      'Sharp thinking is a habit you cultivate intentionally. Protecting time to read, reflect, and write makes every technical or creative skill twice as effective.',
      'Browse the companion essays and digests on the right page.',
    ],
  },
  'impact-brand': {
    leftBody: [
      'Impact & Brand documents the real-world footprint of InteractUp across 19 states—alongside the open visual identity system that keeps every chapter cohesive.',
      'With 46,000+ student volunteer hours and 32 ecosystem partner organizations, our community proves that student-led collectives can drive measurable social change.',
      'From rural digital literacy camps to our v3.0 Pastel Design Spec, every asset and metric here is open for chapters and partners to build upon.',
    ],
    bullets: [
      '46,000+ verified student volunteer hours across 19 states',
      '32 partner organizations backing scholarships & camps',
      'Open v3.0 Pastel Identity Kit (tokens, typography & motion)',
      'Transparent Q4 Youth Impact Ledger & outreach reports',
    ],
    quote: '“When craft meets purpose, a student community becomes an enduring force for good.”',
    fourthStat: { label: 'Learners', value: '12.4k' },
    timelineSteps: [
      'Review verified outreach outcomes in the 2026 Impact Ledger.',
      'Download the v3.0 Pastel Identity tokens for chapter posters.',
      'Design a local digital literacy or mentorship drive.',
      'Connect with ecosystem partners to scale your initiative.',
    ],
    chapterTwoBody: [
      'A consistent, warm visual identity helps every local chapter feel immediately recognizable—whether on a campus poster in Bengaluru or a slide deck in Delhi.',
      'At the same time, our Impact Ledger keeps the entire collective accountable to real outcomes beyond vanity metrics.',
    ],
    chapterThreeBody: [
      'Great brands aren’t built by logos alone—they are built by thousands of small acts of generosity, craft, and community service.',
      'Explore the Impact Ledger, Identity Kit, and partnership tracks on the right.',
    ],
  },
};

export interface CardSpecificMatter {
  overviewBody: string[];
  bullets: string[];
  quote: string;
  chapter2Heading: string;
  chapter2Body: string[];
  timeline: { step: string; detail: string }[];
  takeaway: { label: string; text: string };
}

const CARD_SPECIFIC_MATTER: Record<string, CardSpecificMatter> = {
  'Nexus National Ideathon': {
    overviewBody: [
      'Nexus National Ideathon brings 320 cross-campus student teams together to co-design practical civic and edtech prototypes over an intense multi-day sprint.',
      'Teams pair product designers, full-stack builders, and researchers from different universities to tackle real campus and city-scale problems.',
      'Top prototypes advance directly to mentor office hours, live demo tables, and national micro-grant reviews.',
    ],
    bullets: [
      '320+ cross-campus teams collaborating nationwide',
      'Tracks: Civic Tech, EdTech & Campus Productivity',
      'Live mentor reviews during Round 1 & Round 2',
      'Direct fast-track to Startup Launch Demo Day',
    ],
    quote: '“The fastest way to learn product craft is solving a real problem with strangers who become co-builders.”',
    chapter2Heading: 'How Teams Go From Prompt to Prototype',
    chapter2Body: [
      'Teams begin by interviewing real students on day one to validate the pain point before writing a single line of production code.',
      'By Sunday evening, every squad submits a 90-second working demo video and tests their prototype live with peer judges.',
    ],
    timeline: [
      { step: '01 · Problem Discovery', detail: 'Pick a civic or edtech track and interview 10+ target users.' },
      { step: '02 · Rapid Prototyping', detail: 'Build a clickable MVP with weekend mentor check-ins.' },
      { step: '03 · Round 2 Submission', detail: 'Upload a 90s live demo and architecture notes.' },
      { step: '04 · National Jury', detail: 'Present live to alumni founders and win seed micro-grants.' },
    ],
    takeaway: {
      label: 'IDEATHON FIELD NOTE',
      text: 'Winning teams focus on one crisp user workflow that works end-to-end rather than ten half-built slides.',
    },
  },
  'Founder Fireside in Speak Booth': {
    overviewBody: [
      'Founder Fireside brings early-stage student founders into an unfiltered live audio room to share zero-to-one campus launch playbooks.',
      'No polished PR scripts—speakers break down how they got their first 100 campus users, handled co-founder splits, and survived early rejections.',
      'Listeners can raise a hand in the final 15 minutes for direct voice Q&A and live pitch teardowns.',
    ],
    bullets: [
      'Zero-to-one campus distribution & launch tactics',
      'Candid stories on first mistakes and early pivots',
      'Live 15-minute open-mic Q&A with student listeners',
      'Recorded takeaways archived in Mind Nutrients',
    ],
    quote: '“Your first 100 users are walking across the same campus quad as you right now.”',
    chapter2Heading: 'Inside the Fireside Room',
    chapter2Body: [
      'Each fireside opens with a 15-minute lightning story covering the exact week the founder shipped their first messy version.',
      'The room then shifts to practical questions from student builders—covering pricing, user interviews, and balancing classes.',
    ],
    timeline: [
      { step: '01 · Origin Story', detail: 'How the founder spotted the problem inside dorm life.' },
      { step: '02 · First 100 Users', detail: 'Scrappy campus WhatsApp, poster & club distribution.' },
      { step: '03 · Live Hot-Seat', detail: 'Listeners pitch their own 30-second hooks for feedback.' },
      { step: '04 · Playbook Notes', detail: 'Key action items shared across all 42 chapters.' },
    ],
    takeaway: {
      label: 'FOUNDER TAKEAWAY',
      text: 'Talk to five real classmates using your prototype before spending a single week on branding or dark mode.',
    },
  },
  'Interactive Motion & 3D Web': {
    overviewBody: [
      'Interactive Motion & 3D Web is a hands-on Immersion studio where student designers and developers craft expressive interfaces with Framer Motion, shaders, and WebGL.',
      'Instead of static tutorials, Cohort 04 builds tactile cards, spatial camera rigs, and 60fps micro-interactions together in live studio rooms.',
      'Every participant ships a playable interactive web experiment by the end of the weekend critique.',
    ],
    bullets: [
      'Cohort 04 • Live WebGL & Three.js studio sandboxes',
      'GPU-friendly transforms & spring physics timing',
      'Accessibility with prefers-reduced-motion built in',
      'Live Saturday portfolio & prototype teardowns',
    ],
    quote: '“Motion should explain how an interface feels and behaves—never distract from its purpose.”',
    chapter2Heading: 'From Static Layout to Tactile Web',
    chapter2Body: [
      'Studios start by dissecting why great interactive sites feel effortless: consistent easing curves, restrained depth, and zero layout thrash.',
      'Builders then pair up to implement one signature interaction and test frame rates across desktop and mobile.',
    ],
    timeline: [
      { step: '01 · Motion Grammar', detail: 'Master spring physics, easing curves & visual hierarchy.' },
      { step: '02 · 3D Scene Setup', detail: 'Lighting, camera framing & lightweight Three.js meshes.' },
      { step: '03 · Performance Pass', detail: 'Profile 60fps rendering and dispose unused GPU buffers.' },
      { step: '04 · Live Critique', detail: 'Demo your interactive piece to Cohort 04 fellows.' },
    ],
    takeaway: {
      label: 'STUDIO PRINCIPLE',
      text: 'Animate only transform and opacity on the GPU, and keep every interaction crisp under 400ms.',
    },
  },
  'Campus Copilot Builders': {
    overviewBody: [
      'Campus Copilot Builders brings 64 student engineers together to design practical AI tools for university life—from syllabus planners to lab-report reviewers.',
      'Rather than thin prompt wrappers, cohorts focus on structured evaluation loops, reliable tool calling, and clean human-in-the-loop UX.',
      'Teams test their copilots directly with classmates to measure real time saved every week.',
    ],
    bullets: [
      '64 student builders shipping practical campus AI tools',
      'Structured eval suites & hallucination guardrails',
      'Fast, calm interfaces without noisy chat clutter',
      'Weekly demo reviews with senior AI fellows',
    ],
    quote: '“The best AI student tools feel like quiet superpowers—reliable, fast, and grounded in real workflows.”',
    chapter2Heading: 'Engineering Reliable Student Copilots',
    chapter2Body: [
      'Every build begins with 20 real failure cases collected from student workflows, ensuring the copilot handles messy inputs gracefully.',
      'Participants learn to benchmark latency, citation accuracy, and clarity before opening beta access to their campus chapter.',
    ],
    timeline: [
      { step: '01 · Workflow Audit', detail: 'Identify repetitive student tasks worth automating.' },
      { step: '02 · Eval Dataset', detail: 'Write 20+ real test prompts to measure accuracy.' },
      { step: '03 · UI Integration', detail: 'Design inline controls instead of generic chatboxes.' },
      { step: '04 · Campus Beta', detail: 'Ship to 50 peers and track weekly retention.' },
    ],
    takeaway: {
      label: 'AI STUDIO NOTE',
      text: 'Always build your evaluation checklist before tuning prompts—what you measure is what improves.',
    },
  },
  'Pitch Practice: 3-Minute Hook': {
    overviewBody: [
      'Pitch Practice: 3-Minute Hook is a live Speak Booth room where 12 queued student speakers test their startup or project hook in front of an encouraging peer audience.',
      'Speakers get 180 seconds—no slides allowed—to make the problem vivid, explain their solution clearly, and land a memorable closing ask.',
      'Listeners vote on clarity and energy while moderators give crisp 60-second coaching notes.',
    ],
    bullets: [
      '12 student speakers queued per live session',
      '3-minute no-slides verbal clarity challenge',
      'Instant peer feedback on hook, pacing & energy',
      'Ideal prep for Demo Day & hackathon finals',
    ],
    quote: '“If you cannot explain why your idea matters in three minutes without slides, the story isn’t sharp yet.”',
    chapter2Heading: 'Mastering the 180-Second Story',
    chapter2Body: [
      'Most student pitches spend two minutes on background before ever naming the user pain. This room flips the order: start with the sharpest human moment.',
      'After two rounds of peer coaching, speakers visibly drop filler words and speak with grounded confidence.',
    ],
    timeline: [
      { step: '01 · The 15s Hook', detail: 'Open with a concrete problem every listener recognizes.' },
      { step: '02 · The Demo Story', detail: 'Describe how one real user’s life changes today.' },
      { step: '03 · Peer Critique', detail: 'Receive 2 strengths and 1 sharp improvement.' },
      { step: '04 · Encore Take', detail: 'Re-deliver your opening 30 seconds with new clarity.' },
    ],
    takeaway: {
      label: 'SPEAKER COACH TIP',
      text: 'Pause for one full breath after your opening sentence—silence gives your audience time to lean in.',
    },
  },
  'Ship Something Every Week': {
    overviewBody: [
      'Ship Something Every Week is Streak Arena’s flagship 30-day track with 840 active students publicly sharing a commit, design sketch, or essay every Sunday.',
      'The rule is simple: progress beats perfection. Whether it is a 20-line script, a UI screen, or a 300-word reflection, shipping every Sunday builds unstoppable creative momentum.',
      'Your chapter squad cheers on every drop and helps you stay consistent even during exam weeks.',
    ],
    bullets: [
      '840+ active students shipping every Sunday',
      'Accepts code commits, UI frames, essays & audio takes',
      'Unlocks 7-day, 14-day & 30-day chapter streak badges',
      'Zero gatekeeping—every honest step forward counts',
    ],
    quote: '“Thirty small Sunday ships in a row will transform how you see yourself as a builder.”',
    chapter2Heading: 'Why Weekly Shipping Works',
    chapter2Body: [
      'Big semester goals often stall because the finish line feels too far away. A 7-day Sunday deadline forces you to scope small and finish something real.',
      'Over four weeks, your public log becomes proof of reliability that teammates and mentors notice immediately.',
    ],
    timeline: [
      { step: '01 · Monday Scope', detail: 'Pick a tiny deliverable finishable in 3–4 hours.' },
      { step: '02 · Mid-Week Check', detail: 'Post a rough screenshot in your chapter pod.' },
      { step: '03 · Sunday Drop', detail: 'Publish your link, image, or essay before 11:59 PM.' },
      { step: '04 · Streak Compound', detail: 'Review 4 weeks of shipped work and level up.' },
    ],
    takeaway: {
      label: 'STREAK HABIT RULE',
      text: 'When busy with exams, shrink the scope—never break the Sunday rhythm.',
    },
  },
  'Inspire Talk: Agam Agarwal': {
    overviewBody: [
      'In this Inspire Talk, Agam Agarwal (Cofounder at Anyway, CA Final AIR 31, and EY-Parthenon alum) shares the real story behind taking the founder leap at peak career security.',
      'He unpacks how an early startup idea was validated while balancing high-stakes exams, and why building momentum became a stronger safety net than any backup plan.',
      'Students leave with practical frameworks for validating ideas early and scaling operations with discipline.',
    ],
    bullets: [
      'Speaker: Agam Agarwal • Cofounder, Anyway',
      'Credentials: CA Final AIR 31 • Jagriti Yatra • EY-Parthenon',
      'Validating a startup idea before it feels "ready"',
      'Scaling team operations & software mastermind habits',
    ],
    quote: '“Momentum built through daily execution is a stronger safety net than any static Plan B.”',
    chapter2Heading: 'Key Lessons From the Session',
    chapter2Body: [
      'Agam walked students through the exact decision framework he used to test user demand with zero outside funding.',
      'Instead of waiting for graduation, he treated college and early consulting years as a live laboratory for structured problem-solving.',
    ],
    timeline: [
      { step: '01 · The Founder Leap', detail: 'Navigating career security vs. building from scratch.' },
      { step: '02 · Early Validation', detail: 'Testing willingness-to-pay with real conversations.' },
      { step: '03 · Ops Discipline', detail: 'Applying finance rigor to fast-moving tech teams.' },
      { step: '04 · Open Q&A', detail: 'Candid answers on co-founders, risk & grit.' },
    ],
    takeaway: {
      label: 'SPEAKER HIGHLIGHT',
      text: 'Don’t wait for perfect certainty—run small, reversible experiments that prove your idea in the real world.',
    },
  },
  'Inspire Talk: Rajeev Tiwary': {
    overviewBody: [
      'Strategy Consultant Rajeev Tiwary (IIMA & Harvard Business School) brings VP-level insights on leading cross-functional teams, driving execution, and breaking into top-tier consulting.',
      'Drawing on 15+ years in M&A and strategy, he breaks down what recruiters actually look for beyond GPA and how students can build executive communication early.',
      'Ideal for builders who want to pair technical craft with sharp strategic thinking.',
    ],
    bullets: [
      'Speaker: Rajeev Tiwary • IIMA & Harvard Business School',
      'Breaking into management consulting from any stream',
      'M&A strategy, structured casing & resume storytelling',
      'Launching soft-skill growth hubs on campus',
    ],
    quote: '“Execution is where strategy becomes visible—clarity of thought shows up in how simply you explain a problem.”',
    chapter2Heading: 'Strategy & Leadership Blueprint',
    chapter2Body: [
      'Rajeev demonstrated how top consultants structure ambiguous problems into three crisp, mutually exclusive hypotheses.',
      'He also shared interview tactics for turning college club leadership into compelling stories of measurable impact.',
    ],
    timeline: [
      { step: '01 · Consulting Path', detail: 'Demystifying M&A and strategy roles for students.' },
      { step: '02 · Case Thinking', detail: 'Breaking big business problems into clear trees.' },
      { step: '03 · Resume Craft', detail: 'Quantifying ownership instead of listing duties.' },
      { step: '04 · Team Execution', detail: 'Leading peers with accountability and warmth.' },
    ],
    takeaway: {
      label: 'CONSULTING TAKEAWAY',
      text: 'Lead every answer with your conclusion first, then support it with three structured reasons.',
    },
  },
  'Leader Talk: CA & CFA Elite': {
    overviewBody: [
      'Featuring CA Sai Charan (AIR 1, 12 & 33 • Power Grid) and Unnati Jain (CFA, FRM, ISB • JP Morgan IB), this open masterclass bridges finance rigor with modern personal branding.',
      'Speakers compare CA, CFA, and Investment Banking tracks honestly—helping students across every academic stream understand how finance interviews actually work.',
      'Includes practical tips on leveraging LinkedIn and paper presentations to stand out.',
    ],
    bullets: [
      'Speakers: CA Sai Charan & Unnati Jain (JP Morgan IB)',
      'Side-by-side breakdown of CA, CFA, FRM & IB paths',
      'How to crack finance & corporate case interviews',
      'Building a 10K+ credible LinkedIn presence in college',
    ],
    quote: '“Technical mastery opens the interview door; clear communication and personal credibility win the room.”',
    chapter2Heading: 'Finance Meets Modern Storytelling',
    chapter2Body: [
      'Both speakers emphasized that grades alone rarely differentiate candidates anymore—curiosity, mock interviews, and public writing do.',
      'Students walked away with a 90-day roadmap for preparing technical concepts alongside real-world market awareness.',
    ],
    timeline: [
      { step: '01 · Track Comparison', detail: 'CA vs. CFA vs. MBA—choosing what fits your strengths.' },
      { step: '02 · Interview Prep', detail: 'Core valuation, ethics & behavioral frameworks.' },
      { step: '03 · Personal Brand', detail: 'Sharing crisp learnings on LinkedIn consistently.' },
      { step: '04 · Live Q&A', detail: 'Stream-agnostic advice for non-commerce students.' },
    ],
    takeaway: {
      label: 'ELITE PANEL NOTE',
      text: 'Document what you study each week—teaching a concept publicly is the fastest way to master it.',
    },
  },

  'Leader Talk: HR Lead, Volvo India': {
    overviewBody: [
      'Aravind Warrier (HR Lead, Volvo India with 20+ years across IT, manufacturing, and global talent leadership) pulls back the curtain on how hiring panels actually evaluate campus candidates.',
      'Moving past generic resume templates, this session breaks down recruitment psychology, behavioral storytelling, and how student builders can translate club projects into measurable corporate value.',
      'Attendees also participated in live resume casing reviews—spotting common red flags and learning how to articulate ownership with clarity and confidence.',
      'Whether preparing for campus placements or leadership fellowships, these frameworks help you communicate your impact in the first 90 seconds of any interview.',
    ],
    bullets: [
      'Speaker: Aravind Warrier • HR Lead, Volvo India (20+ yrs)',
      'Recruitment psychology: what interviewers notice in 60 seconds',
      'Live resume casing reviews & measurable impact framing',
      'Corporate communication habits for early-career builders',
      'Turning campus initiatives into credible leadership proof',
    ],
    quote: '“Recruiters don’t hire lists of tools—they hire clear thinkers who can explain the problem they solved and why it mattered.”',
    chapter2Heading: 'Inside the Hiring & Casing Mindset',
    chapter2Body: [
      'Most student resumes describe responsibilities rather than outcomes. Aravind showed how reframing a single bullet with context, action, and measurable result transforms how a panel reads your profile.',
      'He also unpacked how empathy, structured listening, and calm composure under follow-up questions separate top 1% candidates from the rest.',
    ],
    timeline: [
      { step: '01 · Resume Casing', detail: 'Auditing real student resumes line-by-line for clarity & impact.' },
      { step: '02 · Hiring Psychology', detail: 'Understanding how panels score ownership and adaptability.' },
      { step: '03 · Behavioral Stories', detail: 'Structuring conflict, failure & leadership examples cleanly.' },
      { step: '04 · Mock Q&A', detail: 'Live coaching on answering tough curveball interview questions.' },
    ],
    takeaway: {
      label: 'HR LEAD INSIGHT',
      text: 'Quantify your campus projects—users reached, hours saved, or bugs fixed—and practice explaining them in two crisp sentences.',
    },
  },
  'Leader Talk: VP, Paytm': {
    overviewBody: [
      'Ashish Agarwal (Vice President, Paytm) shares hard-earned lessons from scaling consumer tech products to tens of millions of users while mentoring Gen-Z student builders.',
      'The session focuses on three core pillars: skills required for C-level product roles, high-signal resume communication, and building leadership habits from your very first campus project.',
      'Students explored how tech operations work behind high-scale payment and commerce systems—where reliability, speed, and user trust are non-negotiable.',
      'Ashish also answered candid questions on transitioning from campus side-projects into high-ownership product and operations teams.',
    ],
    bullets: [
      'Speaker: Ashish Agarwal • Vice President, Paytm',
      'Scaling consumer products & high-reliability tech ops',
      '3 core pillars: C-level skills, resume clarity & leadership',
      'Starting up as an early-stage Gen-Z student builder',
      'Live debate & fun group communication rounds',
    ],
    quote: '“High-ownership builders don’t wait for a title—they spot a broken user flow and fix it before anyone asks.”',
    chapter2Heading: 'Scaling Products & Early Leadership',
    chapter2Body: [
      'At scale, every tiny friction point in onboarding or checkout costs thousands of users. Ashish walked through how product leaders obsess over root causes rather than surface symptoms.',
      'For students still in college, he recommended shipping small tools for classmates and watching where real users actually get stuck.',
    ],
    timeline: [
      { step: '01 · C-Level Skills', detail: 'Systems thinking, prioritization & crisp stakeholder alignment.' },
      { step: '02 · Product Scale', detail: 'How Paytm ops teams keep latency and trust rock-solid.' },
      { step: '03 · Gen-Z Builders', detail: 'Turning dorm-room curiosity into real product instincts.' },
      { step: '04 · Group Activity', detail: 'Interactive debate & communication sprint with attendees.' },
    ],
    takeaway: {
      label: 'PRODUCT VP NOTE',
      text: 'Watch five classmates use what you built without helping them—every point of confusion is your next product roadmap.',
    },
  },
  'Leader Talk: Darpan Vashishtha': {
    overviewBody: [
      'Darpan Vashishtha (CEO of Chaudhary Group, former CFO at BIBA Fashion & Hero Motors, and ex-Country Head at PepsiCo) brings 20+ years of global executive leadership to InteractUp.',
      'In a deeply candid masterclass, he unpacked corporate career blueprints, how to overcome imposter syndrome in intimidating rooms, and why 99% of people miss opportunities hiding in plain sight.',
      'Students learned insider strategies for cracking senior interviews, building authentic personal brands, and thinking like an owner from day one.',
      'Every takeaway was grounded in real boardroom stories from global consumer and manufacturing leaders.',
    ],
    bullets: [
      'Speaker: Darpan Vashishtha • CEO, Chaudhary Group',
      'Ex-CFO BIBA & Hero Motors • Ex-Country Head PepsiCo',
      'Eliminating imposter syndrome in high-stakes rooms',
      'Insider interview tactics & personal branding blueprints',
      'Exclusive career mentorship takeaways for InteractUp members',
    ],
    quote: '“Opportunities rarely announce themselves loudly—they show up disguised as extra responsibility most people avoid.”',
    chapter2Heading: 'Executive Blueprints for Student Leaders',
    chapter2Body: [
      'Darpan explained that imposter syndrome often hits hardest right before a growth leap. The antidote is preparation, honest self-awareness, and asking thoughtful questions.',
      'He urged students to build a reputation for reliability early—because trust compounds faster across a career than any single credential.',
    ],
    timeline: [
      { step: '01 · Career Blueprint', detail: 'Lessons across PepsiCo, Hero Motors, BIBA & Chaudhary Group.' },
      { step: '02 · Imposter Syndrome', detail: 'Practical mindset shifts to stay grounded under pressure.' },
      { step: '03 · Interview Edge', detail: 'What executive recruiters actually test beyond technicals.' },
      { step: '04 · Personal Brand', detail: 'Earning trust through consistency and clear communication.' },
    ],
    takeaway: {
      label: 'CEO PERSPECTIVE',
      text: 'Volunteer for the hardest, least-defined problem in your team—solving it teaches you more than ten comfortable tasks.',
    },
  },
  'Leader Talk: VP, Bain & Company': {
    overviewBody: [
      'Shailendra Singh (Vice President at Bain & Company, with experience across McKinsey, Bain & BCG) breaks myths around non-conventional career paths and top-tier consulting.',
      'This session dives deep into case interview frameworks, structured casing essentials, and operations mastery—showing students how to reason through ambiguous business problems calmly.',
      'No jargon for the sake of jargon: Shailendra demonstrated how first-principles math and clear hypotheses beat memorized templates every time.',
      'Students from engineering, commerce, and humanities alike left with a practical framework for structuring any complex problem.',
    ],
    bullets: [
      'Speaker: Shailendra Singh • VP, Bain & Company',
      'MBB perspective: McKinsey, Bain & BCG problem-solving',
      'Case interview frameworks & structured casing drills',
      'Breaking myths around non-conventional college paths',
      'Operations mastery & hypothesis-driven communication',
    ],
    quote: '“Real leadership isn’t following a conventional script—it’s bringing structure and calm to messy, uncharted problems.”',
    chapter2Heading: 'First-Principles Case Thinking',
    chapter2Body: [
      'Most candidates fail case interviews by forcing a memorized framework onto a unique problem. Shailendra showed how to listen for the core constraint and build a custom tree on the spot.',
      'He also shared how consulting habits—like writing clear executive summaries—make you dramatically more effective in startups and product teams.',
    ],
    timeline: [
      { step: '01 · Myth Busting', detail: 'Why non-traditional backgrounds thrive in top consulting.' },
      { step: '02 · Problem Trees', detail: 'Breaking ambiguous prompts into MECE branches cleanly.' },
      { step: '03 · Ops Mastery', detail: 'Connecting unit economics to real operational levers.' },
      { step: '04 · Live Casing', detail: 'Interactive case walkthrough with student volunteers.' },
    ],
    takeaway: {
      label: 'BAIN VP TIP',
      text: 'Before diving into numbers, state your one-sentence objective and the 3 drivers that matter most.',
    },
  },
  'Intense Speaking Battle': {
    overviewBody: [
      'Intense Speaking Battle is a multi-format, high-energy speaking tournament engineered to help students conquer stage anxiety through four fast-paced rounds: Debate, Turncoat, JAM, and Mock Press.',
      'Each format tests a distinct communication muscle—logical persuasion, rapid perspective-switching, 60-second fluency under pressure, and calm crisis-handling.',
      'Instead of stiff textbook speeches, participants think on their feet in front of live student judges and supportive chapter peers.',
      'Every contestant receives actionable scoring notes on clarity, wit, stance flexibility, and vocal presence.',
    ],
    bullets: [
      'Round 1: Formal Debate — logical reasoning & persuasion',
      'Round 2: Turncoat — switch For & Against on command',
      'Round 3: JAM (Just-A-Minute) — humor, wit & fluency',
      'Round 4: Mock Press — crisis-handling & sharp clarity',
      'Designed to eliminate stage fear through live repetition',
    ],
    quote: '“Stage fear disappears the moment you stop trying to sound perfect and focus on making one clear point.”',
    chapter2Heading: 'Four Formats, One Fearless Speaker',
    chapter2Body: [
      'By rotating through Debate, Turncoat, JAM, and Mock Press in a single tournament, students discover which speaking style feels most natural—and where they grow fastest.',
      'Peers cheer on bold recoveries, turning awkward pauses into confident, memorable moments.',
    ],
    timeline: [
      { step: '01 · Debate Motion', detail: 'Two-side structured argument testing depth and rebuttal.' },
      { step: '02 · Turncoat Flip', detail: 'Pivot between For and Against mid-speech on buzzer.' },
      { step: '03 · 60s JAM Sprint', detail: 'One uninterrupted minute of wit, fluency & energy.' },
      { step: '04 · Mock Press', detail: 'Handle rapid-fire journalist questions with composure.' },
    ],
    takeaway: {
      label: 'ARENA COACH NOTE',
      text: 'In Turncoat and Mock Press, slow your speaking speed by 15%—calm pacing makes every rebuttal sound twice as convincing.',
    },
  },
  'Weekly Speaking Battle': {
    overviewBody: [
      'Weekly Speaking Battle ("Battle of Nations: Your Arena for Global Strategy") brings 10 student teams together every weekend for a thrilling blend of Mock UN, Debate Battle, and live drama.',
      'Coached by Mrs. Shweta Shukla, participants step into roles as Chairperson, Defending Orator, and Rebuttal Spy—learning diplomacy, sharp questioning, and persuasive storytelling.',
      'Every team gets a turn at power, ensuring quieter first-time speakers take the mic alongside seasoned debaters.',
      'Weekend showcases end with constructive coaching notes so every builder improves week over week.',
    ],
    bullets: [
      'Format: 10 Teams, 10 Nations • Mock UN × Debate Battle',
      'Guided by Mrs. Shweta Shukla’s live speaking coaching',
      'Rotating roles: Chairperson, Defending Orator & Rebuttal Spy',
      'Every team takes the floor for active cross-examination',
      'Consistent weekend practice building lasting stage poise',
    ],
    quote: '“When you debate from another nation’s shoes, you learn both sharper strategy and deeper empathy.”',
    chapter2Heading: 'Inside the Battle of Nations',
    chapter2Body: [
      'Unlike solo speeches, Battle of Nations rewards teamwork—researchers feed data to the Defending Orator while Rebuttal Spies listen closely for contradictions.',
      'Mrs. Shweta Shukla’s post-round feedback highlights posture, vocal modulation, and how to land a decisive closing verdict.',
    ],
    timeline: [
      { step: '01 · Nation Brief', detail: 'Teams align on policy stance and opening strategy.' },
      { step: '02 · Defending Orator', detail: 'Present the core case under timed committee rules.' },
      { step: '03 · Rebuttal Spy', detail: 'Challenge rival nations with sharp, evidence-backed questions.' },
      { step: '04 · The Verdict', detail: 'Coach feedback & champion nation announcement.' },
    ],
    takeaway: {
      label: 'COACHING NOTE',
      text: 'Listen to your opponent’s exact words—the strongest rebuttal uses their own premise to prove your point.',
    },
  },
  "The Orator's Arena Tournament": {
    overviewBody: [
      "The Orator's Arena Tournament ('Battle of Minds') is a virtual public speaking championship built around the belief that you don't have to be perfect to begin—you just have to begin to become perfect.",
      'Participants compete across Public Speaking Challenges, Critical Thinking Drills, Extempore Sparks, Intense Discussions, and Case Battles in a supportive, high-energy virtual arena.',
      'Peer-evaluated scoring rubrics give every speaker transparent feedback on structure, persuasion, and spontaneity.',
      'Top performers earn official certificates and Letters of Appreciation (LOA) while every participant leaves sharper.',
    ],
    bullets: [
      'Theme: Battle of Minds • Virtual Public Speaking Arena',
      'Tracks: Extempore Sparks, Case Battles & Critical Drills',
      'Transparent peer-evaluated scoring & live feedback',
      'Winners receive official Certificate & Letter of Appreciation',
      'Open to beginners taking their first leap onto the mic',
    ],
    quote: '“You don’t have to be perfect to begin—you just have to begin to become perfect.”',
    chapter2Heading: 'Sharpening Spontaneity & Persuasion',
    chapter2Body: [
      'Each round escalates gently from prepared storytelling to spontaneous extempore prompts, helping nervous speakers warm up before high-intensity discussions.',
      'Judges reward authenticity, clear signposting ("first, second, finally"), and respectful engagement with opposing views.',
    ],
    timeline: [
      { step: '01 · Extempore Spark', detail: '30-second prep followed by a crisp 90-second speech.' },
      { step: '02 · Critical Drill', detail: 'Analyze a real-world dilemma with structured trade-offs.' },
      { step: '03 · Case Battle', detail: 'Collaborate in small rooms to pitch a winning solution.' },
      { step: '04 · Awards & LOA', detail: 'Peer-scored feedback, certificates & winner recognition.' },
    ],
    takeaway: {
      label: 'ORATOR TAKEAWAY',
      text: 'Use the "Point → Reason → Example → Point" loop whenever your mind goes blank mid-speech.',
    },
  },
  'Turncoat Debate Challenge': {
    overviewBody: [
      'Turncoat Debate Challenge is a 3-day rapid agility sprint where speakers argue BOTH For and Against the exact same topic—switching sides immediately on the moderator’s command.',
      'This playful yet demanding format trains mental flexibility, eliminates one-sided tunnel vision, and conquers stage fear in just three focused days.',
      'Ideal for students who want to think faster during interviews, panel discussions, and spontaneous Q&A.',
      'Friendly practice grounds ensure everyone can stumble, laugh, pivot, and finish strong.',
    ],
    bullets: [
      'Format: Speak For & Against the same motion on command',
      '3-day sprint engineered to conquer stage fear fast',
      'Builds mental agility, nuance & spontaneous transitions',
      'Instant buzzer pivots testing vocal & logical control',
      'Low-pressure practice grounds for rapid confidence gains',
    ],
    quote: '“The sharpest thinkers can argue both sides of a room before choosing where they stand.”',
    chapter2Heading: 'Mastering the Mid-Speech Pivot',
    chapter2Body: [
      'The hardest moment in Turncoat is the first two seconds after the buzzer—learning to transition smoothly ("Yet if we look through the opposite lens...") without losing momentum.',
      'By Day 3, students stop panicking at unexpected questions and treat every curveball as an invitation to shine.',
    ],
    timeline: [
      { step: '01 · Day 1 Warm-Up', detail: '20-second For / Against switches on everyday topics.' },
      { step: '02 · Day 2 Pivot Craft', detail: 'Smooth verbal bridges so side-switches feel effortless.' },
      { step: '03 · Day 3 Showcase', detail: 'Full 2-minute multi-switch Turncoat championship round.' },
      { step: '04 · Peer Debrief', detail: 'Celebrate agility wins and sharpest transitions.' },
    ],
    takeaway: {
      label: 'TURNCOAT TRICK',
      text: 'Keep one transition phrase ready ("However, consider the flip side...") so your brain gets a 2-second runway to switch.',
    },
  },
};

export function getBookForCard(
  sectionId: string,
  card: DestinationCardItem
): BookData {
  if (SPECIAL_BOOKS[card.title]) {
    return SPECIAL_BOOKS[card.title];
  }

  const section: DestinationContent =
    DESTINATION_CONTENT[sectionId] ?? DESTINATION_CONTENT['home-lounge'];
  const cardIndex = section.cards.findIndex((c) => c.title === card.title);
  const isScroll =
    cardIndex >= 0 ? cardIndex % 2 === 0 : card.title.length % 2 === 0;
  const accentHex = ACCENT_HEX[card.accent];
  const coverTintHex = COVER_TINT[card.accent];

  const relatedCards = section.cards.filter((c) => c.title !== card.title);
  const cardSpecific = CARD_SPECIFIC_MATTER[card.title];
  const matter = SECTION_THEMATIC_MATTER[sectionId] ?? {
    leftBody: [
      `${card.subtitle} Inside ${section.headline}, this initiative gives student creators a focused environment to turn ideas into tangible outcomes.`,
      `${section.description} Members collaborate across campus chapters, exchange honest critiques, and build lasting momentum together.`,
      'Every contribution—whether a first prototype, a candid question, or a peer review—strengthens the collective.',
    ],
    bullets: [
      `Category: ${card.tag}`,
      `Live Activity: ${card.meta}`,
      `Space: ${section.headline}`,
      `Action: ${section.primaryAction}`,
    ],
    quote: `“${card.subtitle}”`,
    fourthStat: { label: 'Chapters', value: '42' },
    timelineSteps: [
      card.subtitle,
      'Connect with chapter peers, share drafts, and iterate together.',
      `Current pulse: ${card.meta} across the InteractUp network.`,
      'Carry your milestone into the next weekly showcase.',
    ],
    chapterTwoBody: [
      `Within ${section.headline}, "${card.title}" gives student members a structured way to collaborate, test ideas, and build visible momentum.`,
      'Every session combines peer feedback with practical execution so participants leave with tangible progress and clearer direction.',
      'Bring a work-in-progress draft, ask sharp questions, and learn directly alongside peers from other campuses.',
    ],
    chapterThreeBody: [
      `${section.headline} brings together multiple complementary tracks so every student can find their pace and contribute meaningfully.`,
      `Use the ${section.primaryAction} action in the dashboard to jump directly into active cohorts, peer circles, and live rooms.`,
      'Share what you build in Sunday Ship so future cohorts can learn from your journey.',
    ],
  };

  const spotlightHighlight = section.spotlight?.items?.[0];
  const fallbackOverviewBody = [
    `${card.title} (${card.tag}) — ${card.subtitle}`,
    ...matter.leftBody,
    spotlightHighlight
      ? `Featured alongside "${spotlightHighlight.label}" (${spotlightHighlight.status}), this track connects builders across 42 campus chapters.`
      : `Active across 42 campus chapters with ${card.meta}, giving students a clear runway to learn and ship together.`,
  ].slice(0, 4);

  const overviewBody = cardSpecific?.overviewBody ?? fallbackOverviewBody;
  const overviewBullets = cardSpecific?.bullets ?? [
    `${card.tag}: ${card.title}`,
    `Live Pulse: ${card.meta}`,
    ...matter.bullets.slice(0, 3),
  ];
  const overviewQuote = cardSpecific?.quote ?? matter.quote;
  const chapterTwoHeading = cardSpecific?.chapter2Heading ?? `Inside ${card.title}`;
  const chapterTwoBody = cardSpecific?.chapter2Body ?? [
    `Within ${section.headline}, "${card.title}" gives student members a structured way to collaborate, test ideas, and build visible momentum.`,
    ...matter.chapterTwoBody,
    `Participants engage directly around "${card.subtitle}" and leave with peer-reviewed feedback and next-step clarity.`,
  ].slice(0, 3);
  const timelineItems = cardSpecific?.timeline ?? [
    { step: `01 · ${card.tag}`, detail: matter.timelineSteps[0] },
    { step: '02 · Peer Collaboration', detail: matter.timelineSteps[1] },
    { step: '03 · Community Showcase', detail: matter.timelineSteps[2] },
    { step: '04 · Next Horizon', detail: matter.timelineSteps[3] },
  ];
  const spreadTakeaway = cardSpecific?.takeaway ?? {
    label: `${card.tag.toUpperCase()} FIELD NOTE`,
    text: `${card.title}: ${card.subtitle} Active across 42 campus chapters (${card.meta}).`,
  };

  const balancedStats = [
    ...section.stats.map((s) => ({ label: s.label, value: s.value })),
    ...(section.stats.length < 4 ? [matter.fourthStat] : []),
  ].slice(0, 4);

  return {
    id: `${sectionId}-${card.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    title: card.title,
    subtitle: `${card.tag} · ${section.eyebrow}`,
    category: card.tag,
    meta: card.meta,
    accent: card.accent,
    accentHex,
    coverTintHex,
    presentation: isScroll ? 'scroll' : 'book',
    spreads: [
      {
        id: 'overview',
        left: {
          kicker: `${section.eyebrow} · ${card.tag}`,
          heading: card.title,
          body: overviewBody,
          bullets: overviewBullets,
          quote: overviewQuote,
        },
        right: {
          kicker: 'Section Highlights',
          heading: 'Key Metrics & Pulse',
          layout: 'stats-gallery',
          stats: balancedStats,
          photos: [
            {
              id: `${sectionId}-p1`,
              title: card.title,
              caption: card.subtitle,
              gradient:
                card.accent === 'primary'
                  ? 'from-[#E9E0FF] via-[#FAF8F4] to-[#F4D5C2]'
                  : card.accent === 'secondary'
                    ? 'from-[#DCE8D5] via-[#FAF8F4] to-[#E9E0FF]'
                    : 'from-[#F4D5C2] via-[#FAF8F4] to-[#DCE8D5]',
            },
          ],
          takeaway: spreadTakeaway,
        },
      },
      {
        id: 'journey',
        left: {
          kicker: 'Chapter 02 · Inside This Initiative',
          heading: chapterTwoHeading,
          body: chapterTwoBody,
          bullets: [
            `Focus Track: ${card.tag}`,
            `Community Pulse: ${card.meta}`,
            'Peer-reviewed milestones & shared playbooks',
            'Open feedback loops across 42 campus hubs',
          ],
          quote: overviewQuote,
        },
        right: {
          kicker: 'Session Flow',
          heading: 'Core Milestones',
          layout: 'timeline',
          timeline: timelineItems,
          photos: [
            {
              id: `${sectionId}-p-mid`,
              title: `${card.title} · Field Notes`,
              caption: `${section.eyebrow} — ${card.meta}`,
              gradient: 'from-[#E9E0FF] via-[#FAF8F4] to-[#DCE8D5]',
            },
          ],
        },
      },
      {
        id: 'ecosystem',
        left: {
          kicker: `Chapter 03 · ${section.eyebrow}`,
          heading: 'Explore More in This Space',
          body: matter.chapterThreeBody,
          bullets: [
            `Primary Action: ${section.primaryAction}`,
            'Active Chapters: 42 hubs nationwide',
            'Open to all student builders, designers & storytellers',
            `Featured Track: ${card.tag} · ${card.meta}`,
          ],
          quote: '“Every small initiative becomes stronger when shared with a curious student community.”',
        },
        right: {
          kicker: 'Related Initiatives',
          heading: 'Across This Section',
          layout: 'highlights',
          highlights:
            relatedCards.length > 0
              ? relatedCards.map((c) => `${c.title} — ${c.meta}`)
              : section.cards.map((c) => `${c.title} — ${c.meta}`),
          photos: [
            {
              id: `${sectionId}-p2`,
              title: section.headline,
              caption: section.description,
              gradient: 'from-[#F7F0E7] via-[#FAF8F4] to-[#E9E0FF]',
            },
          ],
          takeaway: {
            label: 'NEXT STEP IN INTERACTUP',
            text: `Return to ${section.eyebrow} and click "${section.primaryAction}" to join peers in ${card.title}.`,
          },
        },
      },
    ],
  };
}
