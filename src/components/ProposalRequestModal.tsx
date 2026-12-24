import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Building2,
  Calendar,
  CheckCircle2,
  Mail,
  Phone,
  Sparkles,
  User,
  Users,
  X,
} from 'lucide-react';
import { useSound } from '../controllers/SoundController';

interface ProposalRequestModalProps {
  open: boolean;
  onClose: () => void;
}

const SMOOTH_EASE = [0.16, 1, 0.3, 1] as const;

const ACADEMIC_STREAMS = [
  'Management / MBA',
  'Engineering & Tech',
  'Law & Policy',
  'Liberal Arts & Design',
] as const;

const COHORT_BRACKETS = ['20–50 Students', '50–100 Students', '100–150+ Students'] as const;
const DURATION_OPTIONS = ['2 Days', '3–4 Days', '5–7 Days'] as const;

export const ProposalRequestModal: React.FC<ProposalRequestModalProps> = ({
  open,
  onClose,
}) => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { playSound } = useSound();

  const [fullName, setFullName] = useState('');
  const [designation, setDesignation] = useState('');
  const [institution, setInstitution] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [stream, setStream] = useState<string>(ACADEMIC_STREAMS[0]);
  const [cohortBracket, setCohortBracket] = useState<string>(COHORT_BRACKETS[1]);
  const [duration, setDuration] = useState<string>(DURATION_OPTIONS[1]);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setErrorMsg(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playSound('modalClose');
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, playSound]);

  const completionPct = useMemo(() => {
    const filled = [fullName, designation, institution, email, phone].filter(
      (v) => v.trim().length > 0
    ).length;
    return Math.min(100, Math.round(((filled + 2) / 7) * 100));
  }, [fullName, designation, institution, email, phone]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !institution.trim() || !email.trim()) {
      playSound('errorGentle');
      setErrorMsg('Please fill in your name, institution, and official email.');
      return;
    }
    setErrorMsg(null);
    playSound('formSubmit');
    const code = `IU-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRefId(code);
  };

  const handleResetAndClose = () => {
    playSound('modalClose');
    setSubmittedRefId(null);
    onClose();
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Request Institutional Immersion Proposal"
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
        >
          {/* Clean Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.26 }}
            onClick={handleResetAndClose}
            className="absolute inset-0 bg-[#111322]/60"
          />

          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.9, y: 26 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.93, y: 18 }
            }
            transition={{ duration: 0.4, ease: SMOOTH_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[28px] border border-[rgba(23,24,21,0.14)] bg-[#FAF8F4] text-[#171815] shadow-[0_28px_72px_rgba(17,19,34,0.36)]"
          >
            {/* Interactive Profile Completion Bar */}
            <div className="h-1.5 w-full shrink-0 bg-[#E6E0F5]">
              <div
                className="h-full transition-[width] duration-300 ease-out"
                style={{
                  width: `${submittedRefId ? 100 : completionPct}%`,
                  background:
                    'linear-gradient(90deg, #6D4AFF 0%, #EC6FD1 55%, #58B8A2 100%)',
                }}
              />
            </div>

            {/* Scrollable Body */}
            <div
              style={{ transform: 'translateZ(0)' }}
              className="flex-1 overflow-y-auto overscroll-contain p-6 sm:p-8"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4 border-b border-[rgba(23,24,21,0.10)] pb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F0FF] px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6D4AFF]">
                    <Sparkles className="h-3 w-3" />
                    Institutional Proposal Profile
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#171815] sm:text-2xl">
                    Tailor Your New Delhi Immersion
                  </h3>
                  <p className="mt-0.5 text-xs text-[#777386]">
                    Share your institution &amp; cohort profile to receive a custom syllabus, faculty brief, and budget sheet.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleResetAndClose}
                  aria-label="Close proposal form"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[rgba(23,24,21,0.14)] bg-white text-[#171815] transition-colors hover:bg-[#171815] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <AnimatePresence mode="wait">
                {submittedRefId ? (
                  <motion.div
                    key="proposal-success"
                    initial={{ opacity: 0, y: 14, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.36, ease: SMOOTH_EASE }}
                    className="mt-6 rounded-2xl border border-[#58B8A2]/40 bg-gradient-to-br from-[#E9F9F1] via-white to-[#F5F0FF] p-6 text-center"
                  >
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#58B8A2]/15 text-[#226B59]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <span className="mt-3 inline-block font-mono-tech text-[10px] font-bold uppercase tracking-[0.12em] text-[#226B59]">
                      Proposal Profile Saved · Ref {submittedRefId}
                    </span>
                    <h4 className="mt-1.5 font-display text-xl font-bold text-[#171815]">
                      Tailored Proposal Prepared for {institution}
                    </h4>
                    <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#55545D]">
                      Thank you, <strong>{fullName}</strong>. Our Academic Immersion Desk has logged your{' '}
                      <strong>{stream}</strong> cohort profile ({cohortBracket} · {duration}) and will reach out at{' '}
                      <strong>{email}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={handleResetAndClose}
                      className="mt-5 rounded-xl bg-[#171815] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#6D4AFF]"
                    >
                      Back to Immersion
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="proposal-form"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: SMOOTH_EASE }}
                    onSubmit={handleSubmit}
                    className="mt-5 space-y-5"
                  >
                    {/* Section 1: Institutional Contact Profile */}
                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#29253B]">
                          <User className="h-3.5 w-3.5 text-[#6D4AFF]" />
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Dr. Ananya Verma"
                          className="w-full rounded-xl border border-[rgba(23,24,21,0.14)] bg-white px-3.5 py-2.5 text-xs text-[#171815] outline-none transition-colors focus:border-[#6D4AFF]"
                        />
                      </div>

                      <div>
                        <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#29253B]">
                          <Sparkles className="h-3.5 w-3.5 text-[#6D4AFF]" />
                          Designation / Role
                        </label>
                        <input
                          type="text"
                          value={designation}
                          onChange={(e) => setDesignation(e.target.value)}
                          placeholder="e.g. Dean / Placement Head"
                          className="w-full rounded-xl border border-[rgba(23,24,21,0.14)] bg-white px-3.5 py-2.5 text-xs text-[#171815] outline-none transition-colors focus:border-[#6D4AFF]"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#29253B]">
                          <Building2 className="h-3.5 w-3.5 text-[#6D4AFF]" />
                          Institution / University Name *
                        </label>
                        <input
                          type="text"
                          value={institution}
                          onChange={(e) => setInstitution(e.target.value)}
                          placeholder="e.g. Symbiosis Institute of Management"
                          className="w-full rounded-xl border border-[rgba(23,24,21,0.14)] bg-white px-3.5 py-2.5 text-xs text-[#171815] outline-none transition-colors focus:border-[#6D4AFF]"
                        />
                      </div>

                      <div>
                        <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#29253B]">
                          <Mail className="h-3.5 w-3.5 text-[#6D4AFF]" />
                          Official Email *
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="dean@university.edu.in"
                          className="w-full rounded-xl border border-[rgba(23,24,21,0.14)] bg-white px-3.5 py-2.5 text-xs text-[#171815] outline-none transition-colors focus:border-[#6D4AFF]"
                        />
                      </div>

                      <div>
                        <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#29253B]">
                          <Phone className="h-3.5 w-3.5 text-[#6D4AFF]" />
                          Phone / WhatsApp
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98XXX XXXXX"
                          className="w-full rounded-xl border border-[rgba(23,24,21,0.14)] bg-white px-3.5 py-2.5 text-xs text-[#171815] outline-none transition-colors focus:border-[#6D4AFF]"
                        />
                      </div>
                    </div>

                    {/* Section 2: Academic Stream */}
                    <div>
                      <label className="mb-2 block text-xs font-semibold text-[#29253B]">
                        Primary Academic Stream
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {ACADEMIC_STREAMS.map((item) => {
                          const active = stream === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => {
                                playSound('tabSwitch');
                                setStream(item);
                              }}
                              className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                                active
                                  ? 'border-[#6D4AFF] bg-[#F5F0FF] font-semibold text-[#6D4AFF]'
                                  : 'border-[rgba(23,24,21,0.12)] bg-white text-[#55545D] hover:border-[#6D4AFF]/40'
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Section 3: Cohort Size & Duration */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#29253B]">
                          <Users className="h-3.5 w-3.5 text-[#58B8A2]" />
                          Cohort Size
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {COHORT_BRACKETS.map((b) => {
                            const active = cohortBracket === b;
                            return (
                              <button
                                key={b}
                                type="button"
                                onClick={() => {
                                  playSound('tabSwitch');
                                  setCohortBracket(b);
                                }}
                                className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                                  active
                                    ? 'border-[#58B8A2] bg-[#E9F9F1] font-semibold text-[#226B59]'
                                    : 'border-[rgba(23,24,21,0.12)] bg-white text-[#55545D]'
                                }`}
                              >
                                {b}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#29253B]">
                          <Calendar className="h-3.5 w-3.5 text-[#58B8A2]" />
                          Preferred Duration
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {DURATION_OPTIONS.map((d) => {
                            const active = duration === d;
                            return (
                              <button
                                key={d}
                                type="button"
                                onClick={() => {
                                  playSound('tabSwitch');
                                  setDuration(d);
                                }}
                                className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                                  active
                                    ? 'border-[#6D4AFF] bg-[#F5F0FF] font-semibold text-[#6D4AFF]'
                                    : 'border-[rgba(23,24,21,0.12)] bg-white text-[#55545D]'
                                }`}
                              >
                                {d}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Section 4: Additional Notes */}
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-[#29253B]">
                        Custom Goals or Preferred Dates (Optional)
                      </label>
                      <textarea
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Share preferred month, faculty outcomes, or specific workshops..."
                        className="w-full resize-none rounded-xl border border-[rgba(23,24,21,0.14)] bg-white px-3.5 py-2.5 text-xs text-[#171815] outline-none transition-colors focus:border-[#6D4AFF]"
                      />
                    </div>

                    {errorMsg && (
                      <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700">
                        {errorMsg}
                      </p>
                    )}

                    <div className="flex items-center justify-between gap-3 border-t border-[rgba(23,24,21,0.08)] pt-4">
                      <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] text-[#777386]">
                        Profile {completionPct}% Complete
                      </span>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#171815] px-5 py-2.5 text-xs font-semibold text-[#FAF8F4] transition-colors hover:bg-[#6D4AFF]"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Generate Tailored Proposal</span>
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};
