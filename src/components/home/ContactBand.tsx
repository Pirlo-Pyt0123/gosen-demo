import { MapPinned, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useProjects } from '../../content'
import { useReveal } from '../../lib/use-reveal'
import { useContact } from '../contact-context'
import { Mark } from '../Logo'
import { Ribbons } from '../Ribbons'

export function ContactBand() {
  const contact = useContact()
  const first = useProjects()[0]
  const reveal = useReveal<HTMLDivElement>()

  return (
    <section id="contacto" className="shell pb-20 sm:pb-28">
      <div ref={reveal} className="reveal relative isolate overflow-hidden rounded-[2.5rem] border border-line bg-linear-to-br from-white via-snow to-sky-soft px-6 py-16 text-center shadow-lift sm:px-12">
        <Ribbons className="-right-4 -top-4 -z-10 h-44 w-44 sm:h-80 sm:w-80" />
        <Ribbons className="-bottom-4 -left-4 -z-10 h-44 w-44 rotate-180 sm:h-80 sm:w-80" />
        <Mark className="spin-slow mx-auto h-20 w-20" />
        <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-extrabold leading-tight text-navy sm:text-5xl">Empecemos a crecer juntos</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted sm:text-lg">Cuéntanos qué terreno buscas y un asesor te responde.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={() => contact()} className="btn btn-red h-14 px-8 text-base">
            <MessageCircle size={19} />
            Escribir a un asesor
          </button>
          <Link to={first ? `/proyectos/${first.id}` : '/proyectos'} className="btn btn-line h-14 px-8 text-base">
            <MapPinned size={19} />
            {first?.plan ? 'Explorar el plano' : 'Ver proyectos'}
          </Link>
        </div>
      </div>
    </section>
  )
}
