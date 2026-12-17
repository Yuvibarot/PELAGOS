import type { ReactNode, SVGProps } from 'react';

export type IconName = 'play' | 'pause' | 'arrow-up-right' | 'atom' | 'book' | 'chart' | 'chevron-down' | 'chevron-right' | 'close' | 'compass' | 'flask' | 'grid' | 'layers' | 'map' | 'menu' | 'moon' | 'orbit' | 'search' | 'settings' | 'ship' | 'spark' | 'sun' | 'wave' | 'x';

const paths: Record<IconName, ReactNode> = {
  play: <path d="M7 4l12 8-12 8Z" fill="currentColor" />,
  pause: <path d="M8 5v14M16 5v14" strokeWidth="3" />,
  'arrow-up-right': <><path d="M5 19 19 5" /><path d="M8 5h11v11" /></>,
  atom: <><circle cx="12" cy="12" r="2" /><path d="M12 2c2.5 0 4.5 4.5 4.5 10S14.5 22 12 22s-4.5-4.5-4.5-10S9.5 2 12 2Z" /><path d="M3.3 7c1.25-2.15 5.93-1.3 10.32 1.25 4.39 2.55 6.94 6.75 5.69 8.9-1.25 2.15-5.93 1.3-10.32-1.25C4.6 13.35 2.05 9.15 3.3 7Z" /></>,
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z" /><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /></>,
  chart: <><path d="M4 19V5" /><path d="M4 19h17" /><path d="m7 15 3-4 3 2 5-7" /></>,
  'chevron-down': <path d="m6 9 6 6 6-6" />,
  'chevron-right': <path d="m9 6 6 6-6 6" />,
  close: <><path d="m6 6 12 12" /><path d="m18 6-12 12" /></>,
  compass: <><circle cx="12" cy="12" r="9" /><path d="m15.2 8.8-2.1 4.3-4.3 2.1 2.1-4.3 4.3-2.1Z" /></>,
  flask: <><path d="M9 3h6" /><path d="M10 3v5l-5 9.2A2 2 0 0 0 6.74 20h10.52A2 2 0 0 0 19 17.2L14 8V3" /><path d="M7.2 15h9.6" /></>,
  grid: <><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><rect x="14" y="14" width="6" height="6" rx="1" /></>,
  layers: <><path d="m12 3 8 4-8 4-8-4 8-4Z" /><path d="m4 12 8 4 8-4" /><path d="m4 17 8 4 8-4" /></>,
  map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" /><path d="M9 3v15" /><path d="M15 6v15" /></>,
  menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
  moon: <path d="M20.5 15.2A8.5 8.5 0 0 1 8.8 3.5 8.5 8.5 0 1 0 20.5 15.2Z" />,
  orbit: <><circle cx="12" cy="12" r="2" /><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-28 12 12)" /><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(62 12 12)" /></>,
  search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.82 1.82-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V20H11v-.08a1.7 1.7 0 0 0-1.03-1.56 1.7 1.7 0 0 0-1.88.34l-.06.06-1.82-1.82.06-.06A1.7 1.7 0 0 0 6.6 15 1.7 1.7 0 0 0 5.04 14H5v-2.6h.04A1.7 1.7 0 0 0 6.6 10a1.7 1.7 0 0 0-.34-1.88L6.2 8.06l1.82-1.82.06.06a1.7 1.7 0 0 0 1.88.34A1.7 1.7 0 0 0 11 5.08V5h2.6v.08a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.88-.34l.06-.06 1.82 1.82-.06.06A1.7 1.7 0 0 0 18.6 10a1.7 1.7 0 0 0 1.56 1.4h.04V14h-.04A1.7 1.7 0 0 0 19.4 15Z" /></>,
  ship: <><path d="M3 15h18l-2 4H5l-2-4Z" /><path d="M6 15V9h12v6" /><path d="M9 9V5h6v4" /><path d="M2 20c2 1.3 4 1.3 6 0 2 1.3 4 1.3 6 0 2 1.3 4 1.3 6 0" /></>,
  spark: <><path d="m12 2 1.5 6.5L20 10l-6.5 1.5L12 18l-1.5-6.5L4 10l6.5-1.5L12 2Z" /><path d="m19 17 .6 2.4L22 20l-2.4.6L19 23l-.6-2.4L16 20l2.4-.6L19 17Z" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></>,
  wave: <><path d="M2 9c3.3 0 3.3-2 6.6-2s3.3 2 6.6 2S18.5 7 22 7" /><path d="M2 15c3.3 0 3.3-2 6.6-2s3.3 2 6.6 2 3.3-2 6.8-2" /></>,
  x: <><path d="M5 5 19 19" /><path d="M19 5 5 19" /></>,
};

export function Icon({ name, size = 18, strokeWidth = 1.7, ...props }: { name: IconName; size?: number; strokeWidth?: number } & SVGProps<SVGSVGElement>) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}>{paths[name]}</svg>;
}
