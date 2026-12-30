---
description: What this site is and how its parts fit together
---

# The Sandbox

This is a personal lab that doubles as a portfolio. Most of the code, content, and tooling came out of talking with Claude and refining what came back. Civic maps are the main focus now, along with design experiments and a blog.

## The Parts

**[Maps](/docs/guide/maps)** turn Portland's public data into something useful, like finding shade on a hot day or a warm place on a cold night.

**[Design Experiments](/docs/guide/experiments)** are self-contained pages where a visual idea gets tried, refined, and sometimes reused. The maps live in this gallery too.

**[Blog](/docs/guide/blog)** is where opinions and ideas go, along with sticky notes for thoughts that only need a sentence.

**[Finds](/recommended)** is a running list of links worth passing along.

**[Skills](/docs/guide/skills)** are the commands that handle the repeat work.

## How a Change Happens

1. We talk through an idea and build a first version.
2. We look at it running locally and adjust it until it feels right.
3. We check that the whole site still builds.
4. We commit the change, push it to GitHub, and Vercel puts it live.

## What It Runs On

The site uses Next.js and TypeScript, with CSS Modules for most of the styling. Posts, notes, links, and these docs are all Markdown files in the same repository, so there is no database or separate editor to maintain.

Space Grotesk is used for headings and interface text, Space Mono for data and dates, and Lora for longer reading on the blog.
