import path from 'path'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getAllNotes } from '@/app/design-experiments/(experiments)/sticky-notes'
import { getAllPosts } from '@/lib/blog/loadBlog'
import { greenLayers } from '@/lib/docs/greenLayers'
import { getSkillGroups } from '@/lib/docs/loadSkills'
import { getRecentProgress } from '@/lib/docs/recentProgress'
import { experiments } from '@/lib/experiments/data'
import LayerStack from '../_components/demos/LayerStack'
import styles from './landing.module.css'

export const metadata: Metadata = {
  title: "How It's Made",
  description: 'Visual docs for the maps, the experiments, the blog, and the Claude Code skills that build this site.',
}

// Picked for screenshots that still read at thumbnail size, front one first.
const FAN_SLUGS = ['crossfit-bento', 'sticky-notes', 'yoga-cards']

export default function DocsIndexPage() {
  const maps = experiments.filter((e) => e.category === 'Civic & Data')
  const fan = FAN_SLUGS.flatMap((slug) => experiments.find((e) => e.slug === slug && e.screenshot) ?? [])
  const posts = getAllPosts()
  const notes = getAllNotes(path.join(process.cwd(), 'app/(blog)/notes'))
  const skillCount = getSkillGroups().reduce((sum, group) => sum + group.skills.length, 0)

  return (
    <div className={styles.landing}>
      <h1 className={styles.title}>How it&apos;s made</h1>
      <p className={styles.dek}>
        This site is built in conversation with Claude Code, one idea at a time. Pick a part to see how it works, or{' '}
        <Link href="/docs/guide/sandbox">start with the overview</Link>.
      </p>

      <div className={styles.cards}>
        <Link href="/docs/guide/maps" className={`${styles.card} ${styles.cardWide}`}>
          <div className={styles.mapArt}>
            <LayerStack layers={greenLayers} view="apart" />
          </div>
          <div className={styles.cardText}>
            <h2>Maps</h2>
            <p>We start with a question about Portland and find the public data to answer it.</p>
            <span className={styles.count}>{maps.length} maps so far</span>
          </div>
        </Link>

        <Link href="/docs/guide/experiments" className={styles.card}>
          <div className={styles.fanArt} aria-hidden="true">
            {fan.map((e) => (
              <Image key={e.slug} src={e.screenshot!} alt="" width={320} height={180} sizes="200px" />
            ))}
          </div>
          <div className={styles.cardText}>
            <h2>Design Experiments</h2>
            <p>Ideas start as rough sketches, and the good ones get built out.</p>
            <span className={styles.count}>{experiments.length} experiments, maps included</span>
          </div>
        </Link>

        <Link href="/docs/guide/blog" className={styles.card}>
          <div className={styles.blogArt} aria-hidden="true">
            {posts[0]?.image && <Image src={posts[0].image} alt="" width={400} height={210} sizes="260px" />}
            <span className={styles.note} />
          </div>
          <div className={styles.cardText}>
            <h2>Blog</h2>
            <p>Opinions and ideas, from full posts to a single sticky note.</p>
            <span className={styles.count}>{posts.length} posts and {notes.length} notes</span>
          </div>
        </Link>

        <Link href="/docs/guide/skills" className={`${styles.card} ${styles.cardWide}`}>
          <div className={styles.terminalArt} aria-hidden="true">
            <span>/sketch</span>
            <span>/map</span>
            <span>/ship-experiment</span>
          </div>
          <div className={styles.cardText}>
            <h2>Skills</h2>
            <p>Short commands handle the work we do over and over.</p>
            <span className={styles.count}>{skillCount} skills</span>
          </div>
        </Link>
      </div>

      <section className={styles.recent}>
        <h2>Lately</h2>
        <ul>
          {getRecentProgress(3).map((entry) => (
            <li key={entry.title}>
              <span>{entry.title}</span>
              <span className={styles.month}>{entry.month}</span>
            </li>
          ))}
        </ul>
        <Link href="/docs/progress" className={styles.more}>
          Read the full log <ArrowRight size={14} />
        </Link>
      </section>
    </div>
  )
}
