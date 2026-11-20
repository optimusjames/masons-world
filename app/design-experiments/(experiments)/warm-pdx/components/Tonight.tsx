// The next three nights against the county's shelter thresholds, and the
// banner that speaks up when one of them crosses a line.
//
// The map knows the forecast, not the county's decision, so it compares one to
// the published lines and sends people to the county for the answer. Each band
// is said in words and carries an icon; color only repeats it.

import styles from '../styles.module.css'
import type { Forecast, ForecastNight } from '../types'
import { nightBand, OUTREACH_F, SHELTER_F } from './scale'

export const COUNTY_COLD = 'https://www.multco.us/cold'
export const INFO_211 = 'https://www.211info.org/'

const BAND_TEXT = {
  shelter: 'Severe weather',
  outreach: 'Below freezing',
  above: 'Above freezing',
} as const

export default function Tonight({ forecast }: { forecast: Forecast | null }) {
  return (
    <section className={styles.tonight} aria-labelledby="tonight-title">
      <div className={styles.tonightHead}>
        <h2 id="tonight-title" className={styles.tonightTitle}>
          The next three nights
        </h2>
        {forecast?.preview ? (
          <span className={styles.previewTag}>Preview · simulated forecast</span>
        ) : (
          forecast?.updated && (
            <span className={styles.tonightAsOf}>NWS forecast, {formatTime(forecast.updated)}</span>
          )
        )}
      </div>

      {forecast ? (
        <ol className={styles.nights}>
          {forecast.nights.map((n) => {
            const band = nightBand(n.low)
            return (
              <li key={n.start} className={styles.night} data-band={band}>
                <span className={styles.nightName}>{n.name}</span>
                <span className={styles.nightLow}>
                  {n.low}
                  <span className={styles.nightDeg}>°F</span>
                </span>
                <span className={styles.nightShort}>{n.short}</span>
                <span className={styles.nightBand}>
                  {band !== 'above' && <Icon name="thermo" />}
                  {BAND_TEXT[band]}
                </span>
                {n.snow && (
                  <span className={styles.nightSnow}>
                    <Icon name="flake" />
                    Snow in forecast
                  </span>
                )}
              </li>
            )
          })}
        </ol>
      ) : (
        <p className={styles.tonightEmpty}>The forecast is unavailable right now.</p>
      )}

      <Modes forecast={forecast} />

      <p className={styles.tonightRule}>
        Multnomah County opens severe weather shelters when the forecast reaches{' '}
        <strong>{SHELTER_F}°F</strong>, an inch of snow, or {OUTREACH_F}°F with heavy
        rain. Below {OUTREACH_F}°F, outreach teams go out with cold weather gear.
      </p>

      <div className={styles.tonightLinks}>
        <a href={COUNTY_COLD} target="_blank" rel="noopener noreferrer" className={styles.openBtn}>
          See what is open tonight <span aria-hidden>→</span>
        </a>
        <a href={INFO_211} target="_blank" rel="noopener noreferrer" className={styles.tonightQuiet}>
          Call 211 for a ride or a bed
        </a>
      </div>
    </section>
  )
}

/**
 * The two things this page watches the forecast for, said even when they are
 * off. Otherwise features that switch on a few days a year are invisible the
 * rest of the time, and nobody knows to come back.
 */
function Modes({ forecast }: { forecast: Forecast | null }) {
  const nights = forecast?.nights ?? []
  const coldest = [...nights].sort((a, b) => a.low - b.low)[0]
  const severe = coldest && coldest.low <= SHELTER_F ? coldest : null
  const snowy = nights.find((n) => n.snow) ?? null
  return (
    <div className={styles.modes}>
      <div className={styles.mode} data-on={Boolean(severe)} data-tone="severe">
        <span className={styles.modePill}>
          <Icon name="thermo" />
          Severe weather {severe ? 'on' : 'off'}
        </span>
        <span className={styles.modeText}>
          {severe
            ? `${capitalize(nightName(severe))} is forecast at ${severe.low}°F, at the county’s threshold for emergency shelters.`
            : `If any of the next three nights is forecast at ${SHELTER_F}°F or below, this page flags it and points to the county’s emergency shelters.`}
        </span>
      </div>
      <div className={styles.mode} data-on={Boolean(snowy)} data-tone="snow">
        <span className={styles.modePill}>
          <Icon name="flake" />
          Snow mode {snowy ? 'on' : 'off'}
        </span>
        <span className={styles.modeText}>
          {snowy
            ? 'Snow is in the forecast, so the map shows the streets the city plows first.'
            : 'If snow is in the forecast for any of the next three nights, the map adds the streets the city plows first.'}
        </span>
      </div>
    </div>
  )
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}

