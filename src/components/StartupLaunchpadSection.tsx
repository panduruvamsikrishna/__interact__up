import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Rocket, Sparkles } from 'lucide-react';
import { EXTERNAL_APPLICATION_LINKS } from '../config/externalLinks';
import { useSound } from '../controllers/SoundController';
import { useVortexRedirect } from '../controllers/VortexRedirectController';
import { ScrollReveal } from './motion/ScrollReveal';

const GUIDELINES = [
  {
    id: 'mvp',
    title: 'MVP TESTING:',
    detail: 'Launch a functional, simple mockup of your business to the community.',
  },
  {
    id: 'cofounder',
    title: 'CO-FOUNDER MATCHMAKING:',
    detail:
      'Connect with peers across engineering, medicine, law, design, and business who bring complementary skills.',
  },
  {
    id: 'pitching',
    title: 'VENTURE PITCHING:',
    detail: 'Share outlines and pitch files inside safe weekend showcases.',
  },
];

const SEEKING_SKILLS = ['Engineering', 'Product Design', 'Growth & GTM', 'Operations'] as const;

export const StartupLaunchpadSection: React.FC = () => {
  const { playSound } = useSound();
  const { redirectWithVortex } = useVortexRedirect();
  const [activeGuideline, setActiveGuideline] = useState<string>('mvp');
  const [selectedSkills, setSelectedSkills] = useState<string[]>(['Engineering']);
  const [ideaTitle, setIdeaTitle] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleSkill = (skill: string) => {
    playSound('tabSwitch');
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleSubmitPitch = () => {
    const url = EXTERNAL_APPLICATION_LINKS.startupLaunchPitchUrl;
    if (url) {
      redirectWithVortex(url, 'form', 'Opening Startup Pitch Form...');
      return;
    }
    playSound('actionSuccess');
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 2600);
  };

  return (
    <ScrollReveal>
      <section className="surface-card rounded-[28px] border border-[rgba(23,24,21,0.12)] bg-gradient-to-b from-[#FAF8F4] via-white to-[#FAF8F4]/75 p-6 sm:p-10">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#171815]/80 bg-white px-3.5 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-[0.12em] text-[#171815] shadow-[0_2px_0_#171815]">
            <Rocket className="h-3 w-3 text-[#6D4AFF]" />
            BUILDERS LAUNCHPAD
          </span>

          <h2 className="mt-4 font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#171815] sm:text-4xl">
            STARTUP{' '}
            <span className="underline decoration-[#6D4AFF] decoration-[3px] underline-offset-4">
              LAUNCHPAD
            </span>
          </h2>

          <p className="mt-2.5 text-xs leading-relaxed text-[#777386] sm:text-sm">
            Turn ideas into working projects. Co-create early-stage products and track practical checklists.
          </p>
        </div>

        {/* Two-Column Cards */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Left Card: Startup Check-In Guidelines */}
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-2xl border-[1.5px] border-[#171815]/85 bg-white p-6 shadow-[0_4px_0_#171815]"
          >
            <div>
              <h3 className="border-b border-[rgba(23,24,21,0.15)] pb-3 font-display text-base font-extrabold uppercase tracking-[0.02em] text-[#171815] sm:text-lg">
                STARTUP CHECK-IN GUIDELINES
              </h3>

              <p className="mt-4 text-xs leading-relaxed text-[#55545D] sm:text-[13px]">
                Our weekly peer check-in focuses on gathering early feedback, resolving launch roadblocks, and building minimum viable products—focused on honest progress rather than formal networking.
              </p>

              <div className="mt-5 space-y-2.5">
                {GUIDELINES.map((item) => {
                  const active = activeGuideline === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        playSound('tabSwitch');
                        setActiveGuideline(item.id);
                      }}
                      className={`w-full rounded-xl border p-3 text-left transition-all ${
                        active
                          ? 'border-[#6D4AFF]/50 bg-[#F5F0FF]/70 shadow-2xs'
                          : 'border-[rgba(23,24,21,0.08)] bg-[#FAF8F4]/70 hover:border-[#6D4AFF]/30'
                      }`}
                    >
                      <p className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.04em] text-[#171815]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#55545D]">
                        {item.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Card: Co-Founder Matching Portal */}
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-2xl border-[1.5px] border-[#171815]/85 bg-white p-6 shadow-[0_4px_0_#171815]"
          >
            <div>
              <h3 className="border-b border-[rgba(23,24,21,0.15)] pb-3 font-display text-base font-extrabold uppercase tracking-[0.02em] text-[#171815] sm:text-lg">
                CO-FOUNDER MATCHING PORTAL
              </h3>

              <p className="mt-4 text-xs leading-relaxed text-[#55545D] sm:text-[13px]">
                Submit your startup idea outline and list what operational skills you are seeking. Our system matches you directly with compatible builder profiles.
              </p>

              {/* Interactive Builder Profile & Skill Selector */}
              <div className="mt-5 space-y-3">
                <div>
                  <label className="block font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em] text-[#777386]">
                    Skills You Are Seeking
                  </label>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {SEEKING_SKILLS.map((skill) => {
                      const active = selectedSkills.includes(skill);
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => toggleSkill(skill)}
                          className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                            active
                              ? 'border-[#6D4AFF] bg-[#F5F0FF] text-[#6D4AFF]'
                              : 'border-[rgba(23,24,21,0.12)] bg-[#FAF8F4] text-[#55545D] hover:border-[#171815]/30'
                          }`}
                        >
                          {active ? `✓ ${skill}` : `+ ${skill}`}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <input
                    type="text"
                    value={ideaTitle}
                    onChange={(e) => setIdeaTitle(e.target.value)}
                    placeholder="One-line startup idea outline (optional)..."
                    className="w-full rounded-xl border border-[rgba(23,24,21,0.14)] bg-[#FAF8F4] px-3.5 py-2.5 text-xs text-[#171815] placeholder:text-[#777386] focus:border-[#6D4AFF] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSubmitPitch}
              className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-mono-tech text-xs font-bold uppercase tracking-[0.08em] transition-all ${
                submitted
                  ? 'bg-[#226B59] text-white'
                  : 'bg-[#6D4AFF] text-white shadow-[0_6px_18px_rgba(109,74,255,0.28)] hover:bg-[#5736C9]'
              }`}
            >
              {submitted ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>
                    Pitch Outline Queued ({selectedSkills.length} skill{selectedSkills.length === 1 ? '' : 's'})
                  </span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>SUBMIT PITCH DECK</span>
                </>
              )}
            </button>
          </motion.div>
        </div>
      </section>
    </ScrollReveal>
  );
};
