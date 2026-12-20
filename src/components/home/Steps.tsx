import { FileSignature, House, MapPinned, MessagesSquare } from 'lucide-react'
import { useReveal } from '../../lib/use-reveal'
import { Ribbons } from '../Ribbons'
import { SectionTitle } from './SectionTitle'

const STEPS = [
  { icon: MapPinned, title: 'Elige tu lote', text: 'Explora el plano y toca el terreno que te guste para ver medidas y precio.' },
  { icon: MessagesSquare, title: 'Habla con un asesor', text: 'Un mensaje por WhatsApp con tu lote ya indicado. Resuelven tus dudas y agendan visita.' },
  { icon: FileSignature, title: 'Reserva y firma', text: 'Aseguras el lote con tu reserva y acuerdas la cuota inicial y las mensualidades.' },
  { icon: House, title: 'Paga y construye', text: 'Avanzas cuota a cuota hasta que el terreno sea completamente tuyo.' },
]

function Step({ step, index }: { step: (typeof STEPS)[number]; index: number }) {
  const reveal = useReveal<HTMLLIElement>()
  const Icon = step.icon
  return (
    <li ref={reveal} className="reveal group relative rounded-3xl border border-white/12 bg-white/[0.06] p-7 backdrop-blur-sm transition-colors hover:bg-white/[0.11]" style={{ transitionDelay: `${index * 110}ms` }}>
      <span className="absolute right-6 top-4 font-display text-6xl font-extrabold text-white/10">{index + 1}</span>
      <span className={`grid h-14 w-14 place-items-center rounded-2xl shadow-lg transition group-hover:-rotate-6 ${index % 2 ? 'bg-white text-red' : 'bg-red text-white'}`}>
        <Icon size={26} />
      </span>
      <h3 className="mt-6 text-xl font-bold text-white">{step.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-white/70">{step.text}</p>
    </li>
  )
}

export function Steps() {
  return (
    <section id="como-comprar" className="relative isolate overflow-hidden bg-linear-to-br from-navy via-[#0a2a5c] to-navy-950 py-20 sm:py-28">
      <Ribbons className="-right-8 -top-8 -z-10 h-64 w-64 opacity-70 sm:h-[360px] sm:w-[360px]" />
      <div className="shell">
        <SectionTitle light eyebrow="Cómo comprar" title="Cuatro pasos hasta tu terreno" />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <Step key={step.title} step={step} index={index} />
          ))}
        </ol>
      </div>
    </section>
  )
}
