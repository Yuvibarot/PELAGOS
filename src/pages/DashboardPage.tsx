import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AcademicSidebar } from '../components/AcademicSidebar';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { getLesson, lessonRegistry } from '../content/registry';
import { getLearnerSnapshot, type LearnerSnapshot } from '../data/learnerDb';

function formatStudyTime(seconds: number) {
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} min`;
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}

export function DashboardPage() {
  const [snapshot, setSnapshot] = useState<LearnerSnapshot>();
  const [error, setError] = useState<string>();
  useEffect(() => { void getLearnerSnapshot().then(setSnapshot).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : 'Local learner data is unavailable.')); }, []);
  const completedIds = useMemo(() => new Set(snapshot?.progress.filter((item) => item.completed).map((item) => item.lessonId)), [snapshot]);
  const continueLessons = useMemo(() => (snapshot?.progress ?? []).filter((item) => item.progressPercent > 0 && !item.completed).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).map((item) => getLesson(item.lessonId)).filter((item): item is NonNullable<typeof item> => Boolean(item)).slice(0, 4), [snapshot]);
  const recommendations = useMemo(() => Array.from(lessonRegistry.values()).filter((lesson) => !completedIds.has(lesson.id) && lesson.prerequisites.every((prerequisite) => prerequisite.kind !== 'lesson' || completedIds.has(prerequisite.id))).slice(0, 4), [completedIds]);
  if (error) return <DashboardFrame><div className="data-error-panel"><span className="eyebrow">Local data unavailable</span><h1>Your learner data is protected.</h1><p>{error} This browser may have disabled IndexedDB; no fabricated progress is shown.</p></div></DashboardFrame>;
  if (!snapshot) return <DashboardFrame><div className="loading-panel"><span className="signal-dot" />Reading local learner data…</div></DashboardFrame>;
  const completedCount = snapshot.progress.filter((item) => item.completed).length;
  const trackedCount = snapshot.progress.filter((item) => item.progressPercent > 0).length;
  const studySeconds = snapshot.studySessions.reduce((total, session) => total + session.durationSeconds, 0);
  return <DashboardFrame><Breadcrumbs items={[{ label: 'PELAGOS', href: '/' }, { label: 'Dashboard' }]} /><header className="dashboard-header"><div><span className="eyebrow">Personal field notebook</span><h1>Your learning signal.</h1><p>Local activity only. The dashboard stays quiet until your own study creates evidence.</p></div><div className="dashboard-actions"><Link className="button button-primary" to="/departments">Explore curriculum</Link><Link className="button button-secondary" to="/planner">Plan a session</Link></div></header><section className="dashboard-metrics" aria-label="Your actual activity"><Metric label="Completed lessons" value={String(completedCount)} /><Metric label="Lessons opened" value={String(trackedCount)} /><Metric label="Study time recorded" value={formatStudyTime(studySeconds)} /><Metric label="Quiz checks" value={String(snapshot.quizResults.length)} /></section><div className="dashboard-grid"><section className="dashboard-section continue-section"><SectionHeading eyebrow="Continue learning" title="Return to a live thread." />{continueLessons.length ? <div className="dashboard-list">{continueLessons.map((lesson) => <Link className="dashboard-row" to={`/lessons/${lesson.id}`} key={lesson.id}><span className="eyebrow">{lesson.id}</span><strong>{lesson.title.en}</strong><span>{snapshot.progress.find((item) => item.lessonId === lesson.id)?.progressPercent ?? 0}% read ↗</span></Link>)}</div> : <EmptyActivity title="No lesson is in progress." body="Open a reference lesson and your reading position will appear here." action="Open reference lessons" href="/departments" />}</section><section className="dashboard-section recommendation-section"><SectionHeading eyebrow="Prerequisite-aware" title="Next signals." />{recommendations.length ? <div className="dashboard-list">{recommendations.map((lesson) => <Link className="dashboard-row" to={`/lessons/${lesson.id}`} key={lesson.id}><span className="eyebrow">Recommended</span><strong>{lesson.title.en}</strong><span>{lesson.estimatedMinutes} min · {lesson.difficulty} ↗</span></Link>)}</div> : <EmptyActivity title="No recommendation is ready." body="Complete a prerequisite or add more authored lessons to open the next path." action="View curriculum" href="/curriculum" />}</section><section className="dashboard-section goals-section"><SectionHeading eyebrow="Learning goals" title="Your declared direction." /><GoalsList snapshot={snapshot} /></section><section className="dashboard-section offline-section"><SectionHeading eyebrow="Offline readiness" title="Carry a department with you." /><p>Explicit downloads stay local and show their measured package estimate. Nothing is downloaded silently.</p><Link className="text-link" to="/offline">Manage offline packages ↗</Link></section></div></DashboardFrame>;
}

function GoalsList({ snapshot }: { snapshot: LearnerSnapshot }) {
  if (snapshot.goals.length === 0) return <EmptyActivity title="No goal declared." body="A goal is optional and remains private to this browser." action="Open study planner" href="/planner" />;
  const completed = new Set(snapshot.progress.filter((item) => item.completed).map((item) => item.lessonId));
  return <div className="dashboard-list">{snapshot.goals.map((goal) => { const done = goal.targetLessonIds.filter((id) => completed.has(id)).length; return <Link className="dashboard-row" to="/planner" key={goal.id}><span className="eyebrow">{goal.targetDate ? `Target ${goal.targetDate}` : 'Open goal'}</span><strong>{goal.title}</strong><span>{done}/{goal.targetLessonIds.length} lessons complete ↗</span></Link>; })}</div>;
}

function Metric({ label, value }: { label: string; value: string }) { return <div className="dashboard-metric"><span>{label}</span><strong>{value}</strong></div>; }
function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) { return <div className="dashboard-section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>; }
function EmptyActivity({ title, body, action, href }: { title: string; body: string; action: string; href: string }) { return <div className="dashboard-empty"><span className="signal-dot" /><strong>{title}</strong><p>{body}</p><Link className="text-link" to={href}>{action} ↗</Link></div>; }
function DashboardFrame({ children }: { children: ReactNode }) { return <div className="catalogue-page dashboard-page"><AcademicSidebar /><div className="catalogue-main">{children}</div></div>; }
