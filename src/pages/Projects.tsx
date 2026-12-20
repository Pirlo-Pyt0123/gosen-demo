import { useEffect } from 'react'
import { ProjectCard } from '../components/ProjectCard'
import { useProjects } from '../content'

export default function Projects() {
  const projects = useProjects()
  useEffect(() => window.scrollTo({ top: 0 }), [])

  return (
    <>
      <section className="relative isolate bg-navy-950">
        <img src="img/barrio.webp" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-navy-950/75" />
        <div className="shell rise py-16 sm:py-24">
          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl">Encuentra tu lugar</h1>
          <p className="mt-3 max-w-xl text-white/80 sm:text-lg">Entra a un proyecto para ver sus lotes, precios y medidas.</p>
        </div>
      </section>

      <div className="shell grid gap-x-8 gap-y-14 py-14 sm:py-20 md:grid-cols-2 lg:grid-cols-3">
        {projects.length === 0 && <p className="col-span-full text-center text-muted">Pronto publicaremos nuevos proyectos.</p>}
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </>
  )
}
