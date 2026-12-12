import type { ReactNode } from 'react';

export function StatusPill({ children, tone = 'muted' }: { children: ReactNode; tone?: 'muted' | 'cyan' | 'amber' | 'teal' }) {
  return <span className={`status-pill status-${tone}`}>{children}</span>;
}
