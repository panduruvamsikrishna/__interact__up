import React from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { useSound } from '../controllers/SoundController';

interface AudioControlPanelProps {
  compact?: boolean;
}

export const AudioControlPanel: React.FC<AudioControlPanelProps> = ({
  compact = false,
}) => {
  const { soundEnabled, volume, isPlaying, toggleSound, setVolume, playSound } =
    useSound();

  if (compact) {
    return (
      <motion.button
        type="button"
        onClick={toggleSound}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.92 }}
        aria-label={soundEnabled ? 'Mute UI sounds' : 'Enable UI sounds'}
        title={soundEnabled ? 'Audio: ON' : 'Audio: OFF'}
        className={`relative flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
          soundEnabled
            ? 'border-[var(--border-active)] bg-[var(--bg-secondary)] text-[var(--accent-primary)]'
            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
        }`}
      >
        {soundEnabled ? (
          <Volume2 className="h-4 w-4" />
        ) : (
          <VolumeX className="h-4 w-4" />
        )}
        {soundEnabled && isPlaying && (
          <motion.span
            initial={{ scale: 0.8, opacity: 0.7 }}
            animate={{ scale: 1.45, opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="pointer-events-none absolute inset-0 rounded-xl border border-[var(--accent-secondary)]"
          />
        )}
      </motion.button>
    );
  }

  return (
    <div className="rounded-2xl border border-[#EAE4F2] bg-white/95 p-2.5 transition-colors hover:border-[#8968E8]/40">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={toggleSound}
          aria-label={soundEnabled ? 'Disable UI audio' : 'Enable UI audio'}
          className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
        >
          <span
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl transition-colors ${
              soundEnabled
                ? 'bg-[#F1ECFF] text-[#8968E8]'
                : 'bg-[#F8F6FF] text-[#716B80]'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                Immersive Audio
              </p>
              {/* Animated Sound-Wave Visualizer */}
              <div className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                {[0.5, 1, 0.7, 0.85].map((h, i) => (
                  <motion.span
                    key={i}
                    animate={
                      soundEnabled && isPlaying
                        ? { height: ['3px', `${Math.round(h * 12)}px`, '3px'] }
                        : { height: soundEnabled ? '4px' : '2px' }
                    }
                    transition={{
                      duration: 0.28,
                      repeat: soundEnabled && isPlaying ? Infinity : 0,
                      delay: i * 0.05,
                    }}
                    className={`w-[2px] rounded-full ${
                      soundEnabled
                        ? 'bg-[#8968E8]'
                        : 'bg-[#716B80]/35'
                    }`}
                  />
                ))}
              </div>
            </div>
            <p className="truncate text-[10px] text-[var(--text-secondary)]">
              {soundEnabled
                ? `Volume ${Math.round(volume * 100)}%`
                : 'Off by default'}
            </p>
          </div>
        </button>

        {/* Animated ON/OFF Pill */}
        <button
          type="button"
          role="switch"
          aria-checked={soundEnabled}
          aria-label="Toggle sound effects"
          onClick={toggleSound}
          className={`relative h-5 w-9 shrink-0 rounded-full border transition-colors duration-250 ${
            soundEnabled
              ? 'border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/15'
              : 'border-[var(--border-subtle)] bg-[var(--bg-main)]'
          }`}
        >
          <motion.span
            layout
            transition={{ type: 'spring', stiffness: 520, damping: 32 }}
            className={`absolute top-0.5 h-3.5 w-3.5 rounded-full ${
              soundEnabled
                ? 'left-[18px] bg-[var(--accent-primary)]'
                : 'left-0.5 bg-[var(--text-secondary)]/50'
            }`}
          />
        </button>
      </div>

      {/* Master Volume Slider */}
      {soundEnabled && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
          className="mt-2.5 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-2"
        >
          <span className="text-[10px] font-medium text-[var(--text-secondary)]">
            Vol
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(volume * 100)}
            onChange={(e) => setVolume(Number(e.target.value) / 100)}
            onMouseUp={() => playSound('dropdown')}
            onTouchEnd={() => playSound('dropdown')}
            aria-label="Master audio volume"
            className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-[#EAE2FF] accent-[#8968E8]"
          />
          <span className="w-7 text-right font-mono-tech text-[10px] text-[var(--text-secondary)]">
            {Math.round(volume * 100)}%
          </span>
        </motion.div>
      )}
    </div>
  );
};
