import type { ReactNode } from 'react';
import { Icon, type IconName } from './Icon';

export function ScientificCard({ eyebrow, title, description, icon = 'wave', accent = 'cyan', children, className = '' }: { eyebrow?: string; title: string; description?: string; icon?: IconName; accent?: 'cyan' | 'teal' | 'amber'; children?: ReactNode; className?: string }) {
  return <article className={`scientific-card accent-${accent} ${className}`}><div className="scientific-card-top"><span className="card-icon"><Icon name={icon} size={18} /></span>{eyebrow ? <span className="card-eyebrow">{eyebrow}</span> : null}</div><h3>{title}</h3>{description ? <p>{description}</p> : null}{children}</article>;
}
