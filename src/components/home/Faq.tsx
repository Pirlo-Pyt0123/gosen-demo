import { Plus } from 'lucide-react'
import { useContent } from '../../content'
import { SectionTitle } from './SectionTitle'

export function Faq() {
  const { faqs } = useContent()
  if (faqs.length === 0) return null

  return (
    <section id="preguntas" className="border-t border-line py-20 sm:py-24">
      <div className="shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <SectionTitle eyebrow="Preguntas" title="Lo que casi todos quieren saber" />
        <div className="border-t border-line">
          {faqs.map((faq, index) => (
            <details key={faq.id} name="preguntas" open={index === 0} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-lg font-semibold text-navy [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Plus size={20} className="shrink-0 text-red transition-transform group-open:rotate-45" />
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
