import { useMemo, useState, type ReactNode } from 'react';
import type { LaboratoryParameter, LaboratoryRecord, LocalizedText } from '../content/types';
import { LocalizedPair } from './ContentText';

type LabValue = number | string;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const numberValue = (values: Record<string, LabValue>, id: string, fallback = 0) => {
  const value = Number(values[id]);
  return Number.isFinite(value) ? value : fallback;
};
const initialValues = (parameters: LaboratoryParameter[]) => Object.fromEntries(parameters.map((parameter) => [parameter.id, parameter.defaultValue]));

function LabField({ parameter, value, onChange }: { parameter: LaboratoryParameter; value: LabValue; onChange: (value: LabValue) => void }) {
  return <label className="math-lab-field"><span>{parameter.label.en} {parameter.unit ? `· ${parameter.unit}` : ''}</span>{parameter.type === 'select' ? <select value={String(value)} onChange={(event) => onChange(event.target.value)}>{parameter.options?.map((option) => <option value={option.value} key={option.value}>{option.label.en}</option>)}</select> : <input type="number" min={parameter.min} max={parameter.max} step={parameter.step} value={String(value)} onChange={(event) => onChange(Number(event.target.value))} />}</label>;
}

function DivingFrame({ lab, children }: { lab: LaboratoryRecord; children: ReactNode }) {
  return <section className="math-laboratory diving-laboratory" aria-labelledby={`${lab.id}-title`}><div className="math-lab-heading"><div><span className="eyebrow">Diving readiness laboratory</span><h3 id={`${lab.id}-title`}><LocalizedPair text={lab.title} /></h3></div><span className="status-pill status-amber">Educational model</span></div><p className="math-lab-purpose"><LocalizedPair text={lab.purpose} /></p><ol className="math-lab-instructions">{lab.instructions.map((instruction, index) => <li key={index}><LocalizedPair text={instruction} /></li>)}</ol>{children}<details className="model-boundary"><summary>Safety boundary</summary><ul><li><LocalizedPair text={lab.staticFallback} /></li>{lab.assumptions.map((item, index) => <li key={`a-${index}`}><LocalizedPair text={item} /></li>)}{lab.limitations.map((item, index) => <li key={`l-${index}`}><LocalizedPair text={item} /></li>)}</ul></details></section>;
}

