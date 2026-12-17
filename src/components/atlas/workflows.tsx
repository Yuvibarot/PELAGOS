import {
  aqua,
  gold,
  white,
  violet,
  coral,
  base,
  sea,
  repeat,
  line,
  shape,
  box,
  dot,
  at,
  arrow,
  trace,
  stream,
  thinGrid,
  ship,
  probe,
  vehicle,
  satellite,
  scene,
  plate,
  type Scene,
} from './draw';

type Point = [number, number];
const shapes = {
  question: (
    <>
      {dot(0, -4, 35, 'none', aqua)}
      {line('M-12 -14Q-9 -34 9 -23Q22 -13 3 -3L0 4', white, 6)}
      {dot(0, 16, 4, gold)}
    </>
  ),
  sample: at(0, 0, probe, 0.86),
  ship: at(0, 13, ship, 0.36),
  satellite: at(0, 0, satellite, 0.38, -14),
  plane: shape('M-37 0L-9 -10L-24 -38L-8 -38L12 -12L41 0L12 10L-8 38H-24L-9 10L-37 20Z', aqua),
  vehicle: at(0, 0, vehicle('rov', 0.15), 0.39),
  sub: at(0, 0, vehicle('sub', 0.6), 0.45),
  chart: (
    <>
      {line('M-34 -31V29H35', white, 3)}
      {line('M-23 12L-9 -9L8 0L30 -25', aqua, 4)}
      {dot(30, -25, 5, gold)}
    </>
  ),
  table: (
    <>
      {box(-34, -31, 68, 62, base, aqua)}
      {repeat(3, (i) => line(`M-34 ${-18 + 15 * i}h68M${-19 + i * 15} -31v62`, white, 2))}
      {box(-17, -14, 11, 11, gold)}
    </>
  ),
  gear: (
    <>
      {repeat(8, (i) => at(0, 0, box(-6, -38, 12, 25, aqua), 1, i * 45))}
      {dot(0, 0, 25, base, aqua)}
      {dot(0, 0, 12, gold)}
    </>
  ),
  file: (
    <>
      {box(-26, -35, 52, 70, base, white)}
      {repeat(4, (i) => line(`M-14 ${-6 + 10 * i}h${26 - i * 3}`, aqua, 3))}
      {box(-15, -24, 30, 8, gold)}
    </>
  ),
  camera: (
    <>
      {box(-35, -18, 70, 49, sea, aqua)}
      {box(-20, -29, 29, 14, aqua)}
      {dot(5, 6, 14, base, white)}
      {dot(8, 2, 6, gold)}
    </>
  ),
  code: (
    <>
      {box(-39, -28, 78, 56, base, aqua)}
      {line('M-15 -11l-12 12 12 12M15 -11l12 12-12 12M6 -15L-6 16', white, 4)}
    </>
  ),
  link: (
    <>
      {repeat(3, (i) =>
        at(
          0,
          0,
          <>
            {line('M0 0V-31', white, 3)}
            {dot(0, -31, 9, aqua)}
          </>,
          1,
          120 * i,
        ),
      )}
      {dot(0, 0, 11, gold)}
    </>
  ),
  data: (
    <>
      {repeat(3, (i) =>
        at(
          0,
          18 - i * 20,
          <>
            {box(-33, -6, 66, 20, base, aqua)}
            {dot(-20, 4, 4, gold)}
            {line('M-4 4H22', white, 3)}
          </>,
        ),
      )}
    </>
  ),
  brain: (
    <>
      {repeat(4, (i) => repeat(3, (j) => line(`M-27 ${-30 + 20 * i}L26 ${-23 + 23 * j}`, violet, 2)))}
      {repeat(4, (i) => dot(-27, i * 20 - 30, 6, aqua))}
      {repeat(3, (i) => dot(26, i * 23 - 23, 7, gold))}
    </>
  ),
  people: (
    <>
      {repeat(2, (i) =>
        at(
          i ? 14 : -14,
          i ? -4 : 3,
          <>
            {dot(0, -16, 12, i ? gold : aqua)}
            {shape('M-16 25V12Q1 -12 16 12V25Z', i ? gold : aqua)}
          </>,
        ),
      )}
    </>
  ),
  watch: (
    <>
      {dot(0, 0, 34, base, white)}
      {line('M0 -23V0L18 7', aqua, 5)}
      {dot(0, 0, 5, gold)}
    </>
  ),
  lock: (
    <>
      {line('M-17 -5V-20A17 17 0 0 1 17 -20V0', aqua, 6)}
      {box(-29, -7, 58, 41, base, white)}
      {dot(0, 8, 6, gold)}
      {line('M0 11V22', gold, 5)}
    </>
  ),
  aim: (
    <>
      {repeat(3, (i) => dot(0, 0, i * 13 + 8, 'none', aqua))}
      {arrow(0, 0, 33, -31, gold, 5)}
    </>
  ),
  gap: (
    <>
      {line('M-33 -30V30M32 -30V30', white, 5)}
      {arrow(-31, 0, 23, 0, aqua)}
      {arrow(30, 0, -23, 0, gold)}
    </>
  ),
  check: (
    <>
      {shape('M-31 -24L0 -38L31 -24V9Q25 28 0 39Q-27 27 -31 8Z', sea, aqua)}
      {line('M-17 0L-4 14L17 -13', white, 6)}
    </>
  ),
  flag: (
    <>
      {line('M-22 -30V35', white, 5)}
      {shape('M-20 -31H30L16 -12L30 5H-20Z', coral)}
    </>
  ),
  book: (
    <>
      {shape('M0 -18Q-26 -34 -37 -23V25Q-19 17 0 32Q17 17 37 25V-23Q23 -33 0 -18Z', sea, aqua)}
      {line('M0 -17V27', gold, 4)}
    </>
  ),
  school: (
    <>
      {shape('M-41 -12L0 -33L41 -12L0 9Z', aqua)}
      {line('M-24 0V18Q0 34 24 18V0M37 -12V20', white, 4)}
    </>
  ),
  funds: (
    <>
      {repeat(4, (i) => (
        <ellipse key={i} rx="29" ry="12" cy={26 - i * 15} fill={base} stroke={gold} strokeWidth="3" />
      ))}
    </>
  ),
  talk: (
    <>
      {shape('M-32 -26H32V14H2L-21 34V14H-32Z', sea, aqua)}
      {repeat(3, (i) => dot(-16 + i * 16, -5, 4, white))}
    </>
  ),
  search: (
    <>
      {dot(-7, -9, 24, 'none', aqua)}
      {line('M11 10L31 30', white, 8)}
      {line('M-16 -7h18M-7 -16v18', gold, 4)}
    </>
  ),
  wave: <>{repeat(3, (i) => line(`M-40 ${-21 + i * 20}q12 -20 26 0t26 0t26 0`, i === 1 ? gold : aqua, 4))}</>,
  map: (
    <>
      {shape('M-38 -19L-12 -33L11 -20L38 -32V20L12 34L-12 21L-38 32Z', sea, aqua)}
      {line('M-12 -32V21M11 -19V32', white, 2)}
      {dot(0, 0, 7, gold)}
    </>
  ),
  balance: (
    <>
      {line('M0 -23V33M-21 33H21M-34 -21H34M-29 -18L-41 11H-17L-29 -18M29 -18L17 11H41L29 -18', white, 3)}
      {dot(0, -21, 7, gold)}
    </>
  ),
};
type Icon = keyof typeof shapes;
const layouts: Record<string, Point[]> = {
  system: [
    [92, 166],
    [241, 79],
    [393, 255],
    [548, 166],
  ],
  loop: [
    [89, 166],
    [315, 76],
    [547, 166],
    [315, 262],
  ],
  ledger: [
    [85, 228],
    [232, 185],
    [391, 142],
    [548, 99],
  ],
  report: [
    [81, 87],
    [229, 249],
    [406, 89],
    [557, 246],
  ],
  method: [
    [80, 174],
    [237, 174],
    [394, 174],
    [551, 174],
  ],
  compare: [
    [70, 168],
    [260, 74],
    [260, 260],
    [527, 168],
  ],
  handoff: [
    [91, 94],
    [293, 94],
    [347, 245],
    [549, 245],
  ],
  parallel: [
    [86, 167],
    [242, 167],
    [398, 167],
    [554, 167],
  ],
  branch: [
    [83, 169],
    [313, 75],
    [542, 169],
    [313, 263],
  ],
};
type Station = [Icon, string];
function flow(kind: keyof typeof layouts, ...stations: [Station, Station, Station, Station]): Scene {
  return {
    steps: stations.map((s) => s[1]),
    ...scene('Inspect a step', 'First', 'Last', (t, v) => {
      const points = layouts[kind],
        index = Math.round(v * 3);
      const active = Math.round(t * 3);
      const links =
        kind === 'parallel'
          ? []
          : kind === 'compare'
            ? [
                [0, 1],
                [0, 2],
                [1, 3],
                [2, 3],
              ]
            : kind === 'branch'
              ? [
                  [0, 1],
                  [0, 2],
                  [0, 3],
                ]
              : kind === 'loop'
                ? [
                    [0, 1],
                    [1, 2],
                    [2, 3],
                    [3, 0],
                  ]
                : [
                    [0, 1],
                    [1, 2],
                    [2, 3],
                  ];
      const [x, y] = points[index];
      return {
        ...plate(
          <>
            {thinGrid}
            {kind === 'parallel' &&
              repeat(4, (i) => line(`M${points[i][0] - 53} 258h106`, i === index ? gold : aqua, 5))}
            {links.map(([from, to]) => {
              const [ax, ay] = points[from],
                [bx, by] = points[to],
                dx = bx - ax,
                dy = by - ay;
              const len = Math.hypot(dx, dy);
              const route = `M${ax} ${ay}L${bx} ${by}`;
              return (
                <g key={from + ':' + to} opacity={index === from || index === to ? 1 : 0.51}>
                  {stream(route, t, index === from || index === to ? gold : aqua, 4)}
                  {arrow(
                    bx - (dx * 87) / len,
                    by - (dy * 87) / len,
                    (dx * 26) / len,
                    (dy * 26) / len,
                    white,
                    4,
                  )}
                </g>
              );
            })}
            {repeat(4, (i) =>
              at(
                points[i][0],
                points[i][1],
                <>
                  {dot(0, 0, i === index ? 59 : 48, base, i === index ? gold : aqua)}
                  {i === active && (
                    <circle
                      r="65"
                      fill="none"
                      stroke={aqua}
                      strokeWidth="4"
                      strokeDasharray="63 39"
                      strokeDashoffset={-250 * t}
                    />
                  )}
                  {at(0, 0, shapes[stations[i][0]], i === index ? 1.15 : 0.9)}
                </>,
              ),
            )}
            {dot(x, y + 50, 6, gold)}
          </>,
          [stations[0][1], ...points[0]],
          [stations[3][1], ...points[3]],
        ),
        inspection: index + 1 + ' / 4 · ' + stations[index][1],
      };
    }),
  };
}
export const workflows: Record<string, Scene> = {
  'D08-L4-M09': flow(
    'system',
    ['vehicle', 'Robot'],
    ['sample', 'Sensor'],
    ['link', 'ROS 2 graph'],
    ['code', 'Simulation'],
  ),
  'D08-L4-M10': flow(
    'loop',
    ['vehicle', 'Vehicle'],
    ['flag', 'Fault'],
    ['search', 'Review'],
    ['file', 'Record'],
  ),
  'D08-L4-M11': flow(
    'method',
    ['vehicle', 'Mission'],
    ['data', 'Log'],
    ['chart', 'Analysis'],
    ['code', 'Project'],
  ),
  'D09-L4-M11': flow(
    'handoff',
    ['sub', 'Submersible'],
    ['people', 'Team'],
    ['talk', 'Communication'],
    ['file', 'Record'],
  ),
  'D10-L4-M11': flow(
    'ledger',
    ['sample', 'Instrument'],
    ['data', 'Record'],
    ['chart', 'Analysis'],
    ['file', 'Claim'],
  ),
  'D11-L1-M03': scene('Schedule window', 'Short', 'Long', (t, v) =>
    plate(
      <>
        {thinGrid}
        {at(161, 168, shapes.watch, 3.2)}
        {at(161, 168, arrow(0, 0, 0, -91, coral, 4), 1, 357 * t)}
        {repeat(4, (i) => (
          <>
            {box(331, 65 + i * 58, 247, 30, base, aqua)}
            {box(336 + i * 13, 69 + i * 58, 49 + (i % 2 ? 85 : 125) * v, 22, [gold, aqua, violet, coral][i])}
          </>
        ))}
        {line(`M${331 + 248 * t} 38V301`, white, 4)}
      </>,
      ['Clock', 156, 164],
      ['Time windows', 441, 167],
    ),
  ),
  'D11-L3-M07': flow(
    'loop',
    ['ship', 'Platform'],
    ['people', 'Team'],
    ['flag', 'Pause'],
    ['wave', 'Environment'],
  ),
  'D11-L4-M10': flow(
    'branch',
    ['aim', 'Objective'],
    ['people', 'Crew'],
    ['ship', 'Platform'],
    ['sample', 'Science'],
  ),
  'D12-L3-M08': flow(
    'method',
    ['flag', 'Risk'],
    ['search', 'Inspection'],
    ['check', 'Review'],
    ['file', 'Record'],
  ),
  'D12-L4-M10': flow(
    'compare',
    ['question', 'Question'],
    ['balance', 'Trade-offs'],
    ['file', 'Evidence'],
    ['check', 'Review'],
  ),
  'D12-L4-M11': flow(
    'branch',
    ['search', 'Survey'],
    ['map', 'Route'],
    ['vehicle', 'Inspection'],
    ['wave', 'Environment'],
  ),
  'D14-L1-M01': flow(
    'ledger',
    ['question', 'Question'],
    ['data', 'Data'],
    ['brain', 'AI model'],
    ['file', 'Claim'],
  ),
  'D14-L1-M03': flow(
    'loop',
    ['people', 'People'],
    ['flag', 'Limits'],
    ['search', 'Review'],
    ['check', 'Decision'],
  ),
  'D14-L4-M11': flow('system', ['file', 'Licence'], ['code', 'Code'], ['table', 'Split'], ['chart', 'Report']),
  'D15-L1-M01': flow(
    'method',
    ['question', 'Question'],
    ['data', 'Source'],
    ['code', 'Transform'],
    ['chart', 'Result'],
  ),
  'D15-L3-M09': flow(
    'loop',
    ['question', 'Question'],
    ['data', 'Source'],
    ['gear', 'Reproduce'],
    ['file', 'Result'],
  ),
  'D15-L4-M11': flow(
    'parallel',
    ['ship', 'Hydrography'],
    ['map', 'GIS'],
    ['search', 'Research'],
    ['brain', 'AI'],
  ),
  'D19-L2-M04': scene('Matrix column', 'Left', 'Right', (t, v) =>
    plate(
      <>
        {thinGrid}
        {repeat(5, (i) =>
          repeat(5, (j) =>
            box(159 + 65 * i, 48 + 49 * j, 59, 43, i - j >= 2 ? coral : i - j >= 0 ? gold : aqua),
          ),
        )}
        {box(155 + 65 * Math.round(4 * v), 40, 67, 258, 'none', white)}
        {box(149, 44 + 196 * t, 335, 50, 'none', white)}
        {arrow(114, 289, 0, -236)}
        {arrow(140, 310, 358, 0)}
      </>,
      ['Severity', 112, 96],
      ['Likelihood', 440, 310],
    ),
  ),
  'D19-L2-M05': flow('loop', ['people', 'Brief'], ['talk', 'Confirm'], ['file', 'Record'], ['book', 'Debrief']),
  'D19-L2-M06': flow(
    'method',
    ['people', 'Individual'],
    ['file', 'Screening'],
    ['search', 'Clinical review'],
    ['school', 'Programme'],
  ),
  'D19-L3-M07': flow(
    'ledger',
    ['book', 'Standard'],
    ['file', 'Manual'],
    ['people', 'Competence'],
    ['check', 'Assurance'],
  ),
  'D19-L3-M09': flow(
    'parallel',
    ['wave', 'Recreation'],
    ['sample', 'Scientific'],
    ['gear', 'Commercial'],
    ['ship', 'Offshore'],
  ),
  'D19-L4-M10': flow(
    'system',
    ['question', 'Scope'],
    ['people', 'Permission'],
    ['wave', 'Impact'],
    ['file', 'Record'],
  ),
  'D19-L4-M11': flow(
    'handoff',
    ['people', 'Role'],
    ['flag', 'Hazards'],
    ['school', 'Training'],
    ['search', 'Review'],
  ),
  'D20-L1-M01': flow(
    'loop',
    ['search', 'Observation'],
    ['chart', 'Variable'],
    ['question', 'Question'],
    ['aim', 'Expectation'],
  ),
  'D20-L1-M03': flow(
    'ledger',
    ['camera', 'Observation'],
    ['file', 'Field note'],
    ['flag', 'Uncertainty'],
    ['link', 'Evidence'],
  ),
  'D20-L2-M06': flow(
    'compare',
    ['aim', 'Objective'],
    ['sample', 'Instrument'],
    ['people', 'Team'],
    ['file', 'Report'],
  ),
  'D20-L3-M08': flow(
    'report',
    ['file', 'Citation'],
    ['data', 'Archive'],
    ['code', 'Transform'],
    ['chart', 'Reproduction'],
  ),
  'D20-L4-M10': flow(
    'compare',
    ['search', 'Search'],
    ['book', 'Literature'],
    ['gap', 'Research gap'],
    ['aim', 'Proposal'],
  ),
  'D20-L4-M11': flow(
    'loop',
    ['balance', 'Ethics'],
    ['lock', 'Permission'],
    ['link', 'Sharing'],
    ['file', 'Credit'],
  ),
  'D22-L3-M09': flow(
    'loop',
    ['flag', 'Hazard'],
    ['check', 'Barrier'],
    ['file', 'Report'],
    ['book', 'Learning'],
  ),
  'D22-L4-M11': flow(
    'branch',
    ['plane', 'Aircraft'],
    ['gear', 'Engineering'],
    ['data', 'Evidence'],
    ['people', 'Roles'],
  ),
  'D23-L4-M11': flow(
    'loop',
    ['question', 'Question'],
    ['satellite', 'Spacecraft'],
    ['gear', 'Test'],
    ['file', 'Evidence'],
  ),
  'D24-L1-M01': flow(
    'ledger',
    ['aim', 'Interest'],
    ['people', 'Role'],
    ['gear', 'Skills'],
    ['file', 'Evidence'],
  ),
  'D24-L1-M02': flow(
    'report',
    ['question', 'Question'],
    ['code', 'Artifact'],
    ['chart', 'Result'],
    ['flag', 'Limit'],
  ),
  'D24-L1-M03': scene('Illustrative costs', 'Smaller', 'Larger', (t, v) =>
    plate(
      <>
        {thinGrid}
        {at(111, 146, shapes.funds, 1.63)}
        {repeat(3, (i) =>
          box(220, 74 + i * 70, [104 + 85 * v, 61 + 87 * v, 184 - 172 * v][i], 39, [aqua, violet, gold][i]),
        )}
        {trace('M83 255H219V48H590', t, white, 3)}
        {at(525, 176, shapes.balance, 1.41)}
      </>,
      ['Resources', 114, 141],
      ['Buffer', 245, 231],
    ),
  ),
  'D24-L2-M04': flow('compare', ['people', 'Role'], ['gear', 'Skills'], ['gap', 'Gap'], ['file', 'Evidence']),
  'D24-L2-M05': flow(
    'handoff',
    ['question', 'Question'],
    ['people', 'Supervisor'],
    ['code', 'Artifact'],
    ['link', 'Handoff'],
  ),
  'D24-L2-M06': flow(
    'method',
    ['talk', 'Context'],
    ['gear', 'Method'],
    ['flag', 'Failure'],
    ['chart', 'Result'],
  ),
  'D24-L3-M07': flow(
    'compare',
    ['school', 'Programme'],
    ['file', 'Eligibility'],
    ['funds', 'Funding'],
    ['balance', 'Decision'],
  ),
  'D24-L3-M08': flow(
    'ledger',
    ['book', 'Knowledge'],
    ['people', 'Supervision'],
    ['check', 'Authority'],
    ['flag', 'Scope'],
  ),
  'D24-L3-M09': flow(
    'loop',
    ['talk', 'Claim'],
    ['question', 'Question'],
    ['file', 'Evidence'],
    ['flag', 'Boundary'],
  ),
  'D24-L4-M10': flow(
    'loop',
    ['question', 'Question'],
    ['book', 'Method'],
    ['chart', 'Result'],
    ['search', 'Next question'],
  ),
  'D24-L4-M11': flow('loop', ['search', 'Review'], ['gear', 'Skill'], ['funds', 'Buffer'], ['aim', 'Adapt']),
};
