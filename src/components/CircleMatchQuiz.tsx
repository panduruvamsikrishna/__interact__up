import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  RotateCcw,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  EXTERNAL_APPLICATION_LINKS,
  type ExternalApplicationConfig,
} from '../config/externalLinks';
import { useSound } from '../controllers/SoundController';
import { useVortexRedirect } from '../controllers/VortexRedirectController';
import { ScrollReveal } from './motion/ScrollReveal';

interface QuizOption {
  id: string;
  label: string;
  hint: string;
  tags: string[];
}

interface QuizQuestion {
  step: number;
  title: string;
  options: QuizOption[];
}

interface InitiativeMatch {
  id: string;
  title: string;
  badge: string;
  description: string;
  commitment: string;
  tags: string[];
  accentBg: string;
  externalKey?: keyof ExternalApplicationConfig;
  route: string;
}

const QUESTIONS: QuizQuestion[] = [
  {
    step: 1,
    title: '1. WHAT IS YOUR CURRENT PROFILE?',
    options: [
      {
        id: 'ug',
        label: 'Undergraduate Student (All Streams & Disciplines)',
        hint: 'Campus builder',
        tags: ['campus', 'speaking', 'wellness', 'casework'],
      },
      {
        id: 'pg',
        label: 'Postgraduate or Specialized Degree (Any Field)',
        hint: 'Deep specialist',
        tags: ['branding', 'casework', 'speaking'],
      },
      {
        id: 'founder',
        label: 'Early Stage Founder or Entrepreneur',
        hint: 'Venture track',
        tags: ['founder', 'branding', 'casework'],
      },
      {
        id: 'pro',
        label: 'General Corporate Working Professional',
        hint: 'Career growth',
        tags: ['branding', 'wellness', 'speaking'],
      },
      {
        id: 'creative',
        label: 'Creative Writer, Actor, or Artist',
        hint: 'Expressive arts',
        tags: ['creative', 'wellness', 'speaking'],
      },
    ],
  },
  {
    step: 2,
    title: '2. WHAT IS YOUR HIGHEST UPSKILLING PRIORITY?',
    options: [
      {
        id: 'speaking',
        label: 'Impromptu Speaking, Stage Fear & Fluency',
        hint: 'Voice & poise',
        tags: ['speaking', 'creative'],
      },
      {
        id: 'branding',
        label: 'Personal Branding & LinkedIn Networks',
        hint: 'High-signal reach',
        tags: ['branding', 'founder'],
      },
      {
        id: 'wellness',
        label: 'Mental Wellness, Support & True Friends',
        hint: 'Deep human bonds',
        tags: ['wellness', 'social'],
      },
      {
        id: 'casework',
        label: 'Structured Problem-Solving, Casework & Analytical Skills',
        hint: 'Sharp thinking',
        tags: ['casework', 'founder'],
      },
      {
        id: 'pitching',
        label: 'Pitching Startups & Raising Venture Funding',
        hint: 'Founder arena',
        tags: ['founder', 'speaking', 'branding'],
      },
    ],
  },
  {
    step: 3,
    title: '3. HOW DO YOU PREFER TO ENGAGE EACH WEEK?',
    options: [
      {
        id: 'biweekly',
        label: 'Bi-weekly Peer Support & Deep Conversations',
        hint: 'Small trusted circles',
        tags: ['wellness', 'social'],
      },
      {
        id: 'weekends',
        label: 'Weekend Live Stages, Debates & Creative Jams',
        hint: 'Expressive practice',
        tags: ['creative', 'speaking'],
      },
      {
        id: 'sprints',
        label: 'Fast-Paced Sprints, Casework & Founder Teardowns',
        hint: 'Execution focus',
        tags: ['founder', 'casework', 'branding'],
      },
      {
        id: 'monthly',
        label: 'Monthly Impact Drives & Community Projects',
        hint: 'Grassroots impact',
        tags: ['social', 'wellness'],
      },
    ],
  },
];

