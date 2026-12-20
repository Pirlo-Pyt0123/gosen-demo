import { Pencil, Plus } from 'lucide-react'
import { useState } from 'react'
import { newId, removeFaq, saveFaq, useContent } from '../content'
import type { Faq } from '../data/faqs'
import { DeleteButton, Drawer, Field, INPUT, PageTitle, TEXTAREA } from './ui'

function FaqForm({ faq, onClose }: { faq: Faq; onClose: () => void }) {
  const [draft, setDraft] = useState(faq)

  return (
    <Drawer title={faq.question ? 'Editar pregunta' : 'Nueva pregunta'} onClose={onClose} onSubmit={() => (saveFaq(draft), onClose())}>
      <Field label="Pregunta">
        <input required className={INPUT} value={draft.question} onChange={(event) => setDraft({ ...draft, question: event.target.value })} />
      </Field>
      <Field label="Respuesta">
        <textarea required className={`${TEXTAREA} min-h-36`} value={draft.answer} onChange={(event) => setDraft({ ...draft, answer: event.target.value })} />
      </Field>
    </Drawer>
  )
}

export default function Faqs() {
  const { faqs } = useContent()
  const [editing, setEditing] = useState<Faq | null>(null)

  return (
    <>
      <PageTitle
        title="Preguntas frecuentes"
        text="Aparecen al final de la página de inicio."
        action={
          <button type="button" onClick={() => setEditing({ id: newId('faq'), question: '', answer: '' })} className="btn btn-red">
            <Plus size={18} />
            Nueva pregunta
          </button>
        }
      />

      {faqs.length === 0 && <p className="rounded-3xl border border-dashed border-line p-10 text-center text-muted">Todavía no hay preguntas.</p>}

      <ul className="space-y-3">
        {faqs.map((faq) => (
          <li key={faq.id} className="flex flex-col gap-4 rounded-3xl border border-line bg-white p-5 shadow-soft sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <h2 className="font-bold text-navy">{faq.question}</h2>
              <p className="mt-1 text-sm text-muted">{faq.answer}</p>
            </div>
            <div className="flex shrink-0 justify-end gap-2">
              <button type="button" onClick={() => setEditing(faq)} className="btn btn-line h-10">
                <Pencil size={16} />
                Editar
              </button>
              <DeleteButton label={`Eliminar: ${faq.question}`} onDelete={() => removeFaq(faq.id)} />
            </div>
          </li>
        ))}
      </ul>

      {editing && <FaqForm faq={editing} onClose={() => setEditing(null)} />}
    </>
  )
}
