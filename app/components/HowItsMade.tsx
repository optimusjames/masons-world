import CurtainLink from './CurtainLink'
import styles from './HowItsMade.module.css'

/**
 * The way into /docs from the home page: a corner of the page that peels back
 * to show the blueprint underneath. Wide screens get the corner in the margin,
 * narrower ones get a card above the footer, where a corner would cover content.
 */
export default function HowItsMade() {
  return (
    <CurtainLink href="/docs" className={styles.peel} curtainTransition={true}>
      <span className={styles.text}>
        <span className={styles.title}>How it&apos;s made</span>
        <span className={styles.blurb}>Peek under the page.</span>
      </span>
      <span className={styles.corner} aria-hidden="true">
        <span className={styles.under}>
          <svg className={styles.icon} viewBox="0 0 24 24">
            <path d="M5 7L12 4.5L18.5 9L16 17.5L9 14Z" />
            <circle cx="5" cy="7" r="1.8" />
            <circle cx="12" cy="4.5" r="1.8" />
            <circle cx="18.5" cy="9" r="1.8" />
            <circle cx="16" cy="17.5" r="1.8" />
            <circle cx="9" cy="14" r="1.8" />
          </svg>
          <span className={styles.label}>How it&apos;s made</span>
        </span>
        <span className={styles.flap} />
      </span>
    </CurtainLink>
  )
}
