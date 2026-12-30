import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const skillsDirectory = path.join(process.cwd(), '.claude', 'skills')

export interface Skill {
  name: string
  summary: string
}

export interface SkillGroup {
  label: string
  skills: Skill[]
}

const GROUPS: { label: string; names: string[] }[] = [
  { label: 'Capture', names: ['note', 'link', 'blog-post', 'replace'] },
  { label: 'Build', names: ['sketch', 'design-experiment', 'map', 'ship-experiment'] },
  { label: 'Refine', names: ['design-audit', 'animation-audit', 'ts-handoff', 'sanity-check', 'promote'] },
]

function firstSentence(text: string): string {
  const flat = text.replace(/\s+/g, ' ').trim()
  return flat.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? `${flat}.`
}

function loadSkill(dirName: string): Skill | null {
  const dir = path.join(skillsDirectory, dirName)
  if (!fs.statSync(dir).isDirectory()) return null

  // Matched case-insensitively: Vercel's filesystem is case-sensitive, a Mac's is not.
  const file = fs.readdirSync(dir).find((f) => f.toLowerCase() === 'skill.md')
  if (!file) return null

  const { data, content } = matter(fs.readFileSync(path.join(dir, file), 'utf-8'))
  const firstParagraph = content.split(/\n\s*\n/).find((block) => block.trim() && !block.trim().startsWith('#'))
  return { name: dirName, summary: firstSentence(data.description ?? firstParagraph ?? '') }
}

/** The site's skills, read from the skill files so the docs always match them. */
export function getSkillGroups(): SkillGroup[] {
  if (!fs.existsSync(skillsDirectory)) return []

  const skills = fs
    .readdirSync(skillsDirectory)
    .filter((name) => !name.startsWith('.'))
    .map(loadSkill)
    .filter((skill): skill is Skill => skill !== null)

  const grouped = GROUPS.map(({ label, names }) => ({
    label,
    skills: names.flatMap((name) => skills.find((s) => s.name === name) ?? []),
  }))

  // A new skill lands here until someone gives it a group above.
  const known = new Set(GROUPS.flatMap((g) => g.names))
  const rest = skills.filter((s) => !known.has(s.name))

  return [...grouped, { label: 'Toolbox', skills: rest }].filter((g) => g.skills.length > 0)
}
