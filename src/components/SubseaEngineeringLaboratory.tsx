import { useMemo, useState, type ReactNode } from 'react';
import type { LaboratoryParameter, LaboratoryRecord } from '../content/types';
import { LocalizedPair } from './ContentText';

type LabValue = number | string;

const initialValues = (parameters: LaboratoryParameter[]): Record<string, LabValue> => Object.fromEntries(parameters.map((parameter) => [parameter.id, parameter.defaultValue]));
const numberValue = (values: Record<string, LabValue>, id: string, fallback: number) => {
  const value = Number(values[id]);
  return Number.isFinite(value) ? value : fallback;
};

function Field({ parameter, value, onChange }: { parameter: LaboratoryParameter; value: LabValue; onChange: (value: LabValue) => void }) {
  return <label className="math-lab-field"><span>{parameter.label.en} {parameter.unit ? `(${parameter.unit})` : ''}</span>{parameter.type === 'select' ? <select value={String(value)} onChange={(event) => onChange(event.target.value)}>{parameter.options?.map((option) => <option key={option.value} value={option.value}>{option.label.en}</option>)}</select> : <input type="number" min={parameter.min} max={parameter.max} step={parameter.step} value={String(value)} onChange={(event) => onChange(Number(event.target.value))} />}</label>;
}

function SubseaFrame({ lab, children }: { lab: LaboratoryRecord; children: ReactNode }) {
  return <section className="math-laboratory subsea-laboratory" aria-labelledby={`${lab.id}-title`}><div className="math-lab-heading"><div><span className="eyebrow">Interactive subsea engineering laboratory</span><h3 id={`${lab.id}-title`}><LocalizedPair text={lab.title} /></h3></div><span className="status-pill status-teal">Educational model</span></div><p className="math-lab-purpose"><LocalizedPair text={lab.purpose} /></p><ol className="math-lab-instructions">{lab.instructions.map((instruction, index) => <li key={index}><LocalizedPair text={instruction} /></li>)}</ol>{children}<details className="model-boundary"><summary>Laboratory boundary</summary><ul><li><LocalizedPair text={lab.staticFallback} /></li>{lab.assumptions.map((item, index) => <li key={`a-${index}`}><LocalizedPair text={item} /></li>)}{lab.limitations.map((item, index) => <li key={`l-${index}`}><LocalizedPair text={item} /></li>)}</ul></details></section>;
}

