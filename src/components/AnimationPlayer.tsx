import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../app/useReducedMotion';
import { usePreferences } from '../app/PreferencesContext';
import type { AnimationRecord } from '../content/types';
import { getLocalizedText } from '../content/localization';
import { Icon } from './Icon';
import { Illustration } from './atlas/Illustration';
import { diagramNotes } from './atlas/diagramNotes';
import { illustrations } from './atlas';
import { ProcessDiagram } from './ProcessDiagram';
import { LocalizedPair } from './ContentText';

export function AnimationPlayer({ animation, moduleId }: { animation: AnimationRecord; moduleId: string }) {
  const { preferences } = usePreferences();
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const model = illustrations[moduleId];
  const surface = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const last = animation.frames.length - 1;
  const frameIndex = Math.round(position);
  const frame = animation.frames[frameIndex];
  const phase = last ? position / last : 1;

  const atEnd = position >= last;
  useEffect(() => {
    if (!playing) return;
    if (reduced || atEnd) {
      setPlaying(false);
      return;
    }
    let raf = 0;
    let previous = 0;
    const tick = (time: number) => {
      if (!previous) previous = time;
      if (time - previous >= 32) {
        const delta = (Math.min(80, time - previous) * speed) / 1800;
        setPosition((value) => Math.min(last, value + delta));
        previous = time;
      }
      raf = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      previous = 0;
      if (entry.isIntersecting) raf = requestAnimationFrame(tick);
    });
    observer.observe(surface.current!);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [playing, reduced, speed, last, atEnd]);

  function seek(value: number) {
    setPlaying(false);
    setPosition(Math.max(0, Math.min(last, value)));
  }
  function play() {
    if (reduced) {
      seek(frameIndex === last ? 0 : frameIndex + 1);
      return;
    }
    if (position >= last) setPosition(0);
    setPlaying(true);
  }

  const label = getLocalizedText(frame.label, preferences.language);
  const animationClass = animation.id.startsWith('ANIM-D23-')
    ? `animation-space-${({ ENVIRONMENTS: 'environments', ORBIT: 'orbit', LAUNCH: 'launch', SYSTEMS: 'systems', POWER: 'power', ATTITUDE: 'attitude', NAVIGATION: 'navigation', PAYLOADS: 'payloads', PLANETARY: 'planetary', AUTONOMY: 'autonomy', MISSION: 'mission' } as Record<string, string>)[animation.id.replace('ANIM-D23-', '').split('-')[0]] ?? 'mission'}`
    : animation.id.startsWith('ANIM-D24-')
      ? `animation-career-${({ M01: 'map', M02: 'portfolio', M03: 'financial', M04: 'skills', M05: 'portfolio', M06: 'interview', M07: 'funding', M08: 'research', M09: 'interview', M10: 'research', M11: 'learning' } as Record<string, string>)[animation.id.replace('ANIM-D24-', '')] ?? 'map'}`
      : animation.id.startsWith('ANIM-D22-')
        ? `animation-aviation-${({ HISTORY: 'history', FORCES: 'forces', SYSTEMS: 'systems', AERO: 'airfoil', PROPULSION: 'propulsion', NAV: 'nav', STABILITY: 'stability', INSTRUMENTS: 'instruments', SAFETY: 'safety', TEST: 'research', RESEARCH: 'research' } as Record<string, string>)[animation.id.replace('ANIM-D22-', '').split('-')[0]] ?? 'research'}`
        : `animation-${animation.type}`;
  return (
    <section className="animation-player" aria-labelledby={`${animation.id}-title`}>
      <div className="animation-player-heading">
        <div>
          <span className="eyebrow">Scientific visual</span>
          <h3 id={`${animation.id}-title`}>
            <LocalizedPair text={animation.title} />
          </h3>
        </div>
        <span className="status-pill status-cyan">Educational model</span>
      </div>
      <div ref={surface} className="player-screen">
        <div className="player-strip">
          <span>
            Frame {frameIndex + 1} / {last + 1}
          </span>
          <button type="button" aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)}>
            {zoomed ? 'Fit diagram' : 'Zoom diagram'} <Icon name="search" size={15} />
          </button>
        </div>
        {model ? (
          <Illustration
            variant={animationClass}
            moduleId={moduleId}
            model={model}
            phase={phase}
            zoomed={zoomed}
            animation={animation}
            label={label + ' · ' + getLocalizedText(frame.detail, preferences.language)}
            onInspect={() => setPlaying(false)}
            onStageChange={(portion) => seek(last * portion)}
          />
        ) : (
          <div
            role="img"
            aria-label={`${label}: ${getLocalizedText(frame.detail, preferences.language)}`}
            className={`animation-graphic diagram-scroll ${animationClass} animation-${animation.type}${zoomed ? ' diagram-zoom' : ''}`}
            tabIndex={zoomed ? 0 : undefined}
          >
            <ProcessDiagram animation={animation} phase={phase} />
          </div>
        )}
        <label className="player-timeline">
          <span className="sr-only">Animation frame</span>
          <input
            type="range"
            min="0"
            max={last}
            step={reduced ? 1 : 0.01}
            value={position}
            onKeyDown={(event) => {
              if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
              event.preventDefault();
              seek(frameIndex + (event.key === 'ArrowRight' || event.key === 'ArrowUp' ? 1 : -1));
            }}
            aria-valuetext={label}
            onChange={(event) => seek(Number(event.target.value))}
          />
          <span style={{ width: phase * 100 + '%' }} />
        </label>
        <div className="animation-controls" role="group" aria-label="Animation controls">
          <button
            className="button button-quiet"
            type="button"
            onClick={() => seek(0)}
            aria-label="Restart animation"
            title="Restart"
          >
            ↺
          </button>
          <button
            className="button button-quiet"
            type="button"
            onClick={() => seek(frameIndex - 1)}
            disabled={!position}
            aria-label="Step animation backward"
          >
            <Icon name="chevron-right" />
          </button>
          <button
            className="button button-primary"
            type="button"
            onClick={playing ? () => setPlaying(false) : play}
            aria-label={playing ? 'Pause animation' : 'Play animation'}
          >
            <Icon name={playing ? 'pause' : 'play'} size={16} />
            {reduced ? 'Step' : playing ? 'Pause' : atEnd ? 'Replay' : 'Play'}
          </button>
          <button
            className="button button-quiet"
            type="button"
            onClick={() => seek(frameIndex + 1)}
            disabled={atEnd}
            aria-label="Step animation forward"
          >
            <Icon name="chevron-right" />
          </button>
          <label className="speed-control">
            <select
              value={speed}
              disabled={reduced}
              onChange={(event) => setSpeed(Number(event.target.value))}
              aria-label="Animation playback speed"
            >
              {[0.5, 1, 1.5, 2].map((value) => (
                <option value={value} key={value}>
                  {value}×
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="animation-frame-copy" aria-live="polite">
          <strong>{label}</strong>
          <LocalizedPair text={frame.detail} />
        </div>
      </div>
      {model && (
        <div className="diagram-notes" role="group" aria-label="Diagram notes">
          {diagramNotes[moduleId]?.map((note, i) => (
            <span key={i}>{note}</span>
          ))}
        </div>
      )}
      <p className="animation-mechanism">
        <LocalizedPair text={animation.mechanism} />
      </p>
      <p className="animation-accessibility">
        <strong>Reduced motion:</strong> <LocalizedPair text={animation.reducedMotion} />
      </p>
      <details className="model-boundary">
        <summary>Model boundary</summary>
        <ul>
          <li>
            <LocalizedPair text={animation.staticFallback} />
          </li>
          {animation.limitations.map((limitation, index) => (
            <li key={index}>
              <LocalizedPair text={limitation} />
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