// ---- the banner -------------------------------------------------------------

type Alert = { tone: 'shelter' | 'outreach' | 'wet' | 'snow'; title: string; body: string }

/** CDC: hypothermia can set in even above 40°F when someone is chilled by rain. */
const WET_F = 40

/**
 * What, if anything, deserves a banner. The coldest qualifying night wins for
 * the temperature line, and snow gets its own line because it changes the map
 * (the plow routes appear) as well as the risk.
 */
export function alertsFor(forecast: Forecast | null): Alert[] {
  if (!forecast) return []
  const out: Alert[] = []
  const coldest = [...forecast.nights].sort((a, b) => a.low - b.low)[0]
  if (coldest && coldest.low <= SHELTER_F) {
    out.push({
      tone: 'shelter',
      title: `${coldest.low}°F forecast ${nightName(coldest)}`,
      body: 'That is at the county’s threshold for opening severe weather shelters.',
    })
  } else if (coldest && coldest.low <= OUTREACH_F) {
    out.push({
      tone: 'outreach',
      title: `Below freezing ${nightName(coldest)}, ${coldest.low}°F`,
      body: 'County outreach teams go out with cold weather gear at 32°F.',
    })
  } else {
    // Portland's most common dangerous night is not a freeze. It is the cold
    // rain, because being wet brings on hypothermia well above freezing.
    const wet = forecast.nights.find((n) => n.rain && n.low <= WET_F)
    if (wet) {
      out.push({
        tone: 'wet',
        title: `Cold and wet ${nightName(wet)}, ${wet.low}°F with rain`,
        body: 'Being wet can bring on hypothermia even above freezing. A dry, warm place matters.',
      })
    }
  }
  const snowy = forecast.nights.find((n) => n.snow)
  if (snowy) {
    out.push({
      tone: 'snow',
      title: `Snow in the forecast ${nightName(snowy)}`,
      body: 'The streets the city plows first are on the map. An inch or more opens severe weather shelters.',
    })
  }
  return out
}

export function AlertBanner({ alerts }: { alerts: Alert[] }) {
  if (!alerts.length) return null
  const urgent = alerts.some((a) => a.tone === 'shelter')
  return (
    <div className={styles.alert} data-urgent={urgent} role="status">
      <div className={styles.alertLines}>
        {alerts.map((a) => (
          <div key={a.tone} className={styles.alertLine} data-tone={a.tone}>
            <Icon name={a.tone === 'snow' ? 'flake' : a.tone === 'wet' ? 'drop' : 'thermo'} />
            <div>
              <div className={styles.alertTitle}>{a.title}</div>
              <div className={styles.alertBody}>{a.body}</div>
            </div>
          </div>
        ))}
      </div>
      <div className={styles.alertActions}>
        <a href={COUNTY_COLD} target="_blank" rel="noopener noreferrer" className={styles.openBtn}>
          See what is open tonight <span aria-hidden>→</span>
        </a>
        <a href={INFO_211} target="_blank" rel="noopener noreferrer" className={styles.tonightQuiet}>
          Call 211
        </a>
      </div>
    </div>
  )
}

/** "Thursday Night" reads as a heading; inside a sentence it wants lowercase. */
function nightName(n: ForecastNight): string {
  return n.name.toLowerCase() === 'tonight' ? 'tonight' : n.name.replace(/ Night$/, ' night')
}

function Icon({ name }: { name: 'thermo' | 'flake' | 'drop' }) {
  return (
    <svg className={styles.icon} viewBox="0 0 16 16" aria-hidden>
      {name === 'drop' ? (
        <path
          d="M8 2.2c2.4 3 3.9 5.1 3.9 7.1a3.9 3.9 0 0 1-7.8 0c0-2 1.5-4.1 3.9-7.1z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      ) : name === 'thermo' ? (
        <path
          d="M8 2.2a1.6 1.6 0 0 0-1.6 1.6v5.4a2.9 2.9 0 1 0 3.2 0V3.8A1.6 1.6 0 0 0 8 2.2zM8 7v4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M8 1.5v13M2.4 4.75l11.2 6.5M2.4 11.25l11.2-6.5M6.3 2.6 8 4l1.7-1.4M6.3 13.4 8 12l1.7 1.4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  )
}

function formatTime(iso: string): string {
  const d = new Date(iso)
  if (isNaN(d.getTime())) return ''
  return d.toLocaleString('en-US', {
    weekday: 'short',
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'America/Los_Angeles',
  })
}
