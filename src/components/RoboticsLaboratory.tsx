import { useMemo, useState, type ReactNode } from 'react';
import { usePreferences } from '../app/PreferencesContext';
import { getLocalizedText } from '../content/localization';
import type { LaboratoryParameter, LaboratoryRecord, LocalizedText } from '../content/types';
import { LocalizedPair } from './ContentText';

type LabValue = number | string;

const localized = (en: string, hinglish = en): LocalizedText => ({ en, hinglish });
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function numberValue(values: Record<string, LabValue>, id: string, fallback = 0) {
  const value = Number(values[id]);
  return Number.isFinite(value) ? value : fallback;
}

function initialValues(parameters: LaboratoryParameter[]) {
  return Object.fromEntries(parameters.map((parameter) => [parameter.id, parameter.defaultValue]));
}

function LabField({ parameter, value, onChange }: { parameter: LaboratoryParameter; value: LabValue; onChange: (value: LabValue) => void }) {
  return <label className="math-lab-field"><span>{getLocalizedText(parameter.label, 'english')} {parameter.unit ? `· ${parameter.unit}` : ''}</span>{parameter.type === 'select' ? <select value={String(value)} onChange={(event) => onChange(event.target.value)}>{parameter.options?.map((option) => <option value={option.value} key={option.value}>{getLocalizedText(option.label, 'english')}</option>)}</select> : <input type="number" min={parameter.min} max={parameter.max} step={parameter.step} value={String(value)} onChange={(event) => onChange(Number(event.target.value))} />}</label>;
}

function RoboticsFrame({ lab, children }: { lab: LaboratoryRecord; children: ReactNode }) {
  return <section className="math-laboratory robotics-laboratory" aria-labelledby={`${lab.id}-title`}><div className="math-lab-heading"><div><span className="eyebrow">Interactive robotics laboratory</span><h3 id={`${lab.id}-title`}><LocalizedPair text={lab.title} /></h3></div><span className="status-pill status-teal">Educational model</span></div><p className="math-lab-purpose"><LocalizedPair text={lab.purpose} /></p><ol className="math-lab-instructions">{lab.instructions.map((instruction, index) => <li key={index}><LocalizedPair text={instruction} /></li>)}</ol>{children}<details className="model-boundary"><summary>Laboratory boundary</summary><ul><li><LocalizedPair text={lab.staticFallback} /></li>{lab.assumptions.map((item, index) => <li key={`a-${index}`}><LocalizedPair text={item} /></li>)}{lab.limitations.map((item, index) => <li key={`l-${index}`}><LocalizedPair text={item} /></li>)}</ul></details></section>;
}

