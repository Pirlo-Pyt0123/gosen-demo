import { Eye, EyeOff, LayoutGrid, Pencil, Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ProjectArt } from '../components/ProjectArt'
import { newId, removeProject, saveProject, useContent } from '../content'
import { projectFigures } from '../lib/lots'
import type { Project } from '../types'
import { DeleteButton, Drawer, Field, ImageField, INPUT, PageTitle, PlanButton, TEXTAREA } from './ui'

const emptyProject = (): Project => ({ id: newId('proyecto'), name: '', zone: '', summary: '', description: '', features: ['Plan en cuotas'], initialFrom: 10, months: 36, lots: [] })

function ProjectForm({ project, onClose }: { project: Project; onClose: () => void }) {
  const [draft, setDraft] = useState(project)
  const [features, setFeatures] = useState(project.features.join('\n'))
  const change = (patch: Partial<Project>) => setDraft((current) => ({ ...current, ...patch }))

  const submit = () => {
    saveProject({ ...draft, features: features.split('\n').map((item) => item.trim()).filter(Boolean) })
    onClose()
  }

  return (
    <Drawer title={project.name ? 'Editar proyecto' : 'Nuevo proyecto'} onClose={onClose} onSubmit={submit}>
      <ImageField label="Foto de portada" value={draft.image} onChange={(image) => change({ image: image })} />
      <Field label="Nombre">
        <input required className={INPUT} value={draft.name} onChange={(event) => change({ name: event.target.value })} />
      </Field>
      <Field label="Zona">
        <input required className={INPUT} value={draft.zone} onChange={(event) => change({ zone: event.target.value })} />
      </Field>
      <Field label="Resumen (se ve en la tarjeta)">
        <input className={INPUT} value={draft.summary} onChange={(event) => change({ summary: event.target.value })} />
      </Field>
      <Field label="Descripción">
        <textarea className={TEXTAREA} value={draft.description} onChange={(event) => change({ description: event.target.value })} />
      </Field>
      <Field label="Características (una por línea)">
        <textarea className={TEXTAREA} value={features} onChange={(event) => setFeatures(event.target.value)} />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Cuota inicial desde (%)">
          <input required className={INPUT} type="number" min="0" max="100" value={draft.initialFrom} onChange={(event) => change({ initialFrom: Number(event.target.value) })} />
        </Field>
        <Field label="Plazo máximo (meses)">
          <input required className={INPUT} type="number" min="1" value={draft.months} onChange={(event) => change({ months: Number(event.target.value) })} />
        </Field>
      </div>
      <label className="flex cursor-pointer items-center gap-3 rounded-2xl bg-snow px-4 py-3 text-sm font-bold text-navy">
        <input type="checkbox" className="h-5 w-5 accent-blue" checked={!draft.hidden} onChange={(event) => change({ hidden: !event.target.checked })} />
        Visible en el sitio
      </label>
      {!draft.plan && <PlanButton />}
    </Drawer>
  )
}

export default function Projects() {
  const { projects } = useContent()
  const [editing, setEditing] = useState<Project | null>(null)

  return (
    <>
      <PageTitle
        title="Proyectos"
        text="Lo que ves aquí es lo que el visitante encuentra en el sitio."
        action={
          <button type="button" onClick={() => setEditing(emptyProject())} className="btn btn-red">
            <Plus size={18} />
            Nuevo proyecto
          </button>
        }
      />

      {projects.length === 0 && <p className="rounded-3xl border border-dashed border-line p-10 text-center text-muted">Todavía no hay proyectos.</p>}

      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => {
          const figures = projectFigures(project)
          return (
            <li key={project.id} className="flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-soft">
              <div className={`relative h-40 overflow-hidden bg-snow ${project.hidden ? 'opacity-45 grayscale' : ''}`}>
                {project.image ? <img src={project.image} alt="" className="h-full w-full object-cover" /> : <ProjectArt project={project} className="absolute inset-0 h-full w-full p-4" />}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="text-xl font-bold text-navy">{project.name}</h2>
                <p className="text-sm text-muted">
                  {project.zone} · {figures.total} lotes, {figures.available} disponibles
                </p>
                {project.hidden && <p className="mt-2 text-xs font-extrabold uppercase tracking-widest text-red">Oculto en el sitio</p>}

                <Link to={`/admin/proyectos/${project.id}`} className="btn mt-4 w-full bg-navy text-white hover:bg-blue">
                  <LayoutGrid size={17} />
                  Gestionar lotes
                </Link>
                <div className="mt-2 flex gap-2">
                  <button type="button" onClick={() => setEditing(project)} className="btn btn-line h-10 flex-1">
                    <Pencil size={16} />
                    Editar
                  </button>
                  <button type="button" aria-label={project.hidden ? 'Mostrar en el sitio' : 'Ocultar del sitio'} title={project.hidden ? 'Mostrar en el sitio' : 'Ocultar del sitio'} onClick={() => saveProject({ ...project, hidden: !project.hidden })} className="btn btn-line h-10 w-10 px-0">
                    {project.hidden ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                  <DeleteButton label={`Eliminar ${project.name}`} onDelete={() => removeProject(project.id)} />
                </div>
              </div>
            </li>
          )
        })}
      </ul>

      {editing && <ProjectForm project={editing} onClose={() => setEditing(null)} />}
    </>
  )
}
