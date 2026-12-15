import { useState, type ReactNode } from 'react';
import type { LaboratoryParameter, LaboratoryRecord } from '../content/types';
import { LocalizedPair } from './ContentText';

type LabValue = number | string;
const initialValues = (parameters: LaboratoryParameter[]) => Object.fromEntries(parameters.map((parameter) => [parameter.id, parameter.defaultValue]));
const syntheticRows = [
  { site: 'Arabian-Sea', depth: 0, temperature: 28.1, salinity: 35.8, oxygen: 198 }, { site: 'Arabian-Sea', depth: 10, temperature: 27.6, salinity: 35.9, oxygen: 194 }, { site: 'Arabian-Sea', depth: 25, temperature: 25.4, salinity: 36.1, oxygen: 183 }, { site: 'Arabian-Sea', depth: 50, temperature: 22.2, salinity: 36.3, oxygen: 171 },
  { site: 'Bay-of-Bengal', depth: 0, temperature: 29, salinity: 33.7, oxygen: 207 }, { site: 'Bay-of-Bengal', depth: 10, temperature: 28.2, salinity: 33.9, oxygen: 202 }, { site: 'Bay-of-Bengal', depth: 25, temperature: 26, salinity: 34.2, oxygen: 191 }, { site: 'Bay-of-Bengal', depth: 50, temperature: 23.4, salinity: 34.6, oxygen: 179 },
];
const setAt = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

function Field({ parameter, value, onChange }: { parameter: LaboratoryParameter; value: LabValue; onChange: (value: LabValue) => void }) {
  return <label className="data-lab-field"><span>{parameter.label.en}{parameter.unit ? ` · ${parameter.unit}` : ''}</span>{parameter.type === 'select' ? <select value={String(value)} onChange={(event) => onChange(event.target.value)}>{parameter.options?.map((option) => <option key={option.value} value={option.value}>{option.label.en}</option>)}</select> : <input type="number" min={parameter.min} max={parameter.max} step={parameter.step} value={String(value)} onChange={(event) => onChange(Number(event.target.value))} />}</label>;
}

function Frame({ lab, children }: { lab: LaboratoryRecord; children: ReactNode }) {
  return <section className="data-laboratory" aria-labelledby={`${lab.id}-title`}><div className="data-lab-heading"><div><span className="eyebrow">Marine data laboratory</span><h3 id={`${lab.id}-title`}><LocalizedPair text={lab.title} /></h3></div><span className="status-pill status-cyan">CPU-scale model</span></div><p className="data-lab-purpose"><LocalizedPair text={lab.purpose} /></p><ol className="data-lab-instructions">{lab.instructions.map((instruction, index) => <li key={index}><LocalizedPair text={instruction} /></li>)}</ol>{children}<details className="model-boundary"><summary>Model boundary</summary><ul><li><LocalizedPair text={lab.staticFallback} /></li>{lab.assumptions.map((item, index) => <li key={`a-${index}`}><LocalizedPair text={item} /></li>)}{lab.limitations.map((item, index) => <li key={`l-${index}`}><LocalizedPair text={item} /></li>)}</ul></details></section>;
}

function Controls({ lab, values, setValue }: { lab: LaboratoryRecord; values: Record<string, LabValue>; setValue: (id: string, value: LabValue) => void }) {
  return <div className="data-lab-controls" role="group" aria-label="Marine data laboratory controls">{lab.parameters.map((parameter) => <Field key={parameter.id} parameter={parameter} value={values[parameter.id]} onChange={(value) => setValue(parameter.id, value)} />)}</div>;
}

function FilteringLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const threshold = Number(values.temperature) || 25;
  const selected = syntheticRows.filter((row) => row.temperature >= threshold);
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <Frame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="data-lab-readout"><strong>{selected.length}/{syntheticRows.length} rows selected</strong><span>Mean selected temperature: {selected.length ? (selected.reduce((sum, row) => sum + row.temperature, 0) / selected.length).toFixed(2) : '—'} °C</span></div><div className="data-table-wrap"><table className="data-lab-table"><caption>Declared synthetic rows; threshold rule is visible</caption><thead><tr><th>Site</th><th>Depth (m)</th><th>Temperature (°C)</th><th>Selected</th></tr></thead><tbody>{syntheticRows.map((row) => <tr key={`${row.site}-${row.depth}`}><td>{row.site}</td><td>{row.depth}</td><td>{row.temperature.toFixed(1)}</td><td>{row.temperature >= threshold ? 'yes' : 'no'}</td></tr>)}</tbody></table></div><p className="data-lab-warning">Selection is not a regional finding. Keep the raw file and document why rows were included.</p></Frame>;
}

function VisualizationLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const variable = String(values.variable ?? 'temperature');
  const label = variable === 'temperature' ? 'Temperature (°C)' : variable === 'salinity' ? 'Salinity (PSU)' : 'Dissolved oxygen (µmol/kg)';
  const valuesForPlot = syntheticRows.slice(0, 4).map((row) => variable === 'temperature' ? row.temperature : variable === 'salinity' ? row.salinity : row.oxygen);
  const max = Math.max(...valuesForPlot); const min = Math.min(...valuesForPlot); const range = max - min || 1;
  const points = valuesForPlot.map((value, index) => `${46 + index * 86},${24 + ((value - min) / range) * 116}`).join(' ');
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <Frame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="data-visual-grid"><svg className="data-lab-svg" viewBox="0 0 360 175" role="img" aria-label={`${label} synthetic depth profile`}><path d="M38 20V146H342" stroke="var(--line-strong)" /><polyline points={points} fill="none" stroke="var(--color-cyan)" strokeWidth="3" />{valuesForPlot.map((value, index) => <circle key={index} cx={46 + index * 86} cy={24 + ((value - min) / range) * 116} r="6" fill="var(--color-amber)" />)}<text x="44" y="165" fill="var(--color-muted)" fontSize="11">0 m</text><text x="298" y="165" fill="var(--color-muted)" fontSize="11">50 m</text><text x="44" y="14" fill="var(--color-muted)" fontSize="11">{label}</text></svg><div className="data-lab-readout"><span className="eyebrow">Local profile</span><strong>{label}</strong><p>{min.toFixed(1)}–{max.toFixed(1)} across four depths.</p><p className="data-lab-warning">A labelled figure still needs source, units, quality flags and sampling context.</p></div></div></Frame>;
}

function InterpolationLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const method = String(values.method ?? 'nearest');
  const estimate = method === 'nearest' ? -38 : method === 'linear' ? -38.25 : -38.4;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <Frame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="data-interpolation-board" role="img" aria-label="Synthetic four-point interpolation diagram"><span className="sample p1">−38</span><span className="sample p2">−34</span><span className="sample p3">−41</span><span className="sample p4">−42</span><span className="target">estimate<br /><strong>{estimate.toFixed(2)} m</strong></span></div><div className="data-lab-readout"><strong>{method} method</strong><span>Estimate at a declared target: {estimate.toFixed(2)} m</span><p className="data-lab-warning">The result is model-dependent; it cannot create coverage, a datum or a navigation surface.</p></div></Frame>;
}

function TimeSeriesLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const window = Number(values.window) || 4;
  const series = [28.1, 27.6, 25.4, 22.2, 21.7, 21.1, 20.8, 20.5];
  const mean = series.slice(0, window).reduce((sum, value) => sum + value, 0) / window;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <Frame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="data-time-bars" role="img" aria-label="Synthetic temperature time series">{series.map((value, index) => <span key={index} className={index < window ? 'is-window' : ''} style={{ height: `${setAt((value - 19) * 11, 12, 100)}%` }} title={`step ${index}: ${value} °C`} />)}</div><div className="data-lab-readout"><strong>Window mean: {mean.toFixed(2)} °C</strong><span>Persistence baseline: last observed value carried forward.</span><p className="data-lab-warning">Eight synthetic steps cannot validate a seasonal forecast or climate trend.</p></div></Frame>;
}

function BathymetryLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const contrast = Number(values.contrast) || 1;
  const grid = [-20, -24, -28, -26, -22, -24, -31, -38, -34, -26, -27, -37, -48, -41, -30, -25, -33, -42, -36, -27, -21, -26, -31, -28, -23];
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <Frame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="data-bathymetry-grid" role="img" aria-label="Synthetic bathymetry heatmap">{grid.map((value, index) => { const intensity = setAt((Math.abs(value) - 20) / 28 * contrast, 0, 1); return <span key={index} style={{ background: `color-mix(in srgb, var(--color-cyan) ${Math.round(18 + intensity * 70)}%, var(--color-abyss-deep))` }} title={`cell ${index + 1}: ${value} m`} />; })}</div><div className="data-lab-readout"><strong>Deepest cell: −48 m</strong><span>Display contrast: {contrast.toFixed(1)}×</span><p className="data-lab-warning">No CRS, vertical datum or uncertainty is defined. Educational visual only.</p></div></Frame>;
}

function UncertaintyLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const sensor = Number(values.sensor) || 0; const model = Number(values.model) || 0; const combined = Math.sqrt(sensor ** 2 + model ** 2);
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <Frame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="data-uncertainty-meter"><span style={{ width: `${Math.min(100, combined * 320)}%` }} /></div><div className="data-lab-readout"><strong>Combined standard uncertainty: {combined.toFixed(3)} unit</strong><span>√({sensor.toFixed(2)}² + {model.toFixed(2)}²)</span><p className="data-lab-warning">This assumes independent contributions with compatible units. It is not a confidence level or a live sensor specification.</p></div></Frame>;
}

export function MarineDataScienceLaboratory({ lab }: { lab: LaboratoryRecord }) {
  if (lab.kind === 'sampling') return <FilteringLab lab={lab} />;
  if (lab.kind === 'marine-observation-dashboard') return <VisualizationLab lab={lab} />;
  if (lab.kind === 'bathymetric-gridding') return <InterpolationLab lab={lab} />;
  if (lab.kind === 'time-series-analysis') return <TimeSeriesLab lab={lab} />;
  if (lab.kind === 'seabed-3d-visualization') return <BathymetryLab lab={lab} />;
  return <UncertaintyLab lab={lab} />;
}
