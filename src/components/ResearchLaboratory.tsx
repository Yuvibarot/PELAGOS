import { useMemo, useState, type ReactNode } from 'react';
import type { LaboratoryParameter, LaboratoryRecord } from '../content/types';
import { LocalizedPair } from './ContentText';

type LabValue = number | string;

const initialValues = (parameters: LaboratoryParameter[]) => Object.fromEntries(parameters.map((parameter) => [parameter.id, parameter.defaultValue]));

function Field({ parameter, value, onChange }: { parameter: LaboratoryParameter; value: LabValue; onChange: (value: LabValue) => void }) {
  return <label className="math-lab-field"><span>{parameter.label.en}{parameter.unit ? ` · ${parameter.unit}` : ''}</span>{parameter.type === 'select' ? <select value={String(value)} onChange={(event) => onChange(event.target.value)}>{parameter.options?.map((option) => <option key={option.value} value={option.value}>{option.label.en}</option>)}</select> : <input type="number" min={parameter.min} max={parameter.max} step={parameter.step} value={String(value)} onChange={(event) => onChange(Number(event.target.value))} />}</label>;
}

function ResearchFrame({ lab, children }: { lab: LaboratoryRecord; children: ReactNode }) {
  return <section className="math-laboratory research-laboratory" aria-labelledby={`${lab.id}-title`}><div className="math-lab-heading"><div><span className="eyebrow">Scientific research laboratory</span><h3 id={`${lab.id}-title`}><LocalizedPair text={lab.title} /></h3></div><span className="status-pill status-cyan">Educational model</span></div><p className="math-lab-purpose"><LocalizedPair text={lab.purpose} /></p><ol className="math-lab-instructions">{lab.instructions.map((instruction, index) => <li key={index}><LocalizedPair text={instruction} /></li>)}</ol>{children}<details className="model-boundary"><summary>Research boundary</summary><ul><li><LocalizedPair text={lab.staticFallback} /></li>{lab.assumptions.map((item, index) => <li key={`a-${index}`}><LocalizedPair text={item} /></li>)}{lab.limitations.map((item, index) => <li key={`l-${index}`}><LocalizedPair text={item} /></li>)}</ul></details></section>;
}

const glossary = [
  ['bias', 'A systematic influence that shifts a result away from the target quantity.', 'Systematic influence jo result ko target quantity se shift karta hai.'],
  ['confounder', 'A variable related to an apparent exposure and outcome that can distort an association.', 'Aisa variable jo apparent exposure aur outcome se related hokar association distort kar sakta hai.'],
  ['metadata', 'Context describing what data mean, how they were made and how they may be reused.', 'Data ka meaning, creation aur reuse context describe karne wali information.'],
  ['provenance', 'The origin, transformation and custody history of a data item.', 'Data item ka origin, transformation aur custody history.'],
  ['replication', 'Repeated or independent work used to assess how stable a finding is.', 'Finding kitni stable hai assess karne ke liye repeated ya independent work.'],
  ['uncertainty', 'Information about the range or limits within which a reported quantity should be interpreted.', 'Reported quantity ko kis range ya limit mein interpret karna hai uski information.'],
  ['research permit', 'Authorization for a defined activity, place, species or resource under a relevant authority.', 'Relevant authority ke under defined activity, place, species ya resource ka authorization.'],
  ['FAIR', 'Findable, Accessible, Interoperable and Reusable data principles with responsible constraints.', 'Responsible constraints ke saath Findable, Accessible, Interoperable aur Reusable data principles.'],
  ['hypothesis', 'A provisional explanation or prediction that can be challenged by evidence.', 'Evidence se challenge ki ja sakne wali provisional explanation ya prediction.'],
  ['interdisciplinary', 'Work that combines multiple disciplines while making interfaces and assumptions explicit.', 'Multiple disciplines ko combine karna aur interfaces/assumptions explicit rakhna.'],
];

function Glossary({ lab }: { lab: LaboratoryRecord }) {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => glossary.filter(([term, definition, definitionHi]) => `${term} ${definition} ${definitionHi}`.toLowerCase().includes(query.trim().toLowerCase())), [query]);
  return <ResearchFrame lab={lab}><div className="research-glossary-tools"><label className="equipment-search"><span className="eyebrow">Search scientific terms</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try metadata, bias, permit…" aria-label="Search scientific glossary" /></label><p className="quiet-note" aria-live="polite">{filtered.length} of {glossary.length} terms shown · Definitions are teaching summaries.</p></div><div className="research-glossary-grid">{filtered.map(([term, definition, definitionHi]) => <article className="research-glossary-card" key={term}><span className="eyebrow">Term</span><h4>{term}</h4><p>{definition}</p><p className="hinglish-note">{definitionHi}</p></article>)}</div></ResearchFrame>;
}

