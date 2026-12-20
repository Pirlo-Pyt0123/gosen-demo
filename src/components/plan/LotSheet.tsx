import { MessageCircle, Share2, X } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { formatArea, formatBob } from '../../lib/format'
import { STATUS_STYLES } from '../../lib/lots'
import type { BoundarySide, Lot, Project } from '../../types'
import { useContact } from '../contact-context'

const SIDES: [BoundarySide, string][] = [
  ['north', 'Norte'],
  ['south', 'Sur'],
  ['east', 'Este'],
  ['west', 'Oeste'],
]

const ICON = 'grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-snow text-muted transition hover:bg-line hover:text-navy'

interface LotSheetProps {
  project: Project
  lot: Lot
  /** En PC: en la lista flota sobre la página y en el plano queda dentro del recuadro. En celular siempre va abajo de la pantalla. */
  floating: boolean
  onClose: () => void
  onSeeAvailable: () => void
}

function Fact({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="rounded-2xl bg-snow px-4 py-3">
      <dt className="text-xs font-medium text-muted">{label}</dt>
      <dd className="mt-0.5 font-display text-lg font-bold text-navy">{value}</dd>
    </div>
  )
}

export default function LotSheet({ project, lot, floating, onClose, onSeeAvailable }: LotSheetProps) {
  const [expanded, setExpanded] = useState(false)
  const [copied, setCopied] = useState(false)
  const contact = useContact()
  const style = STATUS_STYLES[lot.status]
  const available = lot.status === 'disponible'

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !document.querySelector('dialog[open]')) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const share = async () => {
    await navigator.clipboard?.writeText(window.location.href)
    setCopied(true)
  }

  return (
    <aside
      aria-label={`Datos del lote ${lot.code}`}
      className={`${floating ? 'lg:top-20' : 'lg:absolute lg:top-0'} rise fixed inset-x-0 bottom-0 z-40 flex max-h-[70dvh] flex-col rounded-t-3xl bg-white shadow-[0_-12px_40px_rgb(11_50_106/0.22)] lg:inset-x-auto lg:right-0 lg:max-h-none lg:w-[380px] lg:rounded-none lg:border-l lg:border-line lg:shadow-[-12px_0_40px_rgb(11_50_106/0.12)]`}
    >
      <div className="mx-auto mt-2 h-1.5 w-10 shrink-0 rounded-full bg-line lg:hidden" aria-hidden="true" />
      <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-3 lg:pt-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="inline-flex rounded-full px-3 py-1 text-xs font-extrabold" style={{ backgroundColor: style.fill, color: style.text }}>
              {style.label}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-navy">Lote {lot.code}</h2>
            <p className="text-sm font-medium text-muted">
              Manzano {lot.block} · N° {lot.nro}
              {lot.corner && ' · Esquina'}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span role="status" className="text-xs font-bold text-blue">
              {copied && 'Enlace copiado'}
            </span>
            <button type="button" onClick={share} aria-label="Copiar enlace del lote" title="Copiar enlace del lote" className={ICON}>
              <Share2 size={17} />
            </button>
            <button type="button" onClick={onClose} aria-label="Cerrar datos del lote" className={ICON}>
              <X size={18} />
            </button>
          </div>
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-2">
          <Fact label="Superficie" value={formatArea(lot.area)} />
          <Fact label="Precio total" value={formatBob(lot.priceBob)} />
        </dl>

        <div className={`${expanded ? 'block' : 'hidden'} lg:block`}>
          <dl className="mt-2 grid grid-cols-2 gap-2">
            <Fact label="Precio por m²" value={formatBob(Math.round(lot.priceBob / lot.area))} />
            <Fact label="Cuota inicial desde" value={formatBob(Math.round((lot.priceBob * project.initialFrom) / 100))} />
          </dl>
          <h3 className="mb-2 mt-5 text-xs font-extrabold uppercase tracking-widest text-muted">Colindantes</h3>
          <dl className="divide-y divide-line rounded-2xl border border-line">
            {SIDES.map(([side, label]) => (
              <div key={side} className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm">
                <dt className="text-muted">{label}</dt>
                <dd className="truncate font-semibold text-navy">{lot.boundaries[side]}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-muted">Precios y condiciones referenciales: el asesor los confirma.</p>
        </div>

        <button type="button" aria-expanded={expanded} onClick={() => setExpanded((current) => !current)} className="h-11 w-full cursor-pointer text-sm font-bold text-blue lg:hidden">
          {expanded ? 'Ver menos datos' : 'Ver más datos'}
        </button>
      </div>

      <div className="shrink-0 space-y-2 border-t border-line px-5 pb-[max(env(safe-area-inset-bottom),1rem)] pt-3 lg:pb-5">
        {available ? (
          <button type="button" onClick={() => contact({ project: project, lot: lot })} className="btn btn-red h-13 w-full text-base">
            <MessageCircle size={19} />
            Contactar asesor
          </button>
        ) : (
          <button type="button" onClick={onSeeAvailable} className="btn h-13 w-full bg-navy text-base text-white hover:bg-blue">
            Ver otros disponibles
          </button>
        )}
      </div>
    </aside>
  )
}
