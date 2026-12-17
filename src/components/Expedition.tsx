import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { usePreferences } from '../app/PreferencesContext';
import { Icon } from './Icon';
import ocean from '../assets/expeditions/ocean.webp';
import robot from '../assets/expeditions/robot.webp';
import orbit from '../assets/expeditions/orbit.webp';

const scenes = [
  {
    name: 'Ocean life', art: ocean, alt: 'A humpback whale among silver fish below a research vessel at dusk',
    title: 'From the abyss', end: 'to the cosmos.',
    intro: 'Explore ocean science, engineering and space through interactive labs and bilingual lessons.',
    subject: 'Humpback whale', label: 'Marine biology', href: '/departments/D13',
    question: 'How can a research team observe a whale without getting close? Compare cameras and underwater listening in marine biology.',
  },
  {
    name: 'Robotics', art: robot, alt: 'A tethered research robot illuminates the deep seafloor',
    title: 'Into the deep', end: 'with robotics.',
    intro: 'Take the controls of a simulated ROV, plan a mission and see how sensors guide underwater robots.',
    subject: 'Research ROV', label: 'Marine robotics', href: '/departments/D08',
    question: 'Follow the tether back to the ship. How does that connection change what the pilot can see and control?',
  },
  {
    name: 'Space', art: orbit, alt: 'A satellite above the blue curve of Earth at sunrise',
    title: 'A new view', end: 'from orbit.',
    intro: 'Follow a satellite above Earth and discover what observations from space can tell us about the ocean.',
    subject: 'Earth observation', label: 'Space science', href: '/departments/D23',
    question: 'A satellite can see a whole weather system at once. What detail might it miss that a ship can measure?',
  },
];

function Atmosphere({ space }: { space: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const { preferences } = usePreferences();
  useEffect(() => {
    const node = canvas.current;
    const ctx = node?.getContext('2d');
    if (!node || !ctx || preferences.motion === 'reduced') return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let frame = 0;
    let previous = 0;
    let elapsed = 0;
    let x = 0, y = 0, targetX = 0, targetY = 0;
    const parent = node.parentElement!;
    function move(event: PointerEvent) {
      const rect = parent.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 30;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 20;
    }
    function reset() { targetX = 0; targetY = 0; }
    // Draw only the plankton and glints, leaving the artwork and text stationary.
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (now - previous < 32) return;
      elapsed += Math.min(75, now - previous) / 1000;
      previous = now;
      x += (targetX - x) * 0.075;
      y += (targetY - y) * 0.075;
      const w = node.width, h = node.height;
      ctx.clearRect(0, 0, w, h);
      for (let i = 1; i <= 105; i++) {
        const depth = (i * .618) % 1;
        const u = (i * .3719 + elapsed * (space ? 0 : 0.004 * depth)) % 1;
        const v = (i * .2337 + elapsed * (space ? 0 : .012 * (1 + depth))) % 1;
        const px = u * w + depth * x + Math.sin(i + elapsed * .4) * (space ? 0 : 6);
        const py = h * (space ? v : v * .78 + .22) + depth * y;
        ctx.fillStyle = i % 8 ? '#b6ffff' : '#ffe19a';
        ctx.globalAlpha = (0.35 + 0.28 * Math.sin(elapsed * 1.3 + i)) * depth;
        ctx.beginPath();
        ctx.arc(px, py, .45 + depth * depth * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    function sync() {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden && !reduce.matches) frame = requestAnimationFrame(draw);
      else ctx?.clearRect(0, 0, 1320, 650);
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(node);
    parent.addEventListener('pointermove', move);
    parent.addEventListener('pointerleave', reset);
    reduce.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      parent.removeEventListener('pointermove', move);
      parent.removeEventListener('pointerleave', reset);
      reduce.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [preferences.motion, space]);
  return <canvas className="marine-snow" ref={canvas} width="1320" height="650" aria-hidden="true" />;
}

export function Expedition() {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [still, setStill] = useState(false);
  const start = useRef<React.Touch | null>(null);
  const marker = useRef<HTMLButtonElement>(null);
  const selected = scenes[index];
  function change(next: number) {
    setIndex((next + scenes.length) % scenes.length);
    setExpanded(false);
  }
  return <section className={'expedition scene-' + index + (still ? ' scene-still' : '')}
    aria-label="Featured explorations" aria-roledescription="carousel"
    onKeyDown={(event) => {
      if (event.key === 'Escape' && expanded) { setExpanded(false); marker.current?.focus(); }
      if (event.key === 'ArrowLeft') change(index - 1);
      if (event.key === 'ArrowRight') change(index + 1);
    }}>
    <div className="expedition-art" onTouchStart={(e) => { start.current = e.touches.length === 1 ? e.touches[0] : null; }}
      onTouchCancel={() => { start.current = null; }}
      onTouchEnd={(e) => {
        if (start.current === null) return;
        const delta = start.current.clientX - e.changedTouches[0].clientX;
        const vertical = start.current.clientY - e.changedTouches[0].clientY;
        if (Math.abs(delta) > Math.max(60, Math.abs(vertical) * 1.4)) change(index + Math.sign(delta));
        start.current = null;
      }}>
      <img key={selected.art} src={selected.art} alt={selected.alt} fetchPriority="high" />
      {!still && <Atmosphere space={index === 2} />}
      <button ref={marker} className="observation" type="button" aria-label={'Explore ' + selected.subject}
        aria-expanded={expanded} aria-controls="observation-info" onClick={() => setExpanded(!expanded)}>
        <span aria-hidden="true">{expanded ? '−' : '+'}</span>
      </button>
      <aside className="observation-info" hidden={!expanded} id="observation-info">
        <strong>{selected.subject}</strong>
        <p>{selected.question}</p>
        <Link to={selected.href}>{selected.label} <Icon name="arrow-up-right" size={16} /></Link>
      </aside>
    </div>
    <div className="expedition-copy" aria-live="polite">
      <span className="expedition-label">Institute of Ocean, Earth &amp; Beyond</span>
      <div key={index} className="scene-heading">
        <h1>{selected.title} <em>{selected.end}</em></h1>
        <p>{selected.intro}</p>
      </div>
      <div className="expedition-actions">
        <Link className="voyage-button" to={index ? selected.href : '/departments'}>
          {index ? selected.label : 'Start exploring'} <span aria-hidden="true">→</span>
        </Link>
        <Link className="voyage-button voyage-ghost" to="/labs"><Icon name="flask" size={18} />Virtual labs</Link>
      </div>
    </div>
    <div className="expedition-controls">
      <div className="scene-tabs" role="group" aria-label="Choose a scene">
        {scenes.map((item, i) => <button key={item.name} aria-pressed={i === index}
          onClick={() => change(i)}><span>0{i + 1}</span>{item.name}</button>)}
      </div>
      <div className="scene-transport">
        <button className="scene-motion" aria-label={still ? 'Resume background motion' : 'Pause background motion'} onClick={() => setStill(!still)}>
          <Icon name={still ? 'play' : 'pause'} size={17} />
        </button>
        <button aria-label="Previous scene" onClick={() => change(index - 1)}><Icon name="chevron-right" size={20} /></button>
        <button aria-label="Next scene" onClick={() => change(index + 1)}><Icon name="chevron-right" size={20} /></button>
      </div>
    </div>
  </section>;
}
