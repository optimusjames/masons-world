'use client'

// The legend is how someone learns to read the map. The warm places spell out
// their three glyphs, and the plow ramp names its levels when it is showing,
// so nothing here rests on color alone.

import { useCallback, useEffect, useRef, useState } from 'react'
import styles from '../styles.module.css'
import type { RouteLevel, WarmKind } from '../types'
import { ROUTE_LABEL, ROUTE_STYLE, WARM_COLOR, WARM_GLYPH, WARM_LABEL } from './scale'

const WARM_KINDS: WarmKind[] = ['overnight', 'daytime', 'library']
const ROUTE_LEVELS: RouteLevel[] = ['A', 'B', 'C']

type Props = {
  warmCounts: Record<WarmKind, number>
  /** Snow routes are on the map only on a snow day, and so is their key. */
  snowDay: boolean
  /** True on a snow day, or when someone asked to see the routes anyway. */
  plowShown: boolean
  onTogglePlow: () => void
  routeMiles: number
  asOf: string
}

export default function Legend({
  warmCounts,
  snowDay,
  plowShown,
  onTogglePlow,
  routeMiles,
  asOf,
}: Props) {
  const [pinned, setPinned] = useState(true)
  const [hovered, setHovered] = useState(false)
  const open = pinned || hovered

  useEffect(() => {
    if (window.matchMedia('(max-width: 760px)').matches) setPinned(false)
  }, [])

  const canHover = useRef(false)
  useEffect(() => {
    canHover.current = window.matchMedia('(hover: hover)').matches
  }, [])

  const toggle = useCallback(() => {
    setPinned((p) => {
      if (p) setHovered(false)
      return !p
    })
  }, [])

  return (
    <div
      className={styles.legend}
      data-collapsed={!open}
      onMouseEnter={() => canHover.current && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <button type="button" className={styles.legendHeader} onClick={toggle} aria-expanded={open}>
        <span>Showing on map</span>
        <span className={styles.legendChevron} aria-hidden>
          ▾
        </span>
      </button>

      <div className={styles.legendBody}>
        <div className={styles.legendGroup}>
          <span className={styles.legendGroupTitle}>Places to get warm</span>
          <ul className={styles.legendKey}>
            {WARM_KINDS.map((k) => (
              <li key={k}>
                <span
                  className={styles.legendGlyph}
                  data-kind={k}
                  style={{ background: WARM_COLOR[k] }}
                >
                  <svg viewBox="0 0 16 16" aria-hidden dangerouslySetInnerHTML={{ __html: WARM_GLYPH[k] }} />
                </span>
                {WARM_LABEL[k]}
                <span className={styles.legendCount}>{warmCounts[k]}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.legendGroup}>
          <span className={styles.legendGroupTitle}>
            Snow routes
            {snowDay ? (
              <span className={styles.legendCount}>{routeMiles} mi</span>
            ) : (
              <button type="button" className={styles.legendToggle} onClick={onTogglePlow} aria-pressed={plowShown}>
                {plowShown ? 'Hide' : 'Show'}
              </button>
            )}
          </span>
          {!plowShown && (
            <span className={styles.legendAside}>Shown on their own in snow mode.</span>
          )}
          {plowShown && (
            <ul className={styles.legendKey}>
              {ROUTE_LEVELS.map((l) => (
                <li key={l}>
                  <span
                    className={styles.legendLine}
                    style={{
                      borderTopColor: ROUTE_STYLE[l].color,
                      borderTopWidth: Math.max(1.5, ROUTE_STYLE[l].weight),
                    }}
                  />
                  {ROUTE_LABEL[l]}
                </li>
              ))}
              <li className={styles.legendAside}>Unlined streets are generally not plowed.</li>
            </ul>
          )}
        </div>

        <div className={styles.legendFoot}>
          <span className={styles.legendAsOf}>{formatAsOf(asOf)}</span>
        </div>
      </div>
    </div>
  )
}

/** Snapshot date for the places. The forecast carries its own time. */
function formatAsOf(iso: string): string {
  const d = new Date(iso)
  if (isNaN(d.getTime())) return iso
  return `Places as of ${d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'America/Los_Angeles',
  })}`
}
