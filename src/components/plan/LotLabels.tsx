import { memo } from 'react'
import { STATUS_STYLES } from '../../lib/lots'
import type { LotStatus } from '../../types'
import type { PlanLot } from './plan-geometry'

const FONT_PX = 12

function LotLabels({ planLots, scale, visible }: { planLots: PlanLot[]; scale: number; visible: ReadonlySet<LotStatus> }) {
  const fontSize = FONT_PX / scale

  return (
    <g pointerEvents="none" aria-hidden="true">
      {planLots
        .filter(({ lot, bounds }) => visible.has(lot.status) && bounds.w * scale >= 24 && bounds.h * scale >= 16)
        .map(({ lot, centroid, bounds }) => (
          <text key={lot.code} x={centroid.x} y={centroid.y} textAnchor="middle" dominantBaseline="central" fontSize={fontSize} fontWeight={800} fill={STATUS_STYLES[lot.status].text}>
            {bounds.w * scale >= 62 ? lot.code : lot.nro}
          </text>
        ))}
    </g>
  )
}

export default memo(LotLabels)
