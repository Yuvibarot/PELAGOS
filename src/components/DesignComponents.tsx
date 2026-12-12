import { useState } from 'react';
import { Icon } from './Icon';
import { StatusPill } from './StatusPill';

export function LessonNavigationDemo() {
  return <div className="lesson-nav-demo"><div className="lesson-nav-progress"><span>01 / 06</span><span>Foundations</span></div><div className="progress-track"><span style={{ width: '34%' }} /></div><div className="lesson-nav-actions"><button type="button" aria-label="Previous lesson"><Icon name="chevron-right" size={15} style={{ transform: 'rotate(180deg)' }} />Previous</button><button type="button">Continue <Icon name="chevron-right" size={15} /></button></div></div>;
}

export function EquationCardDemo() {
  return <div className="equation-card"><div><span className="card-eyebrow">Simplified model · fluid mechanics</span><div className="equation-display">p = ρgh</div></div><div className="variable-list"><span><strong>p</strong> pressure <em>Pa</em></span><span><strong>ρ</strong> density <em>kg/m³</em></span><span><strong>g</strong> gravity <em>m/s²</em></span><span><strong>h</strong> depth <em>m</em></span></div></div>;
}

export function DiagramCardDemo() {
  return <div className="diagram-card"><svg viewBox="0 0 420 170" role="img" aria-label="Annotated sensor diagram"><rect x="26" y="25" width="368" height="118" rx="14" fill="rgba(95,231,242,0.08)" stroke="currentColor" strokeOpacity="0.28" /><path d="M62 118c66-60 118-20 173-50s89-17 128-31" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="236" cy="81" r="13" fill="var(--color-amber)" /><path d="M236 53v-30M246 43l-10-20-10 20" stroke="var(--color-amber)" fill="none" /><text x="254" y="78">sensor datum</text><text x="40" y="161">Static fallback: annotated SVG remains legible without motion.</text></svg></div>;
}

export function ChartCardDemo() {
  const bars = [44, 62, 52, 79, 68, 91, 74];
  return <div className="chart-card"><div className="chart-card-heading"><span className="card-eyebrow">Depth profile</span><StatusPill tone="teal">Illustrative</StatusPill></div><div className="bar-chart" aria-label="Illustrative depth profile chart">{bars.map((height, index) => <span key={index} style={{ height: `${height}%` }}><i>{index * 200}m</i></span>)}</div><div className="chart-axis"><span>surface</span><span>deep</span></div></div>;
}

export function TechnicalTableDemo() {
  return <div className="technical-table-wrap"><table className="technical-table"><caption>Instrument interface sample</caption><thead><tr><th>Channel</th><th>Unit</th><th>State</th><th>Quality</th></tr></thead><tbody><tr><th>Depth</th><td>m</td><td>438.2</td><td><StatusPill tone="teal">Good</StatusPill></td></tr><tr><th>Temperature</th><td>°C</td><td>9.74</td><td><StatusPill tone="amber">Review</StatusPill></td></tr><tr><th>Conductivity</th><td>S/m</td><td>3.81</td><td><StatusPill>Pending</StatusPill></td></tr></tbody></table></div>;
}

export function InstrumentPanelDemo() {
  return <div className="instrument-panel"><div className="instrument-panel-heading"><span><Icon name="compass" size={16} /> CTD-07</span><StatusPill tone="teal">Local</StatusPill></div><div className="instrument-readouts"><div><strong>438.2</strong><span>DEPTH / m</span></div><div><strong>09:42</strong><span>UTC / SESSION</span></div><div><strong>98%</strong><span>DATA / SIGNAL</span></div></div><div className="instrument-sweep"><span /></div></div>;
}

export function TimelineDemo() {
  return <div className="timeline-demo"><div><span className="timeline-dot" /><span className="timeline-year">1872</span><strong>Challenger expedition</strong><p>Ocean science becomes an instrumented global practice.</p></div><div><span className="timeline-dot" /><span className="timeline-year">Today</span><strong>Connected observing</strong><p>Ships, satellites, robots and models share a field notebook.</p></div><div><span className="timeline-dot" /><span className="timeline-year">Next</span><strong>PELAGOS</strong><p>Build the intuition to work across the systems.</p></div></div>;
}

export function AssessmentDemo() {
  const [selected, setSelected] = useState('');
  return <fieldset className="assessment-demo"><legend>Which variable carries a unit of pascals?</legend>{['Pressure', 'Depth', 'Temperature'].map((option) => <label key={option}><input type="radio" name="demo-assessment" value={option} checked={selected === option} onChange={() => setSelected(option)} />{option}</label>)}{selected ? <p className={selected === 'Pressure' ? 'assessment-correct' : 'assessment-review'}>{selected === 'Pressure' ? 'Correct — Pa is the SI unit of pressure.' : 'Review the variable and unit pairing.'}</p> : null}</fieldset>;
}
