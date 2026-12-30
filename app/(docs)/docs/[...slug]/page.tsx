import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { getDocBySlug, getDocNav, getHeadingsForSlug } from '@/lib/docs/loadDocs'
import DocsContent from '../../_components/DocsContent'
import TableOfContents from '../../_components/TableOfContents'
import styles from '../../docs.module.css'

interface DocPageProps {
  params: Promise<{ slug: string[] }>
}

export async function generateMetadata({ params }: DocPageProps): Promise<Metadata> {
  const { slug } = await params
  const doc = getDocBySlug(slug)
  if (!doc) return {}
  return {
    title: doc.metadata.title,
    description: doc.metadata.description,
  }
}

export default async function DocPage({ params }: DocPageProps) {
  const { slug } = await params
  const doc = getDocBySlug(slug)

  if (!doc) {
    notFound()
  }

  const headings = getHeadingsForSlug(slug)
  const nav = getDocNav()
  const index = nav.findIndex((item) => item.slug === doc.metadata.slug)
  const previous = nav[index - 1]
  const next = nav[index + 1]

  return (
    <div className={styles.contentWrapper}>
      <article className={styles.article}>
        <DocsContent content={doc.content} />
        <div className={styles.pageNav}>
          {previous && (
            <Link href={previous.href} className={styles.pageNavLink}>
              <span className={styles.pageNavLabel}><ArrowLeft size={13} /> Previous</span>
              {previous.title}
            </Link>
          )}
          {next && (
            <Link href={next.href} className={`${styles.pageNavLink} ${styles.pageNavNext}`}>
              <span className={styles.pageNavLabel}>Next <ArrowRight size={13} /></span>
              {next.title}
            </Link>
          )}
        </div>
      </article>
      <TableOfContents headings={headings} />
    </div>
  )
}

export function generateStaticParams() {
  return getDocNav().map((item) => ({ slug: item.slug.split('/') }))
}
