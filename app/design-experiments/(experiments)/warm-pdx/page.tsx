import type { Metadata } from 'next'
// Leaflet's stylesheet must be imported from the page (a server component),
// not from MapView, or the tiles render unstyled on first paint.
import 'leaflet/dist/leaflet.css'
import { experimentMetadata } from '@/lib/experiments/metadata'
import WarmPdx from './WarmPdx'
import { getForecast } from './data/forecast'

export const metadata: Metadata = experimentMetadata('warm-pdx')

// The forecast is live, the rest is a snapshot. ISR, so NWS sees one request
// per window rather than one per visitor.
//
// Must be a literal: Next statically analyzes segment config. Keep in sync
// with REVALIDATE in data/forecast.ts.
export const revalidate = 3600

export default async function Page() {
  return <WarmPdx forecast={await getForecast()} />
}
