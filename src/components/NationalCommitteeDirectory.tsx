import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Grid,
  Landmark,
  Sparkles,
  X,
} from 'lucide-react';
import { useSound } from '../controllers/SoundController';
import { ScrollReveal } from './motion/ScrollReveal';

interface CommitteeMember {
  id: string;
  name: string;
  role: string;
  tagline: string;
  tenure: string;
  campus: string;
  accentFrom: string;
  accentTo: string;
  skinTone: string;
  hairStyle: 'short' | 'wavy' | 'bun' | 'parted';
  glasses?: boolean;
}

const COMMITTEE_MEMBERS: CommitteeMember[] = [
  {
    id: 'vamsi',
    name: 'VAMSI',
    role: 'CORE MEMBER',
    tagline: 'Curious Initiator | Vocal Visionary',
    tenure: '2026 – 2027',
    campus: 'Hyderabad Chapter',
    accentFrom: '#FF6B1A',
    accentTo: '#C93B0B',
    skinTone: '#D99B72',
    hairStyle: 'wavy',
  },
  {
    id: 'guna',
    name: 'GUNA',
    role: 'CORE MEMBER',
    tagline: 'Systems Architect | Community Lead',
    tenure: '2026 – 2027',
    campus: 'Bengaluru Chapter',
    accentFrom: '#FF7A2F',
    accentTo: '#9E2A0E',
    skinTone: '#C88860',
    hairStyle: 'short',
    glasses: true,
  },
  {
    id: 'ananya',
    name: 'ANANYA',
    role: 'CORE MEMBER',
    tagline: 'Stage Mentor | Fluency Strategist',
    tenure: '2026 – 2027',
    campus: 'New Delhi Chapter',
    accentFrom: '#F97316',
    accentTo: '#9A3412',
    skinTone: '#E0A882',
    hairStyle: 'bun',
  },
  {
    id: 'karthik',
    name: 'KARTHIK',
    role: 'CORE MEMBER',
    tagline: 'Venture Ops | Launchpad Steward',
    tenure: '2026 – 2027',
    campus: 'Chennai Chapter',
    accentFrom: '#FB923C',
    accentTo: '#B45309',
    skinTone: '#BD7E56',
    hairStyle: 'parted',
  },
  {
    id: 'meera',
    name: 'MEERA',
    role: 'CORE MEMBER',
    tagline: 'Circle Host | Wellness Advocate',
    tenure: '2026 – 2027',
    campus: 'Pune Chapter',
    accentFrom: '#FF6B1A',
    accentTo: '#7C2D12',
    skinTone: '#DFA27B',
    hairStyle: 'wavy',
    glasses: true,
  },
  {
    id: 'siddharth',
    name: 'SIDDHARTH',
    role: 'CORE MEMBER',
    tagline: 'Debate Lead | Immersion Fellow',
    tenure: '2026 – 2027',
    campus: 'Mumbai Chapter',
    accentFrom: '#F59E0B',
    accentTo: '#B45309',
    skinTone: '#CE8F67',
    hairStyle: 'short',
  },
];

const COMMITTEE_BENEFITS = [
  'Direct mentorship & governance collaboration with InteractUp national leadership.',
  'Verified National Core Committee tenure credential & LinkedIn executive endorsement.',
  'Priority access to New Delhi Immersion Labs, International Youth Summit & speaker stages.',
  'Lead city chapters, host flagship debates, and mentor 100+ campus builders.',
];

