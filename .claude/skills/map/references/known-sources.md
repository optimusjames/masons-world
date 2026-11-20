# Known sources

Endpoints confirmed by an actual fetch during a `/map` run. Check here first
before searching. **Append after every run** — this file is the accumulating
asset, and after ten maps it is a vetted registry by topic and jurisdiction.

Format: one row per endpoint, with the tier, whether a key is needed, and the
date it last returned data.

---

## Portland / Oregon

| Topic | Source | Tier | Key | Endpoint | Last OK |
|---|---|---|---|---|---|
| Portal (city/regional) | PortlandMaps Open Data | — | no | `https://gis-pdx.opendata.arcgis.com/` | 2026-06 |
| Potholes & street maintenance | PBOT Maintenance MapServer/0 | A | no | `https://www.portlandmaps.com/arcgis/rest/services/Public/PBOT_Maintenance/MapServer/0` | 2026-06 |
| Street trees / canopy | Portland street tree inventory (253,951 trees) | A | no | via PortlandMaps open data | 2026-06 |
| Crash data | ODOT / Vision Zero, snapshot in `mcloughlin-99e/data/` | A | no | see that experiment's data dir | 2026-04 |
| Walking routes | OSRM public foot service | B | no | `https://routing.openstreetmap.de/routed-foot/route/v1/foot/` | 2026-06 |
| Parks (318 polygons, NAME + ACRES) | Portland Parks & Rec | A | no | `https://www.portlandmaps.com/arcgis/rest/services/Public/Parks_Misc/MapServer/2` | 2026-09-15 |
| Natural areas (575 parcels) | PP&R Natural Area Land Inventory | A | no | `.../Public/Parks_Natural_Area_Land_Inventory/MapServer/0` | 2026-09-15 |
| Community gardens (62 sites, plot counts) | PP&R | A | no | `.../Public/Parks_Community_Gardens/MapServer/5` | 2026-09-15 |
| Garden plots (3,026, 166 ADA) | PP&R | A | no | `.../Public/Parks_Community_Gardens/MapServer/3` | 2026-09-15 |
| Neighborhood boundaries (125) | City of Portland | A | no | `.../Public/Boundaries/MapServer/1` | 2026-09-15 |
| Population by block group / tract (carries `POP`) | Metro RLIS | A | no | `https://services2.arcgis.com/McQ0OlIABe29rJJy/arcgis/rest/services/Census_Block_Groups_2020/FeatureServer/0` | 2026-09-15 |
| Regional parks & natural areas (6,462 sites) | Metro RLIS ORCA Sites | A | no | `https://services2.arcgis.com/McQ0OlIABe29rJJy/arcgis/rest/services/ORCA_Sites/FeatureServer/4` | 2026-09-15 |
| Bike share (308 stations, live counts) | BIKETOWN GBFS (Lyft for PBOT) | A | no | `https://gbfs.lyft.com/gbfs/1.1/pdx/en/station_status.json` (root: `gbfs.biketownpdx.com/gbfs/gbfs.json`) | 2026-10-21 |
| Free-floating e-bikes + scooters (~1,500, with range) | BIKETOWN GBFS 2.3 | A | no | `https://gbfs.lyft.com/gbfs/2.3/pdx/en/free_bike_status.json` | 2026-10-21 |
| Scooters (Bird) | Bird GBFS | D | no | `https://mds.bird.co/gbfs/v2/public/portland/free_bike_status.json` (200, **0 vehicles**) | 2026-10-21 |
| Scooters (Lime) | Lime GBFS | D | no | `https://data.lime.bike/api/partners/v2/gbfs/portland/gbfs.json` (**404**, v1 too) | 2026-10-21 |
| Groceries, cafes, libraries, viewpoints | OpenStreetMap via Overpass | C | no | `https://overpass-api.de/api/interpreter` (`out center tags`) | 2026-10-21 |
| Walk + bike times, one-to-many | OSRM `table` service, foot and bike | C | no | `https://routing.openstreetmap.de/routed-bike/table/v1/driving/{o};{d1};...?sources=0&annotations=duration` (CORS open) | 2026-10-21 |
| Warm spaces: libraries, daytime center (92 rows, filter `Status='Open'`) | Multnomah County, layer behind link.multco.us/warm-spaces | A | no | `https://services5.arcgis.com/x7DNZL1YqNQVNykA/arcgis/rest/services/GIS_Query_DRC/FeatureServer/0` (**request named fields only**, see note) | 2026-11-18 |
| Overnight shelters (8 placemarks, beds/hours/operator) | City of Portland, Google My Maps | A | no | `https://www.google.com/maps/d/kml?mid=1Mu243jN550od6Awkvn8Y06b72kWUU1k&forcekml=1` | 2026-11-18 |
| Snow & ice routes (9,763 segs, `Priority` A to D) | PBOT | A | no | `https://www.portlandmaps.com/arcgis/rest/services/Public/Snow_and_Ice/MapServer/1` | 2026-11-18 |
| Snow level zones 250/500/750/1000 ft (raster) | PBOT | A | no | same service, sublayers 3 to 6, via `/export?layers=show:N&format=png8&transparent=true` | 2026-11-18 |
| Severe weather shelters 2021–22 | Multnomah County | D | no | `.../Severe_Weather_Shelters_Multnomah_County/FeatureServer` (stale, last edit 2022-05-26) | 2026-11-18 |

