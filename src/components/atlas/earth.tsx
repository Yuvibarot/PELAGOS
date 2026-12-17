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
  curve,
  glowPoint,
  thinGrid,
  ocean,
  ship,
  probe,
  tau,
  scene,
  plate,
  type Scene,
} from './draw';

function strata(t: number, s: number, converge = false) {
  const y = 98 + s * 56;
  return (
    <>
      {ocean(t, 49, false)}
      {box(0, 220, 640, 120, '#813e44')}
      {repeat(5, (i) => stream(`M${45 + i * 140} 339q-48 -56 15 -90`, t, '#f69256', 4))}
      {converge ? (
        <>
          {shape(`M0 127H200L285 ${y + 66}L500 340H385L230 228L142 191H0Z`, '#63789a', '#e1baa5', 3)}
          {shape(`M285 ${y + 66}L354 120L399 102L433 8L481 82L577 107H640V300H460Z`, '#875e58', '#eabb98', 3)}
          {line('M428 221L434 25', '#ff9d59', 10)}
          {arrow(65, 101, 127 * t + 30, 0)}
          {arrow(587, 74, -50 - 32 * t, 0)}
          {repeat(6, (i) => dot(327 + i * 26, y + 87 + i * 13, 3 + 3 * Math.sin((i + t * 5) * 2), gold))}
        </>
      ) : (
        <>
          {shape(
            `M0 93H105L200 ${y + 50}H300L362 136L432 ${y + 53}H556L640 100V308L520 264H206L0 292Z`,
            '#785853',
            '#fcd6a1',
            2,
          )}
          {repeat(4, (i) =>
            line(
              `M0 ${96 + 19 * i}H105L200 ${y + 56 + 10 * i}H300L362 ${142 + i * 14}L432 ${y + 60 + i * 9}H556L640 ${107 + i * 13}`,
              ['#c6ab87', '#b88972', '#806878', '#95afbe'][i],
              8,
            ),
          )}
          {line('M362 340V164', '#ff9962', 6)}
          {stream('M362 339V159', t, gold, 5)}
        </>
      )}
    </>
  );
}
function fan(t: number, v: number, land: boolean) {
  const p = 90 + 392 * t;
  return plate(
    <>
      {ocean(t, 48, false)}
      {shape('M0 62H103Q165 76 211 198T640 256V340H0Z', '#735847', '#ffe0a2', 3)}
      {repeat(6, (i) =>
        line(`M0 ${78 + 14 * i}H95Q156 ${92 + 14 * i} 208 ${211 + 10 * i}T640 ${267 + 10 * i}`, '#ba8e69', 4),
      )}
      {repeat(12, (i) => (
        <ellipse
          cx={383 + i * 6}
          cy={281 - i * (1.3 + 1.1 * v)}
          rx={Math.max(5, (136 - 8 * i) * (0.38 + t * 0.62))}
          ry={6}
          fill={i % 2 ? '#d4a266' : '#805843'}
        />
      ))}
      {stream('M65 50C218 53 128 242 307 250Q419 246 556 252', t, gold, 3)}
      {repeat(30, (i) => {
        const x = 65 + ((i * 43 + 395 * t) % 470);
        return dot(x, 54 + 187 / (1 + Math.exp(-(x - 191) / 21)) - (i % 5) * 4, 1 + (i % 4) * (0.5 + v), gold);
      })}
      {!land && (
        <>
          {shape(
            `M105 69Q163 89 205 187Q243 259 ${337 + t * 213} 224Q${478 + t * 48} 297 274 247Q199 221 172 150Z`,
            '#d595555c',
            '#dbb78a',
          )}
          {repeat(28, (i) =>
            dot(238 + t * 195 + ((i * 37) % 101), 226 + Math.sin(i) * 13, 2 + v * (i % 5), '#ffd288'),
          )}
        </>
      )}
      {land
        ? line('M91 79V225H202', white, 2, '6 5')
        : glowPoint(p, 54 + 187 / (1 + Math.exp(-(p - 191) / 21)))}
    </>,
    [land ? 'Shelf' : 'Source', 94, 79],
    [land ? 'Deposits' : 'Sediment fan', 419, 263],
  );
}
function terrain(mode: 'survey' | 'relief' | 'hazard' | 'compare' | 'slope' | 'raster') {
  return scene(mode === 'raster' ? 'Grid detail' : 'Vertical exaggeration', 'Low', 'High', (t, v) => {
    const count = mode === 'raster' ? 6 + Math.round(v * 10) : 13;
    const xy = (i: number, j: number): [number, number] => {
      const a = i / count,
        b = j / count;
      const z =
        Math.exp(-((a - 0.55) ** 2 + (b - 0.44) ** 2) * 19) * (0.23 + 0.77 * (mode === 'raster' ? 0.58 : v));
      return [325 + 280 * (a - b), 111 + 92 * (a + b) - 146 * z + 6 * Math.sin(7 * a + 4 * b)];
    };
    const h = xy(count * 0.55, count * 0.44);
    return plate(
      <>
        {thinGrid}
        {repeat(count, (j) =>
          repeat(count, (i) => {
            const points = [xy(i, j), xy(i + 1, j), xy(i + 1, j + 1), xy(i, j + 1)];
            const height = points[0][1] - (92 * (i + j)) / count;
            return (
              <polygon
                points={points.join(' ')}
                fill={height < 40 ? '#c8824e' : height < 78 ? '#32998d' : height < 105 ? '#216b83' : '#13446b'}
                stroke="#9be6dc"
                strokeOpacity=".6"
                strokeWidth="1.3"
              />
            );
          }),
        )}
        {mode === 'compare' && (
          <>
            {box(430, 209, 190, 116, base, violet)}
            {repeat(5, (i) => (
              <ellipse
                cx="525"
                cy="267"
                rx={16 + i * 17}
                ry={9 + i * 10}
                fill="none"
                stroke={aqua}
                strokeWidth="2"
              />
            ))}
            {line(`M432 ${218 + t * 99}H618`, gold, 3)}
          </>
        )}
        {mode === 'survey' ? (
          repeat(5, (i) =>
            trace(
              curve((u) => xy(((i + 1) * count) / 6, u * count)),
              0.08 + 0.92 * t,
              gold,
              4,
            ),
          )
        ) : mode === 'hazard' ? (
          <>
            {line(
              curve((u) => xy(count * (0.58 + 0.3 * u), count * (0.46 + 0.3 * u))),
              coral,
              9,
            )}
            {arrow(h[0] + 22, h[1] + 20, 65, 70 + 45 * v, coral)}
          </>
        ) : mode === 'compare' ? (
          line('M73 52H553V300', violet, 3, '9 8')
        ) : mode === 'slope' ? (
          arrow(h[0] + 13, h[1], 70, 61 + 67 * v, gold)
        ) : null}
        {line(
          curve((u) => xy(u * count, (0.18 + 0.68 * t) * count)),
          gold,
          3,
        )}
        {glowPoint(...xy(0.52 * count, (0.18 + 0.68 * t) * count))}
      </>,
      ['Summit', ...h],
      [
        mode === 'survey' ? 'Survey tracks' : mode === 'raster' ? 'Grid cells' : 'Flank',
        ...xy(count * 0.92, count * 0.52),
      ],
    );
  });
}
function survey(mode: 'seismic' | 'anomaly' | 'inverse' | 'track' | 'uncertainty' | 'patch') {
  return scene(
    {
      seismic: 'Layer separation',
      anomaly: 'Anomaly strength',
      inverse: 'Source depth',
      track: 'Track offset',
      uncertainty: 'Uncertainty band',
      patch: 'Angular offset',
    }[mode],
    'Small',
    'Large',
    (t, v) => {
      const x = 175 + 265 * t,
        y = mode === 'inverse' ? 222 + 80 * v : 250;
      const w = 16 + v * 72;
      return plate(
        <>
          {ocean(t, 85, false)}
          {shape('M0 203Q240 162 418 204T640 200V340H0Z', '#284255', '#98d9d1')}
          {repeat(4, (i) =>
            line(
              `M0 ${221 + i * (12 + 9 * v)}Q179 ${197 + i * 19} 404 ${227 + i * 19}T640 ${222 + i * 21}`,
              '#a58e7a',
              6,
            ),
          )}
          {at(x, 85, ship, 0.64)}
          {mode === 'anomaly' || mode === 'inverse' ? (
            <>
              <ellipse cx="327" cy={y} rx="65" ry="27" fill="#c67855" stroke="#ffc47a" strokeWidth="2" />
              {line(
                curve((u) => [
                  54 + 532 * u,
                  161 - (mode === 'inverse' ? 39 : w) * Math.exp(-((u - 0.51) ** 2) * 36),
                ]),
                gold,
                3,
              )}
              {mode === 'inverse' && (
                <>
                  <ellipse
                    cx="327"
                    cy={309 - 75 * v}
                    rx="122"
                    ry="20"
                    fill="none"
                    stroke={white}
                    strokeDasharray="6 4"
                    strokeWidth="3"
                  />
                  {line(`M203 ${309 - 75 * v}L300 159L451 ${309 - 75 * v}`, white, 2, '4 6')}
                </>
              )}
              {stream(`M327 ${y}L${x} 85`, t, aqua)}
            </>
          ) : (
            <>
              {shape(`M${x} 86L${x - 64} 184L${x + 61} 201Z`, '#5ee7e233')}
              {stream(`M${x} 85L${x - 17} 188L${x - 98} 86`, t, aqua)}
              {mode === 'seismic' ? (
                stream(`M${x} 85L${x - 25} ${235 + 40 * v}L${x - 137} 85`, t, gold)
              ) : mode === 'uncertainty' ? (
                <ellipse cx={x} cy="194" rx={w} ry={w * 0.39} stroke={gold} fill="#ffbd5738" />
              ) : mode === 'patch' ? (
                <>
                  {line(`M${x} 85V196`, white, 2, '5 4')}
                  {line(`M${x} 85l${w * 0.7} 114`, gold, 4)}
                </>
              ) : (
                <>
                  {line('M54 148H580', white, 2, '5 4')}
                  {line(`M54 ${148 - w * 0.41}H${x}`, gold, 4)}
                </>
              )}
            </>
          )}
        </>,
        ['Survey vessel', x, 64],
        [
          {
            seismic: 'Reflector',
            anomaly: 'Buried body',
            inverse: 'Possible source',
            track: 'Track lines',
            uncertainty: 'Spread',
            patch: 'Tilted beam',
          }[mode],
          mode === 'anomaly' || mode === 'inverse' ? 327 : x - 20,
          mode === 'track'
            ? 145
            : mode === 'seismic'
              ? 235 + 40 * v
              : mode === 'anomaly' || mode === 'inverse'
                ? y
                : 198,
        ],
      );
    },
  );
}
function profile(t: number, v: number, ctd = false) {
  const y = 99 + 175 * t;
  return plate(
    <>
      {ocean(t, 73, false)}
      {at(155, 73, ship, 0.53)}
      {line(`M155 73V${y}`, white, 2)}
      {at(155, y, probe, 0.56)}
      {box(309, 26, 296, 288, base, aqua, 14)}
      {line('M343 54V287H574', white, 2)}
      {repeat(5, (i) => line(`M345 ${64 + 50 * i}H575`, white, 1, '2 10'))}
      {line(
        curve((u) => [392 + 150 / (1 + Math.exp((u - 0.22 - 0.54 * v) * 17)), 59 + 222 * u]),
        coral,
        4,
      )}
      {line(
        curve((u) => [419 + 86 * u + 17 * Math.sin(u * 6), 59 + 222 * u]),
        aqua,
        3,
        '9 5',
      )}
      {ctd && repeat(6, (i) => dot(419 + (86 * i) / 5 + 17 * Math.sin(i * 1.2), 59 + (222 * i) / 5, 5, gold))}
      {line(`M183 ${y}L343 ${59 + 222 * t}H575`, gold, 2, '7 6')}
      {glowPoint(392 + 150 / (1 + Math.exp((t - 0.22 - 0.54 * v) * 17)), 59 + 222 * t)}
    </>,
    [ctd ? 'CTD cast' : 'Depth probe', 155, y],
    ['Temperature transition', 470, 59 + 222 * (0.22 + 0.54 * v)],
  );
}
export const earth: Record<string, Scene> = {
  'D01-L1-M01': scene('Basin relief', 'Shallow', 'Deep', (t, v) =>
    plate(
      <>
        {ocean(t, 60, false)}
        {at(260, 60, ship, 0.45)}
        {shape(
          `M0 20L60 106H128L215 ${189 + 90 * v}H343L411 158L465 ${189 + 90 * v}H536L604 78L640 38V340H0Z`,
          '#386173',
          '#84d7c7',
          3,
        )}
        {repeat(5, (i) =>
          stream(`M4 ${67 + 6 * i}Q211 ${47 + 35 * i} 391 ${96 + 7 * i}T626 ${62 + 6 * i}`, t, aqua, 2),
        )}
        {arrow(249, 97, 0, 80 + 90 * v)}
      </>,
      ['Shelf', 112, 104],
      ['Ridge', 410, 168],
    ),
  ),
  'D01-L1-M02': scene('Thermocline position', 'Upper', 'Lower', profile),
  'D01-L1-M03': scene('Wave amplitude', 'Low', 'High', (t, v) =>
    plate(
      <>
        {ocean(t, 122, false)}
        {repeat(5, (i) =>
          line(
            curve((u) => [
              640 * u,
              122 + i * 32 + (12 + v * 37) * Math.sin((u * 3 - t) * tau) * Math.exp(-i * 0.46),
            ]),
            i ? aqua : white,
            i ? 1.5 : 4,
          ),
        )}
        {repeat(5, (i) => {
          const r = (12 + 37 * v) * Math.exp(-i * 0.46);
          return (
            <>
              {dot(279, 122 + i * 32, r, 'none', gold)}
              {dot(
                279 - r * Math.cos(((279 / 640) * 3 - t) * tau),
                122 + i * 32 + r * Math.sin(((279 / 640) * 3 - t) * tau),
                5,
              )}
            </>
          );
        })}
      </>,
      ['Passing wave', 472, 116],
      ['Particle orbits', 279, 195],
    ),
  ),
  'D01-L3-M08': scene('Wind strength', 'Weak', 'Strong', (t, v) =>
    plate(
      <>
        {box(0, 0, 640, 340, sea)}
        {thinGrid}
        {shape(
          'M0 0H134L87 68L170 113L118 195L160 243L119 340H0ZM640 0H483L535 86L478 200L537 268L503 340H640Z',
          '#357d77',
          '#99dab8',
        )}
        {repeat(5, (i) =>
          at(
            312,
            176,
            <>
              <ellipse
                rx={64 + i * 22}
                ry={32 + i * 19}
                fill="none"
                stroke={aqua}
                strokeWidth="3"
                strokeDasharray="38 8"
                strokeDashoffset={-t * (35 + v * 130)}
              />
              {arrow(-22, -32 - i * 19, 32, 0)}
            </>,
            1,
            -9,
          ),
        )}
        {arrow(165, 33, 106 + 160 * v, 0, white)}
        {arrow(448, 302, -106 - 160 * v, 0, white)}
      </>,
      ['Wind', 230, 36],
      ['Gyre', 422, 185],
    ),
  ),
  'D02-L1-M01': scene('Crust profile', 'Higher', 'Lower', (t, v) =>
    plate(
      <>
        {strata(t, v)}
        {trace('M69 25V266', 0.15 + 0.85 * t, white)}
      </>,
      ['Continental margin', 138, 145],
      ['Oceanic crust', 462, 218],
    ),
  ),
  'D02-L1-M02': scene('Grain size', 'Fine', 'Coarse', (t, v) => fan(t, v, true)),
  'D02-L1-M03': scene('Trench depth', 'Shallower', 'Deeper', (t, v) =>
    plate(strata(t, v, true), ['Trench', 282, 163 + 56 * v], ['Volcanic arc', 433, 47]),
  ),
  'D02-L2-M04': scene('Plate separation', 'Narrow', 'Wide', (t, v) =>
    plate(
      <>
        {strata(t, 0.65)}
        {repeat(5, (i) =>
          repeat(2, (j) =>
            box(
              362 + (j ? 1 : -1) * (32 + (i + 0.7 * t) * (18 + v * 18)) - 7,
              242,
              14,
              29,
              i % 2 ? white : violet,
            ),
          ),
        )}
        {arrow(343, 116, -60 - 118 * v, 0)}
        {arrow(381, 116, 60 + 118 * v, 0)}
      </>,
      ['Ridge axis', 362, 146],
      ['Symmetric bands', 242, 256],
    ),
  ),
  'D02-L2-M05': scene('Sediment load', 'Less', 'More', (t, v) => fan(t, v, false)),
  'D02-L2-M06': terrain('relief'),
  'D02-L3-M07': survey('seismic'),
  'D02-L3-M08': survey('anomaly'),
  'D02-L3-M09': terrain('hazard'),
  'D02-L4-M10': survey('inverse'),
  'D02-L4-M11': terrain('compare'),
  'D03-L1-M03': survey('track'),
  'D03-L3-M07': survey('uncertainty'),
  'D03-L3-M08': survey('patch'),
  'D03-L4-M10': terrain('survey'),
  'D04-L2-M05': terrain('raster'),
  'D04-L3-M09': terrain('slope'),
  'D10-L2-M04': scene('Thermocline position', 'Upper', 'Lower', (t, v) => profile(t, v, true)),
};
