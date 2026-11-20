// Value -> visual encoding for Warm PDX.
//
// Four identity hues, one per kind of warm place plus the plow blue, since all
// four can be on the map at once on a snow day. Validated with the dataviz
// script against this map's own light surface (#eef1f4), all pairs:
//
//   PASS  lightness band, chroma floor
//   PASS  CVD separation      worst green↔cranberry ΔE 9.7 (deutan) · tritan 12.8
//   PASS  normal-vision floor worst green↔gold ΔE 19.8
//   WARN  contrast            gold 2.71, green 2.48 on this surface
//
// The WARN obliges relief, and the markers carry it: every one has a white
// ring and a glyph that names its kind, and the legend labels each color.
// Darkening the gold and green to clear 3:1 was tried; it pulled the green
// toward cranberry for deuteranopes (ΔE 3.6), which is the worse failure.
// Gold is the daytime center because its glyph is a sun.
//
// History worth keeping. This map started on a dark basemap as "Winter PDX",
// with holiday lights in gold beside the warm places. Ember orange beside that
// gold failed at ΔE 3.0 for deuteranopia, which is how the warm places became
// cranberry. The lights have since moved to their own map and the ground went
// light for readability; cranberry stayed, re-validated here.
//
// The plow ramp is one blue in three steps, validated with --ordinal:
//   PASS  monotone lightness, adjacent ΔL >= 0.06, light end 2.42:1, hue spread 2°
// On a light ground the darkest step is the most prominent, so level A, the
// bridges and hazard spots PBOT treats first, is the darkest and the heaviest.
// Weight carries the same order as lightness: the second channel.

import type { RouteLevel, WarmKind } from '../types'

export const WARM = '#c8325f'
export const PLOW = '#2f6fc4'

export const WARM_COLOR: Record<WarmKind, string> = {
  overnight: '#c8325f',
  daytime: '#c98500',
  library: '#1baf7a',
}

export const ROUTE_STYLE: Record<RouteLevel, { color: string; weight: number; opacity: number }> = {
  A: { color: '#143f78', weight: 3.4, opacity: 0.95 },
  B: { color: '#2f6fc4', weight: 1.8, opacity: 0.85 },
  C: { color: '#6f9fdc', weight: 1.3, opacity: 0.85 },
}

export const ROUTE_LABEL: Record<RouteLevel, string> = {
  A: 'Bridges and hazard spots',
  B: 'Primary routes',
  C: 'Secondary routes',
}

/** Bottom to top, so the most important lines are never painted over. */
export const ROUTE_ORDER: RouteLevel[] = ['C', 'B', 'A']

export const WARM_LABEL: Record<WarmKind, string> = {
  library: 'Library',
  daytime: 'Daytime center',
  overnight: 'Overnight shelter',
}

/**
 * Glyphs inside the warm-place markers.
 *
 * All three kinds share one hue because they answer one question, "where can
 * I get warm", and the glyph says which kind: a book, a sun for the daytime
 * center, a moon for a place to sleep. That keeps identity off color alone.
 * Drawn on a 16-unit grid so they stay crisp at 10px.
 */
export const WARM_GLYPH: Record<WarmKind, string> = {
  library:
    '<path d="M3 3.5h4.2c.9 0 .8.5.8 1.2V13c0-.6-.4-1-1-1H3zM13 3.5H8.8c-.9 0-.8.5-.8 1.2V13c0-.6.4-1 1-1h4z" fill="none" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/>',
  daytime:
    '<circle cx="8" cy="8" r="2.6" fill="#fff"/><path d="M8 1.8v1.6M8 12.6v1.6M1.8 8h1.6M12.6 8h1.6M3.6 3.6l1.1 1.1M11.3 11.3l1.1 1.1M3.6 12.4l1.1-1.1M11.3 4.7l1.1-1.1" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/>',
  overnight: '<path d="M10.8 2.6a5.6 5.6 0 1 0 2.6 8.6A4.6 4.6 0 0 1 10.8 2.6z" fill="#fff"/>',
}

/** Overnight shelters draw larger: at night, they are the answer that matters. */
export function warmSize(kind: WarmKind): number {
  return kind === 'overnight' ? 25 : 20
}

/** Straight-line miles, for "nearest" and for the distance shown beside it. */
export function milesBetween(a: [number, number], b: [number, number]): number {
  const [la1, lo1] = a.map((v) => (v * Math.PI) / 180)
  const [la2, lo2] = b.map((v) => (v * Math.PI) / 180)
  const h =
    Math.sin((la2 - la1) / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin((lo2 - lo1) / 2) ** 2
  return 3958.8 * 2 * Math.asin(Math.sqrt(h))
}

// ---- the county's thresholds ------------------------------------------------
//
// From the county's January 21, 2026 briefing. Shelters open when any of these
// is forecast to last four hours or more between 8 pm and 7 am: 25°F or below,
// an inch of snow, or 32°F or below with an inch of driving rain. At 32°F
// without precipitation, the Homeless Services Department sends enhanced
// outreach instead. The page compares the forecast low to those lines; it does
// not claim to know what the county decided.

export const SHELTER_F = 25
export const OUTREACH_F = 32

export type NightBand = 'shelter' | 'outreach' | 'above'

export function nightBand(low: number): NightBand {
  if (low <= SHELTER_F) return 'shelter'
  if (low <= OUTREACH_F) return 'outreach'
  return 'above'
}
