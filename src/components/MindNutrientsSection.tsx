import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Check, Lightbulb, Sparkles } from 'lucide-react';
import { EXTERNAL_APPLICATION_LINKS } from '../config/externalLinks';
import { useSound } from '../controllers/SoundController';
import { useVortexRedirect } from '../controllers/VortexRedirectController';
import { ScrollReveal } from './motion/ScrollReveal';

const MIND_NUTRIENT_HIGHLIGHTS = [
  'Sharpens structured thinking under clear time limits.',
  'Speeds up learning by teaching topics back to peers.',
  'Builds supportive peer networks across disciplines.',
];

const TOPIC_TRACKS = [
  'AI Workflows',
  'Policy & Law',
  'Healthcare / Tech Systems',
  'Strategy & Valuation',
] as const;

export const MindNutrientsSection: React.FC = () => {
  const { playSound } = useSound();
  const { redirectWithVortex } = useVortexRedirect();
  const [selectedTopic, setSelectedTopic] = useState<string>(TOPIC_TRACKS[0]);
  const [applied, setApplied] = useState(false);

  const handleApplyInvite = () => {
    const url = EXTERNAL_APPLICATION_LINKS.circleMatchProfileFormUrl;
    if (url) {
      redirectWithVortex(url, 'form', 'Opening Mind Nutrients Form...');
      return;
    }
    playSound('actionSuccess');
    setApplied(true);
    window.setTimeout(() => setApplied(false), 2600);
  };

  return (
    <ScrollReveal>
      <section className="surface-card rounded-[28px] border border-[rgba(23,24,21,0.12)] bg-gradient-to-b from-white via-[#FAF8F4]/75 to-white p-6 sm:p-10">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#171815]/80 bg-white px-3.5 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-[0.12em] text-[#171815] shadow-[0_2px_0_#171815]">
            <Brain className="h-3 w-3 text-[#6D4AFF]" />
            PEER INTELLECTUAL HUB
          </span>

          <h2 className="mt-4 font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#171815] sm:text-4xl">
            MIND{' '}
            <span className="underline decoration-[#6D4AFF] decoration-[3px] underline-offset-4">
              NUTRIENTS
            </span>
          </h2>

          <p className="mt-2.5 text-xs leading-relaxed text-[#777386] sm:text-sm">
            Weekly peer-learning batches where members across every discipline take turns teaching practical modern frameworks.
          </p>
        </div>

        {/* Two-Column Cards */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Left Card: How Mind Nutrients Operates */}
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-2xl border-[1.5px] border-[#171815]/85 bg-white p-6 shadow-[0_4px_0_#171815]"
          >
            <div>
              <h3 className="border-b border-[rgba(23,24,21,0.15)] pb-3 font-display text-base font-extrabold uppercase tracking-[0.02em] text-[#171815] sm:text-lg">
                HOW MIND NUTRIENTS OPERATES
              </h3>

              <p className="mt-4 text-xs leading-relaxed text-[#55545D] sm:text-[13px]">
                Every week, groups of 6–7 student builders pick complex modern topics (AI workflows, policy &amp; law, healthcare/tech systems, strategy, valuation) to study independently and then teach in 10 minutes.
              </p>

              <div className="mt-5 rounded-xl border border-[#171815]/80 bg-[#FAF8F4]/75 p-4">
                <ul className="space-y-2.5">
                  {MIND_NUTRIENT_HIGHLIGHTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs font-semibold text-[#171815]"
                    >
                      <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D97706]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Right Card: Apply to Invite-Only Circle */}
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-2xl border-[1.5px] border-[#171815]/85 bg-white p-6 shadow-[0_4px_0_#171815]"
          >
            <div>
              <h3 className="border-b border-[rgba(23,24,21,0.15)] pb-3 font-display text-base font-extrabold uppercase tracking-[0.02em] text-[#171815] sm:text-lg">
                APPLY TO INVITE-ONLY CIRCLE
              </h3>

              <p className="mt-4 text-xs leading-relaxed text-[#55545D] sm:text-[13px]">
                To preserve high-quality sharing, batches are strictly invite-only. Apply to the weekend active showcase to secure your invitation badge.
              </p>

              {/* Interactive Topic Selector */}
              <div className="mt-5">
                <p className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em] text-[#777386]">
                  Choose Your 10-Minute Teaching Track
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {TOPIC_TRACKS.map((topic) => {
                    const active = selectedTopic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => {
                          playSound('tabSwitch');
                          setSelectedTopic(topic);
                        }}
                        className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                          active
                            ? 'border-[#171815] bg-[#171815] text-white'
                            : 'border-[rgba(23,24,21,0.12)] bg-[#FAF8F4] text-[#55545D] hover:border-[#171815]/40'
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleApplyInvite}
              className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-mono-tech text-xs font-bold uppercase tracking-[0.08em] transition-all ${
                applied
                  ? 'bg-[#226B59] text-white'
                  : 'bg-[#111322] text-white hover:bg-[#6D4AFF]'
              }`}
            >
              {applied ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Invite Requested for {selectedTopic}</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>APPLY FOR INVITE ALLOCATION</span>
                </>
              )}
            </button>
          </motion.div>
        </div>
      </section>
    </ScrollReveal>
  );
};
