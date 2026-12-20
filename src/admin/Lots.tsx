import { ArrowLeft, ExternalLink, Map, Plus, Rows3, Search } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import PlanCanvas from '../components/plan/PlanCanvas'
import { saveLots, useContent } from '../content'
import { formatArea, formatBob } from '../lib/format'
import { STATUS_ORDER, STATUS_STYLES } from '../lib/lots'
import { NO_INSETS } from '../lib/plan-viewport'
import type { BoundarySide, Lot, LotStatus, Project } from '../types'
import { DeleteButton, Drawer, Field, INPUT, LotBadge, PageTitle, Panel, PlanButton } from './ui'

const ALL: ReadonlySet<LotStatus> = new Set(STATUS_ORDER)
const SIDES: [BoundarySide, string][] = [
  ['north', 'Norte'],
  ['south', 'Sur'],
  ['east', 'Este'],
  ['west', 'Oeste'],
]

/** Sin `lot` agrega uno o varios lotes seguidos; con `lot`, lo edita. */
function LotForm({ project, lot, onClose }: { project: Project; lot?: Lot; onClose: () => void }) {
  const last = project.lots[project.lots.length - 1]
  const [block, setBlock] = useState(lot?.block ?? last?.block ?? 'A')
  const [nro, setNro] = useState(String(lot?.nro ?? (last ? last.nro + 1 : 1)))
  const [quantity, setQuantity] = useState('1')
  const [area, setArea] = useState(String(lot?.area ?? last?.area ?? 200))
  const [price, setPrice] = useState(String(lot?.priceBob ?? last?.priceBob ?? 50000))
  const [status, setStatus] = useState<LotStatus>(lot?.status ?? 'disponible')
  const [corner, setCorner] = useState(lot?.corner ?? false)
  const [boundaries, setBoundaries] = useState(lot?.boundaries ?? { north: '—', south: '—', east: '—', west: '—' })
  const [error, setError] = useState('')

  const submit = () => {
    const name = block.trim().toUpperCase()
    const codes = Array.from({ length: lot ? 1 : Number(quantity) }, (_, index) => ({ nro: Number(nro) + index, code: `${name}-${Number(nro) + index}` }))
    const taken = codes.find(({ code }) => code !== lot?.code && project.lots.some((other) => other.code === code))
    if (!name || taken) return setError(taken ? `El lote ${taken.code} ya existe.` : 'Indica el manzano.')

    const created = codes.map((item): Lot => ({ ...lot, ...item, block: name, area: Number(area), priceBob: Number(price), status: status, corner: corner, boundaries: boundaries }))
    saveLots(project.id, (lots) => [...lots.filter((other) => other.code !== lot?.code), ...created])
    onClose()
  }

  return (
    <Drawer title={lot ? `Lote ${lot.code}` : 'Agregar lotes'} onClose={onClose} onSubmit={submit}>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Manzano">
          <input required className={INPUT} value={block} maxLength={3} onChange={(event) => setBlock(event.target.value)} />
        </Field>
        <Field label={lot ? 'Número de lote' : 'Desde el número'}>
          <input required className={INPUT} type="number" min="1" value={nro} onChange={(event) => setNro(event.target.value)} />
        </Field>
      </div>
      {!lot && (
        <Field label="Cuántos lotes">
          <input required className={INPUT} type="number" min="1" max="100" value={quantity} onChange={(event) => setQuantity(event.target.value)} />
        </Field>
      )}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Superficie (m²)">
          <input required className={INPUT} type="number" min="1" step="0.01" value={area} onChange={(event) => setArea(event.target.value)} />
        </Field>
        <Field label="Precio (Bs)">
          <input required className={INPUT} type="number" min="1" value={price} onChange={(event) => setPrice(event.target.value)} />
        </Field>
      </div>
      <Field label="Estado">
        <select className={INPUT} value={status} onChange={(event) => setStatus(event.target.value as LotStatus)}>
          {STATUS_ORDER.map((value) => (
            <option key={value} value={value}>
              {STATUS_STYLES[value].label}
            </option>
          ))}
        </select>
      </Field>
      <label className="flex cursor-pointer items-center gap-3 rounded-2xl bg-snow px-4 py-3 text-sm font-bold text-navy">
        <input type="checkbox" className="h-5 w-5 accent-blue" checked={corner} onChange={(event) => setCorner(event.target.checked)} />
        Es lote de esquina
      </label>
      <fieldset className="grid grid-cols-2 gap-3">
        <legend className="mb-2 text-sm font-bold text-navy">Colindantes</legend>
        {SIDES.map(([side, label]) => (
          <Field key={side} label={label}>
            <input className={INPUT} value={boundaries[side]} onChange={(event) => setBoundaries({ ...boundaries, [side]: event.target.value })} />
          </Field>
        ))}
      </fieldset>
      {!lot && project.plan && <p className="text-xs text-muted">Los lotes nuevos aparecen en la lista. Para verlos en el plano hay que dibujarlos en él.</p>}
      {error && (
        <p role="alert" className="rounded-2xl bg-red-soft px-4 py-3 text-sm font-bold text-red-dark">
          {error}
        </p>
      )}
      {lot && (
        <DeleteButton
          label={`Eliminar lote ${lot.code}`}
          text="Eliminar lote"
          className="w-full"
          onDelete={() => {
            saveLots(project.id, (lots) => lots.filter((other) => other.code !== lot.code))
            onClose()
          }}
        />
      )}
    </Drawer>
  )
}