**Public layers can carry private fields.** Multnomah County's warm spaces
layer is public and also holds staff names, personal cell numbers, emails, and
facility notes. Never query it with `outFields=*`; ask for the fields the map
needs by name, so the rest never reaches the repo. Check `?f=json` field lists
for anything like this before pulling `*` from any operational layer.

**The county's shelter "Open" flags are a snapshot of the last activation.**
Every row shared `LastUpdated = 2026-02-17`. The City's own overnight shelter
map (the KML above) is maintained as availability changes and already
disagreed on two sites, so prefer it for overnight shelters.

**Raster layers are still usable.** A MapServer raster sublayer cannot be
queried, but `/export` with `bboxSR=3857&imageSR=3857` returns a PNG that a
Leaflet `imageOverlay` pins at its corners without drift. Recolor in CSS
rather than editing the file.

**NWS gridpoint forecast** is keyless and wants a User-Agent:
`api.weather.gov/points/{lat},{lng}` gives the forecast URL; Portland
downtown is `gridpoints/PQR/113,104/forecast`.

**PortlandMaps services are listed, not guessed.** `Public/COP_OpenData/MapServer`
is referenced all over the web and returns `"Service not started"`. Hit
`https://www.portlandmaps.com/arcgis/rest/services/Public?f=json` and filter the
226 service names — the useful ones are split into `Parks_*`, `Boundaries`, and
friends, not one combined open-data service.

**The Census API now requires a key** (`X-DataWebAPI-KeyError: 1`, redirect to
`missing_key.html`). Free at `https://api.census.gov/data/key_signup.html`,
store as `CENSUS_API_KEY`. Usually unnecessary in this region: **Metro RLIS
publishes 2020 population keylessly** on block, block group, and tract, with
race, household, and vacancy fields alongside.

**Two layers in one ArcGIS service do not necessarily join.** Portland's garden
plots and garden boundaries share a service, a publisher, and a projection, and
still cannot be related: 3% of plots fall inside any garden polygon, and the
`ActiveNet_ID` prefix that looks like a foreign key lands anywhere from 4m to
638m from the garden it names. Verify a join with counts before building on it,
and when it fails, report the aggregate and say so. Full write-up in
`green-pdx/data/SOURCES.md`.

## Air, fire, weather (national, all keyless)

| Topic | Source | Tier | Key | Endpoint | Last OK |
|---|---|---|---|---|---|
| PM2.5 / AQI monitors | EPA AirNow hourly files | A | no | `https://files.airnowtech.org/airnow/today/` | 2026-08-10 |
| Wildfire perimeters | NIFC WFIGS current | A | no | `https://services3.arcgis.com/T4QMspbfLg3qTGWY/arcgis/rest/services/WFIGS_Interagency_Perimeters_Current/FeatureServer/0` | 2026-08-10 |
| Satellite fire hotspots | NASA FIRMS VIIRS 24h CSV | A | no | `https://firms.modaps.eosdis.nasa.gov/data/active_fire/suomi-npp-viirs-c2/csv/SUOMI_VIIRS_C2_USA_contiguous_and_Hawaii_24h.csv` | 2026-08-10 |
| Wind, weather (model) | Open-Meteo forecast | B | no | `https://api.open-meteo.com/v1/forecast` | 2026-08-10 |
| Air quality (model + forecast) | Open-Meteo air-quality | B | no | `https://air-quality-api.open-meteo.com/v1/air-quality` | 2026-08-10 |
| Weather (station observations) | NOAA NWS | A | no | `https://api.weather.gov/stations/{id}/observations/latest` | 2026-08-10 |

