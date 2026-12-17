import { useId, useRef, useState, type CSSProperties } from 'react';
import type { AnimationRecord } from '../../content/types';
import { type Scene, line, base, gold, aqua, dot } from './draw';
import './illustration.css';

const themes: Record<string, string> = {
  D11: 'maritime-animation',
  D12: 'subsea-animation',
  D13: 'marine-biology-animation',
  'D19-L1-M01': 'diving-water',
  'D19-L1-M03': 'diving-equipment',
  'D19-L4-M11': 'diving-career',
};
function visualClass(moduleId: string, animation: AnimationRecord) {
  if (moduleId.startsWith('D21-')) return 'astronomy-' + animation.id.slice('ANIM-D21-'.length).toLowerCase();
  return themes[moduleId] ?? themes[moduleId.slice(0, 3)] ?? animation.type;
}
type Props = {
  variant: string;
  model: Scene;
  moduleId: string;
  animation: AnimationRecord;
  phase: number;
  label: string;
  zoomed: boolean;
  onInspect: () => void;
  onStageChange: (portion: number) => void;
};

export function Illustration({
  variant,
  model,
  moduleId,
  animation,
  phase,
  label,
  zoomed,
  onInspect,
  onStageChange,
}: Props) {
  const [override, setAdjust] = useState<number | null>(null);
  const adjust = model.steps ? phase * 100 : (override ?? 50);
  function chooseStage(index: number) {
    setFocus(null);
    onStageChange(index / 3);
  }
  const [focus, setFocus] = useState<number | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/[^a-z0-9]/gi, '');
  const variables = Object.fromEntries(
    ['sea', 'sky', 'glow'].map((id) => ['--wash-' + id, 'url(#' + uid + id + ')']),
  ) as CSSProperties;
  const { art, marks, inspection } = model.paint(phase, adjust / 100);
  // Leave space for two 44px touch targets even at a 320px viewport.
  const pins = marks.map(([, x, y]) => [
    Math.max(56, Math.min(584, x + (x > 320 ? 44 : -44))),
    Math.max(54, Math.min(286, y + (y > 160 ? -46 : 46))),
  ]);
  if (Math.abs(pins[0][0] - pins[1][0]) < 111 && Math.abs(pins[0][1] - pins[1][1]) < 111) {
    pins[1][0] = pins[0][0] + (pins[0][0] < 320 ? 113 : -113);
  }
  const selection = focus === null ? null : marks[focus];
  const description =
    adjust === 0
      ? model.low
      : adjust === 100
        ? model.high
        : adjust < 35
          ? 'Near ' + model.low
          : adjust > 65
            ? 'Near ' + model.high
            : 'Middle';
  function inspect(i: number) {
    onInspect();
    setFocus(i === focus ? null : i);
    const node = scroller.current;
    if (node && zoomed && focus !== i)
      node.scrollLeft = (node.scrollWidth * marks[i][1]) / 640 - node.clientWidth / 2;
  }
  return (
    <div className="atlas" data-artwork={moduleId}>
      <div
        ref={scroller}
        className={'animation-graphic diagram-scroll ' + variant + (zoomed ? ' diagram-zoom' : '')}
        tabIndex={zoomed ? 0 : undefined}
        aria-label="Illustrated model"
        role="group"
      >
        <div className="atlas-window">
          <svg
            className={
              'animation-svg atlas-svg ' + animation.type + '-svg ' + visualClass(moduleId, animation) + '-svg'
            }
            viewBox="0 0 640 340"
            role="img"
            aria-label={label + ' · ' + marks.map((m) => m[0]).join(' · ')}
            style={variables}
          >
            <defs>
              <linearGradient id={uid + 'sea'} x1="0" y1="0" x2="0.2" y2="1">
                <stop stopColor="var(--water-top)" />
                <stop offset="1" stopColor="var(--water-bottom)" />
              </linearGradient>
              <linearGradient id={uid + 'sky'} x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="var(--sky-top)" />
                <stop offset=".65" stopColor="var(--sky-bottom)" />
              </linearGradient>
              <radialGradient id={uid + 'glow'}>
                <stop stopColor="#ffcf80" stopOpacity=".76" />
                <stop offset="1" stopColor="#ffcf80" stopOpacity="0" />
              </radialGradient>
            </defs>
            <g className="atlas-art" strokeLinejoin="round" strokeLinecap="round">
              {art}
            </g>
            {selection && (
              <g className="atlas-lens">
                <circle
                  cx={selection[1]}
                  cy={selection[2]}
                  r="484"
                  fill="none"
                  stroke={base}
                  strokeOpacity=".66"
                  strokeWidth="800"
                />
                {dot(selection[1], selection[2], 84, 'none', focus === 0 ? gold : aqua)}
                {dot(selection[1], selection[2], 89, 'none', focus === 0 ? gold : aqua)}
              </g>
            )}
            {marks.map(([, x, y], i) => (
              <g key={i} opacity={focus === null || i === focus ? 1 : 0.42}>
                {line(`M${x} ${y}L${pins[i][0]} ${pins[i][1]}`, base, 5)}
                {line(`M${x} ${y}L${pins[i][0]} ${pins[i][1]}`, i ? aqua : gold, 2.5)}
                {dot(x, y, 4, i ? aqua : gold, base)}
              </g>
            ))}
          </svg>
          {marks.map(([name], i) => (
            <button
              key={i}
              type="button"
              aria-label={'Inspect ' + name}
              aria-pressed={focus === i}
              className="atlas-pin"
              onClick={() => inspect(i)}
              style={{ left: pins[i][0] / 6.4 + '%', top: pins[i][1] / 3.4 + '%' }}
            >
              <b>{i + 1}</b>
            </button>
          ))}
        </div>
      </div>
      {(moduleId === 'D01-L1-M02' || moduleId === 'D10-L2-M04') && (
        <div className="atlas-legend">
          <span>Temperature</span>
          <span>Salinity</span>
        </div>
      )}
      <div className="atlas-key" role="group" aria-label="Focus on a detail">
        {marks.map(([name], i) => (
          <button key={name} type="button" aria-pressed={focus === i} onClick={() => inspect(i)}>
            <b>{i + 1}</b>
            {name}
          </button>
        ))}
      </div>
      <div className="atlas-adjust">
        <div>
          <label htmlFor={uid + 'control'}>{model.control}</label>
          <button
            type="button"
            disabled={override === null && focus === null && !(model.steps && phase > 0)}
            onClick={() => {
              onInspect();
              if (model.steps) onStageChange(0);
              setAdjust(null);
              setFocus(null);
            }}
          >
            Reset view
          </button>
        </div>
        <div>
          <span>{model.low}</span>
          <input
            id={uid + 'control'}
            type="range"
            min="0"
            max={inspection ? 3 : 100}
            value={inspection ? Math.round(adjust * 0.03) : adjust}
            aria-valuetext={inspection ?? description + ' · ' + adjust + ' of 100 on illustrative scale'}
            onChange={(e) => {
              const next = Number(e.currentTarget.value);
              if (model.steps) chooseStage(next);
              else {
                onInspect();
                setAdjust(next);
              }
            }}
          />
          <span>{model.high}</span>
        </div>
        {model.steps && (
          <div className="atlas-stages" role="group" aria-label="Inspect a step">
            {model.steps.map((name, i) => (
              <button
                key={name}
                type="button"
                aria-pressed={i === Math.round(adjust * 0.03)}
                onClick={() => chooseStage(i)}
              >
                {name}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
