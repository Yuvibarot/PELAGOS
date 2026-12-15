import { useState, type ReactNode } from 'react';
import { LocalizedPair } from './ContentText';
import type { LaboratoryParameter, LaboratoryRecord } from '../content/types';

type LabValue = number | string;

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const initialValues = (parameters: LaboratoryParameter[]) => Object.fromEntries(parameters.map((parameter) => [parameter.id, parameter.defaultValue])) as Record<string, LabValue>;

function Field({ parameter, value, onChange }: { parameter: LaboratoryParameter; value: LabValue; onChange: (value: LabValue) => void }) {
  return <label className="space-lab-field"><span>{parameter.label.en}{parameter.unit ? ` · ${parameter.unit}` : ''}</span>{parameter.type === 'select' ? <select value={String(value)} onChange={(event) => onChange(event.target.value)}>{parameter.options?.map((option) => <option key={option.value} value={option.value}>{option.label.en}</option>)}</select> : <input type="number" min={parameter.min} max={parameter.max} step={parameter.step} value={String(value)} onChange={(event) => onChange(Number(event.target.value))} />}</label>;
}

function Controls({ lab, values, setValue }: { lab: LaboratoryRecord; values: Record<string, LabValue>; setValue: (id: string, value: LabValue) => void }) {
  return <div className="space-lab-controls" role="group" aria-label="Space laboratory controls">{lab.parameters.map((parameter) => <Field key={parameter.id} parameter={parameter} value={values[parameter.id]} onChange={(value) => setValue(parameter.id, value)} />)}</div>;
}

function Frame({ lab, children }: { lab: LaboratoryRecord; children: ReactNode }) {
  return <section className="space-laboratory" aria-labelledby={`${lab.id}-title`}><div className="space-lab-heading"><div><span className="eyebrow">Space exploration laboratory</span><h3 id={`${lab.id}-title`}><LocalizedPair text={lab.title} /></h3></div><span className="status-pill status-cyan">Educational model</span></div><p className="space-lab-purpose"><LocalizedPair text={lab.purpose} /></p><ol className="space-lab-instructions">{lab.instructions.map((instruction, index) => <li key={index}><LocalizedPair text={instruction} /></li>)}</ol>{children}<details className="model-boundary"><summary>Model boundary</summary><ul><li><LocalizedPair text={lab.staticFallback} /></li>{lab.assumptions.map((item, index) => <li key={`a-${index}`}><LocalizedPair text={item} /></li>)}{lab.limitations.map((item, index) => <li key={`l-${index}`}><LocalizedPair text={item} /></li>)}</ul></details></section>;
}

function Readout({ rows, warning }: { rows: Array<[string, string]>; warning: string }) {
  return <div className="space-lab-readout">{rows.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}<p className="space-lab-warning">{warning}</p></div>;
}

function OrbitalMechanicsLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const altitude = Number(values.altitude) || 0;
  const radiusKm = 6371 + altitude;
  const radiusM = radiusKm * 1000;
  const speed = Math.sqrt(3.986e14 / radiusM);
  const periodMinutes = (2 * Math.PI * Math.sqrt(radiusM ** 3 / 3.986e14)) / 60;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <Frame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="space-lab-grid"><svg className="space-lab-svg" viewBox="0 0 360 220" role="img" aria-label="Schematic circular satellite orbit"><circle cx="180" cy="110" r="46" fill="color-mix(in srgb, var(--color-amber) 28%, transparent)" stroke="var(--color-warm)" strokeWidth="2" /><ellipse cx="180" cy="110" rx="132" ry="74" fill="none" stroke="var(--color-cyan)" strokeWidth="3" /><circle cx={180 + Math.cos(altitude / 36000 * Math.PI * 2) * 132} cy={110 + Math.sin(altitude / 36000 * Math.PI * 2) * 74} r="9" fill="var(--color-teal)" /><path d="M180 110 H312" stroke="var(--line-strong)" strokeDasharray="5 5" /><text x="158" y="114" fill="var(--color-warm)" fontSize="11">Earth</text><text x="216" y="28" fill="var(--color-muted)" fontSize="11">r = {radiusKm.toFixed(0)} km</text><text x="18" y="202" fill="var(--color-muted)" fontSize="11">circular two-body teaching sketch</text></svg><Readout rows={[["Orbital radius", `${radiusKm.toFixed(0)} km`], ["Speed estimate", `${(speed / 1000).toFixed(2)} km/s`], ["Period estimate", `${periodMinutes.toFixed(1)} min`]]} warning="This is not an ephemeris, launch-window tool, conjunction assessment or navigation aid." /></div></Frame>;
}

function CoverageLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const altitude = Number(values.altitude) || 0;
  const swath = Number(values.swath) || 0;
  const inclination = Number(values.inclination) || 0;
  const proxy = clamp(20 + inclination * 0.35 + swath * 0.045 + 180 / Math.max(1, altitude / 100), 0, 100);
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <Frame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="space-lab-grid"><svg className="space-lab-svg" viewBox="0 0 360 220" role="img" aria-label="Schematic satellite coverage footprint"><ellipse cx="180" cy="116" rx="135" ry="68" fill="color-mix(in srgb, var(--color-cyan) 12%, transparent)" stroke="var(--color-cyan)" /><path d={`M48 116 Q180 ${82 - inclination * 0.25} 312 116`} fill="none" stroke="var(--color-amber)" strokeWidth="4" /><path d="M120 66 Q180 116 240 166 M90 82 Q180 116 270 148" fill="none" stroke="var(--color-teal)" strokeOpacity=".72" strokeWidth="8" /><circle cx="180" cy="116" r="16" fill="var(--color-amber)" fillOpacity=".48" /><text x="155" y="121" fill="var(--color-warm)" fontSize="11">target</text><text x="18" y="28" fill="var(--color-muted)" fontSize="11">orbit track + local footprint proxy</text><text x="18" y="202" fill="var(--color-muted)" fontSize="11">not geographic coverage or tasking</text></svg><Readout rows={[["Coverage proxy", `${proxy.toFixed(0)} / 100`], ["Track inclination", `${inclination.toFixed(0)}°`], ["Swath input", `${swath.toFixed(0)} km`]]} warning="The proxy omits clouds, terrain, pointing, revisit, latency, access and constellation phasing." /></div></Frame>;
}

function AttitudeControlLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const torque = Number(values.torque) || 0;
  const inertia = Math.max(0.1, Number(values.inertia) || 1);
  const error = Number(values.error) || 0;
  const acceleration = torque / inertia;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <Frame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="space-lab-grid"><svg className="space-lab-svg" viewBox="0 0 360 220" role="img" aria-label="Schematic spacecraft attitude control"><path d="M72 110 H288 M180 42 V178" stroke="var(--line-strong)" strokeDasharray="6 5" /><rect x="126" y="78" width="108" height="64" rx="10" fill="var(--color-surface-raised)" stroke="var(--color-warm)" strokeWidth="2" transform={`rotate(${clamp(error, -25, 25)} 180 110)`} /><path d="M180 110 L${258 + clamp(torque * 18, -45, 45)} 110" stroke="var(--color-cyan)" strokeWidth="5" /><path d={`M${258 + clamp(torque * 18, -45, 45)} 110 l-14 -8 v16 z`} fill="var(--color-cyan)" /><text x="18" y="28" fill="var(--color-muted)" fontSize="11">sensor estimate → torque → pointing response</text><text x="18" y="202" fill="var(--color-muted)" fontSize="11">single-axis rigid-body educational sketch</text></svg><Readout rows={[["Applied torque", `${torque.toFixed(2)} N·m`], ["Angular acceleration", `${acceleration.toFixed(4)} rad/s²`], ["Pointing error", `${error.toFixed(0)}°`]]} warning="This is not a control law, actuator command, safe-mode procedure or pointing certification." /></div></Frame>;
}

function PlanetaryMissionLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const architecture = String(values.architecture ?? 'rover');
  const delay = Number(values.delay) || 0;
  const power = Number(values.power) || 0;
  const autonomy = Number(values.autonomy) || 0;
  const delayLabel = delay >= 600 ? 'strong delay constraint' : delay >= 60 ? 'meaningful delay' : 'shorter delay proxy';
  const resource = clamp(power / 10 + autonomy * 30, 0, 100);
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <Frame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="space-lab-grid"><svg className="space-lab-svg" viewBox="0 0 360 220" role="img" aria-label="Schematic planetary mission architecture"><circle cx="72" cy="150" r="34" fill="var(--color-amber)" fillOpacity=".38" stroke="var(--color-warm)" /><path d="M104 145 Q180 82 256 112" fill="none" stroke="var(--color-cyan)" strokeWidth="3" strokeDasharray="6 5" /><rect x="250" y="86" width="72" height="48" rx="8" fill="var(--color-surface-raised)" stroke="var(--color-teal)" /><circle cx={architecture === 'orbiter' ? 286 : 182} cy={architecture === 'orbiter' ? 56 : 112} r="12" fill="var(--color-teal)" /><text x="42" y="155" fill="var(--color-warm)" fontSize="11">planet</text><text x="260" y="112" fill="var(--color-warm)" fontSize="10">relay / ground</text><text x="18" y="28" fill="var(--color-muted)" fontSize="11">science • power • delay • autonomy</text><text x="18" y="202" fill="var(--color-muted)" fontSize="11">concept architecture, not mission operations</text></svg><Readout rows={[["Architecture", architecture], ["Communication", delayLabel], ["Resource proxy", `${resource.toFixed(0)} / 100`], ["Power input", `${power.toFixed(0)} W`]]} warning="No landing guidance, rover route, command sequence, hazard map or autonomous-vehicle safety result is produced." /></div></Frame>;
}

export function SpaceLaboratory({ lab }: { lab: LaboratoryRecord }) {
  if (lab.kind === 'orbital-mechanics') return <OrbitalMechanicsLab lab={lab} />;
  if (lab.kind === 'satellite-coverage') return <CoverageLab lab={lab} />;
  if (lab.kind === 'attitude-control') return <AttitudeControlLab lab={lab} />;
  return <PlanetaryMissionLab lab={lab} />;
}
