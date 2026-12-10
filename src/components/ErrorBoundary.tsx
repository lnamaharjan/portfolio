import { Component, type ErrorInfo, type ReactNode } from 'react';
import { getUiStrings } from '../data/uiStrings';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      const lang = typeof document !== 'undefined' && document.documentElement.lang === 'ne' ? 'ne' : 'en';
      const t = getUiStrings(lang);

      return (
        <div className="mx-auto my-12 max-w-xl rounded-2xl border border-[#E2DDD2] bg-white p-8 text-center">
          <h2 className="font-serif text-2xl font-semibold text-[#13294B]">
            {t.errorBoundary.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#464B54]">
            {t.errorBoundary.body}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 min-h-[42px] cursor-pointer rounded-lg bg-[#1B3B6F] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#13294B]"
          >
            {t.errorBoundary.reload}
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
