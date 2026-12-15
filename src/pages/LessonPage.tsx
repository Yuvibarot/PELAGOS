import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { Link, useParams } from 'react-router-dom';
import { usePreferences } from '../app/PreferencesContext';
import { AcademicSidebar } from '../components/AcademicSidebar';
import { AnimationPlayer } from '../components/AnimationPlayer';
import { MathLaboratory } from '../components/MathLaboratory';
import { RoboticsLaboratory } from '../components/RoboticsLaboratory';
import { SubmersibleLaboratory } from '../components/SubmersibleLaboratory';
import { OceanographyLaboratory } from '../components/OceanographyLaboratory';
import { MaritimeLaboratory } from '../components/MaritimeLaboratory';
import { SubseaEngineeringLaboratory } from '../components/SubseaEngineeringLaboratory';
import { MarineBiologyLaboratory } from '../components/MarineBiologyLaboratory';
import { DivingLaboratory } from '../components/DivingLaboratory';
import { ResearchLaboratory } from '../components/ResearchLaboratory';
import { AIMarineLaboratory } from '../components/AIMarineLaboratory';
import { MarineDataScienceLaboratory } from '../components/MarineDataScienceLaboratory';
import { AstronomyLaboratory } from '../components/AstronomyLaboratory';
import { AviationLaboratory } from '../components/AviationLaboratory';
import { SpaceLaboratory } from '../components/SpaceLaboratory';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { LocalizedCards, EquationCard, FlashcardGrid, CareerPanel, DatasetPanel, KnowledgeChecks, MisconceptionsPanel, ObjectivesPanel, PrerequisitePanel, ReferencesPanel, ReviewBoundary, TerminologyPanel, WorkedExampleCard } from '../components/LessonComponents';
import { LocalizedPair, LocalizedTextBlock, RichText } from '../components/ContentText';
import { getLocalizedText } from '../content/localization';
import { StatusPill } from '../components/StatusPill';
import { LessonStudyTools } from '../components/LessonStudyTools';
import { contentIntegrity, getLesson, getRelatedLessons, lessonIds } from '../content/registry';
import type { LessonBody, LessonRecord } from '../content/types';
import { findDepartmentSummary } from '../data/curriculum';
import { getLearnerRecord, saveLessonProgress, saveStudySession, type LessonProgressRecord } from '../data/learnerDb';

export function LessonPage() {
  const { lessonId } = useParams();
  const lesson = getLesson(lessonId);
  if (!lesson) return contentIntegrity.errors.length > 0 ? <ContentIntegrityPanel /> : <LessonNotFound />;
  return <LessonDocument lesson={lesson} />;
}

