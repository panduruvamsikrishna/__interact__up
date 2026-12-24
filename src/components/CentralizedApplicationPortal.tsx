import React, { useState } from 'react';
import { ArrowUpRight, Check, ExternalLink } from 'lucide-react';
import {
  EXTERNAL_APPLICATION_LINKS,
  type ExternalApplicationConfig,
} from '../config/externalLinks';
import { useSound } from '../controllers/SoundController';
import { useVortexRedirect } from '../controllers/VortexRedirectController';
import { ScrollReveal } from './motion/ScrollReveal';

export interface PortalOpportunity {
  id: string;
  category: string;
  title: string;
  description: string;
  accent: 'lavender' | 'peach' | 'sage' | 'lime';
  externalKey?: keyof ExternalApplicationConfig;
  fallbackRoute: string;
  ctaLabel: string;
}

const ALL_OPPORTUNITIES: Record<string, PortalOpportunity> = {
  whatsapp: {
    id: 'whatsapp',
    category: 'Community Dispatch',
    title: 'InteractUp WhatsApp Official',
    description:
      'Get weekly chapter updates, live session invites, and national announcements.',
    accent: 'sage',
    externalKey: 'whatsappGroupUrl',
    fallbackRoute: '/announcements',
    ctaLabel: 'Join WhatsApp',
  },
  connectCircle: {
    id: 'connectCircle',
    category: 'Peer Matching',
    title: 'Connect Circle Registration',
    description:
      'Get matched into a curated peer circle aligned with your skills and weekly cadence.',
    accent: 'lavender',
    externalKey: 'circleMatchProfileFormUrl',
    fallbackRoute: '/circle-matches',
    ctaLabel: 'Apply / Open Form',
  },
  fluencyCoaching: {
    id: 'fluencyCoaching',
    category: 'Speaking & Poise',
    title: 'Certified Fluency Coaching',
    description:
      'Join guided speaking cohorts with impromptu practice and constructive feedback.',
    accent: 'peach',
    externalKey: 'speakBoothSlotFormUrl',
    fallbackRoute: '/speak-booth',
    ctaLabel: 'Apply / Open Form',
  },
  linkedinBranding: {
    id: 'linkedinBranding',
    category: 'Personal Brand',
    title: 'LinkedIn Personal Branding',
    description:
      'Turn your projects, debates, and achievements into clear, engaging LinkedIn posts.',
    accent: 'lime',
    fallbackRoute: '/impact-brand',
    ctaLabel: 'Explore Track',
  },
  mindNutrients: {
    id: 'mindNutrients',
    category: 'Knowledge Circle',
    title: 'Mind Nutrients Peer Network',
    description:
      'Join weekly invite-only peer teaching and mental model exchange sessions.',
    accent: 'sage',
    externalKey: 'immersionCohortFormUrl',
    fallbackRoute: '/mind-nutrients',
    ctaLabel: 'Apply / Open Form',
  },
  blueprintSyndicate: {
    id: 'blueprintSyndicate',
    category: 'Venture & Partners',
    title: 'Blueprint Syndicate Partners',
    description:
      'Collaborate with campus chapters, venture mentors, and ecosystem partners.',
    accent: 'peach',
    externalKey: 'partnerInquiryFormUrl',
    fallbackRoute: '/startup-launch',
    ctaLabel: 'Apply / Open Form',
  },
  weirdoTheatre: {
    id: 'weirdoTheatre',
    category: 'Creative Expression',
    title: 'Weirdo Theatre Collective',
    description:
      'Expressive storytelling, improv jams, and stage craft with student creators.',
    accent: 'lavender',
    fallbackRoute: '/event-gallery',
    ctaLabel: 'View Collective',
  },
  mbaGroup: {
    id: 'mbaGroup',
    category: 'Leadership Track',
    title: 'Professionals Group (MBA)',
    description:
      'Peer strategy circles, case sprints, and executive leadership cohorts.',
    accent: 'lavender',
    externalKey: 'chapterLeadApplicationUrl',
    fallbackRoute: '/national-core-committee',
    ctaLabel: 'Apply / Open Form',
  },
  nonMbaGroup: {
    id: 'nonMbaGroup',
    category: 'Builder Track',
    title: 'Professionals Group (Non-MBA)',
    description:
      'Cross-disciplinary builders, engineers, designers, and early-stage operators.',
    accent: 'lime',
    externalKey: 'startupLaunchPitchUrl',
    fallbackRoute: '/startup-launch',
    ctaLabel: 'Apply / Open Form',
  },
};

