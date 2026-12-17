/** Metres. Soundings are positive down, surface elevation positive up. */
export function depthBelowDatum(surfaceDepth: number, waterHeight: number) {
  return surfaceDepth - waterHeight;
}
