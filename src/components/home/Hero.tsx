import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useContent, useProjects } from '../../content'
import { formatBob } from '../../lib/format'
import { projectFigures } from '../../lib/lots'
import { useContact } from '../contact-context'

export function Hero() {
  const contact = useContact()
  const { brand } = useContent()
  const projects = useProjects()
  const featured = projects[0]
  const figures = projects.map(projectFigures)
  const available = figures.reduce((sum, item) => sum + item.available, 0)
  const priceFrom = Math.min(...figures.map((item) => item.priceFrom ?? Infinity))

  return (
    <section>
      <div className="relative isolate flex min-h-[34rem] items-end bg-navy-950 sm:items-center lg:min-h-[calc(100svh-13rem)]">
        {brand.heroImage && <img src={brand.heroImage} alt="" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" />}
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950/95 via-navy-950/65 to-navy-950/25 sm:bg-linear-to-r sm:from-navy-950/90 sm:via-navy-950/55 sm:to-transparent" />

        <div className="shell rise py-12 sm:py-20">
          <p className="border-l-4 border-red pl-3 text-xs font-bold uppercase tracking-[0.18em] text-white">{brand.tagline}</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.08] text-white sm:text-6xl">
            {brand.heroStart} {brand.heroHighlight}, {brand.heroEnd}
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed text-white/85 sm:text-lg">{brand.heroText}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to={featured ? `/proyectos/${featured.id}` : '/proyectos'} className="btn btn-red h-13 px-8 text-base">
              Ver lotes disponibles
            </Link>
            <button type="button" onClick={() => contact()} className="btn btn-ghost h-13 px-8 text-base">
              Hablar con un asesor
            </button>
          </div>
        </div>
      </div>

      <div className="border-b border-line bg-white">
        <div className="shell grid grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_1.6fr]">
          {[
            [String(projects.length), 'Proyectos'],
            [String(available), 'Lotes disponibles'],
            [Number.isFinite(priceFrom) ? formatBob(priceFrom) : '—', 'Desde'],
          ].map(([value, label]) => (
            <div key={label} className="border-r border-line py-5 pr-2 sm:py-6 [&:not(:first-child)]:pl-3 sm:[&:not(:first-child)]:pl-8 [&:nth-child(3)]:border-r-0 lg:[&:nth-child(3)]:border-r">
              <p className="whitespace-nowrap font-display text-lg font-bold text-navy sm:text-3xl">{value}</p>
              <p className="mt-0.5 text-xs text-muted sm:text-sm">{label}</p>
            </div>
          ))}
          {featured && (
            <Link to={`/proyectos/${featured.id}`} className="group col-span-3 flex items-center justify-between gap-4 border-t border-line py-5 lg:col-span-1 lg:border-t-0 lg:pl-8">
              <span>
                <span className="block text-xs text-muted sm:text-sm">{featured.plan ? 'Elige en el plano' : 'Proyecto destacado'}</span>
                <span className="block font-display text-lg font-bold text-navy group-hover:text-red">{featured.name}</span>
              </span>
              <ArrowRight size={22} className="text-red transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
