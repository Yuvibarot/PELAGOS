import { Link, useLocation } from 'react-router-dom';
import { AcademicSidebar } from '../components/AcademicSidebar';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DiagramCardDemo, EquationCardDemo, LessonNavigationDemo, TechnicalTableDemo } from '../components/DesignComponents';
import { Icon } from '../components/Icon';
import { StatusPill } from '../components/StatusPill';
import { curriculum } from '../data/curriculum';

const pageCopy: Record<string, { eyebrow: string; title: string; body: string; icon: 'map' | 'flask' | 'book' | 'chart' | 'orbit' }> = {
  '/curriculum': { eyebrow: 'Curriculum explorer', title: 'A field guide to the academic map.', body: 'The curriculum is a blueprint, not a claim of completed content. Use the department directory to see how the levels, modules and prerequisite spine fit together.', icon: 'map' },
  '/knowledge-map': { eyebrow: 'Prerequisite map', title: 'Follow the vectors between disciplines.', body: 'Mathematics, physics and electronics feed the ocean systems. Data science and research practice turn measurements into evidence.', icon: 'orbit' },
  '/labs': { eyebrow: 'Virtual laboratories', title: 'Models that explain, not screens that decorate.', body: 'The laboratory directory is planned for the next implementation batches. Each model will expose units, assumptions, limitations and a static fallback.', icon: 'flask' },
  '/library': { eyebrow: 'Research library', title: 'Read the evidence trail.', body: 'Reference records, review states and source dates will live here as the substantive content batches are authored.', icon: 'book' },
  '/formulas': { eyebrow: 'Formula library', title: 'Equations with their assumptions attached.', body: 'Formulas will be searchable by variable, discipline and model type. A formula without units and scope is not ready for the learner.', icon: 'chart' },
  '/sources': { eyebrow: 'Sources & methodology', title: 'A visible chain of trust.', body: 'PELAGOS separates source requirements, checked references and human scientific review. This shell does not invent citations or mark blueprint claims as reviewed.', icon: 'book' },
  '/review-queue': { eyebrow: 'Review queue', title: 'What still needs a careful eye.', body: 'Open scientific, translation, accessibility and product questions are tracked before content can advance from blueprint to published.', icon: 'orbit' },
};

export function AcademicPage() {
  const location = useLocation();
  const copy = pageCopy[location.pathname] ?? pageCopy['/curriculum'];
  return <div className="catalogue-page"><AcademicSidebar /><div className="catalogue-main"><Breadcrumbs items={[{ label: 'PELAGOS', href: '/' }, { label: copy.eyebrow }]} /><header className="academic-landing-header"><div className="academic-landing-icon"><Icon name={copy.icon} size={25} /></div><span className="eyebrow">{copy.eyebrow}</span><h1>{copy.title}</h1><p>{copy.body}</p><StatusPill tone="amber">Phase 02 / shell route</StatusPill></header>{location.pathname === '/curriculum' ? <CurriculumOverview /> : location.pathname === '/knowledge-map' ? <DependencyOverview /> : <PlannedAcademicContent />}</div></div>;
}

function CurriculumOverview() {
  return <section className="academic-overview-grid"><div className="overview-main"><div className="overview-card overview-card-large"><div className="section-heading-inline"><div><span className="eyebrow">Blueprint scale</span><h2>One manifest, many field notes.</h2></div><span className="overview-index">01</span></div><div className="manifest-metrics"><Metric value="24" label="departments" /><Metric value="96" label="learning levels" /><Metric value="264" label="blueprint modules" /><Metric value="00" label="authored lessons" /></div><Link className="button button-secondary" to="/departments">Browse all departments <Icon name="arrow-up-right" size={15} /></Link></div><div className="overview-card"><span className="eyebrow">Learning levels</span><div className="level-stack">{['L1 / Explorer', 'L2 / Practitioner', 'L3 / Specialist', 'L4 / Researcher'].map((item, index) => <div key={item}><span>0{index + 1}</span><strong>{item}</strong><small>{['Intuition and vocabulary', 'Theory and application', 'Systems and uncertainty', 'Literature and research'][index]}</small></div>)}</div></div></div><aside className="overview-side"><div className="overview-card overview-note-card"><Icon name="spark" size={22} /><h3>Blueprint, not filler.</h3><p>Module-level lesson records make the academic spine explicit without pretending that substantive content exists.</p><Link className="text-link" to="/about">Read the boundary <Icon name="chevron-right" size={14} /></Link></div><div className="overview-card overview-note-card"><span className="eyebrow">Next route</span><h3>Choose a department.</h3><p>The ocean core is the clearest starting point for the intended field path.</p><Link className="text-link" to="/departments">Open directory <Icon name="arrow-up-right" size={14} /></Link></div></aside></section>;
}

function DependencyOverview() {
  const edges = curriculum.departments.slice(0, 8).map((department, index) => ({ from: ['D16', 'D17', 'D18', 'D01', 'D03', 'D06', 'D07', 'D08'][index], to: department.id, name: department.name }));
  return <section className="dependency-overview"><div className="dependency-diagram"><div className="dependency-center"><Icon name="atom" size={24} /><span>Scientific<br />practice</span></div>{edges.map((edge, index) => <div className={`dependency-node dependency-node-${index + 1}`} key={`${edge.from}-${edge.to}`}><small>{edge.from}</small><span>{edge.name}</span></div>)}</div><div className="dependency-legend"><span className="eyebrow">Reading the map</span><h2>Skills move like currents.</h2><p>The graph is explanatory rather than a rigid timetable. Each edge says that one discipline supplies concepts, tools or context for another.</p><div className="dependency-links"><Link to="/departments/D16">Engineering Mathematics <Icon name="arrow-up-right" size={14} /></Link><Link to="/departments/D03">Hydrography & Ocean Mapping <Icon name="arrow-up-right" size={14} /></Link><Link to="/departments/D08">Marine Robotics <Icon name="arrow-up-right" size={14} /></Link></div></div></section>;
}

function PlannedAcademicContent() {
  return <section className="planned-content-panel"><div className="planned-content-grid"><div><span className="eyebrow">Shell complete / content queued</span><h2>The interface is ready for the evidence layer.</h2><p>Phase 02 establishes the visual language and navigational frame. Substantive scientific packages remain governed by the manifest, schema and review queue.</p></div><div className="planned-content-visual"><LessonNavigationDemo /><EquationCardDemo /><DiagramCardDemo /><TechnicalTableDemo /></div></div></section>;
}

function Metric({ value, label }: { value: string; label: string }) { return <div><strong>{value}</strong><span>{label}</span></div>; }
