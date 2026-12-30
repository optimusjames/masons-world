import type { ComponentType } from 'react'
import ExperimentStrip from './ExperimentStrip'
import MapStepsDemo from './MapStepsDemo'
import NotesDemo from './NotesDemo'
import SkillList from './SkillList'
import SkillPipeline from './SkillPipeline'

/** Live components a doc can place with a ```demo block naming one of these keys. */
export const demos: Record<string, ComponentType> = {
  'experiment-strip': ExperimentStrip,
  'map-steps': MapStepsDemo,
  'skill-list': SkillList,
  'skill-pipeline': SkillPipeline,
  'sticky-notes': NotesDemo,
}
