# Design Experiments

A Next.js-based sandbox for exploring visual design systems, widgets, and interactive patterns.

> **Heads up:** This is a personal sandbox -- me coding in public. Experiments get added, removed, and rewritten all the time. Feel free to browse, but don't depend on anything here staying put.

This is a design sketchbook, not production software. There's no test suite and that's intentional -- the point is rapid experimentation and learning in public, not shipping stable APIs. Things break, get rewritten, and disappear without notice.

---

## Experiments

### Warm PDX

**November 19, 2026**

![Warm PDX](./public/screenshots/warm-pdx.png)

Where to get warm in Portland, by day or by night, and when extra shelters may open. The City of Portland's six overnight shelters, open every night and all allowing pets, and Multnomah County's warm places by day (17 library branches and the Behavioral Health Resource Center) each get their own color and glyph. The next three nights of the National Weather Service forecast, refreshed hourly, sit beside the county's published thresholds for opening severe weather shelters, and a banner speaks up when a night crosses one, or when a cold night brings rain, with a button to what the county has actually opened. When snow is in the forecast, PBOT's snow and ice routes appear, and the header starts to snow. Near me finds the closest warm place and the closest overnight shelter.

**Tags:** Map - Leaflet - Portland - Winter - Live Data

**[View Live →](https://masons-world.vercel.app/design-experiments/warm-pdx)**

---

### Ride PDX

**October 22, 2026**

![Ride PDX](./public/screenshots/ride-pdx.png)

Find a BIKETOWN bike or scooter and see how fast it gets you somewhere good, one question at a time. The map asks where you are starting (your location, a pin you drag the map under, or an address), then whether you want a bike, a scooter, or whichever is closest, then where to. Every one of BIKETOWN's 308 stations shows the bikes ready to rent on an orange badge, and about 1,500 e-bikes and scooters parked on the street come from the live feed, refreshed every minute. The trip is routed over real streets: the walk to your ride, the ride from it, and the walk the whole way for comparison. Destinations are 1,019 groceries, coffee shops, public libraries, parks, and viewpoints, and each step shows only what it needs, so the map never turns into a wall of pins. Lime and Bird publish no Portland vehicles, so BIKETOWN is the whole picture.

**Tags:** Map - Leaflet - Portland - Bikes - Live Data

**[View Live →](https://masons-world.vercel.app/design-experiments/ride-pdx)**

---

### Green PDX

**September 15, 2026**

![Green PDX](./public/screenshots/green-pdx.png)

Where the green space in Portland is, and what kind it is. 318 parks covering 11,438 acres, 575 natural area parcels, and 68 community gardens holding 2,541 plots, drawn from four City of Portland services with no API key between them, plus six gardens the city does not run. Parks and natural areas overlap on purpose where the city manages both. The city's garden layer turned out to be a roster of its own program rather than a census — a garden on ODOT land run by a neighborhood association is simply absent from it — so gardens run by neighborhood associations and nonprofits were added by hand from each operator's own site, drawn with the same mark, labelled with who runs them, and honest that their locations are approximate. Every popup offers a way in — request a garden plot, look up a park, help restore a natural area, find your neighborhood association. The palette was chosen by running the dataviz validator rather than by eye, which caught that the obvious green-and-orange pairing was unreadable for red-green colorblindness; a later attempt to attribute individual garden plots per site was dropped when neither a spatial nor an attribute join survived checking, and `SOURCES.md` records both failures.

**Tags:** Map - Leaflet - Portland - Parks - Open Data

**[View Live →](https://masons-world.vercel.app/design-experiments/green-pdx)**

---

### Smoke PDX

**August 10, 2026**

![Smoke PDX](./public/screenshots/smoke-pdx.png)

Where the smoke is, where it comes from, and which way the wind is carrying it. 373 EPA AirNow monitors across the Pacific Northwest, their AQI computed the way EPA actually computes it (NowCast over twelve hours, not a raw hourly reading), sit under a 651-cell wind field and every active fire perimeter from Northern California to Montana. Portland reads Good while monitors 200 miles east read Very Unhealthy, and the wind chevrons show you why. Three government sources, no API keys, and a provenance tier on every one.

**Tags:** Map - Leaflet - Portland - Air Quality - Live Data

**[View Live →](https://masons-world.vercel.app/design-experiments/smoke-pdx)**

---

### Cool PDX

**June 29, 2026**

![Cool PDX](./public/screenshots/cool-pdx.png)

A heat-relief map for Portland. On a hot day, find the nearest shade, water, and cool air — and see at a glance which neighborhoods are shaded and which bake. A tree-canopy gradient built from the city's street-tree inventory (253,951 trees) sits under drinking fountains and air-conditioned public refuges, with a "relief near me" button that finds your nearest fountain and cool space. Real Portland open data on a light Leaflet basemap.

**Tags:** Map - Leaflet - Portland - Climate - Interactive

**[View Live →](https://masons-world.vercel.app/design-experiments/cool-pdx)**

---

### Fix It PDX

**June 11, 2026**

![Fix It PDX](./public/screenshots/fixit-pdx.png)

An intuitive refresh of the City of Portland's PDX Reporter. One clean map that does two things: tap a pin to see what's been fixed and how fast, or tap anywhere to report a pothole, dead streetlight, graffiti, or other street issue — no login required. Twelve infrastructure categories, each routed to an inline, phone, or city-form handoff. Built on real Portland open data and a light Leaflet basemap.

**Tags:** Map - Leaflet - Portland - Civic - Interactive

**[View Live →](https://masons-world.vercel.app/design-experiments/fixit-pdx)**

---

### QR Studio

**May 6, 2026**

![QR Studio](./public/screenshots/qr-studio.png)

A card builder for print. Generate styled QR codes across three formats — business card, event flyer, and content card — with dark and light themes, live preview, and PNG or PDF export. Shell favicon embedded in every QR center.

**[View Live →](https://masons-world.vercel.app/design-experiments/qr-studio)**

---

### McLoughlin / 99E

**April 21, 2026**

![McLoughlin / 99E](./public/screenshots/mcloughlin-99e.png)

A scrollytelling case study of the 3-year effort to reduce the speed limit on SE McLoughlin Blvd / OR-99E — from a 2-mile petition to a 4-mile signed reduction. Real Portland and ODOT crash data, four chapters, a synced map that flies between corridor views as you scroll.

**Tags:** Map - Leaflet - Portland - Safety - Scrollytelling

**[View Code →](https://github.com/optimusjames/masons-world/tree/main/app/design-experiments/(experiments)/mcloughlin-99e)**

---

### Yoga Cards

**March 29, 2026**

![Yoga Cards](./public/screenshots/yoga-cards.png)

Flippable yoga pose cards in five layouts — wide, tall, square, minimal, and gallery. Click to flip and reveal Sanskrit names, level badges, benefits, alignment cues, and hold times. CSS 3D transforms, staggered entrance animations, and shareable deep links per card (e.g. `?pose=tree-pose` scrolls to and highlights that card).

**Tags:** Yoga - Cards - 3D Animation - Interactive

**[View Code →](https://github.com/optimusjames/masons-world/tree/main/app/design-experiments/(experiments)/yoga-cards)**

---

### Yoga Guide

**March 13, 2026**

![Yoga Guide](./public/screenshots/yoga-guide.png)

A five-step questionnaire that produces a personalized yoga prescription — poses, breathing techniques, frequency guidance, and Ayurvedic tips — from a static scoring engine. Questions cover intentions (anxiety, poor sleep, back pain, etc.), activity level, preferred practice time, and Ayurvedic constitution (Vata, Pitta, Kapha). Results include an in-app breathing practice and guided flow sequence with auto-advancing pose timer. Deep-dive screens for movement rhythm and Ayurvedic lifestyle guidance. Sage/ocean/dusk themes, Cormorant Garamond display, Space Mono labels.

**Tags:** Wellness - Interactive - Yoga - Dark Theme

**[View Code →](https://github.com/optimusjames/masons-world/tree/main/app/design-experiments/(experiments)/yoga-guide)**

---

### Yoga Flow

**March 11, 2026**

![Yoga Flow](./public/screenshots/yoga-flow.png)

A two-screen yoga flow planner. Pick a duration (Quick / Flow / Long) and level (Gentle / Moderate / Strong) on the setup screen, then hit Begin Flow to reveal a sequenced pose list with hold times and per-side indicators. Total time is computed live from the actual holds. Shares the dark theme and color swatch system from the Yoga Breathing experiment — Cormorant Garamond for pose names, Space Mono for times.

**Tags:** Wellness - Interactive - Yoga - Dark Theme

**[View Code →](https://github.com/optimusjames/masons-world/tree/main/app/design-experiments/(experiments)/yoga-flow)**

---

### Yoga Breathing

**March 6, 2026**

![Yoga Breathing](./public/screenshots/yoga-breathing.png)

Guided pranayama breathing app with an animated ring that expands and contracts with each phase. Five techniques: Box (4-4-4-4), 4-7-8, Foundation (5-5), 2:1 Calm, and Triangle. Three color themes (sage, ocean, dusk), optional session timer, Cormorant Garamond phase labels, Space Mono countdown.

**Tags:** Breathing - Animation - Wellness - Interactive

**[View Code →](https://github.com/optimusjames/masons-world/tree/main/app/design-experiments/(experiments)/yoga-breathing)**

---

### CrossFit Bento

**February 20, 2026**

![CrossFit Bento](./public/screenshots/crossfit-bento.png)

Dark bento grid dashboard for CrossFit training data. Nine widget cards covering goal progress, calorie tracking, weekly training load bar chart, GitHub-style activity heatmap with flame icons on peak days, WOD stats, macro donut chart, exercise log with PR badges, heart rate zones, and sleep stages. DM Sans body with Geist Pixel Square for technical labels. Matte finish palette -- orange, olive, brown accents on near-black.

**Tags:** Bento Grid - Dashboard - Geist Pixel - Dark Theme

**[View Code →](https://github.com/optimusjames/masons-world/tree/main/app/design-experiments/(experiments)/crossfit-bento)**

---

### Sticky Notes

**February 18, 2026**

![Sticky Notes](./public/screenshots/sticky-notes.png)

Interactive sticky note stack component. Post-it notes rendered from markdown files with swipe-to-cycle animation, color variants (warm, cool, neutral), and Permanent Marker handwriting font. Click to expand, click to cycle, Escape to close. Portable design -- consumer passes a notes directory path, so any page can use it with its own content. Currently used by the blog for "note to self" thoughts.

**Tags:** Component - CSS Animation - Markdown Content - Portable

**[View Code →](https://github.com/optimusjames/masons-world/tree/main/app/design-experiments/(experiments)/sticky-notes)**

---

## Development

```bash
pnpm dev      # Start Next.js dev server on port 3000
pnpm build    # Build for production
pnpm start    # Run production build
```

## Blog

The site includes a markdown-powered blog with posts on design, AI agents, and working with code. Posts live in `blog/` as `.md` files with frontmatter.

---

## Recommended

A curated collection of links -- YouTube videos, GitHub repos, and web tools -- with personal commentary and auto-fetched thumbnails. New links are added via the `/link` skill. Each item is a markdown file with frontmatter (url, date, optional title) and a one-line comment.

Thumbnails resolve automatically at build time: YouTube via oEmbed, GitHub via OG images, and web links via manual screenshots taken with agent-browser.


---

## Docs

A look at how the site gets made, at `/docs`. Pages are markdown files in `docs/`, and a ` ```demo ` block in any of them places a live component from `app/(docs)/_components/demos/`.

---

## Structure

```
/
├── app/                          # Next.js App Router
│   ├── page.tsx                  # Homepage
│   ├── layout.tsx                # Root layout with SEO metadata
│   ├── sitemap.ts                # Dynamic sitemap
│   ├── robots.ts                 # Crawler rules
│   ├── design-experiments/
│   │   ├── page.tsx              # Experiments gallery
│   │   └── [experiment]/         # Each experiment is a self-contained route
│   ├── (blog)/blog/              # Blog index and post pages
│   ├── (blog)/recommended/       # Recommended links page
│   ├── (blog)/notes/             # Sticky note markdown files
│   └── (docs)/docs/              # How it's made: docs index and pages
├── lib/
│   ├── experiments/data.ts       # Shared experiments metadata
│   ├── blog/                     # Blog loader and types
│   └── docs/                     # Docs loader and utilities
├── blog/                         # Markdown blog posts
├── docs/                         # Markdown documentation
├── public/
│   └── screenshots/              # Preview images for README
└── CLAUDE.md                     # Development workflow
```

## Adding New Experiments

1. Create `app/design-experiments/[name]/page.tsx` with your React component
2. Add screenshot to `public/screenshots/[name].png`
3. Add experiment to `lib/experiments/data.ts`
4. Update this README with experiment details

---

## Claude Code Skills

This repo includes custom skills for [Claude Code](https://claude.ai/code) that streamline common development workflows. While not all skills are specific to this sandbox project, they're general-purpose utilities I use across different projects.

### Available Skills

**Design Experiment Pipeline:**

**`/sketch`**
Rapid visual prototyping -- paint with code. Two files (page.tsx + styles.css), plain CSS with descriptive class names, no component libraries, no data layer. The napkin drawing before the architecture.

**`/design-experiment`**
Create a new design experiment in the sandbox. Scaffolds the route, page, and styles following project conventions.

**`/design-audit`**
Audit a design experiment's CSS for color and type consistency. Extracts every color and font-size, flags near-duplicates, suggests unifications. Interactive -- select which fixes to apply.

**`/animation-audit`**
Audit a design experiment for entrance animations, stagger timing, and interaction feedback. Proposes spring presets for consistency and wires up click-to-replay.

**`/ts-handoff`**
Light TypeScript cleanup to make components handoff-ready. Catches real bugs and hygiene issues without over-engineering. The final pass before shipping.

**`/promote`**
Make a design experiment importable. Runs the full quality pipeline, extracts components, designs a public API, and creates a barrel export.

**`/map`**
Build a data map from a region and a question. Finds real public sources, stops for a person to choose, then scaffolds the map with its provenance recorded.

**`/ship-experiment`**
Ship a design experiment: screenshots with agent-browser, updates gallery and README, commits and pushes to GitHub.

**Content:**

**`/link`**
Add a link to the Finds page. Pass a URL and a comment -- the skill detects the source type (YouTube, GitHub, web), creates a markdown file, handles screenshots for web links, and runs a production build to trigger thumbnail downloads.

**`/blog-post`**
Draft a blog post from conversation context. Creates markdown with a placeholder image, immediately visible on the homepage and blog index.

**`/note`**
Quick-fire a sticky note from the command line. Everything after `/note` becomes a new markdown file with auto-derived filename and rotating color.

**Utilities:**

**`/sanity-check`**
Quick React/TypeScript/Next.js code review from a senior engineer perspective. Catches common issues and suggests practical improvements.

**`/supabase`**
Supabase CLI wrapper for database operations: schema migrations, TypeScript type generation, edge function deployment, and postgres best practices.

**`/bitmap-to-vector`**
Convert raster images (PNG, JPG, etc.) to clean, icon-ready SVG vectors using potrace. Auto-detects threshold and polarity, strips bounding rectangles, outputs `fill="currentColor"` SVGs ready for inline use or CSS masks.

### Using Skills

Skills are invoked with a slash command in Claude Code:

```bash
/sketch A breathing app with animated circles  # Rapid visual prototype
/design-experiment Interactive color palette    # Scaffold new experiment
/design-audit crossfit-bento                    # Audit colors and type
/animation-audit crossfit-bento                 # Add entrance animations
/ts-handoff crossfit-bento                      # TypeScript cleanup
/promote sticky-notes                           # Extract reusable component
/ship-experiment                                # Ship the current experiment
/link https://example.com Great tool        # Add recommended link
/blog-post "Design as Dialogue"                 # Draft a blog post
/note Remember to update the docs               # Quick sticky note
/sanity-check                                   # Review current code
/supabase migrate "add users table"             # Database migration
/bitmap-to-vector logo.png                      # Vectorize an image
```

### Skill Location

Skills are stored in `.claude/skills/` and are committed to this repo. They work in any project when this directory structure is present, or can be copied to other repos individually.
