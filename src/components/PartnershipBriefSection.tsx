import React from 'react';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Compass,
  Handshake,
  Megaphone,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { GOOGLE_FORM_URL } from '../config/externalLinks';
import { useVortexRedirect } from '../controllers/VortexRedirectController';
import { ScrollReveal } from './motion/ScrollReveal';

interface PartnershipBriefSectionProps {
  variant: 'college' | 'brand';
}

const COLLEGE_ITEMS = [
  {
    icon: Compass,
    title: 'Why Start a Campus Club?',
    body: 'Give students a structured, peer-led space beyond classrooms to practice communication, collaborate on projects, and build leadership habits.',
  },
  {
    icon: Users,
    title: 'Student Benefits',
    body: 'Access speaking rooms, fluency batches, case discussions, peer matching circles, hackathon tracks, and practical live projects across streams.',
  },
  {
    icon: Building2,
    title: 'Institution Benefits',
    body: 'Strengthen student engagement, placement readiness, and cross-campus exposure through organized activities and qualitative cohort summaries for Immersion cohorts.',
  },
  {
    icon: ShieldCheck,
    title: 'Support From InteractUp',
    body: 'Campus chapters receive onboarding guidance, event playbooks, session kits, regional steward support, and access to national micro-grant windows.',
  },
  {
    icon: Handshake,
    title: 'How Collaboration Works',
    body: 'Student leads coordinate with the Chapter Enablement Council and regional hubs to run regular campus sessions, workshops, and inter-college events.',
  },
  {
    icon: CheckCircle2,
    title: 'How to Get Started',
    body: 'Submit a chapter inquiry with your institution details and proposed student leads. Our onboarding desk follows up to coordinate next steps.',
  },
];

const BRAND_ITEMS = [
  {
    icon: Handshake,
    title: 'Why Collaborate?',
    body: 'Connect directly with active student communities through meaningful, skill-based programs rather than passive advertising.',
  },
  {
    icon: Megaphone,
    title: 'Promotional Opportunities',
    body: 'Feature your organization across event activations, hackathon problem statements, workshops, and official community announcements.',
  },
  {
    icon: Users,
    title: 'Student Community Engagement',
    body: 'Engage learners across engineering, management, design, law, and liberal arts through hands-on challenges, debates, and live project cohorts.',
  },
  {
    icon: Sparkles,
    title: 'Event & Initiative Collaborations',
    body: 'Co-host case competitions, technical sprints, speaker sessions, or campus awareness drives aligned with your organization’s goals.',
  },
  {
    icon: Building2,
    title: 'Collaboration Formats',
    body: 'Options include managed live projects (stock, mystery, and fixed asset audits), primary youth research, campus activations, and sponsored competitions.',
  },
  {
    icon: CheckCircle2,
    title: 'How to Contact InteractUp',
    body: 'Share your collaboration goals, preferred format, and timeline via our partner inquiry form to start a conversation with the partnerships desk.',
  },
];

export const PartnershipBriefSection: React.FC<PartnershipBriefSectionProps> = ({
  variant,
}) => {
  const { redirectWithVortex } = useVortexRedirect();
  const isCollege = variant === 'college';
  const items = isCollege ? COLLEGE_ITEMS : BRAND_ITEMS;

  return (
    <ScrollReveal>
      <section
        aria-label={isCollege ? 'College Partnerships' : 'Brand Partnerships'}
        className="surface-card rounded-[28px] p-6 sm:p-8"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--text-primary)]">
              {isCollege ? (
                <>
                  <Building2 className="h-3 w-3" />
                  College Partnerships
                </>
              ) : (
                <>
                  <Handshake className="h-3 w-3" />
                  Brand &amp; Corporate Partnerships
                </>
              )}
            </span>
            <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.025em] text-[var(--text-primary)] sm:text-3xl">
              {isCollege
                ? 'Establish an InteractUp Chapter on Your Campus'
                : 'Collaborate With InteractUp Student Communities'}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              {isCollege
                ? 'A clear overview for deans, faculty coordinators, and student organizers considering an official chapter.'
                : 'Straightforward collaboration formats for organizations looking to engage students through real programs—with no inflated claims.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              redirectWithVortex(
                GOOGLE_FORM_URL,
                'form',
                isCollege
                  ? 'Opening Chapter Partnership Form...'
                  : 'Opening Brand Partnership Inquiry...'
              )
            }
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#1D1D1F] px-5 py-2.5 text-xs font-medium text-white shadow-[0_6px_18px_rgba(29,29,31,0.14)] transition-colors hover:bg-[#333336]"
          >
            <span>{isCollege ? 'Start a Campus Chapter' : 'Initiate a Partnership'}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-main)] p-5 transition-colors hover:border-[var(--border-strong)]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white text-[#1D1D1F] shadow-2xs">
                  <Icon className="h-4 w-4" strokeWidth={1.8} />
                </span>
                <h3 className="mt-4 font-display text-base font-medium text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </ScrollReveal>
  );
};
