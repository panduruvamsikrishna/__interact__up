import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF8F4] px-6 text-center text-[#171815]">
          <h1 className="font-display text-2xl font-medium">
            Something went wrong
          </h1>
          <p className="mt-2 max-w-md text-sm text-[#77766F]">
            Please reload the page to restore your InteractUp session.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-full bg-[#171815] px-5 py-2.5 text-xs font-medium text-[#FAF8F4]"
          >
            Reload InteractUp
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
