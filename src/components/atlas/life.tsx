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
  stream,
  curve,
  thinGrid,
  ocean,
  fish,
  tau,
  scene,
  plate,
  type Scene,
} from './draw';

function reef(x: number, y: number, s: number, t: number) {
  return at(
    x,
    y,
    <>
      {repeat(6, (i) =>
        at(
          0,
          0,
          <>
            {line(
              `M0 0V-53l${5 * Math.sin(t * 5)} -28M0 -32l-13 -11V-63M0 -22l13 -13v-20`,
              i % 2 ? '#e17072' : '#f69a72',
              7,
            )}
            {dot(0, -81, 4, '#ffd2a1')}
          </>,
          1 - i * 0.07,
          (i - 2) * 24,
        ),
      )}
    </>,
    s,
  );
}
function kelp(x: number, t: number, h: number) {
  return repeat(6, (i) => {
    const drift = Math.sin(t * tau + i) * 18;
    return at(
      x + i * 14,
      277,
      <>
        {line(`M0 0Q-22 -45 ${drift} -148`, '#14a489', 4)}
        {repeat(6, (j) =>
          at(
            -7 + (drift * j) / 6,
            -19 - j * 21,
            shape('M0 0q-26 -9 -18 -31Q2 -18 0 0', j % 2 ? '#4a9969' : '#86ba63'),
            1,
            j % 2 ? 85 : 0,
          ),
        )}
      </>,
      h * (1 - 0.06 * i),
    );
  });
}
function habitat(mode: 'levels' | 'movement' | 'coral' | 'pollution' | 'recognition') {
  return scene(
    {
      levels: 'Habitat extent',
      movement: 'Current',
      coral: 'Canopy height',
      pollution: 'Particle spread',
      recognition: 'Image bounds',
    }[mode],
    'Low',
    'High',
    (t, v) => {
      const x = 320 + 94 * t,
        y = 157 + 21 * Math.sin(t * 6);
      return plate(
        <>
          {ocean(t, 35)}
          {kelp(74, t, mode === 'coral' ? 0.4 + v : 1)}
          {reef(491, 263, mode === 'levels' ? 0.35 + v : 1, t)}
          {repeat(17, (i) =>
            dot(
              193 + ((i * 64 + t * (48 + v * 132)) % 297),
              63 + (i % 4) * 15,
              2.5 + (i % 3),
              mode === 'pollution' ? coral : gold,
            ),
          )}
          {mode === 'pollution' && (
            <>
              {shape('M0 0L154 36L44 153H0Z', '#527c70')}
              {repeat(33, (i) =>
                dot(105 + ((81 * i + 243 * t) % 407), 48 + Math.abs(Math.cos(i)) * v * 169, 3.7, coral),
              )}
            </>
          )}
          {at(x, y, fish, 1)}
          {mode === 'recognition' &&
            box(x - 53 - v * 40, y - 26 - v * 20, 97 + v * 73, 49 + v * 38, 'none', gold)}
          {mode === 'movement' && (
            <>
              {arrow(173, 44, 55 + 150 * v, 0, white)}
              {at(223 + 30 * t, 267, shape('M-10 16L0 -21L10 16L-19 -8H19Z', coral))}
            </>
          )}
        </>,
        [
          mode === 'coral'
            ? 'Kelp canopy'
            : mode === 'movement'
              ? 'Drift'
              : mode === 'pollution'
                ? 'Particles'
                : 'Fish',
          mode === 'coral' ? 102 : mode === 'movement' || mode === 'pollution' ? 223 : x,
          mode === 'coral' ? 190 : mode === 'movement' || mode === 'pollution' ? 78 : y,
        ],
        [
          mode === 'movement' ? 'Bottom life' : mode === 'pollution' ? 'Recipient' : 'Reef',
          mode === 'movement' ? 238 : mode === 'pollution' ? x : 491,
          mode === 'movement' ? 267 : mode === 'pollution' ? y : 231,
        ],
      );
    },
  );
}
function chain(plankton: boolean) {
  return scene(plankton ? 'Web spacing' : 'Branch spread', 'Tight', 'Wide', (t, v) => {
    const r = 39 + v * 65;
    return plate(
      <>
        {ocean(t, 0, false)}
        {repeat(3, (i) => (
          <>
            {stream(
              `M102 166Q169 ${163 + (i - 1) * r} 311 ${164 + (i - 1) * r}L530 162`,
              t,
              i % 2 ? gold : aqua,
              3,
            )}
            {at(310, 164 + (i - 1) * r, i === 2 ? reef(0, 23, 0.46, t) : fish, i === 2 ? 1 : 0.52)}
          </>
        ))}
        {repeat(12, (i) =>
          dot(79 + 37 * Math.sin(i * 3 + t), 162 + Math.cos(i * 4) * 37, 4 + (i % 5), '#9fcf71', aqua),
        )}
        {plankton ? (
          <>
            {at(530, 162, fish, 1.35)}
            {arrow(407, 189, 54, 0, gold, 5)}
            {stream('M545 201Q348 342 109 227', t, violet)}
          </>
        ) : (
          repeat(7, (i) => box(471 + i * 17, 219 - (i % 4) * 34, 12, 49 + (i % 4) * 34, i % 2 ? gold : aqua))
        )}
      </>,
      [plankton ? 'Producers' : 'Records', 91, 169],
      [plankton ? 'Predator' : 'Abundance', 521, 170],
    );
  });
}
export const life: Record<string, Scene> = {
  'D13-L1-M01': habitat('levels'),
  'D13-L1-M02': chain(true),
  'D13-L1-M03': habitat('movement'),
  'D13-L2-M04': habitat('coral'),
  'D13-L2-M05': scene('Body depth', 'Slender', 'Deep', (t, v) =>
    plate(
      <>
        {ocean(t, 0, false)}
        {repeat(5, (i) =>
          stream(`M610 ${61 + i * 42}Q359 ${125 + (i - 2) * (53 + v * 46)} 30 ${65 + i * 42}`, t, aqua),
        )}
        {at(322, 169, <g transform={`scale(1 ${0.72 + v * 0.68})`}>{fish}</g>, 4)}
      </>,
      ['Body profile', 273, 132],
      ['Eye', 409, 151],
    ),
  ),
  'D13-L2-M06': scene('Plume reach', 'Local', 'Broad', (t, v) =>
    plate(
      <>
        {ocean(t, -9)}
        {shape('M219 277L257 191L267 118H309L320 184L365 283Z', '#41546b', white)}
        {repeat(43, (i) => {
          const u = (0.29 * i + t) % 1;
          return (
            <g opacity={1 - u}>
              {dot(287 + u * (v * 182 + 19) * Math.cos(i), 122 - u * 117, 7 + u * 19, white)}
            </g>
          );
        })}
        {repeat(14, (i) =>
          at(
            360 + 14 * i,
            270 - 13 * Math.sin(i),
            <>
              {line('M0 0Q-11 -40 4 -67', '#e9e7d2', 6)}
              {dot(4, -67, 6, coral)}
            </>,
            0.83 + 0.38 * Math.cos(i),
            (i % 4) * 9,
          ),
        )}
      </>,
      ['Vent plume', 290, 94],
      ['Vent fauna', 463, 224],
    ),
  ),
  'D13-L3-M07': chain(false),
  'D13-L3-M08': scene('Observation scale', 'Water', 'Molecules', (t, v) =>
    plate(
      <>
        {thinGrid}
        {dot(149, 162, 96, sea, aqua)}
        {at(145, 163, fish, 0.63 + t * 0.3)}
        {stream('M251 162H352', t, gold, 4)}
        {repeat(17, (i) => {
          const y = 46 + i * 15,
            a = (28 + 45 * v) * Math.sin(i * 0.5 + t * 5);
          return (
            <>
              {line(`M${455 - a} ${y}H${455 + a}`, white, 3)}
              {dot(455 - a, y, 6, gold)}
              {dot(455 + a, y, 6, aqua)}
            </>
          );
        })}
      </>,
      ['Water sample', 149, 167],
      ['DNA signal', 467, 179],
    ),
  ),
  'D13-L3-M09': habitat('pollution'),
  'D14-L2-M05': habitat('recognition'),
  'D19-L1-M01': scene('Water motion', 'Calm', 'Wavy', (t, v) =>
    plate(
      <>
        {ocean(t, 155, false)}
        {repeat(3, (i) =>
          line(
            curve((u) => [640 * u, 147 + i * 27 + (4 + v * 27) * Math.sin((2 * u - t) * tau)]),
            aqua,
            3,
          ),
        )}
        {at(
          298,
          135 + 14 * v * Math.sin(t * tau),
          <>
            {dot(0, 0, 56, 'none', white)}
            {repeat(4, (i) => at(0, 0, line('M0 -54V-55', '#ef6c54', 25), 1, i * 90))}
            {dot(0, 0, 36, 'none', '#ec8c63')}
          </>,
        )}
      </>,
      ['Surface support', 295, 141],
      ['Water surface', 498, 172],
    ),
  ),
  'D19-L1-M02': scene('Illustrative depth', 'Shallow', 'Deep', (t, v) => {
    const y = 133 + 120 * v;
    return plate(
      <>
        {ocean(t, 51, false)}
        {dot(323, y, 56 - 29 * v, '#92dbff5c', white)}
        {repeat(8, (i) => at(323, y, arrow(0, -80, 0, 14 + 27 * v, gold, 4), 1, i * 45))}
      </>,
      ['Surface', 161, 52],
      ['Gas space', 323, y],
    );
  }),
  'D19-L1-M03': scene('Equipment spacing', 'Close', 'Apart', (t, v) =>
    plate(
      <>
        {thinGrid}
        {at(
          186 - 54 * v,
          174,
          <>
            {box(-39, -98, 78, 205, sea, white, 35)}
            {box(-13, -119, 26, 29, gold)}
            {line('M-36 -19H36M-36 27H36', white, 10)}
          </>,
        )}
        {at(
          395 + 69 * v,
          127 + 5 * Math.sin(t * 6),
          <>
            {box(-104, -32, 208, 81, base, aqua, 32)}
            {repeat(2, (i) => box(-90 + i * 96, -22, 81, 56, sea, white, 17))}
            {shape('M-18 38L0 0L18 38Z', gold)}
            {line('M-79 95Q0 141 92 82', aqua, 12)}
          </>,
        )}
      </>,
      ['Cylinder', 180 - 54 * v, 148],
      ['Mask', 411 + 69 * v, 108],
    ),
  ),
};
