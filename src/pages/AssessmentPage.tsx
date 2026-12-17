import { FieldArt } from '../components/FieldArt';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AcademicSidebar } from '../components/AcademicSidebar';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { LocalizedPair, LocalizedTextBlock } from '../components/ContentText';
import { buildExam, capstoneProjectsByDepartment, chapterTests, departmentExams, evaluateQuestion, getQuestionsForExam, practiceExercises, type AssessmentQuestion, type AssessmentScope, type DifficultyFilter } from '../data/assessmentCatalog';
import { saveExamAttempt, type QuizResultRecord } from '../data/learnerDb';
import { departments } from '../data/curriculum';

type ExamConfig = { scope: AssessmentScope; departmentId: string; chapterId: string; difficulty: DifficultyFilter; durationMinutes: number; randomize: boolean };
type ExamState = ReturnType<typeof buildExam> & { startedAt: string; scope: AssessmentScope };
type ResultState = { answers: Record<string, string>; evaluations: Record<string, boolean>; autoCorrect: number; autoGradable: number; selfAssessed: number; attemptId: string; startedAt: string; completedAt: string; durationSeconds: number };

const initialConfig: ExamConfig = { scope: 'department', departmentId: 'D01', chapterId: '', difficulty: 'all', durationMinutes: 30, randomize: true };