const INITIATIVES: InitiativeMatch[] = [
  {
    id: 'connect-circle',
    title: 'CONNECT CIRCLE',
    badge: 'Free',
    description:
      'A heartfelt peer-to-peer circle focused on emotional support, social wellness, and deep human bonds. Turning strangers into a supportive family.',
    commitment: 'Commitment: Bi-weekly',
    tags: ['wellness', 'campus', 'social'],
    accentBg: 'bg-[#E5D8FF]/40',
    externalKey: 'circleMatchProfileFormUrl',
    route: '/circle-matches',
  },
  {
    id: 'theatre-arts',
    title: 'THEATRE & CREATIVE ARTS',
    badge: 'Free',
    description:
      'Our creative theatre collective built for scriptwriters, actors, and artists to express their voices and conquer speaking anxiety.',
    commitment: 'Commitment: Weekend practice',
    tags: ['creative', 'speaking'],
    accentBg: 'bg-[#F4D5C2]/45',
    route: '/speak-booth',
  },
  {
    id: 'interactup-social',
    title: 'INTERACTUP SOCIAL',
    badge: 'Free Impact Group',
    description:
      'Our grassroots social welfare arm dedicated to organizing donation drives, youth mental health support, and community service.',
    commitment: 'Commitment: Monthly projects',
    tags: ['social', 'wellness'],
    accentBg: 'bg-[#C4F1DC]/45',
    route: '/impact-brand',
  },
  {
    id: 'fluency-speak-booth',
    title: 'CERTIFIED FLUENCY & SPEAK BOOTH',
    badge: 'Free Cohort',
    description:
      'Guided speaking rooms, impromptu 30-second clarity drills, and supportive peer feedback to turn stage fear into executive poise.',
    commitment: 'Commitment: Weekly live drills',
    tags: ['speaking', 'campus'],
    accentBg: 'bg-[#FBE29D]/45',
    externalKey: 'speakBoothSlotFormUrl',
    route: '/speak-booth',
  },
  {
    id: 'linkedin-branding',
    title: 'LINKEDIN PERSONAL BRANDING',
    badge: 'Creator Track',
    description:
      'Turn your shipped projects, casework, and campus milestones into crisp editorial stories and meaningful professional networks.',
    commitment: 'Commitment: Weekly drops',
    tags: ['branding', 'founder'],
    accentBg: 'bg-[#E5D8FF]/40',
    route: '/streak-arena',
  },
  {
    id: 'blueprint-syndicate',
    title: 'BLUEPRINT SYNDICATE & PITCH LAB',
    badge: 'Founder Track',
    description:
      'Co-create venture ideas, sharpen structured casework & unit economics, and pitch startups alongside early-stage peer founders.',
    commitment: 'Commitment: Weekly sprints',
    tags: ['founder', 'casework'],
    accentBg: 'bg-[#C4F1DC]/45',
    externalKey: 'startupLaunchPitchUrl',
    route: '/immersion',
  },
];

const PEER_BUILDERS = [
  {
    name: 'Aarav M.',
    role: 'Product & Casework • Delhi NCR',
    tag: 'Online now',
  },
  {
    name: 'Diya K.',
    role: 'Storytelling & Theatre • Bengaluru',
    tag: 'Online now',
  },
  {
    name: 'Rohan S.',
    role: 'Early-Stage Founder • Mumbai',
    tag: 'Active in Pod',
  },
];

