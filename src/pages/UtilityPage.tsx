import { Link, useLocation } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Icon } from '../components/Icon';
import { StatusPill } from '../components/StatusPill';

export function UtilityPage() {
  const location = useLocation();
  const labels: Record<string, [string, string]> = {
    '/about': ['About PELAGOS', 'An independent learning resource with transparent scientific and professional boundaries.'],
    '/sources': ['Sources & methodology', 'The evidence layer is being prepared from authoritative source families and dated records.'],
    '/review-queue': ['Review queue', 'Open scientific, translation, accessibility and product questions remain visible here.'],
  };
  const [title, body] = labels[location.pathname] ?? ['This route is charted, not completed.', 'The route exists in the PELAGOS information architecture and will receive substantive content in a later phase.'];
  return <main className="utility-page page-shell"><Breadcrumbs items={[{ label: 'PELAGOS', href: '/' }, { label: title }]} /><div className="utility-panel"><div className="utility-orbit"><Icon name="orbit" size={34} /></div><span className="eyebrow">Phase 02 / shell state</span><h1>{title}</h1><p>{body}</p><StatusPill tone="amber">Content queued</StatusPill><div className="utility-actions"><Link className="button button-primary" to="/curriculum">Open curriculum <Icon name="arrow-up-right" size={15} /></Link><Link className="text-link" to="/design-system">View design system <Icon name="chevron-right" size={15} /></Link></div></div></main>;
}
