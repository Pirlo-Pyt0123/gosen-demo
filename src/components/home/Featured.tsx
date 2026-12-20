import { Link } from 'react-router-dom'
import { useProjects } from '../../content'
import { ProjectCard } from '../ProjectCard'
import { SectionTitle } from './SectionTitle'

export function Featured() {
  const projects = useProjects()
  if (projects.length === 0) return null

  return (
    <section id="proyectos" className="py-20 sm:py-24">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle eyebrow="Proyectos" title="Elige dónde quieres crecer" text="Cada proyecto muestra sus lotes libres, sus precios y sus medidas." />
          <Link to="/proyectos" className="btn btn-line">
            Ver todos los proyectos
          </Link>
        </div>
        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
