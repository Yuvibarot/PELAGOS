import type { AnimationRecord } from '../content/types';

const cyan = 'var(--color-cyan)';
const amber = 'var(--color-amber)';
const ink = 'var(--color-warm)';
const grid = 'var(--line-strong)';
const samples = Array.from({ length: 101 }, (_, n) => n / 100);

function Water({ phase, echo }: { phase: number; echo: boolean }) {
  const bottom = 212;
  const x = 270;
  const z = 62 + (bottom - 62) * (1 - Math.abs(2 * phase - 1));
  return <>
    <path d="M0 62H640V250H0Z" fill={cyan} fillOpacity=".09" />
    <path d="M0 62H640" stroke={cyan} strokeWidth="2" />
    <path d="M0 206Q110 185 220 212H400Q530 210 640 170V250H0Z" fill={ink} opacity=".1" />
    <path d="M0 206Q110 185 220 212H400Q530 210 640 170" fill="none" stroke={ink} />
    <g transform="translate(270 62)" fill={ink}>
      <path d="M-55 -18H60L40 0H-48Z M-27 -38H15V-20H-27Z" />
      <path d="M-10 -36V-53M-19 -47H-2" stroke={ink} strokeWidth="3" />
      <path d="M-20 -29H9" stroke="var(--color-abyss)" strokeDasharray="6 3" strokeWidth="5" />
    </g>
    <text x="22" y="49">Water surface</text>
    <text x="22" y="233">Seabed</text>
    {echo ? <>
      <path d="M270 62L226 212H314Z" fill={cyan} fillOpacity=".12" />
      <path d="M270 62V212" stroke={cyan} strokeDasharray="5 6" />
      <circle cx={x} cy={z} r="13" fill={amber} fillOpacity=".22" />
      <circle cx={x} cy={z} r="5" fill={amber} />
      <path d={`M251 ${z}q19 ${phase < .5 ? 10 : -10} 38 0`} stroke={amber} strokeWidth="2" fill="none" />
      <text x="356" y="106">{phase === 1 ? 'Received' : phase > .5 ? 'Return path' : phase === .5 ? 'Reflection' : 'Outgoing pulse'}</text>
      <text x="356" y="137">Range = c × t / 2</text>
      <text x="356" y="166" className="process-note">Uniform sound speed</text>
    </> : <>
      <path d="M0 100H640" stroke={amber} strokeWidth="2" strokeDasharray="6 6" />
      <text x="22" y="92" style={{ fill: amber }}>Chart datum</text>
      <path d="M260 62h20m-10 0V212m-10 0h20" stroke={cyan} strokeWidth="3" />
      <path d="M350 100h20m-10 0V212m-10 0h20" stroke={amber} strokeWidth="3" />
      <path d="M320 62V100" stroke={amber} strokeWidth="5" opacity={.35 + .65 * phase} />
      <text x="338" y="87">+0.8 m</text>
      <text x="163" y="149">24.6 m</text><text x="379" y="150" style={{ fill: amber }}>23.8 m</text>
      <text x="378" y="177" className="process-note">Below datum</text>
      <text x="393" y="35" className="process-note">Schematic · scale varies</text>
    </>}
  </>;
}

function FloatBalance({ phase }: { phase: number }) {
  const y = 48 + phase * 76;
  const submerged = Math.max(0, y + 34 - 124);
  return <>
    <rect x="0" y="124" width="640" height="126" fill={cyan} opacity=".12" />
    <path d="M0 124H640" stroke={cyan} strokeDasharray="6 4" />
    <rect x="226" y={y - 34} width="160" height="68" rx="5" fill={ink} fillOpacity=".17" stroke={ink} strokeWidth="2" />
    <path d={`M285 ${y}v68m-8 -9l8 9 8 -9`} stroke={amber} strokeWidth="4" fill="none" />
    {submerged > 0 && <path d={`M327 ${y}v${-2 * submerged}m-8 9l8 -9 8 9`} stroke={cyan} strokeWidth="4" fill="none" />}
    <text x="137" y={y + 62}>Weight</text>
    <text x="406" y={y - 12}>Buoyancy</text>
    <text x="22" y="231" className="process-note">Illustrative immersion · equal forces at the final position</text>
  </>;
}

