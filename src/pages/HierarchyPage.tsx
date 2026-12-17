import { useEffect, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AcademicSidebar } from '../components/AcademicSidebar';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { StatusPill } from '../components/StatusPill';
import { getLesson } from '../data/curriculum';
import { loadCurriculumManifest, type CurriculumChapter, type CurriculumModule, type Level } from '../data/curriculum';

export function HierarchyPage({ kind }: { kind: 'level' | 'module' | 'chapter' }) {
  const params = useParams();
  const requestedId = params[`${kind}Id`];
  const [record, setRecord] = useState<Level | CurriculumModule | CurriculumChapter>();
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    setLoading(true);
    void loadCurriculumManifest().then((manifest) => {
      let found: Level | CurriculumModule | CurriculumChapter | undefined;
      for (const department of manifest.departments) for (const level of department.levels) {
        if (kind === 'level' && level.id === requestedId) found = level;
        for (const module of level.modules) {
          if (kind === 'module' && module.id === requestedId) found = module;
          for (const chapter of module.chapters) if (kind === 'chapter' && chapter.id === requestedId) found = chapter;
        }
      }
      if (active) setRecord(found);
    }).catch(() => { if (active) setRecord(undefined); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [kind, requestedId]);
  if (loading) return <HierarchyFrame><div className="loading-panel"><span className="signal-dot" />Loading academic record…</div></HierarchyFrame>;
  if (!record) return <HierarchyFrame><div className="not-found-panel"><span className="eyebrow">No record</span><h1>This academic ID is not in the manifest.</h1><Link className="button button-primary" to="/departments">Return to departments</Link></div></HierarchyFrame>;
  return <HierarchyFrame>{kind === 'level' ? <LevelRecord record={record as Level} /> : kind === 'module' ? <ModuleRecord record={record as CurriculumModule} /> : <ChapterRecord record={record as CurriculumChapter} />}</HierarchyFrame>;
}

function LevelRecord({ record }: { record: Level }) {
  return <AcademicRecord title={record.name} eyebrow={`${record.id} · learning level`} description={`${record.difficulty} · ${record.modules.length} modules`}><div className="hierarchy-list">{record.modules.map((module) => <Link className="hierarchy-row" to={`/modules/${module.id}`} key={module.id}><span className="eyebrow">{module.id}</span><strong>{module.name}</strong><small>{module.chapters.length} chapter · {module.estimatedStudyHours} estimated hours</small></Link>)}</div></AcademicRecord>;
}

function ModuleRecord({ record }: { record: CurriculumModule }) {
  return <AcademicRecord title={record.name} eyebrow={`${record.id} · module blueprint`} description={`${record.difficulty} · ${record.estimatedStudyHours} estimated study hours`}><div className="hierarchy-list">{record.chapters.map((chapter) => <Link className="hierarchy-row" to={`/chapters/${chapter.id}`} key={chapter.id}><span className="eyebrow">{chapter.id}</span><strong>{chapter.title}</strong><small>{chapter.lessons.length} lesson blueprint</small></Link>)}</div></AcademicRecord>;
}

function ChapterRecord({ record }: { record: CurriculumChapter }) {
  return <AcademicRecord title={record.title} eyebrow={`${record.id} · chapter blueprint`} description="Blueprint inventory with authored content status"><div className="hierarchy-list">{record.lessons.map((lesson) => { const authored = getLesson(lesson.id); return authored ? <Link className="hierarchy-row hierarchy-row-authored" to={`/lessons/${lesson.id}`} key={lesson.id}><span className="eyebrow">{lesson.id}</span><strong>{authored.title.en}</strong><small><StatusPill tone="amber">Needs verification</StatusPill> · {authored.estimatedMinutes} min</small></Link> : <div className="hierarchy-row is-disabled" key={lesson.id}><span className="eyebrow">{lesson.id}</span><strong>{lesson.title}</strong><small><StatusPill>Blueprint only</StatusPill> · no authored package</small></div>; })}</div></AcademicRecord>;
}

function AcademicRecord({ title, eyebrow, description, children }: { title: string; eyebrow: string; description: string; children: ReactNode }) {
  return <div className="catalogue-main"><Breadcrumbs items={[{ label: 'PELAGOS', href: '/' }, { label: 'Curriculum', href: '/curriculum' }, { label: eyebrow.split(' · ')[0] }]} /><header className="department-hero"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div><StatusPill tone="amber">Manifest-backed</StatusPill></header>{children}</div>;
}

function HierarchyFrame({ children }: { children: ReactNode }) {
  return <div className="catalogue-page"><AcademicSidebar />{children}</div>;
}
