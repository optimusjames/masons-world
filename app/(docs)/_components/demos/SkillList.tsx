import { getSkillGroups } from '@/lib/docs/loadSkills'
import styles from './demos.module.css'

export default function SkillList() {
  return (
    <div className={styles.skillGroups}>
      {getSkillGroups().map((group) => (
        <section key={group.label}>
          <h3 className={styles.skillGroupLabel}>{group.label}</h3>
          <dl className={styles.skillList}>
            {group.skills.map((skill) => (
              <div key={skill.name} className={styles.skill}>
                <dt>/{skill.name}</dt>
                <dd>{skill.summary}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  )
}
