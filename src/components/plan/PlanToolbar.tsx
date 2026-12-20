import { Map, Rows3, Search } from 'lucide-react'
import { useId, useState } from 'react'
import { formatArea } from '../../lib/format'
import { countByStatus, matchLots, STATUS_ORDER, STATUS_STYLES } from '../../lib/lots'
import type { Lot, LotStatus } from '../../types'

export type View = 'plano' | 'lista'

interface PlanToolbarProps {
  lots: Lot[]
  visible: ReadonlySet<LotStatus>
  view: View
  hasPlan: boolean
  onToggle: (status: LotStatus) => void
  onPick: (lot: Lot) => void
  onView: (view: View) => void
}

export default function PlanToolbar({ lots, visible, view, hasPlan, onToggle, onPick, onView }: PlanToolbarProps) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const listId = useId()
  const counts = countByStatus(lots)
  const results = open ? matchLots(lots, query) : []

  const pick = (lot: Lot) => {
    setQuery('')
    setOpen(false)
    onPick(lot)
  }

  return (
    <div className="space-y-3 border-b border-line bg-white p-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1" onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}>
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="search"
            role="combobox"
            aria-label="Buscar lote por código o número"
            aria-expanded={results.length > 0}
            aria-controls={listId}
            autoComplete="off"
            placeholder="Buscar lote: por ejemplo D-7"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setOpen(true)
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && results[0]) pick(results[0])
              if (event.key === 'Escape') setOpen(false)
            }}
            className="h-12 w-full rounded-full border border-line bg-snow pl-11 pr-4 text-base outline-none transition focus:border-blue focus:bg-white focus:ring-4 focus:ring-blue/10 sm:text-sm"
          />
          {open && query.trim() !== '' && (
            <ul id={listId} role="listbox" aria-label="Lotes encontrados" className="absolute inset-x-0 top-full z-40 mt-2 max-h-72 overflow-y-auto rounded-2xl border border-line bg-white py-1 shadow-lift">
              {results.length === 0 ? (
                <li className="px-4 py-3 text-sm text-muted">No hay lotes con ese código.</li>
              ) : (
                results.map((lot) => (
                  <li key={lot.code} role="option" aria-selected={false}>
                    <button type="button" onClick={() => pick(lot)} className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left hover:bg-snow focus-visible:bg-snow">
                      <span>
                        <span className="block text-sm font-bold text-navy">Lote {lot.code}</span>
                        <span className="block text-xs text-muted">{formatArea(lot.area)}</span>
                      </span>
                      <span className="flex items-center gap-1.5 text-xs font-semibold text-muted">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: STATUS_STYLES[lot.status].fill }} />
                        {STATUS_STYLES[lot.status].label}
                      </span>
                    </button>
                  </li>
                ))
              )}
            </ul>
          )}
        </div>

        {hasPlan && (
          <div role="group" aria-label="Forma de ver los lotes" className="flex shrink-0 rounded-full bg-snow p-1 ring-1 ring-line">
            {(
              [
                ['plano', 'Plano', Map],
                ['lista', 'Lista', Rows3],
              ] as const
            ).map(([value, label, Icon]) => (
              <button key={value} type="button" aria-pressed={view === value} onClick={() => onView(value)} className={`flex h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-sm font-bold transition ${view === value ? 'bg-navy text-white shadow-soft' : 'text-muted hover:text-navy'}`}>
                <Icon size={16} />
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div role="group" aria-label="Filtrar por estado" className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none]">
        {STATUS_ORDER.map((status) => {
          const active = visible.has(status)
          return (
            <button key={status} type="button" aria-pressed={active} onClick={() => onToggle(status)} className={`flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-semibold transition ${active ? 'border-line bg-white text-navy shadow-xs' : 'border-dashed border-line bg-snow text-muted/60'}`}>
              <span className="h-3 w-3 rounded-full border" style={{ backgroundColor: active ? STATUS_STYLES[status].fill : 'transparent', borderColor: STATUS_STYLES[status].stroke }} />
              {STATUS_STYLES[status].label}
              <span className="text-xs font-extrabold text-muted">{counts[status]}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