export function AssessmentPage() {
  const [config, setConfig] = useState<ExamConfig>(initialConfig);
  const [exam, setExam] = useState<ExamState>();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [result, setResult] = useState<ResultState>();
  const [error, setError] = useState<string>();
  const finishing = useRef(false);
  const finishRef = useRef<() => void>(() => undefined);

  const chapters = useMemo(() => chapterTests.filter((test) => !config.departmentId || test.departmentId === config.departmentId), [config.departmentId]);
  const currentQuestion = exam?.questions[currentIndex];

  const finishExam = useCallback(async () => {
    if (!exam || result || finishing.current) return;
    finishing.current = true;
    const results: QuizResultRecord[] = [];
    const completedAt = new Date();
    let autoCorrect = 0;
    let autoGradable = 0;
    const selfAssessed = 0;
    for (const question of exam.questions) {
      const rawAnswer = answers[question.id];
      const evaluated = evaluateQuestion(question, rawAnswer);
      if (evaluated !== null) {
        autoGradable += 1;
        if (evaluated) autoCorrect += 1;
        // Count unanswered questions in the score, but only use attempted
        // questions as evidence for the learner's weak topics.
        if (rawAnswer?.trim()) results.push({ id: `exam:${exam.id}:${question.id}:${completedAt.getTime()}`, lessonId: question.lessonId, assessmentId: question.id, answer: question.type === 'numeric' ? Number(rawAnswer) : rawAnswer ?? '', correct: evaluated, submittedAt: completedAt.toISOString(), topicId: question.lessonId, mode: exam.scope === 'mixed' ? 'lesson' : exam.scope });
      }
    }
    const startedAt = new Date(exam.startedAt);
    const attemptId = `attempt:${exam.id}:${completedAt.getTime()}`;
    const nextResult: ResultState = { answers, evaluations: {}, autoCorrect, autoGradable, selfAssessed, attemptId, startedAt: exam.startedAt, completedAt: completedAt.toISOString(), durationSeconds: Math.max(0, Math.round((completedAt.getTime() - startedAt.getTime()) / 1000)) };
    setResult(nextResult);
    try {
      await saveExamAttempt({ id: attemptId, mode: exam.scope, departmentId: config.departmentId || undefined, chapterId: config.chapterId || undefined, questionIds: exam.questions.map((question) => question.id), startedAt: exam.startedAt, completedAt: completedAt.toISOString(), durationSeconds: nextResult.durationSeconds, autoCorrect, autoGradable, selfAssessed }, results);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'The attempt could not be saved locally.');
    }
  }, [answers, config.chapterId, config.departmentId, exam, result]);

  finishRef.current = () => { void finishExam(); };
  useEffect(() => {
    if (!exam || result) return;
    const deadline = Date.parse(exam.startedAt) + exam.durationMinutes * 60_000;
    function tick() {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setTimeLeft(remaining);
      if (!remaining) finishRef.current();
    }
    const timer = window.setInterval(tick, 1000);
    document.addEventListener('visibilitychange', tick);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [exam, result]);

  function updateConfig<K extends keyof ExamConfig>(key: K, value: ExamConfig[K]) {
    setConfig((current) => ({ ...current, [key]: value, ...(key === 'departmentId' ? { chapterId: '' } : {}) }));
  }

  function startExam() {
    if (config.scope === 'department' && !config.departmentId) {
      setError('Choose a department for a department examination. Use mixed curriculum for an all-department question set.');
      return;
    }
    if (config.scope === 'chapter' && !config.chapterId) {
      setError('Choose a chapter for a chapter test.');
      return;
    }
    const built = buildExam({ ...config, chapterId: config.scope === 'chapter' ? config.chapterId : undefined, departmentId: config.departmentId || undefined }, `session-${Date.now()}`);
    if (built.questions.length === 0) {
      setError('No authored questions match this configuration. Try another department or difficulty.');
      return;
    }
    finishing.current = false;
    setError(undefined);
    setResult(undefined);
    setAnswers({});
    setCurrentIndex(0);
    setTimeLeft(built.durationMinutes * 60);
    setExam({ ...built, startedAt: new Date().toISOString(), scope: config.scope });
  }

  function leaveExam() {
    setExam(undefined);
    setResult(undefined);
    setAnswers({});
    setCurrentIndex(0);
  }

  if (exam && !result && currentQuestion) return <ExamRunner exam={exam} question={currentQuestion} currentIndex={currentIndex} answers={answers} timeLeft={timeLeft} setAnswer={(value) => setAnswers((current) => ({ ...current, [currentQuestion.id]: value }))} goTo={setCurrentIndex} onSubmit={() => finishRef.current()} onLeave={leaveExam} />;
  if (result && exam) return <>{error && <p role="alert" className="form-error">{error}</p>}<ExamResults exam={exam} result={result} onSelfEvaluate={async (questionId, matched) => { const evaluations = { ...result.evaluations, [questionId]: matched }; const selfAssessed = Object.values(evaluations).filter(Boolean).length; const next = { ...result, evaluations, selfAssessed }; setResult(next); try { await saveExamAttempt({ id: result.attemptId, mode: exam.scope, departmentId: config.departmentId || undefined, chapterId: config.chapterId || undefined, questionIds: exam.questions.map((question) => question.id), startedAt: result.startedAt, completedAt: result.completedAt, durationSeconds: result.durationSeconds, autoCorrect: result.autoCorrect, autoGradable: result.autoGradable, selfAssessed }); } catch (reason) { setError(reason instanceof Error ? reason.message : 'The self-evaluation could not be saved.'); } }} onNewExam={leaveExam} /></>;
  return <div className="catalogue-page assessment-page"><AcademicSidebar /><div className="catalogue-main"><Breadcrumbs items={[{ label: 'PELAGOS', href: '/' }, { label: 'Assessment centre' }]} /><header className="assessment-header study-mast"><FieldArt id={config.departmentId || 'D01'} /><div><span className="eyebrow">Integrated academic assessment</span><h1>Test the model.</h1><p>Build a chapter, department or mixed examination from the authored lesson bank. Results are local learning evidence, not accreditation.</p></div><Link className="button button-secondary" to="/offline-assistant">Open study assistant</Link></header><section className="assessment-setup"><div className="assessment-setup-copy"><span className="eyebrow">Exam configuration</span><h2>Choose your depth and scope.</h2><p>Questions are selected from validated lesson content. Randomization is deterministic for the session and does not change the underlying answer key.</p></div><div className="assessment-form"><label>Mode<select value={config.scope} onChange={(event) => updateConfig('scope', event.target.value as AssessmentScope)}><option value="chapter">Chapter test</option><option value="department">Department examination</option><option value="mixed">Mixed curriculum</option></select></label><label>Department<select value={config.departmentId} onChange={(event) => updateConfig('departmentId', event.target.value)}><option value="">All departments</option>{departments.map((department) => <option value={department.id} key={department.id}>{department.id} · {department.name}</option>)}</select></label>{config.scope === 'chapter' ? <label>Chapter<select value={config.chapterId} onChange={(event) => updateConfig('chapterId', event.target.value)}><option value="">Choose a chapter</option>{chapters.map((chapter) => <option value={chapter.chapterId} key={chapter.id}>{chapter.chapterId}</option>)}</select></label> : null}<label>Difficulty<select value={config.difficulty} onChange={(event) => updateConfig('difficulty', event.target.value as DifficultyFilter)}><option value="all">All authored levels</option><option value="introductory">Introductory</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option><option value="research">Research</option></select></label><label>Duration<select value={config.durationMinutes} onChange={(event) => updateConfig('durationMinutes', Number(event.target.value))}><option value="5">5 minutes</option><option value="15">15 minutes</option><option value="30">30 minutes</option><option value="60">60 minutes</option></select></label><label className="assessment-check"><input type="checkbox" checked={config.randomize} onChange={(event) => updateConfig('randomize', event.target.checked)} /> Randomize question order</label><button className="button button-primary" type="button" onClick={startExam}>Start examination</button></div></section>{error ? <p className="form-error" role="alert">{error}</p> : null}<section className="assessment-boundary-card"><span className="eyebrow">Assessment boundary</span><p>Automatically graded items use the authored answer and stated numerical tolerance. Scenario and reviewer-assessed items are never presented as human-level evaluation; compare them with the model answer and rubric, and seek a qualified human reviewer for formal work.</p></section><section className="assessment-catalogue"><div><span className="eyebrow">Connected catalogue</span><strong>{chapterTests.length} chapter tests</strong></div><div><span className="eyebrow">Department examinations</span><strong>{departmentExams.length} department records</strong></div><div><span className="eyebrow">Practice exercises</span><strong>{practiceExercises.length} worked practice records</strong></div></section><CapstonePreview departmentId={config.departmentId} /></div></div>;
}