**AirNow file format.** Two pipe-delimited files, no key, no signup.
`monitoring_site_locations.dat` gives site metadata with a 12-digit AQSID;
`HourlyData_YYYYMMDDHH.dat` (UTC) gives readings with a 9-digit one. **Join on the
last 9 characters.** No CORS headers, so a browser cannot read these directly and
they need a server-side proxy.

**AQI is NowCast, not the raw hourly value.** This is the trap. AirNow's published
AQI decay-weights the last 12 hours before hitting the breakpoint table, so a
single hourly reading run through the 24-hour breakpoints will disagree with every
other source in town. Working implementation, plus the 2024-revised PM2.5
breakpoints, in `smoke-pdx/data/_build.py`.

**Anchor a time window on the newest COMPLETE hour.** Two ways this bites, both
of which silently blanked the whole Smoke PDX map before they were caught:

1. AirNow publishes with a lag, so the current clock hour usually has no file.
2. Worse, the newest file often *exists but is half-written* — 113 PM2.5 rows
   where a complete file has ~1,350. Row-count the file and reject stubs.

Anchor to the newest hour that passes both checks, never to `now`.

**Never let a missing file count as a missing reading.** Hourly archives have
gaps (00Z, 01Z, and 02Z were all absent on 2026-08-10). If a validity rule like
EPA's "2 of the 3 most recent hours" is evaluated over clock hours, a server-side
gap makes every station look dead. Track which hours you actually retrieved and
evaluate over those. This generalizes to any gappy time series, not just AirNow.

**Open-Meteo takes coordinate lists.** Comma-separated `latitude` and `longitude`
fetch a whole grid in one call (~90 points per request is comfortable). It returns
a bare object for one point and an array for many, so handle both.

**FIRMS hotspots need care.** A VIIRS detection means a satellite saw heat in a
~375m cell: ag burns, industrial flares, and hot roofs all appear. Prefer named
perimeters when the reader needs to trust what a mark means.

**NIFC rate-limits hard.** It returned HTTP 429 twice during one source hunt.
Retry with a delay rather than in a tight loop.

## General purpose

| Topic | Source | Tier | Key | Endpoint | Last OK |
|---|---|---|---|---|---|
| Place → bbox | Nominatim | B | no | `https://nominatim.openstreetmap.org/search?q=&format=json&limit=1` | 2026-08-10 |
| Basemap tiles | OpenFreeMap (vector) | — | no | via `addBasemap()` in `@/lib/basemap`; styles `positron` (light) / `dark` | 2026-08-31 |

Nominatim wants a descriptive User-Agent and rate-limits to 1 req/sec.

Do not call a basemap provider directly from an experiment. CARTO's keyless
raster tiles were the house default until August 2026, when CARTO began
watermarking them "API KEY REQUIRED" and announced the raster service was being
retired. Four shipped maps broke at once because each one hardcoded the URL.
Everything basemap-related now goes through `@/lib/basemap`.

---

## Patterns worth knowing

**ArcGIS FeatureServer / MapServer.** Most city and county portals run these.
Any layer becomes queryable GeoJSON:

```
{layer-url}/query?where=1%3D1&outFields=*&f=geojson&resultRecordCount=1000
```

Add `&geometry=<xmin>,<ymin>,<xmax>,<ymax>&geometryType=esriGeometryEnvelope&inSR=4326`
to clip to a bbox. Hit `{layer-url}?f=json` first to read the field list and the
record count before pulling anything.

**Socrata.** The other common portal engine (`data.<city>.gov`). Append
`.geojson` to a dataset id and use `$where` / `$limit`:

```
https://data.example.gov/resource/abcd-1234.geojson?$limit=5000
```

**Check for staleness before you trust a layer.** A portal will happily serve a
layer last updated in 2019 with no warning on the endpoint. Look for a max date
in the records themselves, not the portal's metadata page.

**GBFS is the first stop for any micromobility map.** Portland requires
operators to publish it, and the MobilityData catalog
(`https://raw.githubusercontent.com/MobilityData/gbfs/master/systems.csv`) lists
every city's feeds. But the catalog lists feeds, not vehicles: Bird's Portland
feed answers 200 with an empty array, and Lime's catalogued URL is a 404. Count
`free_bike_status` before promising an operator. BIKETOWN's station
`last_reported` is weeks old on most stations because the "lightweight"
stations have no kiosk; use the feed's `last_updated` for the as-of time.
