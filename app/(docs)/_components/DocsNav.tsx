'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronLeft } from 'lucide-react'
import CurtainLink from '@/app/components/CurtainLink'
import type { DocNavItem } from '@/lib/docs/types'
import styles from '../docs.module.css'

/** One nav for every size: a sidebar on wide screens, a scrolling tab bar on phones. */
export default function DocsNav({ items }: { items: DocNavItem[] }) {
  const pathname = usePathname()
  const activeRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    activeRef.current?.scrollIntoView({ inline: 'center', block: 'nearest' })
  }, [pathname])

  return (
    <nav className={styles.nav} aria-label="Docs">
      <CurtainLink href="/" className={styles.backLink} curtainTransition={true} curtainReverse={true}>
        <ChevronLeft size={14} />
        Home
      </CurtainLink>
      <div className={styles.navItems}>
        {[{ href: '/docs', title: "How it's made" }, ...items].map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              ref={isActive ? activeRef : undefined}
              className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
              aria-current={isActive ? 'page' : undefined}
            >
              {item.title}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
