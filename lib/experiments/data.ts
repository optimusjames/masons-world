import type { Experiment } from '@/app/types/experiments'

export const experiments: Experiment[] = [
  {
    slug: 'warm-pdx',
    date: 'November 19, 2026',
    title: 'Warm PDX',
    description:
      "Where to get warm in Portland, by day or by night, and when extra shelters may open. The City of Portland's six overnight shelters, open every night and all allowing pets, and Multnomah County's warm places by day (17 library branches and the Behavioral Health Resource Center) each get their own color and glyph. The next three nights of the National Weather Service forecast, refreshed hourly, sit beside the county's published thresholds for opening severe weather shelters, and a banner speaks up when a night crosses one, or when a cold night brings rain, with a button to what the county has actually opened. When snow is in the forecast, PBOT's snow and ice routes appear, and the header starts to snow. Near me finds the closest warm place and the closest overnight shelter.",
    blurb:
      'Warm places by day and by night, the next three nights against the shelter thresholds, and the plow routes when it snows.',
    screenshot: '/screenshots/warm-pdx.png',
    scope: '24 warm places · 6 overnight shelters · hourly forecast',
    tags: ['Map', 'Leaflet', 'Portland', 'Winter', 'Live Data'],
    theme: 'light',
    category: 'Civic & Data',
  },
  {
    slug: 'ride-pdx',
    date: 'October 22, 2026',
    title: 'Ride PDX',
    description:
      "Find a BIKETOWN bike or scooter and see how fast it gets you somewhere good, one question at a time. The map asks where you are starting (your location, a pin you drag the map under, or an address), then whether you want a bike, a scooter, or whichever is closest, then where to. Every one of BIKETOWN's 308 stations shows the bikes ready to rent on an orange badge, and about 1,500 e-bikes and scooters parked on the street come from the live feed, refreshed every minute. The trip is routed over real streets: the walk to your ride, the ride from it, and the walk the whole way for comparison. Destinations are 1,019 groceries, coffee shops, public libraries, parks, and viewpoints, and each step shows only what it needs, so the map never turns into a wall of pins. Lime and Bird publish no Portland vehicles, so BIKETOWN is the whole picture.",
    blurb:
      'Pick a start, pick a bike or scooter, pick a place: a step-by-step BIKETOWN trip planner on live data.',
    scope: '308 live stations · ~1,500 free vehicles · 1,019 places',
    screenshot: '/screenshots/ride-pdx.png',
    tags: ['Map', 'Leaflet', 'Portland', 'Bikes', 'Live Data'],
    theme: 'light',
    category: 'Civic & Data',
  },
  {
    slug: 'green-pdx',
    date: 'September 15, 2026',
    title: 'Green PDX',
    description:
      "Where the green space in Portland is, and what kind it is. 318 parks covering 11,438 acres, 575 natural area parcels, and 68 community gardens holding 2,541 plots, from four City of Portland services with no API key between them. The city's layer turned out to be a roster of its own program rather than a census, so six gardens run by neighborhood associations and nonprofits were added by hand from each operator's own site, marked as approximate and linking to whoever actually runs them. The natural area layer is a parcel inventory rather than a directory, so the 29 parcels the city has no name for say exactly that. The palette was chosen by running the dataviz validator: the instinctive green-and-orange pairing failed colorblind separation, and what shipped clears it.",
    blurb:
      'Every park, natural area, and community garden in Portland, from four city open-data services.',
    scope: '318 parks · 11,438 acres · 2,541 garden plots',
    screenshot: '/screenshots/green-pdx.png',
    tags: ['Map', 'Leaflet', 'Portland', 'Parks', 'Open Data'],
    theme: 'light',
    category: 'Civic & Data',
  },
  {
    slug: 'smoke-pdx',
    date: 'August 10, 2026',
    title: 'Smoke PDX',
    description: 'Where the smoke is, where it comes from, and which way the wind is carrying it. 373 EPA AirNow monitors across the Pacific Northwest, their AQI computed the way EPA actually computes it (NowCast over twelve hours, not a raw hourly reading), sit under a 651-cell wind field and every active fire perimeter from Northern California to Montana. Portland reads Good while monitors 200 miles east read Very Unhealthy, and the drifting wind particles show you why. Three government sources, no API keys, and a provenance tier on every one.',
    blurb:
      'Where the smoke is, where it comes from, and which way the wind is carrying it, across the whole Pacific Northwest smoke shed.',
    scope: '373 EPA monitors · live wind field · 3 government sources',
    screenshot: '/screenshots/smoke-pdx.png',
    tags: ['Map', 'Leaflet', 'Portland', 'Air Quality', 'Live Data'],
    theme: 'light',
    category: 'Civic & Data',
  },
  {
    slug: 'cool-pdx',
    date: 'June 29, 2026',
    title: 'Cool PDX',
    description: 'A heat-relief map for Portland. On a hot day, find the nearest shade, water, and cool air — and see at a glance which neighborhoods are shaded and which bake. A tree-canopy gradient built from the city\'s street-tree inventory (253,951 trees) sits under drinking fountains and air-conditioned public refuges, with a "relief near me" button that finds your nearest fountain and cool space. Real Portland open data on a light Leaflet basemap.',
    blurb:
      "On a hot day, find the nearest shade, water, and air-conditioned refuge, all drawn from Portland's public open data.",
    scope: 'Built from 253,951 city street trees',
    screenshot: '/screenshots/cool-pdx.png',
    tags: ['Map', 'Leaflet', 'Portland', 'Climate', 'Interactive'],
    theme: 'light',
    category: 'Civic & Data',
  },
  {
    slug: 'fixit-pdx',
    date: 'June 11, 2026',
    title: 'Fix It PDX',
    description: 'An intuitive refresh of the City of Portland\'s PDX Reporter. One clean map that does two things: tap a pin to see what\'s been fixed and how fast, or tap anywhere to report a pothole, dead streetlight, graffiti, or other street issue — no login required. Twelve infrastructure categories, each routed to an inline, phone, or city-form handoff. Built on real Portland open data and a light Leaflet basemap.',
    blurb:
      "A friction-free reimagining of Portland's issue reporter: one map to flag a pothole, streetlight, or graffiti, and see what's already fixed.",
    scope: 'No login · 12 issue types · report in two taps',
    screenshot: '/screenshots/fixit-pdx.png',
    tags: ['Map', 'Leaflet', 'Portland', 'Civic', 'Interactive'],
    theme: 'light',
    category: 'Civic & Data',
  },
  {
    slug: 'qr-studio',
    date: 'May 6, 2026',
    title: 'QR Studio',
    description: 'A card builder for print. Generate styled QR codes across three formats — business card, event flyer, and content card — with dark and light themes, live preview, and PNG or PDF export. Shell favicon embedded in every QR center.',
    screenshot: '/screenshots/qr-studio.png',
    tags: ['QR Code', 'Print', 'Generator', 'Interactive', 'Dark Theme'],
    category: 'Tools & Craft',
  },
  {
    slug: 'mcloughlin-99e',
    date: 'April 21, 2026',
    title: 'McLoughlin / 99E',
    description: 'A scrollytelling case study of the 3-year effort to reduce the speed limit on SE McLoughlin Blvd / OR-99E — from a 2-mile petition to a 4-mile signed reduction. Real Portland and ODOT crash data, four chapters, a synced map that flies between corridor views as you scroll.',
    blurb:
      'A scrollytelling case study of a real 3-year campaign to slow a corridor still engineered like a 1930s superhighway.',
    scope: '3 yrs with ODOT & PBOT · 2 → 4 mile speed reduction',
    screenshot: '/screenshots/mcloughlin-99e.png',
    tags: ['Map', 'Leaflet', 'Portland', 'Safety', 'Scrollytelling'],
    category: 'Civic & Data',
  },
  {
    slug: 'yoga-cards',
    date: 'March 29, 2026',
    title: 'Yoga Cards',
    description: 'Flippable yoga pose cards in five layouts — wide, tall, square, minimal, and gallery. Click to flip and reveal Sanskrit names, level badges, benefits, alignment cues, and hold times. CSS 3D transforms, staggered entrance animations, and shareable deep links per card.',
    screenshot: '/screenshots/yoga-cards.png',
    tags: ['Yoga', 'Cards', '3D Animation', 'Interactive'],
    category: 'Wellness & Movement',
  },
  {
    slug: 'yoga-guide',
    date: 'March 13, 2026',
    title: 'Yoga Guide',
    description: 'A five-step questionnaire that produces a personalized yoga prescription — poses, breathing techniques, frequency guidance, and Ayurvedic tips — from a static scoring engine.',
    screenshot: '/screenshots/yoga-guide.png',
    tags: ['Wellness', 'Interactive', 'Yoga', 'Dark Theme'],
    category: 'Wellness & Movement',
  },
  {
    slug: 'yoga-flow',
    date: 'March 11, 2026',
    title: 'Yoga Flow',
    description: 'A two-screen yoga flow planner. Pick a duration (Quick / Flow / Long) and level (Gentle / Moderate / Strong) on the setup screen, then hit Begin Flow to reveal a sequenced pose list with hold times and per-side indicators. Total time is computed live from the actual holds. Shares the dark theme and color swatch system from the Yoga Breathing experiment — Cormorant Garamond for pose names, Space Mono for times.',
    screenshot: '/screenshots/yoga-flow.png',
    tags: ['Wellness', 'Interactive', 'Yoga', 'Dark Theme'],
    category: 'Wellness & Movement',
  },
  {
    slug: 'yoga-breathing',
    date: 'March 6, 2026',
    title: 'Yoga Breathing',
    description: 'Guided pranayama breathing app with an animated ring that expands and contracts with each phase. Five techniques: Box (4-4-4-4), 4-7-8, Foundation (5-5), 2:1 Calm, and Triangle. Three color themes (sage, ocean, dusk), optional session timer, Cormorant Garamond phase labels, Space Mono countdown.',
    screenshot: '/screenshots/yoga-breathing.png',
    tags: ['Breathing', 'Animation', 'Wellness', 'Interactive'],
    category: 'Wellness & Movement',
  },
  {
    slug: 'crossfit-bento',
    date: 'February 20, 2026',
    title: 'CrossFit Bento',
    description: 'Dark bento grid dashboard for CrossFit training data. Nine widget cards covering goal progress, calorie tracking, weekly training load bar chart, GitHub-style activity heatmap with flame icons on peak days, WOD stats, macro donut chart, exercise log with PR badges, heart rate zones, and sleep stages. DM Sans body with Geist Pixel Square for technical labels. Matte finish palette -- orange, olive, brown accents on near-black.',
    screenshot: '/screenshots/crossfit-bento.png',
    tags: ['Bento Grid', 'Dashboard', 'Geist Pixel', 'Dark Theme'],
    category: 'Wellness & Movement',
  },
  {
    slug: 'sticky-notes',
    date: 'February 18, 2026',
    title: 'Sticky Notes',
    description: 'Interactive sticky note stack component. Post-it notes rendered from markdown files with swipe-to-cycle animation, color variants (warm, cool, neutral), and Permanent Marker handwriting font. Click to expand, click to cycle, Escape to close. Portable design -- consumer passes a notes directory path, so any page can use it with its own content.',
    screenshot: '/screenshots/sticky-notes.png',
    tags: ['Component', 'CSS Animation', 'Markdown Content', 'Portable'],
    theme: 'light',
    category: 'Tools & Craft',
  },
]

// "Civic & Data" -> "civic-data", so other pages can link straight to a group
export function categoryId(category: string): string {
  return category.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '')
}
