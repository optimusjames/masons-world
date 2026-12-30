---
description: Major changes and milestones as the project evolves
---

# Development Progress

This file tracks major changes and milestones in the project.

---

## December 2026

**Docs get a front door, and a way in from the home page**
`/docs` used to redirect into this log, and on phones the menu hid behind an
unlabeled button. It now opens on a visual index, and one nav works as a sidebar
on wide screens and a tab bar on phones. A corner of the home page peels back to
lead there. The guide gained a Maps page and lost its stale references. Its
examples are live: real Green PDX layers, the real sticky notes, and a skill list
read from `.claude/skills/`, so those parts cannot drift from the site.

**Next.js 16.5, and a committed lockfile**
Google Fonts sometimes returns font URLs that Next.js 16.1 could not parse, which
failed builds at random. 16.5 fixes that along with a long list of security
advisories. `pnpm-lock.yaml` had been ignored since February, so a deploy could
install different versions than the ones tested here. It is tracked again. MapLibre,
which draws the base maps, also moved to 5.24.2 for a critical security fix.

**Writing goes back to being the Blog**
The nav, footer, home page, and blog index all say Blog, which is closer to what
it is.

---

## November 2026

**Warm PDX: where to get warm, and when extra shelters may open**
The fourth map from the `/map` skill, and the winter twin of Cool PDX. The
City's six overnight shelters and the county's warm places by day each get
their own color and glyph, validated as a set with the plow blue. The next three nights of the NWS
forecast, refreshed hourly, sit beside the county's published thresholds for
opening severe weather shelters, and a banner with a "See what is open tonight"
button appears when a night crosses one. PBOT's snow routes appear only when
snow is in the forecast, and so does a light snowfall over the header; on
ordinary days a small cup with rising steam sits there instead. A `?preview=`
switch shows the shelter, outreach, and snow states on demand, labelled as a
simulated forecast.

It started as "Winter PDX" on a dark basemap, with holiday lights and PBOT's
snow level rasters. Looking at it showed three audiences on one map (people who
need a bed, families out for lights, drivers in a snowstorm), so it split: the
lights become their own map, the snow line was cut as hard to read for how
rarely it matters, the snow routes became conditional, and the ground went
light for readability. The 600-bed headline went too, since it was the City's
overnight capacity rather than tonight's vacancy or the county's 2,000-plus
year-round beds.

Two things worth remembering. The county's warm spaces layer is public and
also carries staff names and personal cell numbers, so the build requests an
explicit field list and those never reach the repo. And the county's overnight
rows were a February snapshot that the City's own shelter map already
contradicted, so overnight shelters come from the City.

**Blog post, *Keep Moving*, and story-post guidance for the blog skill**
New post on the McLoughlin / 99E speed reduction, told as a story about curiosity and momentum: one question to Vision Zero, a polite loop between city and state, a year that took a year and a half, and signs (and Waze) reading 40 by January 2026. The thesis is that the full route is rarely visible from the start, but the next question usually is. Image is the burned-out car from *Planes, Trains and Automobiles*. Several passes moved it from a process report to a story; those lessons went into `.claude/skills/blog-post/SKILL.md` as a "Story posts" section (no invented facts, no assigned confessions, compress procedure to moments, credit people by role, open on the idea) plus notes on late title renames and cropping pasted screenshots.

---

## October 2026

**Ride PDX: the nearest BIKETOWN ride, and how long it takes**
The third map from the `/map` skill, and the first built around a trip rather
than a reading. BIKETOWN's live GBFS feed draws 308 stations as orange badges
with the bike count printed on them, plus about 1,500 free-floating e-bikes and
scooters. Lime and Bird were checked and publish nothing for Portland. 1,019
places (PP&R parks and OpenStreetMap groceries, coffee, libraries, viewpoints)
appear as icon pins in one Lucide family. The page is a three-step flow in
the spirit of Fix It PDX: where are you starting, bike or scooter or either,
then where to, with each step deciding what the map shows instead of a row of
filters. The trip is routed on the public OSRM server, walk then ride, with a
straight-line fallback marked by a tilde.

