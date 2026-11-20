'use client'

// All Leaflet lives in this file. Nothing else in the experiment imports it.
// Leaflet touches `window` at module scope, so every reference is behind a
// dynamic import inside an effect. Importing it at the top breaks the build.

import { useEffect, useRef, useState } from 'react'
import type { Map as LeafletMap, LayerGroup } from 'leaflet'
import { addBasemap, addLabelsOverlay } from '@/lib/basemap'
import styles from '../styles.module.css'
import { MAP_CONFIG } from '../map.config'
import { PAN_BOUNDS, PLACE } from '../data/place'
import type { LayerId, MapFocus, RouteData, WarmPlace } from '../types'
import {
  milesBetween,
  ROUTE_ORDER,
  ROUTE_STYLE,
  WARM_COLOR,
  WARM_GLYPH,
  WARM_LABEL,
  warmSize,
} from './scale'

/** Both verified returning 200 on 2026-11-18. */
const LIBRARY_HOURS = 'https://multcolib.org/hours-and-locations'
const BHRC = 'https://multco.us/info/behavioral-health-resource-center'

type Props = {
  features: WarmPlace[]
  visibleLayers: LayerId[]
  /** Bumped by the parent on fullscreen toggle so the map re-measures. */
  resizeKey?: unknown
  focus?: MapFocus | null
  resetKey?: number
  onHomeChange?: (atHome: boolean) => void
}

