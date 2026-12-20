import { SectionTitle } from './SectionTitle'

const STEPS = [
  { title: 'Elige tu lote', text: 'Explora el plano y toca el terreno que te guste para ver medidas y precio.' },
  { title: 'Habla con un asesor', text: 'Un mensaje por WhatsApp con tu lote ya indicado. Resuelven tus dudas y agendan la visita.' },
  { title: 'Reserva y firma', text: 'Aseguras el lote con tu reserva y acuerdas la cuota inicial y las mensualidades.' },
  { title: 'Paga y construye', text: 'Avanzas cuota a cuota hasta que el terreno sea completamente tuyo.' },
]

export function Steps() {
  return (
    <section id="como-comprar" className="bg-snow">
      <div className="grid lg:grid-cols-2">
        <img src="img/planos.webp" alt="" loading="lazy" className="h-64 w-full object-cover sm:h-96 lg:h-full" />
        <div className="px-5 py-16 sm:px-12 sm:py-20 lg:max-w-2xl lg:px-16">
          <SectionTitle eyebrow="Cómo comprar" title="Cuatro pasos hasta tu terreno" />
          <ol className="mt-10 border-t border-line">
            {STEPS.map((step, index) => (
              <li key={step.title} className="flex gap-5 border-b border-line py-6 sm:gap-8">
                <span className="font-display text-2xl font-bold text-red">{String(index + 1).padStart(2, '0')}</span>
                <span>
                  <h3 className="text-lg font-bold text-navy">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
