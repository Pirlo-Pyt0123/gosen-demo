import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatBob } from '../lib/format'
import { projectFigures } from '../lib/lots'
import type { Project } from '../types'
import { ProjectArt } from './ProjectArt'

export function ProjectCard({ project }: { project: Project }) {
  const figures = projectFigures(project)

  return (
    <Link to={`/proyectos/${project.id}`} className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue">
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-snow">
        {project.image ? (
          <img src={project.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        ) : (
          <ProjectArt project={project} className="h-full w-full p-6" />
        )}
        {project.plan && <span className="absolute left-0 top-4 bg-navy px-3 py-1.5 text-xs font-bold text-white">Plano interactivo</span>}
      </div>

      <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-muted">{project.zone}</p>
      <h3 className="mt-1.5 text-2xl font-bold text-navy group-hover:text-blue">{project.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>

      <div className="mt-auto pt-5">
        <div className="flex items-end justify-between gap-4 border-t border-line pt-4">
          <p className="text-sm text-muted">
            <span className="block">
              {figures.available} de {figures.total} disponibles
            </span>
            <span className="font-display text-xl font-bold text-navy">{figures.priceFrom ? `Desde ${formatBob(figures.priceFrom)}` : figures.total ? 'Agotado' : 'Próximamente'}</span>
          </p>
          <span className="flex items-center gap-1.5 pb-0.5 text-sm font-bold text-red">
            Ver lotes
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  )
}
