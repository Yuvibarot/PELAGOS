import {
  aqua,
  gold,
  white,
  violet,
  coral,
  base,
  repeat,
  line,
  shape,
  box,
  dot,
  at,
  arrow,
  trace,
  stream,
  curve,
  glowPoint,
  thinGrid,
  ocean,
  ship,
  fish,
  probe,
  vehicle,
  satellite,
  tau,
  scene,
  plate,
  type Scene,
} from './draw';

function beam(kind: 'coverage' | 'shadow' | 'width' | 'array' | 'bottom') {
  return scene(
    {
      coverage: 'Swath angle',
      shadow: 'Relief',
      width: 'Beam spread',
      array: 'Array spacing',
      bottom: 'Footprint',
    }[kind],
    'Small',
    'Large',
    (t, v) => {
      const w = kind === 'array' ? 172 : kind === 'shadow' ? 183 : 41 + 185 * v,
        wide = kind === 'coverage' || kind === 'shadow';
      return plate(
        <>
          {ocean(t, 89, false)}
          {at(320, 89, ship, 0.7)}
          {box(0, 282, 640, 58, base)}
          {line('M0 282H640', aqua)}
          {shape(`M320 92L${320 - w} 282H${320 + w}Z`, '#3edcea27', aqua, 2)}
          {repeat(wide ? 13 : 3, (i) => {
            const end = 320 + w * ((i / (wide ? 12 : 2)) * 2 - 1),
              offset = kind === 'array' ? (i - 1) * (15 + v * 48) : 0;
            return stream(`M${320 + offset} 92L${end} 282`, t, i === (wide ? 6 : 1) ? gold : aqua, 2);
          })}
          {kind === 'array' && (
            <>
              {line(`M${305 - v * 48} 92h${30 + v * 96}`, white, 6)}
              {repeat(3, (i) => {
                const x = 320 + (i - 1) * (15 + v * 48);
                return (
                  <>
                    {dot(x, 92, 7, gold, base)}
                    {repeat(3, (j) => {
                      const r = 14 + ((t * 92 + j * 29) % 90);
                      return line(`M${x - r} 92a${r} ${r} 0 0 0 ${2 * r} 0`, aqua, 1.8);
                    })}
                  </>
                );
              })}
            </>
          )}
          {kind === 'width' && (
            <>
              {line(`M${320 - w} 302h${2 * w}m0 -11v22M${320 - w} 291v22`, gold, 4)}
              {repeat(2, (i) => at(i ? 379 : 261, 268, shape('M-19 13L0 -12L20 13Z', coral, base)))}
            </>
          )}
          {kind === 'shadow' ? (
            <>
              {shape(`M379 281L423 ${245 - 69 * v}L451 281Z`, '#a47658', white)}
              {line(`M451 281h${28 + 107 * v}`, base, 13)}
            </>
          ) : (
            line(`M${320 - w} 282h${2 * w}`, gold, 5)
          )}
          {kind === 'coverage' && line('M320 90V282', white, 5)}
          {kind === 'bottom' && box(75, 259, 12, 24, coral)}
        </>,
        [kind === 'array' ? 'Array' : 'Transducer', 320, 92],
        [
          kind === 'shadow' ? 'Obstacle' : 'Footprint',
          kind === 'shadow' ? 421 : 320 + w * 0.52,
          kind === 'shadow' ? 227 : 278,
        ],
      );
    },
  );
}
function waveform(
  mode:
    | 'pitch'
    | 'amplitude'
    | 'spectrum'
    | 'light'
    | 'digital'
    | 'interval'
    | 'lag'
    | 'transient'
    | 'noise'
    | 'drift',
) {
  const spectral = mode === 'spectrum' || mode === 'light';
  return scene(
    {
      pitch: 'Frequency',
      amplitude: 'Amplitude',
      spectrum: 'Spectral position',
      light: 'Wavelength',
      digital: 'Sample count',
      interval: 'Sampling density',
      lag: 'Sensor lag',
      transient: 'Response time',
      noise: 'Noise amplitude',
      drift: 'Drift',
    }[mode],
    'Low',
    'High',
    (t, v) => {
      const k = mode === 'pitch' ? 1.3 + 6 * v : spectral ? 7 - 5.4 * v : 3;
      const wave = (u: number) =>
        175 - (mode === 'amplitude' ? 24 + v * 93 : 60) * Math.sin(tau * (u * k - t * 0.95));
      const value = (u: number) =>
        mode === 'transient'
          ? 248 - 137 * (1 - Math.exp(-u / (0.04 + 0.56 * v)))
          : wave(u - (mode === 'lag' ? 0.16 * v : 0)) +
            (mode === 'noise' ? v * 29 * Math.sin(285 * u) : mode === 'drift' ? 75 * v * u : 0);
      const n = 7 + Math.round(27 * v);
      return plate(
        <>
          {thinGrid}
          {spectral &&
            repeat(22, (i) => box(51 + i * 24, 45, 24, 24, `hsl(${270 - i * 12},74%,57%)`, undefined, 1))}
          {mode === 'light' &&
            repeat(15, (i) => {
              const x = i / 15;
              return (
                <>
                  {line(`M${48 + 540 * x} 270V${wave(x)}`, gold, 1.7)}
                  {dot(48 + 540 * x, wave(x), 4, gold)}
                </>
              );
            })}
          {line('M48 44V283H595M48 175H595', white, 1.7)}
          {mode === 'transient'
            ? line('M48 111H590', gold, 2, '8 6')
            : line(
                curve((u) => [48 + 540 * u, wave(u)]),
                violet,
                3,
                '6 5',
              )}
          {line(
            curve((u) => [48 + 540 * u, value(u)], 180),
            aqua,
            4,
          )}
          {mode === 'digital' || mode === 'interval'
            ? repeat(n, (i) => (
                <>
                  {line(`M${48 + (i * 540) / n} 283V${value(i / n)}`, gold, 1.5)}
                  {dot(48 + (i * 540) / n, value(i / n), 5, gold)}
                </>
              ))
            : null}
          {mode === 'amplitude' && (
            <>
              {line(`M97 ${151 - 93 * v}H587M97 ${199 + 93 * v}H587`, gold, 2, '6 5')}
              {arrow(97, 175, 0, -24 - v * 93, gold, 4)}
              {arrow(97, 175, 0, 24 + v * 93, gold, 4)}
            </>
          )}
          {spectral
            ? box(47 + 492 * v, 36, 48, 44, 'none', white)
            : line(`M${48 + 540 * t} 283V${value(t)}`, gold, 2, '6 4')}
          {glowPoint(48 + 540 * t, value(t))}
        </>,
        [
          spectral ? 'Spectrum' : mode === 'transient' ? 'Reference' : 'Waveform',
          spectral ? 71 + 492 * v : 157,
          spectral ? 57 : mode === 'transient' ? 111 : wave(0.2),
        ],
        [mode === 'transient' ? 'Response' : spectral ? 'Wave train' : 'Signal', 445, value(0.74)],
      );
    },
  );
}
function paths(kind: 'speed' | 'loss' | 'channel' | 'ecosystem') {
  return scene(
    {
      speed: 'Channel depth',
      loss: 'Relative attenuation',
      channel: 'Ray curvature',
      ecosystem: 'Source position',
    }[kind],
    'Low',
    'High',
    (t, v) => {
      const y = kind === 'speed' ? 125 + 88 * v : 169;
      const start = kind === 'ecosystem' ? 60 + v * 209 : 60;
      return plate(
        <>
          {ocean(t, 47, false)}
          {kind === 'speed' && (
            <>
              {line(
                curve((u) => [40 + 293 * (u - (y - 62) / 250) ** 2, 62 + 250 * u]),
                coral,
                4,
              )}
              {line(`M40 ${y}H599`, white, 2, '9 7')}
            </>
          )}
          {kind === 'ecosystem' &&
            repeat(5, (i) => at(402 + i * 34, 228 + 22 * Math.sin(i + t * 6), fish, 0.43))}
          {kind === 'loss' && (
            <>
              {repeat(10, (i) => {
                const r = 30 + (i + t) * 46;
                return (
                  <g opacity={Math.exp((-v * r) / 186)}>
                    {line(`M${start + r * 0.89} ${y - r * 0.45}a${r} ${r} 0 0 1 0 ${0.9 * r}`, gold, 3)}
                  </g>
                );
              })}
              {line(
                curve((u) => [start + 515 * u, 298 - 73 * Math.exp(-u * (0.8 + v * 4))]),
                coral,
                4,
              )}
            </>
          )}
          {repeat(5, (i) => (
            <g opacity={kind === 'loss' ? 0.3 : 1}>
              {stream(
                curve((u) => [
                  start + (583 - start) * u,
                  y + (i - 2) * (kind === 'channel' ? 13 + 43 * v : 38) * Math.sin(u * tau),
                ]),
                t,
                i === 2 ? gold : aqua,
                2.5,
              )}
            </g>
          ))}
          {dot(start, y, 14, base, gold)}
          {at(584, y, probe, 0.54)}
        </>,
        [kind === 'speed' ? 'Speed minimum' : 'Source', kind === 'speed' ? 40 : start, y],
        [
          kind === 'ecosystem' ? 'Habitat' : 'Receiver',
          kind === 'ecosystem' ? 477 : 584,
          kind === 'ecosystem' ? 238 : y,
        ],
      );
    },
  );
}
function track(mode: 'aiding' | 'drift' | 'spread' | 'filter' | 'integrity' | 'slam' | 'research') {
  return scene(
    {
      aiding: 'Fix influence',
      drift: 'Drift rate',
      spread: 'Uncertainty',
      filter: 'Observation weight',
      integrity: 'Sensor offset',
      slam: 'Landmark offset',
      research: 'Trial spread',
    }[mode],
    'Low',
    'High',
    (t, v) => {
      const path = (u: number): [number, number] => [64 + 495 * u, 235 - 140 * u + 33 * Math.sin(u * 7)];
      const correction = ['aiding', 'filter'].includes(mode);
      const estimate = (u: number): [number, number] => {
        const [x, y] = path(u);
        return [x, y + u * (correction ? 133 * (1 - v * Math.max(0, (u - 0.63) / 0.37)) : 50 + 99 * v)];
      };
      const [x, y] = estimate(t),
        r = 11 + t * (18 + 36 * (correction ? 1 - v : v));
      return plate(
        <>
          {thinGrid}
          {repeat(7, (i) =>
            at(
              125 + i * 64,
              54 + ((i * 77) % 232),
              <>
                {dot(0, 0, 6, violet)}
                {mode === 'slam' &&
                  line(`M0 0L${x - 125 - i * 64} ${y - 54 - ((i * 77) % 232)}`, violet, 1, '4 7')}
              </>,
            ),
          )}
          {line(curve(path), aqua, 3, '8 7')}
          {trace(curve(estimate), t, gold, 4)}
          {mode === 'drift' &&
            repeat(9, (i) => {
              const u = (i + 1) / 10;
              return (
                <g opacity={t >= u ? 0.85 : 0.4}>
                  {line(`M${path(u).join(' ')}V${estimate(u)[1]}`, coral, 3)}
                  {dot(...estimate(u), 4, coral)}
                </g>
              );
            })}
          {mode === 'aiding' && (
            <>
              {at(439, 46, satellite, 0.36, 19)}
              {stream(`M439 65L${estimate(0.76).join(' ')}`, t, violet, 3)}
              {dot(...estimate(1), 10, gold, base)}
              {arrow(559, 246, 0, -119 * v, aqua, 4)}
            </>
          )}
          {mode === 'spread' &&
            repeat(6, (i) => {
              const [cx, cy] = estimate((i + 1) / 7);
              return (
                <ellipse
                  cx={cx}
                  cy={cy}
                  rx={(i + 2) * (4 + v * 4)}
                  ry={(i + 2) * (2 + v * 3)}
                  stroke={gold}
                  fill="#ffba5622"
                />
              );
            })}
          {mode === 'filter' && (
            <>
              {line('M559 117V250', white, 3)}
              {dot(559, 117, 9, aqua, base)}
              {dot(559, 250, 9, violet, base)}
              {glowPoint(...estimate(1), gold, 8)}
            </>
          )}
          {mode === 'research' &&
            repeat(4, (i) =>
              line(
                curve((u) => [64 + 495 * u, estimate(u)[1] + (i - 2) * 18 * u]),
                white,
                1.3,
              ),
            )}
          {mode === 'integrity' &&
            repeat(8, (i) => (
              <>
                {dot(...estimate(i / 8), 5, coral)}
                {dot(...path(i / 8), 5, aqua)}
                {line(`M${path(i / 8).join(' ')}V${estimate(i / 8)[1]}`, white, 1.8, '4 6')}
              </>
            ))}
          <ellipse
            cx={x}
            cy={y}
            rx={r}
            ry={r * 0.67}
            fill="#ffa24a40"
            stroke={gold}
            strokeDasharray="4 6"
            strokeWidth="2"
          />
          {line(`M${x} ${y}V${path(t)[1]}`, white, 3)}
          {glowPoint(x, y)}
        </>,
        ['Reference', ...path(0.46)],
        [mode === 'spread' ? 'Uncertainty' : 'Estimate', ...estimate(0.84)],
      );
    },
  );
}
function fixes(kind: 'surface' | 'orbit' | 'acoustic' | 'subsea') {
  const wet = kind === 'acoustic' || kind === 'subsea';
  return scene(wet ? 'Baseline' : 'Satellite spread', 'Narrow', 'Wide', (t, v) => {
    const spread = 86 + 161 * v;
    return plate(
      <>
        {ocean(t, wet ? 64 : 203, false)}
        {at(320, wet ? 64 : 203, ship, 0.48)}
        {wet
          ? at(320, 156, vehicle(kind === 'subsea' ? 'rov' : 'auv', t), 0.45)
          : at(324, 267, vehicle('auv', t), 0.38)}
        {repeat(3, (i) => {
          const x = 320 + (i - 1) * spread,
            y = wet ? 277 + (i % 2) * 12 : 84 - (i % 2) * 32;
          return (
            <>
              {stream(`M${x} ${y}L320 ${wet ? 156 : 171}`, t, i % 2 ? gold : aqua)}
              {wet ? (
                <>
                  {at(x, y, probe, 0.36)}
                  {dot(x, y, 14 + t * 37, 'none', aqua)}
                </>
              ) : (
                at(x, y, satellite, 0.4, (i - 1) * 24)
              )}
            </>
          );
        })}
        {kind === 'orbit' && (
          <>
            {at(113, 191, probe, 0.42)}
            {stream(`M${320 - spread} 84L113 177L320 171`, t, gold)}
          </>
        )}
        {kind === 'subsea' && stream('M320 65V156', t, gold)}
      </>,
      [wet ? 'Acoustic nodes' : 'Satellite', 320 - spread, wet ? 277 : 84],
      [wet ? 'Vehicle' : 'Surface fix', 320, wet ? 156 : 174],
    );
  });
}
export const signals: Record<string, Scene> = {
  'D03-L2-M05': beam('coverage'),
  'D05-L1-M01': waveform('spectrum'),
  'D05-L1-M02': waveform('light'),
  'D06-L1-M01': waveform('pitch'),
  'D06-L1-M02': waveform('amplitude'),
  'D06-L1-M03': paths('speed'),
  'D06-L2-M04': paths('loss'),
  'D06-L2-M06': beam('shadow'),
  'D06-L3-M07': waveform('noise'),
  'D06-L3-M08': beam('width'),
  'D06-L3-M09': beam('array'),
  'D06-L4-M10': paths('channel'),
  'D06-L4-M11': paths('ecosystem'),
  'D07-L1-M01': track('aiding'),
  'D07-L1-M02': scene('Heading', 'North', 'East', (t, v) =>
    plate(
      <>
        {thinGrid}
        {repeat(4, (i) => dot(302, 177, 34 + i * 30, 'none', aqua))}
        {repeat(36, (i) => at(302, 177, line('M0 -130V-122', white, 2), 1, i * 10))}
        {arrow(302, 177, 0, -150, white)}
        {arrow(302, 177, 163, 0, white)}
        {at(
          302,
          177,
          <>
            {arrow(0, 0, 0, -121, gold, 4)}
            {arrow(0, 0, 96, 0, coral)}
            {at(0, 0, vehicle('auv', t), 0.43, -90)}
          </>,
          1,
          90 * v,
        )}
      </>,
      ['North', 302, 42],
      ['Body frame', 307, 176],
    ),
  ),
  'D07-L1-M03': fixes('surface'),
  'D07-L2-M04': fixes('orbit'),
  'D07-L2-M05': track('drift'),
  'D07-L2-M06': fixes('acoustic'),
  'D07-L3-M07': track('spread'),
  'D07-L3-M08': track('filter'),
  'D07-L3-M09': track('integrity'),
  'D07-L4-M10': track('slam'),
  'D07-L4-M11': track('research'),
  'D10-L1-M02': waveform('transient'),
  'D10-L3-M07': waveform('lag'),
  'D12-L3-M09': fixes('subsea'),
  'D15-L2-M06': waveform('interval'),
};
