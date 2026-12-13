import { useMemo, useState, type ReactNode } from 'react';
import type { LaboratoryParameter, LaboratoryRecord } from '../content/types';
import { LocalizedPair } from './ContentText';

type LabValue = number | string;

const vessels = [
  { name: 'OceanXplorer', category: 'Exploration + media', status: 'Operational', evidence: 'OceanX describes a research, exploration and media platform with mobile labs, mapping systems, ROVs and submersibles.', source: 'OceanX official vessel profile' },
  { name: 'Falkor (too)', category: 'Global research vessel', status: 'Operational', evidence: 'Schmidt Ocean Institute describes a global research vessel with laboratories, acoustics, launch systems and technology-development support.', source: 'Schmidt Ocean Institute official vessel information' },
  { name: 'R/V Atlantis', category: 'Deep-submergence support', status: 'Operational', evidence: 'WHOI describes Atlantis as a Navy-owned vessel operated for the oceanographic community, with labs, winches, cranes, navigation, communications and support for Alvin.', source: 'WHOI official vessel profile' },
  { name: 'ORV Sagar Nidhi', category: 'Indian research vessel', status: 'Operational', evidence: 'NIOT and MoES documents identify Sagar Nidhi as a research vessel used for ocean science, technology demonstration and scientific equipment operations.', source: 'NIOT / MoES official documentation' },
  { name: 'NOAA Ship Okeanos Explorer', category: 'Telepresence exploration', status: 'Operational', evidence: 'NOAA describes a mapping and ROV exploration ship whose expedition data and video can connect shipboard work with scientists on shore.', source: 'NOAA Ocean Exploration official vessel profile' },
  { name: 'Sagar Kanya', category: 'Oceanographic research', status: 'Operational', evidence: 'MoES identifies Sagar Kanya among India’s ocean research vessels; exact equipment and current status must be checked against current official records.', source: 'MoES official infrastructure report' },
  { name: 'Research vessel deck technician', category: 'Role', status: 'Career', evidence: 'Coordinates safe, documented handling of wires, frames, winches, cranes and over-the-side science equipment with the bridge and science teams.', source: 'PELAGOS role synthesis; verify local employer requirements' },
  { name: 'Marine technician', category: 'Role', status: 'Career', evidence: 'Connects instruments, power, data paths, calibration evidence and maintenance records across an expedition.', source: 'PELAGOS role synthesis; verify local employer requirements' },
  { name: 'Expedition coordinator', category: 'Role', status: 'Career', evidence: 'Aligns science objectives, ship time, weather windows, permits, personnel, equipment and data handoffs.', source: 'PELAGOS role synthesis; verify local employer requirements' },
];

const spaces = [
  { id: 'bridge', label: 'Bridge', detail: 'Navigation, watchkeeping, communications and command decisions live here. A simplified tour does not replace a bridge familiarisation or watchkeeping process.' },
  { id: 'labs', label: 'Science labs', detail: 'Wet, dry, chemical, biological or electronics spaces turn samples and sensor streams into traceable observations.' },
  { id: 'deck', label: 'Working deck', detail: 'The working deck hosts launch and recovery equipment, staging and controlled handling areas. Real operations require local procedures and competent personnel.' },
  { id: 'control', label: 'Control room', detail: 'A control room may join sonar, vehicle, winch, telemetry and data displays so teams can coordinate an experiment.' },
  { id: 'hangar', label: 'Vehicle hangar', detail: 'A hangar supports inspection, preparation and storage for boats, ROVs or other mission systems; it is not a public-access room by default.' },
];

function initialValues(parameters: LaboratoryParameter[]): Record<string, LabValue> {
  return Object.fromEntries(parameters.map((parameter) => [parameter.id, parameter.defaultValue]));
}

function numberValue(values: Record<string, LabValue>, id: string, fallback: number) {
  const value = Number(values[id]);
  return Number.isFinite(value) ? value : fallback;
}

function Field({ parameter, value, onChange }: { parameter: LaboratoryParameter; value: LabValue; onChange: (value: LabValue) => void }) {
  return <label className="math-lab-field"><span>{parameter.label.en} {parameter.unit ? `(${parameter.unit})` : ''}</span>{parameter.type === 'select' ? <select value={String(value)} onChange={(event) => onChange(event.target.value)}>{parameter.options?.map((option) => <option key={option.value} value={option.value}>{option.label.en}</option>)}</select> : <input type="number" min={parameter.min} max={parameter.max} step={parameter.step} value={String(value)} onChange={(event) => onChange(Number(event.target.value))} />}</label>;
}