function PressureVisualizer({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const depth = clamp(numberValue(values, 'depth', 10), 0, 50);
  const density = clamp(numberValue(values, 'density', 1025), 1000, 1040);
  const surfacePressure = clamp(numberValue(values, 'surfacePressure', 101.3), 95, 110);
  const gaugeKpa = density * 9.81 * depth / 1000;
  const absoluteKpa = gaugeKpa + surfacePressure;
  const level = depth / 50;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <DivingFrame lab={lab}><div className="diving-safety-note"><strong>Pressure boundary:</strong> this is a constant-density visual only. It does not establish a depth limit, gas plan, ascent instruction or medical decision.</div><div className="math-lab-workspace"><div className="math-lab-controls" role="group" aria-label="Diving pressure parameters">{lab.parameters.map((parameter) => <LabField key={parameter.id} parameter={parameter} value={values[parameter.id]} onChange={(value) => setValue(parameter.id, value)} />)}</div><div className="math-lab-visual"><svg className="diving-svg" viewBox="0 0 640 260" role="img" aria-label={`Educational pressure column at ${depth.toFixed(0)} metres with ${gaugeKpa.toFixed(1)} kilopascals gauge pressure`}><defs><linearGradient id={`${lab.id}-water`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="var(--color-cyan)" stopOpacity=".3" /><stop offset="1" stopColor="var(--color-abyss-deep)" /></linearGradient></defs><rect width="640" height="260" fill={`url(#${lab.id}-water)`} /><path d="M0 38 C120 28 210 48 320 36 S520 30 640 42" fill="none" stroke="var(--color-warm)" strokeWidth="2" /><path d="M52 52 V220 M52 220 H590" stroke="var(--line-strong)" /><path d="M52 96 H590 M52 140 H590 M52 184 H590" stroke="var(--line)" /><path d={`M80 58 Q210 ${78 + level * 14} 330 ${112 + level * 55} T560 ${198 + level * 8}`} fill="none" stroke="var(--color-cyan)" strokeWidth="4" /><line x1="52" y1={52 + level * 168} x2="590" y2={52 + level * 168} stroke="var(--color-amber)" strokeDasharray="6 5" /><circle cx="330" cy={52 + level * 168} r="10" fill="var(--color-warm)" stroke="var(--color-amber)" strokeWidth="3" /><text x="68" y="24" fill="var(--color-muted)" fontSize="12">surface reference / simplified column</text><text x="68" y="244" fill="var(--color-muted)" fontSize="11">{depth.toFixed(0)} m · {density.toFixed(0)} kg/m³ · p_g = {gaugeKpa.toFixed(1)} kPa</text><text x="438" y="244" fill="var(--color-amber)" fontSize="11">p_abs ≈ {absoluteKpa.toFixed(1)} kPa</text></svg><div className="diving-readout"><strong>p<sub>g</sub> = ρgh = {gaugeKpa.toFixed(1)} kPa gauge</strong><span>Illustrative absolute reference: {absoluteKpa.toFixed(1)} kPa.</span><small>Gas behavior, body response, equipment qualification, time and emergency planning are intentionally absent.</small></div></div></div></DivingFrame>;
}

function BuoyancyDemonstration({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const volume = Math.max(numberValue(values, 'volume', 0.5), 0.01);
  const mass = Math.max(numberValue(values, 'mass', 500), 0);
  const density = Math.max(numberValue(values, 'density', 1025), 1);
  const buoyant = density * volume * 9.81;
  const weight = mass * 9.81;
  const net = buoyant - weight;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <DivingFrame lab={lab}><div className="diving-safety-note"><strong>Static boundary:</strong> force balance is not trim, stability, ballast control, equipment selection or a diving instruction.</div><div className="math-lab-workspace"><div className="math-lab-controls" role="group" aria-label="Diving buoyancy parameters">{lab.parameters.map((parameter) => <LabField key={parameter.id} parameter={parameter} value={values[parameter.id]} onChange={(value) => setValue(parameter.id, value)} />)}</div><div className="math-lab-visual"><svg className="diving-svg" viewBox="0 0 640 260" role="img" aria-label={`Educational buoyancy model with ${buoyant.toFixed(0)} newtons buoyancy and ${weight.toFixed(0)} newtons weight`}><rect width="640" height="260" fill="color-mix(in srgb, var(--color-cyan) 12%, var(--color-abyss-deep))" /><path d="M0 75 C120 60 230 88 340 74 S520 64 640 78" fill="none" stroke="var(--color-warm)" strokeWidth="2" /><rect x="208" y="94" width="224" height="100" rx="24" fill="color-mix(in srgb, var(--color-amber) 25%, transparent)" stroke="var(--color-amber)" strokeWidth="3" /><path d={`M320 229 V${229 - clamp(buoyant / 70, 20, 125)}`} stroke="var(--color-cyan)" strokeWidth="6" markerEnd={`url(#${lab.id}-up)`} /><path d={`M360 66 V${66 + clamp(weight / 70, 20, 125)}`} stroke="var(--color-amber)" strokeWidth="6" markerEnd={`url(#${lab.id}-down)`} /><defs><marker id={`${lab.id}-up`} markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 8 L4 0 L8 8" fill="var(--color-cyan)" /></marker><marker id={`${lab.id}-down`} markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L4 8 L8 0" fill="var(--color-amber)" /></marker></defs><text x="24" y="28" fill="var(--color-muted)" fontSize="12">toy volume / static force sketch</text><text x="226" y="236" fill="var(--color-cyan)" fontSize="12">F_B {buoyant.toFixed(0)} N</text><text x="402" y="52" fill="var(--color-amber)" fontSize="12">W {weight.toFixed(0)} N</text><text x="24" y="250" fill="var(--color-muted)" fontSize="11">net sign: {net >= 0 ? 'upward' : 'downward'} · no dynamics</text></svg><div className="diving-readout"><strong>F<sub>net</sub> = {net.toFixed(1)} N</strong><span>F<sub>B</sub> = {buoyant.toFixed(1)} N · W = {weight.toFixed(1)} N</span><small>Real diving systems also involve trim, centres of mass/buoyancy, breathing gas, exposure protection, environment and training.</small></div></div></div></DivingFrame>;
}

const readinessItems: Record<string, LocalizedText[]> = {
  'survey-engineer': [
    { en: 'Role scope and whether water entry is actually required are written down.', hinglish: 'Role scope aur water entry actually required hai ya nahi, likha hua hai.' },
    { en: 'Vessel, deck, PPE, weather and communications induction is identified with the employer.', hinglish: 'Vessel, deck, PPE, weather aur communications induction employer ke saath identify ki gayi hai.' },
    { en: 'Instrument handling, data provenance and stop-work escalation owner are clear.', hinglish: 'Instrument handling, data provenance aur stop-work escalation owner clear hai.' },
    { en: 'Any swimming or scuba training is chosen through an accredited provider, not assumed from the job title.', hinglish: 'Swimming ya scuba training accredited provider se choose ki gayi hai, job title se assume nahi ki gayi.' },
  ],
  'rov-engineer': [
    { en: 'ROV role, launch/deck boundaries and marine induction are confirmed with the employer.', hinglish: 'ROV role, launch/deck boundaries aur marine induction employer ke saath confirm hain.' },
    { en: 'Electrical, battery, pressure-housing and tether hazards have a responsible technical owner.', hinglish: 'Electrical, battery, pressure-housing aur tether hazards ka responsible technical owner hai.' },
    { en: 'PPE, vessel transfer and offshore survival requirements are checked for the actual project.', hinglish: 'Actual project ke liye PPE, vessel transfer aur offshore survival requirements check hain.' },
    { en: 'Diving certification is not assumed unless the role explicitly includes supervised diving work.', hinglish: 'Diving certification assume nahi ki gayi jab tak role mein supervised diving work explicitly include na ho.' },
  ],
  'scientific-diver': [
    { en: 'The institution and its current scientific-diving safety manual are identified.', hinglish: 'Institution aur uska current scientific-diving safety manual identify hai.' },
    { en: 'Accredited in-water training, medical process and observed competencies are confirmed with the program.', hinglish: 'Accredited in-water training, medical process aur observed competencies program ke saath confirm hain.' },
    { en: 'Research objective, environmental hazards, team roles and equipment scope are reviewed by the supervisor.', hinglish: 'Research objective, environmental hazards, team roles aur equipment scope supervisor review karta hai.' },
    { en: 'No online checklist is used as authorization or as a substitute for the institution.', hinglish: 'Online checklist ko authorization ya institution ke substitute ke roop mein use nahi kiya gaya.' },
  ],
  'commercial-diver': [
    { en: 'The applicable jurisdiction, occupational qualification and employer competence system are identified.', hinglish: 'Applicable jurisdiction, occupational qualification aur employer competence system identify hain.' },
    { en: 'Medical fitness, job-specific training and supervisor responsibilities are handled by the responsible program.', hinglish: 'Medical fitness, job-specific training aur supervisor responsibilities responsible program handle karta hai.' },
    { en: 'The current safe-practice manual, equipment assurance and project hazards are available to the team.', hinglish: 'Current safe-practice manual, equipment assurance aur project hazards team ke liye available hain.' },
    { en: 'Recreational certification is not treated as a commercial-diving qualification.', hinglish: 'Recreational certification ko commercial-diving qualification nahi samjha gaya.' },
  ],
  'expedition-support': [
    { en: 'Travel, vessel, PPE, sea-survival and medical-document requirements are checked with the expedition lead.', hinglish: 'Travel, vessel, PPE, sea-survival aur medical-document requirements expedition lead ke saath check hain.' },
    { en: 'Fatigue, seasickness, hydration and communication concerns have a non-punitive escalation path.', hinglish: 'Fatigue, seasickness, hydration aur communication concerns ke liye non-punitive escalation path hai.' },
    { en: 'Equipment, data, waste and environmental responsibilities are assigned before departure.', hinglish: 'Equipment, data, waste aur environmental responsibilities departure se pehle assigned hain.' },
    { en: 'Practical survival or escape training is completed only at an approved supervised centre when required.', hinglish: 'Practical survival ya escape training required hone par approved supervised centre mein complete ki gayi hai.' },
  ],
};

function ReadinessChecklist({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const role = String(values.role ?? 'survey-engineer');
  const items = readinessItems[role] ?? readinessItems['survey-engineer'];
  const completed = useMemo(() => items.filter((_, index) => checked[`${role}-${index}`]).length, [checked, items, role]);
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <DivingFrame lab={lab}><div className="diving-safety-note"><strong>Preparation boundary:</strong> checked items show discussion or evidence to gather; they do not grant a qualification, medical clearance, job eligibility or dive authorization.</div><div className="diving-readiness-layout"><div className="math-lab-controls" role="group" aria-label="Career readiness role selector">{lab.parameters.map((parameter) => <LabField key={parameter.id} parameter={parameter} value={values[parameter.id]} onChange={(value) => setValue(parameter.id, value)} />)}</div><fieldset className="diving-checklist"><legend>Topics to verify with the responsible program</legend>{items.map((item, index) => { const id = `${role}-${index}`; return <label key={id}><input type="checkbox" checked={Boolean(checked[id])} onChange={(event) => setChecked((current) => ({ ...current, [id]: event.target.checked }))} /><span><LocalizedPair text={item} /></span></label>; })}</fieldset></div><div className="diving-readiness-result"><strong>{completed}/{items.length} preparation topics checked</strong><span>Next owner: employer, institution, accredited provider or qualified clinician — depending on the topic.</span></div></DivingFrame>;
}

export function DivingLaboratory({ lab }: { lab: LaboratoryRecord }) {
  if (lab.kind === 'dive-pressure-visualizer') return <PressureVisualizer lab={lab} />;
  if (lab.kind === 'dive-buoyancy-demonstration') return <BuoyancyDemonstration lab={lab} />;
  return <ReadinessChecklist lab={lab} />;
}