function LessonDocument({ lesson }: { lesson: LessonRecord }) {
  const { preferences, setLanguage } = usePreferences();
  const [progress, setProgress] = useState(0);
  const department = findDepartmentSummary(lesson.departmentId);
  const relatedLessons = getRelatedLessons(lesson);
  const currentIndex = lessonIds.indexOf(lesson.id);
  const previous = currentIndex > 0 ? getLesson(lessonIds[currentIndex - 1]) : undefined;
  const next = currentIndex >= 0 ? getLesson(lessonIds[currentIndex + 1]) : undefined;
  const summaryItems = useMemo(() => lesson.revisionSummary.en.map((en, index) => ({ en, hinglish: lesson.revisionSummary.hinglish[index] ?? en })), [lesson.revisionSummary.en, lesson.revisionSummary.hinglish]);

  useEffect(() => {
    const storageKey = `pelagos.lesson-progress.${lesson.id}`;
    let active = true;
    const startedAt = Date.now();
    const saved = Number(window.localStorage.getItem(storageKey) ?? 0);
    setProgress(Number.isFinite(saved) ? saved : 0);
    void getLearnerRecord<LessonProgressRecord>('progress', lesson.id).then((record) => { if (active && record) setProgress((current) => Math.max(current, record.progressPercent)); }).catch(() => undefined);
    function updateProgress() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress = max > 0 ? Math.round((window.scrollY / max) * 100) : 0;
      setProgress(Math.min(100, Math.max(0, nextProgress)));
      window.localStorage.setItem(storageKey, String(nextProgress));
      void saveLessonProgress({ lessonId: lesson.id, progressPercent: nextProgress, completed: nextProgress >= 90, lastOpenedAt: new Date().toISOString(), completedAt: nextProgress >= 90 ? new Date().toISOString() : undefined, updatedAt: new Date().toISOString() }).catch(() => undefined);
    }
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    return () => { active = false; window.removeEventListener('scroll', updateProgress); void saveStudySession({ id: `session-${lesson.id}-${startedAt}`, lessonId: lesson.id, startedAt: new Date(startedAt).toISOString(), endedAt: new Date().toISOString(), durationSeconds: Math.round((Date.now() - startedAt) / 1000) }).catch(() => undefined); };
  }, [lesson.id]);

  const statusLabel = lesson.status.replaceAll('-', ' ');
  return <div className="lesson-layout">
    <AcademicSidebar />
    <div className="lesson-main">
      <div className="lesson-progress-track" aria-label={`Reading progress ${progress}%`}><span style={{ width: `${progress}%` }} /></div>
      <Breadcrumbs items={[{ label: 'PELAGOS', href: '/' }, { label: 'Departments', href: '/departments' }, { label: lesson.departmentId, href: `/departments/${lesson.departmentId}` }, { label: lesson.id }]} />
      <header className="lesson-header">
        <div className="lesson-header-copy"><span className="eyebrow">{lesson.id} · {lesson.moduleId} · {lesson.chapterId}</span><h1><LocalizedPair text={lesson.title} /></h1><p className="lesson-lede">Schema-driven reference lesson with an explicit scientific review boundary.</p><div className="lesson-meta"><StatusPill tone="amber">{statusLabel}</StatusPill><span>{lesson.difficulty}</span><span>{lesson.estimatedMinutes} min</span><span>{department?.name ?? lesson.departmentId}</span></div></div>
        <div className="lesson-language-control" role="group" aria-label="Lesson language mode"><span className="eyebrow">Reading mode</span><div>{(['english', 'hinglish', 'bilingual'] as const).map((mode) => <button key={mode} type="button" className={preferences.language === mode ? 'is-active' : ''} onClick={() => setLanguage(mode)} aria-pressed={preferences.language === mode}>{mode === 'english' ? 'English' : mode === 'hinglish' ? 'Hinglish' : 'Both'}</button>)}</div></div>
      </header>
      <div className="lesson-grid">
        <main className="lesson-content" id="lesson-content">
          <div className="lesson-intro-panel"><span className="eyebrow">Orientation</span><p>{getIntro(lesson, preferences.language)}</p></div>
          <LessonStudyTools lessonId={lesson.id} />
          <ObjectivesPanel objectives={lesson.objectives} />
          <PrerequisitePanel prerequisites={lesson.prerequisites} />
          <LessonBody lesson={lesson} />
          <section className="lesson-section" id="equations"><span className="eyebrow">Mathematical model</span><h2>Equations and variables</h2><div className="equation-stack">{lesson.equations.map((equation) => <EquationCard key={equation.id} equation={equation} />)}</div></section>
          <section className="lesson-section" id="examples"><span className="eyebrow">Calculation trail</span><h2>Worked examples</h2><div className="worked-example-stack">{lesson.examples.map((example) => <WorkedExampleCard key={example.id} example={example} />)}</div></section>
          <TerminologyPanel items={lesson.terminology} />
          <section className="lesson-section" id="visuals"><span className="eyebrow">Mechanism visualized</span><h2>Scientific visual</h2>{lesson.media.map((media) => <article className="media-card" key={media.id}>{media.animationId ? <AnimationPlayer animation={lesson.animations.find((animation) => animation.id === media.animationId) ?? lesson.animations[0]} /> : null}<div className="media-caption"><strong><LocalizedPair text={media.caption} /></strong><LocalizedTextBlock text={media.purpose} /><small><LocalizedPair text={media.staticFallback} /> · {media.sourceCredit}</small></div></article>)}</section>
          {lesson.laboratories?.length ? <section className="lesson-section" id="laboratories"><span className="eyebrow">Practice laboratory</span><h2>Change the inputs, inspect the reasoning</h2>{lesson.laboratories.map((laboratory) => lesson.departmentId === 'D23' ? <SpaceLaboratory key={laboratory.id} lab={laboratory} /> : lesson.departmentId === 'D22' ? <AviationLaboratory key={laboratory.id} lab={laboratory} /> : lesson.departmentId === 'D21' ? <AstronomyLaboratory key={laboratory.id} lab={laboratory} /> : lesson.departmentId === 'D15' ? <MarineDataScienceLaboratory key={laboratory.id} lab={laboratory} /> : ['rov-simulator', 'auv-mission-planner', 'vehicle-component-explorer', 'equipment-comparison'].includes(laboratory.kind) ? <RoboticsLaboratory key={laboratory.id} lab={laboratory} /> : ['submersible-component-explorer', 'depth-pressure-visualizer', 'submersible-buoyancy', 'mission-observation-simulator'].includes(laboratory.kind) ? <SubmersibleLaboratory key={laboratory.id} lab={laboratory} /> : ['equipment-encyclopedia', 'ctd-profile', 'adcp-current-visualization', 'instrument-sensor-calibration', 'ocean-buoy-monitoring'].includes(laboratory.kind) ? <OceanographyLaboratory key={laboratory.id} lab={laboratory} /> : ['vessel-encyclopedia', 'vessel-cross-section', 'bridge-navigation', 'deck-equipment'].includes(laboratory.kind) ? <MaritimeLaboratory key={laboratory.id} lab={laboratory} /> : ['route-survey-scenario', 'infrastructure-inspection'].includes(laboratory.kind) ? <SubseaEngineeringLaboratory key={laboratory.id} lab={laboratory} /> : ['species-encyclopedia', 'biodiversity-explorer', 'marine-sampling'].includes(laboratory.kind) ? <MarineBiologyLaboratory key={laboratory.id} lab={laboratory} /> : ['dive-pressure-visualizer', 'dive-buoyancy-demonstration', 'diving-readiness-checklist'].includes(laboratory.kind) ? <DivingLaboratory key={laboratory.id} lab={laboratory} /> : ['paper-reading-workspace', 'experiment-planning', 'expedition-planner', 'research-glossary'].includes(laboratory.kind) ? <ResearchLaboratory key={laboratory.id} lab={laboratory} /> : ['ai-classification', 'ai-object-detection', 'ai-image-enhancement', 'ai-anomaly-detection', 'ai-model-evaluation', 'ai-path-planning'].includes(laboratory.kind) ? <AIMarineLaboratory key={laboratory.id} lab={laboratory} /> : <MathLaboratory key={laboratory.id} lab={laboratory} />)}</section> : null}
          {lesson.datasets?.length ? <DatasetPanel datasets={lesson.datasets} /> : null}
          <LocalizedCards eyebrow="Field connection" title="Real-world applications" items={lesson.applications} className="applications-section" />
          <LocalizedCards eyebrow="Instrument panel" title="Equipment examples" items={lesson.equipment} className="equipment-section" />
          <MisconceptionsPanel items={lesson.misconceptions} />
          <CareerPanel items={lesson.careerRelevance} />
          <KnowledgeChecks items={lesson.assessments} lessonId={lesson.id} />
          <LocalizedCards eyebrow="Revision summary" title="What to remember" items={summaryItems} className="summary-section" />
          <FlashcardGrid cards={lesson.flashcards} lessonId={lesson.id} />
          <ReferencesPanel references={lesson.references} />
          <ReviewBoundary status={statusLabel} notes={lesson.review.notes} assumptions={lesson.assumptions} limitations={lesson.limitations} />
          <LessonNavigation previous={previous} next={next} />
        </main>
        <aside className="lesson-rail" aria-label="Lesson navigation"><div className="lesson-rail-sticky"><div className="lesson-progress-card"><span className="eyebrow">Reading progress</span><strong>{progress}%</strong><div className="mini-progress"><span style={{ width: `${progress}%` }} /></div><small>Local progress only; no account required.</small></div><nav className="lesson-toc"><span className="eyebrow">On this page</span><a href="#objectives">Objectives</a><a href="#explanation">Explanation</a><a href="#equations">Equations</a><a href="#examples">Worked examples</a><a href="#visuals">Scientific visual</a>{lesson.datasets?.length ? <a href="#datasets">Dataset</a> : null}<a href="#checks">Knowledge checks</a><a href="#references">References</a></nav>{relatedLessons.length > 0 ? <div className="related-topics"><span className="eyebrow">Related topics</span>{relatedLessons.map((related) => <Link key={related.id} to={`/lessons/${related.id}`}>{getLocalizedText(related.title, preferences.language)} <span aria-hidden="true">↗</span></Link>)}</div> : null}</div></aside>
      </div>
    </div>
  </div>;
}

