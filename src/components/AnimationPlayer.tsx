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
  const progressValue = (frameIndex + 1) / animation.frames.length;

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
      <AnimationSurface animation={animation} progress={progress} progressValue={progressValue} />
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

function AnimationSurface({ animation, progress, progressValue }: { animation: AnimationRecord; progress: string; progressValue: number }) {
  if (animation.type === 'ocean-cross-section') return <svg className="animation-svg ocean-cross-section-svg" viewBox="0 0 640 210" aria-hidden="true"><defs><linearGradient id={`${animation.id}-water`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="var(--color-cyan)" stopOpacity=".32" /><stop offset="1" stopColor="var(--color-abyss-deep)" /></linearGradient></defs><rect width="640" height="210" fill={`url(#${animation.id}-water)`} /><path d="M0 48 C110 39 200 57 310 46 S520 41 640 50" fill="none" stroke="var(--color-warm)" strokeOpacity=".7" /><path d="M0 178 C120 165 190 190 310 174 S520 161 640 180 L640 210 L0 210 Z" fill="var(--color-abyss-deep)" stroke="var(--color-amber)" strokeOpacity=".7" /><path d="M60 48v122M170 48v122M280 48v122M390 48v122M500 48v122" stroke="var(--line-strong)" strokeDasharray="4 8" /><text x="18" y="25" fill="var(--color-muted)" fontSize="12">surface / mixed layer</text><text x="18" y="105" fill="var(--color-muted)" fontSize="12">thermocline</text><text x="18" y="198" fill="var(--color-muted)" fontSize="12">deep ocean</text><circle cx={55 + progressValue * 500} cy={72 + Math.sin(progressValue * Math.PI) * 55} r="7" fill="var(--color-amber)" /><path d={`M${55 + progressValue * 500} 72 L${55 + progressValue * 500} 142`} stroke="var(--color-amber)" strokeWidth="2" strokeDasharray="3 5" /></svg>;
  if (animation.type === 'depth-profile') return <svg className="animation-svg depth-profile-svg" viewBox="0 0 640 210" aria-hidden="true"><path d="M70 22V184M70 184H600" stroke="var(--line-strong)" /><path d="M70 58H600M70 106H600M70 154H600" stroke="var(--line)" /><text x="14" y="28" fill="var(--color-muted)" fontSize="11">0 m</text><text x="8" y="110" fill="var(--color-muted)" fontSize="11">500 m</text><text x="2" y="188" fill="var(--color-muted)" fontSize="11">1000 m</text><path d="M95 35 C150 42 190 54 220 86 S260 135 300 160 S410 178 560 181" fill="none" stroke="var(--color-amber)" strokeWidth="3" /><path d="M95 40 C150 44 210 45 260 55 S320 80 360 98 S430 116 560 124" fill="none" stroke="var(--color-cyan)" strokeWidth="3" /><line x1="70" y1={28 + progressValue * 150} x2="600" y2={28 + progressValue * 150} stroke="var(--color-warm)" strokeDasharray="5 6" /><text x="430" y="202" fill="var(--color-amber)" fontSize="11">temperature</text><text x="535" y="144" fill="var(--color-cyan)" fontSize="11">salinity</text></svg>;
  if (animation.type === 'wave-tide') return <svg className="animation-svg wave-tide-svg" viewBox="0 0 640 210" aria-hidden="true"><path d="M0 130 C70 60 130 60 200 130 S330 200 400 130 S530 60 640 130" fill="none" stroke="var(--color-cyan)" strokeWidth="3" /><path d="M0 163 C90 148 160 178 250 163 S420 148 510 163 S590 178 640 163" fill="none" stroke="var(--color-amber)" strokeWidth="2" strokeDasharray="6 6" /><circle cx={40 + progressValue * 560} cy={130 + Math.sin(progressValue * Math.PI * 4) * 64} r="8" fill="var(--color-warm)" /><circle cx="540" cy="36" r="18" fill="var(--color-amber)" fillOpacity=".65" /><path d="M540 58v32M525 75h30" stroke="var(--color-amber)" strokeOpacity=".8" /><text x="18" y="22" fill="var(--color-muted)" fontSize="12">wind wave</text><text x="18" y="199" fill="var(--color-muted)" fontSize="12">tide level / gravitational forcing</text></svg>;
  if (animation.type === 'circulation-map') return <svg className="animation-svg circulation-map-svg" viewBox="0 0 640 210" aria-hidden="true"><ellipse cx="320" cy="105" rx="240" ry="74" fill="none" stroke="var(--line-strong)" strokeWidth="2" /><path d="M100 105 C150 45 230 45 290 105 S430 165 540 105" fill="none" stroke="var(--color-cyan)" strokeWidth="5" strokeLinecap="round" /><path d="M540 105 C480 165 400 165 340 105 S200 45 100 105" fill="none" stroke="var(--color-amber)" strokeWidth="5" strokeLinecap="round" /><path d={`M${105 + progressValue * 420} 66 l18 6 -14 10`} fill="var(--color-cyan)" /><path d={`M${525 - progressValue * 420} 144 l-18 -6 14 -10`} fill="var(--color-amber)" /><path d="M290 42v54M350 168v-54" stroke="var(--color-teal)" strokeWidth="4" strokeDasharray="7 6" /><text x="20" y="25" fill="var(--color-muted)" fontSize="12">wind-driven gyre</text><text x="20" y="199" fill="var(--color-muted)" fontSize="12">deep return / density-driven flow</text><text x="300" y="32" fill="var(--color-teal)" fontSize="11">upwelling</text><text x="360" y="190" fill="var(--color-teal)" fontSize="11">downwelling</text></svg>;
  return <div className="animation-surface"><span className="animation-node animation-node-a" /><span className="animation-node animation-node-b" /><span className="animation-path" style={{ width: progress }} /><span className="animation-frame-marker" style={{ left: progress }} /></div>;
}
