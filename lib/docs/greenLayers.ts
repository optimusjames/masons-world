import green from '@/app/design-experiments/(experiments)/green-pdx/data/green.json'
import { GARDEN, NATURAL, NEIGHBORHOOD, PARK } from '@/app/design-experiments/(experiments)/green-pdx/components/scale'
import { LAYER_HEIGHT, LAYER_WIDTH, type MapLayer } from './mapLayer'

type Ring = number[][]
interface Shape {
  geometry: { type: string; coordinates: unknown }
}

// Drops points closer together than this many drawing units.
const MIN_STEP = 3

function outerRings({ geometry }: Shape): Ring[] {
  return geometry.type === 'Polygon'
    ? [(geometry.coordinates as Ring[])[0]]
    : (geometry.coordinates as Ring[][]).map((polygon) => polygon[0])
}

function shapesFor(layer: string): Shape[] {
  return (green.shapes.find((s) => s.layer === layer)?.geojson.features ?? []) as Shape[]
}

const cityPoints = shapesFor('neighborhood').flatMap(outerRings).flat()
const lngs = cityPoints.map((p) => p[0])
const lats = cityPoints.map((p) => p[1])
const west = Math.min(...lngs)
const north = Math.max(...lats)
const lngScale = LAYER_WIDTH / (Math.max(...lngs) - west)
const latScale = LAYER_HEIGHT / (north - Math.min(...lats))

function project(lng: number, lat: number): [number, number] {
  return [Math.round((lng - west) * lngScale), Math.round((north - lat) * latScale)]
}

function ringPath(ring: Ring): string {
  const kept: [number, number][] = []
  for (const [lng, lat] of ring) {
    const point = project(lng, lat)
    const last = kept[kept.length - 1]
    if (!last || Math.hypot(point[0] - last[0], point[1] - last[1]) >= MIN_STEP) kept.push(point)
  }
  // Too small to have a shape at this size, so it becomes a dot.
  if (kept.length < 3) return `M${kept[0].join(' ')}h2v2h-2z`
  return `M${kept.map((p) => p.join(' ')).join('L')}z`
}

function shapePath(layer: string): string {
  return shapesFor(layer).flatMap(outerRings).map(ringPath).join('')
}

function gardenPath(): string {
  return green.features
    .map(({ lng, lat }) => {
      const [x, y] = project(lng, lat)
      return `M${x - 3} ${y}a3 3 0 1 0 6 0a3 3 0 1 0 -6 0`
    })
    .join('')
}

/** Green PDX's real data, simplified small enough to draw inside a docs page. */
export const greenLayers: MapLayer[] = [
  { id: 'neighborhood', label: 'Neighborhoods', count: green.counts.neighborhoods, color: NEIGHBORHOOD, path: shapePath('neighborhood'), outline: true },
  { id: 'natural', label: 'Natural areas', count: green.counts.naturalAreas, color: NATURAL, path: shapePath('natural') },
  { id: 'park', label: 'Parks', count: green.counts.parks, color: PARK, path: shapePath('park') },
  { id: 'garden', label: 'Community gardens', count: green.counts.gardens, color: GARDEN, path: gardenPath() },
]
