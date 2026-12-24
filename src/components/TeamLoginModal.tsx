import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, KeyRound, Users, X } from 'lucide-react';
import { useSound } from '../controllers/SoundController';

interface TeamLoginModalProps {
  open: boolean;
  onClose: () => void;
  onAuthenticated: (teamName: string) => void;
}

export const TeamLoginModal: React.FC<TeamLoginModalProps> = ({
  open,
  onClose,
  onAuthenticated,
}) => {
  const [teamCode, setTeamCode] = useState('Aarav Mehta • IITD');
  const [passkey, setPasskey] = useState('••••••••');
  const [submitted, setSubmitted] = useState(false);
  const { playSound } = useSound();

  const handleClose = () => {
    playSound('modalClose');
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSound('loginConfirm');
    setSubmitted(true);
    setTimeout(() => {
      onAuthenticated(teamCode.trim() || 'Student Member');
      setSubmitted(false);
      onClose();
    }, 620);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#20243A]/28 p-4 backdrop-blur-sm"
          onClick={handleClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="team-login-title"
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[0_24px_60px_rgba(32,36,58,0.16)]"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close sign in modal"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-main)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-active)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6558E8]/15 to-[#25BFC5]/20 text-[var(--accent-primary)]">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <h2
                  id="team-login-title"
                  className="font-display text-lg font-bold text-[var(--text-primary)]"
                >
                  Sign In to InteractUp
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Connect your student chapter or team workspace
                </p>
              </div>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-[#25BFC5]/35 bg-[#25BFC5]/10 py-8 text-center"
              >
                <CheckCircle2 className="h-10 w-10 text-[#25BFC5]" />
                <p className="mt-3 font-display text-sm font-bold text-[var(--text-primary)]">
                  Welcome to the Collective
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Signed in as {teamCode || 'Student Member'}
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]">
                    Member Name or Chapter Handle
                  </label>
                  <input
                    type="text"
                    value={teamCode}
                    onChange={(e) => setTeamCode(e.target.value)}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-main)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent-primary)] focus:bg-white"
                    placeholder="e.g. Aarav Mehta • IITD"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]">
                    Chapter Passkey
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      value={passkey}
                      onChange={(e) => setPasskey(e.target.value)}
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-main)] px-3.5 py-2.5 pr-10 text-sm text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent-primary)] focus:bg-white"
                    />
                    <KeyRound className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
                  </div>
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => playSound('buttonClick')}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border-[1.4px] border-[#171815] bg-[#171815] px-4 py-2.5 font-display text-sm font-medium text-[#FAF8F4] transition-colors hover:bg-transparent hover:text-[#171815]"
                >
                  Continue to Community
                </motion.button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