export default function MapView({
  features,
  visibleLayers,
  resizeKey,
  focus,
  resetKey = 0,
  onHomeChange,
}: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<LeafletMap | null>(null)
  const routesRef = useRef<LayerGroup | null>(null)
  const markersRef = useRef<LayerGroup | null>(null)
  const nearRef = useRef<LayerGroup | null>(null)
  const onHomeRef = useRef(onHomeChange)
  onHomeRef.current = onHomeChange
  const [ready, setReady] = useState(false)

  // ---- init (once) ----------------------------------------------------------
  useEffect(() => {
    let mounted = true
    let map: LeafletMap | null = null
    let resizeObserver: ResizeObserver | null = null

    ;(async () => {
      const L = (await import('leaflet')).default
      if (!mounted || !containerRef.current) return

      map = L.map(containerRef.current, {
        center: PLACE.center,
        zoom: PLACE.zoom,
        minZoom: PLACE.minZoom,
        maxZoom: PLACE.maxZoom,
        maxBounds: PAN_BOUNDS,
        maxBoundsViscosity: 0.6,
        zoomControl: false,
        attributionControl: false,
        // Nine thousand route segments on a snow day. Canvas is not optional.
        preferCanvas: true,
      })

      L.control.zoom({ position: 'bottomright' }).addTo(map)

      const sourceCredits = MAP_CONFIG.sources
        .map((s) => `<a href="${s.url}" target="_blank" rel="noopener">${s.name}</a>`)
        .join(' · ')
      L.control
        .attribution({ position: 'bottomleft', prefix: false })
        .addAttribution(
          `${MAP_CONFIG.basemap.attribution}` +
            `<span class="warmAttrSources"> · ${sourceCredits}</span>`,
        )
        .addTo(map)

      await addBasemap(map, { theme: MAP_CONFIG.basemap.theme })
      if (!mounted) return

      map.createPane('routes')
      map.getPane('routes')!.style.zIndex = '420'

      // Names above the plow lines, which would otherwise bury them, and below
      // the markers, which carry the glyph that says what kind of place it is.
      map.createPane('labels')
      const labelPane = map.getPane('labels')!
      labelPane.style.zIndex = '450'
      labelPane.style.pointerEvents = 'none'

      routesRef.current = L.layerGroup().addTo(map)
      nearRef.current = L.layerGroup().addTo(map)
      markersRef.current = L.layerGroup().addTo(map)

      await addLabelsOverlay(map, { theme: MAP_CONFIG.basemap.theme, pane: 'labels' })
      if (!mounted) return

      const reportHome = () => {
        const m = mapRef.current
        if (!m) return
        onHomeRef.current?.(
          m.getZoom() === PLACE.zoom && m.getCenter().distanceTo(L.latLng(PLACE.center)) < 600,
        )
      }
      map.on('moveend zoomend', reportHome)

      mapRef.current = map
      map.invalidateSize()
      reportHome()
      setReady(true)

      // Without this the map renders as grey tiles inside a flex layout.
      if ('ResizeObserver' in window) {
        resizeObserver = new ResizeObserver(() => mapRef.current?.invalidateSize())
        resizeObserver.observe(containerRef.current)
      }
    })()

    return () => {
      mounted = false
      resizeObserver?.disconnect()
      map?.remove()
      mapRef.current = null
      routesRef.current = null
      markersRef.current = null
      nearRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!ready) return
    const id = window.setTimeout(() => mapRef.current?.invalidateSize(), 60)
    return () => window.clearTimeout(id)
  }, [resizeKey, ready])

  // ---- plow routes ----------------------------------------------------------
  //
  // 435 KB of lines, so they load only when there is snow to plow, and draw on
  // one shared canvas renderer.
  const plowOn = visibleLayers.includes('plow')
  useEffect(() => {
    const group = routesRef.current
    if (!ready || !group) return
    let cancelled = false

    ;(async () => {
      group.clearLayers()
      if (!plowOn) return
      const [L, routes] = await Promise.all([
        import('leaflet').then((m) => m.default),
        import('../data/routes.json').then((m) => m.default as unknown as RouteData),
      ])
      if (cancelled) return
      const renderer = L.canvas({ pane: 'routes', padding: 0.3 })
      for (const level of ROUTE_ORDER) {
        L.polyline(routes.levels[level], {
          ...ROUTE_STYLE[level],
          renderer,
          pane: 'routes',
          interactive: false,
          lineCap: 'round',
          lineJoin: 'round',
          smoothFactor: 1.2,
        }).addTo(group)
      }
    })()

    return () => {
      cancelled = true
    }
  }, [ready, plowOn])

  // ---- warm places ----------------------------------------------------------
  const warmOn = visibleLayers.includes('warm')
  useEffect(() => {
    const group = markersRef.current
    if (!ready || !group) return
    let cancelled = false

    ;(async () => {
      const L = (await import('leaflet')).default
      if (cancelled) return
      group.clearLayers()
      if (!warmOn) return

      for (const f of features) {
        const size = warmSize(f.kind)
        L.marker([f.lat, f.lng], {
          icon: L.divIcon({
            className: styles.markerIcon,
            html: warmMark(f),
            iconSize: [size, size],
            iconAnchor: [size / 2, size / 2],
          }),
          zIndexOffset: f.kind === 'overnight' ? 600 : 200,
          riseOnHover: true,
          keyboard: true,
          title: f.label,
        })
          .bindPopup(warmPopup(f), { className: styles.popupWrap, maxWidth: 270, ...POPUP_PAN })
          .addTo(group)
      }
    })()

    return () => {
      cancelled = true
    }
  }, [features, warmOn, ready])

  // ---- fly to something -----------------------------------------------------
  useEffect(() => {
    if (!ready || !focus) return
    let cancelled = false
    let timer = 0

    ;(async () => {
      const L = (await import('leaflet')).default
      const map = mapRef.current
      const near = nearRef.current
      if (cancelled || !map || !near) return

      if (focus.kind === 'city') {
        map.closePopup()
        near.clearLayers()
        map.flyTo(PLACE.center, PLACE.zoom, { duration: 0.9 })
        return
      }

      let opened = false
      const openOnce = (f: WarmPlace, extra = '') => {
        if (cancelled || opened) return
        opened = true
        L.popup({ className: styles.popupWrap, maxWidth: 270, ...POPUP_PAN })
          .setLatLng([f.lat, f.lng])
          .setContent(warmPopup(f, extra))
          .openOn(map)
      }
      const land = (fn: () => void) => {
        map.once('moveend', fn)
        // The map may already be there and never move.
        timer = window.setTimeout(fn, 1400)
      }

      if (focus.kind === 'feature') {
        const f = focus.feature
        map.flyTo([f.lat, f.lng], Math.max(map.getZoom(), 14), { duration: 0.9 })
        land(() => openOnce(f))
        return
      }

      // Near me: a dot for the reader, a dashed line to each answer, and the
      // view framed around all of them. Straight-line distance, said as such.
      near.clearLayers()
      L.circleMarker(focus.user, {
        radius: 7,
        color: '#fff',
        weight: 2.5,
        fillColor: '#1f2a3d',
        fillOpacity: 1,
        interactive: false,
      }).addTo(near)
      for (const t of focus.targets) {
        L.polyline([focus.user, [t.lat, t.lng]], {
          color: '#1f2a3d',
          weight: 1.6,
          opacity: 0.55,
          dashArray: '4 5',
          interactive: false,
        }).addTo(near)
      }
      const box = L.latLngBounds([focus.user, ...focus.targets.map((t) => [t.lat, t.lng] as [number, number])])
      map.flyToBounds(box, {
        paddingTopLeft: [60, 90],
        paddingBottomRight: [60, 60],
        maxZoom: 15,
        duration: 0.9,
      })
      const first = focus.targets[0]
      if (first) {
        const miles = milesBetween(focus.user, [first.lat, first.lng])
        land(() => openOnce(first, `${miles < 0.1 ? 'Under 0.1' : miles.toFixed(1)} mi away, straight line`))
      }
    })()

    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [focus, ready])

  useEffect(() => {
    if (!ready || !resetKey) return
    const map = mapRef.current
    if (!map) return
    map.closePopup()
    nearRef.current?.clearLayers()
    map.flyTo(PLACE.center, PLACE.zoom, { duration: 0.8 })
  }, [resetKey, ready])

  return <div ref={containerRef} className={styles.map} />
}

// ---- marks ----------------------------------------------------------------

const POPUP_PAN = {
  autoPan: true,
  autoPanPaddingTopLeft: [18, 76] as [number, number],
  autoPanPaddingBottomRight: [18, 46] as [number, number],
}

function warmMark(f: WarmPlace): string {
  return (
    `<span class="${styles.warmMark}" data-kind="${f.kind}" style="background:${WARM_COLOR[f.kind]}">` +
    `<svg viewBox="0 0 16 16" aria-hidden="true">${WARM_GLYPH[f.kind]}</svg>` +
    `</span>`
  )
}

// ---- popups ---------------------------------------------------------------

function row(label: string, value: string | number | null | undefined): string {
  if (value == null || value === '') return ''
  return (
    `<div class="${styles.popupRow}">` +
    `<span class="${styles.popupRowLabel}">${escapeHtml(label)}</span>` +
    `<span class="${styles.popupRowValue}">${escapeHtml(String(value))}</span>` +
    `</div>`
  )
}

function head(f: WarmPlace, distance: string): string {
  return (
    `<div class="${styles.popupHead}">` +
    `<span class="${styles.popupDot}" style="background:${WARM_COLOR[f.kind]}"></span>` +
    `<span class="${styles.popupKind}">${escapeHtml(WARM_LABEL[f.kind])}</span>` +
    `</div>` +
    `<div class="${styles.popupTitle}">${escapeHtml(f.label)}</div>` +
    (distance ? `<div class="${styles.popupDistance}">${escapeHtml(distance)}</div>` : '')
  )
}

function cta(href: string, label: string): string {
  return (
    `<a class="${styles.popupCta}" href="${escapeHtml(href)}" target="_blank" rel="noopener">` +
    `${escapeHtml(label)} <span aria-hidden="true">→</span></a>`
  )
}

function warmPopup(f: WarmPlace, distance = ''): string {
  if (f.kind === 'overnight') {
    return (
      `<div class="${styles.popup}">` +
      head(f, distance) +
      row('Address', f.address) +
      row('Hours', f.hours) +
      row('Last entry', f.cutoff) +
      row('Beds', f.beds) +
      row('Pets', f.pets ? 'Allowed' : null) +
      row('Run by', f.operator) +
      row('Phone', f.phone) +
      (f.about ? `<div class="${styles.popupNote}">${escapeHtml(f.about)}</div>` : '') +
      (f.url ? cta(f.url, 'Shelter details') : '') +
      `<span class="${styles.popupReal}">verified source · City of Portland</span>` +
      `</div>`
    )
  }

  if (f.kind === 'daytime') {
    return (
      `<div class="${styles.popup}">` +
      head(f, distance) +
      row('Address', f.address) +
      row('Hours', f.hours) +
      row('Serves', f.served) +
      cta(BHRC, 'About the center') +
      `<span class="${styles.popupReal}">verified source · Multnomah County</span>` +
      `</div>`
    )
  }

  return (
    `<div class="${styles.popup}">` +
    head(f, distance) +
    row('Address', f.address) +
    `<div class="${styles.popupNote}">A warm public space whenever the branch is open.</div>` +
    cta(LIBRARY_HOURS, 'Library hours') +
    `<span class="${styles.popupReal}">verified source · Multnomah County</span>` +
    `</div>`
  )
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}
