import { useState } from 'react';
import { useReducedMotion } from '../app/useReducedMotion';

// A vertical pulse with uniform sound speed, no refraction and a level bottom.
const soundSpeed = 1500;
const stars = Array.from({ length: 88 }, (_, i) => ({
  x: (i * 173.59) % 900, y: (i * i * 71.93) % 178, radius: 0.6 + (i % 5) * 0.22,
}));

export function OceanCosmosScene() {
  const [depth, setDepth] = useState(600);
  const reduced = useReducedMotion();
  const [stage, setStage] = useState<'ready' | 'sending' | 'bottom' | 'returned'>('ready');
  const inFlight = stage === 'sending' && !reduced;
  const bottom = stage === 'bottom' || (reduced && stage === 'sending');
  const floor = 278 + depth / 5;
  const time = 2 * depth / soundSpeed;
  return <figure className="ocean-cosmos-scene" aria-labelledby="scene-caption">
    <svg style={{ '--echo-distance': (floor - 195) + 'px' } as React.CSSProperties} viewBox="0 0 900 570" role="img" aria-labelledby="scene-title scene-description">
      <title id="scene-title">A research vessel measuring ocean depth</title>
      <desc id="scene-description">A vertical sound pulse travels from a ship to the seafloor and back. The echo takes {time.toFixed(2)} seconds at {depth} metres. Schematic, distances exaggerated.</desc>
      <defs>
        <linearGradient id="twilight" x2="0" y2="1">
          <stop stopColor="#030e1c" /><stop offset=".58" stopColor="#10374e" /><stop offset=".93" stopColor="#558e98" /><stop offset="1" stopColor="#ffc584" />
        </linearGradient>
        <linearGradient id="water" x2="0" y2="1">
          <stop stopColor="#0b798a" /><stop offset=".32" stopColor="#063b55" /><stop offset="1" stopColor="#041121" />
        </linearGradient>
        <linearGradient id="beam" x2="0" y2="1">
          <stop stopColor="#adffff" stopOpacity=".76" /><stop offset="1" stopColor="#39e3fa" stopOpacity=".08" />
        </linearGradient>
        <radialGradient id="sunset"><stop stopColor="#ffca89" /><stop offset="1" stopColor="#fca86b" stopOpacity="0" /></radialGradient>
        <path id="shelf" d="M-20 34 Q91 -42 158 -14 T310 20 Q370 -4 445 0 T615 18 L715 -19 761 -16 852 -73 940 -53" />
      </defs>
      <path fill="url(#twilight)" d="M0 0H900V200H0Z" />
      <ellipse cx="672" cy="194" rx="271" ry="95" fill="url(#sunset)" />
      {stars.map((star, i) => <circle key={i} fill="#ccebf7" cx={star.x} cy={star.y} r={star.radius} />)}
      <path d="M90 192Q312 -90 885 114" stroke="#c5ecff" strokeOpacity=".45" strokeDasharray="4 7" fill="none" />
      <circle cx="670" cy="52" r="5" fill="#ffd690" />
      <path fill="#153749" d="M0 180L40 167 115 183 195 174 322 194H900V200H0Z" />
      <path fill="#21485b" d="M640 195L744 171 781 176 873 154 900 160V200H620Z" />
      <path d="M0 195H900V570H0Z" fill="url(#water)" />
      {Array.from({ length: 47 }, (_, i) =>
        <path key={i} stroke="#a7faff" opacity={0.09 + (i % 4) / 18} d={`M${(i * 349) % 920} ${196 + i % 38}h${20 + i * 1.1}`} />)}
      <g transform="translate(450 195)">
        <g className="scene-vessel">
          <path d="M-143 -37H8L30 -48H153L123 -3H-122Z" fill="#041524" />
          <path d="M-137 -23H135M-131 -14H130" stroke="#6dbcc6" />
          <path d="M-68 -37V-64H-21V-90H74V-48L40 -33H-68Z" fill="#102738" />
          <path d="M-26 -90H84L75 -71H-25Z" fill="#061829" />
          <path d="M-17 -81H72M-55 -54H63" stroke="#ffdb94" strokeWidth="6" strokeDasharray="10 6" />
          <path d="M-135 -36V-83H-112L-89 -36M-137 -84H-163V-58M12 -90V-147M-1 -131H33M-13 -109H40M42 -90V-112M66 -90V-120M103 -46V-68" stroke="#091c2a" strokeWidth="5" fill="none" />
          <path d="M-131 -86L12 -145 106 -49M-131 -84L-92 -34M-124 -44H142" stroke="#061624" fill="none" />
          <circle cx="12" cy="-147" r="4" fill="#ffb947" /><circle cx="56" cy="-108" r="11" fill="#bed0cc" />
        </g>
      </g>
      <path d="M0 195H900" stroke="#aeffff" />
      <path fill="url(#beam)" d={`M450 195L${450 - depth / 9} ${floor}H${450 + depth / 9}Z`} />
      <path d={`M443 195V${floor}H457V195`} fill="none" stroke="#a1fffc" strokeWidth="2.5" strokeDasharray="8 6" className="scene-current" />
      <g transform={`translate(0 ${floor})`}>
        <path d="M-20 34 Q91 -42 158 -14 T310 20 Q370 -4 445 0 T615 18 L715 -19 761 -16 852 -73 940 -53V350H-20Z" fill="#082734" />
        {Array.from({ length: 24 }, (_, i) =>
          <use key={i} href="#shelf" y={i * 12} fill="none" stroke="#5df2df" opacity={0.8 / (1 + i * .72)} />)}
        <ellipse cx="450" rx="25" ry="5" fill="#f5ca87" />
      </g>
      {stage !== 'ready' && (
        <g transform={`translate(450 ${bottom ? floor : 195})`}>
          <g className="echo-pulse" style={inFlight ? {
            animation: `echo-transit ${time * 1.5}s linear 2 alternate`,
          } : undefined} onAnimationEnd={() => setStage('returned')}>
            <circle r="24" fill="#ffd58a" opacity=".25" />
            <circle r="11" fill="#ffd58a" stroke="#fffbe4" strokeWidth="3" />
          </g>
        </g>
      )}
      <g fontFamily="ui-monospace, monospace" fontSize="26" letterSpacing="1" fill="#dbffff">
        <text x="36" y="48">01 / ECHO SOUNDING</text>
        <text x="36" y="229">0 m</text>
        <text x="545" y={(195 + floor) / 2}>{time.toFixed(2)} s</text>
        <text x="36" y={floor - 28}>{depth} m</text>
      </g>
    </svg>
    <figcaption id="scene-caption">
      <label htmlFor="scene-depth">Seafloor depth <strong>{depth} m</strong></label>
      <input id="scene-depth" type="range" min="100" max="1200" step="25" value={depth}
        aria-valuetext={depth + ' metres'} onChange={(e) => { setStage('ready'); setDepth(Number(e.target.value)); }} />
      <output htmlFor="scene-depth">Echo time = 2 × {depth} m ÷ 1,500 m/s = {time.toFixed(2)}&nbsp;s</output>
      <div className="echo-send">
        <button className="button button-primary" type="button"
          onClick={() => setStage(inFlight ? 'ready' : bottom ? 'returned' : reduced ? 'bottom' : 'sending')}>
          {inFlight ? 'Stop pulse' : bottom ? 'Show return' : 'Send pulse'}
        </button>
        <span role="status">{bottom ? 'At seafloor · ' + (time / 2).toFixed(2) + ' s'
          : stage === 'returned' ? 'Echo received · ' + time.toFixed(2) + ' s'
          : reduced ? 'Step through the round trip' : 'Playback at ⅓ speed'}</span>
      </div>
      <span>Illustration with constant sound speed. Educational use only.</span>
    </figcaption>
  </figure>;
}
