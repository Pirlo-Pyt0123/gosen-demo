import { pointsBounds, polygonCentroid, type Insets, NO_INSETS, type Point, type Rect } from '../../lib/plan-viewport'
import type { Lot } from '../../types'

export interface PlanLot {
  lot: Lot
  points: string
  bounds: Rect
  centroid: Point
}

export function toPlanLots(lots: Lot[]): PlanLot[] {
  return lots.flatMap((lot) => {
    const bounds = lot.points ? pointsBounds(lot.points) : null
    if (!lot.points || !bounds) return []
    return [{ lot: lot, points: lot.points.map((point) => point.join(',')).join(' '), bounds: bounds, centroid: polygonCentroid(lot.points) }]
  })
}

export function parseViewBox(value: string): Rect {
  const [x, y, w, h] = value.split(/\s+/).map(Number)
  return { x: x, y: y, w: w, h: h }
}

export const SHEET_PEEK_HEIGHT = 320
export const SIDE_PANEL_WIDTH = 380

export function insetsForSelection(hasSelection: boolean, isDesktop: boolean): Insets {
  if (!hasSelection) return NO_INSETS
  return isDesktop ? { top: 0, right: SIDE_PANEL_WIDTH, bottom: 0, left: 0 } : { top: 0, right: 0, bottom: SHEET_PEEK_HEIGHT, left: 0 }
}
