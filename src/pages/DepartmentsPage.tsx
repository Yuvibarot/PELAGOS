import { Link } from 'react-router-dom';
import { AcademicSidebar } from '../components/AcademicSidebar';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Icon } from '../components/Icon';
import { StatusPill } from '../components/StatusPill';
import { departments } from '../data/curriculum';

export function DepartmentsPage() {
  return <div className="catalogue-page"><AcademicSidebar /><div className="catalogue-main"><Breadcrumbs items={[{ label: 'PELAGOS', href: '/' }, { label: 'Departments' }]} /><header className="catalogue-header"><div><span className="eyebrow">Academic directory / 24 nodes</span><h1>Departments with a common tide.</h1><p>Start with the ocean core, then follow the systems outward into data, autonomy, research and the optional beyond.</p></div><div className="catalogue-header-index"><span>Manifest</span><strong>0.2</strong><small>blueprint</small></div></header><div className="directory-toolbar"><div className="directory-filter"><Icon name="layers" size={16} /><span>All academic departments</span></div><span className="directory-note">Inventory status is shown honestly. No department is represented as authored content yet.</span></div><div className="department-directory-grid">{departments.map((department, index) => <DepartmentCard department={department} index={index + 1} key={department.id} />)}</div></div></div>;
}

function DepartmentCard({ department, index }: { department: (typeof departments)[number]; index: number }) {
  const moduleCount = department.levels.flatMap((level) => level.modules).length;
  return <Link to={`/departments/${department.id}`} className="directory-card"><div className="directory-card-top"><span className="directory-number">{String(index).padStart(2, '0')}</span><StatusPill tone="amber">Blueprint</StatusPill></div><div className="directory-card-body"><span className="department-code">{department.id}</span><h2>{department.name}</h2><p>{moduleCount} blueprint modules · four learning levels · {department.focus === 'optional-beyond-ocean' ? 'optional track' : department.focus === 'technology-core' ? 'technology core' : 'ocean core'}</p></div><span className="directory-card-arrow"><Icon name="arrow-up-right" size={18} /></span></Link>;
}
