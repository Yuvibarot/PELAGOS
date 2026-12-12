import { FormEvent, useEffect, useState } from 'react';
import { AcademicSidebar } from '../components/AcademicSidebar';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { getLesson, lessonRegistry } from '../content/registry';
import { createLearningGoal, getLearnerRecords, type LearningGoalRecord, type LessonProgressRecord } from '../data/learnerDb';

export function PlannerPage() {
  const [goals, setGoals] = useState<LearningGoalRecord[]>([]);
  const [progress, setProgress] = useState<LessonProgressRecord[]>([]);
  const [title, setTitle] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [targetLessonId, setTargetLessonId] = useState('');
  const [error, setError] = useState<string>();
  useEffect(() => { void Promise.all([getLearnerRecords<LearningGoalRecord>('goals'), getLearnerRecords<LessonProgressRecord>('progress')]).then(([nextGoals, nextProgress]) => { setGoals(nextGoals); setProgress(nextProgress); }).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : 'The planner could not read local data.')); }, []);
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!title.trim() || !targetLessonId) return;
    try { const goal = await createLearningGoal(title.trim(), [targetLessonId], targetDate || undefined); setGoals((current) => [...current, goal]); setTitle(''); setTargetDate(''); } catch (reason) { setError(reason instanceof Error ? reason.message : 'The goal could not be saved.'); }
  }
  const completed = new Set(progress.filter((item) => item.completed).map((item) => item.lessonId));
  return <div className="catalogue-page planner-page"><AcademicSidebar /><div className="catalogue-main"><Breadcrumbs items={[{ label: 'PELAGOS', href: '/' }, { label: 'Planner' }]} /><header className="planner-header"><span className="eyebrow">Private local planning</span><h1>Set a heading.</h1><p>Goals are saved only in this browser. A goal does not invent a schedule or promise a result.</p></header><div className="planner-grid"><section className="planner-form-card"><span className="eyebrow">New learning goal</span><h2>Name the next waypoint.</h2><form onSubmit={submit}><label>Goal title<input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="For example: understand pressure basics" required /></label><label>Reference lesson<select value={targetLessonId} onChange={(event) => setTargetLessonId(event.target.value)} required><option value="">Choose an authored lesson</option>{Array.from(lessonRegistry.values()).map((lesson) => <option value={lesson.id} key={lesson.id}>{lesson.title.en}</option>)}</select></label><label>Target date <span className="optional-label">optional</span><input type="date" value={targetDate} onChange={(event) => setTargetDate(event.target.value)} /></label><button className="button button-primary" type="submit" disabled={!title.trim() || !targetLessonId}>Save locally</button></form>{error ? <p className="form-error">{error}</p> : null}</section><section className="planner-goals"><span className="eyebrow">Declared goals</span><h2>What you chose to pursue.</h2>{goals.length ? <div className="dashboard-list">{goals.map((goal) => { const lesson = getLesson(goal.targetLessonIds[0]); return <article className="planner-goal" key={goal.id}><div><span className="eyebrow">{goal.targetDate ? `Target ${goal.targetDate}` : 'No target date'}</span><h3>{goal.title}</h3><p>{lesson?.title.en ?? 'Lesson no longer available'}</p></div><span className={completed.has(goal.targetLessonIds[0]) ? 'status-pill status-teal' : 'status-pill status-amber'}>{completed.has(goal.targetLessonIds[0]) ? 'Complete' : 'Open'}</span></article>; })}</div> : <div className="dashboard-empty"><span className="signal-dot" /><strong>No goals yet.</strong><p>Choose a lesson when you are ready; nothing is assumed before then.</p></div>}</section></div></div></div>;
}
