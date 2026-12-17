import { Link, useLocation } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Icon } from '../components/Icon';
import { StatusPill } from '../components/StatusPill';

export function UtilityPage() {
  const location = useLocation();
  const labels: Record<string, [string, string]> = {
    '/about': ['About PELAGOS', 'An independent learning resource with transparent scientific and professional boundaries.'],
    '/sources': ['Sources & methodology', 'Each citation lists its authority, scope and review status. A candidate source still needs checking against the individual claims it supports.'],
    '/review-queue': ['Review queue', 'Open work includes independent scientific review, English and Hinglish parity, model validation and assistive technology testing. Check the review notes at the end of each lesson.'],
  };
  const [title, body] = labels[location.pathname] ?? ['Page not found', 'Use the curriculum or search to find a lesson by name or ID.'];
  return <main className="utility-page page-shell"><Breadcrumbs items={[{ label: 'PELAGOS', href: '/' }, { label: title }]} /><div className="utility-panel"><div className="utility-orbit"><Icon name="orbit" size={34} /></div><span className="eyebrow">Institute of Ocean, Earth & Beyond</span><h1>{title}</h1><p>{body}</p><StatusPill tone="amber">Educational use only</StatusPill><div className="utility-actions"><Link className="button button-primary" to="/curriculum">Open curriculum <Icon name="arrow-up-right" size={15} /></Link><Link className="text-link" to="/library">Explore references <Icon name="chevron-right" size={15} /></Link></div></div></main>;
}
