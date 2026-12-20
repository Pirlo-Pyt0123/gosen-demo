import { useEffect } from 'react'
import { ProjectCard } from '../components/ProjectCard'
import { Ribbons } from '../components/Ribbons'
import { useProjects } from '../content'

export default function Projects() {
  const projects = useProjects()
  useEffect(() => window.scrollTo({ top: 0 }), [])

  return (
    <>
      <section className="relative isolate overflow-hidden bg-linear-to-br from-navy to-navy-950 py-16 sm:py-24">
        <Ribbons className="-right-6 -top-6 -z-10 h-72 w-72 sm:h-[420px] sm:w-[420px]" />
        <div className="shell rise">
          <p className="eyebrow">Proyectos</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-extrabold leading-tight text-white sm:text-6xl">Encuentra tu lugar</h1>
          <p className="mt-4 max-w-xl text-white/70 sm:text-lg">Entra a un proyecto para ver sus lotes, precios y medidas.</p>
        </div>
      </section>

      <div className="shell grid gap-7 py-14 sm:py-20 md:grid-cols-2 lg:grid-cols-3">
        {projects.length === 0 && <p className="col-span-full text-center text-muted">Pronto publicaremos nuevos proyectos.</p>}
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </>
  )
}
