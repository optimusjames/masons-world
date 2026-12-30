'use client'

import { useEffect, useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import Stepper from './Stepper'
import styles from './demos.module.css'
import page from './SkillPipeline.module.css'

const STAGES = [
  { id: 'sketch', label: 'Sketch', commands: ['/sketch'], body: 'We describe an idea and get something rough on screen.' },
  { id: 'shape', label: 'Shape', commands: ['/design-experiment'], body: 'The sketch gets real structure and a place in the gallery.' },
  { id: 'polish', label: 'Polish', commands: ['/design-audit', '/animation-audit', '/ts-handoff'], body: 'We go over the color, the motion, and the code.' },
  { id: 'ship', label: 'Ship', commands: ['/ship-experiment'], body: 'It gets a screenshot, a commit, and a live page.' },
]

const LAST = STAGES.length - 1
const STAGE_MS = 2600

/** Plays through once when it scrolls into view, then waits for a click. */
export default function SkillPipeline() {
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setPlaying(true)
        observer.disconnect()
      },
      { threshold: 0.6 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!playing || current === LAST) return
    const timer = setTimeout(() => setCurrent(current + 1), STAGE_MS)
    return () => clearTimeout(timer)
  }, [playing, current])

  const select = (index: number) => {
    setPlaying(false)
    setCurrent(index)
  }

  const replay = () => {
    setCurrent(0)
    setPlaying(true)
  }

  const stage = STAGES[current]

  return (
    <section ref={ref} className={styles.demo} aria-label="From sketch to shipped">
      <Stepper steps={STAGES.map((s) => s.label)} current={current} onSelect={select} />
      <div className={styles.split}>
        <div className={page.browser} data-stage={stage.id} aria-hidden="true">
          <div className={page.bar}>
            <span className={page.dot} />
            <span className={page.url}>{current === LAST ? 'masons-world.vercel.app' : 'localhost:3000'}</span>
          </div>
          <div className={page.canvas}>
            <div className={page.hero} />
            <div className={page.line} />
            <div className={page.cards}>
              <div className={page.card} />
              <div className={page.card} />
              <div className={page.card} />
            </div>
          </div>
        </div>
        <div className={styles.copy}>
          <div className={styles.commands}>
            {stage.commands.map((command) => (
              <code key={command}>{command}</code>
            ))}
          </div>
          <p className={styles.copyBody}>{stage.body}</p>
          {current === LAST && (
            <button type="button" className={styles.action} onClick={replay}>
              <RotateCcw size={13} /> Play again
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
