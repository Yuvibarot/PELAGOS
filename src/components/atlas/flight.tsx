import {
  aqua,
  gold,
  white,
  violet,
  coral,
  base,
  sea,
  sky,
  repeat,
  line,
  shape,
  box,
  dot,
  at,
  arrow,
  stream,
  curve,
  thinGrid,
  tau,
  scene,
  plate,
  type Scene,
} from './draw';

const jet = (
  <>
    {shape(
      'M-133 -5L-153 -52H-123L-79 -11L68 -11Q130 -8 142 4Q142 21 45 21H-65L-143 7Z',
      '#e3eff2',
      '#195173',
      3,
    )}
    {shape('M-41 4H27L-26 48H-78Z', '#79b7d3', '#134364')}
    {shape('M79 -8L108 -6L123 3H85Z', '#155476')}
    {line('M-64 -2H63', '#397a9a', 6, '3 10')}
    {box(-14, 19, 47, 16, '#fab752', '#965837', 7)}
    {line('M-132 -16L-108 -18', '#de7d4a', 9)}
  </>
);
function aircraft(mode: 'time' | 'balance' | 'cutaway' | 'engine' | 'stability') {
  return scene(
    {
      time: 'Wingspan',
      balance: 'Force balance',
      cutaway: 'System spacing',
      engine: 'Flow length',
      stability: 'Pitch deviation',
    }[mode],
    'Low',
    'High',
    (t, v) => {
      const pitch = mode === 'stability' ? (v - 0.5) * 59 * Math.cos(t * tau) * Math.exp(-1.8 * t) : 0;
      return plate(
        <>
          {box(0, 0, 640, 340, sky)}
          {repeat(4, (i) => stream(`M641 ${69 + 70 * i}H0`, t, white, 1.5))}
          {at(mode === 'time' ? 472 : 330, 170, jet, mode === 'time' ? 0.86 : 1.12, pitch)}
          {mode === 'time' &&
            at(
              148,
              170,
              <>
                {box(-73, -4, 132, 18, gold, white)}
                {repeat(2, (i) => line(`M${-51 - 48 * v} ${-30 + 58 * i}h${110 + 92 * v}`, white, 9))}
                {line('M-41 -29V28M37 -29V28', gold, 4)}
                {at(69, 0, line('M0 -51V51', gold, 5), 1, t * 700)}
              </>,
            )}
          {mode === 'balance' && (
            <>
              {arrow(327, 151, 0, -53 - 66 * v, aqua, 6)}
              {arrow(327, 191, 0, 82, gold, 6)}
              {arrow(478, 173, 105, 0, aqua, 6)}
              {arrow(161, 173, -105, 0, gold, 6)}
            </>
          )}
          {mode === 'cutaway' &&
            repeat(3, (i) => {
              const x = 194 + i * 135,
                y = i === 1 ? 248 + v * 33 : 99 - 42 * v;
              return (
                <>
                  {line(`M${x} 165V${y}`, white, 2, '5 5')}
                  {box(x - 43, y - 22, 86, 44, base, aqua)}
                  {repeat(i + 2, (j) => dot(x - 26 + 16 * j, y, 5, gold))}
                </>
              );
            })}
          {mode === 'engine' && (
            <>
              {repeat(6, (i) => stream(`M308 ${188 + i * 5}L${224 - 180 * v} ${148 + i * 24}`, t, gold, 4))}
              {arrow(380, 231, 66 + 112 * v, 0, white, 5)}
            </>
          )}
          {mode === 'stability' && (
            <>
              {line('M74 170H565', gold, 4, '9 7')}
              {at(194, 170, arrow(0, 0, -69, -42, coral, 5), 1, pitch)}
            </>
          )}
        </>,
        [
          mode === 'time'
            ? 'Early airframe'
            : mode === 'balance'
              ? 'Lift'
              : mode === 'engine'
                ? 'Exhaust'
                : 'Airframe',
          mode === 'time' ? 148 : mode === 'engine' ? 183 : 315,
          mode === 'balance' ? 96 : 175,
        ],
        [
          mode === 'balance'
            ? 'Weight'
            : mode === 'time'
              ? 'Jet'
              : mode === 'engine'
                ? 'Thrust'
                : mode === 'cutaway'
                  ? 'Avionics'
                  : 'Reference',
          mode === 'balance' ? 327 : 461,
          mode === 'balance' ? 265 : mode === 'engine' ? 232 : mode === 'cutaway' ? 79 : 167,
        ],
      );
    },
  );
}
function gauges(water: boolean) {
  return scene(water ? 'Display signal' : 'Indicated attitude', 'Low', 'High', (t, v) =>
    plate(
      <>
        {thinGrid}
        {repeat(3, (i) =>
          at(
            137 + i * 182,
            151,
            <>
              {dot(0, 0, 83, base, white)}
              {repeat(28, (j) => at(0, 0, line('M0 -74V-65', aqua, 2), 1, (j * 360) / 28))}
              {i === 1 ? (
                <>
                  {dot(0, 0, 58, sea)}
                  {at(
                    0,
                    0,
                    <>
                      {shape('M-58 0H58A58 58 0 0 1 -58 0', '#ab7059')}
                      {line('M-58 0H58', white, 4)}
                    </>,
                    1,
                    water ? 0 : (v - 0.5) * 120,
                  )}
                  {water
                    ? line(
                        curve((u) => [u * 95 - 48, (10 + 22 * v) * Math.sin((u * 2 - t) * tau)]),
                        gold,
                        4,
                      )
                    : line('M-45 6H-9L0 -4L9 6H45', gold, 5)}
                </>
              ) : (
                at(0, 0, arrow(0, 0, 0, -62, gold, 4), 1, (i ? 1 : -1) * (32 + 56 * v + 17 * Math.sin(t * tau)))
              )}
            </>,
          ),
        )}
        {stream('M134 251V278H505V251', t, aqua, 4)}
      </>,
      [water ? 'Instrument' : 'Dial', 135, 142],
      [water ? 'Signal' : 'Horizon', 319, 161],
    ),
  );
}
export const flight: Record<string, Scene> = {
  'D09-L3-M07': gauges(true),
  'D22-L1-M01': aircraft('time'),
  'D22-L1-M02': aircraft('balance'),
  'D22-L1-M03': aircraft('cutaway'),
  'D22-L2-M04': scene('Angle of attack', 'Lower', 'Higher', (t, v) =>
    plate(
      <>
        {thinGrid}
        {repeat(8, (i) =>
          stream(
            curve((u) => [
              u * 640,
              58 + i * 34 - (i < 4 ? 69 : 10) * Math.exp(-((u - 0.4) ** 2) * 14) + 43 * (u - 0.5) * v,
            ]),
            t,
            i < 4 ? aqua : violet,
            3,
          ),
        )}
        {at(
          312,
          170,
          <>
            {shape('M-152 -15Q-132 -75 163 5Q-149 39 -152 -15Z', base, white, 4)}
            {line('M-147 -13L156 5', gold, 3, '9 7')}
          </>,
          1,
          9 * v - 4,
        )}
        {arrow(56, 294, 164, 0, white, 3)}
      </>,
      ['Leading edge', 165, 161],
      ['Chord', 413, 169],
    ),
  ),
  'D22-L2-M05': aircraft('engine'),
  'D22-L3-M07': aircraft('stability'),
  'D22-L3-M08': gauges(false),
};
