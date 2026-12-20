import { Link } from 'react-router-dom'
import { useProjects } from '../../content'
import { useContact } from '../contact-context'

export function ContactBand() {
  const contact = useContact()
  const first = useProjects()[0]

  return (
    <section id="contacto" className="relative isolate bg-navy-950">
      <img src="img/noche.webp" alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy-950/95 via-navy-950/75 to-navy-950/35" />
      <div className="shell py-20 sm:py-28">
        <h2 className="max-w-xl text-3xl font-bold leading-tight text-white sm:text-5xl">Empecemos a crecer juntos</h2>
        <p className="mt-4 max-w-md leading-relaxed text-white/80">Cuéntanos qué terreno buscas y un asesor te responde.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={() => contact()} className="btn btn-red h-13 px-8 text-base">
            Escribir a un asesor
          </button>
          <Link to={first ? `/proyectos/${first.id}` : '/proyectos'} className="btn btn-ghost h-13 px-8 text-base">
            {first?.plan ? 'Explorar el plano' : 'Ver proyectos'}
          </Link>
        </div>
      </div>
    </section>
  )
}
