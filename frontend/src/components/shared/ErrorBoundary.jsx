import { Component } from 'react';
import { AlertTriangle } from 'lucide-react';

/**
 * Catches runtime errors thrown while rendering its children so a single
 * broken component shows a friendly message instead of blanking the whole app.
 *
 * Usage:
 *   <ErrorBoundary fullPage>...</ErrorBoundary>   — top-level, covers the screen
 *   <ErrorBoundary resetKey={pathname}>...</ErrorBoundary> — page-level; clears
 *     itself when resetKey changes (e.g. navigating to another page)
 *
 * Note: error boundaries only catch render/lifecycle errors, not errors in
 * event handlers or async code (API failures are handled by React Query).
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    // Keep the details in the console so they can be screenshotted for debugging.
    console.error('[ErrorBoundary]', error, info?.componentStack);
  }

  componentDidUpdate(prevProps) {
    if (this.state.error && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ error: null });
    }
  }

  handleRetry = () => {
    this.setState({ error: null });
  };

  handleReload = () => {
    window.location.reload();
  };

  render() {
    const { error } = this.state;
    const { children, fullPage = false } = this.props;

    if (!error) return children;

    const content = (
      <div className="flex flex-col items-center px-6 py-16 text-center">
        <AlertTriangle className="size-12 text-accent-700" />
        <h2 className="mt-4 text-base font-semibold text-slate-700">Something went wrong</h2>
        <p className="mt-1 max-w-md text-sm text-slate-500">
          This page ran into an unexpected problem. Try again, or reload the app. If it keeps
          happening, contact your church administrator.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {!fullPage && (
            <button
              type="button"
              onClick={this.handleRetry}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Try Again
            </button>
          )}
          <button
            type="button"
            onClick={this.handleReload}
            className="rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
          >
            Reload App
          </button>
        </div>
      </div>
    );

    if (fullPage) {
      return (
        <main className="flex min-h-screen items-center justify-center bg-slate-100">{content}</main>
      );
    }

    return <div className="rounded-2xl bg-white ring-1 ring-slate-200">{content}</div>;
  }
}
