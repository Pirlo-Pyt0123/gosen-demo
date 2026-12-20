import { MessageCircle } from 'lucide-react'
import { useContent } from '../../content'
import type { Advisor } from '../../data/advisors'
import { useReveal } from '../../lib/use-reveal'
import { contactMessage, whatsappUrl } from '../../lib/whatsapp'
import { AdvisorAvatar } from '../AdvisorAvatar'
import { SectionTitle } from './SectionTitle'

function AdvisorCard({ advisor, index }: { advisor: Advisor; index: number }) {
  const reveal = useReveal<HTMLLIElement>()
  const { brand } = useContent()
  return (
    <li ref={reveal} className="reveal" style={{ transitionDelay: `${index * 110}ms` }}>
      <div className="flex h-full flex-col items-center rounded-3xl border border-line bg-white px-6 pb-6 pt-9 text-center shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
        <span className="rounded-full bg-white p-1.5 ring-2 ring-sky/60">
          <AdvisorAvatar advisor={advisor} className="h-24 w-24 text-2xl" />
        </span>
        <h3 className="mt-5 text-xl font-bold text-navy">{advisor.name}</h3>
        <p className="mt-0.5 text-xs font-bold uppercase tracking-widest text-red">{advisor.role}</p>
        <p className="mb-6 mt-3 text-sm text-muted">{advisor.specialty}</p>
        <a href={whatsappUrl(contactMessage(), advisor.whatsapp || brand.whatsapp)} target="_blank" rel="noreferrer" className="btn btn-line mt-auto w-full">
          <MessageCircle size={17} className="text-[#1fae5b]" />
          Escribir por WhatsApp
        </a>
      </div>
    </li>
  )
}

export function Advisors() {
  const { advisors } = useContent()
  if (advisors.length === 0) return null

  return (
    <section id="asesores" className="bg-snow py-20 sm:py-28">
      <div className="shell">
        <SectionTitle eyebrow="Asesores" title="Personas que te acompañan" text="Elige con quién conversar. Te ayudan a encontrar el lote y el plan que te convienen." />
        <ul className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {advisors.map((advisor, index) => (
            <AdvisorCard key={advisor.id} advisor={advisor} index={index} />
          ))}
        </ul>
      </div>
    </section>
  )
}
