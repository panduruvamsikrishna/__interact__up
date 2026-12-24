import React, { Suspense, lazy } from 'react';

const InteractiveScene = lazy(() =>
  import('./three/InteractiveScene').then((m) => ({
    default: m.InteractiveScene,
  }))
);

const StreakArena2DFlame = lazy(() =>
  import('./StreakArena2DFlame').then((m) => ({
    default: m.StreakArena2DFlame,
  }))
);

interface ThreeSceneVisualProps {
  variant: string;
  className?: string;
}

export const ThreeSceneVisual: React.FC<ThreeSceneVisualProps> = ({
  variant,
  className = 'h-56 w-full',
}) => {
  return (
    <Suspense
      fallback={
        <div
          aria-hidden="true"
          className={`animate-pulse rounded-xl bg-[#FAF8F4]/60 ${className}`}
        />
      }
    >
      {variant === 'streak-arena' ? (
        <StreakArena2DFlame className={className} />
      ) : (
        <InteractiveScene variant={variant} className={className} />
      )}
    </Suspense>
  );
};
