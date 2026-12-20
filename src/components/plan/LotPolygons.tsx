import { memo } from 'react'
import { STATUS_STYLES } from '../../lib/lots'
import type { Lot, LotStatus } from '../../types'
import type { PlanLot } from './plan-geometry'

interface LotPolygonsProps {
  planLots: PlanLot[]
  selectedCode: string | null
  visible: ReadonlySet<LotStatus>
  onSelect: (lot: Lot) => void
  shouldIgnoreClick: () => boolean
}

function LotPolygons({ planLots, selectedCode, visible, onSelect, shouldIgnoreClick }: LotPolygonsProps) {
  const selected = planLots.find((planLot) => planLot.lot.code === selectedCode) ?? null
  const others = planLots.filter((planLot) => planLot !== selected)

  const render = ({ lot, points }: PlanLot, isSelected: boolean) => {
    const style = STATUS_STYLES[lot.status]
    const shown = visible.has(lot.status)

    return (
      <polygon
        key={lot.code}
        points={points}
        fill={shown ? style.fill : '#fff'}
        fillOpacity={shown ? 1 : 0.55}
        stroke={isSelected ? '#061634' : '#fff'}
        strokeWidth={isSelected ? 3.5 : 2}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        role="button"
        tabIndex={shown ? 0 : -1}
        aria-label={`Lote ${lot.code}, ${style.label}`}
        aria-pressed={isSelected}
        aria-hidden={shown ? undefined : true}
        className="transition-[filter,fill] duration-200 hover:brightness-110 hover:saturate-125 focus:outline-none focus-visible:brightness-125"
        style={{ cursor: shown ? 'pointer' : 'default', pointerEvents: shown ? 'auto' : 'none', filter: isSelected ? 'drop-shadow(0 4px 10px rgb(6 22 52 / 0.55))' : undefined }}
        onClick={(event) => {
          event.stopPropagation()
          if (!shouldIgnoreClick()) onSelect(lot)
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            onSelect(lot)
          }
        }}
      />
    )
  }

  return (
    <g>
      {others.map((planLot) => render(planLot, false))}
      {selected && render(selected, true)}
    </g>
  )
}

export default memo(LotPolygons)
