---
description: How a question about Portland becomes a map
---

# Maps

Each map answers one question for one kind of person. The data comes from public sources, and a lot of the design work is choosing what to leave out.

```demo
map-steps
```

## One Question at a Time

A map gets confusing when it tries to answer too much at once. Warm PDX began as a winter map with shelters, holiday lights, and snow routes together. Those serve three different people, so the shelters became their own map.

Ride PDX uses the same idea inside the page. It asks where we are starting, what we want to ride, and where we are going, and each answer decides what the map shows next.

## Where the Data Comes From

The best source is the agency that owns the data, such as the City of Portland, the EPA, or the National Weather Service. Before a layer gets drawn, we fetch it and count the records.

Some maps read live feeds. Smoke PDX, Ride PDX, and Warm PDX refresh on their own because an old reading would be misleading. Parks rarely change, so Green PDX uses a saved copy.

Maps built with the `/map` skill keep a `SOURCES.md` file beside their data. It records where each layer came from, when we checked it, and what the source cannot tell us.

## Making It Readable

- The base map is subtle, so the data is the center of attention.
- We test the colors together, including for colorblind readers.
- We use scales people already know, like the EPA's colors for air quality.

## Starting a New One

```
/map every public restroom in Seattle, plus hours
```

The [`/map` skill](/docs/guide/skills) finds possible sources, then stops and asks which ones to use. After that, it builds a first draft for us to work from.
