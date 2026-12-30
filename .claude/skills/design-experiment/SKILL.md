---
name: design-experiment
description: Turn an idea or a sketch into a structured, gallery-ready experiment for review. Does not ship it.
---

# design-experiment

Create a new design experiment in the sandbox. Follow with a description of what to build.

## Usage

```
/design-experiment A typography specimen page showing variable font axes
/design-experiment Interactive color palette generator with OKLCH
```

## Structure

Every experiment lives at `app/design-experiments/(experiments)/[name]/` with:

```
app/design-experiments/(experiments)/[name]/
├── page.tsx          # Main experiment (React component or iframe wrapper)
├── styles.css        # Scoped styles
├── components/       # Extract when page.tsx > 500 lines
├── hooks/            # Custom hooks if needed
└── data/             # Static data files if needed
```

For static HTML experiments (no React/framework), put the HTML file in `public/[name].html` and create a thin iframe wrapper:

```tsx
"use client";
export default function Page() {
  return (
    <iframe
      src="/[name].html"
      style={{ width: "100%", height: "100vh", border: "none" }}
      title="Experiment Name"
    />
  );
}
```

## Steps

1. Create the experiment files at `app/design-experiments/(experiments)/[name]/`, including:

   **`page.tsx`** — must export `metadata` using the shared helper:
   ```tsx
   import type { Metadata } from 'next'
   import { experimentMetadata } from '@/lib/experiments/metadata'
   import [ComponentName] from './[ComponentName]'

   export const metadata: Metadata = experimentMetadata('[name]')

   export default function Page() {
     return <[ComponentName] />
   }
   ```

   **`opengraph-image.tsx`** — always create this file (6 lines, no customization needed):
   ```tsx
   export const runtime = 'nodejs'
   export const size = { width: 1200, height: 630 }
   export const contentType = 'image/png'

   import { experimentOgImage } from '@/lib/og/experimentOgImage'
   export default function OgImage() { return experimentOgImage('[name]') }
   ```

2. Add entry to gallery at top of the experiments array in `lib/experiments/data.ts`. The gallery, home page, sitemap, and OG image all read from it:
   ```tsx
   {
     slug: '[name]',
     date: '[today in "Month Day, Year" format]',
     title: '[Title]',
     description: '[2-3 sentence description]',
     screenshot: '/screenshots/[name].png',
     tags: ['Tag1', 'Tag2', 'Tag3', 'Tag4'],
     category: 'Civic & Data' // or 'Wellness & Movement', 'Tools & Craft'
   }
   ```
3. Run `pnpm build` to verify no errors
4. Do NOT run `pnpm dev` -- user will start the server
5. Do NOT take screenshot or commit -- user will review first and use `/ship-experiment`

## Design Quality Bar

- No generic AI aesthetics. Be opinionated.
- Use real content, not lorem ipsum.
- Generous whitespace. Let the design breathe.
- Mobile responsive. No single-column-only layouts on desktop.
- Load fonts via Google Fonts (avoid Montserrat, Roboto, Open Sans, Lato, Poppins, Inter as primaries -- dig deeper).
- Inline under 300 lines. Extract to `components/` when file exceeds 500 lines.

## Notes

- Screenshot will happen later via `/ship-experiment`
- README update happens via `/ship-experiment`
- The user will review the design before shipping