function ROVSimulator({ lab }: { lab: LaboratoryRecord }) {
  const { preferences } = usePreferences();
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const [pose, setPose] = useState({ x: 0, y: 0, depth: numberValue(initialValues(lab.parameters), 'depth', 20), heading: 0 });
  const disturbance = clamp(numberValue(values, 'disturbance', 0.15), 0, 1);
  const stepDistance = Math.max(numberValue(values, 'stepDistance', 5), 0.1);
  function move(forward: number, strafe: number, vertical: number, turn: number) {
    setPose((current) => {
      const radians = current.heading * Math.PI / 180;
      const east = forward * Math.sin(radians) + strafe * Math.cos(radians);
      const north = forward * Math.cos(radians) - strafe * Math.sin(radians);
      return { x: clamp(current.x + east * stepDistance + disturbance * 2, -100, 100), y: clamp(current.y + north * stepDistance - disturbance, -100, 100), depth: clamp(current.depth + vertical * stepDistance, 0, 120), heading: (current.heading + turn + 360) % 360 };
    });
  }
  function reset() { setPose({ x: 0, y: 0, depth: numberValue(values, 'depth', 20), heading: 0 }); }
  const cx = 160 + pose.x * 0.7;
  const cy = 156 - pose.y * 0.7;
  const cameraAngle = (pose.heading - 90) * Math.PI / 180;
  const cameraEndX = 464 + Math.cos(cameraAngle) * 86;
  const cameraEndY = 98 + Math.sin(cameraAngle) * 55;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <RoboticsFrame lab={lab}><div className="robotics-safety-note"><strong>Simulation boundary:</strong> controls move a toy state only; this is not ROV piloting or professional operator training.</div><div className="robotics-lab-workspace"><div className="robotics-control-column"><div className="math-lab-controls" role="group" aria-label="ROV simulator parameters">{lab.parameters.map((parameter) => <LabField key={parameter.id} parameter={parameter} value={values[parameter.id]} onChange={(value) => setValue(parameter.id, value)} />)}</div><div className="robotics-control-pad" role="group" aria-label="Educational ROV movement controls"><button type="button" className="button button-quiet" onClick={() => move(1, 0, 0, 0)}>Forward</button><div><button type="button" className="button button-quiet" onClick={() => move(0, -1, 0, 0)}>Strafe left</button><button type="button" className="button button-quiet" onClick={() => move(0, 1, 0, 0)}>Strafe right</button></div><div><button type="button" className="button button-quiet" onClick={() => move(0, 0, -1, 0)}>Depth up</button><button type="button" className="button button-quiet" onClick={() => move(0, 0, 1, 0)}>Depth down</button></div><div><button type="button" className="button button-quiet" onClick={() => move(0, 0, 0, -15)}>Yaw left</button><button type="button" className="button button-quiet" onClick={() => move(0, 0, 0, 15)}>Yaw right</button></div><button type="button" className="button button-quiet" onClick={reset}>Reset state</button></div></div><div className="robotics-visual-column"><svg className="robotics-svg rov-simulator-svg" viewBox="0 0 640 300" role="img" aria-label={`Educational ROV simulator: depth ${pose.depth.toFixed(1)} metres, heading ${pose.heading.toFixed(0)} degrees, disturbance ${disturbance.toFixed(2)}`}><rect width="640" height="300" fill="var(--color-abyss-deep)" /><rect x="20" y="30" width="300" height="236" rx="8" fill="color-mix(in srgb, var(--color-cyan) 7%, transparent)" stroke="var(--line-strong)" />{[0, 1, 2, 3, 4].map((index) => <line key={`h-${index}`} x1="20" y1={65 + index * 40} x2="320" y2={65 + index * 40} stroke="var(--line)" />)}{[0, 1, 2, 3, 4].map((index) => <line key={`v-${index}`} x1={55 + index * 55} y1="30" x2={55 + index * 55} y2="266" stroke="var(--line)" />)}<path d="M28 248 Q80 228 126 244 T222 236 T312 244" fill="none" stroke="var(--color-warm)" strokeWidth="3" /><circle cx={clamp(cx, 38, 302)} cy={clamp(cy, 48, 248)} r="13" fill="var(--color-amber)" stroke="var(--color-warm)" strokeWidth="2" /><path d={`M${clamp(cx, 38, 302)} ${clamp(cy, 48, 248)} l${Math.cos(cameraAngle) * 24} ${Math.sin(cameraAngle) * 24}`} stroke="var(--color-cyan)" strokeWidth="4" /><text x="34" y="20" fill="var(--color-muted)" fontSize="12">top-down toy world / relative metres</text><rect x="345" y="30" width="250" height="136" rx="8" fill="color-mix(in srgb, var(--color-cyan) 10%, transparent)" stroke="var(--line-strong)" /><path d="M360 138 Q430 92 505 132 T580 114" fill="none" stroke="var(--color-cyan)" strokeWidth="2" /><path d={`M464 98 L${cameraEndX} ${cameraEndY}`} stroke="var(--color-amber)" strokeWidth="3" strokeDasharray="5 5" /><circle cx="464" cy="98" r="9" fill="var(--color-warm)" /><text x="362" y="52" fill="var(--color-muted)" fontSize="12">camera view / simplified</text><text x="362" y="154" fill="var(--color-muted)" fontSize="11">disturbance = {disturbance.toFixed(2)}</text><rect x="345" y="190" width="250" height="34" rx="5" fill="var(--color-surface-raised)" stroke="var(--line-strong)" /><rect x="350" y={194 + clamp(pose.depth / 120, 0, 1) * 25} width="240" height="4" fill="var(--color-cyan)" /><line x1="350" y1="194" x2="350" y2="224" stroke="var(--color-amber)" strokeWidth="3" /><text x="362" y="246" fill="var(--color-muted)" fontSize="12">depth {pose.depth.toFixed(1)} m / heading {pose.heading.toFixed(0)}°</text></svg><div className="robotics-readout"><strong>State estimate: ({pose.x.toFixed(1)} m east, {pose.y.toFixed(1)} m north)</strong><span>Depth {pose.depth.toFixed(1)} m · heading {pose.heading.toFixed(0)}° · disturbance {disturbance.toFixed(2)}</span><small>Use the buttons as discrete thought experiments. No vehicle, tether, thruster or control station is connected.</small></div></div></div><p className="quiet-note">{preferences.language === 'hinglish' ? 'Buttons toy state ko update karte hain; yeh professional ROV operator training nahi hai.' : 'Buttons update a toy state; this is not professional ROV operator training.'}</p></RoboticsFrame>;
}