**Maps share one header, and Smoke PDX says where Portland's air comes from**
The map pages stacked three rows of small caps before the title and said the
title twice, while the one sentence that explains the map sat quietest of all.
Smoke, Green, Cool, and McLoughlin now open with a shared `MapHero` component
(place, title, and a larger dek written as a promise rather than a question),
and the experiment frame drops its tag row on any page that has one. The map
skill's templates use it too, with a new `dek` field in `map.config.ts` and
copy rules in `SKILL.md`.

Smoke PDX's "strongest wind" highlight kept landing on open water near Seattle.
It is now "Where Portland's air comes from": the metro wind bearing traced
upwind from the city, naming the nearest fire that way, or the nearest
reporting station when no fire is upwind.

## September 2026

**Green PDX: every park, natural area, and community garden**
The second map from the `/map` skill, and the first one where the interesting
work was deciding what *not* to draw. Four keyless City of Portland services:
318 parks over 11,438 acres, 575 natural area parcels, 68 community gardens
holding 2,541 plots, 125 neighborhood boundaries.

**The garden layer is a roster, not a census.** That only surfaced because James
looked for his own garden and could not find it: Brooklyn Community Garden, at
SE Franklin and McLoughlin, sits on ODOT land and is run by the Brooklyn Action
Corps, so Portland Parks has no record of it. Six such gardens were added by
hand, each one included only because its own operator says on its own site that
it exists — a third-party list is a lead, not a source. Five more candidates
failed that bar and are kept with their reasons in `extra-gardens.json`, three
of them from a Wikipedia list the city's own page contradicts. They draw with
the same violet mark, because the distinction a reader cares about is "community
garden", not which agency runs it; the popup carries the distinction that
matters to honesty, naming the operator, linking to them rather than the city's
plot-request page, and saying the location is approximate.

Two things were cut on honesty grounds, and both are worth remembering.

The city publishes 3,026 individual garden plot polygons with 166 marked
ADA-accessible, which would have been the best thing on the map. Neither join
survived. Spatially, only 98 of 3,026 plots fall inside any garden boundary —
not a generalization artifact, not paging, not projection; the plot polygons
simply sit beside their gardens. By attribute, `ActiveNet_ID` looks like a
garden key and isn't: prefixes land 4m to 638m from the nearest garden, three
gardens are claimed by multiple prefixes including junk keys, and the counts
contradict the city's own `Plotspergarden` in both directions. So the map
reports the citywide total and says plainly that it cannot attribute it.

And 29 of the 575 natural area parcels carry no name in the inventory. They are
drawn and labelled "Unnamed natural area". That count started life as 25,
because the build treated a whitespace-only name as a name; the city's own
query disagrees, and a number the publisher's portal contradicts is not worth
printing.

The palette was chosen by running the dataviz validator, twice, and it
overruled taste both times. Dark green natural areas with warm orange gardens
measures ΔE 3.2 under protanopia — the classic red-green confusion, invisible
on screen to anyone who can see it fine. Later, changing only the natural green
to a drier olive failed the normal-vision floor at ΔE 11.0 against the existing
aqua. Moving both ends apart passed with the widest margins of anything tried.
The rule that fell out: these colors are a set, and a slot cannot be re-picked
alone.

Everything else follows from the map skill's existing rules — overlapping fills
under the 0.55 ceiling, labels on their own pane beneath value-carrying
markers, a fullscreen toggle, attribution for every source. New here: popups
that offer a way to act (request a plot, volunteer, find your neighborhood
association), each pointing at a city page verified to resolve rather than a
constructed URL.

**Smoke PDX: the wind moves**
The wind layer drew static chevrons, which state a direction without showing
one. Wind is the one layer on that map where motion is the data: it is the
reason Portland can read Good while monitors two hundred miles east read Very
Unhealthy. It now draws as drifting particles with fading trails, on a canvas in
its own Leaflet pane above the fire perimeters and below the monitor blooms.

The trails come from fading the canvas toward transparent each frame rather than
clearing it, which is the trick that produces the comet-tail look. Fading toward
a color instead would have laid a fog over the basemap.