function CapstonePreview({ departmentId }: { departmentId: string }) {
  const project = capstoneProjectsByDepartment.get(departmentId) ?? Array.from(capstoneProjectsByDepartment.values())[0];
  if (!project) return null;
  return <section className="capstone-preview"><span className="eyebrow">Connected department capstone · {project.departmentId}</span><h2><LocalizedPair text={project.title} /></h2><LocalizedTextBlock text={project.brief} /><div className="capstone-columns"><div><h3>Prerequisites and deliverables</h3><ul>{project.prerequisites.map((item) => <li key={item.id}><strong>{item.id}</strong> · <LocalizedTextBlock text={item.reason} /></li>)}{project.deliverables.map((item, index) => <li key={index}><LocalizedTextBlock text={item} /></li>)}</ul></div><div><h3>Assessment rubric</h3><ul>{project.rubric.map((item, index) => <li key={index}><LocalizedTextBlock text={item} /></li>)}</ul><p className="assessment-boundary"><strong>Boundary:</strong> <LocalizedPair text={project.safetyBoundary} /></p></div></div></section>;
}

function ExamRunner({ exam, question, currentIndex, answers, timeLeft, setAnswer, goTo, onSubmit, onLeave }: { exam: ExamState; question: AssessmentQuestion; currentIndex: number; answers: Record<string, string>; timeLeft: number; setAnswer: (value: string) => void; goTo: (index: number) => void; onSubmit: () => void; onLeave: () => void }) {
  const minutes = Math.floor(timeLeft / 60).toString().padStart(2, '0');
  const seconds = (timeLeft % 60).toString().padStart(2, '0');
  const answer = answers[question.id] ?? '';
  return <div className="catalogue-page assessment-page"><AcademicSidebar /><div className="catalogue-main"><div className="exam-runner-top"><span className="eyebrow">{exam.scope} examination · {currentIndex + 1}/{exam.questions.length}</span><strong className={timeLeft <= 60 ? 'timer timer-warning' : 'timer'} aria-label="Time remaining">{minutes}:{seconds}</strong></div><div className="exam-question-card"><div className="assessment-number">{String(currentIndex + 1).padStart(2, '0')}</div><div><span className="eyebrow">{question.difficulty} · {question.gradingMode}</span><h1><LocalizedTextBlock text={question.prompt} /></h1>{question.type === 'numeric' ? <label className="exam-answer-label">Numerical answer<input type="number" value={answer} onChange={(event) => setAnswer(event.target.value)} /><span>{question.unit ?? 'value'} · tolerance ±{question.tolerance ?? 0}</span></label> : question.type === 'scenario' ? <label className="exam-answer-label">Your reasoning<textarea value={answer} onChange={(event) => setAnswer(event.target.value)} placeholder="Write your reasoning, assumptions and limitations." rows={7} /></label> : <div className="assessment-options">{question.options?.map((option) => <label key={option.id} className="assessment-option"><input type="radio" name={`exam-${question.id}`} value={option.id} checked={answer === option.id} onChange={(event) => setAnswer(event.target.value)} /><LocalizedPair text={option.label} /></label>)}</div>}<p className="quiet-note">{question.gradingMode === 'automatic' ? 'This item is automatically checked against the authored answer.' : 'This item is self-assessed; a model answer will be shown after submission.'}</p></div></div><nav className="exam-question-nav" aria-label="Examination question navigation"><button className="button button-quiet" type="button" onClick={() => goTo(Math.max(0, currentIndex - 1))} disabled={currentIndex === 0}>Previous</button><div className="exam-dots">{exam.questions.map((item, index) => <button key={item.id} className={index === currentIndex ? 'exam-dot is-current' : answers[item.id] ? 'exam-dot is-answered' : 'exam-dot'} type="button" onClick={() => goTo(index)} aria-label={`Go to question ${index + 1}`}>{index + 1}</button>)}</div>{currentIndex < exam.questions.length - 1 ? <button className="button button-secondary" type="button" onClick={() => goTo(currentIndex + 1)}>Next</button> : <button className="button button-primary" type="button" onClick={onSubmit}>Submit examination</button>}</nav><button className="text-link exam-leave" type="button" onClick={onLeave}>Leave without submitting</button></div></div>;
}

