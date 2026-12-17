import { FieldArt } from '../components/FieldArt';
import { departments, getLessonsForDepartment } from '../data/curriculum';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AcademicSidebar } from '../components/AcademicSidebar';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { getLesson, lessonRegistry } from '../data/curriculum';
import { getLearnerSnapshot, type LearnerSnapshot } from '../data/learnerDb';
import { getLearningIntelligence } from '../data/intelligence';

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
  const recommendations = useMemo(() => Array.from(lessonRegistry.values()).filter((lesson) => !completedIds.has(lesson.id) && lesson.requires.every((id) => completedIds.has(id))).slice(0, 4), [completedIds]);
  const intelligence = useMemo(() => snapshot ? getLearningIntelligence(snapshot) : undefined, [snapshot]);
  if (error) return <DashboardFrame><div className="data-error-panel"><span className="eyebrow">Local data unavailable</span><h1>Your learner data is protected.</h1><p>{error} This browser may have disabled IndexedDB; no fabricated progress is shown.</p></div></DashboardFrame>;
  if (!snapshot) return <DashboardFrame><div className="loading-panel"><span className="signal-dot" />Reading local learner data…</div></DashboardFrame>;
  const completedCount = snapshot.progress.filter((item) => item.completed).length;
  const trackedCount = snapshot.progress.filter((item) => item.progressPercent > 0).length;
  const studySeconds = snapshot.studySessions.reduce((total, session) => total + session.durationSeconds, 0);
  return <DashboardFrame><Breadcrumbs items={[{ label: 'PELAGOS', href: '/' }, { label: 'Dashboard' }]} /><header className="dashboard-header study-mast"><FieldArt id="D11" /><div><span className="eyebrow">Personal field notebook</span><h1>Your learning signal.</h1><p>Your progress, review schedule and notes stay on this device.</p></div><div className="dashboard-actions"><Link className="button button-primary" to="/exams">Open assessments</Link><Link className="button button-secondary" to="/planner">Plan a session</Link></div></header><section className="dashboard-metrics" aria-label="Your actual activity"><Metric label="Completed lessons" value={String(completedCount)} /><Metric label="Lessons tracked" value={String(trackedCount)} /><Metric label="Study time" value={formatStudyTime(studySeconds)} /><Metric label="Quiz checks" value={String(snapshot.quizResults.length)} /><Metric label="Exam attempts" value={String(snapshot.examAttempts.length)} /></section><CourseProgress completed={completedIds} /><div className="dashboard-grid"><section className="dashboard-section continue-section"><SectionHeading eyebrow="Continue learning" title="Pick up where you left off." />{continueLessons.length ? <div className="dashboard-list">{continueLessons.map((lesson) => <Link className="dashboard-row" to={`/lessons/${lesson.id}`} key={lesson.id}><FieldArt id={lesson.departmentId} /><strong>{lesson.title.en}</strong><span>{snapshot.progress.find((item) => item.lessonId === lesson.id)?.progressPercent ?? 0}% read ↗</span></Link>)}</div> : <EmptyActivity title="No lesson is in progress." body="Start a lesson to see your reading progress here." action="Choose a lesson" href="/departments" />}</section><section className="dashboard-section recommendation-section"><SectionHeading eyebrow="Prerequisite-aware" title="Ready to study." />{recommendations.length ? <div className="dashboard-list">{recommendations.map((lesson) => <Link className="dashboard-row" to={`/lessons/${lesson.id}`} key={lesson.id}><FieldArt id={lesson.departmentId} /><strong>{lesson.title.en}</strong><span>{lesson.estimatedMinutes} min · {lesson.difficulty} ↗</span></Link>)}</div> : <EmptyActivity title="No recommendation is ready." body="Complete a prerequisite or add more authored lessons to open the next path." action="View curriculum" href="/curriculum" />}</section><section className="dashboard-section intelligence-section"><SectionHeading eyebrow="Learning intelligence" title="Your review list." />{intelligence?.recommendations.length ? <div className="dashboard-list">{intelligence.recommendations.slice(0, 5).map((recommendation) => <Link className="dashboard-row" to={recommendation.lessonId ? `/lessons/${recommendation.lessonId}` : '/exams'} key={recommendation.id}><span className="eyebrow">{recommendation.kind.replaceAll('-', ' ')}</span><strong>{recommendation.title.en}</strong><span>{recommendation.description.en} ↗</span></Link>)}</div> : <EmptyActivity title="No study evidence yet." body="Quiz attempts, flashcard reviews or reading progress will create grounded recommendations here." action="Open study assistant" href="/offline-assistant" />}</section><section className="dashboard-section weak-section"><SectionHeading eyebrow="Weak-topic analysis" title="Topics to revisit." />{intelligence?.hasQuizEvidence && intelligence.weakTopics.length ? <div className="dashboard-list">{intelligence.weakTopics.slice(0, 4).map((topic) => <Link className="dashboard-row" to={`/lessons/${topic.lessonId}`} key={topic.lessonId}><span className="eyebrow">{topic.attempts} attempts</span><strong>{topic.title.en}</strong><span>{Math.round(topic.accuracy * 100)}% accuracy ↗</span></Link>)}</div> : <EmptyActivity title="No weak topics reported." body={intelligence?.hasQuizEvidence ? 'Recorded checks are currently above the weak-topic threshold.' : 'Try a knowledge check to see which topics need more practice.'} action="Take an assessment" href="/exams" />}</section><section className="dashboard-section goals-section"><SectionHeading eyebrow="Learning goals" title="Study goals." /><GoalsList snapshot={snapshot} /></section><section className="dashboard-section offline-section"><SectionHeading eyebrow="Offline readiness" title="Carry a department with you." /><p>Save lessons for offline use. Review file sizes and manage downloads on this device.</p><Link className="text-link" to="/offline">Manage offline packages ↗</Link></section></div></DashboardFrame>;
}

