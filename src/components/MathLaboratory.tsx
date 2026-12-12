import { useMemo, useState } from 'react';
import { usePreferences } from '../app/PreferencesContext';
import { getLocalizedText } from '../content/localization';
import type { LaboratoryParameter, LaboratoryRecord, LocalizedText } from '../content/types';
import { LocalizedPair } from './ContentText';

type LabValue = number | string;

interface LabResult {
  headline: LocalizedText;
  lines: LocalizedText[];
  ariaLabel: LocalizedText;
}

function localized(en: string, hinglish: string): LocalizedText {
  return { en, hinglish };
}

function numberValue(values: Record<string, LabValue>, id: string, fallback = 0) {
  const value = Number(values[id]);
  return Number.isFinite(value) ? value : fallback;
}

function initialValues(parameters: LaboratoryParameter[]) {
  return Object.fromEntries(parameters.map((parameter) => [parameter.id, parameter.defaultValue]));
}

function calculate(kind: LaboratoryRecord['kind'], values: Record<string, LabValue>): LabResult {
  if (kind === 'vector-addition') {
    const ax = numberValue(values, 'ax', 3); const ay = numberValue(values, 'ay', 1);
    const bx = numberValue(values, 'bx', 1); const by = numberValue(values, 'by', 2);
    const rx = ax + bx; const ry = ay + by; const magnitude = Math.hypot(rx, ry);
    return { headline: localized(`Resultant R = (${rx.toFixed(2)}, ${ry.toFixed(2)})`, `Resultant R = (${rx.toFixed(2)}, ${ry.toFixed(2)})`), lines: [localized(`|R| = √(${rx.toFixed(2)}² + ${ry.toFixed(2)}²) = ${magnitude.toFixed(2)} units`, `|R| = √(${rx.toFixed(2)}² + ${ry.toFixed(2)}²) = ${magnitude.toFixed(2)} units`), localized('Components add independently; directions are carried by the signs.', 'Components ko alag-alag add karte hain; direction signs se carry hoti hai.')], ariaLabel: localized(`Vector A plus vector B gives resultant ${rx.toFixed(2)} by ${ry.toFixed(2)}`, `Vector A aur vector B ka resultant ${rx.toFixed(2)} by ${ry.toFixed(2)} hai`) };
  }
  if (kind === 'coordinate-transform') {
    const x = numberValue(values, 'x', 4); const y = numberValue(values, 'y', 2); const angle = numberValue(values, 'angle', 30);
    const radians = angle * Math.PI / 180; const xr = x * Math.cos(radians) - y * Math.sin(radians); const yr = x * Math.sin(radians) + y * Math.cos(radians);
    return { headline: localized(`Rotated point = (${xr.toFixed(2)}, ${yr.toFixed(2)})`, `Rotated point = (${xr.toFixed(2)}, ${yr.toFixed(2)})`), lines: [localized(`x′ = x cos θ − y sin θ = ${xr.toFixed(2)}`, `x′ = x cos θ − y sin θ = ${xr.toFixed(2)}`), localized(`y′ = x sin θ + y cos θ = ${yr.toFixed(2)}`, `y′ = x sin θ + y cos θ = ${yr.toFixed(2)}`), localized('A passive change of coordinates must state which frame is rotating; this lab rotates the point counter-clockwise in a fixed frame.', 'Frame ka convention likhna zaroori hai; yeh lab fixed frame mein point ko counter-clockwise rotate karta hai.')], ariaLabel: localized(`Point rotation by ${angle.toFixed(0)} degrees gives ${xr.toFixed(2)}, ${yr.toFixed(2)}`, `${angle.toFixed(0)} degree rotation ke baad point ${xr.toFixed(2)}, ${yr.toFixed(2)} hai`) };
  }
  if (kind === 'trigonometry') {
    const angle = numberValue(values, 'angle', 35); const hypotenuse = numberValue(values, 'hypotenuse', 10); const radians = angle * Math.PI / 180;
    const horizontal = hypotenuse * Math.cos(radians); const vertical = hypotenuse * Math.sin(radians);
    return { headline: localized(`Components = (${horizontal.toFixed(2)}, ${vertical.toFixed(2)})`, `Components = (${horizontal.toFixed(2)}, ${vertical.toFixed(2)})`), lines: [localized(`Adjacent = ${hypotenuse.toFixed(2)} cos(${angle.toFixed(0)}°) = ${horizontal.toFixed(2)}`, `Adjacent = ${hypotenuse.toFixed(2)} cos(${angle.toFixed(0)}°) = ${horizontal.toFixed(2)}`), localized(`Opposite = ${hypotenuse.toFixed(2)} sin(${angle.toFixed(0)}°) = ${vertical.toFixed(2)}`, `Opposite = ${hypotenuse.toFixed(2)} sin(${angle.toFixed(0)}°) = ${vertical.toFixed(2)}`), localized('The same decomposition appears when a vessel course is resolved into east and north components.', 'Vessel course ko east aur north components mein todna isi decomposition jaisa hai.')], ariaLabel: localized(`A ${angle.toFixed(0)} degree course of ${hypotenuse.toFixed(2)} units has horizontal ${horizontal.toFixed(2)} and vertical ${vertical.toFixed(2)} components`, `${angle.toFixed(0)} degree course ke ${hypotenuse.toFixed(2)} units mein horizontal ${horizontal.toFixed(2)} aur vertical ${vertical.toFixed(2)} components hain`) };
  }
  if (kind === 'differentiation') {
    const x = numberValue(values, 'x', 2); const y = 0.5 * x * x + 2 * x + 1; const slope = x + 2;
    return { headline: localized(`At x = ${x.toFixed(2)}, f(x) = ${y.toFixed(2)} and f′(x) = ${slope.toFixed(2)}`, `x = ${x.toFixed(2)} par f(x) = ${y.toFixed(2)} aur f′(x) = ${slope.toFixed(2)}`), lines: [localized(`f(x) = 0.5x² + 2x + 1`, `f(x) = 0.5x² + 2x + 1`), localized(`Differentiate term by term: f′(x) = x + 2. The derivative is the local slope, not the total depth or signal value.`, `Har term ka derivative: f′(x) = x + 2. Derivative local slope hai, total depth ya signal value nahi.`)], ariaLabel: localized(`Derivative slope ${slope.toFixed(2)} at x ${x.toFixed(2)}`, `x ${x.toFixed(2)} par derivative slope ${slope.toFixed(2)} hai`) };
  }
  if (kind === 'integration') {
    const upper = numberValue(values, 'upper', 3); const area = upper ** 3 / 3;
    return { headline: localized(`Area under f(t) = t² from 0 to ${upper.toFixed(2)} is ${area.toFixed(2)} units²`, `0 se ${upper.toFixed(2)} tak f(t) = t² ke neeche area ${area.toFixed(2)} units² hai`), lines: [localized(`∫₀ᵇ t² dt = [t³/3]₀ᵇ`, `∫₀ᵇ t² dt = [t³/3]₀ᵇ`), localized(`Substitute b = ${upper.toFixed(2)}: ${upper.toFixed(2)}³ / 3 = ${area.toFixed(2)}. An integral accumulates a quantity; the units are not the same as the integrand.`, `b = ${upper.toFixed(2)} put karne par ${upper.toFixed(2)}³ / 3 = ${area.toFixed(2)}. Integral accumulation hai; units integrand se alag ho sakte hain.`)], ariaLabel: localized(`Accumulated area ${area.toFixed(2)} square units`, `Accumulated area ${area.toFixed(2)} square units hai`) };
  }
  if (kind === 'probability-distribution') {
    const distribution = String(values.distribution ?? 'normal'); const mean = numberValue(values, 'mean', 0); const spread = Math.max(numberValue(values, 'spread', 1), 0.01); const observation = numberValue(values, 'observation', 1);
    if (distribution === 'uniform') {
      const low = mean - spread; const high = mean + spread; const inside = observation >= low && observation <= high;
      return { headline: localized(`Uniform range = [${low.toFixed(2)}, ${high.toFixed(2)}]`, `Uniform range = [${low.toFixed(2)}, ${high.toFixed(2)}]`), lines: [localized(`A continuous uniform model assigns constant density 1/(2s) = ${(1 / (2 * spread)).toFixed(3)} within the interval.`, `Continuous uniform model mein interval ke andar density 1/(2s) = ${(1 / (2 * spread)).toFixed(3)} constant hai.`), localized(`${observation.toFixed(2)} is ${inside ? 'inside' : 'outside'} the illustrative range; this is not a claim about an ocean process.`, `${observation.toFixed(2)} illustrative range ke ${inside ? 'andar' : 'bahar'} hai; yeh ocean process ka claim nahi hai.`)], ariaLabel: localized(`Uniform distribution from ${low.toFixed(2)} to ${high.toFixed(2)}`, `${low.toFixed(2)} se ${high.toFixed(2)} tak uniform distribution`) };
    }
    const z = (observation - mean) / spread; const density = Math.exp(-0.5 * z * z) / (spread * Math.sqrt(2 * Math.PI));
    return { headline: localized(`Normal-model z-score = ${z.toFixed(2)}`, `Normal-model z-score = ${z.toFixed(2)}`), lines: [localized(`z = (x − μ)/σ = (${observation.toFixed(2)} − ${mean.toFixed(2)})/${spread.toFixed(2)} = ${z.toFixed(2)}`, `z = (x − μ)/σ = (${observation.toFixed(2)} − ${mean.toFixed(2)})/${spread.toFixed(2)} = ${z.toFixed(2)}`), localized(`Illustrative density at x is ${density.toFixed(4)} per unit; density is not the probability of one exact continuous value.`, `x par illustrative density ${density.toFixed(4)} per unit hai; continuous variable ke ek exact value ki probability density ke equal nahi hoti.`)], ariaLabel: localized(`Normal distribution with mean ${mean.toFixed(2)}, spread ${spread.toFixed(2)}, observation ${observation.toFixed(2)}`, `Mean ${mean.toFixed(2)}, spread ${spread.toFixed(2)}, observation ${observation.toFixed(2)} wala normal distribution`) };
  }
  if (kind === 'regression') {
    const bias = numberValue(values, 'bias', 0);
    const data = [[0, 2.1], [1, 3.0], [2, 4.2], [3, 5.1], [4, 6.2]].map(([x, y]) => [x, y + bias]);
    const xbar = data.reduce((sum, [x]) => sum + x, 0) / data.length; const ybar = data.reduce((sum, [, y]) => sum + y, 0) / data.length;
    const denominator = data.reduce((sum, [x]) => sum + (x - xbar) ** 2, 0); const slope = data.reduce((sum, [x, y]) => sum + (x - xbar) * (y - ybar), 0) / denominator; const intercept = ybar - slope * xbar;
    const sse = data.reduce((sum, [x, y]) => sum + (y - (intercept + slope * x)) ** 2, 0); const sst = data.reduce((sum, [, y]) => sum + (y - ybar) ** 2, 0); const r2 = sst === 0 ? 1 : 1 - sse / sst;
    return { headline: localized(`Least-squares line: ŷ = ${intercept.toFixed(2)} + ${slope.toFixed(2)}x`, `Least-squares line: ŷ = ${intercept.toFixed(2)} + ${slope.toFixed(2)}x`), lines: [localized(`R² = ${r2.toFixed(3)} for this small illustrative dataset.`, `Is chhote illustrative dataset ke liye R² = ${r2.toFixed(3)}.`), localized('A strong fit is not proof of causation; check the physical question, units, residuals and the range before extrapolating.', 'Strong fit causation ka proof nahi hai; physical question, units, residuals aur valid range check karo.')], ariaLabel: localized(`Scatter plot with fitted line slope ${slope.toFixed(2)} and R squared ${r2.toFixed(3)}`, `Scatter plot fitted line slope ${slope.toFixed(2)} aur R squared ${r2.toFixed(3)} ke saath`) };
  }
  const reading = numberValue(values, 'reading', 100); const typeA = Math.max(numberValue(values, 'typeA', 1), 0); const typeB = Math.max(numberValue(values, 'typeB', 1.5), 0); const combined = Math.hypot(typeA, typeB);
  return { headline: localized(`Combined standard uncertainty = ${combined.toFixed(2)} units`, `Combined standard uncertainty = ${combined.toFixed(2)} units`), lines: [localized(`u_c = √(u_A² + u_B²) = √(${typeA.toFixed(2)}² + ${typeB.toFixed(2)}²) = ${combined.toFixed(2)}`, `u_c = √(u_A² + u_B²) = √(${typeA.toFixed(2)}² + ${typeB.toFixed(2)}²) = ${combined.toFixed(2)}`), localized(`Report the illustrative result as ${reading.toFixed(2)} ± ${combined.toFixed(2)} units; an expanded interval would require a stated coverage factor and model.`, `Illustrative result ${reading.toFixed(2)} ± ${combined.toFixed(2)} units report karo; expanded interval ke liye coverage factor aur model clearly state karna hoga.`)], ariaLabel: localized(`Measurement ${reading.toFixed(2)} with combined uncertainty ${combined.toFixed(2)}`, `Measurement ${reading.toFixed(2)} aur combined uncertainty ${combined.toFixed(2)}`) };
}