function ExamResults({ exam, result, onSelfEvaluate, onNewExam }: { exam: ExamState; result: ResultState; onSelfEvaluate: (questionId: string, matched: boolean) => Promise<void>; onNewExam: () => void }) {
  const questions = getQuestionsForExam(exam.questions.map((question) => question.id));
  const percentage = result.autoGradable > 0 ? Math.round((result.autoCorrect / result.autoGradable) * 100) : undefined;
  return <div className="catalogue-page assessment-page"><AcademicSidebar /><div className="catalogue-main"><Breadcrumbs items={[{ label: 'PELAGOS', href: '/' }, { label: 'Assessment result' }]} /><header className="assessment-header"><div><span className="eyebrow">Attempt summary</span><h1>{percentage === undefined ? 'Review your reasoning.' : `${percentage}% automatically correct.`}</h1><p>{result.autoGradable > 0 ? `${result.autoCorrect} of ${result.autoGradable} automatically gradable items matched the authored answer. Blanks count toward the total.` : 'This attempt contains no automatically gradable items.'} {result.selfAssessed ? `${result.selfAssessed} subjective item${result.selfAssessed === 1 ? '' : 's'} self-evaluated.` : ''}</p></div><button className="button button-primary" type="button" onClick={onNewExam}>Build another examination</button></header><section className="assessment-boundary-card"><span className="eyebrow">Interpretation</span><p>These results describe this attempt only. They do not certify competence, provide professional accreditation or replace human evaluation of subjective scientific work.</p></section><div className="assessment-results">{questions.map((question) => { const raw = result.answers[question.id] ?? ''; const evaluated = evaluateQuestion(question, raw); const selfEvaluated = result.evaluations[question.id] ?? false; return <article className="assessment-result-card" key={question.id}><div><span className="eyebrow">{question.id} · {question.gradingMode}</span><h2><LocalizedTextBlock text={question.prompt} /></h2><p className="result-response"><strong>Your response:</strong> {raw || 'No response recorded.'}</p>{evaluated !== null ? <p className={evaluated ? 'assessment-feedback is-correct' : 'assessment-feedback is-review'}>{evaluated ? 'Matched authored answer' : 'Needs review'}{question.type === 'numeric' ? ` · expected ${String(question.answer)} ${question.unit ?? ''} ± ${question.tolerance ?? 0}` : ''}</p> : <div className="self-evaluation-box"><strong>Model answer and self-evaluation</strong><LocalizedTextBlock text={question.explanation} /><label><input type="checkbox" checked={selfEvaluated} onChange={(event) => void onSelfEvaluate(question.id, event.target.checked)} /> My response addresses the model answer, assumptions and limitations</label></div>}<div className="assessment-explanation"><strong>Explanation</strong><LocalizedTextBlock text={question.explanation} /><span className="assessment-boundary">{question.gradingMode === 'automatic' ? `Automatic comparison; tolerance is ${question.tolerance ?? 'not applicable'}.` : 'Self-evaluation is a study aid, not human-level marking.'}</span></div></div></article>; })}</div></div></div>;
}
