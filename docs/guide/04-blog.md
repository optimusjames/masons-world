---
description: Where posts, sticky notes, and links come from
---

# Blog

The blog is for opinions, ideas, and things worth talking through. Posts are usually short, and each one tries to make a single point.

## How a Post Comes Together

A post usually starts as thinking out loud. AI is a tool for thinking it through and organizing the ideas, and the rest is a lot of rereading and asking for edits. The last pass on the wording is always done by hand.

`/blog-post` handles the setup, including the file, the date, and a placeholder image.

## The File

Each post is a Markdown file in `blog/`, and its name becomes the web address.

```yaml
---
title: "Keep Moving"
subtitle: "On curiosity, momentum, and not needing the whole map"
date: 2026-11-05
author: James Mason
---
```

The image is matched by name, so `blog/keep-moving.md` picks up `public/blog/keep-moving.png`. Ending the file name in `.split.md` or `.overlay.md` changes how the title and image sit together at the top.

## Sticky Notes

Some thoughts only need a sentence. These are the real notes from the blog, and clicking the stack opens it.

```demo
sticky-notes
```

```
/note Resistance is fertile
```

## Finds

`/link` saves a link with a comment about why it is worth a look. The title and thumbnail get filled in when the site builds, and the link shows up on the [Finds page](/recommended).
