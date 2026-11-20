import type { BasemapTheme } from '@/lib/basemap'
// Warm PDX: domain types.
//
// The build script shapes a county ArcGIS layer and the City's shelter map into
// these, so the UI never has to know what either looked like.

export type LayerId = 'warm' | 'plow'

export type SourceTier = 'A' | 'B' | 'C' | 'D'

export interface SourceRecord {
  id: string
  name: string
  tier: SourceTier
  url: string
  cadence: string
  requiresKey: boolean
  verifiedOn: string
  recordCount: number
  notes: string
}

export interface LayerSpec {
  id: LayerId
  label: string
  kind: 'point' | 'polygon' | 'line'
  encoding: 'categorical' | 'sequential' | 'ordinal' | 'single'
  unit: string
  defaultOn: boolean
  /** Drawn only when the forecast calls for it, rather than toggled by hand. */
  when?: 'snow'
  sourceId: string
}

export interface MapConfig {
  slug: string
  title: string
  question: string
  /** The one sentence under the title on the page. A promise, not a question:
   *  `question` is the design brief, this is what a visitor reads. */
  dek: string
  place: {
    name: string
    bounds: [[number, number], [number, number]]
    center: [number, number]
    zoom: number
    minZoom: number
    maxZoom: number
  }
  basemap: { theme: BasemapTheme; attribution: string }
  layers: LayerSpec[]
  sources: SourceRecord[]
  freshness: {
    mode: 'snapshot' | 'live'
    revalidateSeconds?: number
    snapshotAt?: string
  }
}

export type WarmKind = 'library' | 'daytime' | 'overnight'

/** A library branch, the daytime center, or a City overnight shelter. */
export interface WarmPlace {
  id: string
  layer: 'warm'
  kind: WarmKind
  label: string
  lat: number
  lng: number
  address: string | null
  hours: string | null
  /** Daytime center only. */
  served?: string | null
  /** Overnight shelters only, all from the City's own map. */
  cutoff?: string | null
  beds?: number | null
  operator?: string | null
  phone?: string | null
  about?: string | null
  url?: string | null
  /** True only when the City's own description says pets are allowed. */
  pets?: boolean
  real: true
}

export interface MapData {
  generatedAt: string
  features: WarmPlace[]
  counts: {
    libraries: number
    daytime: number
    overnight: number
    overnightPets: number
    routeSegments: Record<RouteLevel, number>
    routeMiles: Record<RouteLevel, number>
    routesSkipped: number
  }
  provenance: {
    warmSpacesUpdated: string[]
    cityShelterDropped: string[]
  }
}

export type RouteLevel = 'A' | 'B' | 'C'

/** routes.json: each level is a list of [lat, lng] lines. Loaded lazily. */
export interface RouteData {
  levels: Record<RouteLevel, [number, number][][]>
}

/** Where the map has been asked to go, and what to open when it lands. */
export type MapFocus =
  | { nonce: number; kind: 'feature'; feature: WarmPlace }
  | { nonce: number; kind: 'near'; user: [number, number]; targets: WarmPlace[] }
  | { nonce: number; kind: 'city' }

/** One night of the NWS forecast for central Portland. */
export interface ForecastNight {
  name: string
  low: number
  short: string
  /** The forecast text mentions snow. Not an accumulation figure; NWS only
   *  states one in the detailed text, and only when it expects some. */
  snow: boolean
  /** The forecast text mentions rain, showers, or drizzle. */
  rain: boolean
  start: string
}

export interface Forecast {
  nights: ForecastNight[]
  updated: string | null
  /** Set only by the ?preview= switch, so a simulated forecast can never be
   *  mistaken for a real one on the page. */
  preview?: string
}
