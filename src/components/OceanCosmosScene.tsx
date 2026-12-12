export function OceanCosmosScene() {
  return <figure className="ocean-cosmos-scene" aria-labelledby="scene-caption">
    <div className="scene-star-field" aria-hidden="true" />
    <svg viewBox="0 0 1000 640" role="img" aria-labelledby="scene-title scene-description" preserveAspectRatio="xMidYMid slice">
      <title id="scene-title">A research vessel crossing from a star field into the deep ocean</title>
      <desc id="scene-description">A small original vector silhouette of a research vessel sits above layered water, with a bathymetric contour below and a single orbital arc fading into stars.</desc>
      <defs>
        <linearGradient id="scene-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#07131f" /><stop offset="0.35" stopColor="#0b2b3a" /><stop offset="0.66" stopColor="#063044" /><stop offset="1" stopColor="#03131c" /></linearGradient>
        <linearGradient id="scene-depth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1ea7ad" stopOpacity="0.24" /><stop offset="1" stopColor="#05141e" stopOpacity="0.1" /></linearGradient>
        <linearGradient id="scene-floor" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#194251" /><stop offset="1" stopColor="#02090d" /></linearGradient>
        <filter id="scene-glow"><feGaussianBlur stdDeviation="4" /></filter>
      </defs>
      <rect width="1000" height="640" fill="url(#scene-sky)" />
      <g className="scene-orbit" fill="none" stroke="#88edf1" strokeOpacity="0.25"><ellipse cx="740" cy="106" rx="230" ry="54" transform="rotate(-16 740 106)" /><ellipse cx="740" cy="106" rx="230" ry="54" transform="rotate(24 740 106)" /></g>
      <path className="scene-constellation" d="M740 57 803 98 864 65 918 119" />
      <g className="scene-stars" fill="#ecf8e8"><circle cx="756" cy="51" r="2" /><circle cx="803" cy="98" r="3" /><circle cx="864" cy="65" r="2" /><circle cx="918" cy="119" r="1.5" /><circle cx="664" cy="83" r="1.5" /><circle cx="600" cy="42" r="2" /><circle cx="535" cy="118" r="1.5" /></g>
      <g opacity="0.18" stroke="#92e9eb"><path d="M0 198h1000" /><path d="M0 255h1000" /><path d="M0 318h1000" /><path d="M0 382h1000" /><path d="M0 446h1000" /></g>
      <rect y="188" width="1000" height="350" fill="url(#scene-depth)" />
      <g className="scene-rays" stroke="#99f1e8" strokeOpacity="0.17"><path d="M130 195 80 520" /><path d="M205 195 240 520" /><path d="M480 195 425 520" /><path d="M690 195 755 520" /></g>
      <g className="scene-vessel" transform="translate(332 148)">
        <path d="M-70 68h236l-25 38H-39Z" fill="#071219" stroke="#8de8e4" strokeOpacity="0.55" />
        <path d="M-45 68V39h104v29M-3 39V12h48v27M53 39h36l22 29" fill="#10232a" stroke="#a8f4ee" strokeOpacity="0.65" />
        <path d="M-18 12h30V-2h8v14h42" fill="none" stroke="#b9f6eb" strokeOpacity="0.55" />
        <path d="M-42 86h170" stroke="#f2bd68" strokeWidth="2" strokeOpacity="0.7" />
        <circle cx="8" cy="51" r="7" fill="#73e1e4" fillOpacity="0.8" /><circle cx="31" cy="51" r="7" fill="#73e1e4" fillOpacity="0.45" />
      </g>
      <path className="scene-surface" d="M0 192c96-13 160 12 251 0s162-15 250 0 150 10 249-1 164-8 250 3" fill="none" stroke="#a3f6ee" strokeOpacity="0.7" />
      <path className="scene-current" d="M0 224c95-15 163 14 256 2s157-12 246 0 160 13 250-1 159-6 248 4" fill="none" stroke="#5fe7f2" strokeOpacity="0.34" strokeDasharray="7 14" />
      <g className="scene-bubbles" fill="none" stroke="#a3f6ee" strokeOpacity="0.45"><circle cx="393" cy="288" r="4" /><circle cx="420" cy="337" r="2" /><circle cx="374" cy="399" r="6" /><circle cx="610" cy="319" r="3" /><circle cx="655" cy="412" r="4" /></g>
      <path d="M0 511c112-22 167 14 270-8s160-15 246 5 166 11 253-4 147-13 231 8v128H0Z" fill="url(#scene-floor)" />
      <path d="M0 548c124-28 175 4 280-12s162 13 251-2 142-16 227 0 160 6 242-13" fill="none" stroke="#5fe7f2" strokeOpacity="0.3" />
      <path d="M0 585c100-16 183 19 289-3s154 6 247-1 173-11 251 4 133 12 213-5" fill="none" stroke="#f2bd68" strokeOpacity="0.22" />
      <g className="scene-depth-labels" fill="#c2e5e3" fontFamily="ui-monospace, monospace" fontSize="11" opacity="0.72"><text x="30" y="220">SURFACE / 0 m</text><text x="30" y="309">MESOPELAGIC / 200 m</text><text x="30" y="410">BATHYAL / 1,000 m</text><text x="30" y="514">ABYSSAL / 4,000 m</text></g>
      <path className="scene-signal" d="M150 470c98-45 151 34 245-3s139-35 231 1 142 10 218-27" fill="none" stroke="#f2bd68" strokeOpacity="0.58" strokeDasharray="1 12" strokeLinecap="round" />
      <circle cx="823" cy="444" r="4" fill="#f2bd68" filter="url(#scene-glow)" />
    </svg>
    <figcaption id="scene-caption">A procedural PELAGOS scene: a research vessel, water-column layers, bathymetric contours and an orbital signal share one visual field.</figcaption>
  </figure>;
}
