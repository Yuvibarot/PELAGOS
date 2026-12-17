import { FieldArt } from '../components/FieldArt';
import { lazy, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import graph from '../../curriculum/dependency-graph.json';
import { AcademicSidebar } from '../components/AcademicSidebar';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { departments, findDepartmentSummary, lessonIndex } from '../data/curriculum';
import { usePreferences } from '../app/PreferencesContext';
import { getLocalizedText } from '../content/localization';

const Collection = lazy(() => import('./Collection'));

const pages: Record<string, [string, string]> = {
  '/curriculum': ['Curriculum explorer', 'Choose a lesson by topic, department or level. Lessons are available for study while scientific review continues.'],
  '/labs': ['Virtual laboratories', 'Open a model in its lesson to see assumptions, units and examples. These activities are for education only.'],
  '/knowledge-map': ['Prerequisite map', 'Explore connections between fields. Each arrow leads from a supporting discipline to a subject that uses it.'],
  '/library': ['Research library', 'Search references by title, publisher or lesson. Check the scope in the lesson before citing a source.'],
  '/formulas': ['Formula library', 'Search equations by variable, unit or subject. Open the lesson for assumptions and a worked example.'],
};

export function AcademicPage() {
  const { pathname } = useLocation();
  const [title, description] = pages[pathname] ?? pages['/curriculum'];
  return <div className="catalogue-page"><AcademicSidebar /><main className="catalogue-main">
    <Breadcrumbs items={[{ label: 'PELAGOS', href: '/' }, { label: title }]} />
    <header className="academic-landing-header">
      <span className="eyebrow">Academic catalogue</span>
      <h1>{title}</h1><p>{description}</p>
      <div className="archive-nav">{Object.entries(pages).map(([path, [label]]) =>
        <Link key={path} aria-current={path === pathname ? 'page' : undefined} to={path}>{label}</Link>)}</div>
    </header>
    <Directory key={pathname} path={pathname} />
  </main></div>;
}

function Directory({ path }: { path: string }) {
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('');
  const [level, setLevel] = useState('');
  const [limit, setLimit] = useState(24);
  const { preferences } = usePreferences();
  const filter = query.trim().toLowerCase();
  const map = path === '/knowledge-map';
  const labs = path === '/labs';
  const lessons = lessonIndex.filter((item) => (!department || item.departmentId === department) && (!level || item.level === level));
  const entries = lessons.flatMap((lesson) => {
    const items = labs ? lesson.labs.map((lab) => ({ title: lab.title, hash: '#lab-' + lab.id }))
      : [{ title: lesson.title, hash: '' }];
    return items.map(({ title, hash }) => ({
      lesson, title, href: '/lessons/' + lesson.id + hash,
    }));
  }).filter(({ lesson, title }) => [lesson.id, lesson.title.en, lesson.title.hinglish, title.en, title.hinglish]
    .some((text) => text.toLowerCase().includes(filter)));
  const edges = graph.edges.filter(({ from, to }) => !department || from === department || to === department);
  return <section className="archive">
    <div className="archive-controls">
      {!map && <input aria-label="Search catalogue" placeholder="Filter by topic or ID" type="search" value={query}
        onChange={(e) => { setQuery(e.target.value); setLimit(24); }} />}
      <select aria-label="Department" value={department} onChange={(e) => { setDepartment(e.target.value); setLimit(24); }}>
        <option value="">All departments</option>{departments.map(({ id, name }) => <option key={id} value={id}>{id} · {name}</option>)}
      </select>
      {!map && <select aria-label="Learning level" value={level} onChange={(e) => { setLevel(e.target.value); setLimit(24); }}>
        <option value="">All levels</option>{Array.from(new Set(lessonIndex.map((item) => item.level))).map((label) => <option key={label}>{label}</option>)}
      </select>}
    </div>
    {map ? <>
      <p role="status">{edges.length} connections</p>
      {edges.map(({ from, to, reason }) => <article key={from + to}>
        <Link to={'/departments/' + from}>{findDepartmentSummary(from)?.name}</Link> → <Link to={'/departments/' + to}>{findDepartmentSummary(to)?.name}</Link>
        <p>{reason}</p>
      </article>)}
    </> : path === '/formulas' || path === '/library'
      ? <Collection formulas={path === '/formulas'} lessons={lessons} filter={filter} limit={limit} more={() => setLimit(limit + 24)} />
      : <>
        <p role="status">{entries.length} {labs ? 'lab activities' : 'lessons'}</p>
        {entries.slice(0, limit).map(({ title, lesson, href }) =>
          <Link className="archive-entry" key={href} to={href}>
            <FieldArt id={lesson.departmentId} /><small>{lesson.moduleId} · {lesson.level} · {lesson.estimatedMinutes} min lesson</small>
            <strong>{getLocalizedText(title, preferences.language)}</strong>
            {labs && <span>{lesson.title.en}</span>}
          </Link>)}
        {entries.length > limit && <button className="button button-secondary" onClick={() => setLimit(limit + 24)}>Show more</button>}
      </>}
  </section>;
}