function PaperReadingWorkspace({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const [checked, setChecked] = useState<string[]>([]);
  const section = String(values.section ?? 'abstract');
  const prompts: Record<string, string[]> = {
    abstract: ['What is the question or claim?', 'What population, region or dataset is in scope?', 'Which conclusion is directly supported?'],
    methods: ['What was measured and with which instrument or source?', 'How were sampling, exclusions and uncertainty handled?', 'Could another qualified reader reproduce the method?'],
    results: ['Which figure or table carries the result?', 'Are units, sample count and uncertainty visible?', 'What alternative explanation remains?'],
    discussion: ['Which interpretation goes beyond the measured result?', 'What limitation do the authors state?', 'What next observation would reduce uncertainty?'],
  };
  const items = prompts[section] ?? prompts.abstract;
  const toggle = (prompt: string) => setChecked((current) => current.includes(prompt) ? current.filter((item) => item !== prompt) : [...current, prompt]);
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <ResearchFrame lab={lab}><div className="research-paper-boundary"><strong>Private-paper boundary:</strong> this workspace keeps the checklist local. It does not upload a manuscript, call an external AI service or decide whether a paper is correct.</div><div className="research-workspace-grid"><div className="math-lab-controls" role="group" aria-label="Paper reading section">{lab.parameters.map((parameter) => <Field key={parameter.id} parameter={parameter} value={values[parameter.id]} onChange={(value) => setValue(parameter.id, value)} />)}</div><fieldset className="research-prompt-list"><legend>{section} reading prompts</legend>{items.map((prompt) => <label key={prompt}><input type="checkbox" checked={checked.includes(prompt)} onChange={() => toggle(prompt)} /><span>{prompt}</span></label>)}</fieldset></div><div className="research-readout"><strong>{checked.length}/{items.length} prompts recorded for this section</strong><span>Next note: record the citation, evidence location, uncertainty and what the paper does not establish.</span></div></ResearchFrame>;
}

function ExperimentPlanning({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const design = String(values.design ?? 'observational');
  const replicates = Number(values.replicates) || 1;
  const variables = Number(values.variables) || 1;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  const designNote = design === 'controlled' ? 'Name the assigned factor, comparison group, control and exclusion rule.' : design === 'time-series' ? 'Name the time support, sampling interval, missing-data rule and drift check.' : 'Name the accessible population, sampling frame, confounders and coverage limits.';
  return <ResearchFrame lab={lab}><div className="research-planning-boundary"><strong>Design boundary:</strong> this tool produces a study conversation, not a power calculation, ethics approval, sampling permit or field protocol.</div><div className="research-workspace-grid"><div className="math-lab-controls" role="group" aria-label="Experiment planning parameters">{lab.parameters.map((parameter) => <Field key={parameter.id} parameter={parameter} value={values[parameter.id]} onChange={(value) => setValue(parameter.id, value)} />)}</div><div className="research-plan-card"><span className="eyebrow">Current design prompt</span><h4>{design.replace('-', ' ')}</h4><p>{designNote}</p><div className="research-plan-metrics"><div><strong>{replicates}</strong><span>toy replicates</span></div><div><strong>{variables}</strong><span>measured variables</span></div><div><strong>{replicates * variables}</strong><span>planning cells</span></div></div><ul><li>State the claim before looking at the result.</li><li>Record likely bias and what would weaken the claim.</li><li>Declare units, metadata, uncertainty and responsible review owner.</li></ul></div></div></ResearchFrame>;
}

function ExpeditionPlanner({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const objective = String(values.objective ?? 'water-column');
  const stations = Number(values.stations) || 1;
  const days = Number(values.days) || 1;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  const objectiveDetails: Record<string, { instruments: string; roles: string; product: string }> = {
    'water-column': { instruments: 'CTD, water sampler, oxygen or optical sensor', roles: 'physical oceanographer · instrument specialist · data steward', product: 'profile table + metadata + uncertainty note' },
    seabed: { instruments: 'multibeam, side-scan, camera or sediment sampler', roles: 'mapping scientist · vehicle team · GIS/data manager', product: 'annotated observation map + evidence log' },
    biodiversity: { instruments: 'camera, sampler, eDNA workflow or taxonomy guide', roles: 'ecologist · imaging/data specialist · local partner', product: 'observation catalogue + responsible-sharing note' },
  };
  const detail = objectiveDetails[objective] ?? objectiveDetails['water-column'];
  return <ResearchFrame lab={lab}><div className="research-planning-boundary"><strong>Expedition boundary:</strong> this is a science storyboard. It does not provide a route, speed, weather window, port clearance, launch sequence, watch plan or vessel authorization.</div><div className="research-workspace-grid"><div className="math-lab-controls" role="group" aria-label="Educational expedition planning parameters">{lab.parameters.map((parameter) => <Field key={parameter.id} parameter={parameter} value={values[parameter.id]} onChange={(value) => setValue(parameter.id, value)} />)}</div><div className="research-expedition-board"><span className="eyebrow">Shared evidence plan</span><h4>{objective.replace('-', ' ')} · {stations} stations · {days} planning days</h4><div className="research-plan-flow"><span>objective</span><span>instrument</span><span>roles</span><span>metadata</span><span>report</span></div><dl><div><dt>Possible instruments</dt><dd>{detail.instruments}</dd></div><div><dt>Interdisciplinary handoff</dt><dd>{detail.roles}</dd></div><div><dt>Educational output</dt><dd>{detail.product}</dd></div></dl><small>Real operations remain with the vessel/platform operator, project institution, responsible investigators, authorities and current procedures.</small></div></div></ResearchFrame>;
}

export function ResearchLaboratory({ lab }: { lab: LaboratoryRecord }) {
  if (lab.kind === 'research-glossary') return <Glossary lab={lab} />;
  if (lab.kind === 'paper-reading-workspace') return <PaperReadingWorkspace lab={lab} />;
  if (lab.kind === 'experiment-planning') return <ExperimentPlanning lab={lab} />;
  return <ExpeditionPlanner lab={lab} />;
}
