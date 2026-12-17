import { FieldArt } from '../components/FieldArt';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AcademicSidebar } from '../components/AcademicSidebar';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { LocalizedTextBlock } from '../components/ContentText';
import { askConfiguredAiTutor, loadAiTutorConfig, saveAiTutorConfig, type AiTutorConfig } from '../lib/aiTutor';
import { buildLocalAnswer, relatedLessonsFor, searchLocalGlossary, type GlossaryHit, type LocalSearchHit } from '../lib/studyAssistant';

export function StudyAssistantPage() {
  const [query, setQuery] = useState('');
  const [hits, setHits] = useState<LocalSearchHit[]>([]);
  const [glossary, setGlossary] = useState<GlossaryHit[]>([]);
  const [selectedLessonId, setSelectedLessonId] = useState<string>();
  const [config, setConfig] = useState<AiTutorConfig>(() => loadAiTutorConfig());
  const [apiKey, setApiKey] = useState('');
  const [tutorQuestion, setTutorQuestion] = useState('');
  const [tutorAnswer, setTutorAnswer] = useState('');
  const [status, setStatus] = useState('Local-only search is ready.');
  const [tutorBusy, setTutorBusy] = useState(false);

  useEffect(() => { saveAiTutorConfig(config); }, [config]);

  function search() {
    const nextHits = buildLocalAnswer(query).hits;
    setHits(nextHits);
    setGlossary(searchLocalGlossary(query));
    setSelectedLessonId(nextHits[0]?.lesson.id);
    setTutorAnswer('');
    setStatus(nextHits.length ? `Found ${nextHits.length} local lesson excerpt${nextHits.length === 1 ? '' : 's'} with cited references.` : 'No local excerpt matched. Try a named concept, instrument or department.');
  }

  async function askTutor() {
    if (!tutorQuestion.trim() || hits.length === 0) return;
    setTutorBusy(true);
    setTutorAnswer('');
    try {
      const answer = await askConfiguredAiTutor(config, apiKey, tutorQuestion, hits.slice(0, 3).map((hit) => ({ lessonId: hit.lesson.id, excerpt: hit.excerpt, referenceIds: hit.referenceIds })));
      setTutorAnswer(answer);
      setStatus('The optional provider returned an answer. Verify it against the cited local lessons.');
    } catch (reason) {
      setStatus(reason instanceof Error ? reason.message : 'The optional tutor is unavailable. Local search remains available.');
    } finally {
      setTutorBusy(false);
    }
  }

  const related = selectedLessonId ? relatedLessonsFor(selectedLessonId) : [];
  return <div className="catalogue-page assistant-page"><AcademicSidebar /><div className="catalogue-main"><Breadcrumbs items={[{ label: 'PELAGOS', href: '/' }, { label: 'Offline study assistant' }]} /><header className="assistant-header study-mast"><FieldArt id="D14" /><div><span className="eyebrow">Local content index</span><h1>Ask the archive.</h1><p>Searches run against bundled PELAGOS lessons, terminology and references. No network request is made by local search.</p></div><span className="status-pill status-teal">Offline ready</span></header><section className="assistant-search-card"><label>Search lessons, glossary terms or instruments<input value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') search(); }} placeholder="For example: sound-speed profile" autoFocus /></label><button className="button button-primary" type="button" onClick={search} disabled={!query.trim()}>Search local content</button><p className="quiet-note">{status}</p></section><div className="assistant-grid"><section className="assistant-results"><span className="eyebrow">Cited excerpts</span><h2>Local answer trail.</h2>{hits.length ? <div className="assistant-hit-list">{hits.map((hit) => <article className={`assistant-hit ${selectedLessonId === hit.lesson.id ? 'is-selected' : ''}`} key={hit.lesson.id} onClick={() => setSelectedLessonId(hit.lesson.id)}><div><span className="eyebrow">{hit.lesson.id} · relevance {hit.score}</span><h3>{hit.lesson.title.en}</h3><p>{hit.excerpt}</p><div className="assistant-citations">{hit.referenceIds.map((referenceId) => <span className="status-pill status-cyan" key={referenceId}>{referenceId}</span>)}</div></div><Link className="text-link" to={`/lessons/${hit.lesson.id}`}>Read lesson ↗</Link></article>)}</div> : <div className="dashboard-empty"><span className="signal-dot" /><strong>No search yet.</strong><p>Enter a concept to retrieve local excerpts with their lesson and reference IDs.</p></div>}{glossary.length ? <div className="assistant-glossary"><span className="eyebrow">Glossary retrieval</span><h2>Terms in context.</h2><div className="glossary-grid">{glossary.map((item) => <article key={`${item.lessonId}-${item.term}`}><strong>{item.term}</strong><LocalizedTextBlock text={item.definition} /><Link to={`/lessons/${item.lessonId}`}>Open source lesson ↗</Link></article>)}</div></div> : null}</section><aside className="assistant-side"><section className="assistant-side-card"><span className="eyebrow">Related lessons</span><h2>Follow the thread.</h2>{related.length ? <div className="assistant-related-list">{related.map((lesson) => <Link key={lesson.id} to={`/lessons/${lesson.id}`}><span>{lesson.id}</span><strong>{lesson.title.en}</strong> ↗</Link>)}</div> : <p className="quiet-note">Select a cited lesson to see related topics.</p>}</section><TutorPanel config={config} setConfig={setConfig} apiKey={apiKey} setApiKey={setApiKey} question={tutorQuestion} setQuestion={setTutorQuestion} answer={tutorAnswer} busy={tutorBusy} onAsk={() => void askTutor()} /></aside></div></div></div>;
}

function TutorPanel({ config, setConfig, apiKey, setApiKey, question, setQuestion, answer, busy, onAsk }: { config: AiTutorConfig; setConfig: (config: AiTutorConfig) => void; apiKey: string; setApiKey: (value: string) => void; question: string; setQuestion: (value: string) => void; answer: string; busy: boolean; onAsk: () => void }) {
  return <section className="assistant-side-card tutor-panel"><span className="eyebrow">Optional provider adapter</span><h2>AI tutor, by choice.</h2><p>Disabled by default. PELAGOS stores only the provider endpoint and model; the provider key remains in memory for this session and is never written to local storage.</p><label className="assessment-check"><input type="checkbox" checked={config.enabled} onChange={(event) => setConfig({ ...config, enabled: event.target.checked })} /> Enable optional tutor</label><label>Compatible HTTPS endpoint<input value={config.endpoint} onChange={(event) => setConfig({ ...config, endpoint: event.target.value })} placeholder="https://your-compatible-provider.example/v1/chat" /></label><label>Model label <span className="optional-label">optional</span><input value={config.model} onChange={(event) => setConfig({ ...config, model: event.target.value })} placeholder="local-model" /></label><label>Provider key for this session<input type="password" value={apiKey} onChange={(event) => setApiKey(event.target.value)} autoComplete="off" placeholder="Not stored by PELAGOS" /></label><label>Your question<textarea value={question} onChange={(event) => setQuestion(event.target.value)} rows={4} placeholder="Ask about the selected local excerpts." /></label><button className="button button-secondary" type="button" onClick={onAsk} disabled={!config.enabled || !apiKey.trim() || !question.trim() || busy}>{busy ? 'Asking…' : 'Ask configured tutor'}</button>{answer ? <div className="tutor-answer"><strong>Provider response</strong><p>{answer}</p></div> : null}<p className="privacy-warning">Privacy boundary: do not paste passwords, private notes, learner records or operational credentials. Only the question and selected local excerpts are sent when you explicitly ask.</p></section>;
}