const math = ['Distance at constant speed', 'Slope of a function', 'Vector sum', 'Tangent to a quadratic', 'Linear transformation', 'Cooling toward equilibrium', 'Linear fit and residuals', 'Two frequencies combined', 'Estimate and uncertainty band', 'Model and observations', 'From assumptions to results'];
const physics = ['Velocity under constant net force', 'Pressure below the surface', 'Flow between boundaries', 'Gauge pressure with depth', 'Flow through a contraction', 'Wave amplitude', 'Flow between boundaries', 'Density with depth', 'Froude number at fixed length and gravity', 'Flow on a grid', 'Model and residuals'];
const circuits = ['Current at fixed resistance', 'Step response', 'Sampling a sensor', 'Digital samples', 'Sampling a sensor', 'Step response', 'Decaying state', 'Sampling interval', 'Outlying sensor value', 'Response to a disturbance', 'Prototype response'];
const ocean = ['', '', '', 'Water temperature over depth', 'Dissolved oxygen over depth', 'Observations along a cast', 'Temperature over time', '', 'Model uncertainty', 'Changes over time', 'Observations and fitted model'];

function Trace({ id, phase }: { id: string; phase: number }) {
  const dept = id.slice(0, 3);
  const n = Number(id.match(/M(\d+)/)?.[1] ?? 1);
  const electronics = dept === 'D18';
  const fluid = dept === 'D17';
  const sea = dept === 'D01';
  const title = (electronics ? circuits : fluid ? physics : sea ? ocean : math)[n - 1];
  const sampled = electronics && [3, 4, 5, 8, 9].includes(n);
  const wave = (fluid && n === 6) || sampled || (!fluid && !electronics && !sea && n === 8);
  const residuals = /fit|residuals|observations/i.test(title);
  const uncertain = /uncertainty/.test(title);
  const flow = fluid && [3, 5, 7, 10].includes(n);
  const vector = dept === 'D16' && n === 3;
  if (dept === 'D16' && n === 5) {
    // The SVG y axis points down. Apply a horizontal shear around the graph origin.
    return <>
      <text x="25" y="31">Linear transformation · shear</text>
      <path d="M68 48V204H368" stroke={grid} strokeWidth="2" fill="none" />
      <rect x="68" y="64" width="140" height="140" fill={amber} fillOpacity=".08" stroke={amber} strokeDasharray="6 5" />
      <g transform={`translate(68 204) matrix(1 0 ${-phase} 1 0 0)`}>
        <rect y="-140" width="140" height="140" strokeWidth="3" stroke={cyan} fill={cyan} fillOpacity=".12" />
        <path d="M35 0V-140M70 0V-140M105 0V-140M0 -35H140M0 -70H140M0 -105H140" stroke={cyan} opacity=".5" />
        <path d="M0 0L140 -140" stroke={ink} strokeWidth="2" />
      </g>
      <circle cx={208 + phase * 140} cy="64" r="6" fill={ink} />
      <text x="397" y="92">x′ = x + k y</text><text x="397" y="123">y′ = y</text>
      <text x="397" y="171" style={{ fill: cyan }}>k = {phase.toFixed(2)}</text>
      <text x="27" y="234" className="process-note">The square tilts. Its area stays the same.</text>
    </>;
  }
  if (dept === 'D16' && n === 11) {
    return <>
      <text x="25" y="31">Derive a travel time</text>
      {['Assume', 'Relate', 'Rearrange', 'Check units'].map((step, i) => (
        <g transform={`translate(${88 + 155 * i} 118)`} key={step}>
          <rect x="-69" y="-52" width="138" height="104" rx="12" fill={cyan} fillOpacity={i <= phase * 3 ? .14 : .03} stroke={i <= phase * 3 ? cyan : grid} />
          <text textAnchor="middle" y="-12" className="process-note">{step}</text>
          <text textAnchor="middle" y="18">{['Fixed speed', 'd = v t', 't = d / v', 'm ÷ (m/s) = s'][i]}</text>
        </g>
      ))}
      <path d="M88 194H553" stroke={cyan} strokeWidth="3" pathLength="1" strokeDasharray="1" strokeDashoffset={1-phase} />
      <text x="25" y="231" className="process-note">One-way distance d and positive speed v</text>
    </>;
  }
  const x = (u: number) => 48 + u * 548;
  const y = (u: number) => {
    if (wave) return 132 - 45 * Math.sin(4 * Math.PI * u) - (dept === 'D16' ? 16 * Math.sin(10 * Math.PI * u) : 0);
    if (sea && n === 5) return 72 + 90 * Math.sin(Math.PI * u * .85);
    if (sea && [4, 6].includes(n)) return 67 + 116 / (1 + Math.exp(-13 * (u - .4)));
    if (electronics && n !== 1) return n === 7 ? 189 - 130 * Math.exp(-4 * u) : 190 - 123 * (1 - Math.exp(-6 * u)) + (n === 10 && u > .5 ? 52 * Math.exp(-10 * (u - .5)) : 0);
    if (dept === 'D16' && n === 6) return 176 - 113 * Math.exp(-4 * u);
    if (dept === 'D16' && n === 4) return 192 - (8 * u * u + 8 * u + 1) * 7;
    return 192 - 120 * u;
  };
  const line = samples.map((u) => x(u) + ',' + y(u)).join(' ');
  const axis = vector ? 'east' : /depth|cast/.test(title) ? 'depth' : electronics && n === 1 ? 'voltage' : n === 9 && fluid ? 'speed' : flow ? 'position' : dept === 'D16' && ![1, 6].includes(n) ? 'x' : 'time';
  return <>
    <text x="25" y="31">{title}</text>
    <path d="M48 48V204H608" fill="none" stroke={grid} strokeWidth="2" />
    {flow && n === 10 && Array.from({ length: 19 }, (_, i) => (
      <path key={i} d={`M${48+i*30} 48V204` + (i < 6 ? `M48 ${48+i*26}H596` : '')} stroke={grid} />
    ))}
    {flow ? Array.from({ length: 6 }, (_, i) => {
      const points = samples.map((u) => x(u) + ',' + (124 + (i - 2.5) * (26 - (n === 5 ? 14 * Math.sin(Math.PI * u) ** 2 : 0)))).join(' ');
      return <g key={i}><polyline points={points} fill="none" stroke={cyan} opacity=".3" />
        <polyline points={points} stroke={cyan} fill="none" pathLength="100" strokeWidth="3"
          strokeDasharray="4 16" strokeDashoffset={-phase * (70 - Math.abs(i - 2.5) * 14)} /></g>;
    }) : vector ? <>
      <path d="M48 204L292 164L435 62" stroke={amber} strokeWidth="3" fill="none" />
      <path d="M48 204L435 62" stroke={cyan} strokeWidth="3" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - phase} />
      <circle cx={48 + 387 * phase} cy={204 - 142 * phase} r="6" fill={cyan} />
      <text x="156" y="197">A</text><text x="381" y="133">B</text><text x="220" y="116">A + B</text>
    </> : <>
      {uncertain && <polyline points={line} fill="none" strokeWidth="38" stroke={cyan} opacity=".12" />}
      <polyline points={line} fill="none" stroke={cyan} strokeWidth="3" />
      {dept === 'D16' && n === 4 && <path d={`M${x(phase)-44} ${y(phase)+44*7*(16*phase+8)/548}l88 ${-88*7*(16*phase+8)/548}`} fill="none" stroke={amber} strokeWidth="3" />}
      {(sampled || residuals || sea) && samples.filter((_, i) => i % 10 === 0).map((u, i) => {
        const obs = y(u) + (residuals ? 14 * Math.sin(i * 4) : electronics && n === 9 && i === 4 ? -80 : 0);
        return <g key={i}><path d={`M${x(u)} ${sampled ? 204 : y(u)}V${obs}`} stroke={amber} />
          <circle cx={x(u)} cy={obs} r="4.5" fill={amber} /></g>;
      })}
      <path d={`M${x(phase)} 204V${y(phase)}`} stroke={ink} strokeDasharray="5 4" />
      <circle cx={x(phase)} cy={y(phase)} r="12" fill={ink} opacity=".2" />
      <circle cx={x(phase)} cy={y(phase)} r="5" fill={ink} />
    </>}
    <text x="24" y="234" className="process-note">Illustration · relative scale</text>
    <text x="596" y="234" textAnchor="end">{axis} →</text>
  </>;
}

export function ProcessDiagram({ animation, phase }: { animation: AnimationRecord; phase: number }) {
  return <svg viewBox="0 0 640 250" className={'animation-svg process-svg ' + animation.type + '-svg'} aria-hidden="true">
    {animation.type === 'tidal-correction' || animation.type === 'sonar-pulse-echo'
      ? <Water phase={phase} echo={animation.type === 'sonar-pulse-echo'} />
      : animation.type === 'buoyancy-forces' ? <FloatBalance phase={phase} /> : <Trace id={animation.id} phase={phase} />}
  </svg>;
}
