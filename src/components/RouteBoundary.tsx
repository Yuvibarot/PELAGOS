import { Component, useLayoutEffect, type ReactNode } from 'react';
import { Link, useLocation, useNavigationType } from 'react-router-dom';

class RouteError extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }

  render() {
    if (!this.state.failed) return this.props.children;
    return <main className="lesson-error-page" role="alert">
      <h1>This page could not load.</h1>
      <p>Some tools require the full lesson index. Reconnect and reload to retry, or open a downloaded lesson.</p>
      <button className="button button-secondary" onClick={() => window.location.reload()}>Reload</button>
      <Link className="button button-primary" to="/curriculum">Browse lessons</Link>
    </main>;
  }
}

export function RouteBoundary({ children }: { children: ReactNode }) {
  const location = useLocation();
  const action = useNavigationType();
  useLayoutEffect(() => {
    if (action !== 'POP' && !location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [location.pathname, location.hash, action]);
  return <RouteError key={location.pathname}>{children}</RouteError>;
}
