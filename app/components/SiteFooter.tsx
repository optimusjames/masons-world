import { Space_Mono } from 'next/font/google'
import CurtainLink from './CurtainLink'
import ShellEasterEgg from './ShellEasterEgg'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'
import styles from './SiteFooter.module.css'

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
})

export default function SiteFooter({ className }: { className?: string }) {
  return (
    <footer className={`${styles.footer} ${spaceMono.className}${className ? ` ${className}` : ''}`}>
      <div className={styles.rule} />
      <div className={styles.row}>
        <nav className={styles.nav}>
          <CurtainLink href="/design-experiments" className={styles.navLink} curtainTransition>Design</CurtainLink>
          <CurtainLink href="/blog" className={styles.navLink} curtainTransition>Blog</CurtainLink>
          <CurtainLink href="/recommended" className={styles.navLink} curtainTransition>Finds</CurtainLink>
          <CurtainLink href="/docs" className={styles.navLink} curtainTransition>Docs</CurtainLink>
        </nav>
        <div className={styles.icons}>
          <a
            href="https://github.com/optimusjames"
            className={styles.iconLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View on GitHub"
          >
            <GitHubIcon />
          </a>
          <a
            href="https://www.linkedin.com/in/optimizationmason/"
            className={styles.iconLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View on LinkedIn"
          >
            <LinkedInIcon />
          </a>
          <ShellEasterEgg variant="dark" className={styles.egg} />
        </div>
      </div>
    </footer>
  )
}
