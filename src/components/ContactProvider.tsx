import { MessageCircle, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { useContent } from '../content'
import { formatArea, formatBob } from '../lib/format'
import { contactMessage, whatsappUrl } from '../lib/whatsapp'
import { AdvisorAvatar } from './AdvisorAvatar'
import { ContactContext, type ContactSubject } from './contact-context'

/** Un solo diálogo para "contactar asesor" desde cualquier parte del sitio. */
export function ContactProvider({ children }: { children: ReactNode }) {
  const [subject, setSubject] = useState<ContactSubject | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const { brand, advisors } = useContent()
  const open = useCallback((next: ContactSubject = {}) => setSubject(next), [])

  useEffect(() => {
    if (subject && !dialog.current?.open) dialog.current?.showModal()
  }, [subject])

  const message = subject ? contactMessage(subject.project, subject.lot) : ''

  return (
    <ContactContext.Provider value={open}>
      {children}
      {subject && (
        <dialog
          ref={dialog}
          aria-labelledby="contact-title"
          onClose={() => setSubject(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close()
          }}
          className="m-auto mb-0 w-full max-w-md rounded-t-3xl bg-white p-0 text-ink shadow-lift backdrop:bg-navy-950/60 backdrop:backdrop-blur-sm sm:mb-auto sm:rounded-3xl"
        >
          <div className="rise p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">Contacto</p>
                <h2 id="contact-title" className="mt-2 text-2xl font-bold text-navy">
                  Habla con un asesor
                </h2>
              </div>
              <button type="button" aria-label="Cerrar" onClick={() => dialog.current?.close()} className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full bg-snow text-muted transition hover:bg-line hover:text-navy">
                <X size={18} />
              </button>
            </div>

            {subject.lot && (
              <p className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-sky-soft px-4 py-3 text-sm">
                <span className="font-bold text-navy">
                  Lote {subject.lot.code} · {formatArea(subject.lot.area)}
                </span>
                <span className="font-display text-base font-bold text-blue">{formatBob(subject.lot.priceBob)}</span>
              </p>
            )}
            <p className="mt-3 rounded-2xl border border-dashed border-line px-4 py-3 text-sm italic leading-relaxed text-muted">“{message}”</p>

            {advisors.length === 0 && (
              <a href={whatsappUrl(message)} target="_blank" rel="noreferrer" className="btn btn-red mt-4 w-full">
                <MessageCircle size={17} />
                Escribir por WhatsApp
              </a>
            )}
            <ul className="mt-4 space-y-2">
              {advisors.map((advisor) => (
                <li key={advisor.id}>
                  <a
                    href={whatsappUrl(message, advisor.whatsapp || brand.whatsapp)}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 rounded-2xl border border-line p-3 transition hover:border-blue/40 hover:bg-snow"
                  >
                    <AdvisorAvatar advisor={advisor} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-bold text-navy">{advisor.name}</span>
                      <span className="block truncate text-xs text-muted">{advisor.specialty}</span>
                    </span>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#e6f8ee] text-[#128c4a] transition group-hover:bg-[#1fae5b] group-hover:text-white">
                      <MessageCircle size={18} />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </dialog>
      )}
    </ContactContext.Provider>
  )
}
