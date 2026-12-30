// Kept apart from greenLayers so client components never import the full dataset.
export interface MapLayer {
  id: string
  label: string
  count: number
  color: string
  path: string
  outline?: boolean
}

export const LAYER_WIDTH = 400
export const LAYER_HEIGHT = 314