function MaritimeFrame({ lab, children }: { lab: LaboratoryRecord; children: ReactNode }) {
  return <section className="math-laboratory maritime-laboratory" aria-labelledby={`${lab.id}-title`}><div className="math-lab-heading"><div><span className="eyebrow">Interactive maritime laboratory</span><h3 id={`${lab.id}-title`}><LocalizedPair text={lab.title} /></h3></div><span className="status-pill status-teal">Educational model</span></div><p className="math-lab-purpose"><LocalizedPair text={lab.purpose} /></p><ol className="math-lab-instructions">{lab.instructions.map((instruction, index) => <li key={index}><LocalizedPair text={instruction} /></li>)}</ol>{children}<details className="model-boundary"><summary>Laboratory boundary</summary><ul><li><LocalizedPair text={lab.staticFallback} /></li>{lab.assumptions.map((item, index) => <li key={`a-${index}`}><LocalizedPair text={item} /></li>)}{lab.limitations.map((item, index) => <li key={`l-${index}`}><LocalizedPair text={item} /></li>)}</ul></details></section>;
}

function VesselEncyclopedia({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const [query, setQuery] = useState('');
  const category = String(values.category ?? 'All');
  const filtered = useMemo(() => vessels.filter((vessel) => (category === 'All' || vessel.category === category) && `${vessel.name} ${vessel.category} ${vessel.status} ${vessel.evidence}`.toLowerCase().includes(query.trim().toLowerCase())), [category, query]);
  const categories = ['All', ...Array.from(new Set(vessels.map((vessel) => vessel.category)))];
  return <MaritimeFrame lab={lab}><div className="maritime-encyclopedia-tools"><label className="equipment-search"><span className="eyebrow">Search vessels and roles</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try Atlantis, bridge, technician…" aria-label="Search research vessels and maritime roles" /></label><label className="math-lab-field"><span>Category</span><select value={category} onChange={(event) => setValues((current) => ({ ...current, category: event.target.value }))}>{categories.map((item) => <option key={item} value={item}>{item}</option>)}</select></label></div><p className="quiet-note" aria-live="polite">{filtered.length} of {vessels.length} records shown · Evidence is source-scoped; role summaries are not job requirements.</p><div className="maritime-catalog-grid">{filtered.map((vessel) => <article className="maritime-catalog-card" key={vessel.name}><span className="eyebrow">{vessel.category}</span><h4>{vessel.name}</h4><span className="status-pill status-cyan">{vessel.status}</span><p>{vessel.evidence}</p><small>{vessel.source}</small></article>)}</div></MaritimeFrame>;
}

function VesselCrossSection({ lab }: { lab: LaboratoryRecord }) {
  const [selected, setSelected] = useState('bridge');
  const current = spaces.find((space) => space.id === selected) ?? spaces[0];
  return <MaritimeFrame lab={lab}><div className="maritime-tour-layout"><div className="maritime-tour-controls" role="list" aria-label="Vessel spaces">{spaces.map((space) => <button key={space.id} type="button" className={`button button-quiet ${selected === space.id ? 'is-active' : ''}`} onClick={() => setSelected(space.id)}>{space.label}</button>)}</div><div className="maritime-tour-visual"><svg className="maritime-tour-svg" viewBox="0 0 720 300" role="img" aria-label={`Simplified vessel cross-section with ${current.label} highlighted`}><path d="M70 125 H650 L588 226 Q580 242 548 248 H150 Q112 244 98 222 Z" fill="color-mix(in srgb, var(--color-cyan) 18%, var(--color-abyss-deep))" stroke="var(--color-cyan)" strokeWidth="3" /><path d="M112 125 H610 M130 166 H600 M150 207 H582" stroke="var(--line-strong)" strokeWidth="2" /><rect x="470" y="70" width="110" height="55" rx="5" fill={selected === 'bridge' ? 'var(--color-amber)' : 'var(--color-surface-raised)'} fillOpacity=".65" stroke="var(--color-warm)" /><rect x="285" y="136" width="155" height="30" rx="5" fill={selected === 'labs' ? 'var(--color-amber)' : 'var(--color-surface-raised)'} fillOpacity=".65" stroke="var(--color-warm)" /><rect x="170" y="92" width="230" height="32" rx="5" fill={selected === 'deck' ? 'var(--color-amber)' : 'var(--color-surface-raised)'} fillOpacity=".65" stroke="var(--color-warm)" /><rect x="465" y="169" width="105" height="38" rx="5" fill={selected === 'control' ? 'var(--color-amber)' : 'var(--color-surface-raised)'} fillOpacity=".65" stroke="var(--color-warm)" /><rect x="165" y="170" width="95" height="37" rx="5" fill={selected === 'hangar' ? 'var(--color-amber)' : 'var(--color-surface-raised)'} fillOpacity=".65" stroke="var(--color-warm)" /><text className="lab-label" x="490" y="101">bridge</text><text className="lab-label" x="336" y="157">labs</text><text className="lab-label" x="255" y="112">working deck</text><text className="lab-label" x="480" y="193">control</text><text className="lab-label" x="184" y="193">hangar</text><path d="M536 70 V38 M536 38 h52" stroke="var(--color-warm)" /><path d="M588 34 l-8 -5 m8 5 l-8 5" stroke="var(--color-warm)" /><text className="lab-label" x="68" y="35">simplified side / cross-section view · not a general arrangement drawing</text></svg><div className="math-lab-result"><strong>{current.label}</strong><p>{current.detail}</p><small>Real vessels vary by class, mission, flag, refit and operator. Use official plans and onboard induction for real work.</small></div></div></div></MaritimeFrame>;
}

function BridgeNavigation({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const speed = Math.max(numberValue(values, 'speed', 12), 0.1);
  const distance = Math.max(numberValue(values, 'distance', 120), 0);
  const heading = numberValue(values, 'heading', 90);
  const contactRange = Math.max(numberValue(values, 'contactRange', 6), 0);
  const transitHours = distance / speed;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  const bearingRadians = (heading - 90) * Math.PI / 180;
  return <MaritimeFrame lab={lab}><div className="math-lab-workspace maritime-lab-workspace"><div className="math-lab-controls">{lab.parameters.map((parameter) => <Field key={parameter.id} parameter={parameter} value={values[parameter.id]} onChange={(value) => setValue(parameter.id, value)} />)}</div><div className="math-lab-visual"><svg className="math-lab-svg maritime-bridge-svg" viewBox="0 0 640 300" role="img" aria-label="Conceptual bridge display with heading line and radar contact"><circle cx="320" cy="150" r="96" fill="color-mix(in srgb, var(--color-cyan) 8%, transparent)" stroke="var(--line-strong)" /><path d="M320 42 V258 M212 150 H428" stroke="var(--line)" strokeDasharray="4 6" /><path d={`M320 150 L${320 + Math.cos(bearingRadians) * 90} ${150 + Math.sin(bearingRadians) * 90}`} stroke="var(--color-amber)" strokeWidth="4" /><circle cx={320 + Math.cos(bearingRadians) * Math.min(contactRange * 10, 88)} cy={150 + Math.sin(bearingRadians) * Math.min(contactRange * 10, 88)} r="7" fill="var(--color-warm)" /><text className="lab-label" x="300" y="24">N</text><text className="lab-label" x="430" y="155">E</text><text className="lab-label" x="296" y="282">S</text><text className="lab-label" x="192" y="155">W</text><text className="lab-label" x="18" y="25">conceptual radar / AIS awareness display</text><text className="lab-label" x="18" y="288">bearing {heading.toFixed(0)}° · contact range {contactRange.toFixed(1)} nm</text></svg><div className="math-lab-result"><strong>{distance.toFixed(1)} nautical miles at {speed.toFixed(1)} knots ≈ {transitHours.toFixed(2)} hours</strong><p>Because a knot is one nautical mile per hour, this is a unit-consistent planning exercise. Port/starboard, radar and AIS require context, watchkeeping and official procedures.</p><small>This simulator is not navigation guidance, a collision-avoidance display or a bridge-training system.</small></div></div></div></MaritimeFrame>;
}

function DeckEquipment({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const stage = String(values.stage ?? 'Plan');
  const lineSpeed = numberValue(values, 'lineSpeed', 2);
  const duration = numberValue(values, 'duration', 90);
  const payout = lineSpeed * duration;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <MaritimeFrame lab={lab}><div className="math-lab-workspace maritime-lab-workspace"><div className="math-lab-controls">{lab.parameters.map((parameter) => <Field key={parameter.id} parameter={parameter} value={values[parameter.id]} onChange={(value) => setValue(parameter.id, value)} />)}</div><div className="math-lab-visual"><svg className="math-lab-svg maritime-deck-svg" viewBox="0 0 640 260" role="img" aria-label="Conceptual deck equipment sequence"><path d="M80 200 H560" stroke="var(--line-strong)" strokeWidth="4" /><path d="M230 196 V92 M230 92 H390 M390 92 V196" fill="none" stroke="var(--color-cyan)" strokeWidth="5" /><circle cx="230" cy="92" r="18" fill="var(--color-amber)" fillOpacity=".5" stroke="var(--color-warm)" /><path d="M390 92 Q450 132 500 184" fill="none" stroke="var(--color-amber)" strokeWidth="4" strokeDasharray="7 6" /><rect x="430" y="183" width="65" height="18" fill="var(--color-teal)" fillOpacity=".45" stroke="var(--color-teal)" /><text className="lab-label" x="18" y="25">{stage} · crane / winch / frame concept</text><text className="lab-label" x="18" y="244">toy payout = {payout.toFixed(0)} m · sequence is not an operating instruction</text></svg><div className="math-lab-result"><strong>Evidence-first deck sequence</strong><p>Plan → brief → check equipment and communications → control the exclusion area → deploy or recover under the vessel’s approved procedure → log the handoff.</p><small>A payout calculation is only arithmetic; it does not establish load limits, sea-state limits, competence or permission to operate equipment.</small></div></div></div></MaritimeFrame>;
}

export function MaritimeLaboratory({ lab }: { lab: LaboratoryRecord }) {
  if (lab.kind === 'vessel-encyclopedia') return <VesselEncyclopedia lab={lab} />;
  if (lab.kind === 'vessel-cross-section') return <VesselCrossSection lab={lab} />;
  if (lab.kind === 'bridge-navigation') return <BridgeNavigation lab={lab} />;
  return <DeckEquipment lab={lab} />;
}
