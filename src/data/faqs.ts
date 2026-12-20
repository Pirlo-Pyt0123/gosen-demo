export interface Faq {
  id: string
  question: string
  answer: string
}

export const FAQS: Faq[] = [
  {
    id: 'faq-1',
    question: '¿Puedo comprar mi terreno en cuotas?',
    answer: 'Sí. Se paga una cuota inicial y el saldo en mensualidades. El asesor arma contigo el plan según el lote que elijas.',
  },
  {
    id: 'faq-2',
    question: '¿Cómo sé si un lote está disponible?',
    answer: 'El plano de cada proyecto muestra el estado de cada lote: disponible, reservado o vendido. Toca uno para ver sus datos.',
  },
  {
    id: 'faq-3',
    question: '¿Puedo visitar el terreno antes de decidir?',
    answer: 'Claro. Escribe a un asesor desde la ficha del lote y coordinen una visita.',
  },
  {
    id: 'faq-4',
    question: '¿Necesito crear una cuenta?',
    answer: 'No. Puedes recorrer los proyectos, comparar lotes y contactar a un asesor sin registrarte.',
  },
]
