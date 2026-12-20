import { STATUS_STYLES } from '../lib/lots'
import type { Lot, Project } from '../types'

interface ProjectArtProps {
  project: Project
  className?: string
  animated?: boolean
}

const COLUMN = 46
const ROW = 74

/** Para los proyectos sin plano: cada manzano como una fila de lotes. */
function schematic(lots: Lot[]) {
  const blocks = [...new Set(lots.map((lot) => lot.block))]
  const widest = Math.max(...blocks.map((block) => lots.filter((lot) => lot.block === block).length))
  return {
    viewBox: `-30 -30 ${widest * COLUMN + 60} ${blocks.length * (ROW + 34) + 26}`,
    cells: lots.map((lot) => ({ lot: lot, x: lots.filter((other) => other.block === lot.block).indexOf(lot) * COLUMN, y: blocks.indexOf(lot.block) * (ROW + 34) })),
  }
}

/** Dibujo del proyecto coloreado por estado; sirve de portada en tarjetas y en el inicio. */
export function ProjectArt({ project, className = '', animated = false }: ProjectArtProps) {
  const delay = (index: number) => (animated ? { animationDelay: `${300 + index * 28}ms` } : undefined)
  const animation = animated ? 'lot-in' : undefined

  if (project.plan) {
    return (
      <svg viewBox={project.plan.viewBox} className={className} aria-hidden="true">
        <polygon points={project.plan.boundary} fill="#d8e1ee" stroke="#0b326a" strokeOpacity="0.35" strokeWidth="5" strokeLinejoin="round" />
        {project.plan.areas.map((area) => (
          <polygon key={area.kind} points={area.points} fill={area.kind === 'green' ? '#bfe0c6' : '#f1f4f9'} />
        ))}
        <circle cx={project.plan.roundabout.x} cy={project.plan.roundabout.y} r={project.plan.roundabout.r} fill="#bfe0c6" stroke="#d8e1ee" strokeWidth="44" />
        {project.lots.map((lot, index) => (
          <polygon
            key={lot.code}
            className={animation}
            style={delay(index)}
            points={lot.points?.map((point) => point.join(',')).join(' ')}
            fill={STATUS_STYLES[lot.status].fill}
            stroke="#fff"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        ))}
      </svg>
    )
  }

  if (project.lots.length === 0) return null

  const { viewBox, cells } = schematic(project.lots)
  return (
    <svg viewBox={viewBox} className={className} aria-hidden="true">
      {cells.map(({ lot, x, y }, index) => (
        <rect key={lot.code} className={animation} style={delay(index)} x={x} y={y} width={COLUMN - 4} height={ROW} rx="7" fill={STATUS_STYLES[lot.status].fill} />
      ))}
    </svg>
  )
}
