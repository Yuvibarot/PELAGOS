import type { ReactNode } from 'react';

export type Mark = [label: string, x: number, y: number];
export type Plate = { art: ReactNode; marks: Mark[]; inspection?: string };
export type Scene = {
  steps?: readonly string[];
  control: string;
  low: string;
  high: string;
  paint: (phase: number, adjustment: number) => Plate;
};
export function scene(control: string, low: string, high: string, paint: Scene['paint']): Scene {
  return { control, low, high, paint };
}
export function plate(art: ReactNode, ...marks: Mark[]): Plate {
  return { art, marks };
}
export const aqua = 'var(--ink-aqua)',
  gold = 'var(--ink-gold)',
  white = 'var(--ink-paper)',
  violet = 'var(--ink-violet)',
  coral = 'var(--ink-coral)',
  base = 'var(--ink-base)',
  sea = 'var(--wash-sea)',
  sky = 'var(--wash-sky)',
  glow = 'var(--wash-glow)';
export const tau = 2 * Math.PI;
export const repeat = (n: number, draw: (i: number) => ReactNode) =>
  Array.from({ length: n }, (_, i) => <g key={i}>{draw(i)}</g>);
export function line(d: string, color = aqua, width = 2, dash?: string) {
  return <path d={d} fill="none" stroke={color} strokeWidth={width} strokeDasharray={dash} />;
}
export function shape(d: string, fill: string, stroke?: string, width = 1.5) {
  return <path d={d} fill={fill} stroke={stroke} strokeWidth={width} />;
}
export const box = (x: number, y: number, w: number, h: number, fill: string, stroke?: string, r = 5) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} strokeWidth="2" />
);
export const dot = (x: number, y: number, r: number, c = gold, stroke?: string) => (
  <circle cx={x} cy={y} r={r} fill={c} stroke={stroke} strokeWidth="2" />
);
export const at = (x: number, y: number, art: ReactNode, s = 1, angle = 0) => (
  <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${s})`}>{art}</g>
);
export function arrow(x: number, y: number, dx: number, dy: number, c = gold, w = 3) {
  const length = Math.hypot(dx, dy);
  if (length < 3) return null;
  return at(
    x,
    y,
    <>
      {line(`M0 0H${length - 3}`, c, w)}
      {shape(`M${length} 0l-13 -7 3 7-3 7Z`, c)}
    </>,
    1,
    (Math.atan2(dy, dx) * 360) / tau,
  );
}
export function trace(d: string, t: number, c = aqua, w = 3) {
  return (
    <>
      <path d={d} stroke={c} strokeOpacity=".27" fill="none" strokeWidth={w} />
      <path
        d={d}
        pathLength="100"
        strokeDasharray="100"
        strokeDashoffset={100 * (1 - t)}
        fill="none"
        stroke={c}
        strokeWidth={w}
      />
    </>
  );
}
export function stream(d: string, t: number, c = aqua, w = 3) {
  return (
    <>
      <path d={d} stroke={c} opacity=".28" strokeWidth={w} fill="none" />
      <path
        d={d}
        pathLength="100"
        strokeDasharray="6 6.5"
        strokeDashoffset={-t * 50}
        fill="none"
        stroke={c}
        strokeWidth={w}
      />
    </>
  );
}
export function curve(fn: (u: number) => [number, number], steps = 64) {
  return Array.from({ length: steps + 1 }, (_, i) => (i ? 'L' : 'M') + fn(i / steps).join(' ')).join('');
}
export const glowPoint = (x: number, y: number, c = gold, r = 6) => (
  <>
    {dot(x, y, 3 * r, glow)}
    {dot(x, y, r, c, base)}
  </>
);
export const thinGrid = (
  <g opacity=".105">
    {repeat(17, (i) => line(`M${40 * i} 0V340`, white, 1))}
    {repeat(9, (i) => line(`M0 ${40 * i + 10}H640`, white, 1))}
  </g>
);
export function ocean(t: number, waterline = 72, floor = true) {
  const boundary = curve((u) => [
    640 * u,
    waterline + Math.sin((u * 4 - t) * tau) * 3 + Math.cos((u * 2 + t) * tau) * 2,
  ]);
  return (
    <>
      {box(0, 0, 640, 340, sky)}
      <circle cx="521" cy="58" r="76" fill={glow} />
      <path d={boundary + 'V340H0Z'} fill={sea} />
      <g opacity=".09">
        {repeat(7, (i) =>
          shape(
            `M${330 + i * 48} ${waterline + 2}l${-130 + Math.cos(i + t * tau) * 14} ${305 - waterline}h${40 + i * 5}l${116 - i * 4} ${-305 + waterline}Z`,
            '#c0fffe',
          ),
        )}
      </g>
      {line(boundary, aqua, 2)}
      <g opacity=".52">
        {repeat(38, (i) =>
          dot(
            (97 * i + 22 * t) % 640,
            waterline + 12 + ((113 * i) % (296 - waterline)) - t * 5,
            (i % 3) * 0.45 + 0.6,
            white,
          ),
        )}
      </g>
      {floor && (
        <>
          {shape('M0 280Q73 252 132 276T306 284T445 262T640 240V340H0Z', base, aqua, 1)}
          <g opacity=".3">
            {repeat(6, (i) => at(0, i * 8, line('M0 290Q73 262 132 286T306 294T445 272T640 250', aqua, 1.3)))}
          </g>
        </>
      )}
    </>
  );
}
export const ship = (
  <>
    {shape('M-104 -39H28L49 -48H104L79 -7Q59 2 -80 0Z', '#f7ebcf', '#15354d', 2)}
    {shape('M-96 -25Q35 -22 98 -37L80 -6H-84Z', '#184864')}
    {shape('M-88 -12L84 -15L78 -5H-83Z', '#ef7757')}
    {shape('M-47 -40V-63H-22V-86H31L23 -65H43V-40Z', '#e0f3ee', '#173955')}
    {line('M-13 -76H22M-38 -53H29', '#174361', 7, '8 4')}
    {line('M-8 -86V-118M-19 -105H5M-85 -40V-83H-65L-50 -40M-89 -83H-106V-64', '#41728b', 4)}
    {dot(-8, -118, 4, '#ffb15f')}
    {dot(70, -38, 4, '#183b55')}
    {line('M-74 -39H-54M-69 -45H-57', '#f1a446', 6)}
  </>
);
export const fish = (
  <>
    {shape('M-39 1Q-7 -32 40 -2Q11 25 -39 1L-61 19L-57 -18Z', '#42c8c1', '#083458')}
    {shape('M-25 -9L-16 -26L9 -15M-10 0L-22 12L6 4', '#3287a9')}
    {line('M-29 2Q7 11 33 2', '#d6fff3', 2)}
    {dot(22, -4, 4, '#052035', '#d7fff4')}
  </>
);
export const probe = (
  <>
    {box(-25, -30, 50, 60, '#123b55', '#b3d8da', 6)}
    {repeat(4, (i) => box(i * 12 - 22, -23, 8, 44, i === 2 ? '#fdba57' : '#ddeef3'))}
    {line('M-30 -28H30M-30 25H30M0 30V42', '#72a7b9', 6)}
    {dot(0, 41, 4, '#ffbd59')}
    {line('M-19 -31L0 -51L19 -31', '#9bcbdf', 3)}
  </>
);
export function vehicle(kind: 'rov' | 'auv' | 'sub', t: number) {
  return (
    <>
      {kind === 'rov' ? (
        <>
          {box(-66, -43, 134, 83, '#0c3044', '#aec9d4', 7)}
          {box(-74, -51, 131, 23, '#ffc759', '#6b5333')}
          {box(-49, -16, 77, 35, '#e69a38')}
          {line('M-75 48H65M-36 43V51M38 43V51M57 32L97 52L113 35', '#aec9d4', 7)}
          {line('M113 35l15 -5M113 35l8 -13', '#e7aa54', 5)}
          {dot(51, -4, 19, '#123b55', '#e9edec')}
          {dot(51, -4, 10, '#65cde5')}
        </>
      ) : kind === 'sub' ? (
        <>
          {box(-72, -22, 110, 55, '#f3ad4d')}
          {dot(21, 0, 51, '#f1f5df', '#6b9baf')}
          {dot(39, 0, 32, '#0b394e', '#557c91')}
          {dot(45, -8, 15, '#277d98')}
          {dot(50, -14, 6, '#a0f9ff')}
          {line('M-66 48H68M-48 34V48M25 35V48M8 -50V-70', '#82abbb', 6)}
        </>
      ) : (
        <>
          {shape('M-89 -7L-124 -39H-95L-58 -6V6L-95 39H-124Z', '#2597ac')}
          {shape('M-93 0Q-27 -42 81 -21Q121 -15 127 0Q121 15 81 21Q-27 42 -93 0Z', '#ffbb42', '#87602b')}
          {line('M-26 -24V25M78 -20V20', '#153957', 11)}
          {line('M-9 -28V-49', '#93bec9', 6)}
          {dot(109, 0, 9, '#163854')}
        </>
      )}
      {at(
        kind === 'auv' ? -107 : -57,
        0,
        <>
          {dot(0, 0, 20, '#0a243a', '#708fa2')}
          {repeat(4, (i) => at(0, 0, shape('M0 0Q-6 -16 4 -16Q11 -13 0 0', '#84c6ce'), 1, 90 * i + 540 * t))}
          {dot(0, 0, 4, '#ffbd58')}
        </>,
      )}
    </>
  );
}
export const satellite = (
  <>
    {line('M-98 0H98', '#eff9fc', 7)}
    {repeat(2, (i) =>
      at(
        i ? 39 : -107,
        -23,
        <>
          {box(0, 0, 68, 46, '#183977', '#91c4ff', 2)}
          {repeat(5, (j) => line(`M${11 * j + 12} 0V46`, '#69addb', 1.5))}
          {line('M1 15H68M1 30H68', '#69addb', 1.5)}
        </>,
      ),
    )}
    {box(-27, -30, 54, 58, '#f5bc63', '#fff2bc')}
    {box(-21, -24, 25, 42, '#be822c')}
    {dot(16, 0, 7, '#18344f')}
    {line('M0 27V48', '#ffd57b', 9)}
    {shape('M-26 54Q0 25 26 54Z', '#dfecf0')}
    {dot(0, 58, 3, '#ffc260')}
  </>
);
export function sphere(x: number, y: number, r: number) {
  return at(
    x,
    y,
    <>
      {dot(0, 0, r, sea, aqua)}
      {shape(
        `M${-r * 0.84} ${-r * 0.32}q${0.23 * r} ${-r * 0.63} ${r * 0.63} ${-r * 0.38}l${0.29 * r} ${0.38 * r}l${-0.3 * r} ${0.43 * r}l${0.16 * r} ${0.62 * r}l${-0.29 * r} ${-0.32 * r}l${-0.14 * r} ${-0.44 * r}Z`,
        '#409994',
      )}
      <g opacity=".43" fill="none" stroke={aqua} strokeWidth="1.5">
        {repeat(3, (i) => (
          <ellipse rx={r * (0.2 + 0.27 * i)} ry={r} />
        ))}
        {repeat(3, (i) => (
          <ellipse ry={r * (0.21 + 0.25 * i)} rx={r} />
        ))}
      </g>
    </>,
  );
}