export const CircleMatchQuiz: React.FC = () => {
  const { playSound } = useSound();
  const { redirectWithVortex } = useVortexRedirect();
  const [stepIdx, setStepIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [answers, setAnswers] = useState<Record<number, QuizOption>>({});
  const [registeredIds, setRegisteredIds] = useState<Record<string, boolean>>({});
  const [completed, setCompleted] = useState(false);

  const currentQ = QUESTIONS[stepIdx];
  const progressPct = completed ? 100 : Math.round((stepIdx / QUESTIONS.length) * 100);

  const handleSelectOption = (option: QuizOption) => {
    playSound('tabSwitch');
    const nextAnswers = { ...answers, [stepIdx]: option };
    setAnswers(nextAnswers);
    setDirection(1);

    if (stepIdx < QUESTIONS.length - 1) {
      setStepIdx(stepIdx + 1);
    } else {
      playSound('achievement');
      setCompleted(true);
    }
  };

  const handleBack = () => {
    if (stepIdx === 0) return;
    playSound('tabSwitch');
    setDirection(-1);
    setStepIdx(stepIdx - 1);
  };

  const handleRestart = () => {
    playSound('modalClose');
    setDirection(-1);
    setAnswers({});
    setRegisteredIds({});
    setStepIdx(0);
    setCompleted(false);
  };

  const matchedInitiatives = useMemo(() => {
    const selectedTags = Object.values(answers).flatMap((a) => a.tags);
    const scored = INITIATIVES.map((item) => {
      const score = item.tags.reduce(
        (acc, t) => acc + selectedTags.filter((st) => st === t).length,
        0
      );
      return { item, score };
    });
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 3).map((s) => s.item);
  }, [answers]);

  const handleQuickRegister = (item: InitiativeMatch) => {
    const url = item.externalKey ? EXTERNAL_APPLICATION_LINKS[item.externalKey] : null;
    if (url) {
      redirectWithVortex(url, 'form', `Opening ${item.title}...`);
      return;
    }
    playSound('actionSuccess');
    setRegisteredIds((prev) => ({ ...prev, [item.id]: true }));
  };

  return (
    <ScrollReveal>
      <section className="surface-card relative overflow-hidden rounded-[28px] border border-[rgba(23,24,21,0.14)] bg-white p-6 shadow-[0_14px_0_rgba(23,24,21,0.06)] sm:p-10">
        {/* Top Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F0FF] px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6D4AFF]">
            <Compass className="h-3 w-3" />
            3-Step Circle Matcher
          </span>
          <h2 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#171815] sm:text-4xl">
            FIND YOUR PERFECT{' '}
            <span className="underline decoration-[#6D4AFF] decoration-[3px] underline-offset-4">
              CIRCLE
            </span>
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#777386] sm:text-sm">
            Answer 3 brief questions to determine which InteractUp initiatives suit your immediate goals.
          </p>

          {/* Interactive Progress Bar + Step Pills */}
          <div className="mt-5">
            <div className="h-2 w-full overflow-hidden rounded-full border border-[#171815]/20 bg-[#FAF8F4]">
              <motion.div
                initial={false}
                animate={{ width: `${Math.max(8, progressPct)}%` }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[#6D4AFF] via-[#8968E8] to-[#58B8A2]"
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between text-[11px] font-semibold text-[#777386]">
              <span>
                {completed
                  ? 'Match Complete • 3/3'
                  : `Question ${stepIdx + 1} of ${QUESTIONS.length}`}
              </span>
              <div className="flex items-center gap-1.5">
                {QUESTIONS.map((q, idx) => {
                  const isDone = Boolean(answers[idx]);
                  const isCurrent = !completed && idx === stepIdx;
                  return (
                    <button
                      key={q.step}
                      type="button"
                      disabled={!isDone && idx > stepIdx}
                      onClick={() => {
                        if (isDone || idx < stepIdx) {
                          setCompleted(false);
                          setDirection(idx < stepIdx ? -1 : 1);
                          setStepIdx(idx);
                        }
                      }}
                      className={`h-2 rounded-full transition-all ${
                        isCurrent
                          ? 'w-6 bg-[#6D4AFF]'
                          : isDone
                            ? 'w-2.5 bg-[#58B8A2]'
                            : 'w-2 bg-[#171815]/15'
                      }`}
                      aria-label={`Go to question ${q.step}`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Quiz Body */}
        <div className="mx-auto mt-7 max-w-2xl">
          <AnimatePresence mode="wait" custom={direction}>
            {!completed ? (
              <motion.div
                key={`q-${currentQ.step}`}
                custom={direction}
                initial={{ opacity: 0, x: direction * 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -28 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-4 flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-extrabold uppercase tracking-[-0.01em] text-[#171815] sm:text-lg">
                    {currentQ.title}
                  </h3>
                  {stepIdx > 0 && (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[rgba(23,24,21,0.14)] bg-[#FAF8F4] px-3 py-1 text-[11px] font-semibold text-[#55545D] transition-colors hover:border-[#171815] hover:text-[#171815]"
                    >
                      <ArrowLeft className="h-3 w-3" />
                      Back
                    </button>
                  )}
                </div>

                <div className="space-y-3">
                  {currentQ.options.map((opt, idx) => {
                    const isSelected = answers[stepIdx]?.id === opt.id;
                    return (
                      <motion.button
                        key={opt.id}
                        type="button"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, delay: idx * 0.04 }}
                        whileHover={{ y: -2, x: 2 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => handleSelectOption(opt)}
                        className={`group flex w-full items-center justify-between gap-3 rounded-xl border-[1.5px] px-4 py-3.5 text-left transition-all ${
                          isSelected
                            ? 'border-[#6D4AFF] bg-[#F5F0FF] shadow-[0_4px_0_#6D4AFF]'
                            : 'border-[#171815]/80 bg-white shadow-[0_3px_0_#171815] hover:border-[#6D4AFF] hover:bg-[#FAF8F4] hover:shadow-[0_4px_0_#6D4AFF]'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-[#171815] sm:text-sm">
                            {opt.label}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <span className="hidden rounded-full bg-[#FAF8F4] px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-[#777386] group-hover:bg-white sm:inline-block">
                            {opt.hint}
                          </span>
                          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#171815]/15 bg-[#FAF8F4] text-[#171815] transition-colors group-hover:border-[#6D4AFF] group-hover:bg-[#6D4AFF] group-hover:text-white">
                            <ArrowRight className="h-3 w-3" />
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="quiz-results"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                <div className="text-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C4F1DC]/70 px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#171815]">
                    <Sparkles className="h-3 w-3 text-[#226B59]" />
                    Tailored to Your 3 Answers
                  </span>
                  <h3 className="mt-2 font-display text-lg font-extrabold uppercase tracking-[0.02em] text-[#171815] sm:text-xl">
                    YOUR CURATED INITIATIVES MATCH
                  </h3>
                </div>

                {/* Matched Initiatives with Quick Register / Apply */}
                <div className="space-y-4">
                  {matchedInitiatives.map((item, idx) => {
                    const isRegistered = Boolean(registeredIds[item.id]);
                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, delay: idx * 0.08 }}
                        className={`rounded-2xl border-[1.5px] border-[#171815]/80 p-5 shadow-[0_4px_0_rgba(23,24,21,0.12)] ${item.accentBg}`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <h4 className="font-display text-sm font-extrabold uppercase tracking-[0.02em] text-[#171815] sm:text-base">
                            {item.title}
                          </h4>
                          <span className="rounded-full border border-[#171815]/15 bg-white/85 px-2.5 py-0.5 text-[11px] font-semibold text-[#55545D]">
                            {item.badge}
                          </span>
                        </div>

                        <p className="mt-2 text-xs leading-relaxed text-[#171815]/80 sm:text-sm">
                          {item.description}{' '}
                          <span className="font-medium text-[#171815]">
                            ({item.commitment})
                          </span>
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => handleQuickRegister(item)}
                            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-[0.04em] transition-all ${
                              isRegistered
                                ? 'bg-[#226B59] text-white'
                                : 'bg-[#6D4AFF] text-white hover:bg-[#5736C9]'
                            }`}
                          >
                            {isRegistered ? (
                              <>
                                <Check className="h-3.5 w-3.5" />
                                <span>Registered!</span>
                              </>
                            ) : (
                              <span>Quick Register</span>
                            )}
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Active Peers Online Now Matching Your Profile */}
                <div className="border-t border-[rgba(23,24,21,0.12)] pt-5">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-[#6D4AFF]" />
                    <h4 className="font-display text-xs font-extrabold uppercase tracking-[0.04em] text-[#171815] sm:text-sm">
                      ACTIVE PEERS ONLINE NOW MATCHING YOUR PROFILE
                    </h4>
                  </div>
                  <p className="mt-1 text-xs text-[#777386]">
                    Connect casually with these modern student builders on WhatsApp to discuss upskilling or attend a weekend table together.
                  </p>

                  <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                    {PEER_BUILDERS.map((peer) => (
                      <div
                        key={peer.name}
                        className="rounded-xl border border-[rgba(23,24,21,0.10)] bg-[#FAF8F4] p-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-xs font-bold text-[#171815]">
                            {peer.name}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#226B59]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#3FB874]" />
                            {peer.tag}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-[#777386]">
                          {peer.role}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Restart Quiz */}
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-[#171815] bg-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.06em] text-[#171815] shadow-[0_3px_0_#171815] transition-all hover:-translate-y-0.5 hover:bg-[#FAF8F4]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Restart Quiz</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </ScrollReveal>
  );
};
