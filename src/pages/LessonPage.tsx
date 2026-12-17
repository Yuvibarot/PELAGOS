import { FieldArt } from '../components/FieldArt';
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
import { getLesson, lessonIndex } from '../data/curriculum';
import { fetchLesson } from '../content/lessonLoader';
import type { LessonBody, LessonRecord } from '../content/types';
import { findDepartmentSummary } from '../data/curriculum';
import { getLearnerRecord, saveLessonProgress, saveStudySession, type LessonProgressRecord } from '../data/learnerDb';

export function LessonPage() {
  const { lessonId } = useParams();
  if (!lessonId || !getLesson(lessonId)) return <LessonNotFound />;
  return <LessonReader key={lessonId} id={lessonId} />;
}

function LessonReader({ id }: { id: string }) {
  const [lesson, setLesson] = useState<LessonRecord>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    void fetchLesson(id, controller.signal).then(({ record }) => {
      if (!controller.signal.aborted) setLesson(record);
    }).catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [attempt, id]);
  if (failed) return <div className="lesson-error-page" role="alert">
    <h1>Unable to open this lesson</h1>
    <p>The file is unavailable or failed validation. Reconnect and download the department again.</p>
    <button className="button button-primary" onClick={() => { setFailed(false); setAttempt(attempt + 1); }}>Retry</button>
    <Link className="button" to="/offline">Offline downloads</Link>
  </div>;
  if (!lesson) return <div className="route-loading" role="status">Opening lesson…</div>;
  return <LessonDocument lesson={lesson} />;
}