const ARPortraitAvatar: React.FC<{ member: CommitteeMember; isActive: boolean }> = ({
  member,
  isActive,
}) => {
  return (
    <div className="relative flex h-full w-full items-end justify-center overflow-hidden">
      {/* AR Holographic Grid & Radial Aura */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 40%, rgba(255,122,47,0.32), transparent 68%), linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 18px 18px, 18px 18px',
        }}
      />

      {/* AR Corner Reticles */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-3 h-3.5 w-3.5 border-l-2 border-t-2 border-[#FF8A3D]/80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-3 h-3.5 w-3.5 border-r-2 border-t-2 border-[#FF8A3D]/80"
      />

      {/* AR Tag Pill */}
      <span className="absolute right-3 top-3 rounded bg-black/55 px-1.5 py-0.5 font-mono-tech text-[8px] font-bold uppercase tracking-[0.12em] text-[#FFB27D] ring-1 ring-[#FF8A3D]/40 backdrop-blur-xs">
        AR • 3D
      </span>

      {/* Stylized AR Portrait SVG */}
      <svg
        viewBox="0 0 220 240"
        className={`relative z-10 h-[215px] w-auto transition-transform duration-500 ${
          isActive ? 'scale-100' : 'scale-95 opacity-85'
        }`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`suit-${member.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#262936" />
            <stop offset="100%" stopColor="#12131A" />
          </linearGradient>
          <linearGradient id={`rim-${member.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFB27D" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FF6B1A" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Holographic Orbit Ring behind head */}
        <ellipse
          cx="110"
          cy="94"
          rx="66"
          ry="20"
          fill="none"
          stroke="#FF8A3D"
          strokeOpacity="0.35"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          transform="rotate(-10 110 94)"
        />

        {/* Shoulders / Formal Blazer */}
        <path
          d="M 38 240 C 42 184, 68 164, 110 164 C 152 164, 178 184, 182 240 Z"
          fill={`url(#suit-${member.id})`}
          stroke={`url(#rim-${member.id})`}
          strokeWidth="1.6"
        />
        {/* Shirt & Tie */}
        <path d="M 92 165 L 110 212 L 128 165 Z" fill="#F8FAFC" />
        <path d="M 106 174 L 114 174 L 112 212 L 110 218 L 108 212 Z" fill="#FF7A2F" />

        {/* Neck */}
        <rect x="97" y="136" width="26" height="32" rx="10" fill={member.skinTone} />

        {/* Hair Back (for bun/wavy) */}
        {member.hairStyle === 'bun' && (
          <circle cx="110" cy="48" r="22" fill="#18181B" />
        )}

        {/* Face */}
        <path
          d="M 76 92 C 76 62, 144 62, 144 92 C 144 128, 128 148, 110 148 C 92 148, 76 128, 76 92 Z"
          fill={member.skinTone}
        />

        {/* Hair Front */}
        {member.hairStyle === 'wavy' && (
          <path
            d="M 74 96 C 72 58, 96 42, 114 44 C 136 46, 148 64, 146 96 C 140 76, 126 68, 108 72 C 92 75, 80 82, 74 96 Z"
            fill="#17171B"
          />
        )}
        {member.hairStyle === 'short' && (
          <path
            d="M 76 88 C 76 54, 144 54, 144 88 C 134 68, 86 68, 76 88 Z"
            fill="#17171B"
          />
        )}
        {member.hairStyle === 'parted' && (
          <path
            d="M 75 90 C 75 52, 145 52, 145 90 C 135 72, 116 66, 98 76 C 88 81, 80 85, 75 90 Z"
            fill="#17171B"
          />
        )}
        {member.hairStyle === 'bun' && (
          <path
            d="M 76 90 C 78 58, 142 58, 144 90 C 132 72, 88 72, 76 90 Z"
            fill="#17171B"
          />
        )}

        {/* Eyes & Smile */}
        <circle cx="96" cy="100" r="3" fill="#171815" />
        <circle cx="124" cy="100" r="3" fill="#171815" />
        {member.glasses && (
          <g stroke="#F8FAFC" strokeWidth="1.6" fill="none" opacity="0.85">
            <rect x="85" y="92" width="22" height="15" rx="4" />
            <rect x="113" y="92" width="22" height="15" rx="4" />
            <line x1="107" y1="99" x2="113" y2="99" />
          </g>
        )}
        <path
          d="M 99 122 Q 110 130 121 122"
          fill="none"
          stroke="#6B3420"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

export const NationalCommitteeDirectory: React.FC = () => {
  const { playSound } = useSound();
  const [activeIdx, setActiveIdx] = useState(0);
  const [benefitsOpen, setBenefitsOpen] = useState(false);
  const [showAllGrid, setShowAllGrid] = useState(false);

  const count = COMMITTEE_MEMBERS.length;

  useEffect(() => {
    if (!benefitsOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playSound('modalClose');
        setBenefitsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [benefitsOpen, playSound]);

  const prevMember = () => {
    playSound('tabSwitch');
    setActiveIdx((prev) => (prev - 1 + count) % count);
  };

  const nextMember = () => {
    playSound('tabSwitch');
    setActiveIdx((prev) => (prev + 1) % count);
  };

  return (
    <ScrollReveal>
      <section className="space-y-7">
        {/* Top Light Editorial Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#171815]/80 bg-white px-3.5 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-[0.12em] text-[#171815] shadow-[0_2px_0_#171815]">
            LEADERSHIP &amp; GOVERNANCE
          </span>

          <h2 className="mt-4 font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#171815] sm:text-4xl">
            NATIONAL CORE{' '}
            <span className="underline decoration-[#6D4AFF] decoration-[3px] underline-offset-4">
              COMMITTEE MEMBERS
            </span>
          </h2>

          <p className="mt-2.5 text-xs leading-relaxed text-[#777386] sm:text-sm">
            Recognizing our dedicated student and alumni leadership who steered InteractUp across diverse operational tenures.
          </p>
        </div>

        {/* Dark Obsidian 3D Directory Card */}
        <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0B0C10] px-5 py-10 text-white shadow-[0_24px_64px_rgba(11,12,16,0.35)] sm:px-10 sm:py-12">
          {/* Ambient warm glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,107,26,0.18),transparent_65%)]"
          />

          {/* Directory Header */}
          <div className="relative z-10 mx-auto max-w-xl text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white/85">
              <Landmark className="h-5 w-5" />
            </div>

            <h3 className="mt-4 font-display text-lg font-extrabold uppercase tracking-[0.04em] text-white sm:text-xl">
              NATIONAL CORE COMMITTEE DIRECTORY
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-white/60">
              Recognizing dedicated student leadership and alumni who steered InteractUp across diverse operational tenures.
            </p>

            <div className="mt-4 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  playSound('modalOpen');
                  setBenefitsOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#FF8A3D]/40 bg-[#FF6B1A]/10 px-4 py-1.5 text-xs font-semibold text-[#FFB27D] transition-colors hover:border-[#FF8A3D] hover:bg-[#FF6B1A]/20"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Benefits of National Core Committee Member →</span>
              </button>

              <span className="rounded-full bg-[#EA580C] px-3.5 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em] text-white shadow-sm">
                Tenure 2026 – 2027
              </span>
            </div>
          </div>

          {/* 3D AR Member Carousel OR Grid */}
          <div className="relative z-10 mt-8">
            {!showAllGrid ? (
              <>
                <div
                  className="relative mx-auto flex h-[340px] max-w-3xl items-center justify-center"
                  style={{ perspective: 1300 }}
                >
                  {COMMITTEE_MEMBERS.map((member, idx) => {
                    let offset = idx - activeIdx;
                    if (offset > count / 2) offset -= count;
                    if (offset < -count / 2) offset += count;
                    const abs = Math.abs(offset);
                    if (abs > 2) return null;

                    const isCenter = offset === 0;
                    const translateX = offset * 175;
                    const translateZ = isCenter ? 60 : -110 * abs;
                    const rotateY = offset * -22;
                    const scale = isCenter ? 1 : abs === 1 ? 0.82 : 0.68;
                    const opacity = isCenter ? 1 : abs === 1 ? 0.55 : 0.18;

                    return (
                      <motion.div
                        key={member.id}
                        onClick={() => {
                          if (!isCenter) {
                            playSound('tabSwitch');
                            setActiveIdx(idx);
                          }
                        }}
                        animate={{
                          x: translateX,
                          z: translateZ,
                          rotateY,
                          scale,
                          opacity,
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 240,
                          damping: 26,
                        }}
                        style={{
                          transformStyle: 'preserve-3d',
                          zIndex: 20 - abs,
                        }}
                        className={`absolute flex h-[310px] w-[220px] flex-col justify-between overflow-hidden rounded-2xl border p-3.5 shadow-2xl ${
                          isCenter
                            ? 'cursor-default border-[#FF8A3D]/80 bg-[#151720] shadow-[0_0_40px_rgba(255,107,26,0.28)]'
                            : 'cursor-pointer border-white/15 bg-[#12131A]'
                        }`}
                      >
                        {/* Top Tagline Pill */}
                        <div className="relative z-10 text-center">
                          <span className="inline-block rounded-full border border-white/15 bg-black/50 px-2.5 py-0.5 text-[9px] font-medium text-white/80 backdrop-blur-xs">
                            {member.tagline}
                          </span>
                        </div>

                        {/* AR Portrait */}
                        <div className="relative -mx-3.5 flex-1">
                          <ARPortraitAvatar member={member} isActive={isCenter} />
                        </div>

                        {/* Bottom Nameplate */}
                        <div
                          className="relative z-10 -mx-3.5 -mb-3.5 px-4 py-3"
                          style={{
                            background: `linear-gradient(135deg, ${member.accentFrom}, ${member.accentTo})`,
                          }}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-display text-sm font-extrabold tracking-[0.02em] text-white">
                                {member.name}
                              </p>
                              <p className="font-mono-tech text-[9px] font-bold uppercase tracking-[0.1em] text-white/85">
                                {member.role} • {member.campus}
                              </p>
                            </div>
                            <ArrowUpRight className="h-4 w-4 text-white/90" />
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Controls: Prev / See All / Next + Dots */}
                <div className="mt-4 flex flex-col items-center gap-3">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={prevMember}
                      aria-label="Previous committee member"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:border-[#FF8A3D] hover:bg-[#FF6B1A]/20"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        playSound('tabSwitch');
                        setShowAllGrid(true);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold text-white/90 transition-colors hover:border-[#FF8A3D] hover:text-white"
                    >
                      <Grid className="h-3 w-3" />
                      <span>See All ({count})</span>
                    </button>

                    <button
                      type="button"
                      onClick={nextMember}
                      aria-label="Next committee member"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:border-[#FF8A3D] hover:bg-[#FF6B1A]/20"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {COMMITTEE_MEMBERS.map((m, idx) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          playSound('tabSwitch');
                          setActiveIdx(idx);
                        }}
                        aria-label={`Select ${m.name}`}
                        className={`h-1.5 rounded-full transition-all ${
                          idx === activeIdx
                            ? 'w-5 bg-[#FF6B1A]'
                            : 'w-1.5 bg-white/25 hover:bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div>
                <div className="mb-4 flex justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      playSound('tabSwitch');
                      setShowAllGrid(false);
                    }}
                    className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white hover:border-[#FF8A3D]"
                  >
                    ← Back to 3D Carousel
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {COMMITTEE_MEMBERS.map((member, idx) => (
                    <motion.div
                      key={member.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22, delay: idx * 0.04 }}
                      onClick={() => {
                        playSound('tabSwitch');
                        setActiveIdx(idx);
                        setShowAllGrid(false);
                      }}
                      className="flex h-[280px] cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#151720] p-3 transition-transform hover:-translate-y-1 hover:border-[#FF8A3D]/70"
                    >
                      <div className="text-center">
                        <span className="inline-block rounded-full border border-white/15 bg-black/50 px-2.5 py-0.5 text-[9px] text-white/80">
                          {member.tagline}
                        </span>
                      </div>
                      <div className="relative -mx-3 flex-1">
                        <ARPortraitAvatar member={member} isActive />
                      </div>
                      <div
                        className="-mx-3 -mb-3 px-4 py-2.5"
                        style={{
                          background: `linear-gradient(135deg, ${member.accentFrom}, ${member.accentTo})`,
                        }}
                      >
                        <p className="font-display text-sm font-extrabold text-white">
                          {member.name}
                        </p>
                        <p className="font-mono-tech text-[9px] font-bold uppercase tracking-[0.08em] text-white/85">
                          {member.role} • {member.campus}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Meet The Team Footer */}
          <div className="relative z-10 mt-10 border-t border-white/10 pt-8 text-center">
            <h4 className="font-display text-lg font-extrabold uppercase tracking-[0.02em] text-white">
              MEET THE TEAM
            </h4>
            <span className="mt-2 inline-block rounded bg-[#EA580C] px-3 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-[0.1em] text-white">
              NATIONAL CORE COMMITTEE MEMBERS
            </span>
            <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-white/60">
              Meet the people who make it happen — members united by a shared purpose of empowering individuals, nurturing talent, and creating opportunities for growth.
            </p>
            <p className="mt-3 font-mono-tech text-[11px] font-semibold tracking-[0.08em] text-[#FFB27D]">
              @INTERACTUP ↗
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {benefitsOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => {
                  playSound('modalClose');
                  setBenefitsOpen(false);
                }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 8 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-lg rounded-3xl border border-white/15 bg-[#12131A] p-6 text-white shadow-2xl"
                >
                  <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
                    <div>
                      <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.12em] text-[#FF8A3D]">
                        Tenure 2026 – 2027
                      </span>
                      <h3 className="mt-1 font-display text-xl font-bold text-white">
                        National Core Committee Benefits
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        playSound('modalClose');
                        setBenefitsOpen(false);
                      }}
                      aria-label="Close benefits modal"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-white/15"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <ul className="mt-4 space-y-3">
                    {COMMITTEE_BENEFITS.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-white/80 sm:text-sm"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B1A]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </ScrollReveal>
  );
};
