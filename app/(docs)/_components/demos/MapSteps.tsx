'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import CurtainLink from '@/app/components/CurtainLink'
import type { MapLayer } from '@/lib/docs/mapLayer'
import LayerStack from './LayerStack'
import Stepper from './Stepper'
import styles from './demos.module.css'

const STEPS = [
  {
    label: 'Question',
    title: 'Where is the green space in Portland?',
    body: 'Green PDX started with this question and a plain outline of the neighborhoods.',
    view: 'base',
  },
  {
    label: 'Data',
    title: 'We found four layers of data.',
    body: 'Most of it comes from the City of Portland. We count the records before drawing anything.',
    view: 'apart',
  },
  {
    label: 'Map',
    title: 'The layers become one map.',
    body: 'We test the colors together to make sure they work for colorblind readers too.',
    view: 'flat',
  },
  {
    label: 'Ship',
    title: 'Green PDX goes live.',
    body: 'The finished map joins the gallery, where anyone can find a park or a community garden near home.',
    view: 'flat',
  },
] as const

export default function MapSteps({ layers }: { layers: MapLayer[] }) {
  const [current, setCurrent] = useState(0)
  const step = STEPS[current]
  const isLast = current === STEPS.length - 1

  return (
    <section className={styles.demo} aria-label="How a map gets made">
      <Stepper steps={STEPS.map((s) => s.label)} current={current} onSelect={setCurrent} />
      <div className={styles.split}>
        <div className={styles.stage}>
          <LayerStack layers={layers} view={step.view} />
          <Image
            src="/screenshots/green-pdx.png"
            alt={isLast ? 'The finished Green PDX map' : ''}
            width={1280}
            height={720}
            sizes="(max-width: 768px) 90vw, 400px"
            className={`${styles.shot} ${isLast ? styles.shotVisible : ''}`}
          />
        </div>
        <div className={styles.copy} aria-live="polite">
          <h3 className={styles.copyTitle}>{step.title}</h3>
          <p className={styles.copyBody}>{step.body}</p>
          {step.view === 'apart' && (
            <ul className={styles.key}>
              {layers.map((layer) => (
                <li key={layer.id}>
                  <span className={styles.swatch} style={{ background: layer.color }} />
                  {layer.label}
                  <span className={styles.count}>{layer.count}</span>
                </li>
              ))}
            </ul>
          )}
          {isLast ? (
            <CurtainLink href="/design-experiments/green-pdx" className={styles.action} curtainTransition={true}>
              Open Green PDX <ArrowRight size={14} />
            </CurtainLink>
          ) : (
            <button type="button" className={styles.action} onClick={() => setCurrent(current + 1)}>
              Next <ArrowRight size={14} />
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
