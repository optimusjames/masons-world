'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import MapHero from '@/app/design-experiments/components/MapHero'
import styles from './styles.module.css'
import MapView from './components/MapView'
import Legend from './components/Legend'
import Tonight, { AlertBanner, alertsFor } from './components/Tonight'
import { MAP_CONFIG } from './map.config'
import { milesBetween, PLOW, WARM } from './components/scale'
import type { Forecast, LayerId, MapData, MapFocus, WarmKind, WarmPlace } from './types'
import raw from './data/warm.json'

const mapData = raw as unknown as MapData

/** Past this, "nearest" would be pointing someone across the state. */
const NEAR_LIMIT_MI = 30

export default function WarmPdx({ forecast: liveForecast }: { forecast: Forecast | null }) {
  const [fullscreen, setFullscreen] = useState(false)
  const [focus, setFocus] = useState<MapFocus | null>(null)
  const [resetKey, setResetKey] = useState(0)
  const [atHome, setAtHome] = useState(true)
  const [locating, setLocating] = useState(false)
  const [nearNote, setNearNote] = useState<string | null>(null)

  // ?preview=shelter | outreach | wet | snow shows what the page does in weather we
  // have not had yet. Read after mount, since the page itself is cached, and
  // labelled on the page so a simulated forecast can never pass for a real one.
  const [forecast, setForecast] = useState<Forecast | null>(liveForecast)
  useEffect(() => {
    const preview = new URLSearchParams(window.location.search).get('preview')
    if (preview) setForecast(simulate(liveForecast, preview))
  }, [liveForecast])

  const alerts = useMemo(() => alertsFor(forecast), [forecast])
  const snowDay = Boolean(forecast?.nights.some((n) => n.snow))
  // Snow mode turns the routes on by itself; the legend lets anyone curious
  // look at them on a dry day too.
  const [showPlow, setShowPlow] = useState(false)
  const plowShown = snowDay || showPlow
  const visibleLayers: LayerId[] = plowShown ? ['warm', 'plow'] : ['warm']

  useEffect(() => {
    if (!fullscreen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [fullscreen])

  const c = mapData.counts
  const dayPlaces = c.libraries + c.daytime
  const routeMiles = c.routeMiles.A + c.routeMiles.B + c.routeMiles.C
  const warmCounts: Record<WarmKind, number> = {
    library: c.libraries,
    daytime: c.daytime,
    overnight: c.overnight,
  }

  /** The nearest place of any kind, and the nearest overnight shelter if that
   *  is a different place, since at night that is the one that matters. */
  const findNear = useCallback(() => {
    if (!('geolocation' in navigator)) {
      setNearNote('This browser does not share location.')
      return
    }
    setLocating(true)
    setNearNote(null)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false)
        const user: [number, number] = [pos.coords.latitude, pos.coords.longitude]
        const byDistance = (list: WarmPlace[]) =>
          [...list].sort(
            (a, b) => milesBetween(user, [a.lat, a.lng]) - milesBetween(user, [b.lat, b.lng]),
          )[0]
        const nearest = byDistance(mapData.features)
        if (!nearest || milesBetween(user, [nearest.lat, nearest.lng]) > NEAR_LIMIT_MI) {
          setNearNote('You look to be outside the Portland area.')
          return
        }
        const shelter = byDistance(mapData.features.filter((f) => f.kind === 'overnight'))
        const targets = shelter && shelter.id !== nearest.id ? [nearest, shelter] : [nearest]
        setFocus({ kind: 'near', user, targets, nonce: Date.now() })
      },
      () => {
        setLocating(false)
        setNearNote('Location is off, so the map cannot find what is near you.')
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    )
  }, [])

  return (
    <div className={styles.page}>
      <div className={styles.heroWrap}>
        {snowDay && <Snowfall />}
        <MapHero place={MAP_CONFIG.place.name} title={MAP_CONFIG.title} dek={MAP_CONFIG.dek} />
        {!snowDay && <Steam />}
      </div>

      <AlertBanner alerts={alerts} />

      <div className={styles.reading}>
        <div className={styles.readingStats}>
          <div className={styles.statRow} style={{ ['--band' as string]: WARM }}>
            <span className={styles.statNum}>{dayPlaces + c.overnight}</span>
            <span className={styles.statText}>
              <span className={styles.statScope}>Places to get warm</span>
              <span className={styles.statWhere}>
                {dayPlaces} by day, {c.overnight} overnight
              </span>
            </span>
          </div>
          <div className={styles.statRow} style={{ ['--band' as string]: WARM }}>
            <span className={styles.statNum}>{c.overnight}</span>
            <span className={styles.statText}>
              <span className={styles.statScope}>Overnight shelters, open every night</span>
              <span className={styles.statWhere}>
                {c.overnightPets === c.overnight
                  ? 'Pets allowed at all of them'
                  : `Pets allowed at ${c.overnightPets}`}
              </span>
            </span>
          </div>
          {snowDay && (
            <div className={styles.statRow} style={{ ['--band' as string]: PLOW }}>
              <span className={styles.statNum}>{routeMiles}</span>
              <span className={styles.statText}>
                <span className={styles.statScope}>Miles of streets plowed first</span>
                <span className={styles.statWhere}>shown on the map while snow is forecast</span>
              </span>
            </div>
          )}
        </div>

        <Tonight forecast={forecast} />
      </div>

      <div className={`${styles.mapWrapper} ${fullscreen ? styles.mapWrapperFullscreen : ''}`}>
        <MapView
          features={mapData.features}
          visibleLayers={visibleLayers}
          resizeKey={fullscreen}
          focus={focus}
          resetKey={resetKey}
          onHomeChange={setAtHome}
        />

        <div className={styles.mapControls}>
          <button
            type="button"
            className={styles.mapBtn}
            onClick={findNear}
            disabled={locating}
            title="Find the warm places nearest you"
          >
            <svg className={styles.mapBtnIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <circle cx="12" cy="12" r="3.2" />
              <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3" />
            </svg>
            <span className={styles.mapBtnLabel}>{locating ? 'Finding…' : 'Near me'}</span>
          </button>

          <button
            type="button"
            className={`${styles.mapBtn} ${styles.mapBtnIconOnly} ${atHome ? styles.mapBtnGone : ''}`}
            onClick={() => {
              setResetKey((k) => k + 1)
              setNearNote(null)
            }}
            aria-label="Back to the whole city"
            title="Back to the whole city"
            tabIndex={atHome ? -1 : 0}
            aria-hidden={atHome}
          >
            <svg className={styles.mapBtnIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M3.5 10.5 12 3.5l8.5 7" />
              <path d="M5.5 9.6V20h13V9.6" />
            </svg>
          </button>

          <button
            type="button"
            className={styles.mapBtn}
            onClick={() => setFullscreen((v) => !v)}
            aria-label={fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            title={fullscreen ? 'Exit fullscreen (Esc)' : 'Fullscreen'}
          >
            <svg className={styles.mapBtnIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              {fullscreen ? (
                <path d="M9 3v6H3M21 9h-6V3M15 21v-6h6M3 15h6v6" />
              ) : (
                <path d="M3 9V3h6M21 9V3h-6M3 15v6h6M21 15v6h-6" />
              )}
            </svg>
            <span className={styles.mapBtnLabel}>{fullscreen ? 'Exit' : 'Fullscreen'}</span>
          </button>
        </div>

        {nearNote && (
          <div className={styles.nearNote} role="status">
            {nearNote}
          </div>
        )}

        <Legend
          warmCounts={warmCounts}
          snowDay={snowDay}
          plowShown={plowShown}
          onTogglePlow={() => setShowPlow((v) => !v)}
          routeMiles={routeMiles}
          asOf={mapData.generatedAt}
        />
      </div>

      <footer className={styles.sources}>
        <div className={styles.sourcesHead}>
          Overnight shelters come from the City of Portland&rsquo;s shelter map, warm places by
          day from Multnomah County, and the forecast from the National Weather Service,
          refreshed hourly. Snow routes are PBOT&rsquo;s, and appear only while snow is in the
          forecast.
        </div>
        {MAP_CONFIG.sources.map((s) => (
          <div key={s.id} className={styles.sourceRow}>
            <span className={styles.sourceTier} data-tier={s.tier}>
              {s.tier}
            </span>
            <a href={s.url} target="_blank" rel="noopener noreferrer">
              {s.name}
            </a>
            <span className={styles.sourceMeta}>
              {s.recordCount.toLocaleString()} {s.id === 'nws-forecast' ? 'nights' : 'records'}
            </span>
          </div>
        ))}
      </footer>
    </div>
  )
}

/** A cup with three wisps of steam over the title. The everyday motif. */
function Steam() {
  return (
    <div className={styles.steam} aria-hidden>
      <svg viewBox="0 0 64 56" className={styles.steamSvg}>
        <path className={styles.wisp} style={{ ['--d' as string]: '0s' }} d="M22 24c-4-5 4-8 0-13s3-8 0-11" />
        <path className={styles.wisp} style={{ ['--d' as string]: '-1.1s' }} d="M32 22c-4-5 4-8 0-13s3-8 0-9" />
        <path className={styles.wisp} style={{ ['--d' as string]: '-2.2s' }} d="M42 24c-4-5 4-8 0-13s3-8 0-11" />
        <path className={styles.cup} d="M13 30h38v9a13 13 0 0 1-13 13H26a13 13 0 0 1-13-13z" />
        <path className={styles.cupHandle} d="M51 33h3a5 5 0 0 1 0 10h-4" />
      </svg>
    </div>
  )
}

/** The snow day motif: a light snowfall over the header, and only on snow days. */
function Snowfall() {
  return (
    <div className={styles.snowfall} aria-hidden>
      {Array.from({ length: 18 }, (_, i) => (
        <span
          key={i}
          className={styles.flake}
          style={{
            ['--x' as string]: `${(i * 37) % 100}%`,
            ['--s' as string]: `${3 + ((i * 7) % 4)}px`,
            ['--t' as string]: `${7 + ((i * 5) % 6)}s`,
            ['--d' as string]: `${-((i * 1.3) % 9)}s`,
          }}
        />
      ))}
    </div>
  )
}

/**
 * A pretend forecast, for seeing the page in weather we have not had. Only the
 * numbers change; the page says it is a preview.
 */
function simulate(base: Forecast | null, mode: string): Forecast {
  const names = ['Tonight', 'Thursday Night', 'Friday Night']
  const nights = (base?.nights.length ? base.nights : names.map((name, i) => ({
    name,
    low: 38,
    short: 'Mostly Cloudy',
    snow: false,
    rain: false,
    start: `preview-${i}`,
  }))).map((n) => ({ ...n }))
  if (mode === 'shelter') {
    nights[1] = { ...nights[1], low: 22, short: 'Clear and Cold' }
    nights[2] = { ...nights[2], low: 27, short: 'Mostly Clear' }
  } else if (mode === 'outreach') {
    nights[0] = { ...nights[0], low: 30, short: 'Patchy Frost' }
  } else if (mode === 'wet') {
    nights[0] = { ...nights[0], low: 37, short: 'Rain', rain: true, snow: false }
    for (let i = 1; i < nights.length; i++) nights[i] = { ...nights[i], low: Math.max(nights[i].low, 33), snow: false }
  } else if (mode === 'snow') {
    nights[1] = { ...nights[1], low: 29, short: 'Snow Likely', snow: true }
    nights[2] = { ...nights[2], low: 24, short: 'Chance Snow', snow: true }
  }
  return { nights, updated: base?.updated ?? null, preview: mode }
}
