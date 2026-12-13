/**
 * Layers on the intel map (/map). Point/line layers load their GeoJSON from public/layers/ (built by
 * scripts/build-layers.ts) the first time they're switched on. Counts and sources come from src/content/layers.json.
 */
import manifest from '../content/layers.json';

export type LayerId = 'camps' | 'detention' | 'china-detention' | 'missile-bases' | 'sites' | 'markets' | 'ports' | 'escape-route';

/** Labels and hints for layers and shadings, in every language, live in src/content/mapI18n.ts. */
export interface LayerDef {
  id: LayerId;
  group: 'Human rights' | 'Military' | 'Economy' | 'Escape';
  color: string;
  on: boolean;
  /** Circle radius in px at zoom 6 / zoom 10. */
  size: [number, number];
}

/**
 * Point colours are one family (Tailwind's 600/700 steps), one hue per layer and no two alike: human rights in the
 * warm hues, military in violet and blue, economy in greens. The escape route is the brand blue (freedom). The county
 * shading underneath stays neutral (SHADE_RAMP) so no dot ever sits on a fill of its own colour.
 */
export const LAYERS: LayerDef[] = [
  { id: 'camps', group: 'Human rights', color: '#dc2626', on: true, size: [6, 11] },
  { id: 'detention', group: 'Human rights', color: '#ea580c', on: true, size: [3.5, 7] },
  { id: 'china-detention', group: 'Human rights', color: '#db2777', on: false, size: [5, 8] },
  { id: 'missile-bases', group: 'Military', color: '#7c3aed', on: true, size: [6, 10] },
  { id: 'sites', group: 'Military', color: '#0284c7', on: true, size: [5, 9] },
  { id: 'markets', group: 'Economy', color: '#16a34a', on: false, size: [2.5, 9] },
  // North Korean anchorages where Global Fishing Watch saw ships stop (scripts/build-ships.ts), sized by visits
  { id: 'ports', group: 'Economy', color: '#0f766e', on: true, size: [5, 9] },
  { id: 'escape-route', group: 'Escape', color: '#2563eb', on: false, size: [4, 6] },
];

export type Shade = 'none' | 'incidents' | 'density' | 'population' | 'markets' | 'detention' | 'water';

export const SHADES: { id: Shade; stops?: number[] }[] = [
  { id: 'incidents', stops: [0, 5, 20, 60, 150, 300] },
  { id: 'density', stops: [0, 50, 100, 250, 500, 2000] },
  { id: 'population', stops: [0, 50_000, 100_000, 200_000, 400_000, 1_000_000] },
  { id: 'detention', stops: [0, 1, 2, 4, 8, 15] },
  { id: 'markets', stops: [0, 1, 2, 4, 8, 15] },
  { id: 'water' },
  { id: 'none' },
];

/**
 * County shading: one neutral slate ramp, darker = more on the light map and lighter = more on the dark one. The
 * points carry the colour; the shading is context under them, like Google Maps' grey land under coloured places.
 * (It used to be yellow to dark red, the same hues as the camp and detention dots, which then vanished into it.)
 * First swatch is only for zero, so an empty county stays blank. Any positive value takes a colour.
 */
export const SHADE_RAMP: Record<'light' | 'dark', string[]> = {
  light: ['rgba(0,0,0,0)', '#e2e8f0', '#cbd5e1', '#94a3b8', '#64748b', '#334155'],
  dark: ['rgba(0,0,0,0)', '#1e293b', '#334155', '#475569', '#64748b', '#94a3b8'],
};

export const MANIFEST = manifest as {
  built: string;
  totals: { population2008: number; incidents: number; incidentsMapped: number; homesWithheld: number };
  layers: Record<string, { count: number; sources: { name: string; url: string; updated: string | null }[] }>;
};

/**
 * Overlays: measurements of the whole country from satellites, drawn over everything except points and labels.
 * They live in the Layers menu by the basemap switch (BasemapSwitch.tsx), not in the sidebar, so the sidebar stays
 * about places. New time series (yearly night lights, radar ship density, crop health) belong here too.
 */
export type Overlay = 'lights' | 'crops' | 'radar';

/** `time`: the overlay has a time axis, so the shared time pill (TimePill.tsx) shows while it's on. */
export const OVERLAYS: { id: Overlay; thumb: string; time?: 'year' | '16-day' }[] = [
  // yearly night lights per county (public/layers/lights-years.json); the thumb is this layer itself, 2025, points hidden
  { id: 'lights', thumb: '/img/map/thumb-lights.png', time: 'year' },
  // crop greenness per province this season against the 10 years before (public/layers/crops.json), every 16 days
  { id: 'crops', thumb: '/img/map/thumb-crops.png', time: '16-day' },
  // vessels satellite radar saw in North Korea's waters that sent no AIS, per 0.1° square, latest whole month
  { id: 'radar', thumb: '/img/map/thumb-radar.png' },
];

/**
 * Radar dots: one hue, magenta, sized by vessels without AIS per 0.1° square. The county shading already uses yellow
 * to dark red, so the overlay must not read as more of the same scale. The legend (BasemapSwitch.tsx) uses
 * RADAR_LEGEND as its sample counts.
 */
export const RADAR_COLOR = '#c026d3';
export const RADAR_LEGEND = [1, 20, 200];

/**
 * Night lights: counties shaded by the share of their area that is lit (litShare), from near-black to a warm white
 * glow. The map switches to its dark basemap while this is on (IntelMap.tsx), so dark means unlit, as in the famous
 * night photos, instead of reading as "more" the way a dark colour does on a light map. The scale is steep at the
 * bottom: outside the cities most counties have only a few percent lit. The legend in the time pill reads the same stops.
 */
/**
 * Crop health: provinces shaded by how green their cropland is against the same 16 days of the 10 years before,
 * in %. Diverging, brown below and green above, flat around zero; ±15% is about as far as a province goes.
 */
export const CROP_STOPS: [number, string][] = [
  [-15, '#8c510a'],
  [-7, '#d8b365'],
  [0, '#f1ece0'],
  [7, '#8fc98a'],
  [15, '#1b7837'],
];

export const LIGHTS_STOPS: [number, string][] = [
  // 2025: half the counties are under 4.6% lit and a quarter under 2.4%, so those stay dark; the glow is for cities
  [0, '#07080c'],
  [0.02, '#17130a'],
  [0.05, '#3d2c0d'],
  [0.12, '#8f5e13'],
  [0.25, '#e3a32f'],
  [0.5, '#ffe9a8'],
  [0.9, '#fffaf0'],
];
