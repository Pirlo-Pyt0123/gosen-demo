import { Maximize, Minus, Plus } from 'lucide-react'
import { useEffect, useImperativeHandle, useMemo, useRef, type Ref } from 'react'
import { usePanZoom } from '../../lib/use-pan-zoom'
import { inflateRect, unionBounds, type Insets } from '../../lib/plan-viewport'
import type { Lot, LotStatus, PlanDrawing } from '../../types'
import LotLabels from './LotLabels'
import LotPolygons from './LotPolygons'
import PlanBackground from './PlanBackground'
import { parseViewBox, toPlanLots } from './plan-geometry'

export interface PlanCanvasHandle {
  focusLot: (lot: Lot, insets: Insets) => void
  revealLot: (lot: Lot, insets: Insets) => void
}

interface PlanCanvasProps {
  plan: PlanDrawing
  lots: Lot[]
  selectedCode: string | null
  visible: ReadonlySet<LotStatus>
  insets: Insets
  onSelect: (lot: Lot) => void
  onClear: () => void
  ref?: Ref<PlanCanvasHandle>
}

const CONTROL = 'grid h-11 w-11 cursor-pointer place-items-center text-navy transition hover:bg-sky-soft disabled:cursor-not-allowed disabled:text-navy/25'

export default function PlanCanvas({ plan, lots, selectedCode, visible, insets, onSelect, onClear, ref }: PlanCanvasProps) {
  const content = useMemo(() => parseViewBox(plan.viewBox), [plan.viewBox])
  const planLots = useMemo(() => toPlanLots(lots), [lots])
  const byCode = useMemo(() => new Map(planLots.map((planLot) => [planLot.lot.code, planLot])), [planLots])
  // La vista inicial encuadra los lotes, no el dibujo entero: en celular se ven más grandes.
  const framing = useMemo(() => {
    const union = unionBounds(planLots.map((planLot) => planLot.bounds))
    return union ? inflateRect(union, 0.04) : null
  }, [planLots])
  const { containerRef, handlers, view, limits, animating, gesturing, canZoomIn, canZoomOut, isFramed, zoomIn, zoomOut, reset, focusRect, revealRect, wasDragged } =
    usePanZoom({ content: content, framing: framing, insets: insets })

  useImperativeHandle(
    ref,
    () => ({
      focusLot: (lot, nextInsets) => {
        const planLot = byCode.get(lot.code)
        if (planLot) focusRect(planLot.bounds, { insets: nextInsets, maxFactor: 2.2 })
      },
      revealLot: (lot, nextInsets) => {
        const planLot = byCode.get(lot.code)
        if (planLot) revealRect(planLot.bounds, planLot.centroid, nextInsets)
      },
    }),
    [byCode, focusRect, revealRect],
  )

  // Un enlace con `?lote=` abre el plano ya acercado a ese lote.
  const pending = useRef(selectedCode)
  useEffect(() => {
    if (!limits || !pending.current) return
    const planLot = byCode.get(pending.current)
    pending.current = null
    if (planLot) focusRect(planLot.bounds, { insets: insets, maxFactor: insets.right > 0 ? 1.5 : 2.2 })
  }, [limits, byCode, focusRect, insets])

  const labelScale = 2 ** (Math.round(Math.log2(view.scale) * 4) / 4)

  return (
    <div
      ref={containerRef}
      {...handlers}
      tabIndex={0}
      role="group"
      aria-label="Plano del proyecto. Usa más y menos para acercar, las flechas para mover y cero para ver todo."
      className="relative h-full w-full select-none overflow-hidden overscroll-contain bg-[#eef3fa] bg-[radial-gradient(#c9d6ea_1px,transparent_1px)] bg-[size:22px_22px] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue"
      // Sin acercar, deslizar en vertical sigue bajando la página.
      style={{ cursor: gesturing ? 'grabbing' : 'grab', touchAction: isFramed ? 'pan-y' : 'none' }}
      onClick={() => {
        if (!wasDragged()) onClear()
      }}
    >
      <svg className="absolute inset-0 h-full w-full" style={{ visibility: limits ? 'visible' : 'hidden' }}>
        <g style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`, transformOrigin: '0 0', transition: animating ? 'transform 320ms cubic-bezier(0.2,0.7,0.2,1)' : 'none' }}>
          <PlanBackground plan={plan} />
          <LotPolygons planLots={planLots} selectedCode={selectedCode} visible={visible} onSelect={onSelect} shouldIgnoreClick={wasDragged} />
          <LotLabels planLots={planLots} scale={labelScale} visible={visible} />
        </g>
      </svg>

      <div
        className="absolute z-20 flex flex-col divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white shadow-soft transition-[bottom,right] duration-200"
        style={{ right: insets.right + 12, bottom: insets.bottom + 12 }}
        onClick={(event) => event.stopPropagation()}
        onPointerDown={(event) => event.stopPropagation()}
      >
        <button type="button" aria-label="Acercar" disabled={!canZoomIn} onClick={zoomIn} className={CONTROL}>
          <Plus size={19} />
        </button>
        <button type="button" aria-label="Alejar" disabled={!canZoomOut} onClick={zoomOut} className={CONTROL}>
          <Minus size={19} />
        </button>
        <button type="button" aria-label="Ver todo el plano" disabled={isFramed} onClick={reset} className={CONTROL}>
          <Maximize size={17} />
        </button>
      </div>
    </div>
  )
}
