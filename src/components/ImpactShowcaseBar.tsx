import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Award, Sparkles } from 'lucide-react';
import { useSound } from '../controllers/SoundController';
import { OurImpactModal } from './OurImpactModal';
import { ScrollReveal } from './motion/ScrollReveal';

export const ImpactShowcaseBar: React.FC = () => {
  const { playSound } = useSound();
  const [impactOpen, setImpactOpen] = useState(false);

  return (
    <>
      <ScrollReveal>
        <motion.button
          type="button"
          whileHover={{ y: -3, scale: 1.005 }}
          whileTap={{ scale: 0.99 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => {
            playSound('modalOpen');
            setImpactOpen(true);
          }}
          className="group relative flex w-full cursor-pointer flex-wrap items-center justify-between gap-4 overflow-hidden rounded-[26px] border border-[rgba(23,24,21,0.14)] bg-gradient-to-r from-[#141928] via-[#1E2338] to-[#2B2250] p-6 text-left text-white shadow-[0_14px_34px_rgba(20,25,40,0.18)] sm:px-8 sm:py-6"
        >
          {/* Subtle animated glow */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#6D4AFF]/30 blur-2xl transition-transform duration-500 group-hover:scale-125"
          />

          <div className="relative z-10 flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#FBE29D] backdrop-blur-md">
              <Award className="h-5 w-5" />
            </span>
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FBE29D]">
                <Sparkles className="h-3 w-3" />
                Audited National Report • 6,000+ Members
              </span>
              <h2 className="mt-1 font-display text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                Our Impact &amp; Brand Legacy
              </h2>
              <p className="mt-0.5 text-xs text-white/70 sm:text-sm">
                Click to open the full verifiable scale, goodwill pillars, milestones, and member outcomes report.
              </p>
            </div>
          </div>

          <span className="relative z-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white px-4 py-2.5 font-mono-tech text-[11px] font-bold uppercase tracking-[0.08em] text-[#171815] shadow-sm transition-all duration-200 group-hover:bg-[#FBE29D]">
            <span>Open Our Impact</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </motion.button>
      </ScrollReveal>

      <OurImpactModal open={impactOpen} onClose={() => setImpactOpen(false)} />
    </>
  );
};
