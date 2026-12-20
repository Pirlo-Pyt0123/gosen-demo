import { useMemo, useSyncExternalStore } from 'react'
import { ADVISORS, type Advisor } from './data/advisors'
import { BRAND, type Brand } from './data/brand'
import { FAQS, type Faq } from './data/faqs'
import { PROJECTS } from './data/projects'
import type { Lot, Project } from './types'

/**
 * El "backend" de la demo: lo que el sitio muestra vive en el navegador de quien
 * la mira. Lo que se cambia en el panel se ve al instante en el sitio, y
 * "Reiniciar demo" lo deja como al inicio.
 */
export interface Content {
  brand: Brand
  advisors: Advisor[]
  faqs: Faq[]
  projects: Project[]
}

const seed = (): Content => ({ brand: BRAND, advisors: ADVISORS, faqs: FAQS, projects: PROJECTS })

const KEY = 'gosen-demo-content-v2'
const listeners = new Set<() => void>()
const notify = () => listeners.forEach((listener) => listener())

function load(): Content {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved) return JSON.parse(saved) as Content
  } catch {
    // Sin almacenamiento (modo privado): la demo funciona igual, sin recordar.
  }
  return seed()
}

let content = load()

function set(patch: Partial<Content>) {
  content = { ...content, ...patch }
  try {
    localStorage.setItem(KEY, JSON.stringify(content))
  } catch {
    window.alert('No queda espacio en este navegador: el cambio se perderá al recargar.')
  }
  notify()
}

// Panel en una pestaña y sitio en otra: ambos se mantienen al día.
window.addEventListener('storage', (event) => {
  if (event.key !== KEY) return
  content = load()
  notify()
})

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export const getContent = () => content
export const useContent = () => useSyncExternalStore(subscribe, getContent)

/** Los proyectos tal como los ve el visitante. */
export function useProjects(): Project[] {
  const { projects } = useContent()
  return useMemo(() => projects.filter((project) => !project.hidden), [projects])
}

const upsert = <T extends { id: string }>(list: T[], item: T): T[] => (list.some((other) => other.id === item.id) ? list.map((other) => (other.id === item.id ? item : other)) : [...list, item])
const without = <T extends { id: string }>(list: T[], id: string): T[] => list.filter((item) => item.id !== id)

export const newId = (prefix: string) => `${prefix}-${Date.now().toString(36)}`

export const saveBrand = (brand: Brand) => set({ brand: brand })
export const saveProject = (project: Project) => set({ projects: upsert(content.projects, project) })
export const removeProject = (id: string) => set({ projects: without(content.projects, id) })
export const saveAdvisor = (advisor: Advisor) => set({ advisors: upsert(content.advisors, advisor) })
export const removeAdvisor = (id: string) => set({ advisors: without(content.advisors, id) })
export const saveFaq = (faq: Faq) => set({ faqs: upsert(content.faqs, faq) })
export const removeFaq = (id: string) => set({ faqs: without(content.faqs, id) })

const byPosition = (a: Lot, b: Lot) => a.block.localeCompare(b.block, 'es', { numeric: true }) || a.nro - b.nro

/** Reemplaza los lotes de un proyecto con lo que devuelva `change`, siempre en orden. */
export function saveLots(projectId: string, change: (lots: Lot[]) => Lot[]) {
  set({ projects: content.projects.map((project) => (project.id === projectId ? { ...project, lots: change(project.lots).sort(byPosition) } : project)) })
}

export const resetContent = () => set(seed())
