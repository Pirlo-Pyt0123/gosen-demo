import { ArrowUpRight, Map, MapPin, Rows3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatArea, formatBob } from '../lib/format'
import { projectFigures } from '../lib/lots'
import { useReveal } from '../lib/use-reveal'
import type { Project } from '../types'
import { ProjectArt } from './ProjectArt'

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reveal = useReveal<HTMLDivElement>()
  const figures = projectFigures(project)

  return (
    <div ref={reveal} className="reveal h-full" style={{ transitionDelay: `${index * 110}ms` }}>
      <Link
        to={`/proyectos/${project.id}`}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-lift focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
      >
        <div className="relative h-56 overflow-hidden bg-linear-to-br from-sky-soft via-snow to-white">
          <ProjectArt project={project} className="absolute inset-0 h-full w-full p-6 transition duration-500 group-hover:scale-105" />
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-navy shadow-soft backdrop-blur">
            {project.plan ? <Map size={14} className="text-red" /> : <Rows3 size={14} className="text-red" />}
            {project.plan ? 'Plano interactivo' : 'Lista de lotes'}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-muted">
            <MapPin size={14} className="text-blue" />
            {project.zone}
          </p>
          <h3 className="mt-2 text-2xl font-bold text-navy">{project.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>

          <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-5">
            <div>
              <dt className="text-xs text-muted">Disponibles</dt>
              <dd className="font-display text-xl font-bold text-blue">
                {figures.available} <span className="text-sm font-semibold text-muted">de {figures.total}</span>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted">{figures.areaFrom ? `Desde ${formatArea(figures.areaFrom)}` : 'Precio'}</dt>
              <dd className="font-display text-xl font-bold text-navy">{figures.priceFrom ? formatBob(figures.priceFrom) : figures.total ? 'Agotado' : 'Próximamente'}</dd>
            </div>
          </dl>

          <span className="mt-auto flex items-center justify-between pt-6 text-sm font-bold text-red">
            Ver lotes
            <span className="grid h-10 w-10 place-items-center rounded-full bg-red-soft transition group-hover:bg-red group-hover:text-white">
              <ArrowUpRight size={18} />
            </span>
          </span>
        </div>
      </Link>
    </div>
  )
}