const SECTION_OPPORTUNITIES: Record<string, string[]> = {
  'home-lounge': [
    'whatsapp',
    'connectCircle',
    'fluencyCoaching',
    'mindNutrients',
    'blueprintSyndicate',
    'linkedinBranding',
  ],
  immersion: [
    'mindNutrients',
    'connectCircle',
    'weirdoTheatre',
    'fluencyCoaching',
    'whatsapp',
    'nonMbaGroup',
  ],
  'speak-booth': [
    'fluencyCoaching',
    'weirdoTheatre',
    'connectCircle',
    'linkedinBranding',
    'whatsapp',
    'mindNutrients',
  ],
  'event-gallery': [
    'weirdoTheatre',
    'whatsapp',
    'linkedinBranding',
    'connectCircle',
    'fluencyCoaching',
    'blueprintSyndicate',
  ],
  'streak-arena': [
    'fluencyCoaching',
    'linkedinBranding',
    'connectCircle',
    'mindNutrients',
    'whatsapp',
    'nonMbaGroup',
  ],
  'circle-matches': [
    'connectCircle',
    'mindNutrients',
    'whatsapp',
    'mbaGroup',
    'nonMbaGroup',
    'fluencyCoaching',
  ],
  announcements: [
    'whatsapp',
    'connectCircle',
    'blueprintSyndicate',
    'fluencyCoaching',
    'mindNutrients',
    'weirdoTheatre',
  ],
  'national-core-committee': [
    'mbaGroup',
    'blueprintSyndicate',
    'whatsapp',
    'linkedinBranding',
    'connectCircle',
    'mindNutrients',
  ],
  'startup-launch': [
    'blueprintSyndicate',
    'nonMbaGroup',
    'linkedinBranding',
    'mbaGroup',
    'connectCircle',
    'whatsapp',
  ],
  'mind-nutrients': [
    'mindNutrients',
    'mbaGroup',
    'connectCircle',
    'fluencyCoaching',
    'linkedinBranding',
    'whatsapp',
  ],
  'impact-brand': [
    'linkedinBranding',
    'blueprintSyndicate',
    'whatsapp',
    'weirdoTheatre',
    'mbaGroup',
    'nonMbaGroup',
  ],
};

const ACCENT_BG: Record<PortalOpportunity['accent'], string> = {
  lavender: 'bg-[#E9E0FF]/50',
  peach: 'bg-[#F4D5C2]/50',
  sage: 'bg-[#DCE8D5]/55',
  lime: 'bg-[#D5F078]/40',
};

interface CentralizedApplicationPortalProps {
  sectionId: string;
}

export const CentralizedApplicationPortal: React.FC<
  CentralizedApplicationPortalProps
> = ({ sectionId }) => {
  const { playSound } = useSound();
  const { redirectWithVortex } = useVortexRedirect();
  const [selectedInfoId, setSelectedInfoId] = useState<string | null>(null);

  const keys = SECTION_OPPORTUNITIES[sectionId] ?? SECTION_OPPORTUNITIES['home-lounge'];
  const items = keys.map((k) => ALL_OPPORTUNITIES[k]).filter(Boolean);

  const handleAction = (item: PortalOpportunity) => {
    const externalUrl = item.externalKey
      ? EXTERNAL_APPLICATION_LINKS[item.externalKey]
      : null;

    if (externalUrl) {
      redirectWithVortex(
        externalUrl,
        item.id === 'whatsapp' ? 'whatsapp' : 'form',
        item.id === 'whatsapp'
          ? 'Entering InteractUp WhatsApp...'
          : `Opening ${item.title}...`
      );
      return;
    }

    playSound('actionSuccess');
    setSelectedInfoId((prev) => (prev === item.id ? null : item.id));
  };

  return (
    <ScrollReveal>
      <section
        aria-label="Centralized Application Portal"
        className="rounded-3xl border border-[rgba(23,24,21,0.10)] bg-[#F2EFE8]/75 p-6 sm:p-9"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-[rgba(23,24,21,0.10)] pb-6 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-full border border-[rgba(23,24,21,0.12)] bg-[#FAF8F4] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7957E8]">
              Opportunities &amp; Registration
            </span>
            <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.025em] text-[#171815] sm:text-3xl">
              CENTRALIZED APPLICATION PORTAL
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#77766F] sm:text-sm">
            Discover curated circles, coaching cohorts, and leadership tracks
            relevant to this space.
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const hasExternal = Boolean(
              item.externalKey && EXTERNAL_APPLICATION_LINKS[item.externalKey]
            );
            return (
              <div
                key={item.id}
                className="flex h-full flex-col justify-between rounded-2xl border border-[rgba(23,24,21,0.10)] bg-[#FAF8F4] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(23,24,21,0.22)] hover:shadow-[0_12px_28px_rgba(23,24,21,0.06)]"
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-[#171815] ${ACCENT_BG[item.accent]}`}
                  >
                    {item.category}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-medium text-[#171815]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#77766F]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[rgba(23,24,21,0.08)]">
                  <button
                    type="button"
                    onClick={() => handleAction(item)}
                    className="inline-flex w-full items-center justify-between rounded-lg border-[1.4px] border-[#171815] bg-transparent px-3.5 py-2 text-xs font-medium text-[#171815] transition-colors duration-200 hover:bg-[#171815] hover:text-[#FAF8F4]"
                  >
                    <span>
                      {selectedInfoId === item.id ? 'Included in Membership' : item.ctaLabel}
                    </span>
                    {hasExternal ? (
                      <ExternalLink className="h-3.5 w-3.5" />
                    ) : selectedInfoId === item.id ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </ScrollReveal>
  );
};