Two structural pieces made it affordable. The samples are filled onto a 0.08°
grid once per data load and interpolated on lookup, because a particle asks
"what is the wind here" a few hundred times per frame and scanning 651 cells for
each answer is not a thing that runs. Segments are then collected into five
opacity tiers and stroked once per tier, so a frame costs a handful of canvas
calls instead of one per particle. Pan and zoom hide the canvas and reseed on
landing, which trades a still frame during the gesture for a correct field the
instant it ends.

Particles cannot be clicked, so the map now answers a tap anywhere in the field
with the same speed-and-direction chip the chevrons carried on hover. Without
that the layer would have traded a number for an animation. The chevrons stay in
the codebase as the `prefers-reduced-motion` fallback, and the legend swatch and
copy follow whichever one is actually drawn.

Closes issue #4. The particle layer is written to generalize: any vector field,
such as currents or traffic flow, would reuse it unchanged, which is the case
for folding it into the `/map` skill as an optional layer type.

---

## August 2026

**All four maps move off CARTO onto vector tiles**
CARTO ended their keyless raster basemaps and began stamping "API KEY REQUIRED"
across every tile. Cool PDX, Fix It PDX, Smoke PDX, and McLaughlin 99E all broke
at once. McLaughlin looked fine only because the watermark landed charcoal on a
near-black basemap; it was there too.

The tiles were never the problem. A basemap tile is a pre-rendered image of a
square of the world, and CARTO redraws them a few times a year, so nothing about
these maps needed to be fresh. What changed was who pays to serve them. A free
CARTO key would have restored the old look in five minutes, but CARTO is retiring
the raster service the key unlocks, which makes it a fix with an expiry date.

So the maps now draw on OpenFreeMap vector tiles: no key, no account, no rate
limit, and self-hostable if the public instance disappears. Its `positron` style
is a deliberate clone of the CARTO look these maps were designed against, so the
change is close to visually neutral. Vector also means labels stay sharp at any
pixel density, and switching light to dark restyles the map in place instead of
refetching every tile.

The real fix is `lib/basemap`. The provider used to be hardcoded in four separate
files, which is why one external change became four problems. It is one module
now, holding provider URLs, the required attribution, and a theme resolver, and
nothing else: if it ever needs to branch on a specific experiment, the
abstraction is wrong. The `/map` skill was updated to match, so new maps are born
on the shared module rather than inheriting a dead tile URL.

Two things worth knowing for later. maplibre-gl is pinned to ^5 even though the
Leaflet bridge claims to support ^6, because the bridge reaches into MapLibre
transform internals that moved in 6.x and fails silently: style and sprites load,
a correctly sized canvas appears, and no tile is ever requested. And the basemap
degrades to a blank ground rather than throwing when WebGL is unavailable, so the
data layers still draw.

**Smoke PDX: two numbers, a way to find your own air, and the end of "smoke shed"**
The headline carried one reading, the Portland metro high, on a map that covers
five states. That was a defensible scope and a confusing page, since the most
alarming number on the map was never the number at the top of it. There are two
now, stacked: Portland metro first because it is the subject, the Pacific
Northwest under it because it is what is coming. Both exclude stale readings and
both derive their own count from the same list they pick from, so the label and
the number cannot disagree. Each row flies the map to the station behind it.

The superlative sits in the scope label rather than in the small print under the
number, because "Pacific Northwest / 162 / Unhealthy" reads as a claim about the
whole region when it is a claim about one station in Wenatchee.

Stacked and near-identical, the two read as equals, which is the wrong
relationship. They are opposites now: Portland is a light panel washed in its own
air quality color, the region is the same information inverted onto dark. The eye
sorts them before it reads a word, and two AQI colors sitting against each other
is the actual story on a smoky day. Band colors are tuned for a light basemap and
several of them fall apart on dark, so the inverted panel lifts each toward white,
keeping the hue that carries the meaning and getting the contrast back.

