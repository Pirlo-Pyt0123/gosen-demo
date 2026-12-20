import { getContent } from '../content'
import type { Lot, Project } from '../types'
import { formatArea } from './format'

export function contactMessage(project?: Project, lot?: Lot): string {
  const { prefix, name } = getContent().brand
  const greeting = `Hola, ${`${prefix} ${name}`.trim()}.`
  if (project && lot) return `${greeting} Me interesa el lote ${lot.code} (${formatArea(lot.area)}) del proyecto ${project.name}. ¿Me pueden dar más información?`
  if (project) return `${greeting} Quisiera información sobre el proyecto ${project.name}.`
  return `${greeting} Quisiera información sobre los terrenos disponibles.`
}

/** Sin número, `wa.me` abre WhatsApp y deja elegir a quién enviar el mensaje. */
export const whatsappUrl = (message: string, number: string = getContent().brand.whatsapp): string =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`
