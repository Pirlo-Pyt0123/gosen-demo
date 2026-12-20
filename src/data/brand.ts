export interface Brand {
  prefix: string
  name: string
  tagline: string
  heroStart: string
  heroHighlight: string
  heroEnd: string
  heroText: string
  heroImage: string
  whatsapp: string
  phoneLabel: string
  email: string
  city: string
  schedule: string
}

/**
 * Valores iniciales; desde el panel se cambian sin tocar código. Con el WhatsApp
 * vacío, el botón abre el mensaje listo y deja elegir el contacto: así la demo
 * nunca le escribe a un desconocido. Los colores están en `index.css`.
 */
export const BRAND: Brand = {
  prefix: 'Grupo',
  name: 'Gosén',
  tagline: 'Creciendo juntos',
  heroStart: 'Tu terreno',
  heroHighlight: 'propio',
  heroEnd: 'más cerca de lo que piensas.',
  heroText: 'Recorre el plano de cada proyecto, mira qué lotes están libres y conversa con un asesor. Sin registrarte y sin vueltas.',
  heroImage: 'img/portada.webp',
  whatsapp: '',
  phoneLabel: '+591 7XX XXXXX',
  email: 'contacto@ejemplo.com',
  city: 'Bolivia',
  schedule: 'Lunes a sábado · 08:30 a 18:30',
}

export const DEMO_NOTICE = 'Propuesta de demostración: proyectos, precios, asesores y fotografías son de ejemplo.'
