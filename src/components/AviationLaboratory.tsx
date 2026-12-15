import { useState, type ReactNode } from 'react';
import { LocalizedPair } from './ContentText';
import type { LaboratoryParameter, LaboratoryRecord } from '../content/types';

type LabValue = number | string;

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const initialValues = (parameters: LaboratoryParameter[]) => Object.fromEntries(parameters.map((parameter) => [parameter.id, parameter.defaultValue])) as Record<string, LabValue>;

function Field({ parameter, value, onChange }: { parameter: LaboratoryParameter; value: LabValue; onChange: (value: LabValue) => void }) {
  return <label className="aviation-lab-field"><span>{parameter.label.en}{parameter.unit ? ` · ${parameter.unit}` : ''}</span>{parameter.type === 'select' ? <select value={String(value)} onChange={(event) => onChange(event.target.value)}>{parameter.options?.map((option) => <option key={option.value} value={option.value}>{option.label.en}</option>)}</select> : <input type="number" min={parameter.min} max={parameter.max} step={parameter.step} value={String(value)} onChange={(event) => onChange(Number(event.target.value))} />}</label>;
}

function Controls({ lab, values, setValue }: { lab: LaboratoryRecord; values: Record<string, LabValue>; setValue: (id: string, value: LabValue) => void }) {
  return <div className="aviation-lab-controls" role="group" aria-label="Aviation laboratory controls">{lab.parameters.map((parameter) => <Field key={parameter.id} parameter={parameter} value={values[parameter.id]} onChange={(value) => setValue(parameter.id, value)} />)}</div>;
}

function Frame({ lab, children }: { lab: LaboratoryRecord; children: ReactNode }) {
  return <section className="aviation-laboratory" aria-labelledby={`${lab.id}-title`}><div className="aviation-lab-heading"><div><span className="eyebrow">Aviation laboratory</span><h3 id={`${lab.id}-title`}><LocalizedPair text={lab.title} /></h3></div><span className="status-pill status-amber">Educational model</span></div><p className="aviation-lab-purpose"><LocalizedPair text={lab.purpose} /></p><ol className="aviation-lab-instructions">{lab.instructions.map((instruction, index) => <li key={index}><LocalizedPair text={instruction} /></li>)}</ol>{children}<details className="model-boundary"><summary>Model boundary</summary><ul><li><LocalizedPair text={lab.staticFallback} /></li>{lab.assumptions.map((item, index) => <li key={`a-${index}`}><LocalizedPair text={item} /></li>)}{lab.limitations.map((item, index) => <li key={`l-${index}`}><LocalizedPair text={item} /></li>)}</ul></details></section>;
}

function Readout({ rows, warning }: { rows: Array<[string, string]>; warning: string }) {
  return <div className="aviation-lab-readout">{rows.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}<p className="aviation-lab-warning">{warning}</p></div>;
}

function ForcesLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const mass = Number(values.mass) || 0; const speed = Number(values.speed) || 0; const area = Number(values.area) || 0; const cl = Number(values.cl) || 0; const cd = Number(values.cd) || 0;
  const q = 0.5 * 1.225 * speed ** 2; const lift = q * area * cl; const drag = q * area * cd; const weight = mass * 9.81;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <Frame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="aviation-lab-grid"><svg className="aviation-lab-svg" viewBox="0 0 360 220" role="img" aria-label="Schematic four-forces diagram"><rect width="360" height="220" rx="14" fill="color-mix(in srgb, var(--color-cyan) 9%, transparent)" /><path d="M115 120 L185 86 L255 120 L185 154 Z" fill="var(--color-surface-raised)" stroke="var(--color-warm)" strokeWidth="2" /><path d="M185 86 V34" stroke="var(--color-teal)" strokeWidth="5" /><path d="M185 34 l-8 14 h16 z" fill="var(--color-teal)" /><path d="M185 154 V200" stroke="var(--color-amber)" strokeWidth="5" /><path d="M185 200 l-8-14 h16 z" fill="var(--color-amber)" /><path d="M115 120 H34" stroke="var(--color-danger)" strokeWidth="5" /><path d="M34 120 l14-8 v16 z" fill="var(--color-danger)" /><path d="M255 120 H326" stroke="var(--color-cyan)" strokeWidth="5" /><path d="M326 120 l-14-8 v16 z" fill="var(--color-cyan)" /><text x="196" y="30" fill="var(--color-teal)" fontSize="11">lift {lift.toFixed(0)} N</text><text x="196" y="214" fill="var(--color-amber)" fontSize="11">weight {weight.toFixed(0)} N</text><text x="8" y="108" fill="var(--color-danger)" fontSize="11">drag {drag.toFixed(0)} N</text><text x="274" y="108" fill="var(--color-cyan)" fontSize="11">thrust proxy</text></svg><Readout rows={[["Dynamic pressure", `${q.toFixed(1)} Pa`], ["Lift proxy", `${lift.toFixed(1)} N`], ["Drag proxy", `${drag.toFixed(1)} N`], ["Lift − weight", `${(lift - weight).toFixed(1)} N`]]} warning="A balanced or unbalanced toy vector sum is not an aircraft performance, trim or safety result." /></div></Frame>;
}

function AirfoilLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const angle = Number(values.angle) || 0; const camber = Number(values.camber) || 0;
  const attached = angle <= 10; const cl = attached ? 0.25 + 0.1 * angle + camber * 4 : clamp(1.25 - (angle - 10) * 0.16 + camber * 2, -0.4, 1.4);
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <Frame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="aviation-lab-grid"><svg className="aviation-lab-svg" viewBox="0 0 360 220" role="img" aria-label="Schematic airfoil and flow"><rect width="360" height="220" rx="14" fill="color-mix(in srgb, var(--color-teal) 9%, transparent)" /><path d={`M60 119 Q150 ${103 - camber * 160} 300 118 Q150 142 60 119 Z`} fill="var(--color-surface-raised)" stroke="var(--color-warm)" strokeWidth="3" /><path d="M24 86 C92 66 166 82 336 72 M24 112 C120 104 206 110 336 104 M24 148 C122 160 214 156 336 166" fill="none" stroke="var(--color-cyan)" strokeWidth="2" strokeDasharray="8 6" /><line x1="60" y1="119" x2={300 + angle * 1.8} y2={118 - angle * 1.8} stroke="var(--color-amber)" strokeWidth="2" strokeDasharray="4 4" /><path d="M74 119 A30 30 0 0 1 102 107" fill="none" stroke="var(--color-amber)" strokeWidth="2" /><text x="18" y="28" fill="var(--color-muted)" fontSize="11">relative flow → pressure distribution → force vector</text><text x="18" y="202" fill="var(--color-muted)" fontSize="11">angle {angle.toFixed(0)}° · {attached ? 'attached-flow proxy' : 'turnover / separation proxy'}</text></svg><Readout rows={[["Lift coefficient proxy", cl.toFixed(2)], ["Camber proxy", camber.toFixed(2)], ["Flow label", attached ? "limited attached-flow range" : "simplified separation range"]]} warning="Real airfoil polars depend on Reynolds number, Mach number, geometry, roughness and test method." /></div></Frame>;
}

function InstrumentsLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const q = Math.max(0, Number(values.dynamicPressure) || 0); const density = Math.max(0.01, Number(values.density) || 1); const speed = Math.sqrt((2 * q) / density);
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <Frame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="aviation-lab-grid"><svg className="aviation-lab-svg" viewBox="0 0 360 220" role="img" aria-label="Pitot-static measurement path"><rect width="360" height="220" rx="14" fill="color-mix(in srgb, var(--color-amber) 8%, transparent)" /><path d="M30 112 H120 M120 112 V74 H190 M120 112 V150 H190 M190 74 H300 M190 150 H300" fill="none" stroke="var(--color-cyan)" strokeWidth="5" /><circle cx="120" cy="112" r="11" fill="var(--color-warm)" /><rect x="248" y="54" width="72" height="34" rx="5" fill="var(--color-surface-raised)" stroke="var(--color-teal)" /><rect x="248" y="132" width="72" height="34" rx="5" fill="var(--color-surface-raised)" stroke="var(--color-amber)" /><text x="36" y="96" fill="var(--color-muted)" fontSize="11">airflow</text><text x="256" y="76" fill="var(--color-teal)" fontSize="10">total p</text><text x="256" y="154" fill="var(--color-amber)" fontSize="10">static p</text><text x="18" y="202" fill="var(--color-muted)" fontSize="11">Δp → q → speed estimate</text></svg><Readout rows={[["Dynamic pressure", `${q.toFixed(1)} Pa`], ["Density", `${density.toFixed(3)} kg/m³`], ["Speed proxy", `${speed.toFixed(2)} m/s`]]} warning="This is a pressure relation, not a cockpit display, airworthiness test or maintenance procedure." /></div></Frame>;
}

function ControlsLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const force = Number(values.force) || 0; const arm = Number(values.arm) || 0; const axis = String(values.axis ?? 'pitch'); const moment = force * arm;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <Frame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="aviation-lab-grid"><svg className="aviation-lab-svg" viewBox="0 0 360 220" role="img" aria-label="Schematic aircraft axes and control surface"><rect width="360" height="220" rx="14" fill="color-mix(in srgb, var(--color-cyan) 8%, transparent)" /><path d="M74 112 H286 M180 46 V178" stroke="var(--line-strong)" strokeWidth="2" strokeDasharray="6 5" /><path d="M88 112 L180 82 L272 112 L180 142 Z" fill="var(--color-surface-raised)" stroke="var(--color-warm)" strokeWidth="2" /><path d={axis === 'pitch' ? 'M140 88 L220 88' : axis === 'roll' ? 'M102 112 L258 112' : 'M178 92 L178 132'} stroke="var(--color-amber)" strokeWidth="8" strokeLinecap="round" /><path d="M180 46 l-8 14 h16 z M286 112 l-14-8 v16 z" fill="var(--color-teal)" /><text x="18" y="28" fill="var(--color-muted)" fontSize="11">selected axis: {axis} · centre of gravity is the reference</text><text x="18" y="202" fill="var(--color-muted)" fontSize="11">force {force.toFixed(0)} N × arm {arm.toFixed(1)} m = {moment.toFixed(1)} N·m</text></svg><Readout rows={[["Axis", axis], ["Moment proxy", `${moment.toFixed(1)} N·m`], ["Direction", moment >= 0 ? "positive convention" : "negative convention"]]} warning="A moment proxy does not predict handling qualities, actuator authority or autopilot response." /></div></Frame>;
}

function SimulatorLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const speed = Number(values.speed) || 0; const angle = Number(values.angle) || 0; const throttle = Number(values.throttle) || 0; const pitch = Number(values.pitch) || 0;
  const q = 0.5 * 1.225 * speed ** 2; const cl = angle <= 10 ? 0.25 + angle * 0.1 : clamp(1.25 - (angle - 10) * 0.16, -0.4, 1.4); const lift = q * 10 * cl; const drag = q * 10 * (0.045 + Math.max(0, angle) ** 2 * 0.001); const weight = 1200 * 9.81; const thrust = throttle * 4500; const vertical = lift - weight + pitch * 180; const tendency = vertical > 350 ? 'qualitative climb tendency' : vertical < -350 ? 'qualitative descent tendency' : 'near-balanced vertical proxy';
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <Frame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="aviation-lab-grid"><svg className="aviation-lab-svg" viewBox="0 0 360 220" role="img" aria-label="Simplified educational flight principles trajectory"><rect width="360" height="220" rx="14" fill="color-mix(in srgb, var(--color-cyan) 9%, transparent)" /><path d="M30 174 H330" stroke="var(--line-strong)" strokeWidth="2" /><path d={`M48 156 Q150 ${156 - clamp(vertical / 60, -80, 80)} 310 ${150 - clamp(vertical / 40, -100, 100)}`} fill="none" stroke="var(--color-cyan)" strokeWidth="4" /><path d="M120 132 l30 -10 28 10 -28 10 z" fill="var(--color-surface-raised)" stroke="var(--color-warm)" strokeWidth="2" /><text x="18" y="28" fill="var(--color-muted)" fontSize="11">qualitative state → force proxy → tendency</text><text x="18" y="202" fill="var(--color-muted)" fontSize="11">no terrain • no weather • no controls • no real-time state</text></svg><Readout rows={[["Lift proxy", `${lift.toFixed(0)} N`], ["Drag proxy", `${drag.toFixed(0)} N`], ["Thrust proxy", `${thrust.toFixed(0)} N`], ["Tendency", tendency]]} warning="This is not certified flight training, a flight model, an autopilot, a route planner or a UAV operating aid." /></div></Frame>;
}

export function AviationLaboratory({ lab }: { lab: LaboratoryRecord }) {
  if (lab.kind === 'aerodynamic-forces') return <ForcesLab lab={lab} />;
  if (lab.kind === 'airfoil') return <AirfoilLab lab={lab} />;
  if (lab.kind === 'flight-instruments') return <InstrumentsLab lab={lab} />;
  if (lab.kind === 'control-surfaces') return <ControlsLab lab={lab} />;
  return <SimulatorLab lab={lab} />;
}