function LabField({ parameter, value, onChange }: { parameter: LaboratoryParameter; value: LabValue; onChange: (value: LabValue) => void }) {
  const { preferences } = usePreferences();
  return <label className="math-lab-field"><span>{getLocalizedText(parameter.label, preferences.language)}{parameter.unit ? ` (${parameter.unit})` : ''}</span>{parameter.type === 'select' ? <select value={String(value)} onChange={(event) => onChange(event.target.value)}>{parameter.options?.map((option) => <option key={option.value} value={option.value}>{getLocalizedText(option.label, preferences.language)}</option>)}</select> : <input type="number" min={parameter.min} max={parameter.max} step={parameter.step} value={Number(value)} onChange={(event) => onChange(Number(event.target.value))} />}</label>;
}

function LabVisual({ kind, values, result }: { kind: LaboratoryRecord['kind']; values: Record<string, LabValue>; result: LabResult }) {
  const value = (id: string, fallback = 0) => numberValue(values, id, fallback);
  if (kind === 'regression') {
    const bias = value('bias'); const data = [[0, 2.1], [1, 3.0], [2, 4.2], [3, 5.1], [4, 6.2]].map(([x, y]) => [x, y + bias]);
    const xbar = 2; const ybar = data.reduce((sum, [, y]) => sum + y, 0) / data.length; const slope = data.reduce((sum, [x, y]) => sum + (x - xbar) * (y - ybar), 0) / 10; const intercept = ybar - slope * xbar;
    return <svg className="math-lab-svg" viewBox="0 0 320 180" role="img" aria-label={getLocalizedText(result.ariaLabel, 'english')}><line x1="35" y1="150" x2="300" y2="150" className="lab-axis" /><line x1="35" y1="20" x2="35" y2="150" className="lab-axis" />{data.map(([x, y]) => <circle key={x} cx={45 + x * 58} cy={145 - y * 15} r="5" className="lab-point" />)}<line x1="45" y1={145 - intercept * 15} x2="277" y2={145 - (intercept + slope * 4) * 15} className="lab-fit" /></svg>;
  }
  if (kind === 'measurement-uncertainty') {
    const center = value('reading', 100); const span = Math.hypot(value('typeA', 1), value('typeB', 1.5));
    return <svg className="math-lab-svg" viewBox="0 0 320 180" role="img" aria-label={getLocalizedText(result.ariaLabel, 'english')}><line x1="35" y1="100" x2="285" y2="100" className="lab-axis" /><line x1="115" y1="70" x2="115" y2="130" className="lab-error" /><line x1="205" y1="70" x2="205" y2="130" className="lab-error" /><line x1="115" y1="100" x2="205" y2="100" className="lab-fit" /><circle cx="160" cy="100" r="8" className="lab-point" /><text x="133" y="145" className="lab-label">{(center - span).toFixed(1)} … {(center + span).toFixed(1)}</text></svg>;
  }
  if (kind === 'trigonometry') {
    const angle = value('angle', 35); const radians = angle * Math.PI / 180; const x = 210 * Math.cos(radians); const y = 210 * Math.sin(radians);
    return <svg className="math-lab-svg" viewBox="0 0 320 180" role="img" aria-label={getLocalizedText(result.ariaLabel, 'english')}><line x1="40" y1="145" x2="285" y2="145" className="lab-axis" /><line x1="40" y1="145" x2={40 + x} y2={145 - y * 0.45} className="lab-fit" /><line x1={40 + x} y1={145 - y * 0.45} x2={40 + x} y2="145" className="lab-error" /><text x="48" y="35" className="lab-label">sin θ / cos θ → course components</text></svg>;
  }
  if (kind === 'coordinate-transform') {
    const angle = value('angle', 30) * Math.PI / 180; const x = value('x', 4); const y = value('y', 2); const xr = x * Math.cos(angle) - y * Math.sin(angle); const yr = x * Math.sin(angle) + y * Math.cos(angle);
    return <svg className="math-lab-svg" viewBox="0 0 320 180" role="img" aria-label={getLocalizedText(result.ariaLabel, 'english')}><line x1="160" y1="15" x2="160" y2="170" className="lab-axis" /><line x1="20" y1="100" x2="300" y2="100" className="lab-axis" /><line x1="160" y1="100" x2={160 + x * 22} y2={100 - y * 22} className="lab-error" /><line x1="160" y1="100" x2={160 + xr * 22} y2={100 - yr * 22} className="lab-fit" /></svg>;
  }
  if (kind === 'vector-addition') {
    const ax = value('ax', 3); const ay = value('ay', 1); const bx = value('bx', 1); const by = value('by', 2); const scale = 24;
    return <svg className="math-lab-svg" viewBox="0 0 320 180" role="img" aria-label={getLocalizedText(result.ariaLabel, 'english')}><line x1="160" y1="15" x2="160" y2="170" className="lab-axis" /><line x1="20" y1="100" x2="300" y2="100" className="lab-axis" /><line x1="160" y1="100" x2={160 + ax * scale} y2={100 - ay * scale} className="lab-error" /><line x1="160" y1="100" x2={160 + (ax + bx) * scale} y2={100 - (ay + by) * scale} className="lab-fit" /><line x1={160 + ax * scale} y1={100 - ay * scale} x2={160 + (ax + bx) * scale} y2={100 - (ay + by) * scale} className="lab-point" /></svg>;
  }
  if (kind === 'differentiation') {
    const x = value('x', 2); const scaleX = 25; const pointX = 160 + x * scaleX; const pointY = 105 - (0.5 * x * x + 2 * x + 1) * 6; const slope = x + 2;
    return <svg className="math-lab-svg" viewBox="0 0 320 180" role="img" aria-label={getLocalizedText(result.ariaLabel, 'english')}><line x1="20" y1="105" x2="300" y2="105" className="lab-axis" /><line x1="160" y1="15" x2="160" y2="170" className="lab-axis" /><path d="M60 139 C110 116 140 108 160 99 C190 83 225 58 270 20" className="lab-curve" /><line x1={pointX - 45} y1={pointY + 45 * slope * 0.2} x2={pointX + 45} y2={pointY - 45 * slope * 0.2} className="lab-fit" /><circle cx={pointX} cy={pointY} r="5" className="lab-point" /></svg>;
  }
  if (kind === 'integration') {
    const upper = value('upper', 3); const width = 190 / Math.max(upper, 1);
    return <svg className="math-lab-svg" viewBox="0 0 320 180" role="img" aria-label={getLocalizedText(result.ariaLabel, 'english')}><line x1="45" y1="145" x2="295" y2="145" className="lab-axis" />{Array.from({ length: Math.max(1, Math.floor(upper * 2)) }, (_, index) => { const t = (index + 0.5) * upper / Math.max(1, Math.floor(upper * 2)); const h = t * t * 7; return <rect key={index} x={55 + index * width / 2} y={145 - h} width={width / 2 - 2} height={h} className="lab-area" />; })}</svg>;
  }
  const mean = value('mean'); const spread = Math.max(value('spread', 1), 0.1); const observation = value('observation', 1); const distribution = String(values.distribution ?? 'normal');
  return <svg className="math-lab-svg" viewBox="0 0 320 180" role="img" aria-label={getLocalizedText(result.ariaLabel, 'english')}><line x1="30" y1="145" x2="295" y2="145" className="lab-axis" />{distribution === 'uniform' ? <rect x="95" y="55" width="130" height="90" className="lab-area" /> : <path d="M45 145 C80 145 95 55 160 45 C225 55 240 145 275 145" className="lab-curve" />}<line x1={160 + (observation - mean) * 30 / spread} y1="35" x2={160 + (observation - mean) * 30 / spread} y2="150" className="lab-error" /></svg>;
}

