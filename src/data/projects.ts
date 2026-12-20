import type { Lot, LotStatus, Project } from '../types'
import miradorLots from './lots-mirador.json'
import { MIRADOR_PLAN } from './plan-mirador'

/** Lotes inventados para los proyectos sin plano digitalizado. */
function makeLots(blocks: { code: string; count: number; area: number; m2: number }[], seed: number): Lot[] {
  return blocks.flatMap((block, b) =>
    Array.from({ length: block.count }, (_, index) => {
      const nro = index + 1
      const corner = nro === 1 || nro === block.count
      const h = (seed + b * 29 + index * 41) % 100
      const status: LotStatus = h < 58 ? 'disponible' : h < 74 ? 'reservado' : h < 97 ? 'vendido' : 'no_disponible'
      const area = block.area + (corner ? 38 : (index % 3) * 6)
      return {
        code: `${block.code}-${nro}`,
        block: block.code,
        nro: nro,
        area: area,
        status: status,
        corner: corner,
        priceBob: Math.round((area * (block.m2 + (corner ? 22 : 0))) / 100) * 100,
        boundaries: {
          north: 'Calle',
          south: 'Lote posterior',
          east: nro === block.count ? 'Calle' : `Lote ${block.code}-${nro + 1}`,
          west: nro === 1 ? 'Calle' : `Lote ${block.code}-${nro - 1}`,
        },
      }
    }),
  )
}

export const PROJECTS: Project[] = [
  {
    id: 'mirador-del-sol',
    image: 'img/barrio.webp',
    name: 'Mirador del Sol',
    zone: 'Zona norte',
    summary: 'Barrio planificado con áreas verdes y avenida principal.',
    description:
      'Lotes residenciales desde 192 m², con calles definidas, área verde y espacio de equipamiento para el barrio. Elige el tuyo directamente en el plano.',
    features: ['Área verde', 'Calles definidas', 'Equipamiento', 'Plan en cuotas'],
    initialFrom: 10,
    months: 36,
    lots: miradorLots as Lot[],
    plan: MIRADOR_PLAN,
  },
  {
    id: 'valle-azul',
    image: 'img/valle.webp',
    name: 'Valle Azul',
    zone: 'Zona sur',
    summary: 'Terrenos amplios para construir con calma.',
    description: 'Lotes de 250 m² en adelante en un valle tranquilo, pensados para vivienda familiar.',
    features: ['Lotes amplios', 'Entorno tranquilo', 'Plan en cuotas'],
    initialFrom: 10,
    months: 48,
    lots: makeLots(
      [
        { code: 'A', count: 10, area: 252, m2: 248 },
        { code: 'B', count: 12, area: 260, m2: 236 },
        { code: 'C', count: 8, area: 300, m2: 225 },
      ],
      7,
    ),
  },
  {
    id: 'jardines-de-gosen',
    image: 'img/casa.webp',
    name: 'Jardines de Gosén',
    zone: 'Zona este',
    summary: 'El proyecto ideal para tu primer terreno.',
    description: 'Lotes compactos y accesibles, con una cuota pensada para empezar sin apuro.',
    features: ['Precio accesible', 'Ideal primer terreno', 'Plan en cuotas'],
    initialFrom: 5,
    months: 60,
    lots: makeLots(
      [
        { code: 'A', count: 12, area: 200, m2: 196 },
        { code: 'B', count: 12, area: 200, m2: 188 },
      ],
      53,
    ),
  },
]
