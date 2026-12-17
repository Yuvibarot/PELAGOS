import { renderToStaticMarkup } from 'react-dom/server';
import { lessonRegistry } from '../../content/registry';
import { diagramNotes } from './diagramNotes';
import { illustrations } from './index';

const remaining = [...lessonRegistry.values()].filter(
  (record) =>
    !['D16', 'D17', 'D18'].includes(record.departmentId) &&
    !['tidal-correction', 'sonar-pulse-echo', 'ocean-process', 'buoyancy-forces'].includes(
      record.animations[0].type,
    ),
);

it('assigns one model to each of the remaining 221 modules', () => {
  expect(remaining).toHaveLength(221);
  expect(Object.keys(diagramNotes).sort()).toEqual(Object.keys(illustrations).sort());
  expect(Object.values(diagramNotes).every((notes) => notes.length > 0 && notes.every(Boolean))).toBe(true);
  expect(Object.keys(illustrations).sort()).toEqual(remaining.map((r) => r.moduleId).sort());
});
it('renders finite SVG, distinct parameter states and motion for every model', () => {
  const errors: string[] = [];
  const rendered = new Map<string, string>();
  for (const [id, model] of Object.entries(illustrations)) {
    const render = (t: number, v: number) => {
      const { art, marks } = model.paint(t, v);
      const svg = renderToStaticMarkup(<svg>{art}</svg>);
      if (/NaN|Infinity|undefined/.test(svg)) errors.push(id + ' invalid geometry');
      if (
        marks.length !== 2 ||
        marks.some(([name, x, y]) => !name || !(x >= 0 && x <= 640 && y >= 0 && y <= 340))
      )
        errors.push(id + ' pin outside frame');
      return svg;
    };
    const mid = render(0.37, 0.5);
    if (mid === render(0, 0.5) || mid === render(1, 0.5)) errors.push(id + ' static');
    if (render(0, 0) === render(0, 1)) errors.push(id + ' inert start');
    if (render(0.37, 0) === render(0.37, 1)) errors.push(id + ' unresponsive');
    if (rendered.has(mid)) errors.push(id + ' identical to ' + rendered.get(mid));
    rendered.set(mid, id);
  }
  expect([...new Set(errors)]).toEqual([]);
}, 20000);
