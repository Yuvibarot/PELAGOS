import { FieldArt } from '../components/FieldArt';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AcademicSidebar } from '../components/AcademicSidebar';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Icon } from '../components/Icon';
import { StatusPill } from '../components/StatusPill';
import { loadDepartment, levelLabels, type Department } from '../data/curriculum';
import { getLessonsForDepartment } from '../data/curriculum';

export function DepartmentPage() {
  const { departmentId } = useParams();
  const [department, setDepartment] = useState<Department>();
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    setLoading(true);
    void loadDepartment(departmentId).then((loaded) => { if (active) setDepartment(loaded); }).catch(() => { if (active) setDepartment(undefined); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [departmentId]);
  if (loading) return <div className="catalogue-page"><AcademicSidebar /><div className="catalogue-main"><div className="loading-panel"><span className="signal-dot" /><span>Loading department record…</span></div></div></div>;
  if (!department) return <NotFoundPanel />;
  const modules = department.levels.flatMap((level) => level.modules);
  const authoredLessons = getLessonsForDepartment(department.id);
  const authored = authoredLessons.length > 0;
  return <div className="catalogue-page"><AcademicSidebar /><div className="catalogue-main"><Breadcrumbs items={[{ label: 'PELAGOS', href: '/' }, { label: 'Departments', href: '/departments' }, { label: department.id }]} /><header className="department-hero"><FieldArt id={department.id} /><div><span className="eyebrow">{department.id} / {authored ? 'authored batch' : 'department blueprint'}</span><h1>{department.name}</h1><p>{department.sourceRequirements.map((source) => source.requirement).join(' · ')}</p></div><StatusPill tone={authored ? 'amber' : 'muted'}>{authored ? 'Needs review' : 'Blueprint only'}</StatusPill></header><div className="department-stat-row"><Stat label="Learning levels" value={String(department.levels.length).padStart(2, '0')} /><Stat label="Modules" value={String(modules.length).padStart(2, '0')} /><Stat label="Authored lessons" value={String(authoredLessons.length).padStart(2, '0')} /><Stat label="Review state" value={authored ? 'Open' : 'Queued'} /></div><section className="level-rail-section"><div className="section-heading-inline"><div><span className="eyebrow">Academic progression</span><h2>Four ways in.</h2></div><Link className="text-link" to="/knowledge-map">View prerequisite graph <Icon name="arrow-up-right" size={15} /></Link></div><div className="level-rail">{levelLabels.map((level, index) => <div className="level-rail-item" key={level.id}><span className="level-index">0{index + 1}</span><span className="level-rail-copy"><strong>{level.id} / {level.label}</strong><small>{level.description}</small></span><span className="level-rail-line" /></div>)}</div></section><section className="module-table-section"><div className="section-heading-inline"><div><span className="eyebrow">Module inventory</span><h2>Choose a lesson.</h2></div><span className="section-note">{authored ? 'Open each lesson for source and review boundaries.' : 'No lesson content is claimed here.'}</span></div><div className="module-table">{department.levels.map((level) => <ModuleLevel level={level} key={level.id} authoredLessons={authoredLessons} />)}</div></section></div></div>;
}

function ModuleLevel({ level, authoredLessons }: { level: Department['levels'][number]; authoredLessons: Array<{ id: string; status: string; estimatedMinutes: number }> }) {
  return <section className="module-level"><div className="module-level-heading"><span>{level.id}</span><div><strong>{level.name}</strong><small>{level.difficulty} · {level.modules.reduce((total, module) => total + module.estimatedStudyHours, 0)} estimated hours</small></div></div><div className="module-level-rows">{level.modules.map((module) => { const lesson = module.chapters[0].lessons[0]; const authoredLesson = authoredLessons.find((item) => item.id === lesson.id); return <Link className="module-row" to={authoredLesson ? `/lessons/${authoredLesson.id}` : `/modules/${module.id}`} key={module.id}><span className="module-id">{module.id}</span><span className="module-name"><strong>{module.name}</strong><small>{lesson.id} · {authoredLesson ? `${authoredLesson.estimatedMinutes} min authored` : `${lesson.estimatedMinutes} min blueprint`}</small></span><span className="module-prereq">{module.prerequisites.length ? `${module.prerequisites.length} prerequisites` : 'Entry point'}</span><StatusPill tone={authoredLesson ? 'amber' : 'muted'}>{authoredLesson ? authoredLesson.status.replaceAll('-', ' ') : 'Blueprint'}</StatusPill></Link>; })}</div></section>;
}

function Stat({ label, value }: { label: string; value: string }) { return <div className="department-stat"><span>{label}</span><strong>{value}</strong></div>; }
function NotFoundPanel() { return <div className="catalogue-page"><AcademicSidebar /><div className="catalogue-main"><Breadcrumbs items={[{ label: 'PELAGOS', href: '/' }, { label: 'Not found' }]} /><div className="not-found-panel"><Icon name="compass" size={28} /><span className="eyebrow">No record</span><h1>Unable to find this department.</h1><Link className="button button-primary" to="/departments">Return to directory</Link></div></div></div>; }
