export interface Advisor {
  id: string
  name: string
  role: string
  specialty: string
  /** Número con código de país, sin signos. Vacío: se elige el contacto en WhatsApp. */
  whatsapp: string
  tone: 'blue' | 'red' | 'navy'
}

export const ADVISORS: Advisor[] = [
  { id: 'carla', name: 'Carla Mendoza', role: 'Asesora comercial', specialty: 'Primer terreno y planes de cuotas', whatsapp: '', tone: 'red' },
  { id: 'diego', name: 'Diego Rojas', role: 'Asesor comercial', specialty: 'Lotes de esquina e inversión', whatsapp: '', tone: 'blue' },
  { id: 'lucia', name: 'Lucía Fernández', role: 'Asesora de atención', specialty: 'Visitas al terreno y documentos', whatsapp: '', tone: 'navy' },
]
