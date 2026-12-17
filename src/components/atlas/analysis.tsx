import {
  aqua,
  gold,
  white,
  violet,
  coral,
  base,
  repeat,
  line,
  box,
  dot,
  at,
  stream,
  curve,
  glowPoint,
  thinGrid,
  scene,
  plate,
  type Scene,
} from './draw';

function scatter(
  kind:
    'bias' | 'precision' | 'fit' | 'test' | 'error' | 'classify' | 'shift' | 'repeat' | 'replication' | 'claim',
) {
  const control = {
    bias: 'Measurement offset',
    precision: 'Scatter',
    fit: 'Calibration slope',
    test: 'Holdout portion',
    error: 'Estimate error',
    classify: 'Decision boundary',
    shift: 'Domain shift',
    repeat: 'Replication spread',
    replication: 'Group separation',
    claim: 'Sample size',
  }[kind];
  return scene(control, 'Less', 'More', (t, v) => {
    const groups = ['classify', 'shift', 'replication'].includes(kind);
    const count = kind === 'claim' ? 8 + Math.round(v * 42) : 32;
    const ideal = (x: number) => 270 - (x - 76) * (kind === 'fit' ? 0.18 + 0.28 * v : 0.39);
    const bias = kind === 'bias' ? v * 71 : 0;
    const spread = ['precision', 'error', 'repeat'].includes(kind) ? 6 + 69 * v : 26;
    const observed = (i: number): [number, number] => {
      const x = 95 + (i * 438) / count;
      if (groups) {
        const b = i % 2;
        return [
          183 + b * (kind === 'shift' ? 279 - 190 * v : 237) + 76 * Math.cos(i * 4),
          119 + (kind === 'replication' ? v * 116 : 86) * b + 54 * Math.sin(i * 17),
        ];
      }
      return [x, ideal(x) + Math.cos(i * 8) * spread * 0.68 - bias];
    };
    return plate(
      <>
        {thinGrid}
        {line('M67 26V299H591', white, 2)}
        {groups
          ? line(`M${kind === 'classify' ? 159 + v * 288 : 307} 37l-22 245`, white, 3, '7 6')
          : line(`M79 ${ideal(79)}L545 ${ideal(545)}`, aqua, 4)}
        {kind === 'shift' && (
          <>
            {box(343, 88, 160, 125, 'none', violet)}
            {line(`M423 87H${463 - 190 * v}`, gold, 4)}
            {box(382 - 190 * v, 145, 166, 119, 'none', gold)}
          </>
        )}
        {kind === 'classify' && (
          <g opacity=".09">
            {box(67, 37, 81 + 288 * v, 245, aqua)}
            {box(148 + 288 * v, 37, 437 - 288 * v, 245, gold)}
          </g>
        )}
        {kind === 'test' && box(515 - 160 * v, 46, 44 + 160 * v, 237, '#c99ff435', violet)}
        {kind === 'bias' && line(`M79 ${ideal(79) - bias}L545 ${ideal(545) - bias}`, coral, 3)}
        {repeat(count, (i) => {
          const [x, y] = observed(i);
          const c = groups ? (i % 2 ? gold : aqua) : kind === 'test' && x >= 515 - 160 * v ? violet : gold;
          return (
            <g opacity={i / count < t + 0.18 ? 1 : 0.56}>
              {kind === 'error' && line(`M${x} ${y}V${ideal(x)}`, coral, 2)}
              {groups && i % 2 ? box(x - 5, y - 5, 10, 10, c, undefined, 1) : dot(x, y, 5, c)}
            </g>
          );
        })}
        {glowPoint(...observed(Math.round(t * (count - 1))), white, 7)}
        {kind === 'repeat' &&
          repeat(4, (i) => line(`M${120 + i * 106} ${ideal(120 + i * 106) - spread}v${spread * 2}`, violet, 4))}
      </>,
      [groups ? 'Group A' : kind === 'error' ? 'Reference' : 'Observations', ...observed(4)],
      [
        groups
          ? 'Group B'
          : kind === 'test'
            ? 'Held out'
            : kind === 'bias'
              ? 'Shifted fit'
              : kind === 'precision'
                ? 'Spread'
                : 'Trend',
        ...observed(Math.floor(count * 0.76) | 1),
      ],
    );
  });
}
function pixels(kind: 'bands' | 'mask' | 'sampling' | 'metadata' | 'cube' | 'license') {
  const stack = kind === 'metadata' || kind === 'cube';
  return scene(
    {
      bands: 'Band blend',
      mask: 'Mask coverage',
      sampling: 'Sampling interval',
      metadata: 'Layer separation',
      cube: 'Selected slice',
      license: 'Scene selection',
    }[kind],
    'Low',
    'High',
    (t, v) => {
      const index = kind === 'cube' ? Math.min(3, Math.floor(v * 4)) : -1;
      const grid = (k: number) =>
        repeat(12, (i) =>
          repeat(7, (j) => {
            const value = (1 + Math.sin(i * 0.76 + j * 0.54 + k * 0.87)) / 2;
            const masked = kind === 'mask' && (Math.sin(i * 2.3) + Math.cos(j * 3) + 2) / 4 < v;
            const selected = kind === 'sampling' && (i + j * 2) % (2 + Math.round(5 * v)) === 0;
            const color = masked
              ? base
              : `hsl(${(kind === 'bands' ? 208 - v * 112 : 204) - value * 53},58%,${27 + 26 * value}%)`;
            return (
              <>
                {box(i * 26, j * 26, 24, 24, color, selected ? gold : undefined, 2)}
                {masked && line(`M${i * 26 + 4} ${j * 26 + 20}l16 -16`, white, 1.5)}
                {selected && dot(i * 26 + 12, j * 26 + 12, 5, gold)}
              </>
            );
          }),
        );
      const d = kind === 'metadata' ? 9 + v * 34 : 37;
      return plate(
        <>
          {thinGrid}
          {stack ? (
            repeat(4, (i) =>
              at(
                240,
                161 - i * d,
                <g transform="matrix(.89 .28 -.78 .28 0 0)" opacity={index === -1 || index === i ? 1 : 0.44}>
                  {grid(i)}
                  {box(0, 0, 312, 182, 'none', index === i ? gold : aqua, 0)}
                  {line(`M${312 * t} 0V182`, white, 4)}
                </g>,
              ),
            )
          ) : (
            <>
              {at(59, 59, grid(0), 1.25)}
              {line(`M${58 + 389 * t} 57v229`, white, 3)}
              {kind === 'license' && (
                <>
                  {box(78 + 151 * v, 96, 174, 137, 'none', gold)}
                  {box(458, 46, 166, 240, base, aqua)}
                  {repeat(4, (i) =>
                    repeat(4, (j) =>
                      box(
                        469 + i * 37,
                        63 + j * 51,
                        32,
                        44,
                        i === j ? aqua : (i + j + Math.floor(v * 6)) % 5 === 0 ? coral : base,
                        white,
                      ),
                    ),
                  )}
                </>
              )}
              {kind !== 'license' &&
                repeat(7, (i) =>
                  box(
                    490,
                    62 + 32 * i,
                    18 + 93 * (0.5 + 0.44 * Math.sin(0.89 * i + t + v * 2)),
                    18,
                    [gold, aqua, violet][i % 3],
                    undefined,
                    3,
                  ),
                )}
            </>
          )}
        </>,
        [stack ? 'Array layers' : 'Image cells', stack ? 245 : 142, stack ? 169 - d : 104],
        [
          kind === 'cube'
            ? 'Slice'
            : stack
              ? 'Coordinates'
              : kind === 'sampling'
                ? 'Sample pattern'
                : kind === 'license'
                  ? 'Error table'
                  : 'Pixel profile',
          stack ? 379 : 525,
          stack ? 209 : 201,
        ],
      );
    },
  );
}
function record(
  mode:
    | 'missing'
    | 'forecast'
    | 'uncertainty'
    | 'validation'
    | 'limit'
    | 'model'
    | 'sensor'
    | 'watch'
    | 'performance'
    | 'output',
) {
  return scene(
    {
      missing: 'Missing window',
      forecast: 'Forecast horizon',
      uncertainty: 'Error band',
      validation: 'Input offset',
      limit: 'Flag threshold',
      model: 'Model weight',
      sensor: 'Observation interval',
      watch: 'Workload pattern',
      performance: 'Trial variation',
      output: 'Reporting window',
    }[mode],
    'Low',
    'High',
    (t, v) => {
      const center = (u: number) => 165 - 44 * Math.sin(u * 11) - 29 * u;
      const band = mode === 'uncertainty' ? 12 + 56 * v : 21;
      const b = mode === 'forecast' ? 0.8 - v * 0.45 : 0.71;
      const n = mode === 'sensor' ? 42 - Math.floor(34 * v) : 28;
      const values = (u: number) =>
        center(u) +
        Math.sin(u * 64) * (mode === 'performance' ? v * 58 : 19) +
        (mode === 'validation' ? v * 67 : 0);
      const path = (from: number, to: number) =>
        curve((u) => [53 + (from + u * (to - from)) * 524, center(from + u * (to - from))]);
      return plate(
        <>
          {thinGrid}
          {line('M52 41V281H596', white)}
          {mode === 'missing' ? (
            <>
              {line(path(0, 0.49 - v * 0.27), aqua, 4)}
              {line(path(0.51 + v * 0.27, 1), aqua, 4)}
              {box(53 + 524 * (0.49 - v * 0.27), 55, 524 * (0.02 + 0.54 * v), 205, '#e5a25c25', gold)}
            </>
          ) : (
            <>
              <g opacity=".21">{line(path(mode === 'forecast' ? b : 0, 1), aqua, band * 2)}</g>
              {line(path(0, b), aqua, 4)}
              {line(path(b, 1), aqua, 4, '9 6')}
            </>
          )}
          {repeat(n + 1, (i) => {
            const u = i / n;
            if ((mode === 'missing' && Math.abs(u - 0.5) < 0.01 + 0.27 * v) || (mode === 'forecast' && u > b))
              return null;
            return dot(
              53 + 524 * u,
              values(u),
              4.8,
              mode === 'limit' && values(u) < 70 + v * 112 ? coral : gold,
            );
          })}
          {mode === 'performance' &&
            repeat(3, (i) =>
              line(
                curve((u) => [53 + 524 * u, center(u) + v * 55 * Math.cos(i * 7 + u * (17 + 6 * i))]),
                [coral, violet, white][i],
                2,
              ),
            )}
          {mode === 'limit' && line(`M53 ${70 + v * 112}h523`, coral, 3, '7 4')}
          {mode === 'model' &&
            line(
              curve((u) => [53 + 524 * u, center(u) * v + (1 - v) * (224 - 138 * u)]),
              violet,
              4,
            )}
          {mode === 'output' && box(59, 53, 164 + v * 337, 205, 'none', gold)}
          {mode === 'watch' &&
            repeat(11, (i) =>
              box(
                61 + i * 47,
                257 - 93 * v * (0.5 + 0.45 * Math.sin(i)),
                34,
                17 + 93 * v * (0.5 + 0.45 * Math.sin(i)),
                violet,
              ),
            )}
          {line(`M${53 + t * 524} 44V280`, white, 2, '6 5')}
          {mode === 'forecast' && line(`M${53 + b * 524} 51V278`, violet, 4)}
        </>,
        ['Series', 125, 127],
        [
          {
            forecast: 'Forecast',
            missing: 'Gap',
            uncertainty: 'Uncertainty',
            limit: 'Threshold',
            model: 'Weighted fit',
            watch: 'Workload',
            output: 'Window',
            validation: 'Comparison',
            performance: 'Trial',
            sensor: 'Samples',
          }[mode],
          mode === 'missing' ? 319 : 465,
          mode === 'limit' ? 70 + v * 112 : 154,
        ],
      );
    },
  );
}
function network(edge: boolean) {
  return scene(edge ? 'Connection density' : 'Hidden width', 'Few', 'Many', (t, v) => {
    const n = 3 + Math.floor(v * 5),
      widths = [4, edge ? 4 : n, edge ? n : 5, 2];
    const y = (i: number, N: number) => 165 + (i - (N - 1) / 2) * Math.min(58, 233 / N);
    return plate(
      <>
        {thinGrid}
        {repeat(3, (i) =>
          repeat(widths[i], (j) =>
            repeat(widths[i + 1], (k) => (
              <g opacity={0.25 + 0.66 * Math.exp(-((t * 3 - i) ** 2))}>
                {stream(
                  `M${80 + i * 158} ${y(j, widths[i])}L${238 + i * 158} ${y(k, widths[i + 1])}`,
                  t,
                  i % 2 ? violet : aqua,
                  1.7,
                )}
              </g>
            )),
          ),
        )}
        {edge && box(343, 28, 107, 280, 'none', gold, 21)}
        {repeat(4, (i) =>
          repeat(widths[i], (j) =>
            dot(
              80 + i * 158,
              y(j, widths[i]),
              9 + 3 * Math.cos(i * 2 + j + 6 * t),
              i === 3 ? gold : base,
              aqua,
            ),
          ),
        )}
      </>,
      ['Input', 80, 154],
      [edge ? 'Device' : 'Hidden layer', 396, 179],
    );
  });
}
export const analysis: Record<string, Scene> = {
  'D05-L1-M03': pixels('bands'),
  'D05-L2-M05': pixels('mask'),
  'D05-L3-M09': scatter('error'),
  'D05-L4-M11': pixels('license'),
  'D10-L1-M03': scatter('fit'),
  'D10-L2-M06': record('limit'),
  'D10-L3-M08': scatter('precision'),
  'D10-L4-M10': scatter('repeat'),
  'D14-L1-M02': scatter('test'),
  'D14-L2-M04': scatter('classify'),
  'D14-L2-M06': record('forecast'),
  'D14-L3-M07': network(false),
  'D14-L3-M08': scatter('shift'),
  'D14-L3-M09': network(true),
  'D14-L4-M10': record('model'),
  'D15-L1-M02': record('missing'),
  'D15-L1-M03': pixels('metadata'),
  'D15-L2-M04': scatter('claim'),
  'D15-L2-M05': record('validation'),
  'D15-L3-M08': pixels('cube'),
  'D15-L4-M10': record('uncertainty'),
  'D19-L3-M08': record('watch'),
  'D20-L1-M02': record('sensor'),
  'D20-L2-M04': scatter('replication'),
  'D20-L2-M05': pixels('sampling'),
  'D20-L3-M07': scatter('bias'),
  'D20-L3-M09': record('output'),
  'D22-L4-M10': record('performance'),
};
