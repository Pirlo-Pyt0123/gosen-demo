import { ImageUp, Map, Trash2, X } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { STATUS_STYLES } from '../lib/lots'
import type { LotStatus } from '../types'

export function LotBadge({ status }: { status: LotStatus }) {
  const style = STATUS_STYLES[status]
  return (
    <span className="inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-extrabold" style={{ backgroundColor: style.fill, color: style.text }}>
      {style.label}
    </span>
  )
}

export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-3xl border border-line bg-white p-4 shadow-soft sm:p-6 ${className}`}>{children}</section>
}

export function PageTitle({ title, text, action }: { title: string; text: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl font-extrabold text-navy">{title}</h1>
        <p className="mt-1 text-sm text-muted">{text}</p>
      </div>
      {action}
    </div>
  )
}

/** La foto se achica antes de guardarse, para que quepa en el navegador. */
async function shrink(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, 1400 / bitmap.width)
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  return canvas.toDataURL('image/jpeg', 0.72)
}

export function ImageField({ label, value, onChange }: { label: string; value?: string; onChange: (value: string) => void }) {
  const [error, setError] = useState('')
  const pick = async (file?: File) => {
    if (!file) return
    try {
      onChange(await shrink(file))
      setError('')
    } catch {
      setError('No se pudo leer esa imagen. Prueba con un JPG o PNG.')
    }
  }

  return (
    <div>
      <span className="mb-1.5 block text-xs font-bold text-muted">{label}</span>
      {value && <img src={value} alt="" className="mb-2 h-36 w-full rounded-lg object-cover" />}
      <div className="flex gap-2">
        <label className="btn btn-line flex-1 focus-within:outline-2 focus-within:outline-blue">
          <ImageUp size={17} />
          {value ? 'Cambiar foto' : 'Subir foto'}
          <input type="file" accept="image/*" className="sr-only" onChange={(event) => pick(event.target.files?.[0])} />
        </label>
        {value && (
          <button type="button" onClick={() => onChange('')} className="btn btn-line">
            Quitar
          </button>
        )}
      </div>
      {error && <p role="alert" className="mt-2 text-sm font-semibold text-red">{error}</p>}
    </div>
  )
}

/** Muestra de lo que vendrá: en la demo todavía no se sube ningún archivo. */
export function PlanButton() {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button type="button" aria-expanded={open} onClick={() => setOpen((current) => !current)} className="btn btn-line w-full">
        <Map size={17} />
        Agregar plano interactivo
      </button>
      {open && (
        <p role="status" className="mt-2 rounded-2xl bg-sky-soft px-4 py-3 text-sm font-semibold text-navy">
          Esto agregará un plano para que sus clientes lo vean. El plano lo deben subir ustedes.
        </p>
      )}
    </div>
  )
}

/** Borrar pide un segundo toque, para que nada se pierda por accidente. */
export function DeleteButton({ label, onDelete, text, className = '' }: { label: string; onDelete: () => void; text?: string; className?: string }) {
  const [confirming, setConfirming] = useState(false)
  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => (confirming ? onDelete() : setConfirming(true))}
      onBlur={() => setConfirming(false)}
      className={`inline-flex h-10 min-w-10 cursor-pointer items-center justify-center gap-2 rounded-full px-3 text-sm font-bold transition ${confirming ? 'bg-red text-white' : 'bg-red-soft text-red hover:bg-red hover:text-white'} ${className}`}
    >
      <Trash2 size={16} />
      {confirming ? '¿Eliminar?' : text}
    </button>
  )
}

/** Ventana lateral en PC y hoja inferior en celular. */
export function Drawer({ title, onClose, onSubmit, children }: { title: string; onClose: () => void; onSubmit: () => void; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal()
  }, [])

  const submit = (event: FormEvent) => {
    event.preventDefault()
    onSubmit()
  }

  return (
    <dialog
      ref={dialog}
      aria-label={title}
      onClose={onClose}
      className="m-0 mt-auto max-h-[92dvh] w-full max-w-none rounded-t-3xl bg-white p-0 text-ink shadow-lift backdrop:bg-navy-950/55 backdrop:backdrop-blur-sm sm:ml-auto sm:mt-0 sm:h-dvh sm:max-h-none sm:w-[460px] sm:rounded-none sm:rounded-l-3xl"
    >
      <form onSubmit={submit} className="rise space-y-4 p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-2xl font-extrabold text-navy">{title}</h2>
          <button type="button" aria-label="Cerrar" onClick={() => dialog.current?.close()} className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full bg-snow text-muted transition hover:bg-line hover:text-navy">
            <X size={18} />
          </button>
        </div>
        {children}
        <button type="submit" className="btn btn-red h-13 w-full text-base">
          Guardar
        </button>
      </form>
    </dialog>
  )
}

export const INPUT = 'h-12 w-full rounded-2xl border border-line bg-snow px-4 text-base outline-none transition focus:border-blue focus:bg-white focus:ring-4 focus:ring-blue/10 sm:text-sm'
export const TEXTAREA = `${INPUT} h-auto min-h-24 py-3`

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold text-muted">{label}</span>
      {children}
    </label>
  )
}
