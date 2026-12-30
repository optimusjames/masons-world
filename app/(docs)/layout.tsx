import { getDocNav } from '@/lib/docs/loadDocs'
import DocsNav from './_components/DocsNav'
import styles from './docs.module.css'

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.docsLayout}>
      <DocsNav items={getDocNav()} />
      <main className={styles.mainContent}>
        {children}
      </main>
    </div>
  )
}
