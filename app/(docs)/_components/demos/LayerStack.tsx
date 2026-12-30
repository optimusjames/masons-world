import type { CSSProperties } from 'react'
import { LAYER_HEIGHT, LAYER_WIDTH, type MapLayer } from '@/lib/docs/mapLayer'
import styles from './LayerStack.module.css'

interface LayerStackProps {
  layers: MapLayer[]
  /** `base` shows only the bottom sheet, `apart` lifts the sheets, `flat` is the finished map. */
  view: 'base' | 'apart' | 'flat'
}

export default function LayerStack({ layers, view }: LayerStackProps) {
  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.stack} data-view={view}>
        {layers.map((layer, i) => (
          <svg
            key={layer.id}
            className={styles.sheet}
            viewBox={`-8 -8 ${LAYER_WIDTH + 16} ${LAYER_HEIGHT + 16}`}
            style={{ '--i': i } as CSSProperties}
          >
            <path
              d={layer.path}
              fill={layer.outline ? 'none' : layer.color}
              stroke={layer.outline ? layer.color : 'none'}
              strokeWidth={0.7}
            />
          </svg>
        ))}
      </div>
    </div>
  )
}
