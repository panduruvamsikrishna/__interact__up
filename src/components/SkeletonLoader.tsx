import React from 'react';

interface SkeletonLoaderProps {
  className?: string;
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  className = 'h-4 w-full',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`skeleton-shimmer rounded-xl border border-[var(--border-subtle)]/50 ${className}`}
    />
  );
};

export const PageSkeletonPreview: React.FC = () => {
  return (
    <div className="space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/55 p-5">
      <div className="flex items-center gap-3">
        <SkeletonLoader className="h-11 w-11 shrink-0 rounded-xl" />
        <div className="flex-1 space-y-2">
          <SkeletonLoader className="h-4 w-44" />
          <SkeletonLoader className="h-3 w-64" />
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <SkeletonLoader className="h-24 w-full rounded-xl" />
        <SkeletonLoader className="h-24 w-full rounded-xl" />
        <SkeletonLoader className="h-24 w-full rounded-xl" />
      </div>
    </div>
  );
};
