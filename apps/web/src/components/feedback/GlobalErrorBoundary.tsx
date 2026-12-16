import { Component, type ErrorInfo, type ReactNode } from 'react';
import { ErrorState } from '@/components/feedback/ErrorState';

export class GlobalErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  override state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  override componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) console.error('GlobeTales application error', error, info);
  }

  override render() {
    if (this.state.hasError) {
      return (
        <main className="grid min-h-screen place-items-center px-4">
          <div className="w-full max-w-lg">
            <ErrorState
              title="The page could not be displayed"
              onRetry={() => window.location.reload()}
            />
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}
