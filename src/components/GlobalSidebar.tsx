import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, User } from 'lucide-react';
import { NAV_DESTINATIONS, NAV_SECTIONS } from '../config/navigation';
import { useSound } from '../controllers/SoundController';
import { AudioControlPanel } from './AudioControlPanel';
import { BrandEmblem } from './BrandEmblem';
import { AnimatedActionIcon } from './icons/AnimatedActionIcon';
import { NavigationItem } from './NavigationItem';

interface GlobalSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  onOpenLogin: () => void;
  onOpenSearch?: () => void;
  teamName: string | null;
}

export const GlobalSidebar: React.FC<GlobalSidebarProps> = ({
  collapsed,
  onToggleCollapse,
  onOpenLogin,
  onOpenSearch,
  teamName,
}) => {
  const location = useLocation();
  const { playSound } = useSound();
  const [hoveredDockIdx, setHoveredDockIdx] = useState<number | null>(null);

  const getDockScale = (flatIdx: number) => {
    if (hoveredDockIdx === null) return 1;
    const dist = Math.abs(flatIdx - hoveredDockIdx);
    if (dist === 0) return collapsed ? 1.22 : 1.12;
    if (dist === 1) return collapsed ? 1.12 : 1.05;
    if (dist === 2) return collapsed ? 1.04 : 1;
    return 1;
  };

  const handleCollapseToggle = () => {
    playSound(collapsed ? 'sidebarOpen' : 'sidebarClose');
    onToggleCollapse();
  };

  return (
    <div className="relative z-30 hidden h-dvh shrink-0 py-3 pl-3 md:flex">
      <motion.aside
        initial={false}
        animate={{
          width: collapsed ? 76 : 272,
          borderRadius: collapsed ? 40 : 28,
        }}
        transition={{
          type: 'spring',
          stiffness: 310,
          damping: 30,
          mass: 0.9,
        }}
        aria-label="Global Navigation Sidebar"
        style={{
          background:
            'linear-gradient(180deg, rgba(255, 255, 255, 0.94) 0%, rgba(246, 245, 250, 0.90) 55%, rgba(242, 240, 247, 0.92) 100%)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          boxShadow:
            '0 14px 32px rgba(29, 29, 31, 0.08), 0 2px 8px rgba(29, 29, 31, 0.03), inset 0 1px 0 rgba(255, 255, 255, 0.92)',
        }}
        className="relative flex h-full flex-col overflow-hidden border border-white/85 ring-1 ring-[#1D1D1F]/[0.06] will-change-[width]"
      >
        {/* Subtle top specular glass sheen (inspired by Sidebar V11) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/70 via-[#ECEAF7]/25 to-transparent"
        />

        {/* Brand Header + Morphing Toggle */}
        <div
          className={`relative z-10 flex items-center border-b border-[#1D1D1F]/[0.06] py-4 ${
            collapsed ? 'flex-col gap-3 px-2.5' : 'justify-between px-4'
          }`}
        >
          <BrandEmblem collapsed={collapsed} size="md" />

          <motion.button
            type="button"
            onClick={handleCollapseToggle}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.9 }}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={`flex shrink-0 items-center justify-center border border-[#1D1D1F]/[0.08] bg-white/85 text-[#1D1D1F]/80 shadow-[0_2px_8px_rgba(29,29,31,0.06)] transition-colors hover:bg-white hover:text-[#1D1D1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E56CF]/35 ${
              collapsed ? 'h-9 w-9 rounded-full' : 'h-8 w-8 rounded-full'
            }`}
          >
            {collapsed ? (
              <AnimatedActionIcon kind="expand" size={15} />
            ) : (
              <AnimatedActionIcon kind="collapse" size={15} />
            )}
          </motion.button>
        </div>

        {/* Frosted Search Pill (Sidebar V11 touch) */}
        <AnimatePresence initial={false}>
          {onOpenSearch && (
            <div className={`relative z-10 ${collapsed ? 'px-2.5 pt-3' : 'px-3.5 pt-3'}`}>
              <motion.button
                type="button"
                onClick={onOpenSearch}
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                aria-label="Search spaces"
                title="Search (Ctrl+K)"
                className={`flex w-full items-center border border-[#1D1D1F]/[0.07] bg-white/60 text-[#6E6E73] shadow-[inset_0_1px_1px_rgba(255,255,255,0.75)] transition-colors hover:border-[#1D1D1F]/[0.14] hover:bg-white/90 hover:text-[#1D1D1F] ${
                  collapsed
                    ? 'mx-auto h-10 w-10 justify-center rounded-full'
                    : 'h-9 justify-between rounded-full px-3.5 text-xs font-medium'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Search className="h-3.5 w-3.5 shrink-0" />
                  {!collapsed && <span>Search spaces...</span>}
                </span>
                {!collapsed && (
                  <span className="rounded-md border border-[#1D1D1F]/[0.08] bg-white/80 px-1.5 py-0.5 font-mono-tech text-[9px] font-semibold text-[#6E6E73]">
                    ⌘K
                  </span>
                )}
              </motion.button>
            </div>
          )}
        </AnimatePresence>

        {/* Scrollable Navigation Items */}
        <nav
          onMouseLeave={() => setHoveredDockIdx(null)}
          className="relative z-10 flex-1 space-y-4 overflow-y-auto overflow-x-visible px-2.5 py-3.5"
        >
          {NAV_SECTIONS.map((section) => {
            const items = NAV_DESTINATIONS.filter(
              (dest) => dest.section === section.key
            );
            return (
              <div key={section.key} className="space-y-1">
                {!collapsed ? (
                  <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6E6E73]/80">
                    {section.title}
                  </p>
                ) : (
                  <div
                    aria-hidden="true"
                    className="mx-auto my-2 h-px w-6 bg-[#1D1D1F]/[0.08]"
                  />
                )}

                <div className="space-y-1">
                  {items.map((item) => {
                    const flatIdx = NAV_DESTINATIONS.findIndex(
                      (d) => d.id === item.id
                    );
                    const isActive =
                      item.path === '/'
                        ? location.pathname === '/'
                        : location.pathname.startsWith(item.path);

                    return (
                      <NavigationItem
                        key={item.id}
                        item={item}
                        collapsed={collapsed}
                        isActive={isActive}
                        dockScale={getDockScale(flatIdx)}
                        onDockHover={() => setHoveredDockIdx(flatIdx)}
                        onDockLeave={() => setHoveredDockIdx(null)}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Floating Footer Controls */}
        <div
          className={`relative z-10 border-t border-[#1D1D1F]/[0.06] bg-white/75 p-3 ${
            collapsed ? 'flex flex-col items-center gap-2' : 'space-y-2.5'
          }`}
        >
          {collapsed ? (
            <>
              <AudioControlPanel compact />
              <motion.button
                type="button"
                onClick={() => {
                  playSound('modalOpen');
                  onOpenLogin();
                }}
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.92 }}
                aria-label="Member Sign In"
                title="Member Sign In"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1D1D1F]/[0.09] bg-white/90 text-[#1D1D1F] shadow-[0_3px_10px_rgba(29,29,31,0.08)] transition-colors hover:bg-[#1D1D1F] hover:text-white"
              >
                <AnimatedActionIcon kind="login" size={16} />
              </motion.button>
            </>
          ) : (
            <>
              <AudioControlPanel />

              <div className="flex items-center gap-2 pt-0.5">
                <div className="flex min-w-0 flex-1 items-center gap-2.5 rounded-full border border-[#1D1D1F]/[0.07] bg-white/80 px-2.5 py-1.5 shadow-[0_2px_8px_rgba(29,29,31,0.04)]">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#ECEAF7] to-[#E3ECE0] text-[#1D1D1F]">
                    <User className="h-3.5 w-3.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[#1D1D1F]">
                      {teamName ?? 'Student Guest'}
                    </p>
                    <p className="truncate text-[10px] text-[#6E6E73]">
                      {teamName ? 'Chapter Member' : 'Explore Mode'}
                    </p>
                  </div>
                </div>

                <motion.button
                  type="button"
                  onClick={() => {
                    playSound('modalOpen');
                    onOpenLogin();
                  }}
                  whileHover={{ y: -1, scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Team Login"
                  title="Team Login"
                  className="flex h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#1D1D1F] px-3.5 text-xs font-medium text-white shadow-[0_4px_12px_rgba(29,29,31,0.16)] transition-colors duration-200 hover:bg-[#333336]"
                >
                  <AnimatedActionIcon kind="login" size={14} />
                  <span>Sign In</span>
                </motion.button>
              </div>
            </>
          )}
        </div>
      </motion.aside>
    </div>
  );
};