"My air" asks the browser for a location, finds the nearest monitor that
is actually reporting, and frames your spot and that station together rather than
centering the station and pushing you off the screen. The card leads with the
distance, because a reading from thirty miles away is useful and a reading from
thirty miles away presented as yours is not. Out of area is treated as an answer
rather than an error. "Highlights" opens four derived places worth looking at, each
naming its own number, including the zoomed-out view where the fires sit inside
the field of readings pooled around them. "Strongest wind" only considers cells
within 45 miles of a reporting station: the fastest cell in the grid is almost
always out over the Pacific, which is true, unsurprising, and lands the reader on
blank ocean with nothing around it to look at.

Also retired the word "smoke shed" from everything a reader sees. It is real
vocabulary, coined off "airshed" the way airshed was coined off watershed, and it
is still jargon that makes someone decode a metaphor to understand a map.

**Smoke PDX: the refresh button tells the truth, and the map stops fighting you**
Four fixes that all came from the same habit of letting one thing stand in for
another. The Refresh button was declared `revalidate = 900`, so a press could
only ever hand back a response Next had already frozen, timestamp and all. It is
`force-dynamic` now, and the button asks for `?force=1`, which skips the upstream
cache for the AirNow monitors alone, since Open-Meteo counts coordinates against
a quota and NIFC has handed us 429s. A sixty second floor on the server keeps a
held-down button from turning into a load test. The footer stopped asking one
line to carry two clocks: "Readings from 8:00 PM" moves only when AirNow
publishes, and "checked just now" moves on every press. What the client compares
across a refresh is the hour the readings are for, not when the payload was
assembled, because the second one changes on every request and would call every
press new.

The camera was clamped to the exact box we fetched data for, which meant a
monitor near the north edge could never be centered and its card opened clipped
by the top of the frame. The camera has its own padded box now, and every popup
reserves the strips where the legend, the fullscreen control, and the credit
live. The headline sentence averaged wind across all 651 cells in the smoke shed
and printed a Pacific Northwest average directly under a Portland-only AQI, so it
is scoped to the metro cells. The stat is clickable and flies the map to the
station behind the number, building the card itself rather than reaching for a
marker that may not survive the zoom.

**Home page: the featured maps derive themselves, and the newest one leads**
The home page hardcoded three map slugs with blurbs written inline, so Smoke
PDX shipped and simply never appeared. The featured set is now derived from
`lib/experiments/data.ts`: filter to Civic & Data, sort by date, take four, lead
with the newest. Scoped to that one category on purpose, since the section
heading makes a claim about Portland's open data and a new yoga experiment must
never land there just for being recent. Blurb and scope moved onto the
experiment records themselves as optional fields, with a first-sentence fallback
so a map that forgets them still renders. Ship the next civic map and it leads
this section with no edit here.

Presentation follows the same logic: a lead card with a large screenshot, a
pulsing LATEST marker, and its own call to action, over a row of three. A flat
row of four would have made the strongest piece in the set look interchangeable.
Two CSS traps worth remembering, both found by measuring rather than looking.
Entrance animations use `animation-fill-mode: backwards`, because a forward fill
keeps applying the final keyframe's `transform: none` at animation priority and
silently kills the hover lift. And `backwards` must not be paired with a base
`opacity: 0`, or the base declaration reasserts itself the instant the animation
ends and blanks the card, which is exactly what happened on the first attempt.

**Smoke PDX: all three layers go live, and the map stops opening on stale data**
Two problems that read as one. Fire perimeters were never refetched, so
containment froze at whatever the build captured: Grasshopper showed 23%
contained for a week while the real fire reached 47%, and Big Grass showed
553,972 acres at 35% against a live 579,135 at 71%. Separately, the page opened
on the committed snapshot and only reached current data after a click, so the
first thing a visitor saw was the oldest thing we had. The fix moves all the
fetching into `data/live.ts`, shared by the page and the refresh route, and
makes the page ISR so it server-renders current readings once per window instead
of firing a fetch per visitor. Perimeters refresh hourly rather than every 15
minutes, since the geometry moves on the order of days and NIFC returned 429
twice during the original source hunt. The provenance footer now separates two
things it had been conflating: what the publisher's cadence is, and how often we
actually poll it. One Refresh button still covers everything, because splitting
it per layer would have advertised freshness the data did not have.

