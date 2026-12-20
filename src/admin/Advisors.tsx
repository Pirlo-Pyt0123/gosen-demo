import { Pencil, Plus } from 'lucide-react'
import { useState } from 'react'
import { AdvisorAvatar } from '../components/AdvisorAvatar'
import { newId, removeAdvisor, saveAdvisor, useContent } from '../content'
import type { Advisor } from '../data/advisors'
import { DeleteButton, Drawer, Field, INPUT, PageTitle } from './ui'

const TONES: [Advisor['tone'], string, string][] = [
  ['red', 'Rojo', 'bg-red'],
  ['blue', 'Azul', 'bg-blue'],
  ['navy', 'Azul oscuro', 'bg-navy'],
]

function AdvisorForm({ advisor, onClose }: { advisor: Advisor; onClose: () => void }) {
  const [draft, setDraft] = useState(advisor)
  const change = (patch: Partial<Advisor>) => setDraft((current) => ({ ...current, ...patch }))

  return (
    <Drawer title={advisor.name ? 'Editar asesor' : 'Nuevo asesor'} onClose={onClose} onSubmit={() => (saveAdvisor(draft), onClose())}>
      <Field label="Nombre">
        <input required className={INPUT} value={draft.name} onChange={(event) => change({ name: event.target.value })} />
      </Field>
      <Field label="Cargo">
        <input required className={INPUT} value={draft.role} onChange={(event) => change({ role: event.target.value })} />
      </Field>
      <Field label="En qué ayuda">
        <input className={INPUT} value={draft.specialty} onChange={(event) => change({ specialty: event.target.value })} />
      </Field>
      <Field label="WhatsApp con código de país">
        <input className={INPUT} inputMode="tel" placeholder="59170000000" value={draft.whatsapp} onChange={(event) => change({ whatsapp: event.target.value.replace(/\D/g, '') })} />
      </Field>
      <div role="group" aria-label="Color" className="flex gap-3">
        {TONES.map(([tone, label, color]) => (
          <button key={tone} type="button" aria-label={label} aria-pressed={draft.tone === tone} onClick={() => change({ tone: tone })} className={`h-10 w-10 cursor-pointer rounded-full ${color} ${draft.tone === tone ? 'ring-4 ring-sky' : ''}`} />
        ))}
      </div>
    </Drawer>
  )
}

export default function Advisors() {
  const { advisors } = useContent()
  const [editing, setEditing] = useState<Advisor | null>(null)

  return (
    <>
      <PageTitle
        title="Asesores"
        text="Las personas que aparecen en el sitio y reciben los mensajes."
        action={
          <button type="button" onClick={() => setEditing({ id: newId('asesor'), name: '', role: 'Asesor comercial', specialty: '', whatsapp: '', tone: 'blue' })} className="btn btn-red">
            <Plus size={18} />
            Nuevo asesor
          </button>
        }
      />

      {advisors.length === 0 && <p className="rounded-3xl border border-dashed border-line p-10 text-center text-muted">Todavía no hay asesores.</p>}

      <ul className="grid gap-4 md:grid-cols-2">
        {advisors.map((advisor) => (
          <li key={advisor.id} className="rounded-3xl border border-line bg-white p-5 shadow-soft">
            <div className="flex items-center gap-4">
              <AdvisorAvatar advisor={advisor} className="h-14 w-14 text-base" />
              <div className="min-w-0">
                <h2 className="truncate text-lg font-bold text-navy">{advisor.name}</h2>
                <p className="truncate text-sm text-muted">{advisor.role}</p>
                <p className="truncate text-xs text-muted">{advisor.whatsapp ? `+${advisor.whatsapp}` : 'Sin número de WhatsApp'}</p>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button type="button" onClick={() => setEditing(advisor)} className="btn btn-line h-10 flex-1">
                <Pencil size={16} />
                Editar
              </button>
              <DeleteButton label={`Eliminar a ${advisor.name}`} onDelete={() => removeAdvisor(advisor.id)} />
            </div>
          </li>
        ))}
      </ul>

      {editing && <AdvisorForm advisor={editing} onClose={() => setEditing(null)} />}
    </>
  )
}
