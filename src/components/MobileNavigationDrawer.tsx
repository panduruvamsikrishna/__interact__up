import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LogIn, Menu, User, X } from 'lucide-react';
import { NAV_DESTINATIONS, NAV_SECTIONS } from '../config/navigation';
import { useSound } from '../controllers/SoundController';
import { AudioControlPanel } from './AudioControlPanel';
import { BrandEmblem } from './BrandEmblem';
import { NavigationItem } from './NavigationItem';

interface MobileNavigationDrawerProps {
  onOpenLogin: () => void;
  teamName: string | null;
}

export const MobileNavigationDrawer: React.FC<MobileNavigationDrawerProps> = ({
  onOpenLogin,
  teamName,
}) => {
  const [open, setOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const location = useLocation();
  const { playSound } = useSound();

  // Hide mobile header on scroll down, immediately reveal on scroll up
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - lastY;
        if (currentY <= 72) {
          setHeaderVisible(true);
        } else if (delta > 8) {
          setHeaderVisible(false);
        } else if (delta < -6) {
          setHeaderVisible(true);
        }
        lastY = currentY;
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setHeaderVisible(true);
  }, [location.pathname]);

  const currentDest =
    NAV_DESTINATIONS.find((d) =>
      d.path === '/'
        ? location.pathname === '/'
        : location.pathname.startsWith(d.path)
    ) ?? NAV_DESTINATIONS[0];

  const openDrawer = () => {
    playSound('sidebarOpen');
    setOpen(true);
  };

  const closeDrawer = () => {
    playSound('sidebarClose');
    setOpen(false);
  };

  return (
    <div className="md:hidden">
      {/* Spacer so content starts below fixed header */}
      <div aria-hidden="true" className="h-[65px]" />

      {/* Top Mobile Header — hides on scroll down, reveals on scroll up */}
      <header
        style={{
          transform: headerVisible || open ? 'translate3d(0, 0, 0)' : 'translate3d(0, -100%, 0)',
          transition: 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="glass-panel fixed inset-x-0 top-0 z-40 flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3 will-change-transform"
      >
        <BrandEmblem size="sm" showWordmark />

        <div className="flex items-center gap-2">
          <span className="hidden xs:inline-block rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-primary)]">
            {currentDest.label}
          </span>

          <AudioControlPanel compact />

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={openDrawer}
            aria-label="Open navigation menu"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-lg border-[1.4px] border-[#171815] bg-[#171815] text-[#FAF8F4]"
          >
            <Menu className="h-5 w-5" />
          </motion.button>
        </div>
      </header>

      {/* Slide-in Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closeDrawer}
              className="fixed inset-0 z-40 bg-[#20243A]/25 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile Navigation Drawer"
              className="fixed inset-y-0 left-0 z-50 flex w-[84vw] max-w-[320px] flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-4">
                <BrandEmblem size="sm" />
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={closeDrawer}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-main)] text-[var(--text-secondary)]"
                >
                  <X className="h-5 w-5" />
                </motion.button>
              </div>

              <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
                {NAV_SECTIONS.map((section) => {
                  const items = NAV_DESTINATIONS.filter(
                    (d) => d.section === section.key
                  );
                  return (
                    <div key={section.key} className="space-y-1">
                      <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]/80">
                        {section.title}
                      </p>
                      {items.map((item) => {
                        const isActive =
                          item.path === '/'
                            ? location.pathname === '/'
                            : location.pathname.startsWith(item.path);
                        return (
                          <NavigationItem
                            key={item.id}
                            item={item}
                            collapsed={false}
                            isActive={isActive}
                            onSelect={() => setOpen(false)}
                          />
                        );
                      })}
                    </div>
                  );
                })}
              </nav>

              <div className="space-y-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-main)]/65 p-4">
                <AudioControlPanel />
                <div className="flex items-center gap-2 pt-1">
                  <div className="flex min-w-0 flex-1 items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2">
                    <User className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                    <span className="truncate text-xs font-semibold text-[var(--text-primary)]">
                      {teamName ?? 'Student Guest'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      playSound('modalOpen');
                      onOpenLogin();
                    }}
                    className="flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#8968E8] px-3.5 text-xs font-semibold text-white shadow-sm hover:bg-[#47385F]"
                  >
                    <LogIn className="h-3.5 w-3.5" />
                    <span>Sign In</span>
                  </button>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