The button itself needed no new fetching, only honesty. Because the server
caches for 15 minutes, a press often correctly returns the same payload, and
saying nothing made a working button look broken. It now reports what it found:
plain data age by default ("Updated 12 minutes ago"), and "Already current,
checked just now" when the press confirmed nothing had changed. Also took the
plate off the Leaflet credit, which now sits on the map on a text halo rather
than a white box, and drops the data-source names on phones since the provenance
footer repeats them immediately below, fullscreen included, since a phone has no
room for the long form and exiting lands you on the footer anyway.

Fullscreen was also never actually fullscreen on a phone. `.mapWrapperFullscreen`
set `height: 100dvh`, but the responsive `.mapWrapper { height: 58dvh }` came
later in the file at equal specificity, and media queries contribute none, so the
takeover was pinned to 58% of the screen (measured 390x490 in an 844-tall
viewport). The rule is now compound, `.mapWrapper.mapWrapperFullscreen`, so it
outranks any plain `.mapWrapper` rule regardless of source order. Verified
filling the viewport at six widths from 390 to 1920.

**The `/map` skill, and Smoke PDX as its first output**
Three Portland map experiments in (McLoughlin / 99E, Fix It PDX, Cool PDX) it was clear the map chrome was a solved pattern being rebuilt by hand each time, while the genuinely hard part — finding and proving a real data source — was being redone from scratch. `/map` splits those apart. Templates in `.claude/skills/map/templates/` carry the Leaflet scaffold, a shared `map-tokens.css` so every map reads as one family, and the non-negotiables learned the hard way (dynamic import, `preferCanvas`, `ResizeObserver` calling `invalidateSize`, escaped popup HTML). The skill's actual substance is a six-step flow whose third step is a hard stop: hunt sources across city, county, state, and federal, hit every candidate endpoint for real, then present a ranked list with a **provenance tier** (A primary agency, B aggregator, C community, D unverified) and let the user pick. A layer may only be drawn as real if it was fetched and counted; anything else is dropped or labeled in the interface, not just in a doc. Claude cannot create API keys (signup means email verification and accepting terms), so the skill ranks keyless sources first, hands over signup URL and env var name when a keyed source is clearly better, and keeps building with a fallback rather than blocking. Confirmed endpoints accumulate in `references/known-sources.md`, which is the part that compounds.

First run produced **Smoke PDX**, a live wildfire-smoke map. Three keyless sources: EPA AirNow hourly files (22 PM2.5 monitors run by Oregon DEQ and Washington Ecology), Open-Meteo wind on a two-density grid, and NIFC current fire perimeters (67 across Oregon and SW Washington at snapshot). The detail worth keeping: AirNow's published AQI is **NowCast**, a decay-weighted average over 12 hours, not a raw hourly reading — so the build script pulls 12 hourly files and computes it properly, honoring EPA's own validity rule (2 of the 3 most recent hours must be present) and the PM2.5 breakpoints as revised in the 2024 NAAQS update. Monitors failing that rule render as hollow grey dots reading "No current reading" rather than disappearing. NASA FIRMS satellite hotspots were fetched, verified at 3,297 detections in Oregon, and then **deliberately dropped**: a VIIRS detection means a satellite saw heat in a 375m cell, which includes ag burns and hot roofs, so 3,297 ambiguous dots would invite a wrong conclusion where 67 named perimeters do not. The map opens on the metro but data covers the whole regional smoke shed, so zooming out reveals the causal picture. Two incidental fixes: `.env*.local` was not in `.gitignore`, and skill templates needed `.tpl` extensions because `tsconfig.json` includes `**/*.tsx` with no exclude for `.claude/`.

**Salt to Taste, and blog skill refinements**
New post on fast tools and slow systems: when tools can automate nearly anything, all slowness starts to look like a defect, and most of the skill is telling which slowness is waste and which one is the actual work. Six revision passes, and the edits fed back into `.claude/skills/blog-post/SKILL.md`. Added a ceiling on consecutive sentence fragments, a first-read legibility test for metaphors, a rule to thread a title's metaphor through the whole piece rather than bookending it, a distinction between confident and overclaiming, word-count discipline (additions get paid for with cuts, verified before reporting), the reader-accusation variant of the preachy trap, a vocabulary check against how James actually speaks, and a prompt to reach for one deep cut tied to the image. Also fixed two small bugs in the skill: two steps were numbered 7 with no step 6, and the build command said `npm` where the project uses pnpm.

