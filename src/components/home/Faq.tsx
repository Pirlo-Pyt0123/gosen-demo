import { Plus } from 'lucide-react'
import { useContent } from '../../content'
import { SectionTitle } from './SectionTitle'

export function Faq() {
  const { faqs } = useContent()
  if (faqs.length === 0) return null

  return (
    <section id="preguntas" className="py-20 sm:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <SectionTitle eyebrow="Preguntas" title="Lo que casi todos quieren saber" />
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <details key={faq.id} name="preguntas" open={index === 0} className="group rounded-2xl border border-line bg-white px-6 transition open:border-sky open:bg-snow open:shadow-soft">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-lg font-bold text-navy [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sky-soft text-blue transition group-open:rotate-45 group-open:bg-red group-open:text-white">
                  <Plus size={18} />
                </span>
              </summary>
              <p className="pb-6 text-sm leading-relaxed text-muted sm:text-base">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
