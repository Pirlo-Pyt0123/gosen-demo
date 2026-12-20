import { ChevronRight } from 'lucide-react'
import { formatArea, formatBob } from '../../lib/format'
import { STATUS_STYLES } from '../../lib/lots'
import type { Lot, LotStatus } from '../../types'

interface LotListProps {
  lots: Lot[]
  visible: ReadonlySet<LotStatus>
  selectedCode: string | null
  onSelect: (lot: Lot) => void
}

export default function LotList({ lots, visible, selectedCode, onSelect }: LotListProps) {
  const shown = lots.filter((lot) => visible.has(lot.status))
  const blocks = [...new Set(shown.map((lot) => lot.block))]

  if (shown.length === 0) return <p className="bg-snow px-6 py-20 text-center text-muted">No hay lotes con esos filtros.</p>

  return (
    <div className="space-y-9 bg-snow p-4 sm:p-6">
      {blocks.map((block) => (
        <section key={block} aria-label={`Manzano ${block}`}>
          <h2 className="mb-4 flex items-center gap-3 text-lg font-bold text-navy">
            Manzano {block}
            <span className="h-px flex-1 bg-line" />
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {shown
              .filter((lot) => lot.block === block)
              .map((lot) => {
                const style = STATUS_STYLES[lot.status]
                const selected = lot.code === selectedCode
                return (
                  <li key={lot.code}>
                    <button type="button" aria-pressed={selected} onClick={() => onSelect(lot)} className={`group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border bg-white p-4 pl-5 text-left transition hover:-translate-y-0.5 hover:shadow-soft ${selected ? 'border-blue ring-4 ring-blue/15' : 'border-line'}`}>
                      <span className="absolute inset-y-0 left-0 w-1.5" style={{ backgroundColor: style.fill }} />
                      <span className="flex items-center justify-between gap-2">
                        <span className="font-display text-xl font-extrabold text-navy">{lot.code}</span>
                        <span className="rounded-full px-2.5 py-0.5 text-[11px] font-extrabold" style={{ backgroundColor: style.fill, color: style.text }}>
                          {style.label}
                        </span>
                      </span>
                      <span className="mt-2 text-sm text-muted">
                        {formatArea(lot.area)}
                        {lot.corner && ' · Esquina'}
                      </span>
                      <span className="mt-1 flex items-center justify-between font-display text-lg font-bold text-blue">
                        {formatBob(lot.priceBob)}
                        <ChevronRight size={18} className="text-muted transition group-hover:translate-x-1 group-hover:text-red" />
                      </span>
                    </button>
                  </li>
                )
              })}
          </ul>
        </section>
      ))}
    </div>
  )
}
