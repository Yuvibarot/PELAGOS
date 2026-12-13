import { useState } from 'react';
import type { AssessmentItem, DatasetRecord, EquationRecord, FlashcardRecord, LocalizedText, ReferenceRecord, WorkedExample } from '../content/types';
import { saveFlashcardReview, saveQuizResult } from '../data/learnerDb';
import { EquationRenderer } from './EquationRenderer';
import { LocalizedList, LocalizedPair, LocalizedTextBlock } from './ContentText';

export function ObjectivesPanel({ objectives }: { objectives: LocalizedText[] }) {
  return <section className="lesson-panel objectives-panel" id="objectives"><span className="eyebrow">Learning objectives</span><h2>By the end, you can…</h2><LocalizedList items={objectives} /></section>;
}

export function PrerequisitePanel({ prerequisites }: { prerequisites: Array<{ id: string; reason: LocalizedText }> }) {
  return <section className="lesson-panel prerequisite-panel"><span className="eyebrow">Before you begin</span><h2>Prerequisites</h2>{prerequisites.length === 0 ? <p>Entry point: no prior lesson is required.</p> : <ul>{prerequisites.map((item) => <li key={item.id}><strong>{item.id}</strong><LocalizedTextBlock text={item.reason} /></li>)}</ul>}</section>;
}

export function EquationCard({ equation }: { equation: EquationRecord }) {
  return <article className="equation-card"><div className="equation-card-head"><span className="eyebrow">{equation.id}</span><span className="status-pill status-teal">{equation.modelType} model</span></div><EquationRenderer latex={equation.latex} display /><LocalizedTextBlock text={equation.caption} /><div className="equation-variables"><h3>Variables and units</h3><div className="technical-table-wrap"><table className="technical-table"><thead><tr><th>Symbol</th><th>Name</th><th>Unit</th><th>Meaning</th></tr></thead><tbody>{equation.variables.map((variable) => <tr key={variable.symbol}><th scope="row">{variable.symbol}</th><td><LocalizedPair text={variable.name} /></td><td>{variable.unit}</td><td><LocalizedPair text={variable.meaning} /></td></tr>)}</tbody></table></div></div></article>;
}

export function WorkedExampleCard({ example }: { example: WorkedExample }) {
  return <article className="worked-example-card"><span className="eyebrow">Worked example</span><h3><LocalizedPair text={example.title} /></h3><div className="example-column"><div><strong>Known values</strong><LocalizedList items={example.knownValues} /></div><div><strong>Method</strong><ol>{example.steps.map((step, index) => <li key={index}><LocalizedTextBlock text={step} /></li>)}</ol></div></div><div className="example-result"><strong>Result</strong><LocalizedTextBlock text={example.result} /><strong>Interpretation</strong><LocalizedTextBlock text={example.interpretation} /><strong>Significant figures</strong><LocalizedTextBlock text={example.significantFigures} /></div></article>;
}

export function TerminologyPanel({ items }: { items: Array<{ term: string; definition: LocalizedText }> }) {
  return <section className="lesson-section"><span className="eyebrow">Scientific terminology</span><h2>Words to carry forward</h2><div className="terminology-grid">{items.map((item) => <article className="terminology-card" key={item.term}><h3>{item.term}</h3><LocalizedTextBlock text={item.definition} /></article>)}</div></section>;
}