function GoalsList({ snapshot }: { snapshot: LearnerSnapshot }) {
  if (snapshot.goals.length === 0) return <EmptyActivity title="No goals yet." body="A goal is optional and remains private to this browser." action="Open study planner" href="/planner" />;
  const completed = new Set(snapshot.progress.filter((item) => item.completed).map((item) => item.lessonId));
  return <div className="dashboard-list">{snapshot.goals.map((goal) => { const done = goal.targetLessonIds.filter((id) => completed.has(id)).length; return <Link className="dashboard-row" to="/planner" key={goal.id}><span className="eyebrow">{goal.targetDate ? `Target ${goal.targetDate}` : 'Open goal'}</span><strong>{goal.title}</strong><span>{done}/{goal.targetLessonIds.length} lessons complete ↗</span></Link>; })}</div>;
}

function Metric({ label, value }: { label: string; value: string }) { return <div className="dashboard-metric"><span>{label}</span><strong>{value}</strong></div>; }
function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) { return <div className="dashboard-section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>; }
function EmptyActivity({ title, body, action, href }: { title: string; body: string; action: string; href: string }) { return <div className="dashboard-empty"><span className="signal-dot" /><strong>{title}</strong><p>{body}</p><Link className="text-link" to={href}>{action} ↗</Link></div>; }
function DashboardFrame({ children }: { children: ReactNode }) { return <div className="catalogue-page dashboard-page"><AcademicSidebar /><div className="catalogue-main">{children}</div></div>; }

function CourseProgress({ completed }: { completed: Set<string> }) {
  const [id, select] = useState('D01');
  const progress = departments.map((department) => {
    const lessons = getLessonsForDepartment(department.id);
    const done = lessons.filter((lesson) => completed.has(lesson.id)).length;
    return { ...department, done, total: lessons.length };
  });
  const current = progress.find((dept) => dept.id === id)!;
  return <section className="course-progress" aria-label="Department progress">
    <div className="course-selection">
      <span className="eyebrow">Department progress</span>
      <Link to={'/departments/' + id}>{current.name} ↗</Link>
      <span aria-live="polite">{current.done} of {current.total} lessons complete</span>
    </div>
    <div className="course-bars">{progress.map((dept) =>
      <button key={dept.id} type="button" title={dept.name} aria-pressed={dept.id === id} onClick={() => select(dept.id)}
        aria-label={dept.name + ', ' + dept.done + ' of ' + dept.total}>
        <span><i style={{ height: 100 * dept.done / dept.total + '%' }} /></span>{dept.id.slice(1)}
      </button>)}</div>
  </section>;
}