export function MathLaboratory({ lab }: { lab: LaboratoryRecord }) {
  const { preferences } = usePreferences();
  const [values, setValues] = useState<Record<string, LabValue>>(() => initialValues(lab.parameters));
  const result = useMemo(() => calculate(lab.kind, values), [lab.kind, values]);
  const setValue = (id: string, value: LabValue) => setValues((current) => ({ ...current, [id]: value }));
  return <section className="math-laboratory" aria-labelledby={`${lab.id}-title`}><div className="math-lab-heading"><div><span className="eyebrow">Interactive laboratory</span><h3 id={`${lab.id}-title`}><LocalizedPair text={lab.title} /></h3></div><span className="status-pill status-teal">Educational model</span></div><p className="math-lab-purpose"><LocalizedPair text={lab.purpose} /></p><ol className="math-lab-instructions">{lab.instructions.map((instruction, index) => <li key={index}><LocalizedPair text={instruction} /></li>)}</ol><div className="math-lab-workspace"><div className="math-lab-controls" role="group" aria-label={`${getLocalizedText(lab.title, preferences.language)} controls`}>{lab.parameters.map((parameter) => <LabField key={parameter.id} parameter={parameter} value={values[parameter.id]} onChange={(value) => setValue(parameter.id, value)} />)}</div><div className="math-lab-visual"><LabVisual kind={lab.kind} values={values} result={result} /><div className="math-lab-result"><strong><LocalizedPair text={result.headline} /></strong>{result.lines.map((line, index) => <p key={index}><LocalizedPair text={line} /></p>)}</div></div></div><details className="model-boundary"><summary>Laboratory boundary</summary><ul><li><LocalizedPair text={lab.staticFallback} /></li>{lab.assumptions.map((item, index) => <li key={`a-${index}`}><LocalizedPair text={item} /></li>)}{lab.limitations.map((item, index) => <li key={`l-${index}`}><LocalizedPair text={item} /></li>)}</ul></details></section>;
}
