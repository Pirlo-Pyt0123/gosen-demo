import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useContent, useProjects } from '../content'
import { DEMO_NOTICE } from '../data/brand'
import { Logo } from './Logo'

export function Footer() {
  const { brand } = useContent()
  const projects = useProjects()
  return (
    <footer className="bg-navy-950 text-white">
      <div className="h-1.5 bg-linear-to-r from-blue via-white to-red" />
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">Terrenos en cuotas, con el plano a la vista y un asesor que te acompaña hasta tu lote.</p>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-sky">Proyectos</h2>
          <ul className="mt-4 space-y-2.5">
            {projects.map((project) => (
              <li key={project.id}>
                <Link to={`/proyectos/${project.id}`} className="text-sm text-white/75 transition hover:text-white">
                  {project.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-sky">Contacto</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            {[
              [Phone, brand.phoneLabel],
              [Mail, brand.email],
              [MapPin, brand.city],
              [Clock, brand.schedule],
            ].filter(([, text]) => text).map(([Icon, text]) => {
              const Glyph = Icon as typeof Phone
              return (
                <li key={text as string} className="flex items-center gap-3">
                  <Glyph size={16} className="shrink-0 text-red" />
                  {text as string}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="shell flex flex-wrap items-center justify-between gap-3 py-5 text-xs text-white/50">
          <p>{DEMO_NOTICE}</p>
          <Link to="/admin" className="font-bold text-white/70 transition hover:text-white">
            Panel de administración
          </Link>
        </div>
      </div>
    </footer>
  )
}