function RouteSurveyScenario({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const lengthKm = Math.max(numberValue(values, 'routeLength', 2.5), 0);
  const widthM = Math.max(numberValue(values, 'corridorWidth', 120), 1);
  const spacingM = Math.max(numberValue(values, 'lineSpacing', 60), 1);
  const mode = String(values.mode ?? 'geophysical');
  const lineCount = Math.ceil(widthM / spacingM) + 1;
  const areaKm2 = lengthKm * widthM / 1000;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  const lines = useMemo(() => Array.from({ length: Math.min(lineCount, 12) }, (_, index) => 82 + index * 42), [lineCount]);
  return <SubseaFrame lab={lab}><div className="math-lab-workspace subsea-lab-workspace"><div className="math-lab-controls">{lab.parameters.map((parameter) => <Field key={parameter.id} parameter={parameter} value={values[parameter.id]} onChange={(value) => setValue(parameter.id, value)} />)}</div><div className="math-lab-visual"><svg className="math-lab-svg subsea-route-svg" viewBox="0 0 640 280" role="img" aria-label="Illustrative subsea route survey corridor with parallel lines"><rect x="60" y="52" width="520" height="168" rx="8" fill="var(--color-abyss-deep)" stroke="var(--line-strong)" />{lines.map((x, index) => <line key={x} x1={x} y1="62" x2={x} y2="210" stroke={index < lineCount ? 'var(--color-cyan)' : 'var(--line)'} strokeWidth={index === Math.floor(lines.length / 2) ? 3 : 1.5} strokeDasharray="7 6" />)}<path d="M74 132 H566" stroke="var(--color-amber)" strokeWidth="5" strokeLinecap="round" />{[112,212,312,412,512].map((x, index) => <circle key={x} cx={x} cy={132 + Math.sin(index) * 6} r="5" fill={index / 5 < .75 ? 'var(--color-teal)' : 'var(--color-warm)'} />)}<text x="72" y="30" className="lab-label">{mode} survey mode · illustrative corridor</text><text x="72" y="248" className="lab-label">{lineCount} teaching lines · {areaKm2.toFixed(3)} km² corridor area</text></svg><div className="math-lab-result"><strong>Coverage sketch: {lineCount} parallel lines</strong><p>Using the teaching relation <code>N = ceil(W / s) + 1</code>, a {widthM.toFixed(0)} m corridor with {spacingM.toFixed(0)} m line spacing gives a planning count. Corridor area is <code>L × W = {areaKm2.toFixed(3)} km²</code>.</p><small>This is a synthetic route-survey exercise. It is not an installation route, geophysical specification, permit submission, cable burial decision or navigation plan.</small></div></div></div></SubseaFrame>;
}

function InfrastructureInspection({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const asset = String(values.asset ?? 'pipeline');
  const lengthM = Math.max(numberValue(values, 'length', 1000), 0);
  const observations = Math.max(numberValue(values, 'observations', 24), 0);
  const flaggedRate = Math.min(Math.max(numberValue(values, 'flaggedRate', .125), 0), 1);
  const flagged = observations * flaggedRate;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <SubseaFrame lab={lab}><div className="math-lab-workspace subsea-lab-workspace"><div className="math-lab-controls">{lab.parameters.map((parameter) => <Field key={parameter.id} parameter={parameter} value={values[parameter.id]} onChange={(value) => setValue(parameter.id, value)} />)}</div><div className="math-lab-visual"><svg className="math-lab-svg subsea-inspection-svg" viewBox="0 0 640 280" role="img" aria-label={`Illustrative ${asset} inspection with a remotely operated vehicle`}><path d="M64 158 Q170 136 276 158 T500 148" fill="none" stroke="var(--color-amber)" strokeWidth="12" /><path d={`M94 ${(lengthM % 150) + 58} V148`} stroke="var(--color-cyan)" strokeWidth="4" strokeDasharray="6 5" /><rect x="64" y="44" width="74" height="32" rx="6" fill="var(--color-teal)" fillOpacity=".55" stroke="var(--color-warm)" /><path d="M78 76 l-10 18 M124 76 l10 18" stroke="var(--color-warm)" strokeWidth="3" />{[170,260,350,440].map((x, index) => <circle key={x} cx={x} cy="154" r={index < Math.min(4, Math.ceil(flaggedRate * 4)) ? 8 : 4} fill={index < Math.min(4, Math.ceil(flaggedRate * 4)) ? 'var(--color-danger)' : 'var(--color-cyan)'} />)}<text x="72" y="28" className="lab-label">ROV visual / sonar evidence pass · {asset}</text><text x="72" y="236" className="lab-label">{lengthM.toFixed(0)} m inspected · {observations.toFixed(0)} observations · review flags are not defects</text></svg><div className="math-lab-result"><strong>{flagged.toFixed(2)} teaching flags expected</strong><p>The illustrative rate <code>f = n_flag / n_total</code> gives <code>{observations.toFixed(0)} × {flaggedRate.toFixed(3)} = {flagged.toFixed(2)}</code> flagged observations. A flag starts a review trail; it is not a failure probability, integrity verdict or repair instruction.</p><small>Real inspection scopes require asset history, sensor suitability, positioning, competent review, approved procedures, environmental limits and client/regulatory context.</small></div></div></div></SubseaFrame>;
}

export function SubseaEngineeringLaboratory({ lab }: { lab: LaboratoryRecord }) {
  return lab.kind === 'route-survey-scenario' ? <RouteSurveyScenario lab={lab} /> : <InfrastructureInspection lab={lab} />;
}
