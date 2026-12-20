import { Check } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { saveBrand, useContent } from '../content'
import type { Brand } from '../data/brand'
import { Field, ImageField, INPUT, PageTitle, Panel, TEXTAREA } from './ui'

const GROUPS: { title: string; fields: [keyof Brand, string][] }[] = [
  { title: 'Marca', fields: [['prefix', 'Antes del nombre'], ['name', 'Nombre'], ['tagline', 'Lema']] },
  { title: 'Portada', fields: [['heroStart', 'Título: inicio'], ['heroHighlight', 'Título: centro'], ['heroEnd', 'Título: final'], ['heroText', 'Texto de portada']] },
  { title: 'Contacto', fields: [['whatsapp', 'WhatsApp general, con código de país'], ['phoneLabel', 'Teléfono que se muestra'], ['email', 'Correo'], ['city', 'Ciudad'], ['schedule', 'Horario']] },
]

export default function Site() {
  const { brand } = useContent()
  const [draft, setDraft] = useState(brand)
  const dirty = JSON.stringify(draft) !== JSON.stringify(brand)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    saveBrand(draft)
  }

  const change = (key: keyof Brand, value: string) => setDraft((current) => ({ ...current, [key]: key === 'whatsapp' ? value.replace(/\D/g, '') : value }))

  return (
    <>
      <PageTitle title="Datos del sitio" text="Nombre, textos de la portada y contacto." />
      <form onSubmit={submit} className="space-y-4">
        {GROUPS.map((group) => (
          <Panel key={group.title}>
            <h2 className="mb-4 text-lg font-bold text-navy">{group.title}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {group.fields.map(([key, label]) => (
                <div key={key} className={key === 'heroText' ? 'sm:col-span-2' : ''}>
                  <Field label={label}>
                    {key === 'heroText' ? (
                      <textarea className={TEXTAREA} value={draft[key]} onChange={(event) => change(key, event.target.value)} />
                    ) : (
                      <input className={INPUT} required={key === 'name'} value={draft[key]} onChange={(event) => change(key, event.target.value)} />
                    )}
                  </Field>
                </div>
              ))}
              {group.title === 'Portada' && (
                <div className="sm:col-span-2">
                  <ImageField label="Foto de la portada" value={draft.heroImage} onChange={(image) => change('heroImage', image)} />
                </div>
              )}
            </div>
          </Panel>
        ))}
        <button type="submit" disabled={!dirty} className="btn btn-red sticky bottom-20 h-13 w-full text-base disabled:bg-none disabled:bg-navy disabled:shadow-none lg:bottom-4">
          {dirty ? (
            'Guardar cambios'
          ) : (
            <>
              <Check size={18} />
              Sin cambios pendientes
            </>
          )}
        </button>
      </form>
    </>
  )
}
