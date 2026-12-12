import { useEffect, useMemo, useState } from 'react';
import { usePreferences } from '../app/PreferencesContext';
import type { AnimationRecord } from '../content/types';
import { getLocalizedText } from '../content/localization';
import { LocalizedPair } from './ContentText';

export function AnimationPlayer({ animation }: { animation: AnimationRecord }) {
  const { preferences } = usePreferences();
  const [frameIndex, setFrameIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const frame = animation.frames[frameIndex] ?? animation.frames[0];
  const reduced = preferences.motion === 'reduced' || (preferences.motion === 'system' && typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const progress = useMemo(() => `${((frameIndex + 1) / animation.frames.length) * 100}%`, [animation.frames.length, frameIndex]);

  useEffect(() => {
    if (!playing || reduced) return undefined;
    const interval = window.setInterval(() => {
      setFrameIndex((current) => {
        if (current >= animation.frames.length - 1) {
          setPlaying(false);
          return current;
        }
        return current + 1;
      });
    }, Math.max(450, 1200 / speed));
    return () => window.clearInterval(interval);
  }, [animation.frames.length, playing, reduced, speed]);

  function restart() {
    setFrameIndex(0);
    setPlaying(false);
  }

  function step(delta: number) {
    setPlaying(false);
    setFrameIndex((current) => Math.min(animation.frames.length - 1, Math.max(0, current + delta)));
  }

  const label = getLocalizedText(frame.label, preferences.language);
  return <section className="animation-player" aria-labelledby={`${animation.id}-title`}>
    <div className="animation-player-heading"><div><span className="eyebrow">Scientific visual</span><h3 id={`${animation.id}-title`}><LocalizedPair text={animation.title} /></h3></div><span className="status-pill status-cyan">Educational model</span></div>
    <div className={`animation-graphic animation-${animation.type}`} role="img" aria-label={`${label}: ${getLocalizedText(frame.detail, preferences.language)}`}>
      <div className="animation-surface"><span className="animation-node animation-node-a" /><span className="animation-node animation-node-b" /><span className="animation-path" style={{ width: progress }} /><span className="animation-frame-marker" style={{ left: progress }} /></div>
      <div className="animation-frame-copy"><strong>{label}</strong><LocalizedPair text={frame.detail} /></div>
    </div>
    <p className="animation-mechanism"><LocalizedPair text={animation.mechanism} /></p>
    <div className="animation-controls" role="group" aria-label="Animation controls">
      <button className="button button-quiet" type="button" onClick={() => setPlaying(true)} disabled={playing || frameIndex === animation.frames.length - 1} aria-label="Play animation">Play</button>
      <button className="button button-quiet" type="button" onClick={() => setPlaying(false)} disabled={!playing} aria-label="Pause animation">Pause</button>
      <button className="button button-quiet" type="button" onClick={restart} aria-label="Restart animation">Restart</button>
      <button className="button button-quiet" type="button" onClick={() => step(-1)} disabled={frameIndex === 0} aria-label="Step animation backward">Step back</button>
      <button className="button button-quiet" type="button" onClick={() => step(1)} disabled={frameIndex === animation.frames.length - 1} aria-label="Step animation forward">Step forward</button>
      <label className="speed-control">Speed<select value={speed} onChange={(event) => setSpeed(Number(event.target.value))} aria-label="Animation playback speed"><option value="0.5">0.5×</option><option value="1">1×</option><option value="1.5">1.5×</option><option value="2">2×</option></select></label>
    </div>
    <p className="animation-accessibility"><strong>Reduced motion:</strong> <LocalizedPair text={animation.reducedMotion} /></p>
    <details className="model-boundary"><summary>Model boundary</summary><ul><li><LocalizedPair text={animation.staticFallback} /></li>{animation.limitations.map((limitation, index) => <li key={index}><LocalizedPair text={limitation} /></li>)}</ul></details>
  </section>;
}
