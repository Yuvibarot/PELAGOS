import { useState, type ReactNode } from 'react';
import type { LaboratoryParameter, LaboratoryRecord } from '../content/types';
import { LocalizedPair } from './ContentText';

type LabValue = number | string;

const initialValues = (parameters: LaboratoryParameter[]) => Object.fromEntries(parameters.map((parameter) => [parameter.id, parameter.defaultValue]));
const numberValue = (values: Record<string, LabValue>, id: string, fallback: number) => {
  const value = Number(values[id]);
  return Number.isFinite(value) ? value : fallback;
};

function Field({ parameter, value, onChange }: { parameter: LaboratoryParameter; value: LabValue; onChange: (value: LabValue) => void }) {
  return <label className="astro-lab-field"><span>{parameter.label.en}{parameter.unit ? ` · ${parameter.unit}` : ''}</span>{parameter.type === 'select' ? <select value={String(value)} onChange={(event) => onChange(event.target.value)}>{parameter.options?.map((option) => <option key={option.value} value={option.value}>{option.label.en}</option>)}</select> : <input type="number" min={parameter.min} max={parameter.max} step={parameter.step} value={String(value)} onChange={(event) => onChange(Number(event.target.value))} />}</label>;
}

function Frame({ lab, children }: { lab: LaboratoryRecord; children: ReactNode }) {
  return <section className="astronomy-laboratory" aria-labelledby={`${lab.id}-title`}><div className="astro-lab-heading"><div><span className="eyebrow">Astronomy laboratory</span><h3 id={`${lab.id}-title`}><LocalizedPair text={lab.title} /></h3></div><span className="status-pill status-cyan">CPU-scale model</span></div><p className="astro-lab-purpose"><LocalizedPair text={lab.purpose} /></p><ol className="astro-lab-instructions">{lab.instructions.map((instruction, index) => <li key={index}><LocalizedPair text={instruction} /></li>)}</ol>{children}<details className="model-boundary"><summary>Model boundary</summary><ul><li><LocalizedPair text={lab.staticFallback} /></li>{lab.assumptions.map((item, index) => <li key={`a-${index}`}><LocalizedPair text={item} /></li>)}{lab.limitations.map((item, index) => <li key={`l-${index}`}><LocalizedPair text={item} /></li>)}</ul></details></section>;
}

function Controls({ lab, values, setValue }: { lab: LaboratoryRecord; values: Record<string, LabValue>; setValue: (id: string, value: LabValue) => void }) {
  return <div className="astro-lab-controls" role="group" aria-label="Astronomy laboratory controls">{lab.parameters.map((parameter) => <Field key={parameter.id} parameter={parameter} value={values[parameter.id]} onChange={(value) => setValue(parameter.id, value)} />)}</div>;
}

function ScaleLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState(() => initialValues(lab.parameters));
  const au = Math.max(numberValue(values, 'au', 1), 0.1);
  const km = au * 149_597_870.7;
  const lightMinutes = au * 8.316746;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <Frame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="astro-lab-grid"><svg className="astro-scale-lab-svg" viewBox="0 0 420 170" role="img" aria-label="Astronomical distance scale"><path d="M40 110 H380" stroke="var(--line-strong)" strokeWidth="3" />{[['AU',65],['light-minute',190],['parsec',340]].map(([label, x]) => <g key={String(label)}><circle cx={Number(x)} cy="110" r="14" fill="var(--color-teal)" /><text x={Number(x) - 30} y="145" fill="var(--color-muted)" fontSize="11">{String(label)}</text></g>)}<circle cx={Math.min(365, 65 + Math.log10(au + 1) * 80)} cy="110" r="8" fill="var(--color-amber)" /><text x="20" y="24" fill="var(--color-muted)" fontSize="12">declared unit conversion</text><text x="20" y="72" fill="var(--color-warm)" fontSize="12">{au.toFixed(2)} AU</text></svg><div className="astro-lab-readout"><strong>{km.toLocaleString(undefined, { maximumFractionDigits: 1 })} km</strong><span>{lightMinutes.toFixed(3)} light-minutes</span><p className="astro-lab-warning">A conversion changes representation; it does not measure an unknown object.</p></div></div></Frame>;
}

function SpectroscopyLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState(() => initialValues(lab.parameters));
  const wavelength = Math.max(numberValue(values, 'wavelength', 656), 1);
  const energy = 1240 / wavelength;
  const band = wavelength < 380 ? 'ultraviolet' : wavelength < 750 ? 'visible' : 'infrared';
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  const x = Math.min(380, Math.max(40, 40 + ((wavelength - 100) / 900) * 340));
  return <Frame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="astro-lab-grid"><svg className="astro-spectroscopy-lab-svg" viewBox="0 0 420 170" role="img" aria-label={`Toy spectrum at ${wavelength.toFixed(0)} nanometres`}><path d="M40 132 H380" stroke="var(--line-strong)" /><path d="M40 118 C105 90 150 112 210 78 S300 95 380 54" fill="none" stroke="var(--color-cyan)" strokeWidth="3" /><line x1={x} y1="42" x2={x} y2="132" stroke="var(--color-amber)" strokeWidth="4" /><text x="20" y="24" fill="var(--color-muted)" fontSize="12">wavelength → spectral feature</text><text x={Math.max(42, x - 20)} y="36" fill="var(--color-warm)" fontSize="11">{wavelength.toFixed(0)} nm</text></svg><div className="astro-lab-readout"><strong>{band}</strong><span>E ≈ {energy.toFixed(3)} eV per photon</span><p className="astro-lab-warning">Synthetic line only. Calibration, background, instrument response and reference spectra are required for a real identification.</p></div></div></Frame>;
}

function SolarSystemLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState(() => initialValues(lab.parameters));
  const planet = String(values.planet ?? 'Earth');
  const data: Record<string, { a: number; period: number }> = { Mercury: { a: 0.387, period: 0.241 }, Earth: { a: 1, period: 1 }, Mars: { a: 1.524, period: 1.881 }, Jupiter: { a: 5.203, period: 11.86 } };
  const selected = data[planet] ?? data.Earth;
  const estimate = selected.a ** 1.5;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <Frame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="astro-lab-grid"><svg className="astro-solar-system-lab-svg" viewBox="0 0 420 170" role="img" aria-label="Schematic solar system orbits"><circle cx="210" cy="85" r="15" fill="var(--color-amber)" /><text x="196" y="90" fill="var(--color-warm)" fontSize="10">Sun</text>{[30, 52, 76, 104].map((radius, index) => <ellipse key={radius} cx="210" cy="85" rx={radius * 1.45} ry={radius * .55} fill="none" stroke={index === 1 && planet === 'Earth' ? 'var(--color-amber)' : 'var(--line-strong)'} strokeWidth={index === 1 && planet === 'Earth' ? 3 : 1} />)}<circle cx={210 + Math.cos(selected.a) * 104} cy={85 + Math.sin(selected.a) * 40} r="6" fill="var(--color-cyan)" /><text x="20" y="24" fill="var(--color-muted)" fontSize="12">not-to-scale orbital order</text></svg><div className="astro-lab-readout"><strong>{planet}: a ≈ {selected.a.toFixed(3)} AU</strong><span>Kepler proxy T ≈ {estimate.toFixed(3)} years; reference value {selected.period.toFixed(3)} years</span><p className="astro-lab-warning">The two-dimensional drawing is schematic; it is not a live ephemeris or route planner.</p></div></div></Frame>;
}

function OrbitalMotionLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState(() => initialValues(lab.parameters));
  const a = Math.max(numberValue(values, 'semiMajorAxis', 1), 0.5);
  const phase = numberValue(values, 'phase', 45) * Math.PI / 180;
  const x = a * Math.cos(phase); const y = a * 0.82 * Math.sin(phase); const period = a ** 1.5;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <Frame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="astro-lab-grid"><svg className="astro-orbit-lab-svg" viewBox="0 0 420 170" role="img" aria-label="Toy elliptical orbit"><ellipse cx="210" cy="90" rx="140" ry="54" fill="none" stroke="var(--color-cyan)" strokeWidth="3" /><circle cx="100" cy="90" r="8" fill="var(--color-amber)" /><circle cx={210 + x / a * 140} cy={90 + y / a * 54} r="8" fill="var(--color-warm)" /><path d="M100 90 H350" stroke="var(--line)" strokeDasharray="5 6" /><text x="20" y="24" fill="var(--color-muted)" fontSize="12">ellipse • position proxy • period</text></svg><div className="astro-lab-readout"><strong>Position ≈ ({x.toFixed(2)}, {y.toFixed(2)}) AU</strong><span>Kepler proxy T ≈ {period.toFixed(3)} years</span><p className="astro-lab-warning">Perturbations, epoch, reference frame and uncertainty are omitted. This is not operational navigation.</p></div></div></Frame>;
}

function CoordinatesLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState(() => initialValues(lab.parameters));
  const ra = numberValue(values, 'ra', 5); const dec = numberValue(values, 'dec', 20); const latitude = numberValue(values, 'latitude', 19); const lst = numberValue(values, 'lst', 6);
  const degrees = Math.PI / 180; const hourAngle = (lst - ra) * 15 * degrees;
  const sinAltitude = Math.sin(latitude * degrees) * Math.sin(dec * degrees) + Math.cos(latitude * degrees) * Math.cos(dec * degrees) * Math.cos(hourAngle);
  const altitude = Math.asin(Math.min(1, Math.max(-1, sinAltitude))) / degrees;
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  const y = 92 - Math.max(-90, Math.min(90, altitude)) * .55;
  return <Frame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="astro-lab-grid"><svg className="astro-coordinates-lab-svg" viewBox="0 0 420 170" role="img" aria-label="Celestial coordinates and local horizon"><path d="M42 128 Q210 38 378 128" fill="none" stroke="var(--color-cyan)" strokeWidth="3" /><path d="M42 128 H378" stroke="var(--line-strong)" /><circle cx="210" cy={y} r="8" fill="var(--color-amber)" /><path d="M210 128 V90" stroke="var(--color-amber)" strokeDasharray="5 5" /><text x="20" y="24" fill="var(--color-muted)" fontSize="12">RA/Dec → local altitude proxy</text><text x="320" y="148" fill="var(--color-muted)" fontSize="11">horizon</text></svg><div className="astro-lab-readout"><strong>Altitude proxy: {altitude.toFixed(2)}°</strong><span>Hour angle: {((lst - ra) * 15).toFixed(2)}°</span><p className="astro-lab-warning">No refraction, sight reduction or vessel-motion correction. Educational geometry only.</p></div></div></Frame>;
}

function HrLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState(() => initialValues(lab.parameters));
  const temperature = Math.max(numberValue(values, 'temperature', 5772), 2500); const luminosity = Math.max(numberValue(values, 'luminosity', 1), 0.01);
  const radius = Math.sqrt(luminosity) / ((temperature / 5772) ** 2);
  const x = Math.max(45, Math.min(370, 370 - ((temperature - 2500) / 27500) * 325)); const y = Math.max(35, Math.min(130, 95 - Math.log10(luminosity) * 22));
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <Frame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="astro-lab-grid"><svg className="astro-hr-lab-svg" viewBox="0 0 420 170" role="img" aria-label="Toy Hertzsprung Russell diagram"><path d="M42 26 V140 H380" stroke="var(--line-strong)" /><path d="M60 108 C130 72 210 78 350 102" fill="none" stroke="var(--color-cyan)" strokeWidth="8" strokeLinecap="round" /><circle cx="100" cy="54" r="11" fill="var(--color-amber)" /><circle cx="300" cy="48" r="14" fill="var(--color-teal)" /><circle cx={x} cy={y} r="8" fill="var(--color-warm)" /><text x="50" y="158" fill="var(--color-muted)" fontSize="10">hotter ← temperature → cooler</text><text x="50" y="20" fill="var(--color-muted)" fontSize="11">luminosity ↑</text></svg><div className="astro-lab-readout"><strong>R/Rsun ≈ {radius.toFixed(2)}</strong><span>T = {temperature.toFixed(0)} K · L/Lsun = {luminosity.toFixed(2)}</span><p className="astro-lab-warning">A toy HR position and radius proxy do not determine a star’s age or evolutionary history uniquely.</p></div></div></Frame>;
}

function DataAuditLab({ lab }: { lab: LaboratoryRecord }) {
  const [values, setValues] = useState(() => initialValues(lab.parameters));
  const threshold = numberValue(values, 'threshold', 5500);
  const rows = [{ id: 'astro-01', temp: 5772, label: 'main-sequence' }, { id: 'astro-02', temp: 10000, label: 'hot-star' }, { id: 'astro-03', temp: 3500, label: 'cool-star' }, { id: 'astro-04', temp: 5800, label: 'candidate-transit' }, { id: 'astro-05', temp: 12000, label: 'nebula-proxy' }];
  const selected = rows.filter((row) => row.temp >= threshold);
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <Frame lab={lab}><Controls lab={lab} values={values} setValue={setValue} /><div className="astro-lab-readout"><strong>{selected.length}/{rows.length} toy rows pass the threshold</strong><span>Threshold rule: temperature ≥ {threshold.toFixed(0)} K</span><p className="astro-lab-warning">This is a data-audit exercise, not a classifier, discovery or archive-quality assessment.</p></div><div className="astro-data-table-wrap"><table className="astro-data-table"><caption>Synthetic astronomy rows</caption><thead><tr><th>Object</th><th>Temperature (K)</th><th>Toy label</th><th>Selected</th></tr></thead><tbody>{rows.map((row) => <tr key={row.id}><td>{row.id}</td><td>{row.temp}</td><td>{row.label}</td><td>{row.temp >= threshold ? 'yes' : 'no'}</td></tr>)}</tbody></table></div></Frame>;
}

export function AstronomyLaboratory({ lab }: { lab: LaboratoryRecord }) {
  if (lab.id === 'LAB-D21-COSMIC-SCALE') return <ScaleLab lab={lab} />;
  if (lab.id === 'LAB-D21-SPECTROSCOPY') return <SpectroscopyLab lab={lab} />;
  if (lab.id === 'LAB-D21-SOLAR-SYSTEM') return <SolarSystemLab lab={lab} />;
  if (lab.id === 'LAB-D21-ORBITAL-MOTION') return <OrbitalMotionLab lab={lab} />;
  if (lab.id === 'LAB-D21-CELESTIAL-COORDINATES') return <CoordinatesLab lab={lab} />;
  if (lab.id === 'LAB-D21-HR-DIAGRAM') return <HrLab lab={lab} />;
  return <DataAuditLab lab={lab} />;
}
