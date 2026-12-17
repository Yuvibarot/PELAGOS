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
  stream,
  thinGrid,
  ocean,
  ship,
  fish,
  probe,
  vehicle,
  tau,
  scene,
  plate,
  type Scene,
} from './draw';

function craft(
  mode:
    | 'families'
    | 'systems'
    | 'power'
    | 'camera'
    | 'data'
    | 'avoid'
    | 'history'
    | 'hull'
    | 'pressure'
    | 'trim'
    | 'link'
    | 'observe'
    | 'compare'
    | 'inspection'
    | 'biology',
) {
  const isSub = ['history', 'hull', 'pressure', 'trim', 'link', 'observe', 'compare'].includes(mode);
  const control = {
    families: 'Vehicle depth',
    systems: 'Component spacing',
    power: 'Tether reach',
    camera: 'Illumination',
    data: 'Packet spacing',
    avoid: 'Obstacle distance',
    history: 'Suspension depth',
    hull: 'System separation',
    pressure: 'Immersion',
    trim: 'Pitch illustration',
    link: 'Acoustic path',
    observe: 'Viewing angle',
    compare: 'Vehicle separation',
    inspection: 'Camera field',
    biology: 'Detection area',
  }[mode];
  return scene(control, 'Less', 'More', (t, v) => {
    const close = ['systems', 'hull', 'trim'].includes(mode),
      observes = ['camera', 'observe', 'inspection', 'biology', 'avoid'].includes(mode);
    const x = close
      ? 320
      : mode === 'power'
        ? 183 + v * 232
        : mode === 'compare'
          ? 395 + 119 * v
          : mode === 'history' || mode === 'families'
            ? 450
            : mode === 'link'
              ? 227 + 182 * v
              : 217 + 57 * t;
    const y =
      mode === 'pressure' || mode === 'families' ? 125 + 92 * v : close ? 157 : 178 + 12 * Math.sin(t * tau);
    const gap = 62 + v * 55;
    return plate(
      <>
        {ocean(t, close ? 23 : 66)}
        {!close && at(157, 66, ship, 0.49)}
        {mode === 'families' && (
          <>
            {at(149, 161, vehicle('rov', t), 0.58)}
            {line('M132 66L149 132', white, 2)}
          </>
        )}
        {mode === 'history' || mode === 'compare' ? (
          <>
            {line(`M121 66V${120 + 89 * v}`, white, 3)}
            {dot(121, 161 + 89 * v, 41, '#6c8ea1', white)}
            {dot(135, 155 + 89 * v, 17, '#123149', gold)}
          </>
        ) : null}
        {mode === 'data' || mode === 'power'
          ? stream(`M152 64C${92 + 142 * v} 102 66 94 ${x} ${y - 36}`, t, gold, 5)
          : null}
        {mode === 'data' &&
          repeat(5, (i) => dot(315 + (25 + 37 * v) * i, 100 + 15 * Math.sin(i + tau * t), 8, aqua))}
        {mode === 'link' &&
          repeat(4, (i) =>
            at(x, y, line(`M${-40 - i * 34} -17q-27 -15 -23 -47`, aqua, 2 + ((i + Math.floor(4 * t)) % 4))),
          )}
        {observes && (
          <>
            {shape(`M${x + 27} ${y}L502 ${190 - 118 * v}L505 ${217 + 57 * v}Z`, '#ffe8a451', gold)}
            {mode === 'avoid' ? (
              box(360 + 145 * v, 122, 43, 148, base, coral)
            ) : mode === 'inspection' ? (
              <>
                {line('M362 246L621 222', white, 27)}
                {repeat(7, (i) => line(`M${397 + 32 * i} ${228 - 3 * i}l2 30`, '#577797', 5))}
                {dot(491, 234, 7, coral)}
              </>
            ) : (
              at(484, 205, fish, 0.85)
            )}
            {mode === 'biology' && box(413 - v * 27, 172 - 17 * v, 110 + 51 * v, 66 + 34 * v, 'none', gold)}
          </>
        )}
        {at(
          x,
          y,
          vehicle(isSub ? 'sub' : mode === 'families' || mode === 'avoid' ? 'auv' : 'rov', t),
          close ? 1.35 : 0.81,
          mode === 'trim' ? (v - 0.5) * 49 : 0,
        )}
        {mode === 'pressure' &&
          repeat(8, (i) => at(x, y, arrow(0, -58 - 61 * v, 0, 15 + 51 * v, gold, 4), 1, i * 45))}
        {mode === 'trim' && (
          <>
            {arrow(x - 29, y, 0, -115, aqua, 5)}
            {arrow(x + 32, y, 0, 115, gold, 5)}
            {line('M96 156H540', white, 1, '7 7')}
          </>
        )}
        {mode === 'systems' || mode === 'hull'
          ? repeat(2, (i) =>
              at(
                x + (i ? 1 : -1) * (gap + 82),
                y,
                <>
                  {dot(0, 0, 49, base, aqua)}
                  {i ? (
                    at(0, 0, probe, 0.72)
                  ) : (
                    <>
                      {dot(0, 0, 23, '#528099', white)}
                      {dot(0, 0, 9, base, gold)}
                    </>
                  )}
                  {stream(`M${i ? -49 : 49} 0H${i ? -gap : gap}`, t, white)}
                </>,
              ),
            )
          : null}
      </>,
      [isSub ? 'Submersible' : mode === 'families' || mode === 'avoid' ? 'AUV' : 'ROV', x, y],
      [
        {
          families: 'Tethered ROV',
          systems: 'Payload',
          power: 'Tether',
          camera: 'Light field',
          data: 'Telemetry',
          avoid: 'Obstacle',
          history: 'Suspended sphere',
          hull: 'External sensor',
          pressure: 'Water surface',
          trim: 'Weight',
          link: 'Surface platform',
          observe: 'Observation',
          compare: 'Earlier vehicle',
          inspection: 'Pipeline',
          biology: 'Image region',
        }[mode],
        close
          ? mode === 'trim'
            ? 352
            : 402 + gap
          : observes
            ? mode === 'avoid'
              ? 382 + 145 * v
              : 476
            : mode === 'data'
              ? 412
              : 138,
        close
          ? mode === 'trim'
            ? 265
            : 157
          : observes
            ? mode === 'inspection'
              ? 234
              : 201
            : mode === 'compare' || mode === 'history'
              ? 161 + 89 * v
              : mode === 'families'
                ? 161
                : mode === 'data'
                  ? 100
                  : 70,
      ],
    );
  });
}
function vessel(mode: 'fleet' | 'rooms' | 'bridge' | 'winch' | 'motion' | 'sample' | 'compare' | 'recovery') {
  return scene(
    {
      fleet: 'Vessel spacing',
      rooms: 'Cutaway width',
      bridge: 'Signal reach',
      winch: 'Suspended position',
      motion: 'Wave motion',
      sample: 'Sample position',
      compare: 'Deck space',
      recovery: 'Relative position',
    }[mode],
    'Less',
    'More',
    (t, v) => {
      const pair = mode === 'fleet' || mode === 'compare',
        deploy = mode === 'winch' || mode === 'recovery' || mode === 'sample';
      const x = pair ? 183 : 352,
        y = deploy ? 130 : 202,
        vy = 186 + v * 87;
      return plate(
        <>
          {ocean(t, y, false)}
          {at(
            x,
            y + (mode === 'motion' ? (6 + 16 * v) * Math.sin(t * tau) : 0),
            ship,
            pair ? 0.9 : deploy ? 0.97 : 1.54,
            mode === 'motion' ? Math.sin(t * tau) * (1 + 10 * v) : 0,
          )}
          {pair && (
            <>
              {at(416 + 86 * v, 207 + 11 * Math.sin(t * tau), ship, mode === 'fleet' ? 0.64 : 0.86)}
              {mode === 'compare' && box(343 + 86 * v, 153, 21 + 28 * v, 24, gold)}
            </>
          )}
          {deploy && (
            <>
              {line(`M249 63V${vy - 31}`, white, 2)}
              {at(249, vy, mode === 'recovery' ? vehicle('sub', t) : probe, 0.76)}
              {stream(`M292 ${vy}L467 171V96`, t, gold)}
              {mode === 'sample' &&
                repeat(4, (i) => (
                  <>
                    {box(475 + 24 * i, 85, 17, 65, base, aqua)}
                    {box(478 + 24 * i, 106, 11, 41, gold)}
                  </>
                ))}
            </>
          )}
          {mode === 'rooms' && (
            <>
              {box(213, 148, 139 + v * 146, 42, base, white)}
              {repeat(3, (i) => box(221 + i * (44 + 47 * v), 155, 35 + 47 * v, 28, [aqua, gold, violet][i]))}
              {stream('M231 175L339 118L369 77', t, white)}
            </>
          )}
          {mode === 'bridge' &&
            repeat(4, (i) =>
              at(
                352,
                67,
                line(`M${29 + i * (22 + 31 * v)} -32q40 37 0 73`, gold, 2 + ((i + Math.floor(4 * t)) % 4)),
              ),
            )}
          {mode === 'motion' && (
            <>
              {line('M67 204H571', gold, 2, '6 7')}
              {arrow(113, 208, 0, -56 - 81 * v)}
              {arrow(113, 208, 0, 56 + 35 * v)}
            </>
          )}
        </>,
        ['Bridge', x + 8, y - (deploy ? 71 : pair ? 68 : 110)],
        [
          deploy
            ? 'Payload'
            : pair
              ? 'Second vessel'
              : mode === 'bridge'
                ? 'Signal'
                : mode === 'motion'
                  ? 'Reference'
                  : 'Work spaces',
          deploy ? 249 : pair ? 416 + 86 * v : mode === 'bridge' ? 488 : 213,
          deploy ? vy : pair ? 178 : mode === 'bridge' ? 88 : 181,
        ],
      );
    },
  );
}
function infrastructure(
  kind: 'array' | 'loads' | 'links' | 'wind' | 'monitor' | 'observatory' | 'instruments' | 'sample',
) {
  return scene(
    {
      array: 'Asset spacing',
      loads: 'Relative load',
      links: 'Connecting span',
      wind: 'Rotor angle',
      monitor: 'Sample spacing',
      observatory: 'Link span',
      instruments: 'Sampling depth',
      sample: 'Instrument separation',
    }[kind],
    'Low',
    'High',
    (t, v) => {
      const x = 373 + 144 * v,
        cable = `M98 253Q272 ${183 + 80 * v} ${x} 262`,
        u = kind === 'wind' ? 152 : 84;
      return plate(
        <>
          {ocean(t, u, false)}
          {shape('M0 276Q207 238 419 270T640 264V340H0Z', '#426577', white)}
          {kind === 'wind' ? (
            <>
              {repeat(2, (i) =>
                at(
                  i ? 470 : 170,
                  77,
                  <>
                    {line('M0 0V259', white, 9)}
                    {repeat(3, (j) =>
                      at(
                        0,
                        0,
                        shape('M-4 0L-1 -62L7 -29L6 0', '#c4d8de', '#1a5491'),
                        1,
                        j * 120 + v * 90 + t * 61,
                      ),
                    )}
                    {dot(0, 0, 9, gold)}
                  </>,
                ),
              )}
              {stream('M130 271H499', t, gold)}
              {repeat(7, (i) => line(`M${148 + i * 52} 223v96`, gold, 2, '5 6'))}
            </>
          ) : kind === 'loads' ? (
            <>
              {line(cable, white, 20)}
              {stream(cable, t, gold)}
              {repeat(5, (i) => arrow(171 + i * 67, 96, 28 + v * 60, 30 + v * 44, coral, 4))}
            </>
          ) : (
            <>
              {at(137, u, ship, 0.59)}
              {kind === 'observatory' || kind === 'monitor' || kind === 'instruments' || kind === 'sample' ? (
                <>
                  {line(`M${x} 45V272`, white, 3)}
                  {dot(x, 81, 17, gold)}
                  {repeat(3, (i) => at(x, 134 + i * 51, probe, 0.35))}
                  {kind === 'sample' && (
                    <>
                      {box(91, 145, 102, 76, base, white)}
                      {repeat(5, (i) =>
                        box(
                          98 + 18 * i,
                          151,
                          12,
                          62,
                          i === Math.min(4, Math.floor(t * 5)) ? gold : aqua,
                          base,
                          3,
                        ),
                      )}
                      {line('M133 87V146', white, 2)}
                    </>
                  )}
                  {kind === 'observatory' && (
                    <>
                      {at(
                        268,
                        184,
                        <>
                          {box(-65, -41, 130, 78, base, aqua)}
                          {line('M-53 -29V27H52', white, 1.4)}
                          {line(`M-54 8l18 -21 12 3 11 23 12 3 16 -20 12 -9 15 18`, gold, 3)}
                          {line(`M${-54 + 104 * t} -31v58`, white, 2)}
                        </>,
                      )}
                      {line(`M268 221V256H${x}`, aqua, 3)}
                    </>
                  )}
                  {kind !== 'sample' && at(178, kind === 'instruments' ? 137 + 96 * v : 209, probe, 0.75)}
                  {stream(
                    `M${kind === 'sample' ? 142 : 178} ${kind === 'instruments' ? 137 + 96 * v : 215}L${x} 142L148 65`,
                    t,
                    kind === 'sample' ? violet : aqua,
                    3,
                  )}
                  {kind === 'monitor' && repeat(4, (i) => dot(125 + (42 + 44 * v) * i, 255, 7, gold))}
                </>
              ) : (
                <>
                  {line(cable, gold, 12)}
                  {stream(cable, t, white, 3)}
                  {box(66, 212, 67, 48, base, aqua)}
                  {box(x - 48, 189, 94, 78, base, white)}
                  {repeat(3, (i) => line(`M${x - 29 + i * 27} 209v51`, aqua, 8))}
                  {kind === 'links' && (
                    <>
                      {stream(`M151 80L${x} 192`, t, violet, 3)}
                      {line(`M${x + 31} 187V158H260V82`, white, 6)}
                      {dot(260, 85, 17, gold, base)}
                      {line('M244 85H276', base, 4)}
                      {repeat(3, (i) => dot(292 + i * 52, 158, 6, gold, base))}
                    </>
                  )}
                </>
              )}
            </>
          )}
        </>,
        [
          kind === 'wind' ? 'Turbine' : kind === 'loads' ? 'Load' : 'Research ship',
          157,
          kind === 'loads' ? 118 : 73,
        ],
        [
          kind === 'wind'
            ? 'Survey locations'
            : kind === 'loads'
              ? 'Subsea element'
              : kind === 'array' || kind === 'links'
                ? 'Interface'
                : 'Instruments',
          kind === 'wind' ? 390 : x,
          kind === 'wind' ? 259 : 220,
        ],
      );
    },
  );
}
export const platforms: Record<string, Scene> = {
  'D08-L1-M01': craft('families'),
  'D08-L1-M02': craft('systems'),
  'D08-L1-M03': craft('power'),
  'D08-L2-M04': craft('camera'),
  'D08-L2-M05': craft('data'),
  'D08-L3-M08': craft('avoid'),
  'D09-L1-M01': craft('history'),
  'D09-L1-M03': craft('hull'),
  'D09-L2-M04': craft('pressure'),
  'D09-L2-M05': craft('trim'),
  'D09-L2-M06': craft('link'),
  'D09-L3-M08': craft('observe'),
  'D09-L3-M09': vessel('recovery'),
  'D09-L4-M10': craft('compare'),
  'D10-L1-M01': infrastructure('instruments'),
  'D10-L2-M05': infrastructure('sample'),
  'D10-L3-M09': infrastructure('observatory'),
  'D11-L1-M01': vessel('fleet'),
  'D11-L1-M02': vessel('rooms'),
  'D11-L2-M04': vessel('bridge'),
  'D11-L2-M05': scene('Display range', 'Near', 'Far', (t, v) =>
    plate(
      <>
        {thinGrid}
        {repeat(4, (i) => dot(308, 165, 38 + i * 37, 'none', aqua))}
        {repeat(24, (i) => at(308, 165, line('M0 -150v7', white), 1, 15 * i))}
        {at(
          308,
          165,
          <>
            {shape('M0 0V-146A146 146 0 0 1 99 -106Z', '#51e5ea40')}
            {line('M0 0V-146', gold, 4)}
          </>,
          1,
          t * 360,
        )}
        {repeat(7, (i) => at(308, 165, dot(0, 58 + 8 * i - 37 * v, 6, gold), 1, 57 * i))}
        {shape('M389 102l12 -21 12 21Z', coral)}
      </>,
      ['Radar returns', 253, 157],
      ['AIS symbol', 402, 96],
    ),
  ),
  'D11-L2-M06': vessel('winch'),
  'D11-L3-M08': vessel('motion'),
  'D11-L3-M09': vessel('sample'),
  'D11-L4-M11': vessel('compare'),
  'D12-L1-M01': infrastructure('array'),
  'D12-L1-M02': infrastructure('loads'),
  'D12-L1-M03': infrastructure('links'),
  'D12-L2-M04': infrastructure('wind'),
  'D12-L2-M06': craft('inspection'),
  'D12-L3-M07': infrastructure('monitor'),
  'D13-L4-M11': craft('biology'),
};
