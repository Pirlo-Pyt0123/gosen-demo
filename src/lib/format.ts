const number = new Intl.NumberFormat('es-BO', { maximumFractionDigits: 0 })
const decimal = new Intl.NumberFormat('es-BO', { minimumFractionDigits: 0, maximumFractionDigits: 2 })

export const formatBob = (value: number): string => `Bs ${number.format(value)}`
export const formatArea = (value: number): string => `${decimal.format(value)} m²`
