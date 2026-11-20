// Tonight's forecast, fetched on the server.
//
// The one live part of Warm PDX. Everything else on the map changes over
// weeks; the overnight low is what decides whether the county opens severe
// weather shelters, and a low from build day would be worse than none.
//
// NWS asks for an identifying User-Agent and publishes the gridpoint forecast
// about hourly, so the page refreshes hourly too: once a day could miss a cold
// snap that appears in the afternoon forecast.

import type { Forecast, ForecastNight } from '../types'

/** Gridpoint for central Portland, from api.weather.gov/points/45.5202,-122.6742. */
const NWS_FORECAST = 'https://api.weather.gov/gridpoints/PQR/113,104/forecast'
const USER_AGENT = 'masons-world/warm-pdx (design experiment; github.com/optimusjames)'

/** Keep in sync with `revalidate` in page.tsx, which must be a literal. */
export const REVALIDATE = 3600

type Period = {
  name: string
  isDaytime: boolean
  temperature: number
  temperatureUnit: string
  shortForecast: string
  detailedForecast: string
  startTime: string
}

export async function getForecast(): Promise<Forecast | null> {
  try {
    const res = await fetch(NWS_FORECAST, {
      headers: { 'User-Agent': USER_AGENT, Accept: 'application/geo+json' },
      next: { revalidate: REVALIDATE },
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) return null
    const json = (await res.json()) as {
      properties?: { periods?: Period[]; updateTime?: string }
    }
    const periods = json.properties?.periods ?? []
    const nights: ForecastNight[] = periods
      .filter((p) => !p.isDaytime && p.temperatureUnit === 'F')
      .slice(0, 3)
      .map((p) => ({
        name: p.name,
        low: p.temperature,
        short: p.shortForecast,
        snow: /snow/i.test(`${p.shortForecast} ${p.detailedForecast}`),
        rain: /rain|shower|drizzle/i.test(`${p.shortForecast} ${p.detailedForecast}`),
        start: p.startTime,
      }))
    if (!nights.length) return null
    return { nights, updated: json.properties?.updateTime ?? null }
  } catch {
    // A missing forecast hides one card. It must never take the map with it.
    return null
  }
}
