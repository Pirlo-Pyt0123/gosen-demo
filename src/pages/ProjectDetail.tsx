import { ArrowLeft, Check, MessageCircle } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { useContact } from '../components/contact-context'
import LotList from '../components/plan/LotList'
import LotSheet from '../components/plan/LotSheet'
import PlanCanvas, { type PlanCanvasHandle } from '../components/plan/PlanCanvas'
import PlanToolbar, { type View } from '../components/plan/PlanToolbar'
import { insetsForSelection } from '../components/plan/plan-geometry'
import { useProjects } from '../content'
import { formatBob } from '../lib/format'
import { projectFigures, STATUS_ORDER } from '../lib/lots'
import { useMediaQuery } from '../lib/use-media-query'
import type { Lot, LotStatus, Project } from '../types'

export default function ProjectDetail() {
  const { projectId } = useParams()
  const project = useProjects().find((item) => item.id === projectId)
  if (!project) return <Navigate to="/proyectos" replace />
  return <ProjectView key={project.id} project={project} />
}

function ProjectView({ project }: { project: Project }) {
  const [params, setParams] = useSearchParams()
  const [visible, setVisible] = useState<ReadonlySet<LotStatus>>(() => new Set(STATUS_ORDER))
  const canvas = useRef<PlanCanvasHandle>(null)
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const contact = useContact()
  const figures = projectFigures(project)

  // La vista y el lote elegido viven en la URL: así cualquier lote se puede compartir.
  const view: View = !project.plan || params.get('vista') === 'lista' ? 'lista' : 'plano'
  const selected = project.lots.find((lot) => lot.code === params.get('lote')) ?? null

  // Al llegar arriba de todo; con un enlace a un lote, directo al plano.
  const map = useRef<HTMLDivElement>(null)
  const linked = useRef(selected !== null)
  useEffect(() => {
    if (linked.current && map.current) map.current.scrollIntoView({ block: 'end' })
    else window.scrollTo({ top: 0 })
  }, [])

  /** En celular la ficha tapa la parte baja: se acomoda el plano para que el lote quede a la vista. */
  const showMap = () => {
    if (!isDesktop) map.current?.scrollIntoView({ block: 'end', behavior: 'smooth' })
  }

  const update = useCallback(
    (key: 'lote' | 'vista', value: string | null) => {
      setParams(
        (current) => {
          const next = new URLSearchParams(current)
          if (value) next.set(key, value)
          else next.delete(key)
          return next
        },
        { replace: true, preventScrollReset: true },
      )
    },
    [setParams],
  )

  const clear = useCallback(() => update('lote', null), [update])

  const select = (lot: Lot) => {
    update('lote', lot.code)
    // En pantallas chicas los lotes son pequeños: al tocar uno el plano se acerca a él.
    const insets = insetsForSelection(true, isDesktop)
    if (isDesktop) canvas.current?.revealLot(lot, insets)
    else canvas.current?.focusLot(lot, insets)
    showMap()
  }

  const pick = (lot: Lot) => {
    setVisible((current) => new Set([...current, lot.status]))
    update('lote', lot.code)
    canvas.current?.focusLot(lot, insetsForSelection(true, isDesktop))
    showMap()
  }

  const toggle = (status: LotStatus) => {
    const next = new Set(visible)
    if (next.has(status)) next.delete(status)
    else next.add(status)
    setVisible(next)
    if (selected?.status === status) clear()
  }

  const seeAvailable = () => {
    setVisible(new Set<LotStatus>(['disponible']))
    clear()
  }

  const sheet = selected && (
    <LotSheet key={selected.code} project={project} lot={selected} floating={view === 'lista'} onClose={clear} onSeeAvailable={seeAvailable} />
  )

  return (
    <>
      <section className="relative isolate flex min-h-64 items-end bg-navy-950 sm:min-h-80">
        {project.image && <img src={project.image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />}
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950/90 via-navy-950/45 to-navy-950/30" />
        <div className="shell rise pb-8 pt-10">
          <Link to="/proyectos" className="inline-flex items-center gap-2 text-sm font-bold text-white/85 transition hover:text-white">
            <ArrowLeft size={16} />
            Todos los proyectos
          </Link>
          <p className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-white/80">{project.zone}</p>
          <h1 className="mt-1 text-4xl font-bold text-white sm:text-5xl">{project.name}</h1>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell grid gap-8 py-8 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div>
            <p className="max-w-2xl leading-relaxed text-muted">{project.description}</p>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              {project.features.map((feature) => (
                <li key={feature} className="inline-flex items-center gap-2 text-sm font-semibold text-navy">
                  <Check size={15} strokeWidth={3} className="text-red" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t-2 border-navy pt-5">
            <dl className="grid grid-cols-2 gap-5">
              <div>
                <dt className="text-sm text-muted">Lotes disponibles</dt>
                <dd className="font-display text-3xl font-bold text-navy">
                  {figures.available}
                  <span className="text-base font-semibold text-muted"> de {figures.total}</span>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Desde</dt>
                <dd className="whitespace-nowrap font-display text-3xl font-bold text-navy">{figures.priceFrom ? formatBob(figures.priceFrom) : figures.total ? 'Agotado' : 'Próximamente'}</dd>
              </div>
            </dl>
            <p className="mt-2 text-sm text-muted">
              Cuota inicial desde {project.initialFrom} % · hasta {project.months} meses
            </p>
            <button type="button" onClick={() => contact({ project: project })} className="btn btn-red mt-5 w-full">
              <MessageCircle size={17} />
              Consultar por este proyecto
            </button>
          </div>
        </div>
      </section>

      <div className="shell py-6 sm:py-8">
        <section aria-label="Lotes del proyecto" className="overflow-hidden rounded-3xl border border-line bg-white shadow-soft">
          <PlanToolbar lots={project.lots} visible={visible} view={view} hasPlan={Boolean(project.plan)} onToggle={toggle} onPick={pick} onView={(next) => update('vista', next === 'lista' ? 'lista' : null)} />

          {view === 'plano' && project.plan ? (
            <div ref={map} className="relative h-[64dvh] min-h-[470px] lg:h-[74dvh] lg:min-h-[600px]">
              <PlanCanvas
                ref={canvas}
                plan={project.plan}
                lots={project.lots}
                selectedCode={selected?.code ?? null}
                visible={visible}
                insets={insetsForSelection(selected !== null, isDesktop)}
                onSelect={select}
                onClear={clear}
              />
              {!selected && (
                <p className="pointer-events-none absolute left-1/2 top-3 z-10 w-max max-w-[calc(100%-1.5rem)] -translate-x-1/2 rounded-md bg-navy/90 px-4 py-2 text-xs font-bold text-white shadow-soft">
                  Toca un lote para ver sus datos
                </p>
              )}
              {sheet}
            </div>
          ) : (
            <>
              <LotList lots={project.lots} visible={visible} selectedCode={selected?.code ?? null} onSelect={(lot) => update('lote', lot.code)} />
              {sheet}
            </>
          )}
        </section>
      </div>
    </>
  )
}
