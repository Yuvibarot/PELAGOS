import {
  aqua,
  curve,
  gold,
  white,
  violet,
  coral,
  base,
  sea,
  sky,
  glow,
  repeat,
  line,
  shape,
  box,
  dot,
  at,
  arrow,
  trace,
  stream,
  glowPoint,
  probe,
  satellite,
  sphere,
  tau,
  scene,
  plate,
  type Scene,
} from './draw';

const stars = (
  <g opacity=".66">
    {repeat(102, (i) =>
      dot((i * 163) % 640, (i ** 2 * 37 + 13 * i) % 336, (i % 7) * 0.29 + 0.4, i % 4 ? white : gold),
    )}
  </g>
);
function star(x: number, y: number, r: number) {
  return (
    <>
      {dot(x, y, r * 2.25, glow)}
      {dot(x, y, r, '#ffbd59', '#fff0bc')}
      {dot(x - r * 0.28, y - r * 0.29, r * 0.46, '#ffd98b')}
    </>
  );
}
function radiance(mode: 'air' | 'water' | 'signal' | 'coast' | 'scan' | 'payload') {
  return scene(
    {
      air: 'Atmosphere',
      water: 'Water path',
      signal: 'Scattered light',
      coast: 'Coastal footprint',
      scan: 'Swath width',
      payload: 'Field of view',
    }[mode],
    'Small',
    'Large',
    (t, v) => {
      const x = 256 + t * 230,
        w = 45 + v * 110;
      const ground = mode === 'water' ? 213 + 97 * v : 246;
      return plate(
        <>
          {box(0, 0, 640, 340, sky)}
          {stars}
          {star(98, 73, 34)}
          {shape('M0 295Q320 134 640 265V340H0Z', sea, aqua)}
          {shape('M0 274Q93 214 175 240L204 272L290 298L231 340H0Z', '#34866f')}
          {line('M0 238Q320 95 640 232', white, 2, '9 6')}
          {mode === 'air' &&
            repeat(8, (i) => (
              <g opacity={0.28 + 0.5 * v}>
                {dot(142 + i * 29, 154 + 12 * Math.sin(i), 11 + v * 21, '#b8c9d1')}
              </g>
            ))}
          {mode === 'signal' &&
            repeat(7, (i) => arrow(233, 174, (i - 3) * 34, (i % 2 ? 1 : -1) * w * 0.4, violet, 2))}
          {shape(`M${x} 93L${x - w} ${ground}H${x + w}Z`, '#54dfe533', aqua)}
          {stream(`M112 91L${x - 49} ${ground}L${x} 85`, t, gold, 4)}
          {line(`M${x - w} ${ground}h${2 * w}`, aqua, 5)}
          {mode === 'coast' &&
            repeat(9, (i) => box(x - w + (2 * w * i) / 9, ground - 19, (2 * w) / 10, 16, i < 3 ? gold : aqua))}
          {mode === 'payload' && stream(`M${x} 73Q557 64 566 239`, t, violet)}
          {at(x, 66, satellite, 0.7, -9)}
        </>,
        ['Sensor', x, 66],
        [
          mode === 'air' ? 'Atmosphere' : mode === 'water' ? 'Water column' : 'Footprint',
          mode === 'air' ? 192 : x - 38,
          mode === 'air' ? 155 : ground,
        ],
      );
    },
  );
}
function orbit(kind: 'planet' | 'satellite' | 'navigation' | 'launch') {
  return scene(kind === 'launch' ? 'Arc height' : 'Orbit radius', 'Small', 'Large', (t, v) => {
    const r = 97 + 36 * v,
      x = 313 + r * Math.cos(t * tau),
      y = 169 + r * Math.sin(t * tau);
    const launch = kind === 'launch';
    return plate(
      <>
        {stars}
        {launch ? (
          <>
            {sphere(307, 453, 279)}
            {trace(`M167 204Q270 ${55 - 121 * v} 529 70`, t, gold, 3)}
            {at(
              (1 - t) ** 2 * 167 + 2 * t * (1 - t) * 270 + t * t * 529,
              (1 - t) ** 2 * 204 + 2 * t * (1 - t) * (55 - 121 * v) + 70 * t * t,
              <>
                {shape('M-11 26V-19Q-9 -34 0 -41Q9 -34 11 -19V26Z', white, aqua)}
                {box(-14, 13, 28, 12, coral)}
                {line('M0 30v22', gold, 9)}
              </>,
              0.88,
              25 + 55 * t,
            )}
          </>
        ) : (
          <>
            {dot(313, 169, r, 'none', aqua)}
            {kind === 'planet' ? star(313, 169, 36) : sphere(313, 169, 65)}
            {kind === 'navigation' &&
              repeat(3, (i) => {
                const a = i * 2.09 + 0.67;
                return (
                  <>
                    {star(313 + 271 * Math.cos(a), 169 + 131 * Math.sin(a), 5)}
                    {stream(`M${313 + 271 * Math.cos(a)} ${169 + 131 * Math.sin(a)}L${x} ${y}`, t, violet)}
                  </>
                );
              })}
            {kind === 'planet' ? sphere(x, y, 16) : at(x, y, satellite, 0.32, t * 360 - 90)}
            {at(
              x,
              y,
              <>
                {arrow(0, 0, -r * 0.47, 0, gold)}
                {arrow(0, 0, 0, 62, coral)}
              </>,
              1,
              t * 360,
            )}
          </>
        )}
      </>,
      [kind === 'planet' ? 'Star' : 'Earth', 313, launch ? 260 : 169],
      [launch ? 'Trajectory' : kind === 'planet' ? 'Planet' : 'Spacecraft', launch ? 478 : x, launch ? 72 : y],
    );
  });
}
function space(kind: 'space' | 'power' | 'bus' | 'attitude') {
  return scene(
    { space: 'Radiation field', power: 'Solar angle', bus: 'Payload spacing', attitude: 'Rotation' }[kind],
    'Low',
    'High',
    (t, v) => {
      const a = kind === 'bus' ? 0 : kind === 'space' ? t * 24 : 120 * (v - 0.5);
      return plate(
        <>
          {stars}
          {kind === 'space' && repeat(14, (i) => stream(`M0 ${20 + i * 23}l${119 + 415 * v} 55`, t, violet))}
          {kind === 'power' && (
            <>
              {star(82, 68, 28)}
              {repeat(3, (i) => stream(`M118 ${51 + 17 * i}L${233 + 102 * i} 143`, t, gold))}
              {sphere(523, 368, 113)}
              {stream('M320 172L499 298', t, white)}
            </>
          )}
          {kind === 'attitude' && (
            <>
              {dot(324, 165, 146, 'none', white)}
              {repeat(36, (i) => at(324, 165, line('M0 -148V-140', aqua), 1, i * 10))}
              {arrow(324, 165, 0, -154, violet)}
              {at(324, 165, arrow(0, 0, 0, -141, gold), 1, a + 20 * (1 - t))}
            </>
          )}
          {kind === 'bus' && (
            <>
              {at(321, 227 + v * 64, probe, 0.61)}
              {stream(`M321 135V${230 + 56 * v}`, t, gold)}
            </>
          )}
          {at(324, kind === 'bus' ? 111 : 165, satellite, 1.25, kind === 'attitude' ? a + 20 * (1 - t) : a)}
        </>,
        ['Spacecraft', 325, kind === 'bus' ? 117 : 165],
        [
          kind === 'bus'
            ? 'Payload'
            : kind === 'power'
              ? 'Sunlight'
              : kind === 'attitude'
                ? 'Reference'
                : 'Radiation',
          kind === 'bus' ? 321 : kind === 'attitude' ? 324 : 97,
          kind === 'bus' ? 242 + v * 46 : 49,
        ],
      );
    },
  );
}
function planet(mode: 'rover' | 'delay' | 'habitat') {
  return scene(
    { rover: 'Traverse extent', delay: 'Signal delay', habitat: 'Viewing distance' }[mode],
    mode === 'delay' ? 'Short' : 'Near',
    mode === 'delay' ? 'Long' : 'Far',
    (t, v) => {
      const x = 192 + 155 * t;
      return plate(
        <>
          {stars}
          {shape('M0 182L110 116L179 205L261 119L353 198L520 97L640 144V340H0Z', '#84585a', '#d3936e')}
          {shape('M0 259Q185 222 640 255V340H0Z', '#b36346', '#f9c196')}
          {repeat(14, (i) => (
            <ellipse cx={i * 58} cy={286 + 23 * Math.sin(i * 31)} rx={10 + (i % 4) * 7} ry="5" fill="#844738" />
          ))}
          {at(
            x,
            211,
            <>
              {box(-65, -34, 121, 42, '#ffcc64', '#452c37')}
              {repeat(4, (i) => dot(-55 + 34 * i, 17, 17, '#19314b', '#adc7db'))}
              {line('M-37 -35V-74H0M50 -4L93 -18L122 16', '#9ab1c6', 7)}
              {box(-50, -81, 42, 22, '#c0dfda')}
              {dot(-18, -71, 6, base)}
            </>,
            0.81,
          )}
          {at(129, 62, satellite, 0.61, -16)}
          {mode === 'delay' && (
            <>
              {line('M263 65H492', white, 2)}
              {line(`M263 65h${19 + 210 * v}`, gold, 6)}
              {dot(282 + 210 * v, 65, 8, gold, base)}
            </>
          )}
          {stream(`M142 78L${x} 181`, t * (mode === 'delay' ? 1 - 0.86 * v : 1), aqua)}
          {mode === 'habitat'
            ? dot(482, 217, 21 + v * 64, '#90e7ec40', gold)
            : mode === 'delay'
              ? dot(142 + (x - 142) * t * (1 - 0.8 * v), 78 + t * 103 * (1 - 0.8 * v), 8, gold)
              : arrow(x, 269, 59 + 182 * v, 0, white)}
        </>,
        ['Orbiter', 129, 62],
        ['Rover', x, 200],
      );
    },
  );
}
function spectrum(archive: boolean) {
  return scene(archive ? 'Selection width' : 'Band position', 'Low', 'High', (t, v) =>
    plate(
      <>
        {stars}
        {star(83, 164, 32)}
        {stream('M117 164L209 164', t, white, 5)}
        {shape('M213 102L260 211H166Z', '#92e6ee69', aqua)}
        {repeat(23, (i) => (
          <>{line(`M233 165L312 ${42 + 11 * i}H576`, `hsl(${264 - i * 12} 75% 55%)`, i % 7 === 0 ? 3 : 7)}</>
        ))}
        {archive && (
          <>
            {box(319, 44, 269, 247, base, violet)}
            {repeat(62, (i) =>
              dot(332 + i * 3.9, 195 - 68 * Math.sin(i * 0.19) + Math.sin(i * 123) * 14, 3.8, aqua),
            )}
            {line(
              curve((u) => [331 + 246 * u, 195 - 68 * Math.sin(u * 12)]),
              gold,
              3,
            )}
          </>
        )}
        {box(310, archive ? 151 : 48 + 185 * v, 280, archive ? 30 + v * 86 : 41, 'none', white)}
        {line(`M${312 + t * 268} 38V292`, white, 3)}
      </>,
      ['Starlight', 81, 164],
      [archive ? 'Selection' : 'Spectrum', 439, 158],
    ),
  );
}
export const cosmos: Record<string, Scene> = {
  'D05-L2-M04': radiance('scan'),
  'D05-L2-M06': radiance('coast'),
  'D05-L3-M07': radiance('air'),
  'D05-L3-M08': radiance('water'),
  'D05-L4-M10': radiance('signal'),
  'D21-L1-M01': scene('Distance ladder', 'Local', 'Distant', (t, v) =>
    plate(
      <>
        {stars}
        {repeat(5, (i) => dot(174, 168, (i + 1) * (18 + v * 21), 'none', violet))}
        {star(174, 168, 24)}
        {sphere(219 + 87 * v, 168, 12)}
        {star(519, 168, 22)}
        {trace('M199 168H492', 0.06 + 0.94 * t, gold, 4)}
      </>,
      ['Planetary scale', 174, 168],
      ['Stellar scale', 519, 168],
    ),
  ),
  'D21-L1-M02': spectrum(false),
  'D21-L1-M03': scene('Orbit spacing', 'Compact', 'Expanded', (t, v) =>
    plate(
      <>
        {stars}
        {star(320, 168, 25)}
        {repeat(8, (i) => {
          const r = 53 + i * (21 + v * 12),
            a = i * 1.49 + (t * 6) / (1 + i * 0.52);
          return (
            <>
              <ellipse cx="320" cy="168" rx={r} ry={r * 0.52} fill="none" stroke={aqua} strokeOpacity=".52" />
              {dot(
                320 + r * Math.cos(a),
                168 + r * 0.52 * Math.sin(a),
                i < 4 ? 5 : 10,
                i === 4 ? coral : i === 5 ? gold : aqua,
              )}
            </>
          );
        })}
      </>,
      ['Sun', 320, 168],
      ['Outer orbits', 497, 216],
    ),
  ),
  'D21-L2-M04': orbit('planet'),
  'D21-L2-M05': scene('Cloud density', 'Sparse', 'Dense', (t, v) =>
    plate(
      <>
        {stars}
        {repeat(70, (i) => {
          const a = t + i * 3.27,
            r = 6 + 1.4 * i;
          return (
            <g opacity={0.21 + v * 0.66}>
              {dot(159 + Math.sin(a) * r, 165 + Math.cos(a) * r, 14 + (i % 6), violet)}
            </g>
          );
        })}
        {star(159, 165, 13 + 21 * t)}
        {repeat(96, (i) =>
          dot(
            468 + Math.cos(i / 8 + t + (i % 2) * Math.PI) * i * 1.3,
            173 + 0.75 * i * Math.sin(i / 8 + t + (i % 2) * Math.PI),
            1 + (i % 4),
            gold,
          ),
        )}
        {star(468, 173, 18)}
      </>,
      ['Nebula', 155, 169],
      ['Galaxy', 473, 177],
    ),
  ),
  'D21-L2-M06': scene('Reference rotation', 'West', 'East', (t, v) =>
    plate(
      <>
        {stars}
        {sphere(313, 171, 138)}
        {at(
          313,
          171,
          <>
            {line('M-210 0H210M0 -159V159', gold, 3)}
            {dot(93, -71, 8, gold)}
          </>,
          1,
          (v - 0.5) * 95,
        )}
        {line('M72 233H568', white, 3, '6 7')}
        {trace('M114 229Q290 -109 538 233', t, violet, 5)}
      </>,
      ['Celestial sphere', 260, 108],
      ['Horizon', 427, 232],
    ),
  ),
  'D21-L3-M07': scene('Population spread', 'Tight', 'Wide', (t, v) =>
    plate(
      <>
        {line('M71 28V284H589', white, 2)}
        {arrow(71, 285, 0, -244)}
        {arrow(571, 285, -481, 0)}
        {repeat(92, (i) => {
          const u = i / 92,
            delta = v * Math.sin(i * 42) * 30;
          return dot(
            118 + 412 * u,
            67 + 184 * u + delta,
            3 + (i % 3),
            u < 0.4 ? violet : u > 0.68 ? coral : gold,
          );
        })}
        {repeat(13, (i) => dot(400 + i * 11, 51 + 24 * Math.cos(i) * v, 7, coral))}
        {repeat(15, (i) => dot(152 + i * 7, 224 + 20 * Math.cos(i) * v, 4, aqua))}
        {glowPoint(118 + 412 * t, 67 + 184 * t)}
      </>,
      ['Hotter ←', 115, 280],
      ['Brighter ↑', 76, 90],
    ),
  ),
  'D21-L3-M08': scene('Model expansion', 'Less', 'More', (t, v) =>
    plate(
      <>
        {stars}
        {repeat(26, (i) => {
          const x = 93 * Math.sin(i * 73),
            y = 61 * Math.cos(i * 61),
            k = 1 + v + 0.62 * t;
          return (
            <>
              {line(`M${320 + x} ${170 + y}L${320 + k * x} ${170 + k * y}`, violet, 2)}
              {dot(320 + x, 170 + y, 3, white)}
              {dot(320 + k * x, 170 + k * y, 6, gold)}
            </>
          );
        })}
      </>,
      ['Reference positions', 252, 149],
      ['Later positions', 438, 225],
    ),
  ),
  'D21-L3-M09': spectrum(true),
  'D21-L4-M10': scene('Apparent planet size', 'Small', 'Large', (t, v) =>
    plate(
      <>
        {stars}
        {star(152, 132, 86)}
        {dot(30 + 239 * t, 135, 10 + 26 * v, '#071220', aqua)}
        {line('M314 48V270H602', white)}
        {trace(`M334 102H397L414 ${117 + 97 * v * v}H520L537 102H585`, 0.08 + 0.92 * t, gold, 4)}
      </>,
      ['Transit', 153, 134],
      ['Relative light', 463, 117 + 97 * v * v],
    ),
  ),
  'D21-L4-M11': planet('habitat'),
  'D23-L1-M01': space('space'),
  'D23-L1-M02': orbit('satellite'),
  'D23-L1-M03': orbit('launch'),
  'D23-L2-M04': space('bus'),
  'D23-L2-M05': space('power'),
  'D23-L2-M06': space('attitude'),
  'D23-L3-M07': orbit('navigation'),
  'D23-L3-M08': radiance('payload'),
  'D23-L3-M09': planet('rover'),
  'D23-L4-M10': planet('delay'),
};
