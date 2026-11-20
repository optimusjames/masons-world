// Warm PDX: map spec.
//
// The machine-readable description of this map: where it looks, what it draws,
// where the data came from, and how values become color.

import { BASEMAP_ATTRIBUTION } from '@/lib/basemap'
import type { MapConfig } from './types'
import { PLACE } from './data/place'

export const MAP_CONFIG: MapConfig = {
  slug: 'warm-pdx',
  title: 'Warm PDX',
  question: 'Where can we get warm in Portland, and when does the cold turn dangerous?',
  dek: 'Find a warm place by day or by night, and know when extra shelters may open.',

  place: PLACE,

  basemap: {
    theme: 'light',
    attribution: BASEMAP_ATTRIBUTION,
  },

  layers: [
    {
      id: 'warm',
      label: 'Warm places',
      kind: 'point',
      encoding: 'categorical',
      unit: 'places',
      defaultOn: true,
      sourceId: 'multco-warm-spaces',
    },
    {
      id: 'plow',
      label: 'Snow routes',
      kind: 'line',
      encoding: 'ordinal',
      unit: 'PBOT service level A to C',
      defaultOn: true,
      // Portland sees snow a few days a year. The rest of the time these lines
      // are clutter, so they appear when the forecast mentions snow.
      when: 'snow',
      sourceId: 'pbot-snow-routes',
    },
  ],

  sources: [
    {
      id: 'multco-warm-spaces',
      name: 'Multnomah County, warm spaces',
      tier: 'A',
      url: 'https://link.multco.us/warm-spaces',
      cadence: 'updated by the county each winter',
      requiresKey: false,
      verifiedOn: '2026-11-19',
      recordCount: 18,
      notes:
        'Libraries and the Behavioral Health Resource Center, read from the layer behind the county map, filtered to Open. Only name, address, type, and hours are read.',
    },
    {
      id: 'city-overnight-shelters',
      name: 'City of Portland, overnight shelters',
      tier: 'A',
      url: 'https://www.google.com/maps/d/viewer?mid=1Mu243jN550od6Awkvn8Y06b72kWUU1k',
      cadence: 'maintained by the City as availability changes',
      requiresKey: false,
      verifiedOn: '2026-11-19',
      recordCount: 6,
      notes: 'The City map the county links to. Two sites the City marks closed are left off.',
    },
    {
      id: 'nws-forecast',
      name: 'National Weather Service, Portland forecast',
      tier: 'A',
      url: 'https://forecast.weather.gov/MapClick.php?lat=45.5202&lon=-122.6742',
      cadence: 'live, refreshed hourly',
      requiresKey: false,
      verifiedOn: '2026-11-19',
      recordCount: 3,
      notes: 'The next three nights at gridpoint PQR 113,104, central Portland.',
    },
    {
      id: 'pbot-snow-routes',
      name: 'PBOT snow and ice routes',
      tier: 'A',
      url: 'https://www.portlandmaps.com/arcgis/rest/services/Public/Snow_and_Ice/MapServer/1',
      cadence: 'updated by PBOT between winters',
      requiresKey: false,
      verifiedOn: '2026-11-19',
      recordCount: 9163,
      notes: 'Service levels A to C, shown when snow is forecast. Level D streets are generally not plowed and are left off.',
    },
  ],

  freshness: {
    mode: 'live',
    revalidateSeconds: 3600,
    snapshotAt: '2026-11-19',
  },
}