**Blog images: webp attempted, reverted, constraint documented**
Converted all eight blog post images from PNG to webp to cut page weight (8.9MB down to 279KB), which silently broke every link preview. The OG card at `app/(blog)/blog/[slug]/opengraph-image.tsx` embeds the post image and renders it through Satori, and Satori cannot decode webp: the route threw `TypeError: u2 is not iterable`, returned nothing, and shared links fell back to the site favicon. The build passed and the pages rendered fine, so nothing surfaced the problem until links were tested from a phone. Reverted to the original PNGs out of git. The `detectMime` helper in that file lists webp, which reads like support but only labels the mime type; Satori still can't read the pixels. Recorded the constraint in the blog-post skill: PNG or JPEG only, never webp, and verify by fetching the `opengraph-image` URL and confirming a 200 with the photo visible rather than by reading the code. Related context for anyone revisiting this: blog images render through a plain `<img>` tag rather than `next/image`, removed deliberately in `cfaee5b` because its optimizer cache kept serving stale crops after an image was edited. Large image files are a known, accepted tradeoff of that choice.

---

## July 2026

**Fix: McLoughlin / 99E scrollytelling frozen until reload**
The active-chapter tracker (`useActiveChapter`) cancelled its pending animation frame on cleanup but never reset the ref handle to null, so `schedule()` stayed permanently jammed (it early-returns while a frame looks "pending"). After a client-side navigation into the page the map never advanced with scroll until a hard reload. Reset the handle in cleanup.

**Home identity flip card, sharpened pitch, grouped gallery**
Turned the static identity block into a flippable card (`app/components/IdentityCard.tsx`), reusing the CSS 3D recipe from the Yoga Cards experiment: the front carries the pitch, an "About" flip reveals a short bio. Both faces render real DOM text (crawlable) and the offscreen face is `inert` so it drops out of the tab order; `prefers-reduced-motion` swaps the spin for an instant flip. Sharpened the front tagline to add direction ("...and I'm moving toward the operations side of how a city runs"). Removed the "an experiment" tag from the home Writing section so the blog reads as genuine thinking, not an undersell. Gave the experiments gallery a real hierarchy: added a `category` field to the experiment type and grouped the gallery into Civic & Data (lead), Wellness & Movement, and Tools & Craft, each with a section header and blurb.

**Home page — "living resume" redesign**
Reworked the landing page from a playful personal site into a professional, employer-facing home while keeping its character. Fixed the randomized greeting to a single "Oh, hello there." flourish, added a contained identity card (monogram, name, role, tagline, links), and promoted the three Portland civic-map projects (McLoughlin / 99E, Fix It PDX, Cool PDX) to a Featured Work section with per-project impact/scope lines. Second pass went further: off pure black onto a layered "ink" surface system with elevated cards and hairline borders, consolidated the type to Space Grotesk + Space Mono (retiring Michroma and Lora on the home page), wired the previously-unused NetworkCanvas as a subtle constellation backdrop, and introduced a commanding eyebrow-plus-display-heading hierarchy ("Civic maps, built on Portland's open data."). Writing and Recommendations demoted to clearly secondary planes; the Writing section now carries a subtle "written with Claude" tag acknowledging the blog as an AI-assisted writing experiment.

---

## June 2026

**Cool PDX**  
New design experiment — a heat-relief map for Portland, and the third in the Portland Leaflet series. One light map answering a single question: on a hot day, where's the nearest shade, water, and cool air? A tree-canopy shade gradient — built by paging the city's full street-tree inventory (253,951 trees) into a 1,350-cell density grid — sits beneath drinking fountains (OpenStreetMap, Benson Bubblers flagged) and air-conditioned public refuges (libraries and community centers). A "relief near me" button uses browser geolocation to find and line-connect the nearest fountain and cool space, with a graceful fallback when location is denied. Context recalls the 2021 heat dome that killed 69 people in Multnomah County and the eastside canopy gap. A new public-health angle on the civic-mapping toolchain proven in McLoughlin / 99E and Fix It PDX, with two new techniques: a density gradient layer and geolocation. Data fetched via `pnpm fetch:cool-pdx` and committed static.

