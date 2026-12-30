import fs from 'fs'
import path from 'path'
import { docsDirectory } from './config'

export interface ProgressEntry {
  month: string
  title: string
}

/** The newest entries in the progress log: bold lines under each `## Month Year`. */
export function getRecentProgress(count: number): ProgressEntry[] {
  const file = path.join(docsDirectory, '01-progress.md')
  if (!fs.existsSync(file)) return []

  const entries: ProgressEntry[] = []
  let month = ''
  for (const line of fs.readFileSync(file, 'utf-8').split('\n')) {
    const heading = line.match(/^## (.+)$/)
    const entry = line.match(/^\*\*(.+)\*\*$/)
    if (heading) month = heading[1]
    else if (entry && month) entries.push({ month, title: entry[1].replace(/\*/g, '') })
    if (entries.length === count) break
  }
  return entries
}