export function LocalizedCards({ title, eyebrow, items, className = '' }: { title: string; eyebrow: string; items: LocalizedText[]; className?: string }) {
  return <section className={`lesson-section ${className}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><div className="stacked-evidence-list">{items.map((item, index) => <article key={index}><span className="evidence-index">{String(index + 1).padStart(2, '0')}</span><LocalizedTextBlock text={item} /></article>)}</div></section>;
}

export function MisconceptionsPanel({ items }: { items: Array<{ misconception: LocalizedText; correction: LocalizedText }> }) {
  return <section className="lesson-section"><span className="eyebrow">Calibration</span><h2>Common misconceptions</h2><div className="misconception-grid">{items.map((item, index) => <article className="misconception-card" key={index}><div><span className="eyebrow">Misconception</span><LocalizedTextBlock text={item.misconception} /></div><div><span className="eyebrow">Correction</span><LocalizedTextBlock text={item.correction} /></div></article>)}</div></section>;
}

export function CareerPanel({ items }: { items: Array<{ role: string; classification: string; reason: LocalizedText }> }) {
  return <section className="lesson-section"><span className="eyebrow">Career relevance</span><h2>Where this foundation travels</h2><div className="career-table-wrap"><table className="technical-table career-table"><thead><tr><th>Role</th><th>Priority</th><th>Why it matters</th></tr></thead><tbody>{items.map((item) => <tr key={item.role}><th scope="row">{item.role}</th><td><span className="status-pill status-amber">{item.classification}</span></td><td><LocalizedPair text={item.reason} /></td></tr>)}</tbody></table></div></section>;
}

export function KnowledgeChecks({ items, lessonId }: { items: AssessmentItem[]; lessonId?: string }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  function isCorrect(item: AssessmentItem) {
    const answer = answers[item.id];
    if (item.type === 'numeric') return answer !== undefined && Math.abs(Number(answer) - Number(item.answer)) <= (item.tolerance ?? 0);
    return answer === String(item.answer);
  }
  return <section className="lesson-section" id="checks"><span className="eyebrow">Knowledge checks</span><h2>Pause and test the model</h2><div className="assessment-stack">{items.map((item, index) => <article className="assessment-item" key={item.id}><div className="assessment-number">0{index + 1}</div><div className="assessment-body"><LocalizedTextBlock text={item.prompt} />{item.type === 'numeric' ? <label className="numeric-answer">Answer<input type="number" value={answers[item.id] ?? ''} onChange={(event) => setAnswers((current) => ({ ...current, [item.id]: event.target.value }))} aria-label={`Answer for ${item.id}`} /><span>{item.unit}</span></label> : <div className="assessment-options">{item.options?.map((option) => <label key={option.id} className="assessment-option"><input type="radio" name={item.id} value={option.id} checked={answers[item.id] === option.id} onChange={(event) => setAnswers((current) => ({ ...current, [item.id]: event.target.value }))} /><LocalizedPair text={option.label} /></label>)}</div>}<div className="assessment-actions"><button className="button button-quiet" type="button" onClick={() => { const correct = isCorrect(item); setChecked((current) => ({ ...current, [item.id]: true })); if (lessonId) void saveQuizResult({ id: `${lessonId}:${item.id}:${Date.now()}`, lessonId, assessmentId: item.id, answer: item.type === 'numeric' ? Number(answers[item.id]) : answers[item.id], correct, submittedAt: new Date().toISOString() }).catch(() => undefined); }} disabled={answers[item.id] === undefined || answers[item.id] === ''}>Check answer</button>{checked[item.id] ? <span className={isCorrect(item) ? 'assessment-feedback is-correct' : 'assessment-feedback is-review'}>{isCorrect(item) ? 'Correct' : 'Review the explanation'}</span> : null}</div>{checked[item.id] ? <div className="assessment-explanation"><strong>Why</strong><LocalizedTextBlock text={item.explanation} /><span className="assessment-boundary">{item.gradingMode === 'automatic' ? 'Automatically checked against the stated answer and tolerance.' : 'Self-assessed; compare your reasoning with the explanation.'}</span></div> : null}</div></article>)}</div><p className="quiet-note">This is a learning check, not a certification or high-stakes examination.</p></section>;
}

export function FlashcardGrid({ cards, lessonId }: { cards: FlashcardRecord[]; lessonId?: string }) {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  return <section className="lesson-section"><span className="eyebrow">Revision deck</span><h2>Flashcards</h2><div className="flashcard-grid">{cards.map((card) => <button className={`flashcard ${revealed[card.id] ? 'is-revealed' : ''}`} type="button" key={card.id} onClick={() => { const next = !revealed[card.id]; setRevealed((current) => ({ ...current, [card.id]: next })); if (next && lessonId) void saveFlashcardReview(lessonId, card.id).catch(() => undefined); }} aria-pressed={Boolean(revealed[card.id])}><span className="eyebrow">{revealed[card.id] ? 'Answer' : 'Recall'}</span><span>{revealed[card.id] ? <LocalizedPair text={card.back} /> : <LocalizedPair text={card.front} />}</span><small>{revealed[card.id] ? 'Select to hide' : 'Select to reveal'}</small></button>)}</div></section>;
}

export function ReferencesPanel({ references }: { references: ReferenceRecord[] }) {
  return <section className="lesson-section references-panel" id="references"><span className="eyebrow">Evidence trail</span><h2>References</h2><div className="reference-list">{references.map((reference) => <article key={reference.id}><div className="reference-heading"><span className="status-pill status-cyan">{reference.reviewStatus}</span><span className="eyebrow">{reference.id}</span></div><h3>{reference.title}</h3><p>{reference.authority}</p><a href={reference.urlOrDoi} target="_blank" rel="noreferrer">Open source <span aria-hidden="true">↗</span></a><LocalizedTextBlock text={reference.scopeAndLimitations} /></article>)}</div></section>;
}

export function DatasetPanel({ datasets }: { datasets: DatasetRecord[] }) {
  return <section className="lesson-section dataset-panel" id="datasets"><span className="eyebrow">Observation dataset</span><h2>Read the measurement, keep the provenance</h2><div className="dataset-stack">{datasets.map((dataset) => <article className="dataset-card" key={dataset.id}><div className="reference-heading"><span className={`status-pill ${dataset.dataStatus === 'observed' ? 'status-teal' : 'status-amber'}`}>{dataset.dataStatus}</span><span className="eyebrow">{dataset.id}</span></div><h3><LocalizedPair text={dataset.title} /></h3><LocalizedTextBlock text={dataset.description} /><p className="dataset-provenance"><strong>Provenance:</strong> <LocalizedPair text={dataset.provenance} /></p><div className="technical-table-wrap"><table className="technical-table"><caption>{dataset.sourceCredit}</caption><thead><tr>{dataset.columns.map((column) => <th scope="col" key={column.id}><LocalizedPair text={column.label} />{column.unit ? ` / ${column.unit}` : ''}</th>)}</tr></thead><tbody>{dataset.rows.map((row) => <tr key={row.id}>{row.values.map((value, index) => index === 0 ? <th scope="row" key={`${row.id}-${index}`}>{value}</th> : <td key={`${row.id}-${index}`}>{value}</td>)}</tr>)}</tbody></table></div><div className="dataset-limitations"><strong>Use with care</strong><LocalizedList items={dataset.limitations} /></div><a href={dataset.sourceUrl} target="_blank" rel="noreferrer">Open source dataset or sample <span aria-hidden="true">↗</span></a></article>)}</div></section>;
}

export function ReviewBoundary({ status, notes, assumptions, limitations }: { status: string; notes: string; assumptions: LocalizedText[]; limitations: LocalizedText[] }) {
  return <section className="lesson-boundary"><div><span className="eyebrow">Review status</span><h2>{status}</h2><p>{notes}</p></div><div className="boundary-columns"><div><h3>Assumptions</h3><LocalizedList items={assumptions} /></div><div><h3>Limitations</h3><LocalizedList items={limitations} /></div></div></section>;
}