**Fix It PDX**  
New design experiment — an intuitive refresh of the City of Portland's PDX Reporter. One light Leaflet map that does two things: tap a pin to see what got fixed (and how fast), or tap anywhere to report a street issue with no login. Lands already alive with ~370 real pothole records from the city's public PBOT Maintenance feature layer plus illustrative pins for the other categories on real Portland streets. Map-first report flow with reverse geocoding, a 5-common-plus-search category step, and three honest handling patterns — inline mock-submit (reference number + optional email opt-in), phone handoff with a pre-filled script, and external handoff to the real Portland.gov form. Campsite reporting kept out as a respectful pointer to the Impact Reduction Program. A pitch-ready front-end vision prototype aimed at PBOT: "here's the replacement experience — you build the backend." Reuses the Leaflet bones from McLoughlin / 99E.

---

## May 2026

**Blog post, *Proof of Person***
New essay on authenticity and AI simulation. Argues that in an age when anyone can generate a convincing version of you, trust doesn't come from being verifiable — it comes from being knowable. The non-linear accumulation of a real life, the vulnerability, the imperfect process, has a texture simulation can't source.

---

## April 2026

**McLoughlin / 99E**  
New design experiment, then redesigned as a four-chapter scrollytelling case study. Sticky Leaflet map paired with narrative cards walking through the 3-year effort to reduce the posted speed on SE McLoughlin Blvd / OR-99E — the original 2-mile petition, the cross-agency path from PBOT to ODOT to Salem, the safety record (Portland and ODOT crash data, SE Holgate as Portland's #12 most dangerous intersection), and a modern-corridor view connecting MAX Orange, the Springwater Trail, schools, and parks. Signed off January 2026 as a 4-mile, 45 → 40 mph reduction in both directions.

**Blog post, *Who's the Smartest?***  
New essay riffing on Jensen Huang's definition of smart as the ability to feel the vibe. Grounds the idea in a concrete AWS-era scene and widens to why this kind of intelligence is about to matter more in an AI-amplified world.

---

## March 2026

**Yoga Cards**  
New design experiment. Flippable pose cards in five layouts with CSS 3D transforms, deep-linkable share URLs, and staggered entrance animations. Later simplified to single-column on mobile.

**Yoga Guide**  
New design experiment. Five-step questionnaire (intentions, activity level, preferred time, Ayurvedic constitution) that scores a personalized yoga prescription from a static engine. Results include a ranked pose sequence, pranayama recommendations, frequency/timing guidance, Ayurvedic tips, and a bento stats grid with count-up animation.

**Blog posts and skill refinement**  
First original posts published, *This Is Gonna Be Fun* and *You Can't Force It*, followed by *Close Your Eyes* (on reps, feel, and intuition) and *Remarkable Is a Direction*. Updated the blog-post skill with clearer voice, tone, and image guidance.

**OG images and share buttons**  
Added Open Graph image cards and a share button across experiments and blog posts. Clipboard-first sharing for blog, deep-link sharing for yoga cards. Baked OG metadata generation into the design-experiment and ship-experiment skills so new experiments inherit it.

**Homepage polish**  
Staggered entrance animation on the greeting, brighter glow and ambient pulse on the greeting-tap easter egg. Shell icon replacing the "J" favicon.

**Cleanup**  
Removed old spinner videos and stale screenshots left over from the previous project. Brought llms.txt and llms-full.txt up to date.

---

## February 2026

**Forked and restarted**  
Rebranded the site. Cleared out inherited experiments, blog posts, and images to start fresh. Swapped Space Grotesk in for Bitter across the site UI.

**Yoga Breathing**  
New design experiment. Animated breathing timer with five techniques, color themes, and duration options.

**Footer easter egg**  
Replaced the skull icon with a shell, added the phrase *Todo pasa*.

---
