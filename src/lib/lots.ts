import type { Lot, LotStatus, Project } from '../types'

export const STATUS_ORDER: LotStatus[] = ['disponible', 'reservado', 'vendido', 'no_disponible']

export const STATUS_STYLES: Record<LotStatus, { fill: string; stroke: string; text: string; label: string }> = {
  disponible: { fill: '#2268C9', stroke: '#154A96', text: '#FFFFFF', label: 'Disponible' },
  reservado: { fill: '#A9D0EE', stroke: '#5E9BCC', text: '#0B326A', label: 'Reservado' },
  vendido: { fill: '#DA3B43', stroke: '#A9222B', text: '#FFFFFF', label: 'Vendido' },
  no_disponible: { fill: '#C3CBD9', stroke: '#8F9AAE', text: '#33415C', label: 'No disponible' },
}

export function countByStatus(lots: Lot[]): Record<LotStatus, number> {
  const counts: Record<LotStatus, number> = { disponible: 0, reservado: 0, vendido: 0, no_disponible: 0 }
  for (const lot of lots) counts[lot.status] += 1
  return counts
}

export function projectFigures(project: Project) {
  const available = project.lots.filter((lot) => lot.status === 'disponible')
  return {
    total: project.lots.length,
    available: available.length,
    priceFrom: available.length ? Math.min(...available.map((lot) => lot.priceBob)) : null,
    areaFrom: project.lots.length ? Math.min(...project.lots.map((lot) => lot.area)) : null,
  }
}

const normalize = (text: string): string => text.toLowerCase().replace(/[\s\-_.]/g, '')

export function matchLots(lots: Lot[], query: string, limit = 7): Lot[] {
  const wanted = normalize(query)
  if (!wanted) return []
  const isNumber = /^\d+$/.test(wanted)
  return lots
    .filter((lot) => (isNumber ? String(lot.nro) === wanted : normalize(lot.code).startsWith(wanted)))
    .slice(0, limit)
}