export default function Lots() {
  const { projectId } = useParams()
  const project = useContent().projects.find((item) => item.id === projectId)
  if (!project) return <Navigate to="/admin" replace />
  return <ProjectLots key={project.id} project={project} />
}

function ProjectLots({ project }: { project: Project }) {
  const [asTable, setAsTable] = useState(false)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<LotStatus | 'todos'>('todos')
  const [editing, setEditing] = useState<string | null>(null)
  const [adding, setAdding] = useState(false)

  const showPlan = Boolean(project.plan) && !asTable
  const wanted = query.trim().toLowerCase()
  const lots = project.lots.filter((lot) => (status === 'todos' || lot.status === status) && lot.code.toLowerCase().includes(wanted))
  const selected = project.lots.find((lot) => lot.code === editing)
  const visible: ReadonlySet<LotStatus> = status === 'todos' ? ALL : new Set([status])

  return (
    <>
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <Link to="/admin" className="inline-flex items-center gap-2 text-sm font-bold text-blue hover:text-red">
            <ArrowLeft size={16} />
            Proyectos
          </Link>
          {!project.hidden && (
            <Link to={`/proyectos/${project.id}`} className="inline-flex items-center gap-2 text-sm font-bold text-blue hover:text-red">
              Ver en el sitio
              <ExternalLink size={15} />
            </Link>
          )}
        </div>
        <PageTitle
          title={project.name}
          text="Toca un lote para cambiar su estado, precio o datos, o para eliminarlo."
          action={
            <button type="button" onClick={() => setAdding(true)} className="btn btn-red">
              <Plus size={18} />
              Agregar lotes
            </button>
          }
        />
      </div>

      {!project.plan && <PlanButton />}

      <Panel>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row">
          <select aria-label="Estado" className={`${INPUT} sm:max-w-52`} value={status} onChange={(event) => setStatus(event.target.value as LotStatus | 'todos')}>
            <option value="todos">Todos los estados</option>
            {STATUS_ORDER.map((value) => (
              <option key={value} value={value}>
                {STATUS_STYLES[value].label}
              </option>
            ))}
          </select>
          {!showPlan && (
            <div className="relative flex-1">
              <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
              <input type="search" aria-label="Buscar lote" placeholder="Buscar lote" className={`${INPUT} pl-11`} value={query} onChange={(event) => setQuery(event.target.value)} />
            </div>
          )}
          {project.plan && (
            <button type="button" onClick={() => setAsTable((current) => !current)} className="btn btn-line shrink-0 sm:ml-auto">
              {asTable ? <Map size={17} /> : <Rows3 size={17} />}
              {asTable ? 'Ver plano' : 'Ver tabla'}
            </button>
          )}
        </div>

        {showPlan && project.plan ? (
          <div className="h-[60dvh] min-h-[420px] overflow-hidden rounded-2xl border border-line">
            <PlanCanvas plan={project.plan} lots={project.lots} selectedCode={editing} visible={visible} insets={NO_INSETS} onSelect={(lot) => setEditing(lot.code)} onClear={() => setEditing(null)} />
          </div>
        ) : (
          <ul className="divide-y divide-line rounded-2xl border border-line">
            {lots.length === 0 && <li className="p-6 text-center text-sm text-muted">{project.lots.length ? 'No hay lotes con esos filtros.' : 'Este proyecto aún no tiene lotes.'}</li>}
            {lots.map((lot) => (
              <li key={lot.code}>
                <button type="button" onClick={() => setEditing(lot.code)} className="grid w-full cursor-pointer grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-4 py-3 text-left transition hover:bg-snow sm:grid-cols-[5rem_1fr_9rem_8rem]">
                  <span className="font-display text-lg font-extrabold text-navy">{lot.code}</span>
                  <span className="order-3 text-sm text-muted sm:order-none">{formatArea(lot.area)}</span>
                  <span className="order-4 text-right font-bold text-blue sm:order-none">{formatBob(lot.priceBob)}</span>
                  <span className="justify-self-end">
                    <LotBadge status={lot.status} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </Panel>

      {selected && <LotForm key={selected.code} project={project} lot={selected} onClose={() => setEditing(null)} />}
      {adding && <LotForm project={project} onClose={() => setAdding(false)} />}
    </>
  )
}
