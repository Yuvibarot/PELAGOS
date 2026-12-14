import { useMemo, useState, type ReactNode } from 'react';
import type { LaboratoryParameter, LaboratoryRecord } from '../content/types';
import { LocalizedPair } from './ContentText';

type LabValue = number | string;

const initialValues = (parameters: LaboratoryParameter[]) => Object.fromEntries(parameters.map((parameter) => [parameter.id, parameter.defaultValue]));

function Field({ parameter, value, onChange }: { parameter: LaboratoryParameter; value: LabValue; onChange: (value: LabValue) => void }) {
  return <label className="ai-lab-field"><span>{parameter.label.en}{parameter.unit ? ` · ${parameter.unit}` : ''}</span>{parameter.type === 'select' ? <select value={String(value)} onChange={(event) => onChange(event.target.value)}>{parameter.options?.map((option) => <option key={option.value} value={option.value}>{option.label.en}</option>)}</select> : <input type="number" min={parameter.min} max={parameter.max} step={parameter.step} value={String(value)} onChange={(event) => onChange(Number(event.target.value))} />}</label>;
}

function AIFrame({ lab, children }: { lab: LaboratoryRecord; children: ReactNode }) {
  return <section className="ai-laboratory" aria-labelledby={`${lab.id}-title`}><div className="ai-lab-heading"><div><span className="eyebrow">Marine AI laboratory</span><h3 id={`${lab.id}-title`}><LocalizedPair text={lab.title} /></h3></div><span className="status-pill status-cyan">Educational model</span></div><p className="ai-lab-purpose"><LocalizedPair text={lab.purpose} /></p><ol className="ai-lab-instructions">{lab.instructions.map((instruction, index) => <li key={index}><LocalizedPair text={instruction} /></li>)}</ol>{children}<details className="model-boundary"><summary>Model boundary</summary><ul><li><LocalizedPair text={lab.staticFallback} /></li>{lab.assumptions.map((item, index) => <li key={`a-${index}`}><LocalizedPair text={item} /></li>)}{lab.limitations.map((item, index) => <li key={`l-${index}`}><LocalizedPair text={item} /></li>)}</ul></details></section>;
}

function Controls({ lab, values, setValue }: { lab: LaboratoryRecord; values: Record<string, LabValue>; setValue: (id: string, value: LabValue) => void }) {
  return <div className="ai-lab-controls" role="group" aria-label="Marine AI laboratory controls">{lab.parameters.map((parameter) => <Field key={parameter.id} parameter={parameter} value={values[parameter.id]} onChange={(value) => setValue(parameter.id, value)} />)}</div>;
}

function ClassificationLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const threshold = Number(values.threshold) || 0.5;
  const points = [{ x: 0.72, y: 0.82, label: 'water' }, { x: 0.68, y: 0.65, label: 'water' }, { x: 0.31, y: 0.28, label: 'sediment' }, { x: 0.77, y: 0.77, label: 'water' }, { x: 0.27, y: 0.35, label: 'sediment' }, { x: 0.74, y: 0.61, label: 'water' }, { x: 0.22, y: 0.2, label: 'sediment' }];
  const predicted = points.map((point) => point.x >= threshold ? 'water' : 'sediment');
  const correct = predicted.filter((label, index) => label === points[index].label).length;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <AIFrame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="ai-lab-grid"><svg className="ai-lab-svg" viewBox="0 0 360 220" role="img" aria-label="Toy labelled feature space with threshold"><path d="M42 20V188H340" stroke="var(--line-strong)" /><path d="M42 146H340M42 104H340M42 62H340" stroke="var(--line)" /><path d={`M${42 + threshold * 298} 20V188`} stroke="var(--color-amber)" strokeDasharray="5 5" strokeWidth="3" />{points.map((point, index) => <circle key={index} cx={42 + point.x * 298} cy={188 - point.y * 150} r="7" fill={point.label === 'water' ? 'var(--color-cyan)' : 'var(--color-amber)'} stroke={predicted[index] === point.label ? 'var(--color-teal)' : 'var(--color-danger)'} strokeWidth="3" />)}<text x="45" y="211" fill="var(--color-muted)" fontSize="11">blue ratio →</text><text x="10" y="28" fill="var(--color-muted)" fontSize="11" transform="rotate(-90 10 28)">feature 2</text></svg><div className="ai-lab-readout"><span className="eyebrow">Toy evaluation</span><strong>{correct}/{points.length} correct</strong><p>Threshold {threshold.toFixed(2)} separates a teaching label, not a marine class.</p><p className="ai-lab-warning">A row split can hide site, dive or image-sequence leakage.</p></div></div></AIFrame>;
}

function ObjectDetectionLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const overlap = Number(values.overlap) || 0.6;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  const predictedWidth = 72 + overlap * 68;
  return <AIFrame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="ai-lab-grid"><svg className="ai-lab-svg" viewBox="0 0 360 220" role="img" aria-label="Toy object detection boxes"><rect x="24" y="24" width="312" height="170" rx="8" fill="color-mix(in srgb, var(--color-cyan) 18%, transparent)" /><circle cx="178" cy="106" r="34" fill="var(--color-amber)" fillOpacity=".45" /><rect x="104" y="66" width="148" height="82" fill="none" stroke="var(--color-teal)" strokeWidth="3" strokeDasharray="7 5" /><rect x="108" y="72" width={predictedWidth} height="74" fill="none" stroke="var(--color-danger)" strokeWidth="3" /><text x="112" y="60" fill="var(--color-teal)" fontSize="11">reference</text><text x="112" y="164" fill="var(--color-danger)" fontSize="11">prediction</text></svg><div className="ai-lab-readout"><span className="eyebrow">Intersection over Union</span><strong>{overlap.toFixed(2)}</strong><p>IoU describes box overlap with a declared reference annotation.</p><p className="ai-lab-warning">It does not prove species identity, object importance or safe operation.</p></div></div></AIFrame>;
}

function ImageEnhancementLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const turbidity = Number(values.turbidity) || 0;
  const contrast = Number(values.contrast) || 1;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <AIFrame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="ai-enhancement-compare"><div><span className="eyebrow">Raw appearance proxy</span><svg className="ai-lab-svg" viewBox="0 0 260 150" role="img" aria-label="Toy turbid underwater image"><rect width="260" height="150" fill="var(--color-abyss-deep)" /><circle cx="125" cy="74" r="34" fill="var(--color-amber)" fillOpacity={Math.max(.15, .55 - turbidity * .3)} /><path d="M20 120 Q100 70 180 120 T260 110" fill="none" stroke="var(--color-cyan)" strokeOpacity={Math.max(.15, 1 - turbidity)} strokeWidth="5" /><text x="15" y="22" fill="var(--color-muted)" fontSize="11">visibility proxy: {(1 - turbidity).toFixed(2)}</text></svg></div><div><span className="eyebrow">Transformed appearance</span><svg className="ai-lab-svg" viewBox="0 0 260 150" role="img" aria-label="Toy enhanced underwater image"><rect width="260" height="150" fill={`color-mix(in srgb, var(--color-abyss-deep) ${Math.round(100 - turbidity * 55)}%, var(--color-cyan))`} /><circle cx="125" cy="74" r="34" fill="var(--color-amber)" fillOpacity={Math.min(1, .45 * contrast)} /><path d="M20 120 Q100 70 180 120 T260 110" fill="none" stroke="var(--color-cyan)" strokeOpacity={Math.min(1, (1 - turbidity) * contrast)} strokeWidth="5" /><text x="15" y="22" fill="var(--color-muted)" fontSize="11">contrast factor: {contrast.toFixed(2)}</text></svg></div></div><p className="ai-lab-warning">Enhancement changes appearance; it does not restore unmeasured information or validate a species/target label.</p></AIFrame>;
}

function AnomalyDetectionLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const threshold = Number(values.threshold) || 2;
  const points = [10, 10.4, 10.2, 10.1, 10, 10.3, 10.2, 15.7, 10.4, 10.5];
  const baseline = 10.25;
  const spread = .25;
  const flagged = points.filter((point) => Math.abs(point - baseline) > threshold * spread).length;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <AIFrame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="ai-lab-grid"><svg className="ai-lab-svg" viewBox="0 0 420 220" role="img" aria-label="Toy sensor anomaly time series"><path d="M36 22V190H402" stroke="var(--line-strong)" /><path d={`M36 ${112 - threshold * 12}H402M36 ${112 + threshold * 12}H402`} stroke="var(--color-amber)" strokeDasharray="5 5" />{points.map((point, index) => { const x = 48 + index * 36; const y = 172 - (point - 9.5) * 28; const isFlag = Math.abs(point - baseline) > threshold * spread; return <circle key={index} cx={x} cy={y} r={isFlag ? 7 : 5} fill={isFlag ? 'var(--color-danger)' : 'var(--color-cyan)'} />; })}<text x="42" y="210" fill="var(--color-muted)" fontSize="11">time →</text><text x="10" y="34" fill="var(--color-muted)" fontSize="11">value</text></svg><div className="ai-lab-readout"><span className="eyebrow">Investigation queue</span><strong>{flagged} flagged point{flagged === 1 ? '' : 's'}</strong><p>Baseline = {baseline.toFixed(2)}; threshold = {threshold.toFixed(2)}σ teaching units.</p><p className="ai-lab-warning">A flag is not a diagnosis. Check calibration, missingness, environment and independent observations.</p></div></div></AIFrame>;
}

function ModelEvaluationLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const metric = String(values.metric ?? 'balanced');
  const counts = { tp: 8, tn: 6, fp: 2, fn: 4 };
  const precision = counts.tp / (counts.tp + counts.fp);
  const recall = counts.tp / (counts.tp + counts.fn);
  const f1 = (2 * precision * recall) / (precision + recall);
  const balanced = ((counts.tp / (counts.tp + counts.fn)) + (counts.tn / (counts.tn + counts.fp))) / 2;
  const score = metric === 'precision' ? precision : metric === 'recall' ? recall : metric === 'f1' ? f1 : balanced;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <AIFrame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="ai-metric-card"><span className="eyebrow">{metric} · toy held-out set</span><strong>{score.toFixed(2)}</strong><div className="ai-confusion-grid"><span>TP {counts.tp}</span><span>FP {counts.fp}</span><span>FN {counts.fn}</span><span>TN {counts.tn}</span></div><p>Report the denominator, split unit, class balance, calibration and uncertainty alongside this score.</p><p className="ai-lab-warning">No metric authorizes autonomous navigation or an operational marine decision.</p></div></AIFrame>;
}

type Cell = [number, number];
const key = (cell: Cell) => `${cell[0]}-${cell[1]}`;

function shortestPath(blocked: Set<string>, size = 8): Cell[] {
  const start: Cell = [0, 0]; const goal: Cell = [size - 1, size - 1]; const queue: Cell[] = [start]; const previous = new Map<string, string | null>([[key(start), null]]);
  while (queue.length) {
    const current = queue.shift() as Cell;
    if (key(current) === key(goal)) break;
    for (const [dr, dc] of [[1, 0], [0, 1], [-1, 0], [0, -1]] as Cell[]) {
      const next: Cell = [current[0] + dr, current[1] + dc]; const nextKey = key(next);
      if (next[0] < 0 || next[1] < 0 || next[0] >= size || next[1] >= size || blocked.has(nextKey) || previous.has(nextKey)) continue;
      previous.set(nextKey, key(current)); queue.push(next);
    }
  }
  if (!previous.has(key(goal))) return [];
  const path: Cell[] = []; let cursor: string | null = key(goal);
  while (cursor) { const [row, col] = cursor.split('-').map(Number); path.unshift([row, col]); cursor = previous.get(cursor) ?? null; }
  return path;
}

function PathPlanningLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const density = Number(values.obstacles) || 0;
  const blocked = useMemo(() => { const cells = new Set<string>(); for (let row = 0; row < 8; row += 1) for (let col = 0; col < 8; col += 1) if (!(row === 0 && col === 0) && !(row === 7 && col === 7) && ((row * 11 + col * 7) % 100) / 100 < density) cells.add(`${row}-${col}`); return cells; }, [density]);
  const path = useMemo(() => shortestPath(blocked), [blocked]);
  const pathKeys = new Set(path.map(key));
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <AIFrame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="ai-path-layout"><div className="ai-grid-board" role="img" aria-label="Toy obstacle grid with proposed path">{Array.from({ length: 64 }, (_, index) => { const row = Math.floor(index / 8); const col = index % 8; const cellKey = `${row}-${col}`; const isStart = row === 0 && col === 0; const isGoal = row === 7 && col === 7; return <span key={cellKey} className={isStart ? 'is-start' : isGoal ? 'is-goal' : blocked.has(cellKey) ? 'is-blocked' : pathKeys.has(cellKey) ? 'is-path' : ''}>{isStart ? 'S' : isGoal ? 'G' : ''}</span>; })}</div><div className="ai-lab-readout"><span className="eyebrow">Planner proposal</span><strong>{path.length ? `${path.length - 1} grid moves` : 'No path'}</strong><p>{blocked.size} blocked cells at {(density * 100).toFixed(0)}% toy density.</p><p className="ai-lab-warning">This grid is not a vehicle model. It has no bathymetry, dynamics, collision assurance, communications, energy model or human authority; it is not safe for autonomous vehicle operation.</p></div></div></AIFrame>;
}

export function AIMarineLaboratory({ lab }: { lab: LaboratoryRecord }) {
  if (lab.kind === 'ai-classification') return <ClassificationLab lab={lab} />;
  if (lab.kind === 'ai-object-detection') return <ObjectDetectionLab lab={lab} />;
  if (lab.kind === 'ai-image-enhancement') return <ImageEnhancementLab lab={lab} />;
  if (lab.kind === 'ai-anomaly-detection') return <AnomalyDetectionLab lab={lab} />;
  if (lab.kind === 'ai-model-evaluation') return <ModelEvaluationLab lab={lab} />;
  return <PathPlanningLab lab={lab} />;
}
