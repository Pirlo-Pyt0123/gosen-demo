import { MessageCircle } from 'lucide-react'
import { useContent } from '../../content'
import { contactMessage, whatsappUrl } from '../../lib/whatsapp'
import { AdvisorAvatar } from '../AdvisorAvatar'
import { SectionTitle } from './SectionTitle'

export function Advisors() {
  const { advisors, brand } = useContent()
  if (advisors.length === 0) return null

  return (
    <section id="asesores" className="py-20 sm:py-24">
      <div className="shell">
        <SectionTitle eyebrow="Asesores" title="Personas que te acompañan" text="Elige con quién conversar. Te ayudan a encontrar el lote y el plan que te convienen." />
        <ul className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {advisors.map((advisor) => (
            <li key={advisor.id} className="flex gap-5 border-t-2 border-navy pt-6">
              <AdvisorAvatar advisor={advisor} className="h-16 w-16 text-lg" />
              <div>
                <h3 className="text-lg font-bold text-navy">{advisor.name}</h3>
                <p className="text-sm font-semibold text-blue">{advisor.role}</p>
                <p className="mt-2 text-sm text-muted">{advisor.specialty}</p>
                <a href={whatsappUrl(contactMessage(), advisor.whatsapp || brand.whatsapp)} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-red hover:text-red-dark">
                  <MessageCircle size={16} />
                  Escribir por WhatsApp
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
