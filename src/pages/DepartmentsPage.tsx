import { useState } from 'react';
import { FieldArt } from '../components/FieldArt';
import { Link } from 'react-router-dom';
import { AcademicSidebar } from '../components/AcademicSidebar';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Icon } from '../components/Icon';
import { StatusPill } from '../components/StatusPill';
import { departments, lessonIndex } from '../data/curriculum';

export function DepartmentsPage() {
  const [query, setQuery] = useState('');
  const results = departments.filter((dept) => (dept.id + ' ' + dept.name).toLowerCase().includes(query.trim().toLowerCase()));
  return <div className="catalogue-page"><AcademicSidebar /><div className="catalogue-main"><Breadcrumbs items={[{ label: 'PELAGOS', href: '/' }, { label: 'Departments' }]} /><header className="catalogue-header"><div><span className="eyebrow">Academic directory / {departments.length} departments</span><h1>Explore the departments.</h1><p>Start with the ocean core, then follow the systems outward into data, autonomy, research and the optional beyond.</p></div><div className="catalogue-header-index"><span>Catalogue</span><strong>{lessonIndex.length}</strong><small>lessons</small></div></header><div className="directory-toolbar">
    <label className="directory-query"><Icon name="search" size={17} /><input type="search" aria-label="Find a department" value={query} placeholder="Find a department" onChange={(e) => setQuery(e.target.value)} /></label>
    <span role="status">{results.length} of {departments.length} departments</span>
  </div><div className="department-directory-grid">{results.map((department) => <DepartmentCard department={department} key={department.id} />)}</div></div></div>;
}

function DepartmentCard({ department }: { department: (typeof departments)[number] }) {
  const moduleCount = department.levels.flatMap((level) => level.modules).length;
  return <Link to={`/departments/${department.id}`} className="directory-card"><FieldArt id={department.id} /><div className="directory-card-top"><span className="directory-number">{department.id}</span><StatusPill tone="amber">Needs review</StatusPill></div><div className="directory-card-body"><h2>{department.name}</h2><p>{moduleCount} lessons · four learning levels · {department.focus === 'optional-beyond-ocean' ? 'optional track' : department.focus === 'technology-core' ? 'technology core' : 'ocean core'}</p></div><span className="directory-card-arrow"><Icon name="arrow-up-right" size={18} /></span></Link>;
}