function getIntro(lesson: LessonRecord, language: 'english' | 'hinglish' | 'bilingual') {
  if (language === 'bilingual') return `${lesson.language.en.introduction} / ${lesson.language.hinglish.introduction}`;
  return language === 'hinglish' ? lesson.language.hinglish.introduction : lesson.language.en.introduction;
}

function LessonBody({ lesson }: { lesson: LessonRecord }) {
  const { preferences } = usePreferences();
  if (preferences.language === 'bilingual') return <section className="lesson-section" id="explanation"><span className="eyebrow">Detailed explanation</span><h2>Build the model</h2><div className="lesson-bilingual-columns"><BodyPane label="English" body={lesson.language.en} /><BodyPane label="Hinglish" body={lesson.language.hinglish} /></div></section>;
  return <section className="lesson-section" id="explanation"><span className="eyebrow">Detailed explanation</span><h2>Build the model</h2><BodyPane label={preferences.language === 'hinglish' ? 'Hinglish' : 'English'} body={preferences.language === 'hinglish' ? lesson.language.hinglish : lesson.language.en} /></section>;
}

function BodyPane({ label, body }: { label: string; body: LessonBody }) {
  return <div className="body-pane"><span className="language-label">{label}</span>{body.sections.map((section) => <section className="explanation-section" key={section.id}><h3>{section.heading}</h3>{section.paragraphs.map((paragraph, index) => <p key={index}><RichText text={paragraph} /></p>)}{section.bullets ? <ul>{section.bullets.map((bullet, index) => <li key={index}><RichText text={bullet} /></li>)}</ul> : null}</section>)}</div>;
}

