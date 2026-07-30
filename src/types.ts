export const CATEGORIES = [
  'Comida',
  'Transporte',
  'Vivienda',
  'Servicios',
  'Salud',
  'Ocio',
  'Educación',
  'Otros',
] as const

export type Category = (typeof CATEGORIES)[number]

export type Expense = {
  id: string
  /** Fecha del gasto en formato ISO local (yyyy-MM-dd) */
  date: string
  amount: number
  category: Category
  note: string
}

export type Period = 'day' | 'week' | 'month'