interface Waypoint { x: number; y: number; depth: number }

function AUVPlanner({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const [waypoints, setWaypoints] = useState<Waypoint[]>([{ x: 0, y: 0, depth: 30 }, { x: 80, y: 30, depth: 35 }, { x: 150, y: 90, depth: 40 }, { x: 220, y: 55, depth: 32 }]);
  const speed = Math.max(numberValue(values, 'cruiseSpeed', 1.2), 0.1);
  const power = Math.max(numberValue(values, 'hotelPower', 80) + numberValue(values, 'propulsionPower', 220), 0);
  const currentFactor = Math.max(numberValue(values, 'currentPenalty', 12), 0) / 100;
  const turnPenalty = Math.max(numberValue(values, 'turnPenalty', 8), 0);
  const battery = Math.max(numberValue(values, 'batteryWh', 1800), 1);
  const distance = useMemo(() => waypoints.slice(1).reduce((total, point, index) => { const previous = waypoints[index]; return total + Math.hypot(point.x - previous.x, point.y - previous.y, (point.depth - previous.depth) * 0.5); }, 0), [waypoints]);
  const hours = distance / (speed * 3600);
  const energy = power * hours * (1 + currentFactor) + Math.max(0, waypoints.length - 2) * turnPenalty;
  const percent = clamp(energy / battery * 100, 0, 160);
  const lastWaypoint = waypoints[waypoints.length - 1];
  const simulatedTemperature = 18.2 - lastWaypoint.depth * 0.02;
  function addWaypoint() { const last = waypoints[waypoints.length - 1]; setWaypoints((current) => [...current, { x: last.x + 60, y: last.y + (current.length % 2 ? -40 : 40), depth: clamp(last.depth + (current.length % 2 ? 5 : -5), 5, 100) }]); }
  function reset() { setWaypoints([{ x: 0, y: 0, depth: 30 }, { x: 80, y: 30, depth: 35 }, { x: 150, y: 90, depth: 40 }, { x: 220, y: 55, depth: 32 }]); }
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <RoboticsFrame lab={lab}><div className="robotics-safety-note"><strong>Planner boundary:</strong> route and energy numbers are toy estimates, not mission authorization, battery certification or collision avoidance.</div><div className="robotics-lab-workspace"><div className="robotics-control-column"><div className="math-lab-controls" role="group" aria-label="AUV mission planner parameters">{lab.parameters.map((parameter) => <LabField key={parameter.id} parameter={parameter} value={values[parameter.id]} onChange={(value) => setValue(parameter.id, value)} />)}</div><div className="robotics-action-row"><button type="button" className="button button-primary" onClick={addWaypoint}>Add waypoint</button><button type="button" className="button button-quiet" onClick={reset}>Reset route</button></div><ol className="robotics-waypoint-list" aria-label="AUV waypoints">{waypoints.map((point, index) => <li key={`${point.x}-${point.y}-${index}`}><strong>WP{index + 1}</strong><span>({point.x}, {point.y}) m · depth {point.depth} m</span></li>)}</ol></div><div className="robotics-visual-column"><svg className="robotics-svg auv-mission-planner-svg" viewBox="0 0 640 300" role="img" aria-label={`Educational AUV route with ${waypoints.length} waypoints and illustrative energy ${energy.toFixed(1)} watt hours`}><rect width="640" height="300" fill="var(--color-abyss-deep)" /><path d="M34 250 Q160 215 285 244 T606 224" fill="none" stroke="var(--color-warm)" strokeWidth="3" />{waypoints.slice(1).map((point, index) => { const previous = waypoints[index]; const x1 = 80 + previous.x * 1.8; const y1 = 230 - previous.y * 1.2; const x2 = 80 + point.x * 1.8; const y2 = 230 - point.y * 1.2; return <line key={`leg-${index}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--color-cyan)" strokeWidth="3" strokeDasharray="7 5" />; })}{waypoints.map((point, index) => <g key={`point-${index}`}><circle cx={80 + point.x * 1.8} cy={230 - point.y * 1.2} r="9" fill={index === 0 ? 'var(--color-teal)' : 'var(--color-amber)'} stroke="var(--color-warm)" /><text x={89 + point.x * 1.8} y={226 - point.y * 1.2} fill="var(--color-muted)" fontSize="11">WP{index + 1}</text></g>)}<text x="26" y="28" fill="var(--color-muted)" fontSize="12">waypoints / relative planning space</text><rect x="26" y="52" width="195" height="20" rx="4" fill="var(--color-surface-raised)" stroke="var(--line-strong)" /><rect x="30" y="56" width={Math.min(187, percent / 100 * 187)} height="12" rx="3" fill={percent > 100 ? 'var(--color-danger)' : 'var(--color-teal)'} /><text x="250" y="66" fill="var(--color-muted)" fontSize="12">energy {energy.toFixed(1)} / {battery.toFixed(0)} Wh</text><text x="26" y="282" fill="var(--color-muted)" fontSize="11">distance {distance.toFixed(1)} m · estimated time {(hours * 60).toFixed(1)} min · model only</text></svg><div className="robotics-readout"><strong>{percent <= 100 ? 'Illustrative energy budget remains within the chosen toy battery.' : 'Illustrative energy budget exceeds the chosen toy battery.'}</strong><span>{distance.toFixed(1)} m route · {energy.toFixed(1)} Wh estimate · {waypoints.length} waypoints</span><small>Real mission planning needs vehicle-specific hydrodynamics, currents, reserve policy, payload loads, risk controls and qualified review.</small></div><div className="robotics-observation-strip" aria-label="Synthetic AUV sensor observations"><strong>Simulated sensor observations</strong><span>Depth {lastWaypoint.depth.toFixed(1)} m</span><span>Temperature {simulatedTemperature.toFixed(1)} °C</span><span>Quality route-state / illustrative</span></div></div></div></RoboticsFrame>;
}

const componentSets: Record<string, Array<[string, string, string]>> = {
  ROV: [['Structure', 'Frame, syntactic foam and pressure-rated housings', 'Frame, syntactic foam aur pressure-rated housings'], ['Propulsion', 'Tethered electric or hydraulic thrusters', 'Tethered electric ya hydraulic thrusters'], ['Payload', 'Cameras, lights, sonar and manipulator interfaces', 'Cameras, lights, sonar aur manipulator interfaces'], ['Link', 'Umbilical carries power, data and commands', 'Umbilical power, data aur commands carry karta hai']],
  AUV: [['Structure', 'Streamlined hull, buoyancy and internal pressure vessels', 'Streamlined hull, buoyancy aur internal pressure vessels'], ['Propulsion', 'Battery-powered thruster or control surfaces', 'Battery-powered thruster ya control surfaces'], ['Payload', 'Sonar, cameras, CTD and mission-specific sensors', 'Sonar, cameras, CTD aur mission-specific sensors'], ['Link', 'Store-and-forward data with intermittent acoustic or surface links', 'Store-and-forward data aur intermittent acoustic ya surface links']],
  USV: [['Structure', 'Surface hull, mast and modular payload bay', 'Surface hull, mast aur modular payload bay'], ['Propulsion', 'Motor or engine with surface steering', 'Motor ya engine with surface steering'], ['Payload', 'Multibeam, meteorology, water quality and communications', 'Multibeam, meteorology, water quality aur communications'], ['Link', 'Radio, cellular or satellite communication at the surface', 'Surface par radio, cellular ya satellite communication']],
  Glider: [['Structure', 'Low-power hull with variable-buoyancy mechanism', 'Low-power hull with variable-buoyancy mechanism'], ['Propulsion', 'Buoyancy changes plus wings convert vertical motion to glide', 'Buoyancy changes aur wings vertical motion ko glide mein convert karte hain'], ['Payload', 'CTD, oxygen, fluorescence and optical sensors', 'CTD, oxygen, fluorescence aur optical sensors'], ['Link', 'Surface GPS and satellite communication between dives', 'Dives ke beech surface GPS aur satellite communication']],
};

function ComponentExplorer({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const vehicle = String(values.vehicle ?? 'ROV');
  const focus = String(values.focus ?? 'All components');
  const components = componentSets[vehicle] ?? componentSets.ROV;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <RoboticsFrame lab={lab}><div className="robotics-safety-note"><strong>Explorer boundary:</strong> component families are educational comparisons, not procurement or certification specifications.</div><div className="math-lab-controls robotics-inline-controls" role="group" aria-label="Vehicle component explorer parameters">{lab.parameters.map((parameter) => <LabField key={parameter.id} parameter={parameter} value={values[parameter.id]} onChange={(value) => setValue(parameter.id, value)} />)}</div><div className="robotics-component-grid">{components.map(([name, en, hi]) => <article className={`robotics-component-card ${focus === 'All components' || focus === name ? 'is-selected' : ''}`} key={name}><span className="eyebrow">{vehicle} / component</span><h4>{name}</h4><p>{getLocalizedText(localized(en, hi), 'english')}</p><small>{getLocalizedText(localized(hi, en), 'hinglish')}</small></article>)}</div><svg className="robotics-svg component-explorer-svg" viewBox="0 0 640 180" role="img" aria-label={`Simplified ${vehicle} component architecture`}><rect width="640" height="180" fill="var(--color-abyss-deep)" />{components.map(([name], index) => <g key={name}><rect x={32 + index * 150} y="65" width="120" height="48" rx="6" fill={focus === 'All components' || focus === name ? 'color-mix(in srgb, var(--color-teal) 28%, transparent)' : 'var(--color-surface-raised)'} stroke={focus === 'All components' || focus === name ? 'var(--color-teal)' : 'var(--line-strong)'} /><text x={58 + index * 150} y="94" fill="var(--color-warm)" fontSize="12">{name}</text>{index < components.length - 1 ? <path d={`M${152 + index * 150} 89 h26 l-6 -6 m6 6 l-6 6`} stroke="var(--color-cyan)" fill="none" /> : null}</g>)}<text x="24" y="30" fill="var(--color-muted)" fontSize="12">vehicle architecture / conceptual data and power flow</text></svg></RoboticsFrame>;
}

const vehicleComparison = [
  ['ROV', 'Tethered', 'Human-supervised / piloted', 'Live video and tethered power', 'Inspection, sampling and intervention'],
  ['AUV', 'Untethered', 'Pre-planned / supervised autonomy', 'Onboard storage plus intermittent links', 'Mapping and repeatable surveys'],
  ['USV', 'Surface', 'Remote or supervised autonomy', 'Radio, cellular or satellite options', 'Surface mapping and relay'],
  ['Glider', 'Untethered', 'Slow mission autonomy', 'Surface contacts between dives', 'Long-duration water-column observations'],
  ['Hybrid', 'Mission-dependent', 'Mode-dependent', 'Combined links', 'Research prototypes and specialized missions'],
];

function EquipmentComparison({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const focus = String(values.focus ?? 'All vehicles');
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <RoboticsFrame lab={lab}><div className="robotics-safety-note"><strong>Comparison boundary:</strong> categories are teaching abstractions; real systems vary by mission, vendor, payload, environment and certification.</div><div className="math-lab-controls robotics-inline-controls" role="group" aria-label="Marine vehicle comparison parameters">{lab.parameters.map((parameter) => <LabField key={parameter.id} parameter={parameter} value={values[parameter.id]} onChange={(value) => setValue(parameter.id, value)} />)}</div><div className="technical-table-wrap robotics-comparison-table"><table className="technical-table"><caption>Qualitative marine-robotics comparison</caption><thead><tr><th scope="col">Vehicle</th><th scope="col">Connection</th><th scope="col">Control pattern</th><th scope="col">Data/link pattern</th><th scope="col">Typical learning use</th></tr></thead><tbody>{vehicleComparison.map((row) => <tr className={focus === 'All vehicles' || focus === row[0] ? 'is-selected' : ''} key={row[0]}>{row.map((cell, index) => index === 0 ? <th scope="row" key={cell}>{cell}</th> : <td key={cell}>{cell}</td>)}</tr>)}</tbody></table></div><div className="robotics-readout"><strong>Interpretation</strong><span>Choose a vehicle family, then ask which energy, communication, sensing, launch/recovery and autonomy assumptions change.</span><small>Roles also differ: operation, maintenance, research and software development are related but not interchangeable careers.</small></div></RoboticsFrame>;
}

export function RoboticsLaboratory({ lab }: { lab: LaboratoryRecord }) {
  if (lab.kind === 'rov-simulator') return <ROVSimulator lab={lab} />;
  if (lab.kind === 'auv-mission-planner') return <AUVPlanner lab={lab} />;
  if (lab.kind === 'vehicle-component-explorer') return <ComponentExplorer lab={lab} />;
  return <EquipmentComparison lab={lab} />;
}
