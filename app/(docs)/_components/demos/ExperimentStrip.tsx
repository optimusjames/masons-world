import Image from 'next/image'
import CurtainLink from '@/app/components/CurtainLink'
import { experiments } from '@/lib/experiments/data'
import styles from './demos.module.css'

export default function ExperimentStrip() {
  return (
    <div className={styles.strip}>
      {experiments.map((e) => e.screenshot && (
        <CurtainLink key={e.slug} href={`/design-experiments/${e.slug}`} className={styles.stripItem} curtainTransition={true}>
          <Image src={e.screenshot} alt="" width={320} height={180} sizes="200px" />
          {e.title}
        </CurtainLink>
      ))}
    </div>
  )
}
