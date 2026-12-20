import { memo } from 'react'
import type { PlanDrawing } from '../../types'

const [STREET, CURB] = ['#d5deec', '#9fb0cc']

/** Calles, áreas comunes y rótulos. Los lotes se dibujan encima y los huecos quedan como calle. */
function PlanBackground({ plan }: { plan: PlanDrawing }) {
  const { roundabout } = plan

  return (
    <g aria-hidden="true" pointerEvents="none">
      <polygon points={plan.boundary} fill="none" stroke="#fff" strokeWidth="30" strokeLinejoin="round" />
      <polygon points={plan.boundary} fill={STREET} stroke={CURB} strokeWidth="4" strokeLinejoin="round" />

      {plan.areas.map((area) => (
        <polygon
          key={area.label}
          points={area.points}
          fill={area.kind === 'green' ? '#c3e3c9' : '#eef2f9'}
          stroke={area.kind === 'green' ? '#8cc49a' : CURB}
          strokeWidth="2.5"
          strokeDasharray={area.kind === 'equipment' ? '10 8' : undefined}
          strokeLinejoin="round"
        />
      ))}

      <circle cx={roundabout.x} cy={roundabout.y} r={roundabout.r + 26} fill="none" stroke={STREET} strokeWidth="46" />
      <circle cx={roundabout.x} cy={roundabout.y} r={roundabout.r - 14} fill="#c3e3c9" stroke="#fff" strokeWidth="6" />

      {plan.lanes.map((lane) => (
        <path key={lane} d={lane} fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="14 14" strokeLinecap="round" />
      ))}

      {plan.trees.map(([x, y, r]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x + 3} cy={y + 4} r={r} fill="#0b326a" opacity="0.12" />
          <circle cx={x} cy={y} r={r} fill="#6fb383" />
          <circle cx={x - r * 0.25} cy={y - r * 0.3} r={r * 0.45} fill="#93cba2" />
        </g>
      ))}

      {plan.streets.map((street) => (
        <text
          key={street.name}
          transform={`translate(${street.at[0]} ${street.at[1]}) rotate(${street.angle})`}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="17"
          fontWeight="700"
          letterSpacing="3"
          fill="#3f5275"
          stroke={STREET}
          strokeWidth="7"
          paintOrder="stroke"
        >
          {street.name.toUpperCase()}
        </text>
      ))}

      {plan.areas.map((area) => (
        <text
          key={area.label}
          transform={`translate(${area.at[0]} ${area.at[1]}) rotate(${area.angle})`}
          textAnchor="middle"
          fontSize="15"
          fontWeight="700"
          letterSpacing="2"
          fill={area.kind === 'green' ? '#2f6b42' : '#5b6b87'}
        >
          {area.label.toUpperCase()}
        </text>
      ))}

      <g transform="translate(1180 190)">
        <circle r="46" fill="#fff" stroke={CURB} strokeWidth="2" />
        <path d="M0-34 11 4 0-4-11 4Z" fill="#d6333c" />
        <path d="M0 34-11-4 0 4 11-4Z" fill="#8f9fbc" />
        <text y="-56" textAnchor="middle" fontSize="20" fontWeight="800" fill="#0b326a">
          N
        </text>
      </g>
    </g>
  )
}

export default memo(PlanBackground)
