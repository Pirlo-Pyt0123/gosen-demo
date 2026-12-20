export type LotStatus = 'disponible' | 'reservado' | 'vendido' | 'no_disponible'

export type BoundarySide = 'north' | 'south' | 'east' | 'west'

export interface Lot {
  code: string
  block: string
  nro: number
  area: number
  status: LotStatus
  corner: boolean
  priceBob: number
  boundaries: Record<BoundarySide, string>
  /** Vértices del lote en coordenadas del plano; sin ellos solo aparece en la lista. */
  points?: number[][]
}

export interface PlanDrawing {
  viewBox: string
  boundary: string
  areas: { kind: 'green' | 'equipment'; points: string; label: string; at: [number, number]; angle: number }[]
  roundabout: { x: number; y: number; r: number }
  lanes: string[]
  streets: { name: string; at: [number, number]; angle: number }[]
  trees: [number, number, number][]
}

export interface Project {
  id: string
  name: string
  zone: string
  summary: string
  description: string
  features: string[]
  initialFrom: number
  months: number
  lots: Lot[]
  plan?: PlanDrawing
  /** Foto de portada: ruta dentro de `public/` o imagen subida desde el panel. */
  image?: string
  /** Oculto: no aparece en el sitio público. */
  hidden?: boolean
}
