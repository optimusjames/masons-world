---
description: The commands that handle the repeat work
---

# Skills

A skill is a set of written instructions that Claude follows when we type its name. That way, we only have to explain how we like things done one time.

```demo
skill-pipeline
```

## Every Skill

This list is read from the skill files themselves, so it always matches what the site uses.

```demo
skill-list
```

## What Makes a Good One

- It covers something we do often. If we have explained the same steps three times, it is time for a skill.
- It checks in before big decisions. `/map` asks which data to use, and `/design-experiment` waits for a review before anything ships.
- It gets updated. When a project teaches us something, we add it to the skill so the next one goes smoother.

## Where They Live

Each skill is a folder in `.claude/skills/` with a `SKILL.md` file inside. The description at the top tells Claude when to use it.

```yaml
---
name: note
description: Save a quick thought as a sticky note on the blog.
---
```
