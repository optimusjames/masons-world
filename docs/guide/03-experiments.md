---
description: From a rough sketch to a live page
---

# Design Experiments

Each experiment is a self-contained page with its own styles, components, and data. Changing one does not affect the others, so it is safe to try things.

```demo
experiment-strip
```

## From Sketch to Shipped

```demo
skill-pipeline
```

Not every idea goes through all four stages. Some go straight from a sketch to a live page, and some stay sketches.

## What's in a Folder

```
app/design-experiments/(experiments)/[name]/
├── page.tsx              The page itself
├── styles.module.css     Styles that only apply here
├── opengraph-image.tsx   The preview card for shared links
├── components/           Pieces split out as the page grows
└── data/                 Anything the page reads from
```

A page stays in one file while it is small. Once it passes about 500 lines, or a piece of it is useful somewhere else, that piece moves into `components/`.

## The Gallery

Titles, descriptions, dates, and tags all live in `lib/experiments/data.ts`. The gallery, the home page, the sitemap, and the preview cards read from that one list, so a new experiment shows up everywhere at once.

## Reusing a Piece

Sometimes an experiment turns out to be useful beyond its own page. `/promote` cleans it up so the rest of the site can import it. The sticky notes on the blog started that way:

```tsx
import { StickyNoteStack } from '@/app/design-experiments/(experiments)/sticky-notes'
```