function LessonDocument({ lesson }: { lesson: LessonRecord }) {
  const { preferences, setLanguage } = usePreferences();
  const [progress, setProgress] = useState(0);
  const department = findDepartmentSummary(lesson.departmentId);
  const relatedLessons = lesson.relatedLessonIds.map(getLesson).filter((item) => item !== undefined);
  const currentIndex = lessonIndex.findIndex((item) => item.id === lesson.id);
  const previous = lessonIndex[currentIndex - 1];
  const next = lessonIndex[currentIndex + 1];
  const summaryItems = useMemo(() => lesson.revisionSummary.en.map((en, index) => ({ en, hinglish: lesson.revisionSummary.hinglish[index] ?? en })), [lesson.revisionSummary.en, lesson.revisionSummary.hinglish]);

  useEffect(() => {
    const anchor = document.getElementById(window.location.hash.slice(1));
    if (anchor) anchor.scrollIntoView();
    else window.scrollTo(0, 0);
    let active = true;
    let interacted = false;
    let highest = 0;
    let timer: number | undefined;
    let startedAt = document.hidden ? 0 : Date.now();
    const opened = new Date().toISOString();
    void getLearnerRecord<LessonProgressRecord>('progress', lesson.id).then((record) => {
      if (!active) return;
      highest = Math.max(highest, record?.progressPercent ?? 0);
      setProgress(highest);
    }).catch(() => undefined);

    function flush() {
      if (timer === undefined) return;
      window.clearTimeout(timer);
      timer = undefined;
      const now = new Date().toISOString();
      void saveLessonProgress({ lessonId: lesson.id, progressPercent: highest, completed: highest >= 90,
        lastOpenedAt: opened, completedAt: highest >= 90 ? now : undefined, updatedAt: now }).catch(() => undefined);
    }
    function updateProgress() {
      if (!interacted || document.hidden) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const percent = max > 0 ? Math.min(100, Math.round(window.scrollY / max * 100)) : 0;
      if (percent <= highest) return;
      highest = percent;
      setProgress(highest);
      window.clearTimeout(timer);
      timer = window.setTimeout(flush, 250);
    }
    function stopSession() {
      flush();
      if (!startedAt) return;
      const end = Date.now();
      const seconds = Math.round((end - startedAt) / 1000);
      if (seconds > 0) void saveStudySession({ id: 'session-' + lesson.id + '-' + startedAt,
        lessonId: lesson.id, startedAt: new Date(startedAt).toISOString(),
        endedAt: new Date(end).toISOString(), durationSeconds: seconds }).catch(() => undefined);
      startedAt = 0;
    }
    function onVisibility() {
      if (document.hidden) stopSession();
      else if (!startedAt) startedAt = Date.now();
    }
    function interact() { interacted = true; }
    const events = ['wheel', 'pointerdown', 'keydown', 'touchstart'];
    events.forEach((name) => window.addEventListener(name, interact, { passive: true }));
    window.addEventListener('scroll', updateProgress, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', stopSession);
    window.addEventListener('pageshow', onVisibility);
    return () => {
      active = false;
      events.forEach((name) => window.removeEventListener(name, interact));
      window.removeEventListener('scroll', updateProgress);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', stopSession);
      window.removeEventListener('pageshow', onVisibility);
      stopSession();
    };
  }, [lesson.id]);

  const statusLabel = lesson.status.replaceAll('-', ' ');
  return <div className="lesson-layout">
    <AcademicSidebar />
    <div className="lesson-main">
      <div className="lesson-progress-track" role="progressbar" aria-valuenow={progress} aria-label={`Reading progress ${progress}%`}><span style={{ width: `${progress}%` }} /></div>
      <Breadcrumbs items={[{ label: 'PELAGOS', href: '/' }, { label: 'Departments', href: '/departments' }, { label: lesson.departmentId, href: `/departments/${lesson.departmentId}` }, { label: lesson.id }]} />
      <header className="lesson-header"><FieldArt id={lesson.departmentId} />
        <div className="lesson-header-copy"><span className="eyebrow">{lesson.moduleId} · {department?.name}</span><h1>{preferences.language === 'hinglish' ? lesson.title.hinglish : lesson.title.en}</h1>
        {preferences.language === 'bilingual' && lesson.title.en !== lesson.title.hinglish && <p className="lesson-lede" lang="hi-Latn">{lesson.title.hinglish}</p>}<div className="lesson-meta"><StatusPill tone="amber">{statusLabel}</StatusPill><span>{lesson.difficulty}</span><span>{lesson.estimatedMinutes} min</span></div></div>
        <div className="lesson-language-control" role="group" aria-label="Lesson language mode"><span className="eyebrow">Reading mode</span><div>{(['english', 'hinglish', 'bilingual'] as const).map((mode) => <button key={mode} type="button" className={preferences.language === mode ? 'is-active' : ''} onClick={() => setLanguage(mode)} aria-pressed={preferences.language === mode}>{mode === 'english' ? 'English' : mode === 'hinglish' ? 'Hinglish' : 'Both'}</button>)}</div></div>
      </header>
      <nav className="lesson-jump" aria-label="Jump to lesson activity">
        <a href="#explanation">Read</a><a href="#equations">Equations</a><a href="#visuals">Animation</a>
        {lesson.laboratories?.length ? <a href="#laboratories">Lab</a> : null}<a href="#checks">Quiz</a>
      </nav>
      <div className="lesson-grid">
        <main className="lesson-content" id="lesson-content">
          <div className="lesson-intro-panel"><span className="eyebrow">Orientation</span><LocalizedTextBlock text={{ en: lesson.language.en.introduction, hinglish: lesson.language.hinglish.introduction }} /></div>
          <LessonStudyTools lessonId={lesson.id} />
          <ObjectivesPanel objectives={lesson.objectives} />
          <PrerequisitePanel prerequisites={lesson.prerequisites} />
          <LessonBody lesson={lesson} />
          <section className="lesson-section" id="equations"><span className="eyebrow">Mathematical model</span><h2>Equations and variables</h2><div className="equation-stack">{lesson.equations.map((equation) => <EquationCard key={equation.id} equation={equation} />)}</div></section>
          <section className="lesson-section" id="examples"><span className="eyebrow">Calculation trail</span><h2>Worked examples</h2><div className="worked-example-stack">{lesson.examples.map((example) => <WorkedExampleCard key={example.id} example={example} />)}</div></section>
          <TerminologyPanel items={lesson.terminology} />
          <section className="lesson-section" id="visuals"><span className="eyebrow">Mechanism visualized</span><h2>Scientific visual</h2>{lesson.media.map((media) => <article className="media-card" key={media.id}>{media.animationId ? <AnimationPlayer moduleId={lesson.moduleId} animation={lesson.animations.find((animation) => animation.id === media.animationId) ?? lesson.animations[0]} /> : null}<div className="media-caption"><strong><LocalizedPair text={media.caption} /></strong><LocalizedTextBlock text={media.purpose} /><small><LocalizedPair text={media.staticFallback} /> · {media.sourceCredit}</small></div></article>)}</section>
          {lesson.laboratories?.length ? <section className="lesson-section" id="laboratories"><span className="eyebrow">Practice laboratory</span><h2>Change the inputs, inspect the reasoning</h2>{lesson.laboratories.map((laboratory) => <div key={laboratory.id} id={`lab-${laboratory.id}`}>{lesson.departmentId === 'D23' ? <SpaceLaboratory key={laboratory.id} lab={laboratory} /> : lesson.departmentId === 'D22' ? <AviationLaboratory key={laboratory.id} lab={laboratory} /> : lesson.departmentId === 'D21' ? <AstronomyLaboratory key={laboratory.id} lab={laboratory} /> : lesson.departmentId === 'D15' ? <MarineDataScienceLaboratory key={laboratory.id} lab={laboratory} /> : ['rov-simulator', 'auv-mission-planner', 'vehicle-component-explorer', 'equipment-comparison'].includes(laboratory.kind) ? <RoboticsLaboratory key={laboratory.id} lab={laboratory} /> : ['submersible-component-explorer', 'depth-pressure-visualizer', 'submersible-buoyancy', 'mission-observation-simulator'].includes(laboratory.kind) ? <SubmersibleLaboratory key={laboratory.id} lab={laboratory} /> : ['equipment-encyclopedia', 'ctd-profile', 'adcp-current-visualization', 'instrument-sensor-calibration', 'ocean-buoy-monitoring'].includes(laboratory.kind) ? <OceanographyLaboratory key={laboratory.id} lab={laboratory} /> : ['vessel-encyclopedia', 'vessel-cross-section', 'bridge-navigation', 'deck-equipment'].includes(laboratory.kind) ? <MaritimeLaboratory key={laboratory.id} lab={laboratory} /> : ['route-survey-scenario', 'infrastructure-inspection'].includes(laboratory.kind) ? <SubseaEngineeringLaboratory key={laboratory.id} lab={laboratory} /> : ['species-encyclopedia', 'biodiversity-explorer', 'marine-sampling'].includes(laboratory.kind) ? <MarineBiologyLaboratory key={laboratory.id} lab={laboratory} /> : ['dive-pressure-visualizer', 'dive-buoyancy-demonstration', 'diving-readiness-checklist'].includes(laboratory.kind) ? <DivingLaboratory key={laboratory.id} lab={laboratory} /> : ['paper-reading-workspace', 'experiment-planning', 'expedition-planner', 'research-glossary'].includes(laboratory.kind) ? <ResearchLaboratory key={laboratory.id} lab={laboratory} /> : ['ai-classification', 'ai-object-detection', 'ai-image-enhancement', 'ai-anomaly-detection', 'ai-model-evaluation', 'ai-path-planning'].includes(laboratory.kind) ? <AIMarineLaboratory key={laboratory.id} lab={laboratory} /> : <MathLaboratory lab={laboratory} />}</div>)}</section> : null}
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
        <aside className="lesson-rail" aria-label="Lesson navigation"><div className="lesson-rail-sticky"><div className="lesson-progress-card"><span className="eyebrow">Reading progress</span><strong>{progress}%</strong><div className="mini-progress"><span style={{ width: `${progress}%` }} /></div><small>Local progress only; no account required.</small></div><nav className="lesson-toc"><span className="eyebrow">On this page</span><a href="#objectives">Objectives</a><a href="#explanation">Explanation</a><a href="#equations">Equations</a><a href="#examples">Worked examples</a><a href="#visuals">Scientific visual</a>{lesson.laboratories?.length ? <a href="#laboratories">Laboratories</a> : null}{lesson.datasets?.length ? <a href="#datasets">Dataset</a> : null}<a href="#checks">Knowledge checks</a><a href="#references">References</a></nav>{relatedLessons.length > 0 ? <div className="related-topics"><span className="eyebrow">Related topics</span>{relatedLessons.map((related) => <Link key={related.id} to={`/lessons/${related.id}`}>{getLocalizedText(related.title, preferences.language)} <span aria-hidden="true">↗</span></Link>)}</div> : null}</div></aside>
      </div>
    </div>
  </div>;
}

function LessonBody({ lesson }: { lesson: LessonRecord }) {
  const { preferences } = usePreferences();
  if (preferences.language === 'bilingual') return <section className="lesson-section" id="explanation"><span className="eyebrow">Detailed explanation</span><h2>Build the model</h2><div className="lesson-bilingual-columns"><BodyPane label="English" body={lesson.language.en} /><BodyPane label="Hinglish" body={lesson.language.hinglish} /></div></section>;
  return <section className="lesson-section" id="explanation"><span className="eyebrow">Detailed explanation</span><h2>Build the model</h2><BodyPane label={preferences.language === 'hinglish' ? 'Hinglish' : 'English'} body={preferences.language === 'hinglish' ? lesson.language.hinglish : lesson.language.en} /></section>;
}

function BodyPane({ label, body }: { label: string; body: LessonBody }) {
  return <div className="body-pane"><span className="language-label">{label}</span>{body.sections.map((section) => <section className="explanation-section" key={section.id}><h3>{section.heading}</h3>{section.paragraphs.map((paragraph, index) => <p key={index}><RichText text={paragraph} /></p>)}{section.bullets ? <ul>{section.bullets.map((bullet, index) => <li key={index}><RichText text={bullet} /></li>)}</ul> : null}</section>)}</div>;
}

function LessonNavigation({ previous, next }: { previous?: Pick<LessonRecord, 'id' | 'title'>; next?: Pick<LessonRecord, 'id' | 'title'> }) {
  return <nav className="lesson-navigation" aria-label="Lesson navigation"><div>{previous ? <Link className="lesson-nav-link" to={`/lessons/${previous.id}`}><span className="eyebrow">Previous</span><strong><LocalizedPair text={previous.title} /></strong></Link> : <span className="lesson-nav-link is-disabled"><span className="eyebrow">Previous</span><strong>Start of catalogue</strong></span>}</div><div>{next ? <Link className="lesson-nav-link lesson-nav-next" to={`/lessons/${next.id}`}><span className="eyebrow">Next</span><strong><LocalizedPair text={next.title} /></strong></Link> : <span className="lesson-nav-link is-disabled"><span className="eyebrow">Next</span><strong>End of catalogue</strong></span>}</div></nav>;
}

function LessonNotFound() {
  return <div className="lesson-error-page"><Breadcrumbs items={[{ label: 'PELAGOS', href: '/' }, { label: 'Lesson not found' }]} /><span className="eyebrow">No lesson record</span><h1>This lesson is not available.</h1><p>The requested ID is not in the validated lesson registry.</p><Link className="button button-primary" to="/departments">Return to departments</Link></div>;
}

export function LessonProgressStyle({ progress }: { progress: number }) {
  return { '--lesson-progress': `${progress}%` } as CSSProperties;
}