function LessonNavigation({ previous, next }: { previous?: LessonRecord; next?: LessonRecord }) {
  return <nav className="lesson-navigation" aria-label="Lesson navigation"><div>{previous ? <Link className="lesson-nav-link" to={`/lessons/${previous.id}`}><span className="eyebrow">Previous</span><strong><LocalizedPair text={previous.title} /></strong></Link> : <span className="lesson-nav-link is-disabled"><span className="eyebrow">Previous</span><strong>Start of reference batch</strong></span>}</div><div>{next ? <Link className="lesson-nav-link lesson-nav-next" to={`/lessons/${next.id}`}><span className="eyebrow">Next</span><strong><LocalizedPair text={next.title} /></strong></Link> : <span className="lesson-nav-link is-disabled"><span className="eyebrow">Next</span><strong>End of reference batch</strong></span>}</div></nav>;
}

function LessonNotFound() {
  return <div className="lesson-error-page"><Breadcrumbs items={[{ label: 'PELAGOS', href: '/' }, { label: 'Lesson not found' }]} /><span className="eyebrow">No lesson record</span><h1>This lesson is not available.</h1><p>The requested ID is not in the validated lesson registry.</p><Link className="button button-primary" to="/departments">Return to departments</Link></div>;
}

function ContentIntegrityPanel() {
  return <div className="lesson-error-page"><Breadcrumbs items={[{ label: 'PELAGOS', href: '/' }, { label: 'Content integrity error' }]} /><span className="eyebrow">Content blocked</span><h1>A lesson package failed validation.</h1><p>PELAGOS has withheld malformed content instead of rendering an incomplete lesson.</p><ul>{contentIntegrity.errors.slice(0, 8).map((error, index) => <li key={index}>{error.file}: {error.message}</li>)}</ul><Link className="button button-primary" to="/departments">Return to catalogue</Link></div>;
}

export function LessonProgressStyle({ progress }: { progress: number }) {
  return { '--lesson-progress': `${progress}%` } as CSSProperties;
}
