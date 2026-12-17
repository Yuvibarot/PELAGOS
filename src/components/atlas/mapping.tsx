import {
  aqua,
  gold,
  white,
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
  sphere,
  scene,
  plate,
  type Scene,
} from './draw';

const coast = shape(
  'M0 0H149L133 50L183 74L161 105L220 126Q239 178 132 198L155 237L86 272L58 340H0Z',
  '#317769',
  '#7be0bb',
  3,
);
function chart() {
  return (
    <>
      {thinGrid}
      {repeat(8, (i) => at(i * 44, 0, line('M175 0Q128 53 235 90C345 207 137 224 118 340', aqua, 1.4)))}
      {coast}
      {line('M47 295H147M47 287V301M97 287V301M147 287V301', white, 3)}
      {arrow(575, 89, 0, -58, white)}
    </>
  );
}
function corridor(coverage: boolean) {
  return scene(coverage ? 'Line count' : 'Swath width', 'Less', 'More', (t, v) => {
    const count = coverage ? 3 + Math.round(v * 6) : 5,
      step = 305 / (count - 1),
      path = Array.from(
        { length: count },
        (_, i) => `${i ? 'L' : 'M'}${246 + i * step} ${i % 2 ? 280 : 62}V${i % 2 ? 62 : 280}`,
      ).join('');
    return plate(
      <>
        {chart()}
        {repeat(count, (i) => (
          <rect
            x={246 + i * step}
            y="62"
            width={coverage ? 36 : 18 + v * 70}
            height="218"
            transform={`translate(${coverage ? -18 : -9 - v * 35} 0)`}
            fill={aqua}
            opacity=".19"
          />
        ))}
        {!coverage && (
          <>
            {shape('M82 96H223V123H159V187H127V119H82Z', base, white)}
            {repeat(4, (i) => dot(174 + 99 * i, 155 + 65 * Math.sin(i), 5, gold, base))}
            {line('M196 45H599V302H196Z', gold, 2, '8 6')}
          </>
        )}
        {trace(path, 0.08 + 0.92 * t, gold, 3)}
        {stream('M215 273L578 83', t, white, 3)}
      </>,
      ['Survey lines', 246 + step, 119],
      ['Check line', 450, 150],
    );
  });
}
// Synthetic scattered measurements and an inverse-distance weighted estimate.
const samples = Array.from({ length: 60 }, (_, i) => ({
  x: 94 + ((i * 143) % 450),
  y: 56 + ((i ** 2 * 97) % 215),
  z: (1 + Math.sin(i * 17)) / 2,
}));
function estimate(x: number, y: number) {
  let total = 0,
    sum = 0;
  for (const p of samples) {
    const d2 = (x - p.x) ** 2 + (y - p.y) ** 2;
    if (d2 === 0) return p.z;
    total += 1 / d2;
    sum += p.z / d2;
  }
  return sum / total;
}
function surface(kind: 'points' | 'cells' | 'contours' | 'interpolation' | 'clusters') {
  return scene(
    {
      points: 'Flag threshold',
      cells: 'Cell size',
      contours: 'Contour spacing',
      interpolation: 'Grid density',
      clusters: 'Search radius',
    }[kind],
    'Small',
    'Large',
    (t, v) => {
      const n =
        kind === 'cells' ? 14 - Math.floor(v * 7) : kind === 'interpolation' ? 6 + Math.round(v * 9) : 10;
      const w = 491 / n;
      const rows = Math.round(264 / w),
        h = 264 / rows;
      return plate(
        <>
          {repeat(n, (i) =>
            repeat(rows, (j) => {
              const val =
                kind === 'interpolation'
                  ? estimate(73 + (i + 0.5) * w, 38 + (j + 0.5) * h)
                  : (Math.cos((i * 6) / n) + Math.sin(j * 0.7) + 2) / 4;
              return (
                <g opacity={0.24 + 0.7 * Math.max(0, Math.min(1, t * 2 - i / n))}>
                  {box(
                    73 + i * w,
                    38 + j * h,
                    w - 1,
                    h - 1,
                    ['#15315e', '#1b5176', '#207788', '#358d83', '#6ca76f'][Math.floor(val * 4.99)],
                    undefined,
                    1,
                  )}
                </g>
              );
            }),
          )}
          {repeat(60, (i) => {
            const { x, y, z } = samples[i];
            const flag = kind === 'points' && Math.sin(i * 17) > v;
            return (
              <>
                {dot(x, y, kind === 'interpolation' ? 2 + 5 * z : 3.8, flag ? coral : white)}
                {flag && line(`M${x - 7} ${y - 7}l14 14m0 -14l-14 14`, coral, 2)}
              </>
            );
          })}
          {kind === 'contours'
            ? repeat(3 + Math.round((1 - v) * 4), (i) =>
                trace(
                  `M76 ${91 + i * 27}Q249 ${8 + i * 27} 331 ${83 + i * 27}T565 ${61 + i * 27}`,
                  0.2 + 0.8 * t,
                  gold,
                  2.5,
                ),
              )
            : kind === 'clusters'
              ? dot(322, 173, 29 + 106 * v, '#ffbb5329', gold)
              : line(`M${72 + 490 * t} 29v275`, gold, 3)}
        </>,
        [kind === 'points' ? 'Quality flags' : 'Observations', 157, 112],
        [
          kind === 'contours'
            ? 'Contours'
            : kind === 'clusters'
              ? 'Neighborhood'
              : kind === 'interpolation'
                ? 'Estimated field'
                : 'Grid cells',
          409,
          217,
        ],
      );
    },
  );
}
function layers(stacked: boolean) {
  return scene(stacked ? 'Layer separation' : 'Map scale', 'Low', 'High', (t, v) => {
    const d = stacked ? 13 + v * 55 : 0;
    return plate(
      <>
        {repeat(3, (i) =>
          at(
            317,
            170 + (1 - i) * d,
            <g transform="matrix(.76 .31 -.68 .32 0 0)">
              {box(-178, -131, 356, 262, i ? '#13768829' : '#205665', aqua)}
              {i === 0 ? (
                repeat(8, (j) => line(`M${-149 + j * 40} -128V128`, aqua, 1))
              ) : i === 1 ? (
                shape('M-177 -130H-41L-93 -48L-26 0L-84 126H-177Z', '#3bb594', '#8affd9')
              ) : (
                <>
                  {' '}
                  {trace('M-155 94L-30 36L61 48L128 -88', 0.15 + 0.85 * t, gold, 6)}
                  {dot(-30, 36, 11, gold)}
                  {dot(128, -88, 11, gold)}
                </>
              )}
            </g>,
            stacked ? 1 : 0.69 + 0.52 * v,
          ),
        )}
        {line(`M269 ${170 - d}v${d * 2}`, white, 2, '4 5')}
      </>,
      ['Coastline', 225, 148],
      ['Vector route', 386, 182 - d],
    );
  });
}
function layout(mode: 'legend' | 'alignment' | 'extent' | 'buffer' | 'route' | 'protected' | 'weather') {
  return scene(
    {
      legend: 'Legend size',
      alignment: 'Layer offset',
      extent: 'Crop area',
      buffer: 'Buffer radius',
      route: 'Corridor width',
      protected: 'Boundary size',
      weather: 'Cloud cover',
    }[mode],
    'Less',
    'More',
    (t, v) => {
      const width = 18 + v * 92;
      return plate(
        <>
          {chart()}
          {mode === 'legend' ? (
            at(
              470,
              232,
              <>
                {box(-85, -54, 164, 118, base, white)}
                {repeat(3, (i) => (
                  <>
                    {line(`M-68 ${-27 + i * 31}h41`, [gold, aqua, coral][i], 6)}
                    {line(`M-14 ${-27 + i * 31}h66`, white, 2, '11 5')}
                  </>
                ))}
              </>,
              0.6 + 0.54 * v,
            )
          ) : mode === 'alignment' ? (
            at(8 + v * 49, 0, <g opacity=".45">{coast}</g>)
          ) : mode === 'extent' ? (
            box(101 - width * 0.4, 88 - width * 0.5, 330 + width, 151 + width, 'none', gold)
          ) : mode === 'protected' ? (
            dot(368, 154, 32 + width, '#59b59255', gold)
          ) : mode === 'weather' ? (
            repeat(13, (i) => dot(327 + i * 15, 91 + 30 * Math.sin(i), 10 + width * 0.33, '#94b3c8bb'))
          ) : (
            <g opacity=".32">{line('M129 50L323 233L560 87', gold, width)}</g>
          )}
          {mode === 'route' && repeat(7, (i) => line(`M${130 + i * 62} 34V288`, white, 2, '6 5'))}
          {stream('M129 50L323 233L560 87', t, gold, 3)}
          {dot(323, 233, 8, white)}
          {dot(560, 87, 8, white)}
        </>,
        ['Coastal edge', 166, 178],
        [
          {
            legend: 'Map key',
            alignment: 'Shifted layer',
            extent: 'Map extent',
            protected: 'Habitat boundary',
            buffer: 'Buffer',
            route: 'Route corridor',
            weather: 'Weather layer',
          }[mode],
          mode === 'legend' ? 468 : mode === 'alignment' ? 195 : 380,
          mode === 'legend' ? 231 : mode === 'alignment' ? 91 : mode === 'weather' ? 93 : 168,
        ],
      );
    },
  );
}
function project(transform: boolean) {
  return scene(transform ? 'Reference offset' : 'Latitude', 'Low', 'High', (t, v) =>
    plate(
      <>
        {sphere(156, 165, 115)}
        {at(
          156,
          165,
          <ellipse
            rx={110 * Math.cos(v * 1.1)}
            ry={19}
            cy={-98 * Math.sin(v * 1.1)}
            fill="none"
            stroke={gold}
            strokeWidth="4"
          />,
        )}
        {arrow(286, 172, 60, 0)}
        {box(365, 60, 239, 213, sea, aqua)}
        {repeat(7, (i) => line(`M${378 + i * 35} 66V268M368 ${75 + i * 29}H600`, aqua, 1.4))}
        {stream(`M155 ${165 - 98 * Math.sin(v * 1.1)}L477 ${transform ? 166 : 192 - 106 * v}`, t, white)}
        {transform ? (
          <>
            {dot(477, 166, 7, white)}
            {arrow(477, 166, 14 + 80 * v, -8 - 54 * v)}
          </>
        ) : (
          repeat(4, (i) => (
            <ellipse
              cx={400 + i * 55}
              cy={192 - 106 * v}
              rx={10 + 10 * v}
              ry={11 + 11 * v}
              fill="none"
              stroke={gold}
              strokeWidth="3"
            />
          ))
        )}
      </>,
      ['Reference globe', 149, 149],
      [transform ? 'Datum shift' : 'Projected grid', 487, 124],
    ),
  );
}
function route(avoid: boolean) {
  return scene(avoid ? 'Waypoint offset' : 'Route span', 'Near', 'Far', (t, v) => {
    const path = avoid
      ? `M84 254L200 ${193 - 130 * v}L412 68L559 208`
      : `M84 254H${255 + 259 * v}V183H193V92H${255 + 259 * v}`;
    return plate(
      <>
        {thinGrid}
        {repeat(6, (i) => (
          <ellipse
            rx={58 + 21 * i}
            ry={31 + i * 16}
            cx="326"
            cy="178"
            transform="rotate(-27 326 178)"
            fill={i ? 'none' : '#c8835a88'}
            stroke={i ? aqua : gold}
            strokeOpacity=".64"
          />
        ))}
        {trace(path, 0.07 + 0.93 * t, gold, 5)}
        {dot(84, 254, 10, aqua)}
        {dot(avoid ? 559 : 255 + 259 * v, avoid ? 208 : 92, 10, gold)}
        {avoid && line('M84 254L559 208', white, 2, '7 8')}
      </>,
      ['Start', 84, 254],
      [avoid ? 'Waypoint' : 'End', avoid ? 200 : 255 + 259 * v, avoid ? 193 - 130 * v : 92],
    );
  });
}
export const mapping: Record<string, Scene> = {
  'D03-L1-M01': corridor(false),
  'D03-L2-M04': corridor(true),
  'D03-L2-M06': surface('points'),
  'D03-L3-M09': surface('cells'),
  'D03-L4-M11': surface('contours'),
  'D04-L1-M01': layers(false),
  'D04-L1-M02': layers(true),
  'D04-L1-M03': layout('legend'),
  'D04-L2-M04': project(false),
  'D04-L2-M06': layout('buffer'),
  'D04-L3-M07': project(true),
  'D04-L3-M08': layout('alignment'),
  'D04-L4-M10': surface('clusters'),
  'D04-L4-M11': layout('extent'),
  'D08-L2-M06': route(false),
  'D08-L3-M07': route(true),
  'D12-L2-M05': layout('route'),
  'D13-L4-M10': layout('protected'),
  'D15-L3-M07': surface('interpolation'),
  'D22-L2-M06': layout('weather'),
};
