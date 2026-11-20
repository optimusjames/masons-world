// Geography for Warm PDX.
//
// Resolved from Nominatim on 2026-09-15 for Green PDX:
//   https://nominatim.openstreetmap.org/search?q=Portland,Oregon&format=json&limit=1
// which returned [45.4325360, 45.6528812] x [-122.8367489, -122.4720252].
//
// Nominatim returns boundingbox as [south, north, west, east]; Leaflet wants
// [[south, west], [north, east]]. The conversion is applied below.
//
// The extent runs past the city to the east, because the county's warm spaces
// do: Rockwood, Gresham, Fairview, and Troutdale libraries are all on it. The
// opening view is still central Portland, where the shelters and most of the
// plow network are.

export const PLACE = {
  name: 'Portland, Oregon',
  bounds: [
    [45.4325, -122.8367], // south, west
    [45.6529, -122.38], // north, east
  ] as [[number, number], [number, number]],
  // Kenton Library to the north, Hillsdale to the southwest, Midland to the
  // east, all in frame on a laptop.
  center: [45.533, -122.64] as [number, number],
  zoom: 12,
  minZoom: 10,
  maxZoom: 17,
}

/** Room past the data so the eastern libraries can be centered. */
export const PAN_BOUNDS = [
  [45.4, -122.9],
  [45.68, -122.36],
] as [[number, number], [number, number]]
